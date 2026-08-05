import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [turma, setTurma] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>SENAI</Text>
        <Text style={styles.curso}>Desenvolvimento de Sistemas</Text>
        <Text style={styles.subtitulo}>Aprendendo React Native</Text>

        <Text style={styles.label}>Aluno(a):</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Turma:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua turma"
          value={turma}
          onChangeText={setTurma}
        />

        <Text style={styles.info}>Aluno(a): {nome}</Text>
        <Text style={styles.info}>Turma: {turma}</Text>

        <Text style={styles.frase}>
          "Programar é transformar ideias em soluções."
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D6E4F0',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B4F72',
    marginBottom: 4,
  },
  curso: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2874A6',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#000000',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#AAB7B8',
    borderRadius: 8,
    padding: 8,
    marginTop: 4,
    marginBottom: 8,
    backgroundColor: '#F9F9F9',
  },
  info: {
    fontSize: 14,
    color: '#000000',
    marginTop: 4,
  },
  frase: {
    marginTop: 20,
    fontSize: 13,
    fontStyle: 'italic',
    color: '#A93226',
    textAlign: 'center',
  },
});