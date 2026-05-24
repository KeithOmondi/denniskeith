// src/hooks/useAuthInit.ts
import { useEffect, useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { checkAuthSession } from "../store/slices/authSlice";

export function useAuthInit() {
  const [isReady, setIsReady] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Dispatches the background token rotation and handles /auth/me updates
        await dispatch(checkAuthSession()).unwrap();
      } catch {
        // Fallback or silent rejection is safely captured inside the slice extraReducers
      } finally {
        setIsReady(true); // ✅ Always flag layout readiness to mount application routes
      }
    };

    restoreSession();
  }, [dispatch]);

  return { isReady };
}