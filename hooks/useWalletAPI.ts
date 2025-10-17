// useWalletAPI.ts
import { useQuery } from '@tanstack/react-query';
import { getWalletStats, getWalletClaims, getStakes  } from '../service/apiService';

// Hook for wallet statistics
export const useWalletStats = () => {
  return useQuery({
    queryKey: ['walletStats'],
    queryFn: getWalletStats,
    refetchOnWindowFocus: true,  
    refetchInterval: 5000,       
    staleTime: 0,
  });
};

// Hook for wallet claims with pagination and search
export const useWalletClaims = (
  page: number = 1,
  perPage: number = 10,
  search?: string,
  status?: string
) => {
  return useQuery({
    queryKey: ['walletClaims', page, perPage, search, status],
    queryFn: () => getWalletClaims(page, perPage, search, status),
    refetchOnWindowFocus: false,
    staleTime: 30000,
    enabled: true,
  });
};

// Hook for stakes with pagination
export const useStakes = (page: number = 1, perPage: number = 10) => {
  return useQuery({
    queryKey: ['stakes', page, perPage],
    queryFn: () => getStakes(page, perPage),
    refetchOnWindowFocus: false,
    staleTime: 30000,
    enabled: true,
  });
};