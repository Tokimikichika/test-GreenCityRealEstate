import React from 'react';
import { Yokai } from '@/entities/yokai/model/types';
import { Button } from '@/shared/ui';
import styles from './YokaiCard.module.scss';

interface YokaiCardProps {
  yokai: Yokai;
  onCapture: (id: string) => void;
  isCapturing?: boolean;
}

const threatLevelColors: Record<string, string> = {
  Low: '#28a745',
  Medium: '#ffc107',
  High: '#fd7e14',
  Critical: '#dc3545',
};

export const YokaiCard: React.FC<YokaiCardProps> = ({
  yokai,
  onCapture,
  isCapturing = false,
}) => {
  const threatColor = threatLevelColors[yokai.threatLevel] || '#6c757d';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{yokai.name}</h3>
        <span
          className={styles.threatLevel}
          style={{ backgroundColor: threatColor }}
        >
          {yokai.threatLevel}
        </span>
      </div>
      
      <div className={styles.body}>
        <div className={styles.info}>
          <span className={styles.label}>Локация:</span>
          <span className={styles.value}>{yokai.location}</span>
        </div>
        
        <div className={styles.info}>
          <span className={styles.label}>Статус:</span>
          <span className={styles.value}>{yokai.status === 'Active' ? 'Активен' : 'Пойман'}</span>
        </div>
      </div>
      
      {yokai.status === 'Active' && (
        <div className={styles.footer}>
          <Button
            variant="danger"
            onClick={() => onCapture(yokai.id)}
            isLoading={isCapturing}
            disabled={isCapturing}
          >
            Capture
          </Button>
        </div>
      )}
    </div>
  );
};

