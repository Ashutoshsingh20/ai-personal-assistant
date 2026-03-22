import { useState } from 'react'
import './App.css'

interface Task {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

interface Schedule {
  id: number
  time: string
  event: string
  type: 'meeting' | 'reminder' | 'task'
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Review project documentation', completed: false, priority: 'high' },
    { id: 2, text: 'Prepare presentation slides', completed: false, priority: 'medium' },
    { id: 3, text: 'Email team updates', completed: true, priority: 'low' }
  ])

  const [schedule] = useState<Schedule[]>([
    { id: 1, time: '09:00 AM', event: 'Team standup meeting', type: 'meeting' },
    { id: 2, time: '02:00 PM', event: 'Client presentation', type: 'meeting' },
    { id: 3, time: '05:00 PM', event: 'Gym workout', type: 'reminder' }
  ])

  const [voiceInput, setVoiceInput] = useState('')
  const [aiResponse, setAiResponse] = useState('')

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleVoiceCommand = () => {
    if (!voiceInput.trim()) return
    
    // Simulate AI processing
    const responses = [
      "I've scheduled that for you",
      "Task added to your list",
      "Reminder set successfully",
      "I've optimized your schedule for better productivity",
      "Your next meeting is in 30 minutes"
    ]
    
    setAiResponse(responses[Math.floor(Math.random() * responses.length)])
    setTimeout(() => setAiResponse(''), 3000)
    setVoiceInput('')
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return '#ff4757'
      case 'medium': return '#ffa502'
      case 'low': return '#26de81'
      default: return '#747d8c'
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🤖 AI Personal Assistant</h1>
        <p className="tagline">Your intelligent productivity companion</p>
      </header>

      <div className="main-content">
        {/* Voice Command Section */}
        <section className="voice-section">
          <h2>🎤 Voice Command</h2>
          <div className="voice-input-container">
            <input
              type="text"
              placeholder="Type or speak your command..."
              value={voiceInput}
              onChange={(e) => setVoiceInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleVoiceCommand()}
              className="voice-input"
            />
            <button onClick={handleVoiceCommand} className="voice-button">
              Send
            </button>
          </div>
          {aiResponse && (
            <div className="ai-response">
              ✨ {aiResponse}
            </div>
          )}
        </section>

        <div className="dashboard-grid">
          {/* Smart Scheduling */}
          <section className="card schedule-card">
            <h2>📅 Smart Schedule</h2>
            <div className="schedule-list">
              {schedule.map(item => (
                <div key={item.id} className="schedule-item">
                  <span className="schedule-time">{item.time}</span>
                  <span className="schedule-event">{item.event}</span>
                  <span className={`schedule-type type-${item.type}`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Task Management */}
          <section className="card tasks-card">
            <h2>✅ Smart Tasks</h2>
            <div className="tasks-list">
              {tasks.map(task => (
                <div 
                  key={task.id} 
                  className={`task-item ${task.completed ? 'completed' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  <input 
                    type="checkbox" 
                    checked={task.completed}
                    readOnly
                  />
                  <span className="task-text">{task.text}</span>
                  <span 
                    className="task-priority"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* AI Insights */}
          <section className="card insights-card">
            <h2>💡 AI Insights</h2>
            <div className="insights-content">
              <div className="insight-item">
                <span className="insight-icon">🎯</span>
                <div>
                  <strong>Productivity Score</strong>
                  <p>78% - You're having a great day!</p>
                </div>
              </div>
              <div className="insight-item">
                <span className="insight-icon">⚡</span>
                <div>
                  <strong>Peak Hours</strong>
                  <p>Your most productive time is 9AM-12PM</p>
                </div>
              </div>
              <div className="insight-item">
                <span className="insight-icon">🔔</span>
                <div>
                  <strong>Suggestion</strong>
                  <p>Schedule breaks between meetings for better focus</p>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="card actions-card">
            <h2>⚡ Quick Actions</h2>
            <div className="action-buttons">
              <button className="action-btn">📧 Check Emails</button>
              <button className="action-btn">📞 Schedule Call</button>
              <button className="action-btn">📝 New Note</button>
              <button className="action-btn">🎵 Focus Mode</button>
            </div>
          </section>
        </div>
      </div>

      <footer className="app-footer">
        <p>AI-Powered Personal Assistant MVP • Built with React + TypeScript + Vite</p>
      </footer>
    </div>
  )
}

export default App
