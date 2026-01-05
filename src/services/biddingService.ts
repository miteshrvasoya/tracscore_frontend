import apiService from './apiService';

export interface PlaceBidDTO {
  auction_player_id: number;
  team_id: number;
  bid_amount: number;
  bidder_id: number;
}

// Place a bid
export const placeBid = async (auctionId: number, bidData: PlaceBidDTO) => {
  try {
    const response = await apiService.post(`/auctions/${auctionId}/bid`, bidData);
    return response.data;
  } catch (error) {
    console.error('Error placing bid:', error);
    throw error;
  }
};

// Fetch live bids
export const fetchLiveBids = async (auctionId: number, auctionPlayerId?: number) => {
  try {
    const params = auctionPlayerId ? `?auction_player_id=${auctionPlayerId}` : '';
    const response = await apiService.get(`/auctions/${auctionId}/bids/live${params}`);
    return response.data || [];
  } catch (error) {
    console.error('Error fetching bids:', error);
    throw error;
  }
};

export default {
  placeBid,
  fetchLiveBids
};
