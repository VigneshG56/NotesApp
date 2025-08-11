import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NoteDetailScreen({ route, navigation }) {
  const { note } = route.params; // note passed from NotesListScreen

  const deleteNote = async () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(note.id);
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting note:', error);
            }
          },
        },
      ]
    );
  };

  const editNote = () => {
    navigation.navigate('AddNote', { note, isEdit: true });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.date}>{note.date}</Text>
      <Text style={styles.content}>{note.content}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.button, styles.editButton]} onPress={editNote}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={deleteNote}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  date: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 20
  },
  content: {
    fontSize: 16,
    lineHeight: 22
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8
  },
  editButton: {
    backgroundColor: '#0077cc'
  },
  deleteButton: {
    backgroundColor: '#cc0000'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16
  }
});
