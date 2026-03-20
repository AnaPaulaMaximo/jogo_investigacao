import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const match = envFile.match(/GEMINI_API_KEYS?=(.+)/);
const key = match[1].split(',')[0].trim();

const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;

async function run() {
    console.log("Fetching: " + url.replace(key, "HIDDEN_KEY"));
    const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            contents: [{parts:[{text: "Hello"}]}]
        })
    });
    const data = await response.json();
    console.log("RESPONSE JSON:", JSON.stringify(data, null, 2));
}

run();
