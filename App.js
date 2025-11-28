// App.js
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebaseConfig';
import { useFonts } from 'expo-font';
import { colors, textStyles } from './styles/global';

// Pantallas
import Login from './componentes/Login';
import Registro from './componentes/Registro';
import Home from './componentes/Home';
import Original from './componentes/Original';
import Perfil from './componentes/Perfil';
import Logout from './componentes/Logout';
import PersonajeDetalle from './componentes/PersonajeDetalle';
import Favoritos from './componentes/Favoritos';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack para Home
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { ...textStyles.title, marginBottom: 0 },
        headerTintColor: colors.accent,
      }}
    >
      <Stack.Screen
        name="HomeList"
        component={Home} // ✅ referencia al componente, no lo ejecutes
        options={{ title: 'Personajes' }}
      />
      <Stack.Screen
        name="Detalle"
        component={PersonajeDetalle}
        options={{ title: 'Detalle del personaje' }}
      />
    </Stack.Navigator>
  );
}

// Stack para Favoritos
function FavoritosStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { ...textStyles.title, marginBottom: 0 },
        headerTintColor: colors.accent,
      }}
    >
      <Stack.Screen
        name="FavoritosList"
        component={Favoritos} // ✅ referencia correcta
        options={{ title: 'Favoritos' }}
      />
      <Stack.Screen
        name="Detalle"
        component={PersonajeDetalle}
        options={{ title: 'Detalle del personaje' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  const [fontsLoaded] = useFonts({
    SaiyanSans: require('./assets/fonts/Saiyan-Sans.ttf'),
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCargando(false);
    });
    return unsubscribe;
  }, []);

  if (!fontsLoaded || cargando) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        {usuario ? (
          <>
            <Tab.Screen name="Home" component={HomeStack} />
            <Tab.Screen name="Original" component={Original} />
            <Tab.Screen name="Favoritos" component={FavoritosStack} />
            <Tab.Screen name="Perfil" component={Perfil} />
            <Tab.Screen name="Logout" component={Logout} />
          </>
        ) : (
          <>
            <Tab.Screen name="Login" component={Login} />
            <Tab.Screen name="Registro" component={Registro} />
          </>
        )}
      </Tab.Navigator>
    </NavigationContainer>
  );
}