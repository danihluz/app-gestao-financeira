import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import FiltroMesAno from '../components/FiltroMesAno';
import GraficoResumo from '../components/GraficoResumo';
import DespesaSumario from '../components/despesa/DespesaSumario';

function DespesaRecentes({ usuario, transacoes }) {
  const hoje = new Date();

  const [mesSelecionado, setMesSelecionado] = useState(hoje.getMonth());
  const [anoSelecionado, setAnoSelecionado] = useState(hoje.getFullYear());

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

  const transacoesFiltradas = transacoes.filter((item) => {
    return (
      item.data.getMonth() === mesSelecionado &&
      item.data.getFullYear() === anoSelecionado
    );
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.boasVindas}>Olá, {usuario}!</Text>
      <Text style={styles.subtitulo}>Bem-vindo à sua gestão financeira.</Text>

      <FiltroMesAno
        mes={mesSelecionado}
        ano={anoSelecionado}
        onMesAnterior={mesAnteriorHandler}
        onMesProximo={mesProximoHandler}
      />

      <GraficoResumo dados={transacoesFiltradas} />

      <DespesaSumario
        despesas={transacoesFiltradas}
        periodo="Resumo do mês"
      />
    </ScrollView>
  );
}

export default DespesaRecentes;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  boasVindas: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
    marginHorizontal: 16,
    color: '#111827',
  },
  subtitulo: {
    fontSize: 14,
    color: '#6b7280',
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
  },
});