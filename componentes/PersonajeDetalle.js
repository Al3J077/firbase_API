import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import { colors, textStyles } from '../styles/global';
import { useNavigation } from '@react-navigation/native';

export default function PersonajeDetalle({ route }) {
  // ✅ Asegúrate que en Home.js navegas con { personaje: item }
  const { personaje } = route.params;
  const navigation = useNavigation();

  // Animación de escala para el botón Volver
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.9, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start(() => navigation.goBack());
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={textStyles.title}>{personaje.name}</Text>

      {/* Imagen con aura */}
      <Image source={{ uri: personaje.image }} style={styles.image} />

      <Text style={styles.label}>Raza:</Text>
      <Text style={styles.value}>{personaje.race}</Text>

      <Text style={styles.label}>Género:</Text>
      <Text style={styles.value}>{personaje.gender}</Text>

      <Text style={styles.label}>Descripción:</Text>
      <Text style={styles.value}>
        {personaje.description && personaje.description.trim().length > 0
          ? personaje.description
          : 'Sin descripción disponible'}
      </Text>

      {/* Botón Volver con animación */}
      <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.backButton, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.backText}>⬅ Volver</Text>
        </Animated.View>
      </TouchableWithoutFeedback>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginVertical: 20,
    borderWidth: 3,
    borderColor: colors.accent,
    resizeMode: 'contain',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 15,
    elevation: 8,
  },
  label: {
    fontFamily: 'SaiyanSans',
    fontSize: 20,
    color: colors.accent,
    marginTop: 10,
    fontWeight: 'bold',
  },
  value: {
    fontFamily: 'SaiyanSans',
    fontSize: 18,
    color: colors.text,
    marginBottom: 10,
  },
  backButton: {
    marginTop: 24,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    elevation: 4,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  backText: {
    fontFamily: 'SaiyanSans',
    fontSize: 18,
    color: colors.text,
    fontWeight: 'bold',
  },
});