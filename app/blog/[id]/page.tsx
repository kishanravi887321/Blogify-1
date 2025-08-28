import { notFound } from "next/navigation"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, Heart, Share2, Bookmark } from "lucide-react"
import { CommentsSection } from "@/components/comments-section"
import { AuthorCard } from "@/components/author-card"
import { SuggestionsSection } from "@/components/suggestions-section"

// Mock blog data - in a real app, this would come from a database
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
      bio: "Full-stack developer with 8+ years of experience building scalable web applications. Passionate about React, Next.js, and developer experience.",
      followers: 12500,
      posts: 47,
    },
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Web Development"],
    category: "Technology",
    content: `
# Getting Started with Next.js 14

Next.js 14 brings exciting new features and improvements that make building modern web applications even more enjoyable. In this comprehensive guide, we'll explore the key features and learn how to leverage them in your projects.

## What's New in Next.js 14

The latest version of Next.js introduces several groundbreaking features:

### Server Actions (Stable)
Server Actions are now stable and provide a seamless way to handle server-side logic directly from your components. This eliminates the need for separate API routes for simple operations.

\`\`\`javascript
async function createPost(formData) {
  'use server'
  
  const title = formData.get('title')
  const content = formData.get('content')
  
  // Save to database
  await db.posts.create({ title, content })
}
\`\`\`

### Improved Performance
Next.js 14 comes with significant performance improvements, including:

- **Faster builds**: Up to 53% faster local server startup
- **Improved memory usage**: 22% less memory usage during builds
- **Better caching**: Enhanced caching strategies for better performance

### Turbopack (Beta)
Turbopack, the Rust-based bundler, is now available in beta for Next.js development. It provides:

- Lightning-fast hot reloads
- Improved build times
- Better error handling and debugging

## Getting Started

To create a new Next.js 14 project, run:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## App Router Enhancements

The App Router continues to evolve with new features:

### Parallel Routes
Create complex layouts with multiple parallel routes that can be rendered simultaneously.

### Intercepting Routes
Intercept routes to show modals or overlays without changing the URL structure.

## Best Practices

Here are some best practices when working with Next.js 14:

1. **Use Server Components by default**: They provide better performance and SEO
2. **Leverage Server Actions**: For form handling and server-side operations
3. **Optimize images**: Use the built-in Image component for automatic optimization
4. **Implement proper caching**: Use the new caching strategies for better performance

## Conclusion

Next.js 14 represents a significant step forward in web development, offering improved performance, better developer experience, and powerful new features. Whether you're building a simple blog or a complex application, Next.js 14 provides the tools you need to succeed.

Start experimenting with these new features today and see how they can improve your development workflow and application performance.
    `,
    likes: 234,
    isLiked: false,
    isBookmarked: false,
  },
  // Add other mock blogs here if needed
]

interface BlogPageProps {
  params: {
    id: string
  }
}

export default function BlogPage({ params }: BlogPageProps) {
  const blog = mockBlogs.find((b) => b.id === Number.parseInt(params.id))

  if (!blog) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <article className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-96 lg:h-[500px] overflow-hidden">
        <Image src={blog.image || "/placeholder.svg"} alt={blog.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <div className="max-w-4xl">
              <Badge variant="secondary" className="mb-4 bg-background/90 text-foreground">
                {blog.category}
              </Badge>
              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 text-balance">{blog.title}</h1>
              <p className="text-lg text-white/90 mb-6 text-pretty max-w-2xl">{blog.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="max-w-4xl">
              {/* Article Meta */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={blog.author.avatar || "/placeholder.svg"} alt={blog.author.name} />
                    <AvatarFallback>
                      {blog.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{blog.author.name}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(blog.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{blog.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Heart className={`h-4 w-4 ${blog.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                    {blog.likes}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bookmark className={`h-4 w-4 ${blog.isBookmarked ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {blog.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-code:text-foreground prose-pre:bg-muted prose-pre:text-foreground">
                <div
                  dangerouslySetInnerHTML={{
                    __html: blog.content
                      .split("\n")
                      .map((line) => {
                        if (line.startsWith("# ")) {
                          return `<h1>${line.slice(2)}</h1>`
                        }
                        if (line.startsWith("## ")) {
                          return `<h2>${line.slice(3)}</h2>`
                        }
                        if (line.startsWith("### ")) {
                          return `<h3>${line.slice(4)}</h3>`
                        }
                        if (line.startsWith("```")) {
                          return line.includes("```bash")
                            ? '<pre class="language-bash"><code>'
                            : line.includes("```javascript")
                              ? '<pre class="language-javascript"><code>'
                              : line === "```"
                                ? "</code></pre>"
                                : line
                        }
                        if (line.startsWith("- ")) {
                          return `<li>${line.slice(2)}</li>`
                        }
                        if (line.trim() === "") {
                          return "<br>"
                        }
                        return `<p>${line}</p>`
                      })
                      .join(""),
                  }}
                />
              </div>

              <Separator className="my-12" />

              {/* Author Card */}
              <AuthorCard author={blog.author} />

              <Separator className="my-12" />

              {/* Comments Section */}
              <CommentsSection />
            </div>
          </div>

          {/* Sidebar with Suggestions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <SuggestionsSection currentBlogId={blog.id} showTrending={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
