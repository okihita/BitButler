import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

interface AccountData {
  data: {
    summary: {
      address: string;
      balance: string;
    };
  };
}

export const useWalletBalance = (address: string | null) => {
  return useQuery({
    queryKey: ['wallet', address],
    queryFn: () => api.get<AccountData>(`/accounts?address=${address}`),
    enabled: !!address,
  });
};
