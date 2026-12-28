'use client';

import { useState, useEffect, useCallback } from 'react';
import { BridgeInfo } from '@/types/bridge';

interface UseBridgeDataResult {
  bridge: BridgeInfo | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

// 用于获取单座桥梁数据的 Hook
export function useBridgeData(id: string): UseBridgeDataResult {
  const [bridge, setBridge] = useState<BridgeInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // 动态导入数据，模拟异步加载
      const { getBridgeById } = await import('@/data/bridges');
      const data = getBridgeById(id);

      if (!data) {
        setError(`未找到 ID 为 "${id}" 的桥梁数据`);
      } else {
        setBridge(data);
      }
    } catch (err) {
      console.error('Failed to load bridge data:', err);
      setError('加载桥梁数据失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    bridge,
    loading,
    error,
    retry: fetchData,
  };
}

interface UseBridgeListResult {
  bridges: Array<{
    id: string;
    name: string;
    dynasty: string;
    location: string;
    structureType: string;
    spanLength: number;
  }>;
  loading: boolean;
  error: string | null;
}

// 用于获取桥梁列表的 Hook
export function useBridgeList(): UseBridgeListResult {
  const [bridges, setBridges] = useState<UseBridgeListResult['bridges']>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchList = async () => {
      try {
        const { getBridgeList } = await import('@/data/bridges');
        const list = getBridgeList();
        setBridges(list);
      } catch (err) {
        console.error('Failed to load bridge list:', err);
        setError('加载桥梁列表失败');
      } finally {
        setLoading(false);
      }
    };

    fetchList();
  }, []);

  return { bridges, loading, error };
}

// 用于管理可视化状态的 Hook
export function useVisualizationState(initialState?: {
  showForces?: boolean;
  showStress?: boolean;
  showLabels?: boolean;
  autoRotate?: boolean;
}) {
  const [state, setState] = useState({
    showForces: initialState?.showForces ?? true,
    showStress: initialState?.showStress ?? true,
    showLabels: initialState?.showLabels ?? true,
    autoRotate: initialState?.autoRotate ?? false,
  });

  const toggle = useCallback((key: keyof typeof state) => {
    setState(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const reset = useCallback(() => {
    setState({
      showForces: true,
      showStress: true,
      showLabels: true,
      autoRotate: false,
    });
  }, []);

  return {
    state,
    toggle,
    reset,
    setShowForces: (value: boolean) => setState(prev => ({ ...prev, showForces: value })),
    setShowStress: (value: boolean) => setState(prev => ({ ...prev, showStress: value })),
    setShowLabels: (value: boolean) => setState(prev => ({ ...prev, showLabels: value })),
    setAutoRotate: (value: boolean) => setState(prev => ({ ...prev, autoRotate: value })),
  };
}
