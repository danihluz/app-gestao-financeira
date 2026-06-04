import { FlatList } from 'react-native';
import DespesaItem from './DespesaItem';

function DespesaLista({ despesas, onLongPressDespesa }) {
  function renderDespesaItem(itemData) {
    return (
      <DespesaItem
        item={itemData.item}
        onLongPress={onLongPressDespesa}
      />
    );
  }

  return (
    <FlatList
      data={despesas}
      renderItem={renderDespesaItem}
      keyExtractor={(item) => item.id}
    />
  );
}

export default DespesaLista;