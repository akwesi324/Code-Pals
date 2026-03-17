/**
 * SoundManager – Admin panel for managing sound effects and background music.
 * Supports both URL input and file upload to storage.
 */
import { useState, useRef } from "react";
import { Loader2, Volume2, Upload, Play, Pause, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useSoundSettings, useUpdateSoundSetting, useCreateSoundSetting } from "@/hooks/useSoundSettings";
import { supabase } from "@/integrations/supabase/client";

export function SoundManager() {
  const { toast } = useToast();
  const { data} = [], isLoading } = useSoundSettings();
  const updateSound = useUpdateSoundSetting();
  const createSound = useCreateSoundSetting();
  const [playing, setPlaying] = useState(null);
  const [uploading, setUploading] = useState(null);
  const [urlInputs, setUrlInputs] = useState>({});
  const audioRef = useRef(null);

  const [newSound, setNewSound] = useState({ sound_key: "", label: "", sound_url: "" });

  const handlePlay = (url), key) => {
    if (playing === key) {
      audioRef.current?.pause();
      setPlaying(null);
      return;
    }
    if (audioRef.current) audioRef.current.pause();
    const audio = new Audio(url);
    audio.onended = () => setPlaying(null);
    audio.play().catch(() => toast({ title: "Can't play audio", variant: "destructive" }));
    audioRef.current = audio;
    setPlaying(key);
  };

  const handleUrlSave = async (sound) => {
    const url = urlInputs[sound.id] ?? sound.sound_url ?? "";
    try {
      await updateSound.mutateAsync({ id}.id, sound_url) || null });
      toast({ title: `${sound.label} URL updated` });
    } catch {
      toast({ title: "Error updating sound", variant: "destructive" });
    }
  };

  const handleFileUpload = async (sound), file) => {
    setUploading(sound.id);
    try {
      const ext = file.name.split(".").pop();
      const path = `${sound.sound_key}.${ext}`;
      const { error} } = await supabase.storage
        .from("sounds")
        .upload(path, file, { upsert) });
      if (uploadError) throw uploadError;

      const { data} } = supabase.storage.from("sounds").getPublicUrl(path);
      await updateSound.mutateAsync({ id}.id, sound_url).publicUrl });
      setUrlInputs((prev) => ({ ...prev, [sound.id]).publicUrl }));
      toast({ title: `${sound.label} uploaded` });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(null);
    }
  };

  const handleCreateSound = async () => {
    if (newSound.sound_key || newSound.label) {
      toast({ title: "Key and label are required", variant: "destructive" });
      return;
    }
    try {
      await createSound.mutateAsync({
        sound_key: newSound.sound_key,
        label}.label,
        sound_url).sound_url || null,
      });
      setNewSound({ sound_key: "", label: "", sound_url: "" });
      toast({ title: "Sound setting created" });
    } catch {
      toast({ title: "Error creating sound", variant: "destructive" });
    }
  };

  if (isLoading) {
    return ;
  }

  return (
    
      
        
        Sound Effects & Music
      

      {/* Existing Sounds */}
      
        {sounds.map((sound) => (
           setUrlInputs((prev) => ({ ...prev, [sound.id]) }))}
            onSave={() => handleUrlSave(sound)}
            onPlay={() => sound.sound_url && handlePlay(sound.sound_url, sound.id)}
            onFileUpload={(file) => handleFileUpload(sound, file)}
            onToggleActive={async (active) => {
              await updateSound.mutateAsync({ id}.id, is_active) });
            }}
            isPlaying={playing === sound.id}
            isUploading={uploading === sound.id}
            isSaving={updateSound.isPending}
          />
        ))}
      

      {/* Add New Sound */}
      
        Add Custom Sound
        
          
            Key (unique)
             setNewSound({ ...newSound, sound_key).target.value })} className="bg-slate-600 border-slate-500" placeholder="level_up" />
          
          
            Label
             setNewSound({ ...newSound, label).target.value })} className="bg-slate-600 border-slate-500" placeholder="Level Up Sound" />
          
          
            URL (optional)
             setNewSound({ ...newSound, sound_url).target.value })} className="bg-slate-600 border-slate-500" placeholder="https://..." />
          
        
        
          Add Sound
        
      
    
  );
}

function SoundRow({
  sound, urlInput, onUrlChange, onSave, onPlay, onFileUpload, onToggleActive,
  isPlaying, isUploading, isSaving,
}) {
  const fileRef = useRef(null);

  return (
    
      
        
          {sound.label}
          Key: {sound.sound_key}
        
        
          
          {sound.sound_url && (
            
              {isPlaying ?  : }
            
          )}
        
      
      
         onUrlChange(e.target.value)}
          className="bg-slate-600 border-slate-500 flex-1"
          placeholder="Sound URL..."
        />
        
          Save
        
         {
            const file = e.target.files?.[0];
            if (file) onFileUpload(file);
          }}
        />
         fileRef.current?.click()}
          disabled={isUploading}
          className="border-slate-500 text-slate-100 bg-transparent hover:bg-slate-700/40"
        >
          {isUploading ? (
            
          ) : (
            
              
              Choose file
            
          )}
        
      
    
  );
}




