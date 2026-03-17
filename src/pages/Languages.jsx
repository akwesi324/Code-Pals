import { useState } from "react";
import { useLanguages } from "@/hooks/useLanguages";
import { useUserLanguageProgress } from "@/hooks/useUserLanguageProgress";
import { useUserProfile, useUpdateProfile } from "@/hooks/useUserProgress";
import { Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { LanguageIcon } from "@/components/LanguageIcon";

export default function Languages() {
  const { data: languages, isLoading: languagesLoading } = useLanguages();
  const { data: progress, isLoading: progressLoading } = useUserLanguageProgress();
  const { data: profile } = useUserProfile();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();
  const [switching, setSwitching] = useState(null);

  if (languagesLoading || progressLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  const handleSwitchLanguage = async (languageId) => {
    if (switching || profile?.active_language_id === languageId) return;
    
    setSwitching(languageId);
    try {
      await updateProfile.mutateAsync({ active_language_id: languageId });
      toast.success("Language switched successfully!");
    } catch (error) {
      toast.error("Failed to switch language. Please try again.");
    } finally {
      setSwitching(null);
    }
  };

  const getLanguageProgress = (languageId) => {
    const langProgress = progress?.filter(p => p.language_id === languageId) || [];
    const completedLessons = langProgress.filter(p => p.completed).length;
    const totalLessons = langProgress.length;
    
    return { completedLessons, totalLessons };
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Choose Your Path</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Select a programming language to start your learning journey. 
          Each path is designed to take you from beginner to pro.
        </p>
      </div>

      {/* Languages Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {languages.map((language) => {
          const isActive = profile?.active_language_id === language.id;
          const { completedLessons, totalLessons } = getLanguageProgress(language.id);
          const progressPercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
          
          return (
            <LanguageCard
              key={language.id}
              language={language}
              isActive={isActive}
              progressPercentage={progressPercentage}
              completedLessons={completedLessons}
              totalLessons={totalLessons}
              switching={switching === language.id}
              onSwitch={() => handleSwitchLanguage(language.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

function LanguageCard({ 
  language, 
  isActive, 
  progressPercentage, 
  completedLessons, 
  totalLessons, 
  switching, 
  onSwitch 
}) {
  return (
    <div className={cn(
      "relative bg-white rounded-2xl border-2 p-8 transition-all hover:shadow-xl cursor-pointer",
      isActive && "border-blue-500 shadow-lg bg-blue-50",
      !isActive && "border-gray-200 hover:border-gray-300"
    )}>
      {/* Active Badge */}
      {isActive && (
        <div className="absolute -top-3 -right-3 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Active
        </div>
      )}

      {/* Language Icon */}
      <div className="flex justify-center mb-6">
        <LanguageIcon language={language} className="w-20 h-20" />
      </div>

      {/* Language Info */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mb-2">{language.name}</h3>
        <p className="text-muted-foreground">{language.description}</p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium">
            {completedLessons} / {totalLessons} lessons
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onSwitch}
        disabled={switching}
        className={cn(
          "w-full py-3 rounded-lg font-semibold transition-all",
          isActive 
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200",
          switching && "opacity-50 cursor-not-allowed"
        )}
      >
        {switching ? (
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Switching...
          </div>
        ) : isActive ? (
          <div className="flex items-center justify-center gap-2">
            <Check className="h-4 w-4" />
            Continue Learning
          </div>
        ) : (
          "Start Learning"
        )}
      </button>
    </div>
  );
}
