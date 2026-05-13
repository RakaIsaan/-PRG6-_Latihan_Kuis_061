import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const API_URL = 'http://10.1.17.119:8080/api/buildings';

export default function DetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const existing = route.params?.building || null;

  console.log('existing data:', JSON.stringify(existing));

  const [buildingName, setBuildingName] = useState(existing?.buildingName || '');
  const [buildingType, setBuildingType] = useState(existing?.buildingType?.toString() || '');
  const [location, setLocation] = useState(existing?.location || '');
  const [buildingArea, setBuildingArea] = useState(existing?.buildingArea?.toString() || '');
  const [price, setPrice] = useState(existing?.price?.toString() || '');

  const calcPrice = (type, area) => {
    const a = parseInt(area) || 0;
    if (type === '1') return (a * 150000).toString();
    if (type === '2') return (a * 180000).toString();
    return '';
  };

  const handleAreaChange = (val) => {
    setBuildingArea(val);
    setPrice(calcPrice(buildingType, val));
  };

  const handleTypeChange = (val) => {
    setBuildingType(val);
    setPrice(calcPrice(val, buildingArea));
  };

  const getBuildingId = () => {
  console.log("OBJECT KE DELETE:", existing);

  return (
    existing?.idBuilding ||
    existing?.IdBuilding ||
    null
  );
};

  const handleCreate = async () => {
    if (!buildingName || !buildingType || !location || !buildingArea) {
      Alert.alert('Validasi', 'Semua field wajib diisi!');
      return;
    }
    if (buildingType !== '1' && buildingType !== '2') {
      Alert.alert('Validasi', 'Building Type harus 1 (Apartment) atau 2 (House)');
      return;
    }
    try {
      const body = {
        buildingName,
        buildingType: parseInt(buildingType),
        location,
        buildingArea: parseInt(buildingArea),
        price: parseInt(price),
      };

      console.log('POST body:', JSON.stringify(body));

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const resText = await res.text();
      console.log('POST response:', res.status, resText);

      if (res.ok) {
  alert('Data berhasil ditambahkan');

  navigation.reset({
    index: 0,
    routes: [{ name: 'Main' }],
  });
      } else {
        Alert.alert('Error Create', `Status ${res.status}:\n${resText}`);
      }
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  const handleDelete = async () => {
  const id = getBuildingId();

  console.log('OBJECT KE DELETE:', existing);
  console.log('Delete ID:', id);

  if (!existing || id === null) {
    alert('Tidak ada data untuk dihapus');
    return;
  }

  try {
    console.log('DELETE URL:', `${API_URL}/${id}`);

    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    const text = await res.text();

    console.log('DELETE STATUS:', res.status);
    console.log('DELETE RESPONSE:', text);

    if (res.ok) {
      alert('Berhasil delete');
      navigation.navigate('Main', {
  screen: 'HOME',
});
    } else {
      alert(`Gagal delete: ${res.status}\n${text}`);
    }
  } catch (err) {
    console.log(err);
    alert(err.message);
  }
};

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.label}>Building Name</Text>
        <TextInput
          style={styles.input}
          value={buildingName}
          onChangeText={setBuildingName}
          placeholder="Nama gedung"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Building Type</Text>
        <TextInput
          style={styles.input}
          value={buildingType}
          onChangeText={handleTypeChange}
          placeholder="1 = Apartment, 2 = House"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          maxLength={1}
        />

        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          placeholder="Nama kota"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Building Area</Text>
        <TextInput
          style={styles.input}
          value={buildingArea}
          onChangeText={handleAreaChange}
          placeholder="Luas area (angka)"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Price</Text>
        <TextInput
          style={[styles.input, { backgroundColor: '#f0f0f0', color: '#555' }]}
          value={price ? `Rp ${parseInt(price).toLocaleString('id-ID')}` : ''}
          editable={false}
          placeholder="Otomatis dihitung"
          placeholderTextColor="#aaa"
        />
        {buildingType === '1' && (
          <Text style={styles.hint}>Apartment: Area × Rp 150.000</Text>
        )}
        {buildingType === '2' && (
          <Text style={styles.hint}>House: Area × Rp 180.000</Text>
        )}

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnAdd} onPress={handleCreate}>
            <Text style={styles.btnAddText}>+ Add Data</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnDel} onPress={handleDelete}>
            <Text style={styles.btnDelText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginTop: 14, marginBottom: 4 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#222',
  },
  hint: { fontSize: 11, color: '#1565C0', marginTop: 4, marginLeft: 2 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 28, marginBottom: 20 },
  btnAdd: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#1565C0',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  btnAddText: { color: '#1565C0', fontWeight: 'bold', fontSize: 14 },
  btnDel: {
    flex: 1,
    backgroundColor: '#D32F2F',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  btnDelText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
