"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Heart, MessageCircle, MoreHorizontal } from "lucide-react"

// Mock comments data
const mockComments = [
  {
    id: 1,
    author: {
      name: "Alex Johnson",
      avatar: "/placeholder.svg",
    },
    content:
      "Great article! I've been waiting for Next.js 14 and the Server Actions feature looks really promising. Can't wait to try it out in my next project.",
    publishedAt: "2024-01-16T10:30:00Z",
    likes: 12,
    isLiked: false,
    replies: [
      {
        id: 2,
        author: {
          name: "Sarah Chen",
          avatar: "/professional-woman-developer.png",
        },
        content: "Thanks Alex! Server Actions have been a game-changer for me. Let me know how it goes!",
        publishedAt: "2024-01-16T11:15:00Z",
        likes: 5,
        isLiked: false,
      },
    ],
  },
  {
    id: 3,
    author: {
      name: "Maria Rodriguez",
      avatar: "/placeholder.svg",
    },
    content:
      "The performance improvements sound amazing. I'm particularly interested in the Turbopack beta. Has anyone tried it in production yet?",
    publishedAt: "2024-01-16T14:20:00Z",
    likes: 8,
    isLiked: true,
    replies: [],
  },
  {
    id: 4,
    author: {
      name: "David Kim",
      avatar: "/placeholder.svg",
    },
    content:
      "Excellent breakdown of the new features. The code examples are really helpful. Looking forward to more content like this!",
    publishedAt: "2024-01-16T16:45:00Z",
    likes: 15,
    isLiked: false,
    replies: [],
  },
]

export function CommentsSection() {
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState(mockComments)

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: {
          name: "You",
          avatar: "/placeholder.svg",
        },
        content: newComment,
        publishedAt: new Date().toISOString(),
        likes: 0,
        isLiked: false,
        replies: [],
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Comments ({comments.length})</h2>

      {/* Add Comment */}
      <Card className="bg-muted/50 border-border">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder.svg" alt="You" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[100px] bg-background border-border"
              />
              <div className="flex justify-end">
                <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
                  Post Comment
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-4">
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={comment.author.avatar || "/placeholder.svg"} alt={comment.author.name} />
                    <AvatarFallback>
                      {comment.author.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{comment.author.name}</span>
                        <span className="text-sm text-muted-foreground">{formatTimeAgo(comment.publishedAt)}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-foreground mb-3 text-pretty">{comment.content}</p>
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="gap-2 h-8 px-2">
                        <Heart className={`h-4 w-4 ${comment.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                        {comment.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 h-8 px-2">
                        <MessageCircle className="h-4 w-4" />
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="ml-12 space-y-4">
                {comment.replies.map((reply) => (
                  <Card key={reply.id} className="border-border bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={reply.author.avatar || "/placeholder.svg"} alt={reply.author.name} />
                          <AvatarFallback className="text-xs">
                            {reply.author.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-foreground text-sm">{reply.author.name}</span>
                            <span className="text-xs text-muted-foreground">{formatTimeAgo(reply.publishedAt)}</span>
                          </div>
                          <p className="text-foreground text-sm mb-2 text-pretty">{reply.content}</p>
                          <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="gap-2 h-7 px-2 text-xs">
                              <Heart className={`h-3 w-3 ${reply.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                              {reply.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="gap-2 h-7 px-2 text-xs">
                              <MessageCircle className="h-3 w-3" />
                              Reply
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
