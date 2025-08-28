"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SuggestionsSection } from "@/components/suggestions-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Star } from "lucide-react"

const featuredAuthors = [
  {
    name: "Sarah Chen",
    avatar: "/professional-woman-developer.png",
    followers: "12.5k",
    specialty: "Full-stack Development",
  },
  {
    name: "Alex Rodriguez",
    avatar: "/creative-designer-man.png",
    followers: "8.2k",
    specialty: "UI/UX Design",
  },
  {
    name: "Michael Kim",
    avatar: "/backend-developer-asian-man.png",
    followers: "15.1k",
    specialty: "Backend Architecture",
  },
]

export function SidebarSuggestions() {
  return (
    <div className="space-y-6">
      {/* Suggestions Section */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <SuggestionsSection showTrending={true} />
        </CardContent>
      </Card>

      {/* Featured Authors */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Star className="h-5 w-5 text-primary" />
            Featured Authors
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          {featuredAuthors.map((author) => (
            <div key={author.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-semibold">
                    {author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{author.name}</p>
                  <p className="text-xs text-muted-foreground">{author.specialty}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {author.followers}
                </p>
                <Button variant="outline" size="sm" className="text-xs h-6 px-2 mt-1 bg-transparent">
                  Follow
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Community Stats
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total Articles</span>
            <Badge variant="secondary">2,847</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Active Writers</span>
            <Badge variant="secondary">156</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">This Week</span>
            <Badge variant="secondary">+23</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
