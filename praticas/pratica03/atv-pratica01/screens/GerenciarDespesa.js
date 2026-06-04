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
  const [tipo, setTipo] = useState(despesaEditando?.tipo || 'despesa');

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

    onSalvarTransacao({
      id: despesaEditando?.id,
      descricao,
      valor: Number(valor),
      data,
      categoria: categoria.trim(),
      tipo,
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
      <View style={styles.tipoContainer}>
        <Pressable
          style={[
            styles.tipoBotao,
            tipo === 'despesa' && styles.tipoSelecionado,
          ]}
          onPress={() => setTipo('despesa')}
        >
          <Text
            style={[
              styles.tipoTexto,
              tipo === 'despesa' && styles.tipoTextoSelecionado,
            ]}
          >
            Despesa
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tipoBotao,
            tipo === 'receita' && styles.tipoSelecionado,
          ]}
          onPress={() => setTipo('receita')}
        >
          <Text
            style={[
              styles.tipoTexto,
              tipo === 'receita' && styles.tipoTextoSelecionado,
            ]}
          >
            Receita
          </Text>
        </Pressable>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          maxLength={30}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Ex: mercado, salário, transporte"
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
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Categoria</Text>
        <TextInput
          style={styles.input}
          value={categoria}
          onChangeText={setCategoria}
          placeholder="Ex: Alimentação, Moradia, Saúde"
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasContainer}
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
          <Text>{data.toLocaleDateString('pt-BR')}</Text>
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
    </View>
  );
}

export default GerenciarDespesa;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
  },
  tipoContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tipoBotao: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2563eb',
    alignItems: 'center',
  },
  tipoSelecionado: {
    backgroundColor: '#2563eb',
  },
  tipoTexto: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  tipoTextoSelecionado: {
    color: 'white',
  },
  inputContainer: {
    marginHorizontal: 4,
    marginVertical: 10,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
  },
  categoriasContainer: {
    marginHorizontal: 4,
    marginBottom: 12,
  },
  categoriaBotao: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 20,
    marginRight: 8,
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
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});