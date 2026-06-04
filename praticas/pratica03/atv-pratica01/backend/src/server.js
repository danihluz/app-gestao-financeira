const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { z } = require('zod');
const { randomUUID } = require('crypto');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let categories = [
  {
    id: randomUUID(),
    name: 'income',
    displayName: 'Receita',
    icon: 'trending-up',
    background: '#CFFAFE',
    isIncome: true,
    isDefault: true,
  },
  {
    id: randomUUID(),
    name: 'food',
    displayName: 'Alimentação',
    icon: 'fast-food',
    background: '#FED7AA',
    isIncome: false,
    isDefault: true,
  },
  {
    id: randomUUID(),
    name: 'transport',
    displayName: 'Transporte',
    icon: 'car',
    background: '#DBEAFE',
    isIncome: false,
    isDefault: true,
  },
  {
    id: randomUUID(),
    name: 'home',
    displayName: 'Moradia',
    icon: 'home',
    background: '#E9D5FF',
    isIncome: false,
    isDefault: true,
  },
  {
    id: randomUUID(),
    name: 'leisure',
    displayName: 'Lazer',
    icon: 'game-controller',
    background: '#FBCFE8',
    isIncome: false,
    isDefault: true,
  },
];

let transactions = [];

const categorySchema = z.object({
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres'),
  displayName: z.string().min(2, 'O nome de exibição é obrigatório'),
  icon: z.string().min(1, 'O ícone é obrigatório'),
  background: z.string().min(1, 'A cor de fundo é obrigatória'),
  isIncome: z.boolean(),
});

const updateCategorySchema = z.object({
  name: z.string().min(2).optional(),
  displayName: z.string().min(2).optional(),
  icon: z.string().min(1).optional(),
  background: z.string().min(1).optional(),
  isIncome: z.boolean().optional(),
});

const transactionSchema = z.object({
  description: z.string().min(1, 'A descrição é obrigatória'),
  value: z.number().positive('O valor deve ser maior que zero'),
  date: z.string().min(1, 'A data é obrigatória'),
  categoryId: z.string().min(1, 'A categoria é obrigatória'),
});

function findCategoryById(categoryId) {
  return categories.find((category) => category.id === categoryId);
}

function formatZodError(error) {
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
}

app.get('/', (req, res) => {
  return res.json({
    ok: true,
    name: 'gestao-financeira-api',
  });
});

app.get('/categories', (req, res) => {
  return res.json(categories);
});

app.post('/categories', (req, res) => {
  const validation = categorySchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: formatZodError(validation.error),
    });
  }

  const categoryAlreadyExists = categories.some(
    (category) => category.name === validation.data.name
  );

  if (categoryAlreadyExists) {
    return res.status(400).json({
      error: 'Categoria já existe',
    });
  }

  const newCategory = {
    id: randomUUID(),
    ...validation.data,
    isDefault: false,
  };

  categories.push(newCategory);

  return res.status(201).json(newCategory);
});

app.put('/categories/:id', (req, res) => {
  const { id } = req.params;

  const categoryIndex = categories.findIndex((category) => category.id === id);

  if (categoryIndex === -1) {
    return res.status(404).json({
      error: 'Categoria não encontrada',
    });
  }

  const validation = updateCategorySchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: formatZodError(validation.error),
    });
  }

  categories[categoryIndex] = {
    ...categories[categoryIndex],
    ...validation.data,
  };

  return res.json(categories[categoryIndex]);
});

app.delete('/categories/:id', (req, res) => {
  const { id } = req.params;

  const category = categories.find((item) => item.id === id);

  if (!category) {
    return res.status(404).json({
      error: 'Categoria não encontrada',
    });
  }

  if (category.isDefault) {
    return res.status(400).json({
      error: 'Categorias padrão não podem ser excluídas',
    });
  }

  const hasTransactions = transactions.some(
    (transaction) => transaction.categoryId === id
  );

  if (hasTransactions) {
    return res.status(400).json({
      error: 'Não é possível excluir categoria com transações vinculadas',
    });
  }

  categories = categories.filter((item) => item.id !== id);

  return res.status(204).send();
});

app.get('/transactions', (req, res) => {
  const transactionsWithCategory = transactions.map((transaction) => ({
    ...transaction,
    category: findCategoryById(transaction.categoryId),
  }));

  return res.json(transactionsWithCategory);
});

app.post('/transactions', (req, res) => {
  const validation = transactionSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: formatZodError(validation.error),
    });
  }

  const category = findCategoryById(validation.data.categoryId);

  if (!category) {
    return res.status(400).json({
      error: 'Categoria não encontrada',
    });
  }

  const newTransaction = {
    id: randomUUID(),
    ...validation.data,
    createdAt: new Date().toISOString(),
  };

  transactions.push(newTransaction);

  return res.status(201).json({
    ...newTransaction,
    category,
  });
});

app.delete('/transactions/:id', (req, res) => {
  const { id } = req.params;

  const transactionExists = transactions.some(
    (transaction) => transaction.id === id
  );

  if (!transactionExists) {
    return res.status(404).json({
      error: 'Transação não encontrada',
    });
  }

  transactions = transactions.filter((transaction) => transaction.id !== id);

  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});