// src/components/SuccessScreen.tsx
interface SuccessScreenProps {
  teamId: string
  onLogout: () => void
}

export default function SuccessScreen({ teamId, onLogout }: SuccessScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black/70 text-center text-white px-4">
      <div className="bg-gray-900/80 rounded-2xl p-6 max-w-md shadow-2xl">
        <img
          src="dr-strange.png"
          alt="Mission Complete"
          className="w-24 h-24 mx-auto mb-4 rounded-full border border-cyan-500 shadow-lg"
          onError={(e) => ((e.currentTarget.src = "https://placehold.co/100x100/e6e6e6/dc143c?text=O_O"))}
        />
        <h1 className="text-2xl font-bold text-cyan-400 mb-2">MISSION COMPLETE!</h1>
        <p className="text-gray-300 mb-3">
          Congratulations, <span className="text-yellow-300 font-semibold">{teamId}</span>!
        </p>
        <p className="text-sm text-gray-400 mb-4">
          You have pieced together the Infinity Code and saved the timeline.
        </p>
        <button
          onClick={onLogout}
          className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded font-semibold"
        >
          RETURN TO HQ
        </button>
      </div>
    </div>
  )
}
