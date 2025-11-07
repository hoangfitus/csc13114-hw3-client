import { useMutation } from "@tanstack/react-query";
import { loginUser } from "@/lib/api";
import type { LoginRequest, LoginResponse, ApiError } from "@/lib/api";

export function useLogin() {
  return useMutation<LoginResponse, ApiError, LoginRequest>({
    mutationFn: loginUser,
  });
}
