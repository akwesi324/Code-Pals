/**
 * AdminEditDialog – Reusable dialog for editing admin items (languages, units, lessons, questions, notes).
 * Renders form fields dynamically based on the fields configuration passed in.
 */
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

export [];
}



export function AdminEditDialog({
  open, onOpenChange, title, fields, initialValues, onSave, loading
}) {
  const [values, setValues] = useState>(initialValues);

  // Reset values when dialog opens with new data
  useEffect(() => {
    if (open) setValues(initialValues);
  }, [open, initialValues]);

  const handleSave = async () => {
    await onSave(values);
    onOpenChange(false);
  };

  return (
    
      
        
          {title}
        
        
          {fields.map((field) => (
            
              {field.label}
              {field.type === "textarea" ? (
                 setValues({ ...values, [field.key]).target.value })}
                  className="bg-slate-700 border-slate-600 mt-1"
                />
              ) : field.type === "select" ? (
                 setValues({ ...values, [field.key]).target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-md bg-slate-700 border border-slate-600 text-white"
                >
                  {field.options?.map((opt) => (
                    {opt.label}
                  ))}
                
              ) : (
                 setValues({ ...values, [field.key]).target.value })}
                  className="bg-slate-700 border-slate-600 mt-1"
                />
              )}
            
          ))}
        
        
           onOpenChange(false)} className="border-slate-600">
            Cancel
          
          
            {loading ?  }}
            Save Changes
          
        
      
    
  );
}




