"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock } from "lucide-react"
import { motion } from "framer-motion"

interface Blog {
  id: number
  title: string
  description: string
  image: string
  author: {
    name: string
    avatar: string
  }
  publishedAt: string
  readTime: string
  tags: string[]
  category: string
}

interface BlogCardProps {
  blog: Blog
  index?: number
}

export function BlogCard({ blog, index = 0 }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.25, 0, 1],
      }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="group overflow-hidden border-border hover:shadow-xl transition-all duration-500 hover:border-primary/20 bg-card h-full flex flex-col">
        <motion.div className="relative overflow-hidden" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
          <Image
            src={blog.image || "/placeholder.svg"}
            alt={blog.title}
            width={400}
            height={200}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <motion.div
            className="absolute top-4 left-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Badge variant="secondary" className="bg-background/90 text-foreground backdrop-blur-sm">
              {blog.category}
            </Badge>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="space-y-4 flex-1">
            <div className="flex-1">
              <Link href={`/blog/${blog.id}`}>
                <motion.h3
                  className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2 text-balance cursor-pointer"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  {blog.title}
                </motion.h3>
              </Link>
              <p className="text-muted-foreground mt-2 line-clamp-3 text-pretty leading-relaxed">{blog.description}</p>
            </div>

            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              {blog.tags.slice(0, 3).map((tag, tagIndex) => (
                <motion.div
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 + tagIndex * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Badge variant="outline" className="text-xs hover:bg-primary/10 transition-colors">
                    {tag}
                  </Badge>
                </motion.div>
              ))}
              {blog.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{blog.tags.length - 3}
                </Badge>
              )}
            </motion.div>
          </div>

          <motion.div
            className="flex items-center justify-between pt-4 border-t border-border mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <div className="flex items-center space-x-3">
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={blog.author.avatar || "/placeholder.svg"} alt={blog.author.name} />
                  <AvatarFallback>
                    {blog.author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <span className="text-sm font-medium text-foreground">{blog.author.name}</span>
            </div>

            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(blog.publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
