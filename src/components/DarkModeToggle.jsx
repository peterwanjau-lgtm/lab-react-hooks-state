import React, { useState } from 'react'

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  function handleToggle() {
    setIsDarkMode((prev) => !prev)
  }

  return (
    <button onClick={handleToggle}>
      Toggle {isDarkMode ? 'Light' : 'Dark'} Mode
    </button>
  )
}

export default DarkModeToggle