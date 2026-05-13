import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';

const API_URL = 'http://10.1.17.119:8080/api/buildings';

export default function HomeScreen() {
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const fetchBuildings = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      console.log('API response:', JSON.stringify(data[0])); // cek field names
      setBuildings(data);
    } catch (e) {
      Alert.alert('Error', 'Gagal memuat data: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) fetchBuildings();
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
      <View style={styles.navRow}>
        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => navigation.navigate('RENT', { screen: 'Apart' })}
        >
          <Text style={styles.navBtnText}>Apart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => navigation.navigate('RENT', { screen: 'House' })}
        >
          <Text style={styles.navBtnText}>House</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, { marginLeft: 'auto' }]}
          onPress={() => navigation.navigate('Detail', { building: null })}
        >
          <Text style={styles.navBtnText}>+ Add Data</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 40 }} />
      ) : buildings.length === 0 ? (
        <Text style={styles.empty}>Belum ada data.</Text>
      ) : (
        <FlatList
          data={buildings}
          keyExtractor={(item, index) => (item?.IdBuilding ?? index).toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  navRow: { flexDirection: 'row', gap: 8, margin: 12 },
  navBtn: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  navBtnText: { color: '#000000', fontWeight: 'bold', fontSize: 13 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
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
  badge: {
    fontSize: 11,
    color: '#fff',
    backgroundColor: '#1565C0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    overflow: 'hidden',
  },
  empty: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 14 },
});
