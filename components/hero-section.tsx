"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { motion } from "framer-motion"

function AnimatedBackground({ effectType = "particles" }: { effectType?: string }) {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })

      const handleResize = () => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight })
      }

      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  if (!mounted) {
    return <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
  }

  if (effectType === "particles") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-60"
            initial={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
            }}
            animate={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "linear",
            }}
          />
        ))}

        {/* Glowing orbs */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-sm opacity-30"
            style={{
              background: `radial-gradient(circle, ${
                ["#10b981", "#8b5cf6", "#f59e0b", "#dc2626", "#06b6d4"][i % 5]
              } 0%, transparent 70%)`,
              width: Math.random() * 200 + 100,
              height: Math.random() * 200 + 100,
            }}
            initial={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
            }}
            animate={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
    )
  }

  if (effectType === "waves") {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated wave lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px opacity-20"
            style={{
              background: `linear-gradient(90deg, transparent, ${
                ["#10b981", "#8b5cf6", "#f59e0b"][i % 3]
              }, transparent)`,
              width: "200%",
              top: `${20 + i * 15}%`,
            }}
            animate={{
              x: ["-100%", "0%"],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}

        {/* Pulsing circles */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute border border-primary/20 rounded-full"
            style={{
              width: 100 + i * 50,
              height: 100 + i * 50,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.1, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    )
  }

  // Grid effect
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Moving grid lines */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.5) 2px, transparent 2px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.5) 2px, transparent 2px)
          `,
          backgroundSize: "100px 100px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "100px 100px"],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      {/* Glowing dots at intersections */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-accent rounded-full"
          style={{
            left: `${(i % 5) * 20 + 10}%`,
            top: `${Math.floor(i / 5) * 25 + 10}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  const [currentEffect, setCurrentEffect] = useState("particles")

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-background via-background to-background/50">
      <AnimatedBackground effectType={currentEffect} />

      {/* Effect selector buttons */}
      <div className="absolute top-20 right-4 z-20 flex flex-col gap-2">
        <Button
          size="sm"
          variant={currentEffect === "particles" ? "default" : "outline"}
          onClick={() => setCurrentEffect("particles")}
          className="text-xs"
        >
          Hạt
        </Button>
        <Button
          size="sm"
          variant={currentEffect === "waves" ? "default" : "outline"}
          onClick={() => setCurrentEffect("waves")}
          className="text-xs"
        >
          Sóng
        </Button>
        <Button
          size="sm"
          variant={currentEffect === "grid" ? "default" : "outline"}
          onClick={() => setCurrentEffect("grid")}
          className="text-xs"
        >
          Lưới
        </Button>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center space-y-8 px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-4"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-foreground"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <span className="text-primary neon-glow">Phan Thành Phát</span>
            </motion.h1>
            <motion.h2
              className="text-2xl md:text-3xl font-light text-muted-foreground"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              Lập Trình Viên Node.js & Frontend
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              Tạo ra những ứng dụng web hiện đại, có khả năng mở rộng với Node.js backend và công nghệ frontend tiên tiến.
            </motion.p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground neon-border px-8 py-3 text-lg"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Xem Dự Án
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg bg-transparent"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Liên Hệ
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      >
        <ChevronDown className="w-8 h-8 text-primary animate-bounce" />
      </motion.div>
    </section>
  )
}
