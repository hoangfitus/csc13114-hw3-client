import { useMutation } from '@tanstack/react-query';
import { registerUser } from '@/lib/api';
import type { RegisterRequest, RegisterResponse, ApiError } from '@/lib/api';

export function useRegister() {
  return useMutation<RegisterResponse, ApiError, RegisterRequest>({
    mutationFn: registerUser,
  });
}

