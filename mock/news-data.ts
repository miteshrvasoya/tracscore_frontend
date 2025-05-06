interface NewsArticle {
  id: string
  title: string
  date: string
  author: string
  categories: string[]
  image: string
  content: string[]
  quotes?: {
    text: string
    by: string
  }
  keyPoints?: string[]
  relatedNews: {
    title: string
    date: string
    category: string
    image: string
  }[]
}

const mockNewsArticles: Record<string, NewsArticle> = {
  "1": {
    id: "1",
    title: "ICC Announces T20 World Cup 2026 Schedule",
    date: "March 15, 2025",
    author: "John Cricket",
    categories: ["Tournament", "International"],
    image: "/placeholder.svg?height=800&width=1200",
    content: [
      "The International Cricket Council (ICC) has officially released the schedule for the T20 World Cup 2026, set to be hosted jointly by India and Sri Lanka. The tournament will feature 20 teams for the first time in T20 World Cup history, marking a significant expansion of the competition.",
      "According to the schedule, the tournament will run from October 15 to November 21, 2026, with 55 matches to be played across 10 venues. The opening match will take place at the iconic Eden Gardens in Kolkata, while the final is scheduled for the newly renovated Narendra Modi Stadium in Ahmedabad, which boasts a capacity of 132,000 spectators.",
      'ICC Chief Executive Officer stated, "The T20 World Cup 2026 represents our commitment to growing the game globally. With 20 teams participating, we\'re providing more opportunities for emerging cricket nations to compete at the highest level. The joint hosting by India and Sri Lanka will showcase the best of cricket in the subcontinent."',
      "The qualification process for the tournament has also been announced, with 12 teams qualifying automatically based on their ICC T20I rankings, while the remaining 8 spots will be determined through regional qualifying tournaments to be held throughout 2025.",
      "The tournament format will consist of four groups of five teams each, with the top two teams from each group advancing to the Super 8 stage. The Super 8 will be divided into two groups of four, with the top two teams from each group progressing to the semifinals.",
      "Ticket sales for the event are expected to begin in early 2026, with the ICC promising an affordable pricing strategy to ensure maximum attendance across all venues. The tournament is projected to be the most-watched cricket event in history, with an estimated global audience of over 2 billion viewers.",
    ],
    quotes: {
      text: "This T20 World Cup will set new standards for cricket tournaments globally, both in terms of competitive cricket and fan experience.",
      by: "ICC Chairman",
    },
    keyPoints: [
      "Tournament to be held from October 15 to November 21, 2026",
      "20 teams will participate - the largest T20 World Cup to date",
      "India and Sri Lanka to co-host across 10 venues",
      "New format with four groups of five teams each",
      "Final to be played at the 132,000-capacity Narendra Modi Stadium",
    ],
    relatedNews: [
      {
        title: "India Begins Preparations for T20 World Cup 2026",
        date: "March 14, 2025",
        category: "Team",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "Sri Lanka Announces Stadium Renovations for World Cup",
        date: "March 13, 2025",
        category: "Tournament",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "Associate Nations Welcome Expanded World Cup Format",
        date: "March 12, 2025",
        category: "International",
        image: "/placeholder.svg?height=300&width=500",
      },
    ],
  },
  "2": {
    id: "2",
    title: "Virat Kohli Breaks Another Record",
    date: "March 12, 2025",
    author: "Sarah Sportswriter",
    categories: ["Player", "International"],
    image: "/placeholder.svg?height=800&width=1200",
    content: [
      "Indian cricket superstar Virat Kohli has surpassed Sachin Tendulkar's record for the fastest to reach 50 ODI centuries, achieving the milestone in just 267 innings compared to Tendulkar's 355. This remarkable achievement came during India's match against Australia at the Melbourne Cricket Ground.",
      "Kohli reached his 50th ODI century with a magnificent 138 off 129 balls, helping India post a commanding total of 327/5. The innings was a masterclass in batting, featuring his trademark cover drives, powerful pulls, and exceptional running between the wickets.",
      '"It\'s an honor to break a record held by my idol Sachin Tendulkar," Kohli said after the match. "When I started playing cricket, I never imagined I would come close to any of his records. This is a special moment for me and my family."',
      "The 36-year-old Kohli has been in exceptional form over the past year, averaging 62.45 in ODIs with 7 centuries and 9 half-centuries. His consistency across formats has reaffirmed his status as one of cricket's all-time greats.",
      "Former Australian captain Ricky Ponting, who was commentating during the match, praised Kohli's achievement: \"What makes Virat special is not just his technique but his mental strength and fitness. To maintain this level of consistency for so long is extraordinary. He's redefined batting in the modern era.\"",
      "With this century, Kohli has also extended his lead as the active player with the most international centuries across all formats, now standing at 83 centuries (50 in ODIs, 29 in Tests, and 4 in T20Is).",
    ],
    quotes: {
      text: "Records are meant to be broken. I'm delighted that a player of Virat's caliber has broken my record. He deserves every accolade coming his way.",
      by: "Sachin Tendulkar",
    },
    keyPoints: [
      "Kohli scored his 50th ODI century in 267 innings, compared to Tendulkar's 355",
      "The record-breaking century was a 138 off 129 balls against Australia",
      "Kohli now has 83 international centuries across all formats",
      "He has averaged 62.45 in ODIs over the past year",
      "Tendulkar congratulated Kohli on breaking his long-standing record",
    ],
    relatedNews: [
      {
        title: "Kohli's Training Regimen: The Secret Behind His Success",
        date: "March 11, 2025",
        category: "Player",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "India Clinches Series Against Australia 3-1",
        date: "March 12, 2025",
        category: "Match",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "Top 10 ODI Batsmen of All Time: Where Does Kohli Rank?",
        date: "March 10, 2025",
        category: "Analysis",
        image: "/placeholder.svg?height=300&width=500",
      },
    ],
  },
  "3": {
    id: "3",
    title: "England Coach Reveals New Strategy",
    date: "March 10, 2025",
    author: "Mike Journalist",
    categories: ["Interview", "Team"],
    image: "/placeholder.svg?height=800&width=1200",
    content: [
      "In an exclusive interview, England's head coach has unveiled a revolutionary new strategy that the team will implement in the upcoming series against South Africa. The approach, which has been in development for over a year, focuses on aggressive batting throughout the innings while employing tactical bowling rotations.",
      "\"We've been analyzing data from the last three years of international cricket,\" the coach explained. \"What we've found is that teams who maintain an aggressive intent throughout their innings, rather than just in the powerplay and death overs, have a significantly higher success rate. We're training our batsmen to eliminate the traditional 'consolidation phase' in the middle overs.\"",
      "The strategy also involves a complete overhaul of England's bowling approach. Rather than having designated roles for bowlers, the team will now employ a more fluid system where bowlers are used based on match-ups against specific batsmen and game situations.",
      '"We\'re moving away from the traditional roles of new ball specialists, middle-overs enforcers, and death bowlers," the coach continued. "Instead, we\'re training all our bowlers to be effective in any phase of the game. This gives us much more tactical flexibility."',
      "The England team has been practicing this new approach during an intensive six-week training camp in Spain, away from media attention. Players have reportedly embraced the changes enthusiastically, with senior players taking leadership roles in implementing the new philosophy.",
      'Former England captain Nasser Hussain has praised the innovative approach: "This could be a game-changer if executed properly. Cricket has become somewhat predictable in terms of how teams structure their innings and bowling changes. England is trying to disrupt that predictability, which could give them a significant advantage."',
    ],
    quotes: {
      text: "Cricket is evolving rapidly, and teams that don't innovate will be left behind. Our new approach is about breaking conventional wisdom and creating a more adaptable team.",
      by: "England Head Coach",
    },
    keyPoints: [
      "England to implement aggressive batting throughout innings, eliminating the 'consolidation phase'",
      "Bowling strategy overhauled to focus on match-ups rather than traditional roles",
      "Team completed six-week training camp in Spain to practice new approach",
      "Senior players taking leadership roles in implementing the strategy",
      "First test of new approach will be in upcoming series against South Africa",
    ],
    relatedNews: [
      {
        title: "South Africa Announces Squad for England Series",
        date: "March 9, 2025",
        category: "Team",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "England's Rising Stars to Watch in 2025",
        date: "March 8, 2025",
        category: "Player",
        image: "/placeholder.svg?height=300&width=500",
      },
      {
        title: "The Evolution of Cricket Strategy: A Historical Perspective",
        date: "March 7, 2025",
        category: "Analysis",
        image: "/placeholder.svg?height=300&width=500",
      },
    ],
  },
}

export function getMockNewsData(newsId: string): NewsArticle | null {
  return mockNewsArticles[newsId] || null
}

export function getAllMockNewsData(): NewsArticle[] {
  return Object.values(mockNewsArticles)
}
