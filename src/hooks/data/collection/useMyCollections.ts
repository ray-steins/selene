import { getUserCollections } from '@/data/collection';
import { ExpectedError } from '@/lib/errors';
import { useQuery } from '@tanstack/react-query';

export function useMyCollections() {
  return useQuery({
    queryKey: ['collections', 'mine'],
    queryFn: async () => {
      const result = await getUserCollections({});

      if (!result.success) throw new ExpectedError(result.message);
      return result.data;
    },
  });
}