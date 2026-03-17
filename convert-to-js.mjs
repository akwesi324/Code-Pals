import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Find all TypeScript and TSX files
function findTypeScriptFiles(dir, files = []) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.isDirectory()) {
            findTypeScriptFiles(fullPath, files);
        } else if (item.name.endsWith('.ts') || item.name.endsWith('.tsx')) {
            files.push(fullPath);
        }
    }
    
    return files;
}

// Convert TypeScript to JavaScript
function convertTypeScriptToJavaScript(tsFilePath) {
    const content = fs.readFileSync(tsFilePath, 'utf8');
    
    // Basic TypeScript to JavaScript conversion
    let jsContent = content
        // Remove type annotations (basic conversion)
        .replace(/:\s*\w*[^=,\{]/g, '')
        // Remove interface declarations
        .replace(/export interface\s+\w+[^{]*\{[^}]*\}/g, '')
        // Remove type imports (keep the import)
        .replace(/import\s+.*\s+from\s+['"][^'"]*['"][^'"]*['"][^'"]*;\s*export\s+\{[^}]*\}/g, (match) => {
            const importMatch = match.match(/import\s+([^{}]+)\s+from\s+['"][^'"]*['"][^'"]*['"]/);
            if (importMatch) {
                return importMatch[0] + ';\n';
            }
            return match.replace(/export\s+\{[^}]*\}/g, '');
        })
        // Remove generic type annotations
        .replace(/<[^>]*>/g, '')
        // Remove enum declarations (keep values)
        .replace(/export\s+enum\s+\w+\s*\{[^}]*\}/g, (match) => {
            const enumMatch = match.match(/export\s+enum\s+(\w+)\s*\{([^}]*)\}/);
            if (enumMatch) {
                const values = enumMatch[1].split(',').map(v => v.trim().split('=').pop().trim());
                return values.map(v => `const ${enumMatch[1].toUpperCase()}_${v.trim()} = "${v.trim()}";`).join('\n') + '\n';
            }
            return '';
        });
    
    const jsFilePath = tsFilePath.replace(/\.tsx?$/, '.jsx');
    
    fs.writeFileSync(jsFilePath, jsContent);
    console.log(`Converted: ${tsFilePath} -> ${jsFilePath}`);
}

// Main conversion function
function convertAllTypeScriptFiles() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const projectDir = __dirname;
    const typeScriptFiles = findTypeScriptFiles(projectDir);
    
    console.log(`Found ${typeScriptFiles.length} TypeScript files to convert...`);
    
    for (const tsFile of typeScriptFiles) {
        try {
            convertTypeScriptToJavaScript(tsFile);
        } catch (error) {
            console.error(`Error converting ${tsFile}:`, error.message);
        }
    }
    
    console.log('Conversion complete!');
}

// Run the conversion
convertAllTypeScriptFiles();
