// Mock Auctions Data
export const mockAuctions = [
  {
    id: 1,
    auction_name: "IPL 2025 Mega Auction",
    tournament_id: 1,
    tournament_name: "Indian Premier League 2025",
    auction_type: "open" as const,
    start_time: "2025-12-25T10:00:00Z",
    base_purse_per_team: 100000000, // 100 Cr
    min_bid_increment: 500000, // 50 L
    max_players_per_team: 25,
    max_overseas_players: 8,
    status: "live" as const,
    teams_count: 10,
    players_count: 350,
    created_at: "2025-12-20T10:00:00Z"
  },
  {
    id: 2,
    auction_name: "BBL 2025 Player Auction",
    tournament_id: 2,
    tournament_name: "Big Bash League 2025",
    auction_type: "open" as const,
    start_time: "2025-12-28T14:00:00Z",
    base_purse_per_team: 50000000,
    min_bid_increment: 250000,
    max_players_per_team: 20,
    max_overseas_players: 6,
    status: "upcoming" as const,
    teams_count: 8,
    players_count: 200,
    created_at: "2025-12-22T10:00:00Z"
  },
  {
    id: 3,
    auction_name: "PSL 2024 Auction",
    tournament_id: 3,
    tournament_name: "Pakistan Super League 2024",
    auction_type: "closed" as const,
    start_time: "2025-11-15T12:00:00Z",
    end_time: "2025-11-15T18:00:00Z",
    base_purse_per_team: 75000000,
    min_bid_increment: 300000,
    max_players_per_team: 22,
    max_overseas_players: 7,
    status: "completed" as const,
    teams_count: 6,
    players_count: 180,
    created_at: "2025-11-10T10:00:00Z"
  }
];

// Mock Auction Teams
export const mockAuctionTeams = [
  {
    id: 1,
    auction_id: 1,
    team_id: 1,
    team_name: "Mumbai Indians",
    team_code: "MI",
    team_logo: "/logos/mi.png",
    remaining_purse: 45000000,
    players_bought: 12,
    slots_remaining: 13,
    overseas_slots_remaining: 4
  },
  {
    id: 2,
    auction_id: 1,
    team_id: 2,
    team_name: "Chennai Super Kings",
    team_code: "CSK",
    team_logo: "/logos/csk.png",
    remaining_purse: 38000000,
    players_bought: 14,
    slots_remaining: 11,
    overseas_slots_remaining: 3
  },
  {
    id: 3,
    auction_id: 1,
    team_id: 3,
    team_name: "Royal Challengers Bangalore",
    team_code: "RCB",
    team_logo: "/logos/rcb.png",
    remaining_purse: 52000000,
    players_bought: 10,
    slots_remaining: 15,
    overseas_slots_remaining: 5
  },
  {
    id: 4,
    auction_id: 1,
    team_id: 4,
    team_name: "Kolkata Knight Riders",
    team_code: "KKR",
    team_logo: "/logos/kkr.png",
    remaining_purse: 41000000,
    players_bought: 13,
    slots_remaining: 12,
    overseas_slots_remaining: 4
  }
];

// Mock Auction Players
export const mockAuctionPlayers = [
  {
    id: 1,
    auction_id: 1,
    player_id: 101,
    first_name: "Virat",
    last_name: "Kohli",
    batting_hand: "Right",
    bowling_hand: "Right-arm Medium",
    batting_order: "Top Order",
    profile_picture: "/players/kohli.jpg",
    base_price: 2000000,
    current_bid: 17000000,
    sold_to_team_id: 3,
    sold_to_team_name: "RCB",
    sold_price: 17000000,
    status: "sold" as const,
    nomination_order: 1,
    nominated_at: "2025-12-25T10:05:00Z",
    sold_at: "2025-12-25T10:10:00Z"
  },
  {
    id: 2,
    auction_id: 1,
    player_id: 102,
    first_name: "Jasprit",
    last_name: "Bumrah",
    batting_hand: "Right",
    bowling_hand: "Right-arm Fast",
    batting_order: "Tail",
    profile_picture: "/players/bumrah.jpg",
    base_price: 2000000,
    current_bid: 15000000,
    sold_to_team_id: 1,
    sold_to_team_name: "MI",
    sold_price: 15000000,
    status: "sold" as const,
    nomination_order: 2,
    nominated_at: "2025-12-25T10:15:00Z",
    sold_at: "2025-12-25T10:20:00Z"
  },
  {
    id: 3,
    auction_id: 1,
    player_id: 103,
    first_name: "Rashid",
    last_name: "Khan",
    batting_hand: "Right",
    bowling_hand: "Right-arm Leg Spin",
    batting_order: "Lower Middle",
    profile_picture: "/players/rashid.jpg",
    base_price: 2000000,
    current_bid: 9500000,
    status: "bidding" as const,
    nomination_order: 3,
    nominated_at: "2025-12-25T10:25:00Z"
  },
  {
    id: 4,
    auction_id: 1,
    player_id: 104,
    first_name: "Kane",
    last_name: "Williamson",
    batting_hand: "Right",
    bowling_hand: "Right-arm Off Break",
    batting_order: "Top Order",
    profile_picture: "/players/williamson.jpg",
    base_price: 1500000,
    status: "unsold" as const,
    nomination_order: 4
  }
];

