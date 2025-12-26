import { Routes, Route, Link } from 'react-router-dom'
import OnChangeForm from './components/OnChangeForm'
import SubmitForm from './components/SubmitForm'
 
export default function App() {
  return (
    <div>
 
      <Routes>
        <Route path="/" element={<OnChangeForm />} />
        <Route path="/OnChangeForm" element={<OnChangeForm />} />
        <Route path="/SubmitForm" element={<SubmitForm />} />
      </Routes>
    </div>
  )
}