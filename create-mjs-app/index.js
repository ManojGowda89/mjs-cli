#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const chalk = require("chalk");
const { execSync } = require("child_process");

// Get project name
let projectName = process.argv[2];

if (!projectName) {
  console.log(chalk.red("❌ Please provide a project name"));
  console.log(chalk.yellow("Usage: create-mjs <project-name>"));
  process.exit(1);
}

let projectPath;
let isCurrentDir = false;

if (projectName === "." || projectName === "./") {
  // Use current directory
  projectName = path.basename(process.cwd());
  projectPath = process.cwd();
  isCurrentDir = true;
} else {
  // Create new directory
  projectPath = path.join(process.cwd(), projectName);

  if (fs.existsSync(projectPath)) {
    console.log(chalk.red("❌ Folder already exists! Choose a different name."));
    process.exit(1);
  }

  fs.mkdirSync(projectPath);
  console.log(chalk.green(`✅ Created project folder: ${projectName}`));
}

// Paths
const frameworkPath = path.join(__dirname, "framework");

// Recursive copy
const copyFramework = (src, dest) => {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const items = fs.readdirSync(src);
  items.forEach((item) => {
    const srcItem = path.join(src, item);
    const destItem = path.join(dest, item);
    if (fs.lstatSync(srcItem).isDirectory()) {
      copyFramework(srcItem, destItem);
    } else {
      fs.copyFileSync(srcItem, destItem);
    }
  });
};

// Copy framework contents
copyFramework(frameworkPath, projectPath);
console.log(chalk.green("✅ Copied MJS framework into project"));

// Final instructions
console.log(chalk.cyan("\n🎉 Project setup complete!"));

if (!isCurrentDir) {
  console.log(chalk.cyan(`cd ${projectName}`));
}

console.log(chalk.yellow("\n👉 Next steps:"));
console.log(chalk.cyan("1. npm install"));

console.log(chalk.cyan("\n2. For development:"));
console.log(chalk.cyan("   npm run dev"));

console.log(chalk.cyan("\n3. For production:"));
console.log(chalk.cyan("   npm run build && npm start"));
