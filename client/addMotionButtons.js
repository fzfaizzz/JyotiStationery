const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('c:\\Users\\akhta\\Desktop\\jyoti\\client\\src', (filePath) => {
  if (filePath.endsWith('.jsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('<button') || content.includes('</button>')) {
      let originalContent = content;
      
      content = content.replace(/<button(?=[\s>])/g, '<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}');
      content = content.replace(/<\/button>/g, '</motion.button>');
      
      if (!content.includes('import { motion') && !content.includes('import {motion')) {
          const importMatches = [...content.matchAll(/^import.*from.*;?$/gm)];
          if (importMatches.length > 0) {
              const lastImportMatch = importMatches[importMatches.length - 1];
              const insertPos = lastImportMatch.index + lastImportMatch[0].length;
              content = content.slice(0, insertPos) + "\nimport { motion } from 'framer-motion';" + content.slice(insertPos);
          } else {
              content = "import { motion } from 'framer-motion';\n" + content;
          }
      }
      
      if (originalContent !== content) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated', filePath);
      }
    }
  }
});
