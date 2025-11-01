import { useEffect, useRef, useState } from "react"
import LoginScreen from "./components/LoginScreen"
import ChallengeScreen from "./components/ChallengeScreen"
import SuccessScreen from "./components/SuccessScreen"
import Silk from "./components/Silk"

const App = () => {
  const [screen, setScreen] = useState<"login" | "challenge" | "success">("login")
  const [teamId, setTeamId] = useState("")
  const scaleRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const designW = 1280
    const designH = 800

    let raf = 0
    const applyScale = () => {
      const el = scaleRef.current
      if (!el) return
      const scale = Math.min(window.innerWidth / designW, window.innerHeight / designH, 1)
      el.style.transform = `scale(${scale})`
      el.style.width = `${designW}px`
      el.style.margin = `0 auto`
    }

    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(applyScale)
    }

    applyScale()
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  const handleLogin = (id: string, _password: string) => {
    setTeamId(id)
    setScreen("challenge")
  }

  const handleLogout = () => setScreen("login")

  return (
  <div className="relative w-full h-screen overflow-hidden">
    {/* Silk Animated Background - moved outside the scaled container so it fills the whole viewport */}
    <div className="absolute inset-0 -z-20">
      <Silk
        speed={4}
        scale={1.3}
        color="#dd1e2eff"
        noiseIntensity={2.0}
        rotation={0.14}
      />
      {/* subtle overlay to darken edges and add contrast */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/10 to-black/30" />
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-gradient-to-t from-[#2b4f00] via-transparent to-transparent opacity-40 blur-3xl rounded-full pointer-events-none" />
    </div>

    <div className="flex items-center justify-center h-full">
      <div ref={scaleRef} id="app-scale" style={{ transformOrigin: 'top center', transition: 'transform 160ms ease' }}>
      {/* Foreground Screens */}
      <div className="relative z-30">
        {screen === "login" && <LoginScreen onLogin={handleLogin} />}
        {screen === "challenge" && (
          <ChallengeScreen
            teamId={teamId}
            onLogout={handleLogout}
            onSuccess={() => setScreen("success")}
          />
        )}
        {screen === "success" && (
          <SuccessScreen teamId={teamId} onLogout={handleLogout} />
        )}
      </div>
    </div>
    </div>
    </div>
  )
}

export default App
