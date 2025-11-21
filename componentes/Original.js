// componentes/Original.js
import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Button, StyleSheet } from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';

export default function Original() {
  const uid = auth.currentUser?.uid;
  const [ki, setKi] = useState(0);
  const intervalRef = useRef(null);

  const startCharge = () => {
    // Mientras mantienes presionado, el ki sube
    intervalRef.current = setInterval(() => {
      setKi(prev => Math.min(prev + 200, 9000));
    }, 200);
  };

  const stopCharge = async () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    // Al soltar, el ki empieza a bajar automáticamente
    const decay = setInterval(() => {
      setKi(prev => {
        if (prev <= 0) {
          clearInterval(decay);
          return 0;
        }
        return prev - 300; // se pierde más rápido
      });
    }, 200);

    // Guardar último nivel alcanzado en Firestore
    if (uid) {
      await setDoc(doc(db, 'usuarios', uid, 'stats'), { kiLevel: ki }, { merge: true });
    }
  };

  const resetKi = () => {
    setKi(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚡ Medidor de Ki ⚡</Text>
      <Text style={styles.kiText}>Nivel actual: {ki}</Text>

      <Pressable
        onPressIn={startCharge}
        onPressOut={stopCharge}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Mantén presionado para cargar Ki</Text>
      </Pressable>

      <Button title="Reiniciar Ki" onPress={resetKi} />

      {ki >= 9000 && (
        <Text style={styles.overText}>¡Tu ki está por encima de 9000! 🔥</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  kiText: { fontSize: 18, marginBottom: 20 },
  button: { backgroundColor: '#ffcc00', padding: 16, borderRadius: 8, marginBottom: 12 },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  overText: { marginTop: 20, fontSize: 20, fontWeight: 'bold', color: 'red' },
});