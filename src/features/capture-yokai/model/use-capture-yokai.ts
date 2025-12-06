import { useMutation, useQueryClient } from '@tanstack/react-query';
import { yokaiApi } from '@/shared/api/yokai-api';
import { Yokai } from '@/entities/yokai/model/types';

export const useCaptureYokai = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => yokaiApi.captureYokai(id),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ['yokai-list'] });

      const previousYokai = queryClient.getQueryData<Yokai[]>(['yokai-list']);

      queryClient.setQueryData<Yokai[]>(['yokai-list'], (old) => {
        if (!old) return old;
        return old.map((yokai) =>
          yokai.id === id ? { ...yokai, status: 'Captured' as const } : yokai
        );
      });

      return { previousYokai };
    },
    onError: (err, id, context) => {
      if (context?.previousYokai) {
        queryClient.setQueryData(['yokai-list'], context.previousYokai);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['yokai-list'] });
    },
  });
};

