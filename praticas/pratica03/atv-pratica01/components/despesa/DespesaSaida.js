import { View } from 'react-native';
import DespesaSumario from './DespesaSumario';
import DespesaLista from './DespesaLista';

function DespesaSaida({ despesas, periodo, onLongPressDespesa }) {
  return (
    <View>
      <DespesaSumario despesas={despesas} periodo={periodo} />
      <DespesaLista
        despesas={despesas}
        onLongPressDespesa={onLongPressDespesa}
      />
    </View>
  );
}

export default DespesaSaida;