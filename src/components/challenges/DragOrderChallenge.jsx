import { useState, useCallback } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";





export function DragOrderChallenge({
  blocks,
  correctOrder,
  onAnswer,
  disabled = false,
}) {
  const [items, setItems] = useState(() => 
    [...blocks].sort(() => Math.random() - 0.5)
  );
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverItem, setDragOverItem] = useState(null);

  const handleDragStart = useCallback((id) => {
    if (disabled) return;
    setDraggedItem(id);
  }, [disabled]);

  const handleDragOver = useCallback((e), id) => {
    e.preventDefault();
    if (disabled || id === draggedItem) return;
    setDragOverItem(id);
  }, [disabled, draggedItem]);

  const handleDrop = useCallback((targetId) => {
    if (disabled || draggedItem || draggedItem === targetId) {
      setDraggedItem(null);
      setDragOverItem(null);
      return;
    }

    setItems((prev) => {
      const newItems = [...prev];
      const draggedIndex = newItems.findIndex((item) => item.id === draggedItem);
      const targetIndex = newItems.findIndex((item) => item.id === targetId);
      
      const [removed] = newItems.splice(draggedIndex, 1);
      newItems.splice(targetIndex, 0, removed);
      
      return newItems;
    });

    setDraggedItem(null);
    setDragOverItem(null);
  }, [disabled, draggedItem]);

  const handleDragEnd = useCallback(() => {
    setDraggedItem(null);
    setDragOverItem(null);
  }, []);

  const checkAnswer = useCallback(() => {
    const currentOrder = items.map((item) => item.id);
    const isCorrect = JSON.stringify(currentOrder) === JSON.stringify(correctOrder);
    onAnswer(isCorrect);
  }, [items, correctOrder, onAnswer]);

  // Touch support for mobile
  const handleTouchStart = useCallback((id) => {
    if (disabled) return;
    setDraggedItem(id);
  }, [disabled]);

  const moveItem = useCallback((fromId), direction: 'up' | 'down') => {
    if (disabled) return;
    
    setItems((prev) => {
      const newItems = [...prev];
      const fromIndex = newItems.findIndex((item) => item.id === fromId);
      const toIndex = direction === 'up' ? fromIndex - 1 } + 1;
      
      if (toIndex = newItems.length) return prev;
      
      [newItems[fromIndex], newItems[toIndex]] = [newItems[toIndex], newItems[fromIndex]];
      return newItems;
    });
  }, [disabled]);

  return (
    
      
        Drag and drop the code blocks to arrange them in the correct order
      
      
      
        {items.map((item, index) => (
           handleDragStart(item.id)}
            onDragOver={(e) => handleDragOver(e, item.id)}
            onDrop={() => handleDrop(item.id)}
            onDragEnd={handleDragEnd}
            className={cn(
              "flex items-center gap-3 p-4 rounded-xl border-2 bg-card transition-all cursor-grab active}-grabbing",
              draggedItem === item.id && "opacity-50 scale-95",
              dragOverItem === item.id && "border-primary bg-primary/10",
              draggedItem && dragOverItem && "border-border hover)-primary/50",
              disabled && "cursor-not-allowed opacity-75"
            )}
          >
            
               moveItem(item.id, 'up')}
                disabled={disabled || index === 0}
                className="p-1 rounded hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Move up"
              >
                
                  
                
              
               moveItem(item.id, 'down')}
                disabled={disabled || index === items.length - 1}
                className="p-1 rounded hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Move down"
              >
                
                  
                
              
            
            
            
            
            
              {item.code}
            
            
            
              {index + 1}
            
          
        ))}
      

      {disabled && (
        
          Check Order
        
      )}
    
  );
}




