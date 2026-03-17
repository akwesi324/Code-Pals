import { ShoppingBag, Heart, Zap, Gem, Infinity, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUserProfile } from "@/hooks/useUserProgress";
import { usePurchaseHeartRefill, usePurchaseStreakFreeze, usePurchaseDoubleXP } from "@/hooks/useShop";
import { useShopItems } from "@/hooks/useShopItems";
import { toast } from "sonner";

const premiumFeatures = [
  "Unlimited hearts",
  "No ads",
  "Unlimited streak freezes",
  "Progress insights",
  "Personalized practice",
];

export default function Shop() {
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const { data: dbItems = [], isLoading: itemsLoading } = useShopItems();
  const purchaseHeartRefill = usePurchaseHeartRefill();
  const purchaseStreakFreeze = usePurchaseStreakFreeze();
  const purchaseDoubleXP = usePurchaseDoubleXP();

  const gems = profile?.gems ?? 0;
  const streakFreezes = profile?.streak_freeze_count ?? 0;

  const getPurchaseHandler = (actionType) => {
    switch (actionType) {
      case "heart_refill": return () => purchaseHeartRefill.mutate();
      case "streak_freeze": return () => purchaseStreakFreeze.mutate();
      case "double_xp": return () => purchaseDoubleXP.mutate();
      default: return () => {};
    }
  };

  const handlePurchase = async (item) => {
    if (gems < item.gem_cost) {
      toast.error("Not enough gems!");
      return;
    }

    try {
      await getPurchaseHandler(item.action_type)();
      toast.success(`Purchased ${item.name}!`);
    } catch (error) {
      toast.error("Purchase failed. Please try again.");
    }
  };

  if (profileLoading || itemsLoading) {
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <ShoppingBag className="h-8 w-8 text-purple-600" />
          Shop
        </h1>
        <p className="text-muted-foreground">
          Spend your gems on power-ups and premium features
        </p>
      </div>

      {/* User Gems */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-1">Your Gems</h2>
            <p className="text-yellow-100">Use gems to purchase items below</p>
          </div>
          <div className="text-3xl font-bold flex items-center gap-2">
            <Gem className="h-8 w-8" />
            {gems}
          </div>
        </div>
      </div>

      {/* Shop Items */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Database Items */}
        {dbItems.map((item) => (
          <ShopItemCard
            key={item.id}
            item={item}
            gems={gems}
            onPurchase={() => handlePurchase(item)}
          />
        ))}

        {/* Default Items */}
        <ShopItemCard
          item={{
            id: "heart_refill",
            name: "Heart Refill",
            description: "Refill your hearts to maximum",
            gem_cost: 50,
            action_type: "heart_refill",
            icon: Heart,
          }}
          gems={gems}
          onPurchase={() => handlePurchase({ action_type: "heart_refill" })}
        />

        <ShopItemCard
          item={{
            id: "streak_freeze",
            name: "Streak Freeze",
            description: "Protect your streak for one day",
            gem_cost: 30,
            action_type: "streak_freeze",
            icon: Zap,
          }}
          gems={gems}
          onPurchase={() => handlePurchase({ action_type: "streak_freeze" })}
        />

        <ShopItemCard
          item={{
            id: "double_xp",
            name: "Double XP",
            description: "2x XP for 1 hour",
            gem_cost: 100,
            action_type: "double_xp",
            icon: Gem,
          }}
          gems={gems}
          onPurchase={() => handlePurchase({ action_type: "double_xp" })}
        />
      </div>

      {/* Premium Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Infinity className="h-6 w-6 text-purple-600" />
          Premium Features
        </h2>
        
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Unlock Premium</h3>
          <p className="text-purple-100 mb-6">
            Get all premium features and enhance your learning experience
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3">Premium Features:</h4>
              <ul className="space-y-2">
                {premiumFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">$9.99</div>
              <div className="text-purple-200 mb-4">per month</div>
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopItemCard({ item, gems, onPurchase }) {
  const canAfford = gems >= item.gem_cost;
  const Icon = item.icon || Gem;

  return (
    <div className={cn(
      "bg-white rounded-xl border p-6 transition-all hover:shadow-lg",
      !canAfford && "opacity-60"
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-purple-100 rounded-lg">
          <Icon className="h-6 w-6 text-purple-600" />
        </div>
        <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
          <Gem className="h-4 w-4 text-yellow-600" />
          <span className="font-semibold text-yellow-700">{item.gem_cost}</span>
        </div>
      </div>

      <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
      <p className="text-muted-foreground text-sm mb-4">{item.description}</p>

      <Button
        onClick={onPurchase}
        disabled={!canAfford}
        className="w-full"
        variant={canAfford ? "default" : "outline"}
      >
        {canAfford ? "Purchase" : "Not enough gems"}
      </Button>
    </div>
  );
}
