import { NextResponse } from 'next/server';
import { transcribeAudio } from '@/lib/services/openai';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio');

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        success: true,
        text: 'Demo mode - Add OPENAI_API_KEY for voice transcription',
        demo: true,
      });
    }

    const bytes = await audioFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const text = await transcribeAudio(buffer, audioFile.type);

    return NextResponse.json({
      success: true,
      text,
    });
  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { error: 'Failed to transcribe audio', details: error.message },
      { status: 500 }
    );
  }
}
