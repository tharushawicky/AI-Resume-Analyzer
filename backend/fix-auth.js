import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'services', 'openRouterService.js');
let content = fs.readFileSync(filePath, 'utf8');

// Find and replace the broken Authorization line
// Original (broken): 'Authorization': `Bearer `
// Fixed: 'Authorization': `Bearer ${apiKey}`,

const oldLine = "'Authorization': `Bearer `,";
const newLine = "'Authorization': `Bearer ${apiKey}`,";

if (content.includes(oldLine)) {
  content = content.replace(oldLine, newLine);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('✅ Authorization header fixed!');
} else {
  console.log('ℹ️  Checking if already fixed or different pattern...');
  if (content.includes('Bearer ${apiKey}')) {
    console.log('✅ Already fixed! Authorization header looks correct.');
  } else {
    console.log('⚠️  Could not find expected pattern. Checking content...');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      if (line.includes('Authorization')) {
        console.log(`Line ${i + 1}: ${line}`);
      }
    });
  }
}
