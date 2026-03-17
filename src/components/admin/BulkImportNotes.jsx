import { useState, useRef } from "react";
import { Upload, FileJson, FileSpreadsheet, Loader2, AlertCircle, CheckCircle, BookOpen } from "lucide-react";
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
import { useLanguages, useUnits } from "@/hooks/useAdmin";
import { useQueryClient } from "@tanstack/react-query";





const BATCH_SIZE = 50;

export function BulkImportNotes() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);
  
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [jsonContent, setJsonContent] = useState("");
  const [csvContent, setCsvContent] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(null);

  const { data} = [] } = useLanguages();
  const { data} = [] } = useUnits(selectedLanguage);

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

  const importNotes = async (data)): Promise => {
    let success = 0;
    const errors}[] = [];
    
    // Process in batches
    const batches}[] = [];
    for (let i = 0; i  setTimeout(resolve, 50));
    }

    return { success, errors };
  };

  const handleImport = async () => {
    if (selectedUnit) {
      toast({ title: "Please select a unit", variant: "destructive" });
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

      setProgress({ current: 0, total}.length, percent) });
      
      const importResult = await importNotes(data);
      setResult(importResult);

      if (importResult.success > 0) {
        toast({ title: `Successfully imported ${importResult.success} notes` });
        queryClient.invalidateQueries({ queryKey: ["unit-notes"] });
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

  const sampleNotesCSV = `title,content,order_index
"Introduction to Variables","Variables store data values. In Python, you create a variable by assigning a value to it using the = operator.",0
"Data Types","Python h data types: int, float, str, bool, list, tuple, dict, and set.",1`;

  const sampleNotesJSON = JSON.stringify(
    [
      { 
        title: "Introduction to Variables", 
        content: "Variables store data values. In Python, you create a variable by assigning a value to it using the = operator.\n\n## Key Concepts\n- Variables don't need explicit type declaration\n- Use meaningful variable names\n- Follow snake_case naming convention",
        order_index} 
      },
      { 
        title: "Data Types", 
        content: "Python h built-in data types:\n\n### Numeric Types\n- int: whole numbers\n- float: decimal numbers\n\n### Text Type\n- str} of characters",
        order_index) 
      },
    ],
    null,
    2
  );

  return (
    
      
        
          
          Import Study Notes
        
        
          Choose a unit, then paste JSON/CSV or upload a file with note title and content.
        

        
          {/* Selectors */}
          
            
              Language
              
                
                  
                
                
                  {languages.map((lang) => (
                    
                      {lang.icon} {lang.name}
                    
                  ))}
                
              
            
            
              Unit
              
                
                  
                
                
                  {units.map((unit) => (
                    
                      {unit.title}
                    
                  ))}
                
              
            
          

          {/* Input Methods */}
          
            
              
                
                JSON
              
              
                
                CSV
              
              
                
                Upload File
              
            

            
               setJsonContent(e.target.value)}
                className="bg-slate-700 border-slate-600 min-h-[200px] font-mono text-sm"
                placeholder="Paste your JSON array here..."
              />
              
                
                  Show example format
                
                
                  {sampleNotesJSON}
                
              
            

            
               setCsvContent(e.target.value)}
                className="bg-slate-700 border-slate-600 min-h-[200px] font-mono text-sm"
                placeholder="Paste your CSV content here..."
              />
              
                
                  Show example format
                
                
                  {sampleNotesCSV}
                
              
            

            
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
              
                
                Import Notes
              
            )}
          

          {/* Result */}
          {result && (
            
              {result.success > 0 && (
                
                  
                  Successfully imported {result.success} notes
                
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