// Mock Bids
export const mockBids = [
  {
    id: 1,
    auction_id: 1,
    auction_player_id: 3,
    team_id: 1,
    team_name: "MI",
    team_logo: "/logos/mi.png",
    bid_amount: 9500000,
    bidder_id: 201,
    bidder_first_name: "Rohit",
    bidder_last_name: "Sharma",
    bid_timestamp: "2025-12-25T10:27:30Z",
    is_winning_bid: true
  },
  {
    id: 2,
    auction_id: 1,
    auction_player_id: 3,
    team_id: 2,
    team_name: "CSK",
    team_logo: "/logos/csk.png",
    bid_amount: 9000000,
    bidder_id: 202,
    bidder_first_name: "MS",
    bidder_last_name: "Dhoni",
    bid_timestamp: "2025-12-25T10:27:00Z",
    is_winning_bid: false
  },
  {
    id: 3,
    auction_id: 1,
    auction_player_id: 3,
    team_id: 4,
    team_name: "KKR",
    team_logo: "/logos/kkr.png",
    bid_amount: 8500000,
    bidder_id: 203,
    bid_timestamp: "2025-12-25T10:26:30Z",
    is_winning_bid: false
  }
];

// Mock Auction Events
export const mockAuctionEvents = [
  {
    id: 1,
    auction_id: 1,
    event_type: "AUCTION_STARTED",
    event_data: { timestamp: "2025-12-25T10:00:00Z" },
    created_at: "2025-12-25T10:00:00Z"
  },
  {
    id: 2,
    auction_id: 1,
    event_type: "PLAYER_NOMINATED",
    event_data: {
      player_name: "Virat Kohli",
      base_price: 2000000,
      timestamp: "2025-12-25T10:05:00Z"
    },
    created_at: "2025-12-25T10:05:00Z"
  },
  {
    id: 3,
    auction_id: 1,
    event_type: "BID_PLACED",
    event_data: {
      team_name: "RCB",
      player_name: "Virat Kohli",
      bid_amount: 17000000,
      timestamp: "2025-12-25T10:08:00Z"
    },
    created_at: "2025-12-25T10:08:00Z"
  },
  {
    id: 4,
    auction_id: 1,
    event_type: "PLAYER_SOLD",
    event_data: {
      player_name: "Virat Kohli",
      team_name: "RCB",
      sold_price: 17000000,
      timestamp: "2025-12-25T10:10:00Z"
    },
    created_at: "2025-12-25T10:10:00Z"
  }
];

// Current auction state (for live auction room)
export const mockCurrentAuction = {
  auction: mockAuctions[0],
  teams: mockAuctionTeams,
  players: mockAuctionPlayers,
  current_player: mockAuctionPlayers[2], // Rashid Khan (bidding)
  bids: mockBids,
  events: mockAuctionEvents
};

// Auction results (for completed auction)
export const mockAuctionResults = {
  teams: [
    {
      team_id: 3,
      team_name: "Royal Challengers Bangalore",
      team_logo: "/logos/rcb.png",
      purse_spent: 48000000,
      purse_remaining: 52000000,
      players_bought: 10,
      players: [mockAuctionPlayers[0]] // Virat Kohli
    },
    {
      team_id: 1,
      team_name: "Mumbai Indians",
      team_logo: "/logos/mi.png",
      purse_spent: 55000000,
      purse_remaining: 45000000,
      players_bought: 12,
      players: [mockAuctionPlayers[1]] // Jasprit Bumrah
    }
  ],
  unsold_players: [mockAuctionPlayers[3]] // Kane Williamson
};

// Player Auction History & Details
export const playerAuctionHistory = [
  {
    player_id: 101,
    auction_player_id: 1,
    name: "Virat Kohli",
    auction_history: [
      { year: 2022, team: "RCB", price: 15000000, status: "retained" },
      { year: 2021, team: "RCB", price: 17000000, status: "sold" },
      { year: 2020, team: "RCB", price: 17000000, status: "retained" }
    ],
    career_stats: {
      matches: 223,
      runs: 7263,
      average: 37.25,
      strike_rate: 130.41,
      fifties: 50,
      hundreds: 7,
      highest_score: 113
    },
    role: "Batsman",
    specialty: "Top Order Batsman"
  },
  {
    player_id: 102,
    auction_player_id: 2,
    name: "Jasprit Bumrah",
    auction_history: [
      { year: 2022, team: "MI", price: 12000000, status: "retained" },
      { year: 2021, team: "MI", price: 15000000, status: "retained" },
      { year: 2020, team: "MI", price: 12000000, status: "sold" }
    ],
    career_stats: {
      matches: 120,
      wickets: 145,
      average: 23.17,
      economy: 7.39,
      best_bowling: "5/10",
      four_wicket_hauls: 3,
      five_wicket_hauls: 2
    },
    role: "Bowler",
    specialty: "Death Bowling Specialist"
  },
  {
    player_id: 103,
    auction_player_id: 3,
    name: "Rashid Khan",
    auction_history: [
      { year: 2022, team: "GT", price: 15000000, status: "sold" },
      { year: 2021, team: "SRH", price: 9000000, status: "retained" },
      { year: 2020, team: "SRH", price: 9000000, status: "retained" }
    ],
    career_stats: {
      matches: 76,
      wickets: 93,
      average: 21.33,
      economy: 6.33,
      runs: 428,
      strike_rate: 127.53
    },
    role: "All-Rounder",
    specialty: "Leg Spin Bowler"
  }
];

