const fs = require('fs');
const path = require('path');

const glbPath = path.join(__dirname, 'public', 'Tree2.glb');
const htmlPath = path.join(__dirname, 'index.html');

const glbBuffer = fs.readFileSync(glbPath);
const base64Str = glbBuffer.toString('base64');
const dataUri = `data:model/gltf-binary;base64,${base64Str}`;

let htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Replace the load path
htmlContent = htmlContent.replace("'./Tree2.glb'", `\`${dataUri}\``);

fs.writeFileSync(htmlPath, htmlContent);
console.log('Successfully embedded GLB into index.html');
