import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addSession, fetchSessions } from './store/sessionSlice'

function App() {
  const [title, setTitle] = useState('')
  const [duration, setDuration] = useState('')
  const dispatch = useDispatch()

  // Redux se data lena
  const { items: sessions, status } = useSelector((state) => state.sessions)

  // Page load hote hi data fetch karna
  useEffect(() => {
    dispatch(fetchSessions())
  }, [dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!title.trim() ||!duration) return alert('Dono field bharo')

    // duration ko number me convert kar ke bhej rahe hain
    dispatch(addSession({ 
      title, 
      duration: Number(duration) 
    }))
    
    setTitle('')
    setDuration('')
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Study Session Tracker</h1>
      
      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Session Title"
          style={{ padding: '8px', flex: 1 }}
        />
        <input 
          type="number" // <-- YE ZARURI HAI
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Minutes"
          style={{ padding: '8px', width: '100px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>

      {/* LIST */}
      <h2>Sessions</h2>
      {status === 'loading' && <p>Loading...</p>}
      {sessions.length === 0? (
        <p>Koi session nahi hai. Pehla add karo!</p>
      ) : (
        <ul>
          {sessions.map((session) => (
            <li key={session._id}>
              <b>{session.title}</b> - {session.duration} minutes
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App