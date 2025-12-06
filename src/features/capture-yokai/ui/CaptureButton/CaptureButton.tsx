import React from 'react';
import { useCaptureYokai } from '../../model/use-capture-yokai';
import { Button } from '@/shared/ui';

interface CaptureButtonProps {
  yokaiId: string;
  onError?: (message: string) => void;
}

export const CaptureButton: React.FC<CaptureButtonProps> = ({
  yokaiId,
  onError,
}) => {
  const captureMutation = useCaptureYokai();

  const handleCapture = async () => {
    try {
      await captureMutation.mutateAsync(yokaiId);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to capture yokai';
      onError?.(message);
    }
  };

  return (
    <Button
      variant="danger"
      onClick={handleCapture}
      isLoading={captureMutation.isPending}
      disabled={captureMutation.isPending}
    >
      Capture
    </Button>
  );
};

