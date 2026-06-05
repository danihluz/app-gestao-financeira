import { View, Text, StyleSheet } from 'react-native';

function GraficoResumo({ dados }) {
  const total = dados.reduce((soma, item) => soma + item.valor, 0);

  const categorias = dados.reduce((acc, item) => {
    if (item.tipo === 'despesa') {
      acc[item.categoria] = (acc[item.categoria] || 0) + item.valor;
    }
    return acc;
  }, {});

  const categoriasArray = Object.keys(categorias).map((categoria) => ({
    categoria,
    valor: categorias[categoria],
    percentual: total > 0 ? (categorias[categoria] / total) * 100 : 0,
  }));

  if (categoriasArray.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Resumo por categoria</Text>
        <Text style={styles.vazio}>Nenhuma despesa neste período.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Resumo por categoria</Text>

      {categoriasArray.map((item) => (
        <View key={item.categoria} style={styles.item}>
          <View style={styles.linhaTexto}>
            <Text style={styles.categoria}>{item.categoria}</Text>
            <Text style={styles.valor}>R$ {item.valor.toFixed(2)}</Text>
          </View>

          <View style={styles.barraFundo}>
            <View
              style={[
                styles.barraPreenchida,
                { width: `${item.percentual}%` },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

export default GraficoResumo;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    marginVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1f2937',
  },
  vazio: {
    color: '#6b7280',
  },
  item: {
    marginBottom: 12,
  },
  linhaTexto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  categoria: {
    fontWeight: '600',
    color: '#374151',
  },
  valor: {
    color: '#374151',
  },
  barraFundo: {
    height: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barraPreenchida: {
    height: '100%',
    backgroundColor: '#2563eb',
    borderRadius: 999,
  },
});