import { NextResponse } from 'next/server';
import { getSettings, saveSettings } from '@/lib/services/storage';
import { VOICE_OPTIONS } from '@/lib/services/commands';

export async function GET() {
  try {
    const settings = await getSettings();
    return NextResponse.json({
      settings,
      voiceOptions: VOICE_OPTIONS,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get settings' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const updates = await request.json();
    const settings = await saveSettings(updates);
    return NextResponse.json({ success: true, settings });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    );
  }
}
