import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Yokai, ThreatLevel } from '@/entities/yokai/model/types';

export const useYokaiSSE = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const eventSource = new EventSource('/api/yokai/stream');

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'threat-level-update') {
          const { id, threatLevel } = data;
          
          queryClient.setQueryData<Yokai[]>(['yokai-list'], (old) => {
            if (!old) return old;
            return old.map((yokai) =>
              yokai.id === id
                ? { ...yokai, threatLevel: threatLevel as ThreatLevel }
                : yokai
            );
          });
        }
      } catch (error) {
        console.error('Error parsing SSE message:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [queryClient]);
};

