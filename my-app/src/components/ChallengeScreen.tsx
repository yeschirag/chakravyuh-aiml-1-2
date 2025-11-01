import { useState, useEffect } from "react"

interface ChallengeScreenProps {
  teamId: string
  onLogout: () => void
  onSuccess: () => void
}

const ChallengeScreen: React.FC<ChallengeScreenProps> = ({ teamId, onLogout, onSuccess }) => {
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState("")
  const [message, setMessage] = useState("")
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => setCooldown((c) => c - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [cooldown])

  const challenges = [
    {
      id: 1,
      title: "CHALLENGE 1: THE CUBE MYSTERY",
      text: `I'm made of cubes, both big and small,\nSome are open, some hide it all.\nI hold what's wrapped, sealed tight,\nAwaiting hands to claim their right.\nCount each block from left to right.`,
      answer: "54",
    },
    {
      id: 2,
      title: "CHALLENGE 2",
      text: `I stand with a foot in two different worlds.\nOne is a silent fortress, built of pure reason,\nWhere theorems stand like stone and logic is the only season.\nMy scholars there speak in ∫ and ∀.\nThe other is a roaring, digital sea,\nWhere my explorers hunt for the patterns of what will be,\nWielding the algorithms that see through the noise.\nI do not chart the course, nor build the proof myself,\nBut my voice is the one that sets these minds in motion.\nI am the living nexus, the hand that guides the hands of both.\nI cultivate the thinkers, not just the thoughts.`,
      answer: "mainak thakur",
    },
    {
      id: 3,
      title: "FINAL CHALLENGE: THE AVENGERS PROTOCOL",
      text: `I am not a man, yet I was born of one.\nMy mind came from a machine, and my soul from a stone.\n\nSolve the riddle. Find the corresponding images in the provided folder. Submit the final code you derive from the clues.`,
      answer: "vision",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cooldown > 0) return
    setMessage("")

    if (step === 3) {
      if (!answer.trim()) {
        setMessage("Please enter the final code before saving the timeline.")
        return
      }
      setMessage("✅ Final code saved. Completing mission...")
      setTimeout(() => onSuccess(), 900)
      return
    }

    const current = challenges[step]
    if (!current) return

    if (answer.trim().toLowerCase() === current.answer.toLowerCase()) {
      setMessage("✅ Correct!")
      setAnswer("")
      setTimeout(() => {
        if (step < 2) setStep((s) => s + 1)
        else setStep(3)
        setMessage("")
      }, 800)
    } else {
      setMessage("❌ Incorrect! You can try again in 3 minutes.")
      setCooldown(180) // lock for 180 seconds
    }
  }

  return (
    <div className="relative min-h-screen">
      <div className="absolute top-0 left-0 p-6 sm:p-8 z-20">
        <div className="text-left">
          <div className="text-yellow-300 text-xs font-medium">TEAM</div>
          <div className="text-xl font-bold text-pink-500">{teamId || 'BB'}</div>
        </div>
      </div>

      <div className="min-h-screen flex items-center justify-center p-6 sm:p-8 pt-24 sm:pt-28">
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-black/70 border border-pink-600/20 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md relative z-10">
            <p className="text-gray-300 text-center italic mb-6 sm:mb-8">
              We meet again, Avenger. Your true AIML challenge begins now...
            </p>

            {step < 3 ? (
              <>
                <h1 className="text-center text-[2.5rem] font-bold text-yellow-400 tracking-wider leading-tight mb-8">
                  {challenges[step].title}
                </h1>

                <div className="bg-black/20 border border-pink-700/20 rounded-xl p-6 sm:p-8 text-center text-gray-200 max-w-2xl mx-auto mb-8 sm:mb-10">
                  {challenges[step].text.split('\n').map((line, i) => (
                    <p key={i} className="text-gray-300 leading-relaxed mb-3 last:mb-0">
                      {line}
                    </p>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                  <label className="block text-yellow-300 text-sm font-semibold uppercase tracking-wide">ANSWER</label>
                  <input
                    type="text"
                    value={answer}
                    disabled={cooldown > 0}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder={cooldown > 0 ? `Locked for ${cooldown}s` : "Enter your answer"}
                    className={`w-full px-4 py-3 rounded-lg bg-black/60 border border-pink-700/20 text-gray-200 focus:outline-none focus:border-pink-500 ${
                      cooldown > 0 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  />

                  <button
                    type="submit"
                    disabled={cooldown > 0}
                    className={`w-full py-3 rounded-lg text-white font-semibold uppercase tracking-wider ${
                      cooldown > 0
                        ? "bg-gray-700 cursor-not-allowed"
                        : "bg-gradient-to-r from-red-500 to-pink-500"
                    }`}
                  >
                    {cooldown > 0 ? `Wait ${cooldown}s` : "SUBMIT"}
                  </button>

                  {message && (
                    <p
                      className={`text-center text-xs mt-2 ${
                        message.startsWith("✅") ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {message}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={onLogout}
                    className="mt-6 w-full py-3 rounded-lg border border-gray-800 bg-transparent text-gray-400 transition-colors"
                  >
                    EXIT
                  </button>
                </form>
              </>
            ) : (
              <>
                <h1 className="text-center text-3xl md:text-4xl font-extrabold text-yellow-400 tracking-wide mb-6">
                  FINAL: SAVE THE TIMELINE
                </h1>

                <div className="max-w-xl mx-auto mb-6 text-center">
                  <p className="text-gray-200 mb-4">
                    A GitHub link has been revealed. Open it, follow the instructions, and compute the final code from the repository clues.
                  </p>
                  <a
                    className="inline-block px-6 py-3 rounded-md bg-gray-800 border border-pink-600 text-pink-300 font-semibold"
                    href="https://github.com/chakravyuh-user/Avengers-chakravyuh/tree/main"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open GitHub Repository
                  </a>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <label className="text-xs text-yellow-300 font-semibold">Final Code</label>
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Enter the final calculated code"
                    className="w-full px-4 py-3 rounded-md bg-black/40 border border-pink-700/30 text-gray-200 focus:outline-none"
                  />

                  <button type="submit" className="w-full py-3 rounded-md bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold shadow-lg">
                    SAVE THE TIMELINE
                  </button>

                  {message && <p className="text-center text-sm text-gray-300 mt-2">{message}</p>}

                  <button
                    type="button"
                    onClick={onLogout}
                    className="mt-6 w-full py-3 rounded-md border border-gray-400/30 text-gray-300"
                  >
                    EXIT
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChallengeScreen
