"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import {
  ArrowDown,
  MapPin,
  Phone,
  Mail,
  Globe,
  Linkedin,
  Github,
  ExternalLink,
  Calendar,
  Award,
  Code,
  Database,
  Shield,
  Brain,
  Wrench,
  Target,
  Sparkles,
  Zap,
  Rocket,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

const fadeInUp = {
  initial: { opacity: 0, y: 80, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const floatingAnimation = {
  animate: {
    y: [-10, 10, -10],
    rotate: [-2, 2, -2],
    transition: {
      duration: 6,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

const projects = [
  {
    title: "TrackIn - Real-Time Location Tracker",
    year: "2025",
    description:
      "Built a location tracker with Leaflet.js, Socket.IO, and Express for real-time updates with admin-user view separation",
    tech: ["React", "Socket.IO", "Express", "Leaflet.js"],
    liveUrl: "https://trackin-brwd.onrender.com",
    githubUrl: "https://github.com/ayushmanmishra18/TrackIn",
    highlights: [
      "Real-time location updates with admin-user view separation",
      "Live user sidebar with marker-based locations",
      "Optimized rendering with client-side conditional states",
    ],
    gradient: "from-purple-500 via-pink-500 to-red-500",
    icon: "🗺️",
  },
  {
    title: "AIview - AI-Powered Code Review Tool",
    year: "2025",
    description: "Developed an in-browser code editor with integrated Gemini API for code review and suggestions",
    tech: ["React", "Gemini API", "React-Ace", "GitHub Actions"],
    liveUrl: "https://aiviewer.vercel.app/",
    githubUrl: "https://github.com/ayushmanmishra18/AIview",
    highlights: [
      "In-browser code editor with AI-powered reviews",
      "PR review support for JS, Python, C++",
      "CI/CD pipeline with GitHub Actions",
    ],
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    icon: "🤖",
  },
  {
    title: "YTBuddy - YouTube Summarizer & Chatbot",
    year: "2025",
    description:
      "Extracts video transcripts and provides multilingual summarization with interactive chatbot capabilities (Deployed Locally)",
    tech: ["Python", "LangChain", "Gemini API", "Whisper"],
    githubUrl: "https://github.com/ayushmanmishra18/ytBuddy",
    highlights: [
      "YouTube Transcript API with Whisper fallback",
      "Multilingual summarization via LangChain + Gemini",
      "Interactive chatbot with Buddy Mode",
      "CLI-based tool with markdown export",
    ],
    gradient: "from-orange-500 via-red-500 to-pink-500",
    icon: "📺",
  },
  {
    title: "MyShop - MERN E-Commerce Platform(In Progress)",
    year: "2025",
    description: "Full-stack e-commerce platform with 100+ products, JWT auth, and AI chatbot for query resolution",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "OpenAI"],
    githubUrl: "https://github.com/ayushmanmishra18/MyShop",
    highlights: [
      "100+ products with JWT authentication",
      "AI chatbot for customer queries",
      "Stripe payments and AWS S3 storage",
      "Deployed on Vercel with CI/CD",
    ],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    icon: "🛒",
  },
]

const skills = {
  Languages: {
    items: ["JavaScript", "TypeScript", "Python", "C++", "SQL", "PHP"],
    gradient: "from-yellow-400 via-orange-500 to-red-500",
    icon: Code,
  },
  "Web Stack": {
    items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Framer Motion"],
    gradient: "from-blue-400 via-purple-500 to-pink-500",
    icon: Globe,
  },
  Databases: {
    items: ["MongoDB", "PostgreSQL", "MySQL", "VectorDB"],
    gradient: "from-green-400 via-blue-500 to-purple-500",
    icon: Database,
  },
  "DevOps/CI": {
    items: ["Git", "Render", "Vercel", "Google Cloud", "Hugging Face"],
    gradient: "from-cyan-400 via-blue-500 to-indigo-500",
    icon: Wrench,
  },
  Cybersecurity: {
    items: [
      "CIA Triad",
      "Threat Actors",
      "IAM",
      "Firewalls",
      "VPNs",
      "Encryption",
      "TCP/IP",
      "DNS",
      "Subnetting",
      "Wireshark",
      "OWASP",
      "System Hardening",
    ],
    gradient: "from-red-400 via-pink-500 to-purple-500",
    icon: Shield,
  },
  "AI/LLM Tools": {
    items: ["LangChain", "OpenAI API", "Gemini API", "RAG", "FAISS", "Chroma", "Pinecone"],
    gradient: "from-purple-400 via-pink-500 to-red-500",
    icon: Brain,
  },
  Tools: {
    items: ["Postman", "VS Code", "Figma"],
    gradient: "from-teal-400 via-green-500 to-blue-500",
    icon: Target,
  },
}

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  )
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll()
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -200])
  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        <FloatingParticles />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center z-10">
        <motion.div
          className="container mx-auto px-6 text-center relative"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {/* Profile Image with 3D Effect */}
          <motion.div variants={fadeInUp} className="mb-12">
            <div className="relative w-64 h-64 mx-auto mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden ring-8 ring-white/20 shadow-2xl backdrop-blur-sm">
                <Image
                  src="/images/ayushman-profile.jpg"
                  alt="Ayushman Mishra"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <motion.div
                className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Name with Gradient Text */}
          <motion.h1
            variants={fadeInUp}
            className="text-6xl md:text-8xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6 tracking-tight"
          >
            Ayushman Mishra
          </motion.h1>

          {/* Animated Subtitle */}
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-full border border-white/20">
              <Rocket className="w-5 h-5 text-purple-400" />
              <span className="text-xl md:text-2xl text-white font-semibold">
                Full Stack Developer & Cybersecurity Enthusiast
              </span>
              <Zap className="w-5 h-5 text-pink-400" />
            </div>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Building scalable MERN applications, real-time tools, and developer-focused AI projects with a strong
            foundation in network protocols and system security.
          </motion.p>

          {/* Contact Info with Glass Effect */}
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>Noida, India</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white">
              <Phone className="w-4 h-4 text-pink-400" />
              <span>+91 9555790855</span>
            </div>
            <Link
              href="mailto:ayushmanmishraji1@gmail.com"
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>ayushmanmishraji1@gmail.com</span>
            </Link>
          </motion.div>

          {/* Social Links with 3D Buttons */}
          <motion.div variants={fadeInUp} className="flex justify-center gap-4 mb-12">
            <Button
              asChild
              className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <Link href="https://v0-beautiful-portfolio-website-omega.vercel.app/" target="_blank">
                <Globe className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                Portfolio
              </Link>
            </Button>
            <Button
              asChild
              className="group bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <Link href="https://www.linkedin.com/in/ayushman-mishra-979595280" target="_blank">
                <Linkedin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                LinkedIn
              </Link>
            </Button>
            <Button
              asChild
              className="group bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <Link href="https://github.com/ayushmanmishra18" target="_blank">
                <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                GitHub
              </Link>
            </Button>
            <Button
              asChild
              className="group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <Link href="https://leetcode.com/u/ayushmanmishra18/" target="_blank">
                <Code className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                LeetCode
              </Link>
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="animate-bounce">
            <div className="w-8 h-8 mx-auto bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <ArrowDown className="w-4 h-4 text-white" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-4">
              <Star className="w-6 h-6 text-yellow-400" />
              <span className="text-purple-400 font-semibold uppercase tracking-wider">Featured Work</span>
              <Star className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6"
            >
              Amazing Projects
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-300 max-w-2xl mx-auto">
              A showcase of my technical expertise and innovative solutions
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="group relative overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                  />

                  <CardHeader className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{project.icon}</div>
                        <div>
                          <CardTitle className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors">
                            {project.title}
                          </CardTitle>
                          <Badge className={`bg-gradient-to-r ${project.gradient} text-white border-0 mt-2`}>
                            {project.year}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-gray-300 leading-relaxed">{project.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            className="bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <ul className="space-y-3">
                        {project.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="text-sm text-gray-300 flex items-start gap-3">
                            <div
                              className={`w-2 h-2 bg-gradient-to-r ${project.gradient} rounded-full mt-2 flex-shrink-0`}
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <div className="flex gap-3 pt-4">
                        {project.liveUrl && (
                          <Button
                            asChild
                            className={`group bg-gradient-to-r ${project.gradient} hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-white border-0`}
                            size="sm"
                          >
                            <Link href={project.liveUrl} target="_blank">
                              <ExternalLink className="w-3 h-3 mr-2 group-hover:rotate-12 transition-transform" />
                              Live Demo
                            </Link>
                          </Button>
                        )}
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="group bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30"
                        >
                          <Link href={project.githubUrl} target="_blank">
                            <Github className="w-3 h-3 mr-2 group-hover:rotate-12 transition-transform" />
                            GitHub
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-yellow-400" />
              <span className="text-purple-400 font-semibold uppercase tracking-wider">Achievements</span>
              <Award className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent mb-6"
            >
              Experience & Wins
            </motion.h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-5xl mx-auto"
          >
            <Card className="relative overflow-hidden bg-white/5 backdrop-blur-md border border-yellow-500/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 opacity-20" />

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-xl" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-r from-orange-400/20 to-red-500/20 rounded-full blur-lg" />

              <CardHeader className="relative z-10 pb-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl md:text-3xl font-bold text-white mb-4 flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl md:text-3xl">Smart India Hackathon 2024</div>
                        <div className="text-lg text-gray-300 font-normal">Cyber Triage Tool</div>
                      </div>
                    </CardTitle>

                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 text-sm px-4 py-2 shadow-lg">
                        🏆 Internal Winner
                      </Badge>
                      <div className="flex items-center gap-2 text-gray-300 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">Sep 2024 - Nov 2024</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative z-10 pt-0">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: "⚡",
                      title: "Performance Boost",
                      description: "Reduced forensic analysis time by 40% using Autopsy and SleuthKit",
                    },
                    {
                      icon: "🔍",
                      title: "Data Processing",
                      description: "Parsed 500+ disk images and extracted 10K+ artifacts for investigation",
                    },
                    {
                      icon: "🛡️",
                      title: "Threat Intelligence",
                      description: "Integrated VirusTotal and MISP for real-time malware detection",
                    },
                    {
                      icon: "👥",
                      title: "Team Leadership",
                      description: "Led 4-member Agile team with 200+ unit tests in Jest",
                    },
                  ].map((achievement, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{achievement.title}</h4>
                        <p className="text-gray-300 text-sm leading-relaxed">{achievement.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-blue-400" />
              <span className="text-purple-400 font-semibold uppercase tracking-wider">Technical Arsenal</span>
              <Zap className="w-6 h-6 text-blue-400" />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-6"
            >
              Skills & Technologies
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-300 max-w-2xl mx-auto">
              A comprehensive toolkit for modern development and cybersecurity
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Object.entries(skills).map(([category, data], index) => {
              const IconComponent = data.icon
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="group relative overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl h-full">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${data.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                    />

                    <CardHeader className="relative z-10">
                      <CardTitle className="flex items-center gap-3 text-xl font-bold text-white">
                        <div
                          className={`w-10 h-10 bg-gradient-to-r ${data.gradient} rounded-lg flex items-center justify-center`}
                        >
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        {category}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="relative z-10">
                      <div className="flex flex-wrap gap-2">
                        {data.items.map((skill, skillIndex) => (
                          <Badge
                            key={skillIndex}
                            className={`bg-gradient-to-r ${data.gradient} text-white border-0 hover:scale-105 transition-transform cursor-default`}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Education & Certification Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-green-200 to-blue-200 bg-clip-text text-transparent mb-6"
            >
              Education & Certifications
            </motion.h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto"
          >
            {/* Education Card */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full relative overflow-hidden bg-white/5 backdrop-blur-md border border-green-500/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 opacity-20" />

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-r from-green-400/20 to-blue-500/20 rounded-full blur-lg" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-md" />

                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">🎓</span>
                    </div>
                    Education
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 relative z-10">
                  {[
                    {
                      school: "Jaypee Institute of Information Technology, Noida",
                      degree: "B.Tech in Computer Science",
                      year: "2023 - 2027",
                      gradient: "from-blue-400 to-purple-500",
                      status: "Current",
                      icon: "🏛️",
                    },
                    {
                      school: "AIMS International School, Gonda",
                      degree: "12th Grade (CBSE) - 82%",
                      year: "2021 - 2022",
                      gradient: "from-green-400 to-blue-500",
                      status: "Completed",
                      icon: "📚",
                    },
                    {
                      school: "AIMS International School, Gonda",
                      degree: "10th Grade (CBSE) - 90%",
                      year: "2019 - 2020",
                      gradient: "from-purple-400 to-pink-500",
                      status: "Completed",
                      icon: "📖",
                    },
                  ].map((edu, index) => (
                    <motion.div
                      key={index}
                      className="p-5 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-2xl">{edu.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white mb-2 leading-tight">{edu.school}</h3>
                          <p
                            className={`bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent font-medium mb-2`}
                          >
                            {edu.degree}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-400">{edu.year}</p>
                            <Badge className={`bg-gradient-to-r ${edu.gradient} text-white border-0 text-xs px-3 py-1`}>
                              {edu.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Certifications Card */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full relative overflow-hidden bg-white/5 backdrop-blur-md border border-orange-500/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/10 to-pink-500/10 opacity-20" />

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-r from-orange-400/20 to-red-500/20 rounded-full blur-lg" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-red-400/20 to-pink-500/20 rounded-full blur-md" />

                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">📜</span>
                    </div>
                    Certifications
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10">
                  <motion.div
                    className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-3xl">🚀</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2 text-lg">
                          The Complete 2024 Web Development Bootcamp
                        </h3>
                        <p className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent font-medium mb-2">
                          Dr. Angela Yu (Udemy) - 2024
                        </p>
                        <div className="flex items-center gap-2 mb-4">
                          <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 text-xs px-3 py-1">
                            60+ Hours
                          </Badge>
                          <Badge className="bg-white/10 text-white border border-white/20 text-xs px-3 py-1">
                            Full Stack
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-white font-medium mb-3">Course Coverage:</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {["React", "Node.js", "MongoDB", "PostgreSQL", "REST APIs", "Authentication"].map(
                          (tech, index) => (
                            <div key={index} className="flex items-center gap-2 text-gray-300">
                              <div className="w-1.5 h-1.5 bg-gradient-to-r from-orange-400 to-red-500 rounded-full" />
                              {tech}
                            </div>
                          ),
                        )}
                      </div>
                    </div>

                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                      size="sm"
                    >
                      <Link
                        href="https://www.udemy.com/certificate/UC-57b166da-ddfc-4136-b508-bbbff38f681f/"
                        target="_blank"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Certificate
                        <Sparkles className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-purple-400" />
              <span className="text-purple-400 font-semibold uppercase tracking-wider">Let's Connect</span>
              <Sparkles className="w-6 h-6 text-purple-400" />
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-8"
            >
              Let's Build Something Amazing Together
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, innovative projects, and collaborations.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 text-white border-0 shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 text-lg px-8 py-4"
              >
                <Link href="mailto:ayushmanmishraji1@gmail.com">
                  <Mail className="w-5 h-5 mr-3" />
                  Get In Touch
                  <Sparkles className="w-5 h-5 ml-3" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black/50 backdrop-blur-md text-gray-400 text-center relative z-10 border-t border-white/10">
        <div className="container mx-auto px-6">
          <p className="flex items-center justify-center gap-2">
            &copy; 2025 Ayushman Mishra. Built with
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
             Passion 
            </span>
            and
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
          Heart
            </span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </p>
        </div>
      </footer>
    </div>
  )
}
