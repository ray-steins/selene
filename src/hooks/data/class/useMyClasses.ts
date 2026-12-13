import { getUserClasses } from '@/data/class/class';
import { ExpectedError } from '@/lib/errors';
import { useQuery } from '@tanstack/react-query';

export function useMyClasses() {
  return useQuery({
    queryKey: ['classes', 'mine'],
    queryFn: async () => {
      const result = await getUserClasses({});
      
      if (!result.success) throw new ExpectedError(result.message);
      return result.data;
    },
  });
}