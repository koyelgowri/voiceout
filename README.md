# VOICE OUT 🎙️

**Your voice. Your rights.**

VOICE OUT is a multilingual, voice-first wage tracking
prototype designed for India's daily-wage workers.

## Features

- Personalized user onboarding
- Six language choices
- Personalized greetings
- Browser voice recognition
- Spoken feedback
- Wage calculation and comparison
- Contractor conversation script
- Sample complaint letter
- Wage history dashboard
- Local browser storage
- Demo mode
- No login or API keys

## Languages

- Tamil
- English
- Hindi
- Telugu
- Malayalam
- Kannada

## Tech stack

- React 18
- Vite
- Tailwind CSS
- Lucide React
- Web Speech API
- SpeechSynthesis API
- localStorage
- Docker
- Nginx

## Requirements

Docker and Docker Compose

OR

Node.js 20+

## Start with Docker

docker compose up --build -d

Open http://localhost:3000

## Stop Docker

docker compose down

## Run without Docker

npm install
npm run dev

Open http://localhost:3000

## Privacy

User profile and work history are stored in browser
localStorage. No application backend is required.

## Prototype limitations

Speech recognition depends on browser support and may
require an internet connection.

The browser must provide a compatible language model
for speech recognition.

Speech synthesis depends on available device voices.

The initial prototype supports numeric speech parsing
and basic English-language wage descriptions. Full
multilingual speech understanding is a future milestone.

The wage comparison is an illustrative demo calculation,
not an official minimum-wage determination.

The complaint letter is a sample, not a legal filing.

## Demo profile

Users create their own name and choose their language.

## License

MIT
