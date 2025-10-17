// apiService.ts
const API_BASE_URL = 'https://apinowamigration.tarality.io/api/v1';

export interface WalletStatsResponse {
  totalClaims: number;
  totalWallets: number;
  totalNowaAmount: number;
  pendingClaims: number;
}

export interface ClaimData {
  user_address: string;
  token_type: string;
  amount: number;
  conversion_rate: number;
  nova_amount: number;
  status: string;
  created_at: string;
}

export interface ClaimResponse {
  success: boolean;
  currentPage: number;
  perPage: number;
  totalClaims: number;
  totalWallets: number;
  totalNowaAmount: number;
  pendingClaims: number;
  totalPages: number;
  data: ClaimData[];
}

export interface StakeData {
  user_address: string;
  nowa_amount: number;
  status: string;
  transaction_hash: string;
  created_at: string;
}

export interface StakesResponse {
  success: boolean;
  currentPage: number;
  perPage: number;
  totalWallets: number;
  totalNowaAmount: number;
  totalPages: number;
  data: StakeData[];
}


// Generic fetch wrapper
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Get wallet statistics (from /wallet/claims endpoint)
export const getWalletStats = async (): Promise<WalletStatsResponse> => {
  return fetchAPI<WalletStatsResponse>('/wallet/claims');
};

// Get wallet claims with pagination and search
export const getWalletClaims = async (
  page: number = 1,
  perPage: number = 10,
  search?: string,
  status?: string
): Promise<ClaimResponse> => {
  let url = `/wallet/claims?page=${page}&perPage=${perPage}`;
  if (search && search.trim()) {
    url += `&search=${encodeURIComponent(search.trim())}`;
  }
  if (status && status !== "") {
    url += `&status=${status}`;
  }
  return fetchAPI<ClaimResponse>(url);
};






// POST request example (reusable)
export const postData = async <T>(endpoint: string, data: any): Promise<T> => {
  return fetchAPI<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  
};

// POST to multisend/distribute endpoint
export const postDistribute = async (count: number): Promise<any> => {
  return fetchAPI<any>('/admin/distribute', {
    method: 'POST',
    body: JSON.stringify({ count }),
  });
};

// Get stakes with pagination
export const getStakes = async (
  page: number = 1,
  perPage: number = 10
): Promise<StakesResponse> => {
  const url = `/admin/stakes?page=${page}&perPage=${perPage}`;
  return fetchAPI<StakesResponse>(url);
};