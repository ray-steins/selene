import { getUserClasses } from '@/data/class/class';
import { useQuery } from '@tanstack/react-query';

export function useMyClasses() {
  return useQuery({
    queryKey: ['classes', 'mine'],
    queryFn: async () => {
      const result = await getUserClasses({});
      
      if (!result.success) throw new Error(result.message);
      return result.data;
    },
  });
}