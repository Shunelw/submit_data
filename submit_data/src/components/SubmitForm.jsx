import { useState, useRef } from 'react'
import "../SubmitForm.css";
 
 
const genders = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Others', value: 'others' },
]
 
const hobbiesList = [
  { label: 'Music', value: 'music' },
  { label: 'Movies', value: 'movies' },
  { label: 'Plastic Models', value: 'plastic models' },
]
 
const roles = [
  { label: 'General Staff', value: 'general staff' },
  { label: 'Developer', value: 'developer' },
  { label: 'System Analyst', value: 'system analyst' },
]
 
export default function Register() {
  const [submitted, setSubmitted] = useState(false)
 
  const [username, setUsername] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [gender, setGender] = useState('')
  const [role, setRole] = useState('')
  const [hobbies, setHobbies] = useState([])
 
  const hobbyRef = useRef([])
 
  function onHobbyToggle(e) {
    const value = e.target.value
    const checked = e.target.checked
 
    if (checked) {
      setHobbies(prev => [...prev, value])
    } else {
      setHobbies(prev => prev.filter(item => item !== value))
    }
  }
 
    if (submitted) {
    return (
      <div>
        <h3>Submit Data</h3>
 
        <div className="result">
          <p>Username: <span>{username}</span></p>
          <p>Firstname: <span>{firstname}</span></p>
          <p>Lastname: <span>{lastname}</span></p>
          <p>Gender: <span>{gender}</span></p>
          <p>Hoobies: <span>{hobbies.join(", ")}</span></p>
          <p>Role: <span>{role}</span></p>
        </div>
 
        <button onClick={() => setSubmitted(false)}>
          Back to form
        </button>
      </div>
    );
  }
 
 
  return (
    <div className='card'>
      <div className="form-group">
        <label>Username</label><br/>
        <input type="text" value={username} onChange={e => setUsername(e.target.value)} /><br/>
      </div>
 
      <div className="form-group">
        <label>Firstname</label><br/>
        <input type="text" value={firstname} onChange={e => setFirstname(e.target.value)} /><br/>
      </div>
 
      <div className="form-group">
        <label>Lastname</label><br/>
        <input type="text" value={lastname} onChange={e => setLastname(e.target.value)} /><br/>
      </div>
 
      <div className="form-group">
        <label>Gender</label>
        <div className="radio-group">
          {genders.map(item => (
            <label key={item.value}>
              <input
                type="radio"
                name="gender"
                value={item.value}
                onChange={e => setGender(e.target.value)}
              />
              {item.label} <br/>
            </label>
          ))}
        </div>
      </div>
 
      <div className="form-group">
        <label>Hobbies</label>
        <div className="checkbox-group">
          {hobbiesList.map((item, index) => (
            <label key={item.value}>
              <input
                type="checkbox"
                value={item.value}
                ref={el => hobbyRef.current[index] = el}
                onChange={onHobbyToggle}
              />
              {item.label} <br/>
            </label>
          ))}
        </div>
      </div>
 
      <div className="form-group">
        <label>Role</label>
        <select value={role} onChange={e => setRole(e.target.value)}>
          {roles.map(item => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
 
      <button onClick={() => setSubmitted(true)}>Submit</button>
    </div>
  )
}