import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

type ProtectedRouteProps = {
  children: React.ReactNode;
  requireAdmin?: boolean;
};

export default function ProtectedRoute({ 
  children, 
  requireAdmin = false 
}: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, loading, user } = useAuth();

  // Debug logging
  // console.log('[ProtectedRoute] Auth state:', { 
  //   loading, 
  //   isAuthenticated, 
  //   isAdmin, 
  //   hasUser: !!user,
  //   requireAdmin 
  // });

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#d30f4c" />
        <Text style={styles.text}>Laden...</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    console.log('[ProtectedRoute] Not authenticated, redirecting to /login');
    return <Redirect href="/login" />;
  }

  if (requireAdmin && !isAdmin) {
    console.log('[ProtectedRoute] Not admin, redirecting to /products');
    return <Redirect href="/products" />;
  }

  console.log('[ProtectedRoute] Access granted');
  return <>{children}</>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
});
