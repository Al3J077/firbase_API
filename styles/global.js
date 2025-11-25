// styles/global.js
import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F57C00', // naranja estilo Goku
  primary: '#1976D2',    // azul cinturón
  accent: '#FFD600',     // amarillo energía
  danger: '#D32F2F',     // rojo alerta
  text: '#fff',
};

export const textStyles = StyleSheet.create({
  title: {
    fontFamily: 'SaiyanSans', // debe coincidir con el nombre cargado en useFonts
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.accent,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    textAlign: 'center',
    marginBottom: 20,
  },
  normal: {
    fontFamily: 'SaiyanSans',
    fontSize: 18,
    color: colors.text,
  },
});