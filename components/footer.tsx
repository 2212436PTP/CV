"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Facebook, Heart, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/2212436PTP",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/Thphat01",
  },
]

const quickLinks = [
  { label: "Giới Thiệu", href: "#about" },
  { label: "Kỹ Năng", href: "#skills" },
  { label: "Dự Án", href: "#projects" },
  { label: "Học Vấn", href: "#experience" },
  { label: "Liên Hệ", href: "#contact" },
]

export function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-card/30 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary neon-glow">Thành Phát</span>
              <span className="text-lg text-foreground">Portfolio</span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Lập trình viên Frontend đam mê tạo ra những trải nghiệm web hiện đại, tương tác với các công nghệ tiên tiến.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 text-muted-foreground hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-foreground">Liên Kết Nhanh</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-foreground">Liên Hệ</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>thanhphat04@gmail.com</p>
              <p>0385241276</p>
              <p>Lâm Đồng, Việt Nam</p>
            </div>
            <Button
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Về Đầu Trang
            </Button>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-border/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <span>© 2025 Phan Thành Phát</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Xây dựng với Next.js, Three.js & Tailwind CSS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
