import { useState } from "react";
import { ChevronLeft, ChevronRight, Flame, Snowflake } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStreakHistory } from "@/hooks/useStreakHistory";



export function StreakCalendar({ 
  currentStreak, 
  streakFreezeCount,
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { data} = [] } = useStreakHistory();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Build lookup sets from permanent history
  const practiceDays = new Set();
  const frozenDays = new Set();

  for (const entry of history) {
    if (entry.activity_type === "practice") {
      practiceDays.add(entry.activity_date);
    } else if (entry.activity_type === "freeze") {
      frozenDays.add(entry.activity_date);
    }
  }

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      const d = new Date(prev);
      d.setMonth(prev.getMonth() + (direction === "next" ? 1 : -1));
      return d;
    });
  };

  const getDayStatus = (day): "streak" | "frozen" | "future" | "none" => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    if (date > today) return "future";
    const dateStr = date.toISOString().split("T")[0];
    if (frozenDays.has(dateStr)) return "frozen";
    if (practiceDays.has(dateStr)) return "streak";
    return "none";
  };

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  return (
    
      {/* Header */}
      
        Streak Calendar
        
           navigateMonth("prev")} className="p-1 hover:bg-muted rounded-lg transition-colors">
            
          
          
            {monthNames[month]} {year}
          
           navigateMonth("next")} className="p-1 hover:bg-muted rounded-lg transition-colors">
            
          
        
      

      {/* Day headers */}
      
        {["S","M","T","W","T","F","S"].map((d, i) => (
          {d}
        ))}
      

      {/* Calendar grid */}
      
        {Array.from({ length) }).map((_, i) => (
          
        ))}
        {Array.from({ length) }).map((_, i) => {
          const day = i + 1;
          const status = getDayStatus(day);
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          return (
            
              {status === "streak" && }
              {status === "frozen" && }
              {day}
            
          );
        })}
      

      {/* Legend */}
      
        
          
            
          
          Practice day
        
        
          
            
          
          Freeze used
        
      

      {/* Stats */}
      
        
          
          {currentStreak} day streak
        
        
          
          {streakFreezeCount} freezes
        
      
    
  );
}




