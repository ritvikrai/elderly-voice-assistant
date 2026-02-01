import { NextResponse } from 'next/server';
import { processCommand } from '@/lib/services/openai';
import { recognizeIntent, generateSimpleResponse } from '@/lib/services/commands';
import { getSettings, saveConversation } from '@/lib/services/storage';

export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'No command text provided' },
        { status: 400 }
      );
    }

    const settings = await getSettings();
    const context = {
      userName: settings.userName,
      medications: settings.medications,
      emergencyContact: settings.emergencyContact,
      contacts: settings.contacts,
    };

    let result;

    if (process.env.OPENAI_API_KEY) {
      result = await processCommand(text, context);
    } else {
      // Use simple pattern matching without AI
      const { intent, match } = recognizeIntent(text);
      const response = generateSimpleResponse(intent, context);
      
      result = {
        intent,
        response,
        action: intent === 'EMERGENCY' ? { type: 'emergency', data: { contact: settings.emergencyContact } } : null,
        demo: true,
      };
    }

    // Save conversation
    await saveConversation({
      userInput: text,
      intent: result.intent,
      response: result.response,
      action: result.action,
    });

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error('Command error:', error);
    return NextResponse.json(
      { error: 'Failed to process command', details: error.message },
      { status: 500 }
    );
  }
}
