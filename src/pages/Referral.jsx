import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProgress";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Gift, Share2, Copy, Check, Loader2, UserPlus, Gem } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Referral() {
  const { user } = useAuth();
  const { data: profile } = useUserProfile();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const referralCode = profile?.referral_code ?? null;
  const referralLink = referralCode
    ? `${typeof window !== "undefined" ? window.location.origin : ""}/signup?ref=${referralCode}`
    : null;

  const { data: referrals, isLoading } = useQuery({
    queryKey: ["referrals-as-referrer", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from("referrals")
        .select(`
          *,
          referred_user:profiles!referrals_referred_user_id_fkey(
            display_name,
            avatar_url,
            created_at
          )
        `)
        .eq("referrer_user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.id,
  });

  const handleCopyLink = async () => {
    if (!referralLink) return;
    
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast({
        title: "Referral link copied!",
        description: "Share this link with friends to earn rewards.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    if (!referralLink) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join me on CodeBear!",
          text: "Learn to code the fun way with bite-sized lessons and gamified learning.",
          url: referralLink,
        });
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      handleCopyLink();
    }
  };

  const totalGemsEarned = referrals?.reduce((sum, ref) => sum + (ref.gem_reward || 0), 0) || 0;

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Please sign in</h1>
        <p className="text-muted-foreground mb-4">
          You need to be signed in to view your referral page.
        </p>
        <Button asChild>
          <Link to="/login">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
          <Gift className="h-8 w-8 text-purple-600" />
          Referral Program
        </h1>
        <p className="text-muted-foreground">
          Invite friends and earn gems when they start learning!
        </p>
      </div>

      {/* Referral Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border p-6 text-center">
          <UserPlus className="h-8 w-8 text-blue-600 mx-auto mb-3" />
          <div className="text-2xl font-bold mb-1">
            {referrals?.length || 0}
          </div>
          <p className="text-sm text-muted-foreground">Friends Referred</p>
        </div>

        <div className="bg-white rounded-xl border p-6 text-center">
          <Gem className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <div className="text-2xl font-bold mb-1">
            {totalGemsEarned}
          </div>
          <p className="text-sm text-muted-foreground">Gems Earned</p>
        </div>

        <div className="bg-white rounded-xl border p-6 text-center">
          <Gift className="h-8 w-8 text-purple-600 mx-auto mb-3" />
          <div className="text-2xl font-bold mb-1">
            {referralCode || "LOADING..."}
          </div>
          <p className="text-sm text-muted-foreground">Your Code</p>
        </div>
      </div>

      {/* Share Section */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl p-8 text-white mb-8">
        <h2 className="text-2xl font-bold mb-4">Share Your Referral Link</h2>
        <p className="text-purple-100 mb-6">
          When your friends sign up using your link and start learning, you'll earn gems!
        </p>

        {referralLink && (
          <div className="bg-white/10 backdrop-blur rounded-lg p-4 mb-6">
            <div className="text-sm text-purple-100 mb-2">Your referral link:</div>
            <div className="bg-white/20 rounded px-4 py-3 font-mono text-sm break-all">
              {referralLink}
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <Button
            onClick={handleCopyLink}
            disabled={!referralLink}
            variant="secondary"
            className="bg-white text-purple-600 hover:bg-gray-100"
          >
            {copied ? (
              <Check className="h-4 w-4 mr-2" />
            ) : (
              <Copy className="h-4 w-4 mr-2" />
            )}
            {copied ? "Copied!" : "Copy Link"}
          </Button>

          <Button
            onClick={handleShare}
            disabled={!referralLink}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-purple-600"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Referral History */}
      <div className="bg-white rounded-xl border">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Referral History</h2>
        </div>

        {isLoading ? (
          <div className="p-8 text-center">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
            <p className="text-muted-foreground">Loading referral history...</p>
          </div>
        ) : referrals?.length === 0 ? (
          <div className="p-8 text-center">
            <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">
              No friends have joined using your referral link yet.
            </p>
            <p className="text-sm text-muted-foreground">
              Share your link above to start earning rewards!
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {referrals.map((referral) => (
              <div key={referral.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    {referral.referred_user?.avatar_url ? (
                      <img
                        src={referral.referred_user.avatar_url}
                        alt={referral.referred_user.display_name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-lg font-semibold text-gray-600">
                        {referral.referred_user?.display_name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold">
                      {referral.referred_user?.display_name || "Anonymous"}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Joined {new Date(referral.referred_user?.created_at || referral.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-600">
                    <Gem className="h-4 w-4" />
                    <span className="font-semibold">+{referral.gem_reward || 0}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Gems earned</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* How it works */}
      <div className="mt-8 bg-blue-50 rounded-xl p-6">
        <h3 className="font-semibold text-lg mb-4">How It Works</h3>
        <ol className="space-y-3 text-sm text-blue-800">
          <li>1. Share your unique referral link with friends</li>
          <li>2. Friends sign up using your link</li>
          <li>3. When they start learning (complete their first lesson), you earn gems!</li>
          <li>4. The more friends who join, the more gems you earn</li>
        </ol>
      </div>
    </div>
  );
}
