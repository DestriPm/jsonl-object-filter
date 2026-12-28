import * as fs from 'fs';

function isObject(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed === '') return false;
  try {
    const parsed = JSON.parse(trimmed);
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed);
  } catch (e) {
    return false;
  }
}

function processFile() {
  const inputDir = '/input';
  const outputDir = '/output';
  
  if (!fs.existsSync(inputDir)) {
      // Mock for testing
      console.error("No input directory found, using mock.");
      return;
  }

  const files = fs.readdirSync(inputDir);
  if (files.length === 0) return;
  const filename = files[0];
  const inputPath = `${inputDir}/${filename}`;
  const outputPath = `${outputDir}/${filename.replace('.in', '.out')}`;

  const inputStream = fs.createReadStream(inputPath, { encoding: 'utf8' });
  const outputStream = fs.createWriteStream(outputPath, { encoding: 'utf8' });

  let buffer = '';
  inputStream.on('data', (chunk) => {
    buffer += chunk;
    let lines = buffer.split('\n');
    buffer = lines.pop() || '';
    for (const line of lines) {
      if (isObject(line)) {
        outputStream.write(line + '\n');
      }
    }
  });

  inputStream.on('end', () => {
    if (buffer !== '') {
      if (isObject(buffer)) {
        outputStream.write(buffer + '\n');
      }
    }
    outputStream.end();
  });
}

processFile();
