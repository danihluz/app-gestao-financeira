import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MESES = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
];

function FiltroMesAno({ mes, ano, onMesAnterior, onMesProximo }) {
  return (
    <View style={styles.container}>
      <Pressable style={styles.botao} onPress={onMesAnterior}>
        <Ionicons name="chevron-back" size={22} color="#ffffff" />
      </Pressable>

      <View style={styles.periodo}>
        <Text style={styles.label}>Período</Text>
        <Text style={styles.mesAno}>
          {MESES[mes]} {ano}
        </Text>
      </View>

      <Pressable style={styles.botao} onPress={onMesProximo}>
        <Ionicons name="chevron-forward" size={22} color="#ffffff" />
      </Pressable>
    </View>
  );
}

export default FiltroMesAno;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 8,
    padding: 14,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  botao: {
    backgroundColor: '#2563eb',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodo: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  mesAno: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#112722',
  },
});