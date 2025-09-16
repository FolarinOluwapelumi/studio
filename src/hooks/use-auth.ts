"use client";

import { useState } from "react";

// Mock user object
const mockUser = {
  name: "Jane Doe",
  email: "jane.doe@email.com",
};

/**
 * Mock authentication hook for development.
 * In a real application, this would interact with a real authentication service (e.g., Firebase Auth).
 */
export function useAuth() {
  // By default, we'll assume the user is logged in for development purposes.
  // To test the logged-out state, you can change the initial state to null.
  const [user, setUser] = useState<typeof mockUser | null>(mockUser);
  const [loading, setLoading] = useState(false);

  const login = () => {
    setLoading(true);
    setTimeout(() => {
      setUser(mockUser);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setLoading(true);
    setTimeout(() => {
      setUser(null);
      setLoading(false);
    }, 500);
  };

  return { user, loading, login, logout };
}
