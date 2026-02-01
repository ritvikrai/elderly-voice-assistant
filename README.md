# Elderly Voice Assistant

Simple voice assistant designed for elderly users.

## Features

- 🎙️ Voice input with Whisper
- 🔊 Clear text-to-speech output
- 💊 Medication reminders
- 📞 Easy contact calling
- 🆘 Emergency assistance
- ⏰ Time and weather queries

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: OpenAI Whisper + TTS + GPT-4o-mini
- **Styling**: Tailwind CSS
- **Storage**: File-based JSON

## Getting Started

```bash
npm install
cp .env.example .env  # Add your OPENAI_API_KEY
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/transcribe` | Voice to text |
| POST | `/api/speak` | Text to speech |
| POST | `/api/command` | Process command |
| GET/POST | `/api/settings` | User settings |

## Demo Mode

Works without API key with pattern-based commands.

## Accessibility

- Large, clear buttons
- High contrast UI
- Slow, clear speech output
- Simple vocabulary

## License

MIT
