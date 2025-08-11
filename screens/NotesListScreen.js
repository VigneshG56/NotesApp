import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotesListScreen({ navigation }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadNotes);
    return unsubscribe;
  }, [navigation]);

  const loadNotes = async () => {
    try {
      const storedNotes = await AsyncStorage.getItem('notes');
      if (storedNotes) {
        setNotes(JSON.parse(storedNotes));
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const deleteNote = async (id) => {
    Alert.alert('Delete Note', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updatedNotes = notes.filter(note => note.id !== id);
          await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
          setNotes(updatedNotes);
        }
      }
    ]);
  };

  const renderItem = ({ item: note }) => (
    <TouchableOpacity
      style={styles.noteItem}
      onPress={() => navigation.navigate('NoteDetail', { note })}
      onLongPress={() => deleteNote(note.id)}
    >
      <Text style={styles.noteTitle}>{note.title}</Text>
      <Text numberOfLines={1} style={{ color: '#666' }}>{note.content}</Text>
      <Text style={styles.noteDate}>{note.date}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {notes.length === 0 ? (
        <Text style={styles.noNotes}>No notes available. Tap + to add one.</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', paddingHorizontal: 15 },
  noteItem: { backgroundColor: '#fff', padding: 15, marginBottom: 12, borderRadius: 10, elevation: 3 },
  noteTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  noteDate: { fontSize: 12, color: '#999', marginTop: 5 },
  noNotes: { marginTop: 50, textAlign: 'center', fontSize: 16, color: '#777' },
  addButton: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#007bff', width: 55, height: 55, borderRadius: 30, alignItems: 'center', justifyContent: 'center', elevation: 5 },
  addButtonText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
});
