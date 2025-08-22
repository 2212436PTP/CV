"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleToggle = () => {
    const newTheme = resolvedTheme === "dark" ? "light" : "dark"
    console.log("[v0] Theme toggle clicked:", { current: resolvedTheme, new: newTheme })
    setTheme(newTheme)
  }

  if (!mounted) {
    return <div className="w-16 h-8 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <motion.button
      onClick={handleToggle}
      className={`relative flex items-center w-16 h-8 rounded-full p-1 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25"
          : "bg-gradient-to-r from-orange-400 to-yellow-400 shadow-lg shadow-orange-500/25"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Background glow effect */}
      <div
        className={`absolute inset-0 rounded-full blur-sm transition-opacity duration-300 ${
          isDark ? "bg-purple-500/30" : "bg-orange-500/30"
        }`}
      />

      {/* Sliding toggle */}
      <motion.div
        className="relative z-10 flex items-center justify-center w-6 h-6 bg-white rounded-full shadow-md"
        animate={{
          x: isDark ? 32 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        <motion.div
          animate={{
            rotate: isDark ? 180 : 0,
            scale: isDark ? 0.8 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          {isDark ? <Moon className="w-3 h-3 text-purple-600" /> : <Sun className="w-3 h-3 text-orange-500" />}
        </motion.div>
      </motion.div>

      {/* Static icons for context */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <Sun className={`w-3 h-3 transition-opacity duration-300 ${isDark ? "text-white/40" : "text-white/80"}`} />
        <Moon className={`w-3 h-3 transition-opacity duration-300 ${isDark ? "text-white/80" : "text-white/40"}`} />
      </div>
    </motion.button>
  )
}
