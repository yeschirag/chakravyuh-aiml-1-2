import React from 'react'

const Logo: React.FC = () => {
  // If you later add a logo image to `public/logo.png`, the img tag will pick it up.
  // For now this renders stylized text using the Bangers font and CSS effects to mimic the logo.
  return (
    <div className="flex items-center">
      {/* external GDG logo image (place gdg-logo.png in public/) */}
      <img src="/gdg-logo.png" alt="GDG Logo" className="w-8 h-6 mr-3" />

      <div
        className="logo-text text-yellow-300 text-2xl tracking-wider drop-shadow-[0_4px_0_rgba(0,0,0,0.6)]"
        style={{ fontFamily: 'Bangers, Montserrat, sans-serif' }}
      >
        CHAKRAVYUH
      </div>
    </div>
  )
}

export default Logo
