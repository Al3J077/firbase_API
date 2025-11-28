import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F57C00',
  primary: '#1976D2',
  accent: '#FFD600',
  danger: '#D32F2F',
  text: '#fff',
};

export const textStyles = StyleSheet.create({
  title: {
    fontFamily: 'SaiyanSans',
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