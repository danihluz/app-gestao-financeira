import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function formatarNome(nome) {
  const nomeLimpo = nome.trim();

  return nomeLimpo
    .split(' ')
    .filter((parte) => parte.length > 0)
    .map(
      (parte) =>
        parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase()
    )
    .join(' ');
}

function Login({ navigation }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');

  function entrarHandler() {
    const nomeLimpo = nome.trim();
    const senhaLimpa = senha.trim();

    if (!nomeLimpo) {
      Alert.alert('Campo obrigatório', 'Digite seu nome.');
      return;
    }

    if (nomeLimpo.length < 3) {
      Alert.alert(
        'Nome inválido',
        'O nome precisa ter pelo menos 3 caracteres.'
      );
      return;
    }

    if (!senhaLimpa) {
      Alert.alert('Campo obrigatório', 'Digite sua senha.');
      return;
    }

    if (senhaLimpa.length < 6) {
      Alert.alert(
        'Senha inválida',
        'A senha precisa ter pelo menos 6 caracteres.'
      );
      return;
    }

    const nomeFormatado = formatarNome(nomeLimpo);

    navigation.replace('Despesas', {
      usuario: nomeFormatado,
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="wallet-outline" size={36} color="#ffffff" />
          </View>
        </View>

        <Text style={styles.titulo}>Gestão Financeira</Text>
        <Text style={styles.subtitulo}>
          Acesse sua conta para acompanhar suas fin
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nome</Text>
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={20} color="#72806b" />
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              placeholderTextColor="#6b7280"
              value={nome}
              onChangeText={setNome}
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Senha</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#6b7280" />
            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#6b7280"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
          onPress={entrarHandler}
        >
          <Text style={styles.botaoTexto}>Entrar</Text>
        </Pressable>

        <Text style={styles.info}>
          Informe seu nome e uma senha com pelo menos 6 caracteres.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 18,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 28,
    lineHeight: 21,
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    color: '#374151',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  botao: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoPressionado: {
    opacity: 0.85,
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
    lineHeight: 18,
  },
});