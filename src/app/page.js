'use client'
import { useState } from 'react'
import { Mic, Phone, Pill, Calendar, Heart, Sun, Volume2, PhoneCall, AlertCircle } from 'lucide-react'

export default function Home() {
  const [listening, setListening] = useState(false)
  const [lastCommand, setLastCommand] = useState('')
  const [response, setResponse] = useState("Hello! I'm here to help. Just press the big button and talk to me.")

  const mockCommands = [
    { command: "What time is my doctor appointment?", response: "Your doctor appointment with Dr. Smith is tomorrow at 2:30 PM. I can call you a ride 30 minutes before. Would you like me to set that up?" },
    { command: "Remind me to take my medicine", response: "I'll remind you to take your blood pressure medicine at 8 PM tonight. You have 12 pills remaining in your current prescription." },
    { command: "Call my daughter", response: "Calling Sarah now. The call will connect in just a moment." },
    { command: "What's the weather today?", response: "It's 72 degrees and sunny today. A lovely day to go for a short walk! Remember to wear sunscreen." },
  ]

  const handleVoice = async () => {
    setListening(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    const mock = mockCommands[Math.floor(Math.random() * mockCommands.length)]
    setLastCommand(mock.command)
    setListening(false)
    setResponse(mock.response)
  }

  const quickActions = [
    { icon: Pill, label: 'Medications', color: 'bg-blue-500' },
    { icon: Calendar, label: 'Appointments', color: 'bg-green-500' },
    { icon: PhoneCall, label: 'Call Family', color: 'bg-purple-500' },
    { icon: AlertCircle, label: 'Emergency', color: 'bg-red-500' },
  ]

  const reminders = [
    { time: '8:00 AM', task: 'Morning medication', done: true },
    { time: '12:00 PM', task: 'Lunch', done: true },
    { time: '2:30 PM', task: 'Dr. Smith appointment', done: false },
    { time: '8:00 PM', task: 'Evening medication', done: false },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Care Companion</h1>
          <p className="text-xl text-gray-600">Your friendly voice assistant</p>
        </div>

        {/* Main Voice Button */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
          <button
            onClick={handleVoice}
            className={`w-40 h-40 mx-auto rounded-full flex items-center justify-center transition-all ${
              listening 
                ? 'bg-red-500 animate-pulse scale-110' 
                : 'bg-gradient-to-br from-orange-400 to-amber-500 hover:scale-105'
            }`}
          >
            <Mic className="text-white" size={64} />
          </button>
          <p className="text-center mt-6 text-2xl text-gray-700">
            {listening ? '🎤 Listening...' : 'Tap to speak'}
          </p>
          
          {lastCommand && (
            <div className="mt-4 p-3 bg-gray-100 rounded-xl text-center">
              <p className="text-gray-500 text-sm">You said:</p>
              <p className="text-gray-800 text-lg">"{lastCommand}"</p>
            </div>
          )}
        </div>

        {/* Response Area */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Volume2 className="text-amber-600" size={24} />
            </div>
            <div>
              <p className="text-xl text-gray-700 leading-relaxed">{response}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.label}
                className={`${action.color} p-6 rounded-2xl text-white flex flex-col items-center gap-2 hover:opacity-90 transition-opacity`}
              >
                <Icon size={36} />
                <span className="text-xl font-medium">{action.label}</span>
              </button>
            )
          })}
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Sun className="text-amber-500" /> Today's Schedule
          </h2>
          <div className="space-y-3">
            {reminders.map((reminder, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 rounded-xl ${reminder.done ? 'bg-green-50' : 'bg-amber-50'}`}>
                <div className={`w-6 h-6 rounded-full ${reminder.done ? 'bg-green-500' : 'bg-amber-400'}`} />
                <div className="flex-1">
                  <p className={`text-xl ${reminder.done ? 'text-gray-500 line-through' : 'text-gray-800'}`}>{reminder.task}</p>
                </div>
                <span className="text-lg text-gray-500">{reminder.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Phone className="text-red-500" size={28} />
            <div>
              <p className="font-medium text-gray-800">Emergency Contact</p>
              <p className="text-gray-600">Sarah (Daughter)</p>
            </div>
          </div>
          <button className="px-6 py-3 bg-red-500 text-white rounded-xl text-lg font-medium">
            Call Now
          </button>
        </div>
      </div>
    </main>
  )
}
