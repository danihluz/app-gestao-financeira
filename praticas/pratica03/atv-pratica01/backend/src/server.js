const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { z } = require('zod');
const { randomUUID } = require('crypto');
const fs = require('fs');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const databasePath = path.join(__dirname, '..', 'database');
const categoriesPath = path.join(databasePath, 'categories.json');
const transactionsPath = path.join(databasePath, 'transactions.json');

const defaultCategories = [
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

function readJson(filePath, fallback) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const parsedContent = JSON.parse(content);

    if (Array.isArray(parsedContent) && parsedContent.length === 0 && filePath === categoriesPath) {
      writeJson(categoriesPath, defaultCategories);
      return defaultCategories;
    }

    return parsedContent;
  } catch (error) {
    writeJson(filePath, fallback);
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function getCategories() {
  return readJson(categoriesPath, defaultCategories);
}

function saveCategories(categories) {
  writeJson(categoriesPath, categories);
}

function getTransactions() {
  return readJson(transactionsPath, []);
}

function saveTransactions(transactions) {
  writeJson(transactionsPath, transactions);
}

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
  const categories = getCategories();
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
  return res.json(getCategories());
});

app.post('/categories', (req, res) => {
  const validation = categorySchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: 'Dados inválidos',
      details: formatZodError(validation.error),
    });
  }

  const categories = getCategories();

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

  const updatedCategories = [...categories, newCategory];
  saveCategories(updatedCategories);

  return res.status(201).json(newCategory);
});

app.put('/categories/:id', (req, res) => {
  const { id } = req.params;
  const categories = getCategories();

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

  saveCategories(categories);

  return res.json(categories[categoryIndex]);
});

app.delete('/categories/:id', (req, res) => {
  const { id } = req.params;

  const categories = getCategories();
  const transactions = getTransactions();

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

  const updatedCategories = categories.filter((item) => item.id !== id);
  saveCategories(updatedCategories);

  return res.status(204).send();
});

app.get('/transactions', (req, res) => {
  const transactions = getTransactions();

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

  const transactions = getTransactions();

  const newTransaction = {
    id: randomUUID(),
    ...validation.data,
    createdAt: new Date().toISOString(),
  };

  saveTransactions([...transactions, newTransaction]);

  return res.status(201).json({
    ...newTransaction,
    category,
  });
});

app.put('/transactions/:id', (req, res) => {
  const { id } = req.params;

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

  const transactions = getTransactions();

  const transactionIndex = transactions.findIndex(
    (transaction) => transaction.id === id
  );

  if (transactionIndex === -1) {
    return res.status(404).json({
      error: 'Transação não encontrada',
    });
  }

  transactions[transactionIndex] = {
    ...transactions[transactionIndex],
    ...validation.data,
  };

  saveTransactions(transactions);

  return res.json({
    ...transactions[transactionIndex],
    category,
  });
});

app.delete('/transactions/:id', (req, res) => {
  const { id } = req.params;

  const transactions = getTransactions();

  const transactionExists = transactions.some(
    (transaction) => transaction.id === id
  );

  if (!transactionExists) {
    return res.status(404).json({
      error: 'Transação não encontrada',
    });
  }

  const updatedTransactions = transactions.filter(
    (transaction) => transaction.id !== id
  );

  saveTransactions(updatedTransactions);

  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});