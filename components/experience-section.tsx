"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Calendar, MapPin, Briefcase, GraduationCap } from "lucide-react"



const education = [
  {
    id: 4,
    type: "education",
    title: "Sinh viên Công nghệ Thông tin",
    company: "Trường Đại học Đà Lạt",
    location: "Đà Lạt, Lâm Đồng, Việt Nam",
    period: "2022 - 2026",
    description:
      "Đang theo học ngành Công nghệ Thông tin, chuyên ngành Kỹ thuật Phần mềm. Hiện tại là sinh viên năm cuối, dự kiến tốt nghiệp năm 2026.",
    achievements: [
      "Sinh viên năm cuối chuyên ngành Kỹ thuật Phần mềm",
      "Tham gia các dự án phát triển phần mềm thực tế",
      "Học tập và nghiên cứu các công nghệ web hiện đại",
    ],
    technologies: ["Java", "Python", "JavaScript", "React", "Node.js", "Database Design", "Software Engineering"],
  },
]

const timelineData = [...education].sort((a, b) => {
  const yearA = Number.parseInt(a.period.split(" - ")[0])
  const yearB = Number.parseInt(b.period.split(" - ")[0])
  return yearB - yearA
})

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary neon-glow">Học Vấn</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Con đường học tập và phát triển kiến thức của tôi
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-accent to-primary opacity-30"></div>

          <div className="space-y-8">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:space-x-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 flex items-center justify-center">
                  {item.type === "work" ? (
                    <Briefcase className="w-2 h-2 text-primary-foreground" />
                  ) : (
                    <GraduationCap className="w-2 h-2 text-primary-foreground" />
                  )}
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                  <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg font-semibold text-foreground">{item.title}</CardTitle>
                          <p className="text-primary font-medium">{item.company}</p>
                        </div>
                        <Badge
                          variant="secondary"
                          className={`${
                            item.type === "work"
                              ? "bg-primary/20 text-primary border-primary/30"
                              : "bg-accent/20 text-accent border-accent/30"
                          }`}
                        >
                          {item.type === "work" ? "Work" : "Education"}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>

                      <div className="space-y-2">
                        <h4 className="font-medium text-foreground">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {item.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-xs bg-accent/10 text-accent border-accent/20"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
