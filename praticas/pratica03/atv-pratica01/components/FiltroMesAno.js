import { View, Text, Pressable, StyleSheet } from 'react-native';

const MESES = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
];

function FiltroMesAno({ mes, ano, onMesAnterior, onMesProximo }) {
  return (
    <View style={styles.container}>
      <Pressable style={styles.botao} onPress={onMesAnterior}>
        <Text style={styles.botaoTexto}>‹</Text>
      </Pressable>

      <View style={styles.periodo}>
        <Text style={styles.mes}>{MESES[mes]}</Text>
        <Text style={styles.ano}>{ano}</Text>
      </View>

      <Pressable style={styles.botao} onPress={onMesProximo}>
        <Text style={styles.botaoTexto}>›</Text>
      </Pressable>
    </View>
  );
}

export default FiltroMesAno;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    marginTop: 10,
    marginBottom: 8,
    padding: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  botao: {
    backgroundColor: '#2563eb',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoTexto: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  periodo: {
    alignItems: 'center',
  },
  mes: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  ano: {
    fontSize: 13,
    color: '#4b5563',
  },
});