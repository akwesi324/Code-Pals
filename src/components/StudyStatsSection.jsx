/**
 * StudyStatsSection – Monthly study calendar heatmap and time-per-language bar chart.
 */
import { useStudyStats } from "@/hooks/useUserProgress";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { Loader2, Calendar, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const HEATMAP_WEEKS = 12;
const DAYS_PER_WEEK = 7;

function StudyHeatmap() {
  const { data, isLoading } = useStudyStats();

  if (isLoading || data) {
    return (
      
        
      
    );
  }

  const { byDate } = data;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const maxMinutes = Math.max(1, ...Object.values(byDate));

  const cells: { date: string; minutes} }[] = [];
  for (let i = HEATMAP_WEEKS * DAYS_PER_WEEK - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    cells.push({ date}, minutes)[dateStr] || 0 });
  }

  return (
    
      Last {HEATMAP_WEEKS} weeks — minutes studied per day
      
        {cells.map((cell) => {
          const level =
            cell.minutes = maxMinutes
                ? 4
                }.ceil((cell.minutes / maxMinutes) * 4);
          return (
            
          );
        })}
      
    
  );
}

function TimePerLanguageChart() {
  const { data, isLoading } = useStudyStats();

  if (isLoading || data) {
    return (
      
        
      
    );
  }

  const { byLanguage } = data;
  if (byLanguage.length === 0) {
    return (
      
        Complete lessons to see time spent per language here.
      
    );
  }

  const chartConfig = {
    minutes: { label: "Minutes", color: "hsl(var(--primary))" },
  };

  return (
    
      
        
        
        } />
        
      
    
  );
}

export function StudyStatsSection() {
  return (
    
      Study stats

      
        
          
          Monthly activity
        
        
      

      
        
          
          Time per language
        
        
      
    
  );
}




