import { NextResponse } from 'next/server';
import { textToSpeech } from '@/lib/services/openai';
import { getSettings } from '@/lib/services/storage';

export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'No text provided' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        error: 'Add OPENAI_API_KEY for text-to-speech',
        demo: true,
      });
    }

    const settings = await getSettings();
    const audioBuffer = await textToSpeech(text, settings.voicePreference || 'nova');

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('TTS error:', error);
    return NextResponse.json(
      { error: 'Failed to generate speech', details: error.message },
      { status: 500 }
    );
  }
}
