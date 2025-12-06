'use client';

import React from 'react';
import { useYokaiSSE } from '@/features/monitoring/model/use-yokai-sse';
import { YokaiList } from '@/widgets/yokai-list/YokaiList';
import styles from './MonitoringPage.module.scss';

export const MonitoringPage: React.FC = () => {
  useYokaiSSE();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Мониторинг аномалий</h1>
        <p className={styles.subtitle}>Система отслеживания духов в реальном времени</p>
      </header>
      
      <main className={styles.main}>
        <YokaiList />
      </main>
    </div>
  );
};

