// app/(tabs)/auth.tsx
import NonUserView from '@/components/profile/nonUserView';
import UserView from '@/components/profile/userView';
import { useAuth } from '@/context/AuthContext';
import React from 'react';
import { Text, View } from 'react-native';

export default function ProfileTab() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#040726'}}>
        <Text style={{color: '#e6f0ff'}}>Loading...</Text>
      </View>
    );
  }

  return user ? <UserView /> : <NonUserView />;  
}