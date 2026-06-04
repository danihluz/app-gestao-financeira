import { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import Login from './screens/Login';
import GerenciarDespesa from './screens/GerenciarDespesa';
import DespesaRecentes from './screens/DespesaRecentes';
import TodasDespesas from './screens/TodasDespesas';
import IconButton from './components/IconButton';
import { CATEGORIAS_INICIAIS } from './data/categorias';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TRANSACOES_INICIAIS = [
  {
    id: '1',
    descricao: 'Conta de Luz',
    valor: 100.99,
    data: new Date(),
    tipo: 'despesa',
    categoria: 'Moradia',
  },
  {
    id: '2',
    descricao: 'Salário',
    valor: 3500.5,
    data: new Date(),
    tipo: 'receita',
    categoria: 'Renda',
  },
];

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
  const [transacoes, setTransacoes] = useState(TRANSACOES_INICIAIS);
  const [categorias, setCategorias] = useState(CATEGORIAS_INICIAIS);

  function salvarTransacaoHandler(transacao) {
    if (transacao.id) {
      setTransacoes((transacoesAtuais) =>
        transacoesAtuais.map((item) =>
          item.id === transacao.id ? transacao : item
        )
      );
    } else {
      setTransacoes((transacoesAtuais) => [
        ...transacoesAtuais,
        {
          ...transacao,
          id: new Date().toString(),
        },
      ]);
    }
  }

  function excluirTransacaoHandler(id) {
    setTransacoes((transacoesAtuais) =>
      transacoesAtuais.filter((transacao) => transacao.id !== id)
    );
  }

  function adicionarCategoriaHandler(novaCategoria) {
    const categoriaFormatada = novaCategoria.trim();

    if (!categoriaFormatada) {
      return;
    }

    const categoriaExiste = categorias.some(
      (categoria) =>
        categoria.toLowerCase() === categoriaFormatada.toLowerCase()
    );

    if (!categoriaExiste) {
      setCategorias((categoriasAtuais) => [
        ...categoriasAtuais,
        categoriaFormatada,
      ]);
    }
  }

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
              categorias={categorias}
              onAdicionarCategoria={adicionarCategoriaHandler}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}