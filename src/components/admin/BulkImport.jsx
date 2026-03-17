import { useState, useRef } from "react";
import { Upload, FileJson, FileSpreadsheet, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguages, useUnits, useLessons } from "@/hooks/useAdmin";
import { useQueryClient } from "@tanstack/react-query";





const BATCH_SIZE = 100;

export function BulkImport() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);
  
  const [importType, setImportType] = useState("lessons");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedLesson, setSelectedLesson] = useState("");
  const [jsonContent, setJsonContent] = useState("");
  const [csvContent, setCsvContent] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(null);

  const { data} = [] } = useLanguages();
  const { data} = [] } = useUnits(selectedLanguage);
  const { data} = [] } = useLessons(selectedUnit);

  const parseCSV = (csv): Record[] => {
    const lines = csv.trim().split("\n");
    if (lines.length  h.trim().replace(/^"|"$/g, ""));
    const rows}[] = [];

    for (let i = 1; i  = {};
      headers.forEach((header, idx) => {
        row[header] = values[idx] || "";
      });
      rows.push(row);
    }

    return rows;
  };

  const handleFileUpload = async (e)) => {
    const file = e.target.files?.[0];
    if (file) return;

    const content = await file.text();
    const isJSON = file.name.endsWith(".json");

    if (isJSON) {
      setJsonContent(content);
      setCsvContent("");
    } else {
      setCsvContent(content);
      setJsonContent("");
    }
  };

  const importLessons = async (data)): Promise => {
    let success = 0;
    const errors}[] = [];
    
    // Process in batches
    const batches}[] = [];
    for (let i = 0; i  setTimeout(resolve, 50));
    }

    return { success, errors };
  };

  const importQuestions = async (data)): Promise => {
    let success = 0;
    const errors}[] = [];
    
    // Process in batches
    const batches}[] = [];
    for (let i = 0; i  o.trim());
            }
          }

          // Parse blocks for drag-order
          let blocks = item.blocks;
          if (typeof blocks === "string") {
            try {
              blocks = JSON.parse(blocks);
            } catch {
              blocks = undefined;
            }
          }

          // Parse correct_order for drag-order
          let correct_order = item.correct_order;
          if (typeof correct_order === "string") {
            try {
              correct_order = JSON.parse(correct_order);
            } catch {
              correct_order = correct_order.split("|").map((o) => o.trim());
            }
          }

          const { error } = await supabase.from("questions").insert({
            lesson_id: selectedLesson,
            type: item.type,
            instruction: item.instruction,
            code: item.code || null,
            answer: item.answer || null,
            options: options || null,
            blocks: blocks || null,
            correct_order: correct_order || null,
            hint: item.hint || null,
            initial_code: item.initial_code || null,
            expected_output: item.expected_output || null,
            order_index}.order_index || 0,
            xp_reward).xp_reward || 10,
          });

          if (error) throw error;
          success++;
        } catch (err) {
          errors.push(`Question "${item.instruction?.substring(0, 30)}...": ${err.message}`);
        }
      }
      
      // Update progress
      const imported = (batchIndex + 1) * BATCH_SIZE;
      setProgress({
        current).min(imported, data.length),
        total: data.length,
        percent}.round((Math.min(imported, data.length) / data.length) * 100),
      });
      
      // Yield to UI thread
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    return { success, errors };
  };

  const handleImport = async () => {
    if (importType === "lessons" && selectedUnit) {
      toast({ title: "Please select a unit", variant: "destructive" });
      return;
    }
    if (importType === "questions" && selectedLesson) {
      toast({ title: "Please select a lesson", variant: "destructive" });
      return;
    }

    setIsImporting(true);
    setResult(null);
    setProgress(null);

    try {
      let data};

      if (jsonContent) {
        data = JSON.parse(jsonContent);
        if (Array.isArray(data)) {
          data = [data];
        }
      } else if (csvContent) {
        data = parseCSV(csvContent);
      } else {
        toast({ title: "No data to import", variant: "destructive" });
        return;
      }

      const importResult =
        importType === "lessons" ? await importLessons(data) : await importQuestions(data);

      setResult(importResult);

      if (importResult.success > 0) {
        toast({ title: `Successfully imported ${importResult.success} ${importType}` });
        queryClient.invalidateQueries({ queryKey: ["lessons"] });
        queryClient.invalidateQueries({ queryKey: ["questions"] });
      }

      if (importResult.errors.length > 0) {
        toast({
          title: `${importResult.errors.length} errors occurred`,
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({ title: `Import failed: ${err.message}`, variant: "destructive" });
    } finally {
      setIsImporting(false);
    }
  };

  const sampleLessonsCSV = `title,order_index
"Introduction to Loops",0
"While Loops",1
"For Loops",2`;

  const sampleQuestionsCSV = `type,instruction,code,answer,options,hint
"fill-blank","Complete the print statement","print(___)","Hello|World","""Hello""|""World""|""Hi""|""Bye""","Use print to display text"
"multiple-choice","What does print() do?","","0","""Displays output""|""Takes input""|""Creates variable""|""Imports module""","Think about output"`;

  const sampleLessonsJSON = JSON.stringify(
    [
      { title: "Introduction to Loops", order_index} },
      { title: "While Loops", order_index} },
      { title: "For Loops", order_index) },
    ],
    null,
    2
  );

  const sampleQuestionsJSON = JSON.stringify(
    [
      {
        type: "fill-blank",
        instruction: "Complete the print statement",
        code: 'print(___)',
        answer: '"Hello, World"',
        options: ['"Hello, World"', '"Hi"', '"Bye"', '"Test"'],
        hint: "Use quotes around the string",
      },
      {
        type: "multiple-choice",
        instruction: "What does print() do?",
        options: ["Displays output", "Takes input", "Creates variable", "Imports module"],
        answer: "0",
      },
    ],
    null,
    2
  );

  return (
    
      
        
          
          Bulk Import
        
        
          1) Choose what to import, 2) Select where it goes, 3) Paste JSON/CSV or upload a file, 4) Click Import.
        

        
          {/* Import Type Selection */}
          
            What do you want to import?
             setImportType(v as "lessons" | "questions")}
            >
              
                
              
              
                Lessons
                Questions
              
            
          

          {/* Selectors */}
          
            
              Language
              
                
                  
                
                
                  {languages.map((lang) => (
                    
                      {lang.icon} {lang.name}
                    
                  ))}
                
              
            
            
              Unit
              
                
                  
                
                
                  {units.map((unit) => (
                    
                      {unit.title}
                    
                  ))}
                
              
            
            {importType === "questions" && (
              
                Lesson
                
                  
                    
                  
                  
                    {lessons.map((lesson) => (
                      
                        {lesson.title}
                      
                    ))}
                  
                
              
            )}
          

          {/* Input Methods */}
          
            
              
                
                JSON
              
              
                
                CSV
              
              
                
                Upload File
              
            

            
               setJsonContent(e.target.value)}
                className="bg-slate-700 border-slate-600 min-h-[200px] font-mono text-sm"
                placeholder="Paste your JSON array here..."
              />
              
                
                  Show example format
                
                
                  {importType === "lessons" ? sampleLessonsJSON }}
                
              
            

            
               setCsvContent(e.target.value)}
                className="bg-slate-700 border-slate-600 min-h-[200px] font-mono text-sm"
                placeholder="Paste your CSV content here..."
              />
              
                
                  Show example format
                
                
                  {importType === "lessons" ? sampleLessonsCSV }}
                
              
            

            
               fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center cursor-pointer hover:border-amber-500 transition-colors"
              >
                
                Click to upload a JSON or CSV file
                Supports .json and .csv files
              
              
            
          

          {/* Progress Bar */}
          {progress && isImporting && (
            
              
                Importing...
                {progress.current} / {progress.total}
              
              
            
          )}

          {/* Import Button */}
          
            {isImporting ? (
              
                
                Importing... {progress ? `${progress.percent}%` : ""}
              
            ) : (
              
                
                Import {importType}
              
            )}
          

          {/* Result */}
          {result && (
            
              {result.success > 0 && (
                
                  
                  Successfully imported {result.success} items
                
              )}
              {result.errors.length > 0 && (
                
                  
                    
                    {result.errors.length} errors:
                  
                  
                    {result.errors.map((err, i) => (
                      {err}
                    ))}
                  
                
              )}
            
          )}
        
      
    
  );
}




