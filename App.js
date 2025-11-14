import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { onAuthStateChanged, getAuth } from 'firebase/auth';

// Importar pantallas
import Home from './componentes/Home';
import Original from './componentes/Original';
import Usuario from './componentes/Usuario';
import Login from './componentes/Login';
import Registro from './componentes/Registro';
import Logout from './componentes/Logout';

// Inicializar firebase
import './firebase/firebaseConfig';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const auth = getAuth();

// -------------------------------
// Bottom Tabs para usuarios logueados
// -------------------------------
function TabsNavegacion() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#007bff",
        tabBarInactiveTintColor: "#555",
      }}
    >
      <Tab.Screen name="Inicio" component={Home} />
      <Tab.Screen name="Original" component={Original} />
      <Tab.Screen name="Perfil" component={Usuario} />
      <Tab.Screen name="Cerrar Sesión" component={Logout} />
    </Tab.Navigator>
  );
}

// -------------------------------
// App principal
// -------------------------------
export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Detectar login / logout
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCargando(false);
    });

    return unsubscribe;
  }, []);

  if (cargando) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {usuario ? (
          <Stack.Screen name="Tabs" component={TabsNavegacion} />
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Registro" component={Registro} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
