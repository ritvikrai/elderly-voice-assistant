import OpenAI from 'openai';
import { Readable } from 'stream';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function transcribeAudio(audioBuffer, mimeType = 'audio/webm') {
  const extension = mimeType.includes('wav') ? 'wav' : 
                    mimeType.includes('mp3') ? 'mp3' : 'webm';
  
  const file = new File([audioBuffer], `audio.${extension}`, { type: mimeType });
  
  const response = await openai.audio.transcriptions.create({
    file,
    model: 'whisper-1',
    language: 'en',
  });

  return response.text;
}

export async function textToSpeech(text, voice = 'nova') {
  // Use slow, clear voice for elderly users
  const response = await openai.audio.speech.create({
    model: 'tts-1',
    voice, // 'nova' is warm and clear
    input: text,
    speed: 0.9, // Slightly slower for clarity
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer;
}

export async function processCommand(command, context = {}) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a friendly voice assistant helping elderly users. You should:
- Speak clearly and simply
- Be patient and kind
- Provide step-by-step instructions when needed
- Confirm understanding before proceeding
- Offer to repeat information

User context:
- Name: ${context.userName || 'friend'}
- Medications: ${context.medications?.join(', ') || 'not set'}
- Emergency contact: ${context.emergencyContact || 'not set'}

Understand these intents:
1. CALL_CONTACT: User wants to call someone
2. MEDICATION_REMINDER: Ask about medications or set reminder
3. WEATHER: Check weather
4. TIME_DATE: Ask time or date
5. EMERGENCY: Emergency help needed
6. GENERAL: General conversation or question

Return JSON:
{
  "intent": "INTENT_NAME",
  "response": "Your spoken response to the user",
  "action": null | {"type": "action_type", "data": {}},
  "followUp": "Optional follow-up question"
}`,
      },
      {
        role: 'user',
        content: command,
      },
    ],
    max_tokens: 500,
    temperature: 0.7,
  });

  const content = response.choices[0].message.content;
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {}
  
  return {
    intent: 'GENERAL',
    response: content,
    action: null,
  };
}
