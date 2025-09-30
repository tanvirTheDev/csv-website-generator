const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

// Function to copy directory recursively
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Function to process template syntax
function processTemplate(content, data) {
  let processedContent = content;
  
  // Process [[ option1 | option2 | option3 ]] syntax
  const randomSelectionRegex = /\[\[([^\]]+)\]\]/g;
  processedContent = processedContent.replace(randomSelectionRegex, (match, options) => {
    const choices = options.split('|').map(option => option.trim());
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    return randomChoice;
  });
  
  // Process {{ variableName }} syntax
  const variableRegex = /\{\{\s*(\w+)\s*\}\}/g;
  processedContent = processedContent.replace(variableRegex, (match, variableName) => {
    return data[variableName] || match;
  });
  
  return processedContent;
}

// Function to process all files in a directory
function processDirectory(dirPath, data) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (let entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      processDirectory(fullPath, data);
    } else {
      // Process text files
      const ext = path.extname(entry.name).toLowerCase();
      if (['.js', '.jsx', '.html', '.css', '.json', '.md'].includes(ext)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        const processedContent = processTemplate(content, data);
        fs.writeFileSync(fullPath, processedContent, 'utf8');
      }
    }
  }
}

// Main generation function
async function generateWebsites() {
  console.log('🚀 Starting website generation...');
  
  // Ensure build directory exists
  const buildDir = path.join(__dirname, 'build');
  if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true });
  }
  fs.mkdirSync(buildDir);
  
  // Read CSV file
  const csvPath = path.join(__dirname, 'websites.csv');
  const templatePath = path.join(__dirname, 'template');
  
  if (!fs.existsSync(csvPath)) {
    console.error('❌ websites.csv file not found!');
    return;
  }
  
  if (!fs.existsSync(templatePath)) {
    console.error('❌ template directory not found!');
    return;
  }
  
  const websites = [];
  
  // Parse CSV
  await new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        websites.push(row);
      })
      .on('end', resolve)
      .on('error', reject);
  });
  
  console.log(`📊 Found ${websites.length} websites to generate`);
  
  // Generate each website
  for (let website of websites) {
    const domain = website.domain;
    const websiteDir = path.join(buildDir, domain);
    
    console.log(`🔨 Generating website for ${domain}...`);
    
    // Copy template to new directory
    copyDir(templatePath, websiteDir);
    
    // Process all files in the new directory
    processDirectory(websiteDir, website);
    
    console.log(`✅ Generated website for ${domain}`);
  }
  
  console.log(`🎉 Successfully generated ${websites.length} websites in the /build directory!`);
  console.log('\n📝 To run any generated website:');
  console.log('   cd build/[domain-name]');
  console.log('   npm install');
  console.log('   npm start');
}

// Run the generator
generateWebsites().catch(console.error);
