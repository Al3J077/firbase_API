import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Button, StyleSheet } from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';
import { colors, textStyles } from '../styles/global';

export default function Original() {
  const uid = auth.currentUser?.uid;
  const [ki, setKi] = useState(0);
  const intervalRef = useRef(null);

  const startCharge = () => {
    intervalRef.current = setInterval(() => {
      setKi(prev => Math.min(prev + 200, 9000));
    }, 200);
  };

  const stopCharge = async () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    const decay = setInterval(() => {
      setKi(prev => {
        if (prev <= 0) {
          clearInterval(decay);
          return 0;
        }
        return prev - 300;
      });
    }, 200);

    if (uid) {
      await setDoc(doc(db, 'usuarios', uid, 'stats'), { kiLevel: ki }, { merge: true });
    }
  };

  const resetKi = () => {
    setKi(0);
  };

  return (
    <View style={styles.container}>
      <Text style={textStyles.title}>⚡ Medidor de Ki ⚡</Text>
      <Text style={styles.kiText}>Nivel actual: {ki}</Text>

      <Pressable onPressIn={startCharge} onPressOut={stopCharge} style={styles.chargeButton}>
        <Text style={styles.buttonText}>Mantén presionado para cargar Ki</Text>
      </Pressable>

      <View style={{ marginTop: 12 }}>
        <Button title="Reiniciar Ki" color={colors.primary} onPress={resetKi} />
      </View>

      {ki >= 9000 && (
        <Text style={styles.overText}>¡Tu ki está por encima de 9000! 🔥</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  kiText: {
    fontSize: 20,
    marginBottom: 20,
    color: colors.text,
    fontWeight: '600',
    fontFamily: 'SaiyanSans',
  },
  chargeButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: colors.accent,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    fontFamily: 'SaiyanSans',
  },
  overText: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.accent,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    fontFamily: 'SaiyanSans',
  },
});