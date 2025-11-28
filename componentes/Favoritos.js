import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { colors, textStyles } from '../styles/global';
import { auth, db } from '../firebase/firebaseConfig';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function Favoritos() {
  const navigation = useNavigation();
  const [favoritos, setFavoritos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFavoritos = useCallback(async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      setFavoritos([]);
      return;
    }
    const q = query(collection(db, 'favorites'), where('userId', '==', uid));
    const snapshot = await getDocs(q);
    const items = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    setFavoritos(items);
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        await fetchFavoritos();
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [fetchFavoritos]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchFavoritos();
    setRefreshing(false);
  }, [fetchFavoritos]);

  const removeFavorito = async (favDocId) => {
    try {
      await deleteDoc(doc(db, 'favorites', favDocId));
      setFavoritos((prev) => prev.filter((f) => f.id !== favDocId));
    } catch (e) {
      console.log('Error eliminando favorito:', e);
    }
  };

  const renderHeader = () => (
    <View style={{ paddingHorizontal: 12, paddingTop: 12, marginBottom: 12 }}>
      <Text style={textStyles.title}>⭐ Tus Favoritos ⭐</Text>
    </View>
  );

  const Empty = () => (
    <View style={styles.emptyWrap}>
      {renderHeader()}
      <Text style={styles.empty}>No tienes personajes favoritos aún.</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={favoritos.length ? renderHeader : null}
        ListEmptyComponent={Empty}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
        refreshing={refreshing}          // 👈 igual que en Home.js
        onRefresh={onRefresh}            // 👈 deslizar para refrescar
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Detalle', {
                  personaje: {
                    id: item.characterId,
                    name: item.name,
                    image: item.image,
                    race: item.race,
                    gender: item.gender,
                    ki: item.ki,
                    maxKi: item.maxKi,
                  },
                })
              }
              style={{ flex: 1 }}
              activeOpacity={0.85}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.text}>
                    {item.race} · {item.gender}
                  </Text>
                  <Text style={styles.text}>Ki: {item.ki} / Max Ki: {item.maxKi}</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => removeFavorito(item.id)} style={styles.removeBtn}>
              <Ionicons name="trash" size={24} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  emptyWrap: { flex: 1, justifyContent: 'center' },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.primary, // azul
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.accent, // naranja
    elevation: 4,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    alignItems: 'center',
  },
  image: {
    width: 64,
    height: 64,
    marginRight: 12,
    borderWidth: 2,
    borderColor: colors.accent,
    resizeMode: 'contain',
  },
  name: {
    fontFamily: 'SaiyanSans',
    fontWeight: 'bold',
    color: colors.text,
    fontSize: 18,
    marginBottom: 4,
  },
  text: {
    fontFamily: 'SaiyanSans',
    color: colors.text,
    fontSize: 14,
  },
  empty: {
    fontFamily: 'SaiyanSans',
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    marginTop: 20,
  },
  removeBtn: {
    marginLeft: 8,
    padding: 4,
  },
});