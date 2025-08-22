"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ExternalLink, Github, Eye } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "API & Nền Tảng E-Commerce",
    description:
      "Nền tảng thương mại điện tử full-stack với API backend Node.js, bao gồm quản lý sản phẩm, xác thực người dùng, xử lý thanh toán với Stripe và bảng điều khiển admin.",
    image: "/modern-ecommerce-interface.png",
    technologies: ["Node.js", "Express.js", "MongoDB", "Next.js", "TypeScript", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "API Quản Lý Tác Vụ Thời Gian Thực",
    description:
      "Hệ thống quản lý tác vụ cộng tác với backend Node.js, tích hợp WebSocket cho cập nhật thời gian thực, vai trò người dùng và tính năng cộng tác nhóm.",
    image: "/task-management-dashboard.png",
    technologies: ["Node.js", "Socket.io", "MongoDB", "React", "JWT", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Dịch Vụ Tổng Hợp Dữ Liệu Thời Tiết",
    description:
      "Microservice Node.js tổng hợp dữ liệu thời tiết từ nhiều API, cung cấp caching, giới hạn tốc độ và phục vụ dữ liệu cho dashboard frontend.",
    image: "/preview/project4.png",
    technologies: ["Node.js", "Express.js", "Redis", "PostgreSQL", "Docker", "React"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "API Blog RESTful",
    description:
      "Backend nền tảng blog toàn diện với xác thực người dùng, thao tác CRUD, tải lên hình ảnh, hệ thống bình luận và chức năng tìm kiếm.",
    image: "/3d-portfolio-geometric.png",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "Cloudinary", "JWT", "Next.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Social Media Analytics API",
    description:
      "A Node.js backend service for social media analytics with data processing, user engagement tracking, and real-time metrics dashboard.",
    image: "/social-media-analytics-dashboard.png",
    technologies: ["Node.js", "Express.js", "MongoDB", "Bull Queue", "Chart.js", "Vue.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Learning Management System API",
    description:
      "An educational platform backend with course management, progress tracking, quiz system, video streaming, and user enrollment features.",
    image: "/lms-interface.png",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "AWS S3", "FFmpeg", "React"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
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

export function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <section id="projects" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary neon-glow">Dự Án</span> Nổi Bật
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Giới thiệu các công việc gần đây và giải pháp sáng tạo của tôi
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {featuredProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="group h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={300}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        <Eye className="w-4 h-4 mr-2" />
                        Xem Demo
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Mã Nguồn
                      </Button>
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Dự Án Khác</h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {otherProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="group h-full bg-card/30 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={200}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs bg-accent/10 text-accent border-accent/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-muted/50 text-muted-foreground">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-primary hover:text-primary hover:bg-primary/10 p-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-accent hover:text-accent hover:bg-accent/10 p-2">
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
