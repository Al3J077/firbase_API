// componentes/Home.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, ActivityIndicator } from 'react-native';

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

  useEffect(() => {
    fetchPage(url);
  }, []);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Personajes Dragon Ball</Text>
      {loading ? <ActivityIndicator /> : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', marginVertical: 8, alignItems: 'center' }}>
              <Image source={{ uri: item.image }} style={{ width: 64, height: 64, borderRadius: 8, marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: 'bold' }}>{item.name}</Text>
                <Text>{item.race} · {item.gender}</Text>
                <Text numberOfLines={2}>{item.description}</Text>
              </View>
            </View>
          )}
        />
      )}

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Button title="Primera" disabled={!links?.first} onPress={() => fetchPage(links.first)} />
        <Button title="Anterior" disabled={!links?.previous} onPress={() => fetchPage(links.previous)} />
        <Button title="Siguiente" disabled={!links?.next} onPress={() => fetchPage(links.next)} />
        <Button title="Última" disabled={!links?.last} onPress={() => fetchPage(links.last)} />
      </View>
    </View>
  );
}