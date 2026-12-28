import * as fs from 'fs';
import * as readline from 'readline';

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

async function processLineByLine(inputPath: string) {
  const fileStream = fs.createReadStream(inputPath, { encoding: 'utf8', highWaterMark: 64 * 1024 });
  fileStream.on('error', (err) => {
    console.error('File stream error:', err);
  });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (isObject(line)) {
      process.stdout.write(line + '\n');
    }
  }
}

const inputPath = process.argv[2];
if (inputPath) {
  processLineByLine(inputPath).catch(console.error);
} else {
  const inputDir = '/input';
  if (fs.existsSync(inputDir)) {
      const files = fs.readdirSync(inputDir);
      if (files.length > 0) {
          const filename = files[0];
          processLineByLine(`${inputDir}/${filename}`).catch(console.error);
      }
  }
}
