import React, { useState } from "react"
import Logo from "./Logo"

interface LoginScreenProps {
  onLogin: (teamId: string, password: string) => void
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [teamId, setTeamId] = useState("")
  const [password, setPassword] = useState("")
  const [shake, setShake] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (teamId.trim() && password.trim()) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      onLogin(teamId.toUpperCase(), password)
      setTeamId("")
      setPassword("")
    }
  }

  return (
    <div
      className={`flex items-center justify-center min-h-screen px-6 text-white transition-all duration-300 ${
        shake ? "animate-shake" : ""
      }`}
    >
      <div className="login-card bg-gradient-to-b from-black/70 to-black/60 border border-pink-600/40 rounded-3xl p-10 shadow-[0_20px_80px_rgba(220,20,60,0.35)] backdrop-blur-md w-[92%] max-w-md">
        <Logo />
        <h2 className="text-center text-gray-300 uppercase tracking-wider text-sm mb-6">GDG IIIT SRI CITY - AIML CHALLENGE</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="loginForm">
          <div>
            <label className="block text-xs text-yellow-300 font-semibold mb-2">TEAM ID</label>
            <input
              type="text"
              placeholder="Enter your Team ID"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              className="w-full bg-black/30 placeholder-gray-400 border border-pink-700/40 text-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block text-xs text-yellow-300 font-semibold mb-2">PASSWORD</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/30 placeholder-gray-400 border border-pink-700/40 text-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-lg bg-gradient-to-r from-red-600 to-pink-600 text-white font-extrabold uppercase tracking-wide shadow-[0_10px_40px_rgba(255,20,100,0.25)] hover:scale-[1.01] transition-transform"
          >
            ENTER THE MULTIVERSE
          </button>

          <div className="text-center text-xs text-gray-400 mt-6">Authorized personnel only • GDG Challenge 2025</div>
        </form>
      </div>
    </div>
  )
}

export default LoginScreen
