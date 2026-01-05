import apiService from './apiService';

export interface Auction {
  id: number;
  auction_name: string;
  tournament_id: number;
  tournament_name?: string;
  auction_type: 'open' | 'closed';
  start_time: string;
  end_time?: string;
  base_purse_per_team: number;
  min_bid_increment: number;
  max_players_per_team: number;
  max_overseas_players: number;
  status: 'upcoming' | 'live' | 'paused' | 'completed';
  teams_count?: number;
  players_count?: number;
  created_at: string;
}

export interface AuctionFilters {
  status?: string;
  tournament_id?: number;
}

export interface CreateAuctionDTO {
  auction_name: string;
  tournament_id: number;
  auction_type: 'open' | 'closed';
  start_time: string;
  base_purse_per_team: number;
  min_bid_increment?: number;
  max_players_per_team?: number;
  max_overseas_players?: number;
  team_ids: number[];
  players: Array<{
    player_id: number;
    base_price: number;
  }>;
  created_by: number;
}

// Fetch all auctions with optional filters
export const fetchAuctions = async (filters?: AuctionFilters): Promise<Auction[]> => {
  try {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.tournament_id) params.append('tournament_id', filters.tournament_id.toString());

    const response = await apiService.get(`/auctions?${params.toString()}`);
    return response.data || [];
  } catch (error) {
    console.error('Error fetching auctions:', error);
    throw error;
  }
};

// Fetch auction by ID
export const fetchAuctionById = async (auctionId: number) => {
  try {
    const response = await apiService.get(`/auctions/${auctionId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching auction:', error);
    throw error;
  }
};

// Create auction
export const createAuction = async (data: CreateAuctionDTO) => {
  try {
    const response = await apiService.post('/auctions', data);
    return response.data;
  } catch (error) {
    console.error('Error creating auction:', error);
    throw error;
  }
};

// Start auction
export const startAuction = async (auctionId: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/start`);
    return response.data;
  } catch (error) {
    console.error('Error starting auction:', error);
    throw error;
  }
};

// Pause auction
export const pauseAuction = async (auctionId: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/pause`);
    return response.data;
  } catch (error) {
    console.error('Error pausing auction:', error);
    throw error;
  }
};

// Resume auction
export const resumeAuction = async (auctionId: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/resume`);
    return response.data;
  } catch (error) {
    console.error('Error resuming auction:', error);
    throw error;
  }
};

// End auction
export const endAuction = async (auctionId: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/end`);
    return response.data;
  } catch (error) {
    console.error('Error ending auction:', error);
    throw error;
  }
};

// Nominate player
export const nominatePlayer = async (auctionId: number, auctionPlayerId?: number) => {
  try {
    const payload = auctionPlayerId 
      ? { auction_player_id: auctionPlayerId }
      : { auto: true };
    
    const response = await apiService.post(`/auctions/${auctionId}/nominate`, payload);
    return response.data;
  } catch (error) {
    console.error('Error nominating player:', error);
    throw error;
  }
};

// Mark player sold
export const markPlayerSold = async (auctionId: number, auctionPlayerId: number, teamId: number, soldPrice: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/mark-sold`, {
      auction_player_id: auctionPlayerId,
      team_id: teamId,
      sold_price: soldPrice
    });
    return response.data;
  } catch (error) {
    console.error('Error marking player sold:', error);
    throw error;
  }
};

// Mark player unsold
export const markPlayerUnsold = async (auctionId: number, auctionPlayerId: number) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/mark-unsold`, {
      auction_player_id: auctionPlayerId
    });
    return response.data;
  } catch (error) {
    console.error('Error marking player unsold:', error);
    throw error;
  }
};

// Fetch auction results
export const fetchResults = async (auctionId: number) => {
  try {
    const response = await apiService.get(`/auctions/${auctionId}/results`);
    return response.data;
  } catch (error) {
    console.error('Error fetching auction results:', error);
    throw error;
  }
};

export default {
  fetchAuctions,
  fetchAuctionById,
  createAuction,
  startAuction,
  pauseAuction,
  resumeAuction,
  endAuction,
  nominatePlayer,
  markPlayerSold,
  markPlayerUnsold,
  fetchResults
};
