import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { useAuthStore } from '@/features/auth/store';
import { AuthScreen } from '@/features/auth/screen';

export default function Index() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <AuthScreen />;
}
