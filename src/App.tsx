import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import CallbackPage from './pages/callback'
import HomePage from './pages/home'
import MyStatsPage from './pages/components/my-stats'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CallbackPage />} />
          <Route path="/callback" element={<CallbackPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/melzarjanchico" element={<MyStatsPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
