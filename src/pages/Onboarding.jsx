import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLanguages } from "@/hooks/useLanguages";
import { useUpdateProfile, useUserProfile } from "@/hooks/useUserProgress";
import { LanguageIcon } from "@/components/LanguageIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, ChevronRight, Flame, Target, Clock, Loader2, Code2, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import mascot from "@/assets/mascot.png";
import authBg from "@/assets/auth-bg.png";
import { AVATARS } from "@/data/avatars";

const DAILY_GOALS = [
  { minutes: 5, label: "Casual", description: "5 min / day", icon: "🌱", emoji: "🌱" },
  { minutes: 10, label: "Regular", description: "10 min / day", icon: "⚡", emoji: "⚡" },
  { minutes: 15, label: "Serious", description: "15 min / day", icon: "🔥", emoji: "🔥" },
  { minutes: 30, label: "Intense", description: "30 min / day", icon: "💎", emoji: "💎" },
];

const TOTAL_STEPS = 4;

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(10);
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const { data: languages = [], isLoading: languagesLoading } = useLanguages();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  // Initialize from existing profile if available
  useState(() => {
    if (profile) {
      setDisplayName(profile.display_name || "");
      setSelectedAvatar(profile.avatar || null);
      setSelectedLanguage(profile.active_language_id || null);
    }
  });

  const handleNext = async () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      try {
        await updateProfile.mutateAsync({
          display_name: displayName,
          avatar: selectedAvatar,
          active_language_id: selectedLanguage,
          daily_goal_minutes: selectedGoal,
        });
        
        toast({
          title: "Welcome to CodeBear! 🎉",
          description: "Your profile has been set up successfully.",
        });
        
        const redirectTo = searchParams.get("redirect") || "/learn";
        navigate(redirectTo);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to save profile. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return displayName.trim() && selectedAvatar;
      case 2:
        return selectedLanguage;
      case 3:
        return selectedGoal;
      case 4:
        return true;
      default:
        return false;
    }
  };

  if (profileLoading || languagesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${authBg})` }}
      />
      
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Step {step} of {TOTAL_STEPS}
              </span>
              <span className="text-sm font-medium text-blue-600">
                {Math.round((step / TOTAL_STEPS) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Display Name & Avatar */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Let's get started!</h2>
                <p className="text-muted-foreground">
                  Choose your display name and avatar
                </p>
              </div>

              <div>
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Choose Avatar</Label>
                <div className="grid grid-cols-4 gap-3 mt-3">
                  {AVATARS.map((avatar) => (
                    <button
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={cn(
                        "w-16 h-16 rounded-lg border-2 transition-all hover:scale-110 flex items-center justify-center text-2xl",
                        selectedAvatar === avatar.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200"
                      )}
                    >
                      {avatar.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Language Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">What do you want to learn?</h2>
                <p className="text-muted-foreground">
                  Choose your first programming language
                </p>
              </div>

              <div className="space-y-3">
                {languages.map((language) => (
                  <button
                    key={language.id}
                    onClick={() => setSelectedLanguage(language.id)}
                    className={cn(
                      "w-full p-4 rounded-lg border transition-all flex items-center gap-3",
                      selectedLanguage === language.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:bg-gray-50"
                    )}
                  >
                    <LanguageIcon language={language} className="w-8 h-8" />
                    <div className="text-left">
                      <div className="font-semibold">{language.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {language.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Daily Goal */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Set your daily goal</h2>
                <p className="text-muted-foreground">
                  How much time do you want to spend learning each day?
                </p>
              </div>

              <div className="space-y-3">
                {DAILY_GOALS.map((goal) => (
                  <button
                    key={goal.minutes}
                    onClick={() => setSelectedGoal(goal.minutes)}
                    className={cn(
                      "w-full p-4 rounded-lg border transition-all flex items-center gap-4",
                      selectedGoal === goal.minutes
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:bg-gray-50"
                    )}
                  >
                    <div className="text-2xl">{goal.icon}</div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">{goal.label}</div>
                      <div className="text-sm text-muted-foreground">
                        {goal.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Welcome */}
          {step === 4 && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center mb-4">
                <img src={mascot} alt="CodeBear Mascot" className="w-20 h-20" />
              </div>
              
              <h2 className="text-2xl font-bold mb-2">
                Welcome to CodeBear, {displayName}! 🎉
              </h2>
              
              <div className="space-y-2 text-muted-foreground">
                <p>You're all set to start your coding journey!</p>
                <div className="flex items-center justify-center gap-2 my-4">
                  <span className="text-2xl">
                    {AVATARS.find(a => a.id === selectedAvatar)?.emoji}
                  </span>
                  <span className="text-lg font-semibold">
                    {languages.find(l => l.id === selectedLanguage)?.name}
                  </span>
                </div>
                <p>Daily goal: {selectedGoal} minutes</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">What's next?</h3>
                <ul className="text-sm text-left space-y-1">
                  <li>• Complete bite-sized lessons</li>
                  <li>• Earn XP and level up</li>
                  <li>• Join weekly leagues</li>
                  <li>• Unlock achievements</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={handlePrevious} className="flex-1">
                Previous
              </Button>
            )}
            
            <Button 
              onClick={handleNext} 
              disabled={!canProceed()}
              className={cn(
                "flex-1",
                step === TOTAL_STEPS && "bg-green-600 hover:bg-green-700"
              )}
            >
              {step === TOTAL_STEPS ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Complete Setup
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
