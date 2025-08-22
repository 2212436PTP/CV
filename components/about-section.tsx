"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary neon-glow">Giới Thiệu</span> Về Tôi
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Lập Trình Viên Node.js & Chuyên Gia Công Nghệ Sáng Tạo</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Xin chào! Tôi là Phan Thành Phát, một lập trình viên full-stack đam mê chuyên về phát triển backend Node.js
                và các công nghệ frontend hiện đại. Tôi tạo ra những ứng dụng web có khả năng mở rộng, hiệu quả, mang lại
                trải nghiệm người dùng xuất sắc đồng thời duy trì kiến trúc server-side mạnh mẽ.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Chuyên môn của tôi trải dài từ xây dựng RESTful APIs và microservices với Node.js đến tạo ra các giao diện
                tương tác với React và Next.js. Tôi yêu thích việc kết hợp hiệu quả backend với sự tinh tế frontend để tạo ra
                những giải pháp số vừa mạnh mẽ vừa thú vị khi sử dụng.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Node.js", "Express.js", "React", "Next.js", "TypeScript", "MongoDB", "PostgreSQL", "Tailwind CSS"].map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-accent/20 text-accent border-accent/30 hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary">PTP</span>
                    </div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">Phan Thành Phát</h4>
                    <p className="text-muted-foreground">Node.js & Frontend Developer</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Experience</span>
                      <span className="text-foreground font-medium">3+ Years</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Projects</span>
                      <span className="text-foreground font-medium">50+ Completed</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Focus</span>
                      <span className="text-foreground font-medium">Full-Stack Node.js</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
