import { View, Text, StyleSheet } from 'react-native';

function DespesaSumario({ despesas, periodo }) {
  const receitas = despesas
    .filter((item) => item.tipo === 'receita')
    .reduce((total, item) => total + item.valor, 0);

  const despesasTotal = despesas
    .filter((item) => item.tipo === 'despesa')
    .reduce((total, item) => total + item.valor, 0);

  const saldo = receitas - despesasTotal;

  return (
    <View style={styles.container}>
      <Text style={styles.periodo}>{periodo}</Text>

      <View style={styles.valoresContainer}>
        <View style={styles.valorBox}>
          <Text style={styles.label}>Receitas</Text>
          <Text style={styles.receita}>R$ {receitas.toFixed(2)}</Text>
        </View>

        <View style={styles.valorBox}>
          <Text style={styles.label}>Despesas</Text>
          <Text style={styles.despesa}>R$ {despesasTotal.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.saldoBox}>
        <View>
          <Text style={styles.saldoLabel}>Saldo do período</Text>
          <Text style={styles.saldoDescricao}>
            Resultado entre receitas e despesas
          </Text>
        </View>

        <Text style={[styles.saldoValor, saldo < 0 && styles.saldoNegativo]}>
          R$ {saldo.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}

export default DespesaSumario;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  periodo: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 14,
  },
  valoresContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  valorBox: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  label: {
    color: '#6b7280',
    fontSize: 13,
    marginBottom: 4,
  },
  receita: {
    color: '#16a34a',
    fontSize: 18,
    fontWeight: 'bold',
  },
  despesa: {
    color: '#ef4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  saldoBox: {
    backgroundColor: '#f3f4f6',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  saldoLabel: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
  saldoDescricao: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 2,
  },
  saldoValor: {
    color: '#16a34a',
    fontSize: 20,
    fontWeight: 'bold',
  },
  saldoNegativo: {
    color: '#ef4444',
  },
});