import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { Link, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { X, Heart, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LessonComplete } from "@/components/LessonComplete";
import { DragOrderChallenge } from "@/components/challenges/DragOrderChallenge";
import { CodeRunnerChallenge } from "@/components/challenges/CodeRunnerChallenge";
import { MascotReaction } from "@/components/MascotReaction";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useUserProfile, useAddXP, useDeductHeart, useSaveLessonProgress, useLessonProgress } from "@/hooks/useUserProgress";
import { useUpdateQuestProgress } from "@/hooks/useQuests";
import { 
  useLessonData, 
  useLessonLanguageInfo, 
  usePartialLessonProgress, 
  useSavePartialProgress,
  useClearPartialProgress 
} from "@/hooks/useLessonData";
import { cn } from "@/lib/utils";

const fallbackLessonData = {
  title: "Print Statements",
  questions: [
    {
      id: "1",
      type: "fill-blank",
      instruction: "Complete the code to print 'Hello, World'",
      code: `# Print a greeting message\nprint(___)`,
      answer: '"Hello, World"',
      options: ['"Hello, World"', "'Hello World'", "Hello World", '"hello"'],
      xp_reward: 10,
      order_index: 0,
    },
    {
      id: "2",
      type: "multiple-choice",
      instruction: "What does the print() function do?",
      options: [
        "Displays output to the console",
        "Takes user input",
        "Creates a variable",
        "Imports a module",
      ],
      answer: "Displays output to the console",
      xp_reward: 10,
      order_index: 1,
    },
  ],
};

