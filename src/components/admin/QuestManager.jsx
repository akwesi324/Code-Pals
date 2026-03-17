/**
 * QuestManager – Admin panel for managing quests with full edit support.
 */
import { useState } from "react";
import { Loader2, Plus, Trash2, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAdminQuests, useCreateQuest, useDeleteQuest, useUpdateQuest } from "@/hooks/useAdminQuests";
import { AdminEditDialog, EditField } from "./AdminEditDialog";
import { cn } from "@/lib/utils";

const questTypes = [
  { value: "complete_lessons", label: "Complete Lessons" },
  { value: "earn_xp", label: "Earn XP" },
  { value: "perfect_lessons", label: "Perfect Lessons" },
  { value: "maintain_streak", label: "Maintain Streak" },
  { value: "spend_gems", label: "Spend Gems" },
  { value: "correct_answers", label: "Correct Answers" },
];

export function QuestManager() {
  const { toast } = useToast();
  const { data} = [], isLoading } = useAdminQuests();
  const createQuest = useCreateQuest();
  const deleteQuest = useDeleteQuest();
  const updateQuest = useUpdateQuest();

  const [newQuest, setNewQuest] = useState({
    title: "", description: "", quest_type: "complete_lessons",
    target_value: 1, gem_reward}, is_weekly),
  });

  const [editDialog, setEditDialog] = useState;
    onSave: (values)) => Promise;
  }>({ open}, title: "", fields: [], initialValues: {}, onSave) () => {} });

  const handleCreate = async () => {
    if (newQuest.title || newQuest.description) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    try {
      await createQuest.mutateAsync(newQuest);
      setNewQuest({ title: "", description: "", quest_type: "complete_lessons", target_value: 1, gem_reward}, is_weekly) });
      toast({ title: "Quest created successfully" });
    } catch {
      toast({ title: "Error creating quest", variant: "destructive" });
    }
  };

  const editQuest = (quest) => {
    setEditDialog({
      open},
      title: `Edit "${quest.title}"`,
      fields: [
        { key: "title", label: "Title", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "quest_type", label: "Quest Type", type: "select", options} },
        { key: "target_value", label: "Target Value", type: "text" },
        { key: "gem_reward", label: "Gem Reward", type: "text" },
      ],
      initialValues: {
        title: quest.title, description: quest.description, quest_type: quest.quest_type,
        target_value)(quest.target_value), gem_reward}(quest.gem_reward),
      },
      onSave: async (values) => {
        await updateQuest.mutateAsync({
          id: quest.id,
          title: values.title, description: values.description, quest_type: values.quest_type,
          target_value)(values.target_value) || 1,
          gem_reward}(values.gem_reward) || 10,
        });
        toast({ title: "Quest updated" });
      },
    });
  };

  if (isLoading) {
    return ;
  }

  const dailyQuests = quests.filter(q => q.is_weekly);
  const weeklyQuests = quests.filter(q => q.is_weekly);

  return (
    
       setEditDialog((prev) => ({ ...prev, open }))} />

      {/* Create Quest Form */}
      
        
          
          Create New Quest
        
        
          
            Title
             setNewQuest({ ...newQuest, title).target.value })} className="bg-slate-600 border-slate-500" placeholder="Complete 3 lessons" />
          
          
            Quest Type
             setNewQuest({ ...newQuest, quest_type) })}>
              
              
                {questTypes.map((type) => {type.label})}
              
            
          
          
            Description
             setNewQuest({ ...newQuest, description).target.value })} className="bg-slate-600 border-slate-500" placeholder="Complete 3 lessons to earn gems" />
          
          
            Target Value
             setNewQuest({ ...newQuest, target_value)(e.target.value) || 1 })} className="bg-slate-600 border-slate-500" min={1} />
          
          
            Gem Reward
             setNewQuest({ ...newQuest, gem_reward)(e.target.value) || 10 })} className="bg-slate-600 border-slate-500" min={1} />
          
          
             setNewQuest({ ...newQuest, is_weekly) })} />
            Weekly Quest
          
        
        
          {createQuest.isPending ?  : }
          Create Quest
        
      

      {/* Existing Quests */}
      
        
          Daily Quests ({dailyQuests.length})
          
            {dailyQuests.map((quest) => (
               editQuest(quest)} onDelete={() => deleteQuest.mutate(quest.id)} />
            ))}
            {dailyQuests.length === 0 && No daily quests}
          
        
        
          Weekly Quests ({weeklyQuests.length})
          
            {weeklyQuests.map((quest) => (
               editQuest(quest)} onDelete={() => deleteQuest.mutate(quest.id)} />
            ))}
            {weeklyQuests.length === 0 && No weekly quests}
          
        
      
    
  );
}

function QuestCard({ quest, onEdit, onDelete }: {
  quest: { id: string; title: string; description: string; quest_type: string; target_value: number; gem_reward}; is_weekly) };
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    
      
        
          {quest.title}
          {quest.description}
          
            
              {quest.quest_type}
            
            Target: {quest.target_value}
            💎 {quest.gem_reward}
          
        
        
          ✏️
          
            
          
        
      
    
  );
}




