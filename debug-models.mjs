import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const match = envFile.match(/GEMINI_API_KEYS?=(.+)/);
const key = match[1].split(',')[0].trim();

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

async function run() {
    console.log("Fetching: " + url.replace(key, "HIDDEN_KEY"));
    const response = await fetch(url);
    const data = await response.json();
    console.log("Available models:");
    if (data.models) {
        data.models.forEach(m => console.log(m.name));
    } else {
        console.log(JSON.stringify(data, null, 2));
    }
}

run();
