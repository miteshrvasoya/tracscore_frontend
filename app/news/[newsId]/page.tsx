"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"
import { PageContainer } from "@/components/page-container"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle, Calendar, User, ArrowLeft, Share2, Bookmark, ThumbsUp } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { getMockNewsData } from "@/mock/news-data"

export default function NewsDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [newsData, setNewsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        setLoading(true)
        // In a real app, this would be an API call
        // const response = await fetch(`/api/news/${params.newsId}`)
        // const data = await response.json()

        // For demo purposes, we'll use mock data
        setTimeout(() => {
          const data = getMockNewsData(params.newsId as string)
          if (!data) {
            setError("News article not found")
          } else {
            setNewsData(data)
          }
          setLoading(false)
        }, 1000)
      } catch (err) {
        setError("Failed to load news data. Please try again later.")
        setLoading(false)
      }
    }

    fetchNewsData()
  }, [params.newsId])

  if (loading) {
    return <NewsDetailSkeleton />
  }

  if (error || !newsData) {
    return (
      <PageContainer>
        <Alert variant="destructive" className="my-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error || "News article not found"}</AlertDescription>
        </Alert>
        <Button onClick={() => router.back()}>Go Back</Button>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to News
        </Button>

        <div className="flex flex-wrap gap-2 mb-4">
          {newsData.categories.map((category: string, idx: number) => (
            <Badge key={idx} className={getCategoryColor(category)}>
              {category}
            </Badge>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{newsData.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>{newsData.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <User size={16} />
            <span>By {newsData.author}</span>
          </div>
        </div>
      </div>

      <Card className="overflow-hidden mb-8">
        <div className="relative h-64 md:h-96 w-full">
          <Image
            src={newsData.image || "/placeholder.svg?height=800&width=1200"}
            alt={newsData.title}
            fill
            className="object-cover"
          />
        </div>
        <CardContent className="p-6">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {newsData.content.map((paragraph: string, idx: number) => (
              <p key={idx} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {newsData.quotes && (
            <div className="my-8 border-l-4 border-cricket-green-600 pl-4 py-2 italic">
              <p className="text-xl mb-2">{newsData.quotes.text}</p>
              <p className="text-sm text-muted-foreground">— {newsData.quotes.by}</p>
            </div>
          )}

          {newsData.keyPoints && (
            <div className="my-8">
              <h3 className="text-xl font-bold mb-4">Key Points</h3>
              <ul className="space-y-2">
                {newsData.keyPoints.map((point: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="bg-cricket-green-600 rounded-full h-5 w-5 flex items-center justify-center text-white text-xs mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-between items-center mt-8">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ThumbsUp className="mr-2 h-4 w-4" />
                Like
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="mr-2 h-4 w-4" />
                Save
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Related News</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {newsData.relatedNews.map((item: any, idx: number) => (
            <Card key={idx} className="overflow-hidden">
              <div className="relative h-40">
                <Image
                  src={item.image || "/placeholder.svg?height=300&width=500"}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-4">
                <Badge className={getCategoryColor(item.category)}>{item.category}</Badge>
                <h3 className="font-bold mt-2 mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  )
}

function NewsDetailSkeleton() {
  return (
    <PageContainer>
      <div className="mb-6">
        <Skeleton className="h-10 w-24 mb-4" />
        <Skeleton className="h-6 w-32 mb-4" />
        <Skeleton className="h-12 w-full mb-4" />
        <div className="flex gap-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
        </div>
      </div>

      <Card className="overflow-hidden mb-8">
        <Skeleton className="h-64 md:h-96 w-full" />
        <CardContent className="p-6">
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-6 w-3/4 mb-8" />

          <Skeleton className="h-32 w-full mb-8" />

          <Skeleton className="h-8 w-full mb-4" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </div>
        </CardContent>
      </Card>

      <Skeleton className="h-8 w-48 mb-4" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="overflow-hidden">
            <Skeleton className="h-40 w-full" />
            <CardContent className="p-4">
              <Skeleton className="h-5 w-20 mb-2" />
              <Skeleton className="h-6 w-full mb-2" />
              <Skeleton className="h-4 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    </PageContainer>
  )
}

function getCategoryColor(category: string): string {
  switch (category.toLowerCase()) {
    case "tournament":
      return "bg-cricket-green-600"
    case "player":
      return "bg-cricket-orange-600"
    case "interview":
      return "bg-blue-600"
    case "match":
      return "bg-purple-600"
    case "team":
      return "bg-red-600"
    default:
      return ""
  }
}
