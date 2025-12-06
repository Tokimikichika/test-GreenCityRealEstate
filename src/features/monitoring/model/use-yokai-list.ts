import { useQuery } from '@tanstack/react-query';
import { yokaiApi } from '@/shared/api/yokai-api';

export const useYokaiList = () => {
  return useQuery({
    queryKey: ['yokai-list'],
    queryFn: yokaiApi.getYokaiList,
    refetchInterval: false,
  });
};

