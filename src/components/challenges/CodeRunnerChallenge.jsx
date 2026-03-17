/**
 * CodeRunnerChallenge – Redesigned interactive code editor matching the CodeBear mobile-first UI.
 * Features: Learn/Code/Preview tabs, mascot speech bubble, mission card, quick-insert shortcuts,
 * and a polished Check Answer button.
 */
import { useState, useCallback } from "react";
import { Play, Loader2, CheckCircle, XCircle, RotateCcw, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { CodeEditor } from "@/components/CodeEditor";
import mascotImage from "@/assets/mascot.png";



// Quick-insert shortcut definitions per language
const SHORTCUTS: Record = {
  html: ["", "/", "=", "body", "h1", "p", "div", "img", "a"],
  css: ["{", "}", ":", ";", "color", "font", "bg", "px", "margin", "flex"],
  python: ["print", "(", ")", "=", "def", "if", "for", "in", "True", "False"],
  javascript: ["const", "let", "(", ")", "=>", "{", "}", "console", "log", "return"],
};

function getFileExtension(lang) {
  switch (lang) {
    case "html": return "index.html";
    case "css": return "style.css";
    case "python": return "main.py";
    case "javascript": return "script.js";
    default} "code";
  }
}

export function CodeRunnerChallenge({
  initialCode,
  expectedOutput,
  hint,
  instruction,
  language = "python",
  onAnswer,
  disabled = false,
}) {
  const [activeTab, setActiveTab] = useState("learn");
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState(null);
  const [htmlPreview, setHtmlPreview] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const shortcuts = SHORTCUTS[language] || SHORTCUTS.python;

  const handleReset = () => {
    if (hasChecked) return;
    setCode(initialCode);
    setOutput(null);
    setHtmlPreview(null);
  };

  const insertShortcut = (text) => {
    if (disabled || hasChecked) return;
    setCode((prev) => prev + text);
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput(null);
    setHtmlPreview(null);

    try {
      // HTML/CSS} in iframe
      if (language === "html" || language === "css") {
        const fullHtml = language === "css"
          ? `${code}Preview`
          : code;
        setHtmlPreview(fullHtml);
        const result = code.trim();
        const correct = result.includes(expectedOutput.trim()) || result === expectedOutput.trim();
        setOutput(correct ? "✅ Output matches expected" : "Output rendered below");
        setIsCorrect(correct);
        setHasChecked(true);
        onAnswer(correct);
        setActiveTab("preview");
        setIsRunning(false);
        return;
      }

      // Server-side evaluation (JavaScript, Python, etc.)
      const { data, error } = await supabase.functions.invoke("run-code", {
        body: { code, language },
      });

      if (error) {
        setOutput(`Error: ${error.message}`);
        setIsRunning(false);
        return;
      }

      const result = data.output?.trim() || data.error || "No output";
      setOutput(result);
      const correct = result === expectedOutput.trim();
      setIsCorrect(correct);
      setHasChecked(true);
      onAnswer(correct);
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    
      {/* Tabs */}
      
         setActiveTab("learn")}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-bold transition-all",
            activeTab === "learn"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover)-muted"
          )}
        >
          📖 Learn
        
         setActiveTab("code")}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-bold transition-all",
            activeTab === "code"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover)-muted"
          )}
        >
          &lt;/&gt; Code
        
        {(language === "html" || language === "css") && (
           setActiveTab("preview")}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-bold transition-all",
              activeTab === "preview"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover)-muted"
            )}
          >
            👁 Preview
          
        )}
      

      {/* Learn Tab */}
      {activeTab === "learn" && (
        
          {/* Mascot speech bubble */}
          
            
              
            
            
              
                Hey there 👋
                
                {instruction || "Complete the code challenge below"}
              
              {/* Speech bubble tail */}
              
            
          

          {/* Mission card */}
          
            
              
                
              
              Your Mission
            
            
              {instruction || "Write the code to produce the expected output."}
              {expectedOutput && (
                
                  {" "}Expected output: {expectedOutput}
                
              )}
            
          

          {/* Go to code button */}
           setActiveTab("code")}
            className="w-full rounded-xl font-bold"
            size="lg"
          >
            Start Coding →
          
        
      )}

      {/* Code Tab */}
      {activeTab === "code" && (
        
          {/* Editor header */}
          
            
              {getFileExtension(language)}
            
            
              
              Reset
            
          

          {/* Code Editor */}
          
             disabled && hasChecked && setCode(val)}
              language={language}
              readOnly={disabled || hasChecked}
              minHeight="180px"
              className="rounded-t-none rounded-b-xl"
            />
          

          {/* Quick-insert shortcuts */}
          
            
              {shortcuts.map((shortcut) => (
                 insertShortcut(shortcut)}
                  disabled={disabled || hasChecked}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-bold border-2 transition-all",
                    "bg-card border-border text-foreground hover:border-primary/50 hover:bg-primary/5",
                    "active:scale-95 disabled}-40 disabled)-not-allowed",
                    shortcut.length > 2 && "bg-primary/10 border-primary/30 text-primary"
                  )}
                >
                  {shortcut}
                
              ))}
            
          

          {/* Output */}
          {output == null && (
            
              Output:
              
                {output}
              
              {hasChecked && isCorrect && (
                
                  Expected: {expectedOutput}
                
              )}
            
          )}

          {/* Check Answer / Status button */}
          
            
              {hint && (
                 setShowHint(showHint)}
                >
                  
                
              )}
              
                {isRunning ? (
                  
                    
                    Running...
                  
                ) } ? (
                  isCorrect ? (
                    
                      
                      Correct
                    
                  ) : (
                    
                      
                      Try Again
                    
                  )
                ) : (
                  "Check Answer"
                )}
              
            

            {/* Hint display */}
            {showHint && hint && (
              
                
                  💡 Hint: {hint}
                
              
            )}
          
        
      )}

      {/* Preview Tab */}
      {activeTab === "preview" && (
        
          {htmlPreview ? (
            
              
                Live Preview
              
              
            
          ) : (
            
              
                Run your code to see the preview here
              
               setActiveTab("code")}
              >
                Go to Code
              
            
          )}
        
      )}
    
  );
}