export default function Lesson() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnPath = searchParams.get("return") || "/learn";
  
  const { data: profile } = useUserProfile();
  const { data: lessonData, isLoading: lessonLoading } = useLessonData(lessonId);
  const { data: languageInfo } = useLessonLanguageInfo(lessonId);
  const { data: partialProgress } = usePartialLessonProgress(lessonId);
  const { mutate: savePartialProgress } = useSavePartialProgress();
  const { mutate: clearPartialProgress } = useClearPartialProgress(lessonId);
  const { data: existingProgress } = useLessonProgress();
  const { mutate: saveLessonProgress } = useSaveLessonProgress();
  const { mutate: addXP } = useAddXP();
  const { mutate: deductHeart } = useDeductHeart();
  const { mutate: updateQuestProgress } = useUpdateQuestProgress();
  
  const { playSuccess, playError, playClick } = useSoundEffects();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedAt, setCompletedAt] = useState(null);
  
  const progressRef = useRef({});
  const saveTimeoutRef = useRef(null);

  // Use fallback data if lesson data is not available
  const lesson = lessonData || fallbackLessonData;
  const questions = lesson.questions || [];
  const currentQuestion = questions[currentQuestionIndex];

  // Initialize from partial progress if available
  useEffect(() => {
    if (partialProgress && partialProgress.answers) {
      setUserAnswers(partialProgress.answers);
      setCurrentQuestionIndex(partialProgress.current_question_index || 0);
    }
  }, [partialProgress]);

  // Debounced save function
  const debouncedSave = useCallback((answers, questionIndex) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    saveTimeoutRef.current = setTimeout(() => {
      savePartialProgress({
        lesson_id: lessonId,
        current_question_index: questionIndex,
        answers: answers,
      });
    }, 1000);
  }, [lessonId, savePartialProgress]);

  // Save progress when answers change
  useEffect(() => {
    debouncedSave(userAnswers, currentQuestionIndex);
  }, [userAnswers, currentQuestionIndex, debouncedSave]);

  const handleAnswer = useCallback((answer) => {
    playClick();
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
  }, [currentQuestion.id, playClick]);

  const handleSubmit = useCallback(async () => {
    if (!currentQuestion || !userAnswers[currentQuestion.id]) {
      playError();
      return;
    }

    setIsSubmitting(true);
    
    // Check answer
    const correct = userAnswers[currentQuestion.id] === currentQuestion.answer;
    setIsCorrect(correct);
    
    if (correct) {
      playSuccess();
      
      // Award XP
      await addXP({
        xp_amount: currentQuestion.xp_reward,
        source: "lesson",
        source_id: lessonId,
      });
      
      // Update quest progress
      await updateQuestProgress({
        quest_type: "daily",
        action_type: "complete_lesson",
        increment: 1,
      });
      
      // Mark question as completed
      const newProgress = {
        ...progressRef.current,
        [currentQuestion.id]: {
          completed: true,
          correct: true,
          answered_at: new Date().toISOString(),
        },
      };
      progressRef.current = newProgress;
      
      // Check if lesson is complete
      const allQuestionsCompleted = questions.every(q => 
        newProgress[q.id]?.completed
      );
      
      if (allQuestionsCompleted) {
        setCompletedAt(new Date().toISOString());
        await saveLessonProgress({
          lesson_id: lessonId,
          completed: true,
          completed_at: new Date().toISOString(),
          questions_completed: questions.length,
          xp_earned: questions.reduce((sum, q) => sum + q.xp_reward, 0),
        });
        
        // Clear partial progress
        clearPartialProgress({ lesson_id: lessonId });
      }
    } else {
      playError();
      
      // Mark question as completed but incorrect
      const newProgress = {
        ...progressRef.current,
        [currentQuestion.id]: {
          completed: true,
          correct: false,
          answered_at: new Date().toISOString(),
        },
      };
      progressRef.current = newProgress;
    }
    
    setShowResult(true);
    setIsSubmitting(false);
  }, [currentQuestion, userAnswers, playSuccess, playError, addXP, updateQuestProgress, saveLessonProgress, clearPartialProgress, questions, lessonId]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowResult(false);
      playClick();
    } else {
      // Lesson complete
      navigate(returnPath);
    }
  }, [currentQuestionIndex, questions.length, returnPath, playClick]);

  const handleRetry = useCallback(() => {
    setUserAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[currentQuestion.id];
      return newAnswers;
    });
    setShowResult(false);
    playClick();
  }, [currentQuestion.id, playClick]);

  const handleExit = useCallback(() => {
    navigate(returnPath);
  }, [navigate, returnPath]);

  const progressPercentage = useMemo(() => {
    const completedCount = Object.values(progressRef.current).filter(p => p.completed).length;
    return (completedCount / questions.length) * 100;
  }, [questions.length]);

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Lesson not found</h2>
          <Button asChild>
            <Link to={returnPath}>Back to Learning</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleExit}>
                <X className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl font-semibold">{lesson.title}</h1>
                <p className="text-sm text-muted-foreground">
                  {languageInfo?.name} • Question {currentQuestionIndex + 1} of {questions.length}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-4 w-4 text-red-500" />
                <span>{profile?.hearts || 5}</span>
              </div>
              <div className="text-sm font-medium">
                {Math.round(progressPercentage)}% Complete
              </div>
            </div>
          </div>
          
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Question */}
          <div className="bg-white rounded-xl border p-8 mb-6">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">
                {currentQuestion.instruction}
              </h2>
              {currentQuestion.type === "fill-blank" && (
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                  <code>{currentQuestion.code}</code>
                </pre>
              )}
            </div>

            {/* Challenge Component */}
            {currentQuestion.type === "fill-blank" && (
              <FillBlankChallenge
                question={currentQuestion}
                value={userAnswers[currentQuestion.id] || ""}
                onChange={handleAnswer}
                disabled={showResult}
              />
            )}
            
            {currentQuestion.type === "multiple-choice" && (
              <MultipleChoiceChallenge
                question={currentQuestion}
                value={userAnswers[currentQuestion.id] || ""}
                onChange={handleAnswer}
                disabled={showResult}
              />
            )}
            
            {currentQuestion.type === "drag-order" && (
              <DragOrderChallenge
                question={currentQuestion}
                value={userAnswers[currentQuestion.id] || []}
                onChange={handleAnswer}
                disabled={showResult}
              />
            )}
            
            {currentQuestion.type === "code-runner" && (
              <CodeRunnerChallenge
                question={currentQuestion}
                value={userAnswers[currentQuestion.id] || ""}
                onChange={handleAnswer}
                disabled={showResult}
              />
            )}
          </div>

          {/* Result */}
          {showResult && (
            <div className={cn(
              "bg-white rounded-xl border p-6 mb-6",
              isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
            )}>
              <div className="flex items-center gap-4 mb-4">
                <MascotReaction emotion={isCorrect ? "happy" : "thinking"} />
                <div>
                  <h3 className={cn(
                    "text-lg font-semibold",
                    isCorrect ? "text-green-700" : "text-red-700"
                  )}>
                    {isCorrect ? "Correct!" : "Not quite right"}
                  </h3>
                  <p className="text-muted-foreground">
                    {isCorrect 
                      ? `Great job! You earned ${currentQuestion.xp_reward} XP.`
                      : "Try again! Learning takes practice."
                    }
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                {!isCorrect && (
                  <Button onClick={handleRetry} variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                )}
                <Button onClick={handleNext}>
                  {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Complete Lesson"}
                </Button>
              </div>
            </div>
          )}

          {/* Submit Button */}
          {!showResult && (
            <div className="flex justify-center">
              <Button
                onClick={handleSubmit}
                disabled={!userAnswers[currentQuestion.id] || isSubmitting}
                size="lg"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  "Submit Answer"
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Simple challenge components for the fallback lesson
function FillBlankChallenge({ question, value, onChange, disabled }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onChange(option)}
            disabled={disabled}
            className={cn(
              "px-4 py-2 rounded-lg border transition-all",
              value === option
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function MultipleChoiceChallenge({ question, value, onChange, disabled }) {
  return (
    <div className="space-y-3">
      {question.options.map((option, index) => (
        <button
          key={index}
          onClick={() => onChange(option)}
          disabled={disabled}
          className={cn(
            "w-full text-left p-4 rounded-lg border transition-all",
            value === option
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
