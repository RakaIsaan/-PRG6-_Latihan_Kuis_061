import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';

const API_URL = 'http://10.1.17.119:8080/api/buildings/type/1';

export default function ApartScreen() {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const fetchApartments = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setBuildings(data);
    } catch (e) {
      Alert.alert('Error', 'Gagal memuat data: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) fetchApartments();
  }, [isFocused]);

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Detail', { building: item })}
    >
      <Text style={styles.num}>{index + 1}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{item.buildingName}</Text>
        <Text style={styles.sub}>{item.location}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 40 }} />
      ) : buildings.length === 0 ? (
        <Text style={styles.empty}>Belum ada data Apartment.</Text>
      ) : (
        <FlatList
          data={buildings}
          keyExtractor={(item) => item.IdBuilding.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12, paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginVertical: 4,
    padding: 12,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  num: { fontSize: 14, fontWeight: 'bold', color: '#555', marginRight: 10, minWidth: 20 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: 'bold', color: '#000000', textDecorationLine: 'underline' },
  sub: { fontSize: 12, color: '#666', marginTop: 2 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 14 },
});
