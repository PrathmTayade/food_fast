import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

interface UseAppwriteOptions<T, P extends Record<string, string | undefined>> {
  fn: (params: P) => Promise<T>;
  params?: P;
  skip?: boolean;
}

interface UseAppwriteReturn<T, P extends Record<string, string | undefined>> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: (newParams?: P) => Promise<void>;
}

export function useAppwrite<T, P extends Record<string, string | undefined>>({
  fn,
  params = {} as P,
  skip = false,
}: UseAppwriteOptions<T, P>): UseAppwriteReturn<T, P> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  const fetchData = async (fetchParams?: P) => {
    setLoading(true);
    setError(null);

    try {
      const result = await fn(fetchParams ?? params);
      setData(result);
    } catch (err: any) {
      const errorMessage = err?.message || 'An error occurred';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!skip && !hasFetched.current) {
      hasFetched.current = true;
      fetchData(params);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip]);

  const refetch = async (newParams?: P) => {
    await fetchData(newParams ?? params);
  };

  return { data, loading, error, refetch };
}
