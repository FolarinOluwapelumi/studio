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
  // To test the logged-out state, you can change the initial state to null.
  // To test the logged-in state, set the initial state to mockUser.
  const [user, setUser] = useState<typeof mockUser | null>(null);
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

  // To simulate a real-world scenario, you might want to uncomment this
  // to automatically log the user in for development.
  // React.useEffect(() => {
  //   login();
  // }, []);


  return { user, loading, login, logout };
}
