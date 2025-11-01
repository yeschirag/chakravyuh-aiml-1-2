import React, { useState } from "react"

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
      className={`flex flex-col items-center justify-center min-h-screen text-white transition-all duration-300 ${
        shake ? "animate-shake" : ""
      }`}
    >
      <div className="login-card bg-black/40 border-2 border-red-600 rounded-2xl p-8 shadow-[0_0_30px_rgba(220,20,60,0.6)] backdrop-blur-md w-[90%] max-w-sm">
        <h1 className="text-3xl font-bold text-center text-red-500 mb-6 tracking-wide">
          Enter the Multiverse
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
          id="loginForm"
        >
          <input
            type="text"
            placeholder="Team ID"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className="w-full bg-transparent border border-red-600 text-white rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border border-red-600 text-white rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-red-600 to-pink-600 py-2 rounded-md text-white font-semibold uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-transform"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginScreen
