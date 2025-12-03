import { useQuery } from '@tanstack/react-query';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';

const useRole = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { isLoading, data: role } = useQuery({
    queryKey: ['user-role', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data.role;
    },
    enabled: !!user?.email, // only fetch if user exists
    // Provide fallback if no user
    initialData: 'user', 
  });

  // If no user, role is immediately 'user' and loading is false
  return { role: user ? role : 'user', roleLoading: !!user && isLoading };
};

export default useRole;
