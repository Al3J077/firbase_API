import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../firebase/firebaseConfig';
import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { colors } from '../styles/global';

export default function Home({ navigation }) {
  const [personajes, setPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const [raceFilter, setRaceFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [kiMin, setKiMin] = useState('');
  const [kiMax, setKiMax] = useState('');

  const user = auth.currentUser;
  const userId = user ? user.uid : null;

  const fetchCharacters = useCallback(async () => {
    try {
      const res = await fetch('https://dragonball-api.com/api/characters?page=1&limit=50');
      const data = await res.json();
      setPersonajes(Array.isArray(data.items) ? data.items : []);
    } catch (error) {
      console.error('Error al cargar personajes:', error);
    }
  }, []);

  const loadFavorites = useCallback(async () => {
    if (!userId) {
      setFavorites([]);
      return;
    }
    try {
      const q = query(collection(db, 'favorites'), where('userId', '==', userId));
      const snap = await getDocs(q);
      const ids = snap.docs.map((d) => d.data().characterId);
      setFavorites(ids);
    } catch (e) {
      console.error('Error cargando favoritos:', e);
    }
  }, [userId]);

  useEffect(() => {
    const init = async () => {
      await Promise.all([fetchCharacters(), loadFavorites()]);
      setLoading(false);
    };
    init();
  }, [fetchCharacters, loadFavorites]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchCharacters(), loadFavorites()]);
    setRefreshing(false);
  }, [fetchCharacters, loadFavorites]);

  const filtered = personajes.filter((p) => {
    const name = (p.name || '').toLowerCase();
    const race = p.race || '';
    const gender = p.gender || '';
    const kiVal = Number(p.ki?.toString().replace(/[^0-9.-]/g, '')) || 0;

    const matchesName = name.includes(search.toLowerCase());
    const matchesRace = raceFilter ? race === raceFilter : true;
    const matchesGender = genderFilter ? gender === genderFilter : true;
    const matchesKiMin = kiMin ? kiVal >= Number(kiMin) : true;
    const matchesKiMax = kiMax ? kiVal <= Number(kiMax) : true;

    return matchesName && matchesRace && matchesGender && matchesKiMin && matchesKiMax;
  });

  const toggleFavorite = async (item) => {
    if (!userId) {
      console.warn('Inicia sesión para guardar favoritos.');
      return;
    }
    try {
      const favId = `${userId}_${item.id}`;
      const favRef = doc(db, 'favorites', favId);
      const favSnap = await getDoc(favRef);

      if (favSnap.exists()) {
        await deleteDoc(favRef);
        setFavorites((prev) => prev.filter((id) => id !== item.id));
      } else {
        await setDoc(favRef, {
          userId,
          characterId: item.id,
          name: item.name,
          image: item.image,
          race: item.race,
          gender: item.gender,
          ki: item.ki,
          maxKi: item.maxKi,
        });
        setFavorites((prev) => [...prev, item.id]);
      }
    } catch (error) {
      console.error('Error al manejar favorito:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Cargando personajes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar personaje..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
        placeholderTextColor="#ffffff"
      />

      <TouchableOpacity onPress={() => setShowFilters(!showFilters)} style={styles.filterToggle}>
        <Text style={styles.filterToggleText}>
          {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
        </Text>
      </TouchableOpacity>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <Text style={styles.filterTitle}>Filtros</Text>

          <Text style={styles.filterLabel}>Raza</Text>
          <Picker selectedValue={raceFilter} onValueChange={setRaceFilter} style={styles.picker}>
            <Picker.Item label="Todas" value="" />
            <Picker.Item label="Saiyan" value="Saiyan" />
            <Picker.Item label="Human" value="Human" />
            <Picker.Item label="Namekian" value="Namekian" />
            <Picker.Item label="Alien" value="Alien" />
          </Picker>

          <Text style={styles.filterLabel}>Género</Text>
          <Picker selectedValue={genderFilter} onValueChange={setGenderFilter} style={styles.picker}>
            <Picker.Item label="Todos" value="" />
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Female" value="Female" />
          </Picker>

          <Text style={styles.filterLabel}>Rango de Ki</Text>
          <View style={styles.kiInputs}>
            <TextInput
              placeholder="Mín"
              value={kiMin}
              onChangeText={setKiMin}
              keyboardType="numeric"
              style={styles.kiInput}
              placeholderTextColor="#6b4d0f"
            />
            <TextInput
              placeholder="Máx"
              value={kiMax}
              onChangeText={setKiMax}
              keyboardType="numeric"
              style={styles.kiInput}
              placeholderTextColor="#6b4d0f"
            />
          </View>
        </View>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id?.toString?.() ?? `${item.name}-${item.image}`}
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('Detalle', { personaje: item })}
            style={styles.card}
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.info}>{item.race} · {item.gender}</Text>
            <Text style={styles.info}>Ki: {item.ki} / Max Ki: {item.maxKi}</Text>

            <TouchableOpacity
              onPress={() => toggleFavorite(item)}
              style={styles.favoriteIcon}
              activeOpacity={0.7}
            >
              <Ionicons
                name={favorites.includes(item.id) ? 'star' : 'star-outline'}
                size={28}
                color={favorites.includes(item.id) ? '#ffd700' : '#aaa'}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // Layout
  container: { flex: 1, backgroundColor: colors.background, padding: 10 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  loadingText: { marginTop: 10, color: colors.text },

  // Search (barra azul con texto blanco)
  searchInput: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
    backgroundColor: colors.primary, // azul como las tarjetas
    color: '#fff', // texto blanco para legibilidad
  },

  // Filters toggle (botón)
  filterToggle: {
    backgroundColor: colors.accent, // naranja
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#c62828', // rojo acento
  },
  filterToggleText: {
    color: '#1b1b1b',
    fontWeight: 'bold',
  },

  // Filters panel (naranja claro y texto legible)
  filtersContainer: {
    backgroundColor: '#ffe0b2', // naranja claro
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  filterTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#6b4d0f',
    marginBottom: 8,
  },
  filterLabel: {
    color: '#4a2c00',
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  picker: {
    color: '#1b1b1b',
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
  },
  kiInputs: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  kiInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#c77800',
    borderRadius: 8,
    padding: 6,
    color: '#1b1b1b',
    backgroundColor: '#fff',
  },

  // Cards (AZULES como antes)
  card: {
    marginBottom: 20,
    backgroundColor: colors.primary, // azul
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent, // naranja
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: colors.accent,
    backgroundColor: '#fff',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
    color: colors.text,
    marginBottom: 2,
  },
  info: {
    color: colors.text,
    fontSize: 14,
  },
  favoriteIcon: {
    marginTop: 8,
  },
});