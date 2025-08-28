"use client"

import { useState, useMemo } from "react"
import { BlogCard } from "@/components/blog-card"
import { FilterBar } from "@/components/filter-bar"
import { HeroSection } from "@/components/hero-section"
import { SidebarSuggestions } from "@/components/sidebar-suggestions"
import { motion } from "framer-motion"

// Mock blog data
const mockBlogs = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    description:
      "Learn how to build modern web applications with the latest features in Next.js 14, including server components and improved performance.",
    image: "/nextjs-development-coding.png",
    author: {
      name: "Sarah Chen",
      avatar: "/professional-woman-developer.png",
    },
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Web Development"],
    category: "Technology",
  },
  {
    id: 2,
    title: "The Art of Minimalist Design",
    description:
      "Discover the principles of minimalist design and how to create clean, effective user interfaces that focus on what matters most.",
    image: "/minimalist-clean-interface.png",
    author: {
      name: "Alex Rodriguez",
      avatar: "/creative-designer-man.png",
    },
    publishedAt: "2024-01-12",
    readTime: "8 min read",
    tags: ["Design", "UI/UX", "Minimalism"],
    category: "Design",
  },
  {
    id: 3,
    title: "Building Scalable APIs with Node.js",
    description:
      "A comprehensive guide to creating robust and scalable REST APIs using Node.js, Express, and modern best practices.",
    image: "/nodejs-api-development-server.png",
    author: {
      name: "Michael Kim",
      avatar: "/backend-developer-asian-man.png",
    },
    publishedAt: "2024-01-10",
    readTime: "12 min read",
    tags: ["Node.js", "API", "Backend"],
    category: "Technology",
  },
  {
    id: 4,
    title: "The Future of Remote Work",
    description:
      "Exploring how remote work is reshaping the modern workplace and what it means for productivity, collaboration, and work-life balance.",
    image: "/remote-work-productivity.png",
    author: {
      name: "Emma Thompson",
      avatar: "/business-woman-professional.png",
    },
    publishedAt: "2024-01-08",
    readTime: "6 min read",
    tags: ["Remote Work", "Productivity", "Lifestyle"],
    category: "Lifestyle",
  },
  {
    id: 5,
    title: "Mastering CSS Grid Layout",
    description:
      "Deep dive into CSS Grid and learn how to create complex, responsive layouts with ease using modern CSS techniques.",
    image: "/css-grid-layout-web-design.png",
    author: {
      name: "David Park",
      avatar: "/frontend-developer-man-glasses.png",
    },
    publishedAt: "2024-01-05",
    readTime: "10 min read",
    tags: ["CSS", "Web Development", "Frontend"],
    category: "Technology",
  },
  {
    id: 6,
    title: "Sustainable Living in 2024",
    description:
      "Practical tips and strategies for living more sustainably, reducing your carbon footprint, and making eco-friendly choices.",
    image: "/sustainable-living-eco-friendly-green.png",
    author: {
      name: "Lisa Green",
      avatar: "/environmental-activist-woman.png",
    },
    publishedAt: "2024-01-03",
    readTime: "7 min read",
    tags: ["Sustainability", "Environment", "Lifestyle"],
    category: "Lifestyle",
  },
]

const categories = ["All", "Technology", "Design", "Lifestyle"]
const allTags = Array.from(new Set(mockBlogs.flatMap((blog) => blog.tags)))

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const filteredBlogs = useMemo(() => {
    return mockBlogs.filter((blog) => {
      const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory
      const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => blog.tags.includes(tag))
      const matchesSearch =
        searchQuery === "" ||
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      return matchesCategory && matchesTags && matchesSearch
    })
  }, [selectedCategory, selectedTags, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <FilterBar
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                tags={allTags}
                selectedTags={selectedTags}
                onTagsChange={setSelectedTags}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </motion.div>

            <div className="mt-8">
              <motion.div
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-foreground">
                  {selectedCategory === "All" ? "Latest Articles" : `${selectedCategory} Articles`}
                </h2>
                <motion.span
                  className="text-muted-foreground"
                  key={filteredBlogs.length}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {filteredBlogs.length} article{filteredBlogs.length !== 1 ? "s" : ""}
                </motion.span>
              </motion.div>

              {filteredBlogs.length === 0 ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
                  <p className="text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredBlogs.map((blog, index) => (
                    <BlogCard key={blog.id} blog={blog} index={index} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar with Suggestions */}
          <div className="lg:col-span-1">
            <motion.div
              className="sticky top-24"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <SidebarSuggestions />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
