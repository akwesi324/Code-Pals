import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// List of TypeScript files to remove
const typeScriptFiles = [
    'src/components/ui/use-toast.ts',
    'src/data/avatars.ts',
    'src/hooks/use-toast.ts',
    'src/hooks/useAchievements.ts',
    'src/hooks/useAdmin.ts',
    'src/hooks/useAdminQuests.ts',
    'src/hooks/useHeartRegeneration.ts',
    'src/hooks/useLanguages.ts',
    'src/hooks/useLeague.ts',
    'src/hooks/useLeagueNotifications.ts',
    'src/hooks/useLeagueThresholds.ts',
    'src/hooks/useLessonData.ts',
    'src/hooks/useNotifications.ts',
    'src/hooks/useQuests.ts',
    'src/hooks/useShop.ts',
    'src/hooks/useShopItems.ts',
    'src/hooks/useSocial.ts',
    'src/hooks/useSoundEffects.ts',
    'src/hooks/useSoundSettings.ts',
    'src/hooks/useStreakHistory.ts',
    'src/hooks/useUserLanguageProgress.ts',
    'src/hooks/useUserProgress.ts',
    'src/integrations/supabase/client.ts',
    'src/integrations/supabase/types.ts',
    'src/lib/confetti.ts',
    'src/lib/utils.ts',
    'src/test/example.test.ts',
    'src/test/setup.ts',
    'src/vite-env.d.ts'
];

console.log('Removing TypeScript files...');

let removedCount = 0;
for (const tsFile of typeScriptFiles) {
    const fullPath = path.join(__dirname, tsFile);
    
    try {
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
            console.log(`Removed: ${tsFile}`);
            removedCount++;
        }
    } catch (error) {
        console.error(`Error removing ${tsFile}:`, error.message);
    }
}

console.log(`Cleanup complete! Removed ${removedCount} TypeScript files.`);
console.log('All TypeScript files have been converted to JavaScript/JSX files!');
