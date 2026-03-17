import { useEffect, useState } from "react";
import { Target, Gift, Zap, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useQuests, useQuestProgress, useInitializeQuestProgress, useClaimQuestReward, getWeekStartSundayISO } from "@/hooks/useQuests";
import { useUserProfile } from "@/hooks/useUserProgress";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function QuestCard({ quest, progress, onClaim, claimingId }) {
  const isCompleted = progress?.completed || false;
  const isClaimed = progress?.claimed || false;
  const progressPercentage = quest.target_value 
    ? Math.min((progress?.current_value || 0) / quest.target_value * 100, 100)
    : 0;

  const handleClaim = async () => {
    if (!progress || isClaimed) return;
    await onClaim(progress.id, quest.gem_reward);
  };

  return (
    <div className={cn(
      "bg-white rounded-xl border p-6 transition-all",
      isCompleted && !isClaimed && "border-green-200 bg-green-50 shadow-lg",
      isClaimed && "border-gray-200 bg-gray-50",
      !isCompleted && "border-gray-200"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-lg",
            isCompleted ? "bg-green-100" : "bg-blue-100"
          )}>
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <Target className="h-5 w-5 text-blue-600" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{quest.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {quest.description}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
          <Gift className="h-4 w-4 text-yellow-600" />
          <span className="font-semibold text-yellow-700">{quest.gem_reward}</span>
        </div>
      </div>

      {/* Progress */}
      {quest.target_value && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {progress?.current_value || 0} / {quest.target_value}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-end">
        {isCompleted && !isClaimed && (
          <Button 
            onClick={handleClaim}
            disabled={claimingId === progress.id}
            className="bg-green-600 hover:bg-green-700"
          >
            {claimingId === progress.id ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Gift className="h-4 w-4 mr-2" />
            )}
            Claim {quest.gem_reward} Gems
          </Button>
        )}
        
        {isClaimed && (
          <Button disabled variant="outline">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Claimed
          </Button>
        )}
        
        {!isCompleted && (
          <Button disabled variant="outline">
            <Circle className="h-4 w-4 mr-2" />
            In Progress
          </Button>
        )}
      </div>
    </div>
  );
}

export default function Quests() {
  const { data: userProfile } = useUserProfile();
  const { data: quests = [] } = useQuests();
  const { data: questProgress = [] } = useQuestProgress();
  const initializeQuestProgress = useInitializeQuestProgress();
  const claimQuestReward = useClaimQuestReward();
  const [claimingId, setClaimingId] = useState(null);

  // Initialize quest progress on component mount
  useEffect(() => {
    if (userProfile && quests.length > 0) {
      initializeQuestProgress.mutate();
    }
  }, [userProfile, quests.length, initializeQuestProgress]);

  const handleClaimReward = async (progressId, gemReward) => {
    try {
      setClaimingId(progressId);
      await claimQuestReward.mutateAsync(progressId);
      
      toast.success(
        <div className="flex items-center gap-2">
          <Gift className="h-4 w-4" />
          <span>You claimed {gemReward} gems!</span>
        </div>
      );
    } catch (error) {
      toast.error("Failed to claim reward. Please try again.");
    } finally {
      setClaimingId(null);
    }
  };

  // Group quests by type
  const dailyQuests = quests.filter(quest => quest.quest_type === "daily");
  const weeklyQuests = quests.filter(quest => quest.quest_type === "weekly");

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Target className="h-8 w-8 text-blue-600" />
          Quests
        </h1>
        <p className="text-muted-foreground">
          Complete daily and weekly quests to earn gems and rewards
        </p>
      </div>

      {/* User Gems */}
      {userProfile && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-1">Your Gems</h2>
              <p className="text-yellow-100">Use gems to unlock special items and features</p>
            </div>
            <div className="text-3xl font-bold flex items-center gap-2">
              <Gift className="h-8 w-8" />
              {userProfile.gems || 0}
            </div>
          </div>
        </div>
      )}

      {/* Daily Quests */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Zap className="h-6 w-6 text-yellow-500" />
          Daily Quests
        </h2>
        
        {dailyQuests.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-xl">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-muted-foreground">No daily quests available</p>
          </div>
        ) : (
          <div className="space-y-4">
            {dailyQuests.map((quest) => {
              const progress = questProgress.find(p => p.quest_id === quest.id);
              return (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  progress={progress}
                  onClaim={handleClaimReward}
                  claimingId={claimingId}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Weekly Quests */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Target className="h-6 w-6 text-blue-500" />
          Weekly Quests
        </h2>
        
        {weeklyQuests.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-xl">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-muted-foreground">No weekly quests available</p>
          </div>
        ) : (
          <div className="space-y-4">
            {weeklyQuests.map((quest) => {
              const progress = questProgress.find(p => p.quest_id === quest.id);
              return (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  progress={progress}
                  onClaim={handleClaimReward}
                  claimingId={claimingId}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Quest Info */}
      <div className="mt-12 bg-blue-50 rounded-xl p-6">
        <h3 className="font-semibold text-lg mb-3">How Quests Work</h3>
        <ul className="space-y-2 text-sm text-blue-700">
          <li>• Complete daily quests that reset every day at midnight</li>
          <li>• Weekly quests reset every Sunday at midnight</li>
          <li>• Earn gems for completing quests</li>
          <li>• Claim your rewards manually - they won't be auto-claimed</li>
          <li>• Use gems to purchase special items in the shop</li>
        </ul>
      </div>
    </div>
  );
}
