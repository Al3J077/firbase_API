import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, textStyles } from '../styles/global';

const BASE = 'https://dragonball-api.com/api/characters';

export default function Home() {
  const [data, setData] = useState([]);
  const [links, setLinks] = useState(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(`${BASE}?limit=10`);

  const fetchPage = async (targetUrl) => {
    setLoading(true);
    try {
      const res = await fetch(targetUrl);
      const json = await res.json();
      setData(json.items || []);
      setLinks(json.links || null);
      setUrl(targetUrl);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPage(url); }, []);

  return (
    <View style={styles.container}>
      <Text style={textStyles.title}>Personajes Dragon Ball</Text>
      {loading ? <ActivityIndicator color={colors.accent} /> : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.text}>{item.race} · {item.gender}</Text>
                <Text style={styles.text} numberOfLines={2}>{item.description}</Text>
              </View>
            </View>
          )}
        />
      )}
      <View style={styles.pagination}>
        <Button title="Primera" color={colors.primary} disabled={!links?.first} onPress={() => fetchPage(links.first)} />
        <Button title="Anterior" color={colors.primary} disabled={!links?.previous} onPress={() => fetchPage(links.previous)} />
        <Button title="Siguiente" color={colors.primary} disabled={!links?.next} onPress={() => fetchPage(links.next)} />
        <Button title="Última" color={colors.primary} disabled={!links?.last} onPress={() => fetchPage(links.last)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 12 },
  card: { flexDirection: 'row', backgroundColor: colors.primary, marginVertical: 8, padding: 12, borderRadius: 8, borderWidth: 2, borderColor: colors.accent },
  image: { width: 64, height: 64, borderRadius: 32, marginRight: 12, borderWidth: 2, borderColor: colors.accent },
  name: { fontWeight: 'bold', color: colors.text, fontSize: 16 },
  text: { color: colors.text },
  pagination: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
});