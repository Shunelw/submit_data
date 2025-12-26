import { useState } from "react";
import "../App.css";
 
 
function Register() {
  const genders = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" }
  ];
 
  const hobbiesList = [
    { label: "Music", value: "music" },
    { label: "Movies", value: "movies" },
    { label: "Plastic Model", value: "plastic model" }
  ];
 
  const roles = [
    { label: "General Staff", value: "general staff" },
    { label: "Developer", value: "developer" },
    { label: "System Analyst", value: "system analyst" }
  ];
 
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState("");
 
  function onHobbiesToggle(e) {
    const value = e.target.value;
    const checked = e.target.checked;
 
    if (checked) {
      setHobbies(prev => [...prev, value]);
    } else {
      setHobbies(prev => prev.filter(h => h !== value));
    }
  }
 
  return (
    <div className="card">
      <label>Username</label><br/>
      <input onChange={e => setUsername(e.target.value)} /><br/>
 
      <label>Firstname</label><br/>
      <input onChange={e => setFirstname(e.target.value)} /><br/>
 
      <label>Lastname</label><br/>
      <input onChange={e => setLastname(e.target.value)} /><br/>
 
      <h4>Gender</h4>
      {genders.map(g => (
        <div key={g.value}>
          <input
            type="radio"
            name="gender"
            value={g.value}
            onChange={e => setGender(e.target.value)}
          />
          {g.label}
        </div>
      ))}
 
      <h4>Hobbies</h4>
      {hobbiesList.map(h => (
        <div key={h.value}>
          <input
            type="checkbox"
            value={h.value}
            onChange={onHobbiesToggle}
          />
          {h.label}
        </div>
      ))}
 
      <h4>Role</h4>
      <select onChange={e => setRole(e.target.value)}>
        <option value="">Select</option>
        {roles.map(r => (
          <option key={r.value} value={r.value}>{r.label}</option>
        ))}
      </select>
 
      <hr />
 
      {/* OUTPUT (LIVE REFLECTION) */}
      <div className="output">
        <div>Username: <span>{username}</span></div>
        <div>Firstname: <span>{firstname}</span></div>
        <div>Lastname: <span>{lastname}</span></div>
        <div>Gender: <span>{gender}</span></div>
        <div>Hobbies: <span>{hobbies.join(", ")}</span></div>
        <div>Role: <span>{role}</span></div>
      </div>
    </div>
  );
}
 
export default Register;