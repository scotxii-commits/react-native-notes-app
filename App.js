import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [notes, setNotes] = useState([{ id: '1', text: 'Sample note' }]);
  const add = () => {
    if (!text.trim()) return;
    setNotes([{ id: Date.now().toString(), text: text.trim() }, ...notes]);
    setText('');
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notes</Text>
      <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="Write a note" />
      <Button title="Add note" onPress={add} />
      <FlatList data={notes} keyExtractor={(item) => item.id} renderItem={({ item }) => <Text style={styles.note}>{item.text}</Text>} />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 24, paddingTop: 64 }, title: { fontSize: 32, fontWeight: '700', marginBottom: 16 }, input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, marginBottom: 12 }, note: { padding: 14, backgroundColor: '#f1f5f9', borderRadius: 10, marginTop: 10 } });
