import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, RotateCcw, CheckCircle, Loader2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLessonProgress } from "@/hooks/useUserProgress";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguages } from "@/hooks/useLanguages";

export default function Practice() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: lessonProgress, isLoading: progressLoading } = useLessonProgress();
  const { data: languages = [], isLoading: languagesLoading } = useLanguages();
  
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [streak, setStreak] = useState(0);

  const { data: practiceQuestions, isLoading: questionsLoading } = useQuery({
    queryKey: ["practice-questions", selectedLanguage?.id],
    queryFn: async () => {
      if (!selectedLanguage) return [];
      
      const { data, error } = await supabase
        .from("practice_questions")
        .select("*")
        .eq("language_id", selectedLanguage.id)
        .order("difficulty", { ascending: true });

      if (error) throw error;
      return data || [];
    },
    enabled: !!selectedLanguage,
  });

  const availableLanguages = useMemo(() => {
    if (!lessonProgress || !languages) return [];
    
    return languages.filter(language => {
      const languageProgress = lessonProgress.filter(p => p.language_id === language.id);
      return languageProgress.length > 0 && languageProgress.some(p => p.completed);
    });
  }, [lessonProgress, languages]);

  const getRandomQuestion = () => {
    if (!practiceQuestions || practiceQuestions.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * practiceQuestions.length);
    setCurrentQuestion(practiceQuestions[randomIndex]);
    setShowResult(false);
    setUserAnswer("");
  };

  const handleSubmit = () => {
    if (!currentQuestion || !userAnswer.trim()) return;
    
    const correct = userAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    getRandomQuestion();
  };

  if (progressLoading || languagesLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Please sign in</h1>
        <p className="text-muted-foreground mb-4">
          You need to be signed in to practice.
        </p>
        <Button onClick={() => navigate("/login")}>Sign In</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
          <BookOpen className="h-8 w-8 text-blue-600" />
          Practice Mode
        </h1>
        <p className="text-muted-foreground">
          Sharpen your skills with practice questions
        </p>
      </div>

      {/* Language Selection */}
      {!selectedLanguage && (
        <div className="bg-white rounded-xl border p-8">
          <h2 className="text-xl font-semibold mb-6">Select a Language</h2>
          
          {availableLanguages.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                Complete some lessons first to unlock practice mode
              </p>
              <Button onClick={() => navigate("/learn")}>
                Start Learning
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {availableLanguages.map((language) => (
                <button
                  key={language.id}
                  onClick={() => setSelectedLanguage(language)}
                  className="p-4 border rounded-lg text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold">{language.name}</h3>
                  <p className="text-sm text-muted-foreground">{language.description}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Practice Interface */}
      {selectedLanguage && (
        <div className="space-y-6">
          {/* Language Header */}
          <div className="bg-white rounded-xl border p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">{selectedLanguage.name} Practice</h2>
                <p className="text-muted-foreground">Test your knowledge</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{streak}</div>
                  <div className="text-sm text-muted-foreground">Streak</div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedLanguage(null)}
                >
                  Change Language
                </Button>
              </div>
            </div>
          </div>

          {/* Question */}
          {questionsLoading ? (
            <div className="bg-white rounded-xl border p-8 text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto mb-4" />
              <p>Loading questions...</p>
            </div>
          ) : !currentQuestion ? (
            <div className="bg-white rounded-xl border p-8 text-center">
              <Play className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-4">Ready to practice?</h3>
              <Button onClick={getRandomQuestion} size="lg">
                Start Practice
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-xl border p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">Question</h3>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto mb-4">
                  <code>{currentQuestion.question}</code>
                </pre>
              </div>

              {!showResult ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Answer:</label>
                    <textarea
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Type your answer here..."
                      className="w-full p-3 border rounded-lg min-h-[100px] font-mono"
                    />
                  </div>
                  
                  <Button onClick={handleSubmit} disabled={!userAnswer.trim()} className="w-full">
                    Submit Answer
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className={cn(
                    "p-4 rounded-lg",
                    isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                  )}>
                    <div className="flex items-center gap-2 mb-2">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <RotateCcw className="h-5 w-5 text-red-600" />
                      )}
                      <span className={cn(
                        "font-semibold",
                        isCorrect ? "text-green-700" : "text-red-700"
                      )}>
                        {isCorrect ? "Correct!" : "Not quite right"}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <p><strong>Your answer:</strong> {userAnswer}</p>
                      <p><strong>Correct answer:</strong> {currentQuestion.answer}</p>
                      {currentQuestion.explanation && (
                        <p><strong>Explanation:</strong> {currentQuestion.explanation}</p>
                      )}
                    </div>
                  </div>
                  
                  <Button onClick={handleNext} className="w-full">
                    Next Question
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* No Questions Available */}
          {!questionsLoading && practiceQuestions?.length === 0 && (
            <div className="bg-white rounded-xl border p-8 text-center">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-4">No practice questions available</h3>
              <p className="text-muted-foreground">
                Practice questions for {selectedLanguage.name} will be available soon.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
