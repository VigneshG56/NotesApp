import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

export default function AddNoteScreen({ route, navigation }) {
  const editingNote = route.params?.note || null;
  const isEdit = route.params?.isEdit || false;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (isEdit && editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
    }
  }, [isEdit, editingNote]);

  const saveNote = async () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle && !trimmedContent) {
      Alert.alert('Empty Note', 'Please enter a title or content before saving.');
      return;
    }

    const newNote = {
      id: isEdit ? editingNote.id : uuid.v4(),
      title: trimmedTitle,
      content: trimmedContent,
      date: new Date().toLocaleString(),
    };

    try {
      const storedNotes = await AsyncStorage.getItem('notes');
      let notesArray = storedNotes ? JSON.parse(storedNotes) : [];

      let updatedNotes;
      if (isEdit) {
        updatedNotes = notesArray.map((n) =>
          n.id === editingNote.id ? newNote : n
        );
      } else {
        updatedNotes = [newNote, ...notesArray];
      }

      await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
      navigation.goBack();
    } catch (error) {
      console.error('Error saving note:', error);
      Alert.alert('Error', 'Could not save the note.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{isEdit ? 'Edit Note' : 'Add Note'}</Text>

      <TextInput
        style={styles.input}
        placeholder="Note Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Note Content"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TouchableOpacity style={styles.saveButton} onPress={saveNote}>
        <Text style={styles.saveButtonText}>
          {isEdit ? 'Update Note' : 'Save Note'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15, fontSize: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  saveButton: { backgroundColor: '#0077cc', paddingVertical: 12, borderRadius: 8 },
  saveButtonText: { color: '#fff', textAlign: 'center', fontSize: 18 },
});
