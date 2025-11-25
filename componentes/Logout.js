import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { colors, textStyles } from '../styles/global';

export default function Logout() {
  useEffect(() => { signOut(auth); }, []);

  return (
    <View style={styles.container}>
      <Text style={textStyles.title}>Cerrando sesión...</Text>
      <ActivityIndicator size="large" color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' },
});