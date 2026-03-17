import { useState } from "react";
import { BookOpen, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useIsMobile } from "@/hooks/use-mobile";



export function UnitNotes({ unitId, isAccessible }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const { data} = [], isLoading } = useUnitNotes(isAccessible ? unitId );
  const isMobile = useIsMobile();

  if (isAccessible) {
    return (
      
        
      
    );
  }

  const handleOpen = () => {
    setSelectedNote(null);
    setIsOpen(true);
  };

  const renderNoteContent = (note) => (
    
      {note.content.split("\n").map((line, i) => {
        if (line.startsWith("## ")) {
          return {line.replace("## ", "")};
        }
        if (line.startsWith("### ")) {
          return {line.replace("### ", "")};
        }
        if (line.startsWith("- ")) {
          return {line.replace("- ", "")};
        }
        if (line.startsWith("```")) return null;
        if (line.trim() === "") return ;
        return {line};
      })}
    
  );

  return (
    
      
        
      

      
        
          
            
              {selectedNote && isMobile ? (
                 setSelectedNote(null)}>
                  
                
              ) : (
                
              )}
              {selectedNote ? selectedNote.title : "Study Notes"}
            
            
              Browse and read study notes for this unit
            
          

          {isMobile ? (
            /* Mobile) column, list or detail – full height */
            
              {selectedNote ? (
                {renderNoteContent(selectedNote)}
              ) : (
                
                  {isLoading ? (
                    Loading...
                  ) }.length === 0 ? (
                    No notes available yet
                  ) : (
                    notes.map((note) => (
                       setSelectedNote(note)}
                        className="w-full text-left p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors flex items-center justify-between"
                      >
                        
                          
                          {note.title}
                        
                        
                      
                    ))
                  )}
                
              )}
            
          ) : (
            /* Desktop: two-column split – full height */
            
              
                
                  
                    {isLoading ? (
                      Loading...
                    ) }.length === 0 ? (
                      No notes available yet
                    ) : (
                      notes.map((note) => (
                         setSelectedNote(note)}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            selectedNote?.id === note.id
                              ? "bg-primary text-primary-foreground"
                              : "hover}-muted"
                          }`}
                        >
                          {note.title}
                        
                      ))
                    )}
                  
                
              

              
                
                  {selectedNote ? (
                    
                      {selectedNote.title}
                      {renderNoteContent(selectedNote)}
                    
                  ) : (
                    
                      
                        
                        Select a note to read
                      
                    
                  )}
                
              
            
          )}
        
      
    
  );
}




