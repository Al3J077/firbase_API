// componentes/Original.js
import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Button, StyleSheet, Image } from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';
import { colors, textStyles } from '../styles/global';

export default function Original() {
  const uid = auth.currentUser?.uid;
  const [ki, setKi] = useState(0);
  const intervalRef = useRef(null);

  // Subir Ki hasta 9000
  const startCharge = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setKi((prev) => {
        if (prev >= 9000) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 9000;
        }
        return prev + 200;
      });
    }, 200);
  };

  // Al soltar: baja si no llegó a 9000
  const stopCharge = async () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (ki < 9000) {
      const decay = setInterval(() => {
        setKi((prev) => {
          if (prev <= 0) {
            clearInterval(decay);
            return 0;
          }
          return prev - 300;
        });
      }, 200);
    }

    try {
      if (uid) {
        await setDoc(doc(db, 'usuarios', uid, 'stats', 'general'), { kiLevel: ki }, { merge: true });
      }
    } catch (e) {
      console.log('Error guardando Ki:', e);
    }
  };

  const resetKi = () => setKi(0);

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
        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={styles.overText}>¡Tu ki está por encima de 9000! 🔥</Text>
          <Image
            source={require('../assets/over9000.gif')}
            style={{ width: 300, height: 200, resizeMode: 'contain' }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', padding: 20 },
  kiText: { fontSize: 20, marginBottom: 20, color: colors.text, fontWeight: '600', fontFamily: 'SaiyanSans' },
  chargeButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: colors.accent,
    elevation: 4,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: colors.text, textAlign: 'center', fontFamily: 'SaiyanSans' },
  overText: {
    marginTop: 8,
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.accent,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    fontFamily: 'SaiyanSans',
    textAlign: 'center',
  },
});