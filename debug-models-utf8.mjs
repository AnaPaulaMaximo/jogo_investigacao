import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const match = envFile.match(/GEMINI_API_KEYS?=(.+)/);
const key = match[1].split(',')[0].trim();

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

async function run() {
    const response = await fetch(url);
    const data = await response.json();
    fs.writeFileSync('models-utf8.txt', data.models.map(m => m.name).join('\n'), 'utf8');
}
run();
