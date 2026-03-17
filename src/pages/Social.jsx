import { useState } from "react";
import { Users, UserPlus, Swords, Share2, Loader2, Trophy, Flame, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useFollowing, useAllUsers, useFollowUser, useUnfollowUser, useChallenges, useCreateChallenge } from "@/hooks/useSocial";
import { useUserProfile } from "@/hooks/useUserProgress";
import { useToast } from "@/hooks/use-toast";
import mascot from "@/assets/mascot.png";

export default function Social() {
  const { toast } = useToast();
  const { data: profile } = useUserProfile();
  const { data: following, isLoading: followingLoading } = useFollowing();
  const { data: allUsers, isLoading: allUsersLoading } = useAllUsers();
  const { data: challenges, isLoading: challengesLoading } = useChallenges();
  const followUser = useFollowUser();
  const unfollowUser = useUnfollowUser();
  const createChallenge = useCreateChallenge();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [challengeDialogOpen, setChallengeDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeTab, setActiveTab] = useState("friends");

  const followingIds = new Set(following?.map((f) => f.following?.user_id) || []);

  const handleFollow = async (userId) => {
    try {
      await followUser.mutateAsync(userId);
      toast({
        title: "Following user",
        description: "You are now following this user.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to follow user. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleUnfollow = async (userId) => {
    try {
      await unfollowUser.mutateAsync(userId);
      toast({
        title: "Unfollowed user",
        description: "You are no longer following this user.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to unfollow user. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCreateChallenge = async (challengeData) => {
    try {
      await createChallenge.mutateAsync({
        challenged_user_id: selectedUser.id,
        ...challengeData,
      });
      toast({
        title: "Challenge sent!",
        description: `Challenge sent to ${selectedUser.display_name}`,
      });
      setChallengeDialogOpen(false);
      setSelectedUser(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send challenge. Please try again.",
        variant: "destructive",
      });
    }
  };

  const filteredUsers = allUsers?.filter(user => 
    user.display_name?.toLowerCase().includes(searchQuery.toLowerCase()) &&
    user.id !== profile?.id
  ) || [];

  const filteredFollowing = following?.filter(f => 
    f.following?.display_name?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  if (followingLoading || allUsersLoading || challengesLoading) {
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
        <h1 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
          <Users className="h-8 w-8 text-blue-600" />
          Social Hub
        </h1>
        <p className="text-muted-foreground">
          Connect with friends, challenge others, and share your progress
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="friends">Friends</TabsTrigger>
          <TabsTrigger value="discover">Discover</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
        </TabsList>

        {/* Friends Tab */}
        <TabsContent value="friends" className="space-y-6">
          {filteredFollowing.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No friends yet</h3>
              <p className="text-muted-foreground mb-4">
                Start following other learners to build your network!
              </p>
              <Button onClick={() => setActiveTab("discover")}>
                Discover Users
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFollowing.map((follow) => (
                <FriendCard
                  key={follow.id}
                  user={follow.following}
                  isFollowing={true}
                  onUnfollow={() => handleUnfollow(follow.following.user_id)}
                  onChallenge={() => {
                    setSelectedUser(follow.following);
                    setChallengeDialogOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Discover Tab */}
        <TabsContent value="discover" className="space-y-6">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No users found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user) => (
                <FriendCard
                  key={user.id}
                  user={user}
                  isFollowing={followingIds.has(user.id)}
                  onFollow={() => handleFollow(user.id)}
                  onUnfollow={() => handleUnfollow(user.id)}
                  onChallenge={() => {
                    setSelectedUser(user);
                    setChallengeDialogOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Challenges Tab */}
        <TabsContent value="challenges" className="space-y-6">
          {challenges?.length === 0 ? (
            <div className="text-center py-12">
              <Swords className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No challenges yet</h3>
              <p className="text-muted-foreground mb-4">
                Challenge your friends to friendly competitions!
              </p>
              <Button onClick={() => setActiveTab("discover")}>
                Find Friends to Challenge
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Challenge Dialog */}
      <ChallengeDialog
        open={challengeDialogOpen}
        onOpenChange={setChallengeDialogOpen}
        user={selectedUser}
        onSubmit={handleCreateChallenge}
      />
    </div>
  );
}

function FriendCard({ user, isFollowing, onFollow, onUnfollow, onChallenge }) {
  return (
    <div className="bg-white rounded-xl border p-6 transition-all hover:shadow-lg">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.display_name}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <span className="text-lg font-semibold text-gray-600">
              {user.display_name?.charAt(0)?.toUpperCase() || "U"}
            </span>
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{user.display_name}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Trophy className="h-3 w-3" />
              Level {user.level || 1}
            </div>
            <div className="flex items-center gap-1">
              <Flame className="h-3 w-3" />
              {user.streak_count || 0} day streak
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {isFollowing ? (
          <>
            <Button variant="outline" onClick={onUnfollow} className="flex-1">
              Unfollow
            </Button>
            <Button onClick={onChallenge} className="flex-1">
              <Swords className="h-4 w-4 mr-2" />
              Challenge
            </Button>
          </>
        ) : (
          <Button onClick={onFollow} className="w-full">
            <UserPlus className="h-4 w-4 mr-2" />
            Follow
          </Button>
        )}
      </div>
    </div>
  );
}

function ChallengeCard({ challenge }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "accepted": return "text-blue-600 bg-blue-50";
      case "completed": return "text-green-600 bg-green-50";
      case "declined": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">
              {challenge.challenger?.display_name?.charAt(0)?.toUpperCase() || "C"}
            </span>
          </div>
          <div>
            <h4 className="font-semibold">{challenge.challenger?.display_name}</h4>
            <p className="text-sm text-muted-foreground">Challenger</p>
          </div>
        </div>
        
        <div className={cn(
          "px-3 py-1 rounded-full text-sm font-medium",
          getStatusColor(challenge.status)
        )}>
          {challenge.status}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium">{challenge.challenge_type}</p>
          <p className="text-sm text-muted-foreground">
            {challenge.description}
          </p>
        </div>
        
        {challenge.status === "pending" && (
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              Decline
            </Button>
            <Button size="sm">
              Accept
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ChallengeDialog({ open, onOpenChange, user, onSubmit }) {
  const [challengeType, setChallengeType] = useState("xp_race");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    onSubmit({
      challenge_type: challengeType,
      description: description || "Let's see who's better!",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Challenge {user?.display_name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Challenge Type</label>
            <select
              value={challengeType}
              onChange={(e) => setChallengeType(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="xp_race">XP Race</option>
              <option value="streak_battle">Streak Battle</option>
              <option value="lesson_complete">Lesson Complete</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Message (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a friendly message..."
              className="w-full p-2 border rounded-md h-20 resize-none"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              <Swords className="h-4 w-4 mr-2" />
              Send Challenge
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
