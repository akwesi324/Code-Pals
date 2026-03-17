import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { UnitBanner } from "@/components/UnitBanner";
import { LessonBubble, LessonPath } from "@/components/LessonBubble";
import { useLessonProgress, useUserProfile, useUpdateProfile } from "@/hooks/useUserProgress";
import { useLanguages, useUnitsForLanguage, useLessonsForUnit } from "@/hooks/useLanguages";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { LanguageIcon } from "@/components/LanguageIcon";

const positionPattern = ["center", "left", "right", "center", "right", "left"];

export default function Learn() {
  const [searchParams, setSearchParams] = useSearchParams();
  const languageParam = searchParams.get("language");
  const { data: languages = [], isLoading: languagesLoading } = useLanguages();
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const updateProfile = useUpdateProfile();
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const profileLanguageId = profile?.active_language_id || null;
  
  const activeLanguage = selectedLanguage || languageParam || profileLanguageId || languages[0]?.id || null;
  const currentLanguage = languages.find(l => l.id === activeLanguage);

  useEffect(() => {
    if (activeLanguage && activeLanguage !== languageParam) {
      setSearchParams(activeLanguage ? { language: activeLanguage } : {});
    }
  }, [activeLanguage, languageParam, setSearchParams]);

  const { data: units = [], isLoading: unitsLoading } = useUnitsForLanguage(activeLanguage);
  
  const handleLanguageChange = useCallback((newLanguageId) => {
    setSelectedLanguage(newLanguageId);
    if (profile && profile.active_language_id !== newLanguageId) {
      updateProfile.mutateAsync({ active_language_id: newLanguageId });
    }
  }, [profile, updateProfile]);

  if (languagesLoading || profileLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-32 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="space-y-8">
          <Skeleton className="h-32 w-full" />
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!currentLanguage) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">No Language Selected</h1>
        <p className="text-muted-foreground">Please select a programming language to start learning.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <LanguageIcon language={currentLanguage} className="w-8 h-8" />
          <div>
            <h1 className="text-3xl font-bold">Learn {currentLanguage.name}</h1>
            <p className="text-muted-foreground">Master {currentLanguage.name} step by step</p>
          </div>
        </div>
        
        {/* Language Selector */}
        <div className="w-full max-w-xs">
          <Select value={activeLanguage} onValueChange={handleLanguageChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((language) => (
                <SelectItem key={language.id} value={language.id}>
                  <div className="flex items-center gap-2">
                    <LanguageIcon language={language} className="w-4 h-4" />
                    {language.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Units */}
      <div className="space-y-12">
        {unitsLoading ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        ) : units.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No units available for this language yet.</p>
          </div>
        ) : (
          units.map((unit, unitIndex) => (
            <UnitSection 
              key={unit.id} 
              unit={unit} 
              unitIndex={unitIndex}
              positionPattern={positionPattern}
            />
          ))
        )}
      </div>
    </div>
  );
}

function UnitSection({ unit, unitIndex, positionPattern }) {
  const { data: lessons = [], isLoading: lessonsLoading } = useLessonsForUnit(unit.id);
  const { data: lessonProgress } = useLessonProgress();

  const position = positionPattern[unitIndex % positionPattern.length];
  
  return (
    <div className={`unit-section unit-${position}`}>
      <UnitBanner unit={unit} position={position} />
      
      {lessonsLoading ? (
        <div className="mt-8 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : lessons.length === 0 ? (
        <div className="mt-8 text-center text-muted-foreground">
          No lessons available in this unit yet.
        </div>
      ) : (
        <LessonPath position={position}>
          {lessons.map((lesson, lessonIndex) => {
            const progress = lessonProgress?.find(p => p.lesson_id === lesson.id);
            const isCompleted = progress?.completed;
            const isUnlocked = lessonIndex === 0 || lessons[lessonIndex - 1] && 
              lessonProgress?.find(p => p.lesson_id === lessons[lessonIndex - 1].id)?.completed;
            
            return (
              <LessonBubble
                key={lesson.id}
                lesson={lesson}
                position={position}
                index={lessonIndex}
                isCompleted={isCompleted}
                isUnlocked={isUnlocked}
                totalLessons={lessons.length}
              />
            );
          })}
        </LessonPath>
      )}
    </div>
  );
}
