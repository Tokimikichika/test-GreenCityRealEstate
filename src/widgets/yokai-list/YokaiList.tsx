'use client';

import React from 'react';
import { useYokaiList } from '@/features/monitoring/model/use-yokai-list';
import { useCaptureYokai } from '@/features/capture-yokai/model/use-capture-yokai';
import { useToastContext } from '@/shared/lib/toast-context';
import { YokaiCard } from '@/entities/yokai/ui';
import styles from './YokaiList.module.scss';

export const YokaiList: React.FC = () => {
  const { data: yokaiList, isLoading, error } = useYokaiList();
  const captureMutation = useCaptureYokai();
  const { showToast } = useToastContext();

  const handleCapture = async (id: string) => {
    try {
      await captureMutation.mutateAsync(id);
      const yokai = yokaiList?.find((y) => y.id === id);
      showToast(`Дух "${yokai?.name || id}" успешно пойман!`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Не удалось поймать духа';
      showToast(message, 'error');
    }
  };

  if (isLoading) {
    return <div className={styles.loading}>Загрузка духов...</div>;
  }

  if (error) {
    return <div className={styles.error}>Ошибка загрузки: {error.message}</div>;
  }

  if (!yokaiList || yokaiList.length === 0) {
    return <div className={styles.empty}>Духи не обнаружены</div>;
  }

  return (
    <div className={styles.list}>
      {yokaiList.map((yokai) => (
        <YokaiCard
          key={yokai.id}
          yokai={yokai}
          onCapture={handleCapture}
          isCapturing={captureMutation.isPending && captureMutation.variables === yokai.id}
        />
      ))}
    </div>
  );
};

