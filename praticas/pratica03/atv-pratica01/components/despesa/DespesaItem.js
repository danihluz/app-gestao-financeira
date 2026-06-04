import { View, Text, Pressable, StyleSheet } from 'react-native';

function getDataFormatada(data) {
  return (
    data.getDate() +
    '/' +
    (data.getMonth() + 1) +
    '/' +
    data.getFullYear()
  );
}

function DespesaItem({ item, onLongPress }) {
  return (
    <Pressable onLongPress={() => onLongPress && onLongPress(item)}>
      <View style={styles.itemContainer}>
        <View style={styles.itemText}>
          <Text>{getDataFormatada(item.data)}</Text>
        </View>

        <View style={styles.itemText}>
          <Text>{item.descricao}</Text>
          <Text style={styles.categoria}>{item.categoria}</Text>
        </View>

        <View style={styles.itemText}>
          <Text>R$ {item.valor.toFixed(2)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default DespesaItem;

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    padding: 8,
    marginVertical: 5,
    marginHorizontal: 5,
    backgroundColor: 'lightgray',
    flexDirection: 'row',
  },
  itemText: {
    flex: 1,
    padding: 2,
    marginVertical: 2,
    marginHorizontal: 2,
  },
  categoria: {
    fontSize: 12,
    color: '#4b5563',
    marginTop: 2,
  },
});