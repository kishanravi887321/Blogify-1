"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Clock, TrendingUp, Sparkles, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// Mock suggested blogs data
const suggestedBlogs = [
  {
    id: 2,
    title: "The Art of Minimalist Design",
    description: "Discover the principles of minimalist design and how to create clean, effective user interfaces.",
    image: "/minimalist-clean-interface.png",
    author: {
      name: "Alex Rodriguez",
      avatar: "/creative-designer-man.png",
    },
    readTime: "8 min read",
    tags: ["Design", "UI/UX"],
    category: "Design",
    trending: true,
  },
  {
    id: 3,
    title: "Building Scalable APIs with Node.js",
    description: "A comprehensive guide to creating robust and scalable REST APIs using Node.js and Express.",
    image: "/nodejs-api-development-server.png",
    author: {
      name: "Michael Kim",
      avatar: "/backend-developer-asian-man.png",
    },
    readTime: "12 min read",
    tags: ["Node.js", "API"],
    category: "Technology",
    trending: false,
  },
  {
    id: 5,
    title: "Mastering CSS Grid Layout",
    description: "Deep dive into CSS Grid and learn how to create complex, responsive layouts with ease.",
    image: "/css-grid-layout-web-design.png",
    author: {
      name: "David Park",
      avatar: "/frontend-developer-man-glasses.png",
    },
    readTime: "10 min read",
    tags: ["CSS", "Frontend"],
    category: "Technology",
    trending: true,
  },
  {
    id: 4,
    title: "The Future of Remote Work",
    description: "Exploring how remote work is reshaping the modern workplace and productivity.",
    image: "/remote-work-productivity.png",
    author: {
      name: "Emma Thompson",
      avatar: "/business-woman-professional.png",
    },
    readTime: "6 min read",
    tags: ["Remote Work", "Productivity"],
    category: "Lifestyle",
    trending: false,
  },
]

const trendingTopics = [
  { name: "Next.js 14", count: 1247 },
  { name: "React Server Components", count: 892 },
  { name: "TypeScript", count: 2156 },
  { name: "Web Performance", count: 743 },
  { name: "UI/UX Design", count: 1089 },
]

interface SuggestionsSectionProps {
  currentBlogId?: number
  showTrending?: boolean
}

export function SuggestionsSection({ currentBlogId, showTrending = true }: SuggestionsSectionProps) {
  const [activeTab, setActiveTab] = useState<"recommended" | "trending">("recommended")

  // Filter out current blog from suggestions
  const filteredSuggestions = suggestedBlogs.filter((blog) => blog.id !== currentBlogId)

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header with tabs */}
      <div className="flex items-center justify-between">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <Sparkles className="h-5 w-5 text-primary" />
          </motion.div>
          <h2 className="text-xl font-bold text-foreground">Discover More</h2>
        </motion.div>
        {showTrending && (
          <motion.div
            className="flex bg-muted rounded-lg p-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button
              variant={activeTab === "recommended" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("recommended")}
              className="text-xs h-8 transition-all duration-300"
            >
              For You
            </Button>
            <Button
              variant={activeTab === "trending" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("trending")}
              className="text-xs h-8 transition-all duration-300"
            >
              Trending
            </Button>
          </motion.div>
        )}
      </div>

      {/* Content based on active tab */}
      <AnimatePresence mode="wait">
        {activeTab === "recommended" ? (
          <motion.div
            key="recommended"
            className="space-y-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredSuggestions.slice(0, 4).map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <Card className="group overflow-hidden border-border hover:shadow-md transition-all duration-300 hover:border-primary/20 bg-card">
                  <CardContent className="p-0">
                    <div className="flex gap-4 p-4">
                      <motion.div
                        className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Image
                          src={blog.image || "/placeholder.svg"}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        {blog.trending && (
                          <motion.div
                            className="absolute top-1 right-1"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                          >
                            <TrendingUp className="h-3 w-3 text-primary" />
                          </motion.div>
                        )}
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <Link href={`/blog/${blog.id}`}>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2 text-sm mb-1">
                            {blog.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{blog.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <motion.div whileHover={{ scale: 1.1 }}>
                              <Avatar className="h-5 w-5">
                                <AvatarImage src={blog.author.avatar || "/placeholder.svg"} alt={blog.author.name} />
                                <AvatarFallback className="text-xs">
                                  {blog.author.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                            </motion.div>
                            <span className="text-xs text-muted-foreground truncate">{blog.author.name}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{blog.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link href="/explore">
                <Button variant="outline" className="w-full gap-2 bg-transparent group">
                  View All Recommendations
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.div>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="trending"
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid gap-3">
              {trendingTopics.map((topic, index) => (
                <motion.div
                  key={topic.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 4, scale: 1.02 }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold"
                      whileHover={{ scale: 1.1 }}
                    >
                      {index + 1}
                    </motion.div>
                    <div>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {topic.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{topic.count.toLocaleString()} articles</p>
                    </div>
                  </div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link href="/trending">
                <Button variant="outline" className="w-full gap-2 bg-transparent group">
                  View All Trending Topics
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.div>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
