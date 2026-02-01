// Simple command recognition for common elderly user needs
// Works without AI for basic commands

const COMMAND_PATTERNS = {
  CALL_CONTACT: [
    /call\s+(\w+)/i,
    /phone\s+(\w+)/i,
    /dial\s+(\w+)/i,
    /ring\s+(\w+)/i,
  ],
  MEDICATION_REMINDER: [
    /medication/i,
    /medicine/i,
    /pills?/i,
    /prescription/i,
    /what.*take/i,
    /remind.*take/i,
  ],
  WEATHER: [
    /weather/i,
    /temperature/i,
    /rain/i,
    /sunny/i,
    /forecast/i,
    /outside/i,
  ],
  TIME_DATE: [
    /what time/i,
    /what day/i,
    /what date/i,
    /today/i,
    /current time/i,
  ],
  EMERGENCY: [
    /emergency/i,
    /help me/i,
    /911/i,
    /ambulance/i,
    /fallen/i,
    /hurt/i,
    /can't breathe/i,
  ],
  READ_MESSAGE: [
    /read.*message/i,
    /any message/i,
    /check.*message/i,
  ],
  GREETING: [
    /^hello/i,
    /^hi\b/i,
    /good morning/i,
    /good afternoon/i,
    /good evening/i,
  ],
};

export function recognizeIntent(text) {
  for (const [intent, patterns] of Object.entries(COMMAND_PATTERNS)) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return {
          intent,
          match: match[1] || null,
          confidence: 0.9,
        };
      }
    }
  }
  
  return {
    intent: 'GENERAL',
    match: null,
    confidence: 0.5,
  };
}

export function generateSimpleResponse(intent, context = {}) {
  const now = new Date();
  
  const responses = {
    GREETING: () => {
      const hour = now.getHours();
      const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
      return `${greeting}${context.userName ? `, ${context.userName}` : ''}! How can I help you today?`;
    },
    TIME_DATE: () => {
      const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      return `It's ${time} on ${date}.`;
    },
    MEDICATION_REMINDER: () => {
      if (context.medications?.length) {
        return `Your medications are: ${context.medications.join(', ')}. Would you like me to remind you when to take them?`;
      }
      return "I don't have your medications saved yet. Would you like to add them?";
    },
    WEATHER: () => {
      return "Let me check the weather for you. One moment please.";
    },
    EMERGENCY: () => {
      return `I'm getting help right away. ${context.emergencyContact ? `I'm calling ${context.emergencyContact}.` : 'Please stay calm and I will assist you.'}`;
    },
    CALL_CONTACT: () => {
      return "Who would you like me to call?";
    },
    READ_MESSAGE: () => {
      return "Let me check your messages.";
    },
    GENERAL: () => {
      return "I'm here to help. You can ask me about the time, weather, your medications, or I can call someone for you.";
    },
  };
  
  return responses[intent]?.() || responses.GENERAL();
}

export const VOICE_OPTIONS = [
  { id: 'nova', name: 'Nova', description: 'Warm and clear' },
  { id: 'shimmer', name: 'Shimmer', description: 'Gentle and calm' },
  { id: 'echo', name: 'Echo', description: 'Clear male voice' },
  { id: 'alloy', name: 'Alloy', description: 'Neutral and friendly' },
];
