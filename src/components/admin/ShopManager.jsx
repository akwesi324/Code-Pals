/**
 * ShopManager – Admin panel for managing shop items (add/edit/delete).
 */
import { useState } from "react";
import { Loader2, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  useShopItems, useCreateShopItem, useUpdateShopItem, useDeleteShopItem,
} from "@/hooks/useShopItems";
import { AdminEditDialog, EditField } from "./AdminEditDialog";

const actionTypes = [
  { value: "heart_refill", label: "Heart Refill" },
  { value: "streak_freeze", label: "Streak Freeze" },
  { value: "double_xp", label: "Double XP" },
  { value: "custom", label: "Custom" },
];

const colorOptions = [
  { value: "bg-destructive", label: "Red" },
  { value: "bg-secondary", label: "Blue" },
  { value: "bg-golden", label: "Gold" },
  { value: "bg-primary", label: "Primary" },
  { value: "bg-green-600", label: "Green" },
  { value: "bg-purple-600", label: "Purple" },
];

export function ShopManager() {
  const { toast } = useToast();
  const { data} = [], isLoading } = useShopItems();
  const createItem = useCreateShopItem();
  const updateItem = useUpdateShopItem();
  const deleteItem = useDeleteShopItem();

  const [newItem, setNewItem] = useState({
    title: "", description: "", icon: "🎁", price: 100,
    currency: "gems", color: "bg-primary", action_type: "custom",
    is_active}, order_index),
  });

  const [editDialog, setEditDialog] = useState;
    onSave: (values)) => Promise;
  }>({ open}, title: "", fields: [], initialValues: {}, onSave) () => {} });

  const handleCreate = async () => {
    if (newItem.title) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }
    try {
      await createItem.mutateAsync({ ...newItem, order_index).length });
      setNewItem({ title: "", description: "", icon: "🎁", price: 100, currency: "gems", color: "bg-primary", action_type: "custom", is_active}, order_index) });
      toast({ title: "Shop item created" });
    } catch {
      toast({ title: "Error creating item", variant: "destructive" });
    }
  };

  const editItem = (item) => {
    setEditDialog({
      open),
      title: `Edit ${item.title}`,
      fields: [
        { key: "title", label: "Title", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "icon", label: "Icon (Emoji)", type: "text" },
        { key: "price", label: "Price", type: "text" },
        { key: "color", label: "Color", type: "select", options} },
        { key: "action_type", label: "Action Type", type: "select", options} },
      ],
      initialValues: {
        title: item.title, description: item.description, icon: item.icon,
        price: String(item.price), color: item.color, action_type}.action_type,
      },
      onSave: async (values) => {
        await updateItem.mutateAsync({
          id: item.id, title: values.title, description: values.description,
          icon: values.icon, price)(values.price) || 100,
          color: values.color, action_type}.action_type,
        });
        toast({ title: "Shop item updated" });
      },
    });
  };

  if (isLoading) {
    return ;
  }

  return (
    
       setEditDialog((prev) => ({ ...prev, open }))} />

      {/* Create Form */}
      
        
          
          Add Shop Item
        
        
          
            Title
             setNewItem({ ...newItem, title).target.value })} className="bg-slate-600 border-slate-500" placeholder="XP Boost" />
          
          
            Icon (Emoji)
             setNewItem({ ...newItem, icon).target.value })} className="bg-slate-600 border-slate-500" placeholder="🎁" />
          
          
            Description
             setNewItem({ ...newItem, description).target.value })} className="bg-slate-600 border-slate-500" placeholder="Boost your XP earning" />
          
          
            Price (Gems)
             setNewItem({ ...newItem, price)(e.target.value) || 0 })} className="bg-slate-600 border-slate-500" min={0} />
          
          
            Action Type
             setNewItem({ ...newItem, action_type) })}>
              
              
                {actionTypes.map((t) => {t.label})}
              
            
          
          
            Color
             setNewItem({ ...newItem, color) })}>
              
              
                {colorOptions.map((c) => {c.label})}
              
            
          
        
        
          {createItem.isPending ?  : }
          Add Item
        
      

      {/* Existing Items */}
      
        Shop Items ({items.length})
        
          {items.map((item) => (
            
              
                
                  
                    {item.icon}
                    {item.title}
                    {item.is_active && Inactive}
                  
                  {item.description}
                  
                    💎 {item.price}
                    {item.action_type}
                  
                
                
                   editItem(item)} className="text-amber-400 hover:text-amber-300">✏️
                   {
                    if (confirm(`Delete "${item.title}"?`)) deleteItem.mutate(item.id);
                  }} className="text-red-400 hover:text-red-300">
                    
                  
                
              
            
          ))}
          {items.length === 0 && No shop items}
        
      
    
  );
}




