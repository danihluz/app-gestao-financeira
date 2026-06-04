import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

function Login({ navigation }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');

  function entrarHandler() {
        if (nome.trim().toLowerCase() !== 'marcelo' || senha !== '1234') {
            Alert.alert('Acesso negado', 'Nome ou senha incorretos.');
            return;
        }
        
        const nomeFormatado =
            nome.trim().charAt(0).toUpperCase() + nome.trim().slice(1).toLowerCase();
            navigation.replace('Despesas', {
            usuario: nomeFormatado,
        });
    }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gestão Financeira</Text>
      <Text style={styles.subtitulo}>Entre para acessar sua conta</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          value={nome}
          onChangeText={setNome}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />
      </View>

      <Pressable style={styles.botao} onPress={entrarHandler}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </Pressable>

      <Text style={styles.info}>
        Use nome: marcelo e senha: 1234
      </Text>
    </View>
  );
}

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#374151',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  info: {
    marginTop: 18,
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
  },
});