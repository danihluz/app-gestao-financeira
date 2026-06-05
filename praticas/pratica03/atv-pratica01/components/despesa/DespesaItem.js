import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function getDataFormatada(data) {
  return (
    data.getDate().toString().padStart(2, '0') +
    '/' +
    (data.getMonth() + 1).toString().padStart(2, '0') +
    '/' +
    data.getFullYear()
  );
}

function DespesaItem({ item, onLongPress }) {
  const isReceita = item.tipo === 'receita';

  return (
    <Pressable
      onLongPress={() => onLongPress && onLongPress(item)}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <View style={styles.itemContainer}>
        <View
          style={[
            styles.iconBox,
            isReceita ? styles.iconReceita : styles.iconDespesa,
          ]}
        >
          <Ionicons
            name={isReceita ? 'trending-up' : 'trending-down'}
            size={22}
            color="#ffffff"
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.descricao}>{item.descricao}</Text>
          <Text style={styles.categoria}>{item.categoria}</Text>
          <Text style={styles.data}>{getDataFormatada(item.data)}</Text>
        </View>

        <View style={styles.valorContainer}>
          <Text style={[styles.valor, isReceita ? styles.receita : styles.despesa]}>
            {isReceita ? '+' : '-'} R$ {item.valor.toFixed(2)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default DespesaItem;

const styles = StyleSheet.create({
  pressable: {
    marginHorizontal: 12,
    marginVertical: 6,
  },
  pressed: {
    opacity: 0.75,
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconReceita: {
    backgroundColor: '#22c55e',
  },
  iconDespesa: {
    backgroundColor: '#ef4444',
  },
  infoContainer: {
    flex: 1,
  },
  descricao: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  categoria: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 2,
  },
  data: {
    fontSize: 12,
    color: '#9ca3af',
  },
  valorContainer: {
    alignItems: 'flex-end',
  },
  valor: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  receita: {
    color: '#22c55e',
  },
  despesa: {
    color: '#ef4444',
  },
});