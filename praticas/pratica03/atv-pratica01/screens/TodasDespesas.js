import { useState } from 'react';
import {
  View,
  StyleSheet,
  Modal,
  Text,
  Pressable,
  Alert,
} from 'react-native';

import DespesaSaida from '../components/despesa/DespesaSaida';
import FiltroMesAno from '../components/FiltroMesAno';

function TodasDespesas({ navigation, transacoes = [], onExcluirTransacao }) {
  const hoje = new Date();

  const [mesSelecionado, setMesSelecionado] = useState(hoje.getMonth());
  const [anoSelecionado, setAnoSelecionado] = useState(hoje.getFullYear());
  const [modalVisivel, setModalVisivel] = useState(false);
  const [despesaSelecionada, setDespesaSelecionada] = useState(null);

  function mesAnteriorHandler() {
    if (mesSelecionado === 0) {
      setMesSelecionado(11);
      setAnoSelecionado((anoAtual) => anoAtual - 1);
    } else {
      setMesSelecionado((mesAtual) => mesAtual - 1);
    }
  }

  function mesProximoHandler() {
    if (mesSelecionado === 11) {
      setMesSelecionado(0);
      setAnoSelecionado((anoAtual) => anoAtual + 1);
    } else {
      setMesSelecionado((mesAtual) => mesAtual + 1);
    }
  }

  function abrirModalHandler(despesa) {
    setDespesaSelecionada(despesa);
    setModalVisivel(true);
  }

  function fecharModalHandler() {
    setModalVisivel(false);
    setDespesaSelecionada(null);
  }

  function editarHandler() {
    setModalVisivel(false);

    navigation.navigate('GerenciarDespesa', {
      despesa: despesaSelecionada,
    });
  }

  function excluirHandler() {
    if (!despesaSelecionada) {
      return;
    }

    onExcluirTransacao(despesaSelecionada.id);

    fecharModalHandler();

    Alert.alert('Sucesso', 'Transação excluída com sucesso.');
  }

  const transacoesFiltradas = transacoes.filter((transacao) => {
    return (
      transacao.data.getMonth() === mesSelecionado &&
      transacao.data.getFullYear() === anoSelecionado
    );
  });

  return (
    <View style={styles.container}>
      <FiltroMesAno
        mes={mesSelecionado}
        ano={anoSelecionado}
        onMesAnterior={mesAnteriorHandler}
        onMesProximo={mesProximoHandler}
      />

      <DespesaSaida
        despesas={transacoesFiltradas}
        periodo="Total do mês"
        onLongPressDespesa={abrirModalHandler}
      />

      <Modal visible={modalVisivel} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitulo}>Opções da transação</Text>

            <Text style={styles.modalDescricao}>
              {despesaSelecionada?.descricao}
            </Text>

            <Pressable style={styles.botaoEditar} onPress={editarHandler}>
              <Text style={styles.botaoTexto}>Editar</Text>
            </Pressable>

            <Pressable style={styles.botaoExcluir} onPress={excluirHandler}>
              <Text style={styles.botaoTexto}>Excluir</Text>
            </Pressable>

            <Pressable style={styles.botaoCancelar} onPress={fecharModalHandler}>
              <Text style={styles.cancelarTexto}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default TodasDespesas;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1f2937',
  },
  modalDescricao: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 20,
  },
  botaoEditar: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoExcluir: {
    backgroundColor: '#ef4444',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoCancelar: {
    backgroundColor: '#e5e7eb',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelarTexto: {
    color: '#1f2937',
    fontWeight: 'bold',
    fontSize: 16,
  },
});