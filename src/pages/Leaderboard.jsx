import { useState, useMemo } from "react";
import { Trophy, Medal, Loader2, Users, ArrowUp, ArrowDown, Clock, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserProfile } from "@/hooks/useUserProgress";
import { useLeagueLeaderboard, LEAGUES, getDaysUntilWeekEnd, getLeagueInfo } from "@/hooks/useLeague";
import { useLeagueThresholds } from "@/hooks/useLeagueThresholds";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import mascot from "@/assets/mascot.png";

function UserAvatar({ user, size = "md" }) {
  const sizeClasses = { sm: "w-10 h-10", md: "w-14 h-14", lg: "w-20 h-20" };
  const imgSize = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-16 h-16" };

  return (
    <div className={sizeClasses[size]}>
      {user.avatar_url ? (
        <img
          src={user.avatar_url}
          alt={user.display_name}
          className={imgSize[size] + " rounded-full object-cover"}
        />
      ) : (
        <div className={imgSize[size] + " bg-gray-200 rounded-full flex items-center justify-center"}>
          <span className="text-lg font-semibold text-gray-600">
            {user.display_name?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </div>
      )}
    </div>
  );
}

function PodiumCard({ user, rank, isCurrentUser, xp }) {
  const getMedalColor = (rank) => {
    switch (rank) {
      case 1: return "bg-yellow-400";
      case 2: return "bg-gray-300";
      case 3: return "bg-orange-400";
      default: return "bg-gray-100";
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Crown className="h-6 w-6 text-yellow-600" />;
      case 2: return <Medal className="h-6 w-6 text-gray-600" />;
      case 3: return <Medal className="h-6 w-6 text-orange-600" />;
      default: return <span className="text-lg font-bold">#{rank}</span>;
    }
  };

  return (
    <div className={cn(
      "relative bg-white rounded-xl border-2 p-6 text-center transition-all hover:shadow-lg",
      isCurrentUser && "ring-2 ring-blue-500 shadow-lg",
      rank === 1 && "border-yellow-400",
      rank === 2 && "border-gray-300",
      rank === 3 && "border-orange-400"
    )}>
      {isCurrentUser && (
        <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
          You
        </div>
      )}
      
      <div className="flex justify-center mb-4">
        {getRankIcon(rank)}
      </div>
      
      <UserAvatar user={user} size="lg" />
      
      <h3 className="font-semibold text-lg mt-4 mb-2">
        {user.display_name}
      </h3>
      
      <div className="text-2xl font-bold text-gray-900 mb-1">
        {xp.toLocaleString()} XP
      </div>
      
      <div className={cn(
        "w-full h-2 rounded-full mt-3",
        getMedalColor(rank)
      )} />
    </div>
  );
}

function LeaderboardRow({ user, rank, isCurrentUser, xp, previousRank }) {
  const rankChange = previousRank ? previousRank - rank : null;
  
  return (
    <div className={cn(
      "flex items-center gap-4 p-4 rounded-lg border transition-all hover:bg-gray-50",
      isCurrentUser && "bg-blue-50 border-blue-200"
    )}>
      <div className="flex items-center gap-2 w-12">
        <span className={cn(
          "font-bold text-lg",
          rank <= 3 && "text-2xl",
          rank === 1 && "text-yellow-600",
          rank === 2 && "text-gray-600",
          rank === 3 && "text-orange-600"
        )}>
          #{rank}
        </span>
        {rankChange !== null && (
          <div className={cn(
            "flex items-center text-xs",
            rankChange > 0 ? "text-green-600" : rankChange < 0 ? "text-red-600" : "text-gray-400"
          )}>
            {rankChange > 0 ? <ArrowUp className="h-3 w-3" /> : rankChange < 0 ? <ArrowDown className="h-3 w-3" /> : null}
            {rankChange !== 0 && Math.abs(rankChange)}
          </div>
        )}
      </div>
      
      <UserAvatar user={user} size="sm" />
      
      <div className="flex-1">
        <h4 className="font-semibold">{user.display_name}</h4>
        <div className="text-sm text-gray-500">
          Level {user.level || 1}
        </div>
      </div>
      
      <div className="text-right">
        <div className="font-bold text-lg">{xp.toLocaleString()}</div>
        <div className="text-sm text-gray-500">XP</div>
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState("weekly");
  const { data: userProfile } = useUserProfile();
  const { data: leaderboard, isLoading } = useLeagueLeaderboard(activeTab);
  const { data: thresholds } = useLeagueThresholds();

  const userLeague = useMemo(() => {
    if (!userProfile || !thresholds) return null;
    return getLeagueInfo(userProfile.total_xp, thresholds);
  }, [userProfile, thresholds]);

  const topThree = leaderboard?.slice(0, 3) || [];
  const remainingUsers = leaderboard?.slice(3) || [];
  const currentUserRank = leaderboard?.findIndex(u => u.id === userProfile?.id) + 1;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Trophy className="h-8 w-8 text-yellow-500" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground mb-6">
          Compete with learners worldwide and climb the ranks
        </p>
        
        {/* User League Info */}
        {userLeague && (
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full">
            <span className="font-semibold">{userLeague.name}</span>
            <span>•</span>
            <span>{userProfile?.total_xp.toLocaleString() || 0} XP</span>
            {currentUserRank && (
              <>
                <span>•</span>
                <span>Rank #{currentUserRank}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Time Tabs */}
      <div className="flex justify-center mb-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="weekly" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Weekly
            </TabsTrigger>
            <TabsTrigger value="all-time" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              All Time
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Week Timer */}
      {activeTab === "weekly" && (
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
            <Clock className="h-4 w-4" />
            <span className="font-medium">
              {getDaysUntilWeekEnd()} days left in this week
            </span>
          </div>
        </div>
      )}

      {/* Top 3 Podium */}
      {topThree.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {topThree.map((user, index) => (
            <PodiumCard
              key={user.id}
              user={user}
              rank={index + 1}
              isCurrentUser={user.id === userProfile?.id}
              xp={user.weekly_xp || user.total_xp}
            />
          ))}
        </div>
      )}

      {/* Remaining Rankings */}
      {remainingUsers.length > 0 && (
        <div className="bg-white rounded-xl border">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              All Rankings
            </h2>
          </div>
          
          <div className="divide-y">
            {remainingUsers.map((user) => (
              <LeaderboardRow
                key={user.id}
                user={user}
                rank={leaderboard.indexOf(user) + 1}
                isCurrentUser={user.id === userProfile?.id}
                xp={user.weekly_xp || user.total_xp}
                previousRank={user.previous_rank}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {leaderboard?.length === 0 && (
        <div className="text-center py-12">
          <img src={mascot} alt="Mascot" className="w-24 h-24 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No rankings yet</h3>
          <p className="text-muted-foreground">
            Start learning to appear on the leaderboard!
          </p>
        </div>
      )}
    </div>
  );
}
