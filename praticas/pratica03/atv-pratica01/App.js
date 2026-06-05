import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import Login from './screens/Login';
import GerenciarDespesa from './screens/GerenciarDespesa';
import DespesaRecentes from './screens/DespesaRecentes';
import TodasDespesas from './screens/TodasDespesas';
import IconButton from './components/IconButton';

import {
  listarCategorias,
  listarTransacoes,
  criarCategoria,
  criarTransacao,
  atualizarTransacao,
  excluirTransacao,
} from './services/api';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function converterTransacaoApi(transacao) {
  return {
    id: transacao.id,
    descricao: transacao.description,
    valor: transacao.value,
    data: new Date(transacao.date),
    tipo: transacao.category?.isIncome ? 'receita' : 'despesa',
    categoria: transacao.category?.displayName || 'Sem categoria',
    categoryId: transacao.categoryId,
  };
}

function formatarDataParaApi(data) {
  return data.toISOString().split('T')[0];
}

function criarNomeCategoria(nome) {
  return nome
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
}

function BottonTabScreen({ route, transacoes, onExcluirTransacao }) {
  const usuario = route.params?.usuario || 'Usuário';

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="DespesasRecentes"
        options={{
          title: 'Resumo',
          tabBarLabel: 'Resumo',
          tabBarLabelStyle: { fontSize: 12 },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pie-chart" size={size} color={color} />
          ),
          headerRight: ({ tintColor }) => (
            <IconButton icon="add" size={24} color={tintColor} />
          ),
        }}
      >
        {(props) => (
          <DespesaRecentes
            {...props}
            usuario={usuario}
            transacoes={transacoes}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="TodasDespesas"
        options={{
          title: 'Todas as Transações',
          tabBarLabel: 'Todas',
          tabBarLabelStyle: { fontSize: 12 },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
          headerRight: ({ tintColor }) => (
            <IconButton icon="add" size={24} color={tintColor} />
          ),
        }}
      >
        {(props) => (
          <TodasDespesas
            {...props}
            transacoes={transacoes}
            onExcluirTransacao={onExcluirTransacao}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [transacoes, setTransacoes] = useState([]);
  const [categorias, setCategorias] = useState([]);

  async function carregarDados() {
    try {
      const categoriasApi = await listarCategorias();
      const transacoesApi = await listarTransacoes();

      setCategorias(categoriasApi);
      setTransacoes(transacoesApi.map(converterTransacaoApi));
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível carregar os dados da API. Verifique se o backend está rodando.'
      );
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function obterOuCriarCategoria(nomeCategoria, tipo) {
    const categoriaExistente = categorias.find(
      (categoria) =>
        categoria.displayName.toLowerCase() ===
        nomeCategoria.trim().toLowerCase()
    );

    if (categoriaExistente) {
      return categoriaExistente;
    }

    const novaCategoria = await criarCategoria({
      name: criarNomeCategoria(nomeCategoria),
      displayName: nomeCategoria.trim(),
      icon: tipo === 'receita' ? 'trending-up' : 'pricetag',
      background: tipo === 'receita' ? '#CFFAFE' : '#E5E7EB',
      isIncome: tipo === 'receita',
    });

    setCategorias((categoriasAtuais) => [...categoriasAtuais, novaCategoria]);

    return novaCategoria;
  }

  async function salvarTransacaoHandler(transacao) {
    try {
      const categoria = await obterOuCriarCategoria(
        transacao.categoria,
        transacao.tipo
      );

      const transacaoParaApi = {
        description: transacao.descricao,
        value: transacao.valor,
        date: formatarDataParaApi(transacao.data),
        categoryId: categoria.id,
      };

      if (transacao.id) {
        await atualizarTransacao(transacao.id, transacaoParaApi);
      } else {
        await criarTransacao(transacaoParaApi);
      }

      await carregarDados();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a transação.');
    }
  }

  async function excluirTransacaoHandler(id) {
    try {
      await excluirTransacao(id);
      await carregarDados();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir a transação.');
    }
  }

  function adicionarCategoriaHandler(novaCategoria) {
    const categoriaFormatada = novaCategoria.trim();

    if (!categoriaFormatada) {
      return;
    }

    const categoriaExiste = categorias.some(
      (categoria) =>
        categoria.displayName.toLowerCase() ===
        categoriaFormatada.toLowerCase()
    );

    if (!categoriaExiste) {
      setCategorias((categoriasAtuais) => [
        ...categoriasAtuais,
        {
          id: categoriaFormatada,
          displayName: categoriaFormatada,
        },
      ]);
    }
  }

  const nomesCategorias = categorias.map((categoria) => categoria.displayName);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Despesas"
          options={{ headerShown: false }}
        >
          {(props) => (
            <BottonTabScreen
              {...props}
              transacoes={transacoes}
              onExcluirTransacao={excluirTransacaoHandler}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="GerenciarDespesa"
          options={{
            title: 'Gerenciar Transação',
            headerBackTitleVisible: false,
            headerBackTitle: '',
          }}
        >
          {(props) => (
            <GerenciarDespesa
              {...props}
              onSalvarTransacao={salvarTransacaoHandler}
              categorias={nomesCategorias}
              onAdicionarCategoria={adicionarCategoriaHandler}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}