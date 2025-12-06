import { Yokai, CaptureYokaiResponse } from './types';

const API_BASE = '/api';

export const yokaiApi = {
  getYokaiList: async (): Promise<Yokai[]> => {
    const response = await fetch(`${API_BASE}/yokai`);
    if (!response.ok) {
      throw new Error('Failed to fetch yokai list');
    }
    return response.json();
  },

  captureYokai: async (id: string): Promise<CaptureYokaiResponse> => {
    const response = await fetch(`${API_BASE}/yokai/${id}/capture`, {
      method: 'POST',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to capture yokai');
    }
    
    return response.json();
  },
};

