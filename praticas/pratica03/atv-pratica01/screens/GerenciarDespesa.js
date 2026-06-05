import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';

function GerenciarDespesa({
  navigation,
  route,
  onSalvarTransacao,
  categorias = [],
  onAdicionarCategoria,
}) {
  const despesaEditando = route.params?.despesa;

  const [data, setData] = useState(despesaEditando?.data || new Date());
  const [valor, setValor] = useState(
    despesaEditando ? String(despesaEditando.valor) : ''
  );
  const [descricao, setDescricao] = useState(despesaEditando?.descricao || '');
  const [categoria, setCategoria] = useState(despesaEditando?.categoria || '');

  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || data;
    setShowPicker(false);
    setData(currentDate);
  };

  const handleChangeValor = (text) => {
    const cleanText = text.replace(',', '.');
    const match = cleanText.match(/^\d*\.?\d{0,2}$/);

    if (match) {
      setValor(cleanText);
    }
  };

  function definirTipoPelaCategoria(nomeCategoria) {
    return nomeCategoria.trim().toLowerCase() === 'receita'
      ? 'receita'
      : 'despesa';
  }

  function salvarHandler() {
    if (!descricao.trim()) {
      Alert.alert('Campo obrigatório', 'Digite a descrição da transação.');
      return;
    }

    if (!valor || Number(valor) <= 0) {
      Alert.alert('Valor inválido', 'Digite um valor maior que zero.');
      return;
    }

    if (!categoria.trim()) {
      Alert.alert('Campo obrigatório', 'Digite uma categoria.');
      return;
    }

    if (onAdicionarCategoria) {
      onAdicionarCategoria(categoria);
    }

    const categoriaFormatada = categoria.trim();
    const tipoCalculado = definirTipoPelaCategoria(categoriaFormatada);

    onSalvarTransacao({
      id: despesaEditando?.id,
      descricao: descricao.trim(),
      valor: Number(valor),
      data,
      categoria: categoriaFormatada,
      tipo: tipoCalculado,
    });

    Alert.alert(
      'Sucesso',
      despesaEditando
        ? 'Transação atualizada com sucesso!'
        : 'Transação salva com sucesso!'
    );

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.descricaoTopo}>
        Preencha os dados da transação e escolha uma categoria.
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          maxLength={30}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Ex: mercado, salário, transporte"
          placeholderTextColor="#6b7280"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Valor</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          value={valor}
          onChangeText={handleChangeValor}
          placeholder="Ex: 100.50"
          placeholderTextColor="#6b7280"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Categoria</Text>
        <TextInput
          style={styles.input}
          value={categoria}
          onChangeText={setCategoria}
          placeholder="Ex: Alimentação, Moradia, Saúde"
          placeholderTextColor="#6b7280"
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasContainer}
        contentContainerStyle={styles.categoriasContent}
      >
        {categorias.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoriaBotao,
              categoria === item && styles.categoriaSelecionada,
            ]}
            onPress={() => setCategoria(item)}
          >
            <Text
              style={[
                styles.categoriaTexto,
                categoria === item && styles.categoriaTextoSelecionada,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Data</Text>

        <Pressable onPress={() => setShowPicker(true)} style={styles.input}>
          <Text style={styles.dataTexto}>{data.toLocaleDateString('pt-BR')}</Text>
        </Pressable>

        {showPicker && (
          <DateTimePicker
            value={data}
            mode="date"
            display="default"
            onChange={onChange}
          />
        )}
      </View>

      <Pressable style={styles.botaoSalvar} onPress={salvarHandler}>
        <Text style={styles.botaoTexto}>
          {despesaEditando ? 'Atualizar transação' : 'Salvar transação'}
        </Text>
      </Pressable>

      <Text style={styles.observacao}>
        Transações na categoria Receita entram como entrada. As demais categorias
        entram como despesa.
      </Text>
    </View>
  );
}

export default GerenciarDespesa;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
  },
  descricaoTopo: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 18,
    lineHeight: 20,
  },
  inputContainer: {
    marginHorizontal: 4,
    marginVertical: 10,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
    fontWeight: 'bold',
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 12,
    borderRadius: 12,
    color: '#111827',
    backgroundColor: '#ffffff',
    fontSize: 15,
  },
  dataTexto: {
    color: '#111827',
    fontSize: 15,
  },
  categoriasContainer: {
    marginHorizontal: 4,
    marginBottom: 18,
    maxHeight: 44,
  },
  categoriasContent: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  categoriaBotao: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#e5e7eb',
    borderRadius: 20,
    marginRight: 8,
    height: 38,
    justifyContent: 'center',
  },
  categoriaSelecionada: {
    backgroundColor: '#2563eb',
  },
  categoriaTexto: {
    color: '#1f2937',
    fontWeight: '600',
  },
  categoriaTextoSelecionada: {
    color: '#ffffff',
  },
  botaoSalvar: {
    marginTop: 24,
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  observacao: {
    marginTop: 14,
    color: '#6b7280',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
  },
});