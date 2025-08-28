import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, FileText } from "lucide-react"

interface Author {
  name: string
  avatar: string
  bio: string
  followers: number
  posts: number
}

interface AuthorCardProps {
  author: Author
}

export function AuthorCard({ author }: AuthorCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`
    }
    return num.toString()
  }

  return (
    <Card className="bg-muted/50 border-border">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <Avatar className="h-20 w-20 mx-auto md:mx-0">
            <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
            <AvatarFallback className="text-lg">
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-semibold text-foreground mb-2">{author.name}</h3>
            <p className="text-muted-foreground mb-4 text-pretty">{author.bio}</p>

            <div className="flex items-center justify-center md:justify-start gap-6 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{formatNumber(author.followers)} followers</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>{author.posts} posts</span>
              </div>
            </div>

            <div className="flex gap-3 justify-center md:justify-start">
              <Button size="sm">Follow</Button>
              <Button variant="outline" size="sm">
                View Profile
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
