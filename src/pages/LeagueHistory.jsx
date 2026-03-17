import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowUp, ArrowDown, Trophy, Calendar, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const leagueColors = {
  bronze: "from-amber-700 to-amber-900",
  silver: "from-slate-400 to-slate-600",
  gold: "from-yellow-400 to-yellow-600",
  diamond: "from-cyan-400 to-blue-500"
};

const leagueIcons = {
  bronze: "🥉",
  silver: "🥈",
  gold: "🥇",
  diamond: "💎"
};

export default function LeagueHistory() {
  const { user } = useAuth();

  const { data: leagueHistory, isLoading } = useQuery({
    queryKey: ["league-history", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      
      const { data, error } = await supabase
        .from("league_history")
        .select("*")
        .eq("user_id", user.id)
        .order("week_start", { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.id,
  });

  if (isLoading) {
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
          You need to be signed in to view your league history.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
          <Trophy className="h-8 w-8 text-yellow-500" />
          League History
        </h1>
        <p className="text-muted-foreground">
          Track your weekly league performance and progress
        </p>
      </div>

      {/* History */}
      {leagueHistory?.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No league history yet</h3>
          <p className="text-muted-foreground">
            Complete weekly challenges to build your league history
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {leagueHistory.map((entry) => {
            const rankChange = entry.previous_rank ? entry.previous_rank - entry.rank : null;
            const weekStart = new Date(entry.week_start);
            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekEnd.getDate() + 6);
            
            return (
              <div key={entry.id} className="bg-white rounded-xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-gradient-to-r",
                      leagueColors[entry.league] || "from-gray-400 to-gray-600"
                    )}>
                      {leagueIcons[entry.league] || "🏅"}
                    </div>
                    
                    <div>
                      <h3 className="font-semibold capitalize">{entry.league} League</h3>
                      <p className="text-sm text-muted-foreground">
                        {weekStart.toLocaleDateString()} - {weekEnd.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold">#{entry.rank}</div>
                      <div className="text-sm text-muted-foreground">Rank</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-2xl font-bold">{entry.weekly_xp}</div>
                      <div className="text-sm text-muted-foreground">XP</div>
                    </div>
                    
                    {rankChange !== null && (
                      <div className={cn(
                        "flex items-center gap-1 text-sm font-medium",
                        rankChange > 0 ? "text-green-600" : rankChange < 0 ? "text-red-600" : "text-gray-400"
                      )}>
                        {rankChange > 0 ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : rankChange < 0 ? (
                          <ArrowDown className="h-4 w-4" />
                        ) : null}
                        <span>
                          {rankChange !== 0 && Math.abs(rankChange)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Additional Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Lessons</div>
                    <div className="font-semibold">{entry.lessons_completed || 0}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Streak</div>
                    <div className="font-semibold">{entry.streak_days || 0} days</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Perfect</div>
                    <div className="font-semibold">{entry.perfect_lessons || 0}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
