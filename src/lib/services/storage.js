import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
const REMINDERS_FILE = path.join(DATA_DIR, 'reminders.json');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (e) {}
}

// User settings
export async function getSettings() {
  await ensureDataDir();
  try {
    const file = await fs.readFile(SETTINGS_FILE, 'utf-8');
    return JSON.parse(file);
  } catch (e) {
    return {
      userName: '',
      voicePreference: 'nova',
      speakingSpeed: 0.9,
      contacts: [],
      medications: [],
      emergencyContact: '',
    };
  }
}

export async function saveSettings(settings) {
  await ensureDataDir();
  const current = await getSettings();
  const updated = { ...current, ...settings };
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(updated, null, 2));
  return updated;
}

// Conversation history
export async function saveConversation(entry) {
  await ensureDataDir();
  let data;
  try {
    const file = await fs.readFile(HISTORY_FILE, 'utf-8');
    data = JSON.parse(file);
  } catch (e) {
    data = { conversations: [] };
  }
  
  const conversation = {
    id: Date.now().toString(),
    ...entry,
    timestamp: new Date().toISOString(),
  };
  
  data.conversations.unshift(conversation);
  data.conversations = data.conversations.slice(0, 100);
  
  await fs.writeFile(HISTORY_FILE, JSON.stringify(data, null, 2));
  return conversation;
}

export async function getConversationHistory(limit = 20) {
  await ensureDataDir();
  try {
    const file = await fs.readFile(HISTORY_FILE, 'utf-8');
    const data = JSON.parse(file);
    return data.conversations.slice(0, limit);
  } catch (e) {
    return [];
  }
}

// Reminders
export async function getReminders() {
  await ensureDataDir();
  try {
    const file = await fs.readFile(REMINDERS_FILE, 'utf-8');
    return JSON.parse(file).reminders || [];
  } catch (e) {
    return [];
  }
}

export async function addReminder(reminder) {
  await ensureDataDir();
  const reminders = await getReminders();
  
  const newReminder = {
    id: Date.now().toString(),
    ...reminder,
    active: true,
    createdAt: new Date().toISOString(),
  };
  
  reminders.push(newReminder);
  await fs.writeFile(REMINDERS_FILE, JSON.stringify({ reminders }, null, 2));
  return newReminder;
}

export async function updateReminder(id, updates) {
  await ensureDataDir();
  const reminders = await getReminders();
  const index = reminders.findIndex(r => r.id === id);
  
  if (index >= 0) {
    reminders[index] = { ...reminders[index], ...updates };
    await fs.writeFile(REMINDERS_FILE, JSON.stringify({ reminders }, null, 2));
    return reminders[index];
  }
  
  return null;
}
