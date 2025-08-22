"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Code2, Palette, Smartphone, Zap, Database, Settings } from "lucide-react"

const skillCategories = [
  {
    title: "Phát Triển Frontend",
    icon: Code2,
    skills: [
      { name: "React/Next.js" },
      { name: "TypeScript" },
      { name: "JavaScript (ES6+)" },
      { name: "HTML5/CSS3" },
    ],
  },
  {
    title: "Node.js & Backend",
    icon: Database,
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Phát Triển API" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
    ],
  },
  {
    title: "Styling & Thiết Kế",
    icon: Palette,
    skills: [
      { name: "Tailwind CSS" },
      { name: "Styled Components" },
      { name: "SASS/SCSS" },
      { name: "CSS-in-JS" },
    ],
  },
  {
    title: "Mobile & Responsive",
    icon: Smartphone,
    skills: [
      { name: "Thiết Kế Responsive" },
      { name: "Mobile-First" },
      { name: "Phát Triển PWA" },
      { name: "Đa Trình Duyệt" },
    ],
  },
  {
    title: "Animation & 3D",
    icon: Zap,
    skills: [
      { name: "Framer Motion" },
      { name: "Three.js/R3F" },
      { name: "CSS Animations" },
      { name: "GSAP" },
    ],
  },
  {
    title: "Công Cụ & Quy Trình",
    icon: Settings,
    skills: [
      { name: "Git/GitHub" },
      { name: "Webpack/Vite" },
      { name: "Docker" },
      { name: "CI/CD" },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary neon-glow">Kỹ Năng</span> Kỹ Thuật
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bộ công cụ toàn diện để xây dựng các ứng dụng web hiện đại, có khả năng mở rộng
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div key={category.title} variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-foreground">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Công Nghệ & Công Cụ Bổ Sung</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Express.js",
              "Fastify",
              "Nest.js",
              "Socket.io",
              "Redis",
              "JWT",
              "Passport.js",
              "Mongoose",
              "Prisma",
              "Sequelize",
              "Docker",
              "AWS",
              "Heroku",
              "Vercel",
              "PM2",
              "Jest",
              "Mocha",
              "Supertest",
              "Postman",
              "GraphQL",
              "REST APIs",
              "Microservices",
            ].map((tech) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