// Team Composition Details
export const teamComposition = [
  {
    team_id: 1,
    team_name: "Mumbai Indians",
    composition: {
      batsmen: 5,
      bowlers: 4,
      all_rounders: 3,
      wicket_keepers: 0
    },
    players_detail: [
      { name: "Jasprit Bumrah", role: "Bowler", price: 15000000, type: "domestic" },
      { name: "Hardik Pandya", role: "All-Rounder", price: 16000000, type: "domestic" },
      { name: "Rohit Sharma", role: "Batsman", price: 16500000, type: "domestic" }
    ],
    most_expensive: { name: "Rohit Sharma", price: 16500000 },
    total_spent: 55000000,
    avg_price_per_player: 4583333
  },
  {
    team_id: 2,
    team_name: "Chennai Super Kings",
    composition: {
      batsmen: 6,
      bowlers: 5,
      all_rounders: 2,
      wicket_keepers: 1
    },
    players_detail: [
      { name: "MS Dhoni", role: "Wicket Keeper", price: 12000000, type: "domestic" },
      { name: "Ravindra Jadeja", role: "All-Rounder", price: 16000000, type: "domestic" },
      { name: "Devon Conway", role: "Batsman", price: 10000000, type: "overseas" }
    ],
    most_expensive: { name: "Ravindra Jadeja", price: 16000000 },
    total_spent: 62000000,
    avg_price_per_player: 4428571
  },
  {
    team_id: 3,
    team_name: "Royal Challengers Bangalore",
    composition: {
      batsmen: 4,
      bowlers: 4,
      all_rounders: 2,
      wicket_keepers: 0
    },
    players_detail: [
      { name: "Virat Kohli", role: "Batsman", price: 17000000, type: "domestic" },
      { name: "Glenn Maxwell", role: "All-Rounder", price: 14000000, type: "overseas" },
      { name: "Mohammed Siraj", role: "Bowler", price: 7000000, type: "domestic" }
    ],
    most_expensive: { name: "Virat Kohli", price: 17000000 },
    total_spent: 48000000,
    avg_price_per_player: 4800000
  }
];

// Auction Statistics
export const auctionStats = {
  total_players_nominated: 50,
  players_sold: 38,
  players_unsold: 12,
  highest_bid: 17000000,
  lowest_bid: 500000,
  avg_bid: 6250000,
  total_money_spent: 245000000,
  most_expensive_player: { name: "Virat Kohli", price: 17000000, team: "RCB" },
  most_active_bidder: { team: "CSK", bids_placed: 45 },
  quickest_sale: { player: "Jasprit Bumrah", time_taken: "35 seconds" },
  longest_bidding: { player: "Rashid Khan", time_taken: "4 minutes 20 seconds" }
};

// Interesting Facts
export const interestingFacts = [
  {
    id: 1,
    fact: "Virat Kohli has been with RCB since IPL 2008, making this his 17th season!",
    icon: "🏏",
    category: "loyalty"
  },
  {
    id: 2,
    fact: "Jasprit Bumrah's economy rate of 7.39 is the best among all fast bowlers in IPL history",
    icon: "📊",
    category: "stats"
  },
  {
    id: 3,
    fact: "This is the first time a player has been sold for over ₹17 Cr in an IPL Mega Auction",
    icon: "💰",
    category: "record"
  },
  {
    id: 4,
    fact: "Mumbai Indians have spent 55% of their purse on just 3 players",
    icon: "💸",
    category: "strategy"
  },
  {
    id: 5,
    fact: "Rashid Khan is currently being bid by 4 different teams simultaneously!",
    icon: "🔥",
    category: "live"
  }
];

// Previous Auction Comparison
export const previousAuctionComparison = {
  ipl_2024: {
    total_players: 350,
    avg_price: 5800000,
    highest_bid: 16500000,
    unsold_players: 45
  },
  ipl_2025: {
    total_players: 350,
    avg_price: 6250000,
    highest_bid: 17000000,
    unsold_players: 12
  },
  insights: [
    "Average player price increased by 7.8%",
    "Unsold player count decreased by 73%",
    "More competitive bidding this year"
  ]
};
