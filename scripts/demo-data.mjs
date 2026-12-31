#!/usr/bin/env node
// Creates two demo users with made-up data for the guide screenshots:
// one in English and one in Spanish. Runs against a LOCAL goals-server only.
//
//   1. Start the local API (goals-server: npm run dev).
//   2. node scripts/demo-data.mjs ../goals-server
//
// Every run deletes the two demo users and creates them again, so the dates
// always end today. The users live at example.com (a reserved domain), their
// email starts verified and their alert emails are off: nothing is mailed.
//
// Nothing here is real: names, amounts and accounts are invented.

import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const serverDir = path.resolve(process.argv[2] || '../goals-server');
const API = process.env.DEMO_API_URL || 'http://localhost:4000/api';
const PASSWORD = process.env.DEMO_PASSWORD || 'DemoGoals2026!';

const require = createRequire(path.join(serverDir, 'package.json'));
require('dotenv').config({ path: path.join(serverDir, '.env'), quiet: true });

// Refuse anything but a local database and a local API.
const LOCAL = ['localhost', '127.0.0.1', '::1'];
const dbHost = process.env.MYSQLHOST || process.env.DB_HOST || 'localhost';
if (!LOCAL.includes(dbHost) || process.env.NODE_ENV === 'production') {
  console.error('Refusing to run: the database is not local.');
  process.exit(1);
}
if (!LOCAL.includes(new URL(API).hostname)) {
  console.error('Refusing to run: the API is not local.');
  process.exit(1);
}

const bcrypt = require('bcrypt');
const { Op } = require('sequelize');
const jwt = require('jsonwebtoken');
const models = await import(
  pathToFileURL(path.join(serverDir, 'src/models/index.js')).href
);
const { sequelize } = await import(
  pathToFileURL(path.join(serverDir, 'src/config/db.js')).href
);
const { User } = models;

// ---------------------------------------------------------------- dates

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = new Date();
today.setHours(12, 0, 0, 0);
const todayIso = iso(today);

/** The date `n` days before today. */
function daysAgo(n) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return iso(d);
}

/** Day `day` of the month `offset` months from now, clamped to its length. */
function dayOf(offset, day) {
  const d = new Date(today.getFullYear(), today.getMonth() + offset, 1, 12);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return iso(d);
}

// ---------------------------------------------------------------- copy

const COPY = {
  en: {
    email: 'demo-en@example.com',
    name: 'Alex Demo',
    checking: 'Checking',
    savings: 'Savings',
    visa: 'Visa',
    master: 'Mastercard',
    tags: { trip: 'Vacation', work: 'Work' },
    cat: {
      salary: 'Salary', freelance: 'Freelance work', rent: 'Rent or mortgage',
      electricity: 'Electricity', internet: 'Internet and phone',
      groceries: 'Groceries', restaurants: 'Restaurants', fuel: 'Fuel',
      streaming: 'Streaming and subscriptions', pharmacy: 'Pharmacy',
      travel: 'Travel', clothing: 'Clothing', toSavings: 'To my savings account',
      cardPayment: 'Card payment', personalCare: 'Personal care',
    },
    tx: {
      salary: 'Monthly salary', freelance: 'Website project', rent: 'Apartment rent',
      electricity: 'Power bill', internet: 'Home internet', groceries: 'Supermarket',
      restaurant: 'Dinner out', lunch: 'Lunch with team', fuel: 'Gas station',
      streaming: 'Video streaming', pharmacy: 'Pharmacy', hotel: 'Beach hotel',
      flight: 'Flight tickets', clothing: 'Winter jacket', toSavings: 'Monthly savings',
      cardPayment: 'Visa payment',
    },
    budgets: { groceries: 'Groceries', eatingOut: 'Eating out', trip: 'Vacation', general: 'Everything else' },
    debts: { lent: 'Loan to Sam', car: 'Car loan', lentTo: 'Sam', carTo: 'Demo Bank' },
    plans: { emergency: 'Emergency fund', laptop: 'New laptop', deposit: 'Monthly deposit' },
    scheduled: { rent: 'Rent', salary: 'Salary', streaming: 'Video streaming', gym: 'Gym' },
    rules: { fuel: 'Gas stations', fuelText: 'gas', streaming: 'Streaming', streamingText: 'streaming' },
    pending: { coffee: 'Corner coffee shop', books: 'Bookstore', taxi: 'Taxi ride' },
    split: { total: 'Big supermarket run', food: 'Food', medicine: 'Medicine' },
  },
  es: {
    email: 'demo-es@example.com',
    name: 'Ana Demo',
    checking: 'Cuenta corriente',
    savings: 'Ahorros',
    visa: 'Visa',
    master: 'Mastercard',
    tags: { trip: 'Vacaciones', work: 'Trabajo' },
    cat: {
      salary: 'Salario', freelance: 'Trabajo independiente', rent: 'Alquiler o hipoteca',
      electricity: 'Luz', internet: 'Internet y teléfono', groceries: 'Supermercado',
      restaurants: 'Restaurantes', fuel: 'Combustible',
      streaming: 'Streaming y suscripciones', pharmacy: 'Farmacia', travel: 'Viajes',
      clothing: 'Ropa', toSavings: 'A mi cuenta de ahorro', cardPayment: 'Pago de tarjeta',
      personalCare: 'Cuidado personal',
    },
    tx: {
      salary: 'Salario del mes', freelance: 'Proyecto web', rent: 'Alquiler del departamento',
      electricity: 'Recibo de luz', internet: 'Internet de casa', groceries: 'Supermercado',
      restaurant: 'Cena fuera', lunch: 'Almuerzo con el equipo', fuel: 'Gasolinera',
      streaming: 'Streaming de video', pharmacy: 'Farmacia', hotel: 'Hotel en la playa',
      flight: 'Pasajes de avión', clothing: 'Chaqueta de invierno', toSavings: 'Ahorro del mes',
      cardPayment: 'Pago de la Visa',
    },
    budgets: { groceries: 'Supermercado', eatingOut: 'Comida fuera', trip: 'Vacaciones', general: 'Todo lo demás' },
    debts: { lent: 'Préstamo a Sam', car: 'Préstamo del auto', lentTo: 'Sam', carTo: 'Banco Demo' },
    plans: { emergency: 'Fondo de emergencia', laptop: 'Laptop nueva', deposit: 'Depósito del mes' },
    scheduled: { rent: 'Alquiler', salary: 'Salario', streaming: 'Streaming de video', gym: 'Gimnasio' },
    rules: { fuel: 'Gasolineras', fuelText: 'gasolin', streaming: 'Streaming', streamingText: 'streaming' },
    pending: { coffee: 'Cafetería de la esquina', books: 'Librería', taxi: 'Viaje en taxi' },
    split: { total: 'Compra grande del súper', food: 'Comida', medicine: 'Medicinas' },
  },
};

// ---------------------------------------------------------------- reset

/** Deletes a demo user and everything they own. Only ever demo emails. */
async function removeUser(email) {
  if (!email.endsWith('@example.com')) throw new Error('Not a demo email');
  const user = await User.findOne({ where: { email } });
  if (!user) return;
  const UserId = user.id;
  const ids = async (Model) =>
    (await Model.findAll({ where: { UserId }, attributes: ['id'] })).map((r) => r.id);
  const {
    Transaction, TransactionTag, SpendingBudget, SpendingBudgetCategory,
    SpendingBudgetTag, Category,
  } = models;

  await sequelize.transaction(async (transaction) => {
    const opts = (where) => ({ where, transaction });
    // Split purchases keep their total in a hidden row the default scope skips.
    const txIds = (
      await Transaction.unscoped().findAll({ where: { UserId }, attributes: ['id'], transaction })
    ).map((r) => r.id);
    if (txIds.length) await TransactionTag.destroy(opts({ TransactionId: txIds }));
    await Transaction.unscoped().destroy(opts({ UserId, splitOfId: { [Op.ne]: null } }));
    await Transaction.unscoped().destroy(opts({ UserId }));
    const budgetIds = await ids(SpendingBudget);
    if (budgetIds.length) {
      await SpendingBudgetCategory.destroy(opts({ SpendingBudgetId: budgetIds }));
      await SpendingBudgetTag.destroy(opts({ SpendingBudgetId: budgetIds }));
    }
    const order = [
      'SpendingBudgetAlert', 'SpendingBudget', 'BudgetAlertLog', 'Transaction',
      'DebtPayment', 'Debt', 'ScheduledPayment', 'SavingsContribution', 'SavingsPlan',
      'Budget', 'NetWorthSnapshot', 'PortfolioSnapshot', 'CategoryRule', 'Tag',
    ];
    for (const name of order) {
      const Model = models[name];
      if (Model?.getAttributes().UserId) await Model.destroy(opts({ UserId }));
    }
    // Subcategories before their parents.
    await Category.destroy(opts({ UserId, parentId: { [Op.ne]: null } }));
    await Category.destroy(opts({ UserId }));
    for (const name of ['Card', 'Account', 'Notification', 'UserBlock']) {
      const Model = models[name];
      if (Model?.getAttributes().UserId) await Model.destroy(opts({ UserId }));
    }
    await user.destroy({ transaction });
  });
}

// ---------------------------------------------------------------- API

function client(token) {
  return async (method, url, body) => {
    const res = await fetch(API + url, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${url} → ${res.status} ${text.slice(0, 200)}`);
    return text ? JSON.parse(text) : null;
  };
}

// ---------------------------------------------------------------- seed

async function seed(lang) {
  const c = COPY[lang];
  await removeUser(c.email);
  const user = await User.create({
    name: c.name,
    email: c.email,
    passwordHash: await bcrypt.hash(PASSWORD, 10),
    isEmailVerified: true,
    language: lang,
    currency: 'USD',
    budgetAlertsEnabled: false,
    monthlySummaryEnabled: false,
  });
  const api = client(jwt.sign({ id: user.id }, process.env.SECRET_KEY, { expiresIn: '1h' }));

  // Accounts and cards
  const checking = await api('POST', '/accounts', { name: c.checking, color: '#059669', initialBalance: 2450 });
  const savings = await api('POST', '/accounts', { name: c.savings, color: '#0e7490', initialBalance: 5000 });
  const visa = await api('POST', '/cards', {
    name: c.visa, color: '#1d4ed8', last4: '4821', creditLimit: 3000, statementDay: 5, dueDay: 25,
  });
  const master = await api('POST', '/cards', {
    name: c.master, color: '#b45309', last4: '1937', creditLimit: 1500, statementDay: 20, dueDay: 10,
  });

  // Categories (the suggested catalog, in the user's language) and tags
  await api('POST', '/categories/suggested');
  const categories = await api('GET', '/categories');
  const cat = {};
  for (const [key, name] of Object.entries(c.cat)) {
    const found = categories.find((x) => x.name === name);
    if (!found) throw new Error(`Category not found: ${name}`);
    cat[key] = found.id;
  }
  const trip = await api('POST', '/tags', { name: c.tags.trip, color: '#0891b2' });
  const work = await api('POST', '/tags', { name: c.tags.work, color: '#7c3aed' });

  // Transactions: three months that end today
  const t = c.tx;
  const txs = [];
  const add = (offset, day, type, description, amount, categoryId, pay, extra = {}) => {
    const date = dayOf(offset, day);
    if (date > todayIso) return;
    txs.push({ type, description, amount, date, categoryId, ...pay, ...extra });
  };
  const acc = (a) => ({ paymentMethod: 'account', accountId: a.id });
  const card = (k) => ({ paymentMethod: 'card', cardId: k.id });
  const cash = { paymentMethod: 'cash' };

  for (const m of [-2, -1, 0]) {
    add(m, 1, 'income', t.salary, 3200, cat.salary, acc(checking));
    add(m, 2, 'expense', t.rent, 1100, cat.rent, acc(checking));
    add(m, 3, 'expense', t.toSavings, 300, cat.toSavings, acc(checking));
    add(m, 3, 'income', t.toSavings, 300, cat.toSavings, acc(savings));
    add(m, 6, 'expense', t.electricity, 78 + m * -6, cat.electricity, acc(checking));
    add(m, 8, 'expense', t.internet, 60, cat.internet, acc(checking));
    add(m, 4, 'expense', t.groceries, 92.4, cat.groceries, card(visa));
    add(m, 11, 'expense', t.groceries, 118.75 - m * 7, cat.groceries, card(visa));
    add(m, 18, 'expense', t.groceries, 64.3, cat.groceries, cash);
    add(m, 26, 'expense', t.groceries, 101.9 + m * 4, cat.groceries, card(visa));
    add(m, 9, 'expense', t.restaurant, 46.5, cat.restaurants, card(master));
    add(m, 21, 'expense', t.lunch, 28.9, cat.restaurants, card(master), { tagIds: [work.id] });
    add(m, 13, 'expense', t.fuel, 44, cat.fuel, card(visa));
    add(m, 27, 'expense', t.fuel, 41.5, cat.fuel, card(visa));
    add(m, 15, 'expense', t.streaming, 15.99, cat.streaming, card(master));
    add(m, 25, 'expense', t.cardPayment, 420, cat.cardPayment, acc(checking));
    add(m, 25, 'income', t.cardPayment, 420, cat.cardPayment, { paymentMethod: 'cash', cardId: visa.id });
  }
  add(-1, 15, 'income', t.freelance, 450, cat.freelance, acc(checking), { tagIds: [work.id] });
  add(0, 15, 'income', t.freelance, 600, cat.freelance, acc(checking), { tagIds: [work.id] });
  add(-2, 19, 'expense', t.pharmacy, 22.4, cat.pharmacy, cash);
  add(-1, 23, 'expense', t.clothing, 129, cat.clothing, card(master));
  add(0, 7, 'expense', t.flight, 280, cat.travel, card(visa), { tagIds: [trip.id] });
  add(0, 20, 'expense', t.hotel, 320, cat.travel, card(visa), { tagIds: [trip.id] });
  add(0, 22, 'expense', t.restaurant, 58.2, cat.restaurants, card(master), { tagIds: [trip.id] });

  txs.sort((a, b) => a.date.localeCompare(b.date));
  for (const tx of txs) await api('POST', '/transactions', tx);

  // Budgets
  const b = c.budgets;
  await api('POST', '/spending-budgets', {
    name: b.groceries, amount: 450, periodType: 'monthly', startDay: 1, rollover: true,
    categoryIds: [cat.groceries],
  });
  await api('POST', '/spending-budgets', {
    name: b.eatingOut, amount: 150, periodType: 'monthly', startDay: 1, categoryIds: [cat.restaurants],
  });
  await api('POST', '/spending-budgets', {
    name: b.trip, amount: 800, periodType: 'quarterly', startDay: 1, tagIds: [trip.id],
  });
  await api('POST', '/spending-budgets', {
    name: b.general, amount: 2000, periodType: 'monthly', startDay: 1, isCatchAll: true,
  });

  // Debts
  const d = c.debts;
  await api('POST', '/debts', {
    name: d.lent, direction: 'owed_to_me', principalAmount: 300, initialPaid: 100,
    startDate: dayOf(-2, 10), dueDate: dayOf(2, 28), counterpartyName: d.lentTo,
  });
  await api('POST', '/debts', {
    name: d.car, direction: 'i_owe', principalAmount: 6000, initialPaid: 2400,
    startDate: dayOf(-2, 1), counterpartyName: d.carTo,
  });

  // A purchase split in two parts, and three expenses left without a
  // category (for the Categorize guide). Their names match no rule.
  const sp = c.split;
  const big = await api('POST', '/transactions', {
    type: 'expense', description: sp.total, amount: 100, date: daysAgo(3),
    categoryId: cat.groceries, ...card(visa),
  });
  await api('PUT', `/transactions/${big.id}/split`, {
    parts: [
      { amount: 78, categoryId: cat.groceries, description: sp.food },
      { amount: 22, categoryId: cat.pharmacy, description: sp.medicine },
    ],
  });
  const p = c.pending;
  await api('POST', '/transactions', { type: 'expense', description: p.coffee, amount: 4.5, date: daysAgo(2), ...cash });
  await api('POST', '/transactions', { type: 'expense', description: p.books, amount: 23.9, date: daysAgo(1), ...card(master) });
  await api('POST', '/transactions', { type: 'expense', description: p.taxi, amount: 18, date: todayIso, ...cash });

  // Category rules, created after the transactions so they change nothing
  const r = c.rules;
  await api('POST', '/rules', {
    name: r.fuel, field: 'description', operator: 'contains', value: r.fuelText, categoryId: cat.fuel,
  });
  await api('POST', '/rules', {
    name: r.streaming, field: 'description', operator: 'contains', value: r.streamingText,
    categoryId: cat.streaming,
  });

  // Savings plans with a few manual contributions
  const pl = c.plans;
  const emergency = await api('POST', '/savings/plans', {
    name: pl.emergency, targetAmount: 6000, initialAmount: 1500, targetDate: dayOf(12, 1),
  });
  for (const m of [-2, -1, 0]) {
    await api('POST', '/savings/contributions', {
      planId: emergency.id, amount: 300, date: dayOf(m, 3), note: pl.deposit,
    });
  }
  const laptop = await api('POST', '/savings/plans', { name: pl.laptop, targetAmount: 1200 });
  await api('POST', '/savings/contributions', { planId: laptop.id, amount: 150, date: dayOf(-1, 16) });
  await api('POST', '/savings/contributions', { planId: laptop.id, amount: 200, date: dayOf(0, 16) });

  // Scheduled payments, all starting next month so none runs now
  const s = c.scheduled;
  const scheduled = (body) => api('POST', '/scheduled-payments', { period: 'monthly', ...body });
  await scheduled({
    name: s.salary, type: 'income', amount: 3200, CategoryId: cat.salary, startDate: dayOf(1, 1),
    paymentMethod: 'account', AccountId: checking.id,
  });
  await scheduled({
    name: s.rent, type: 'expense', amount: 1100, CategoryId: cat.rent, startDate: dayOf(1, 2),
    paymentMethod: 'account', AccountId: checking.id,
  });
  await scheduled({
    name: s.streaming, type: 'expense', amount: 15.99, CategoryId: cat.streaming, startDate: dayOf(1, 15),
    paymentMethod: 'card', CardId: master.id,
  });
  const gym = await scheduled({
    name: s.gym, type: 'expense', amount: 35, CategoryId: cat.personalCare, startDate: dayOf(1, 10),
    paymentMethod: 'cash',
  });
  await api('PUT', `/scheduled-payments/${gym.id}`, { status: 'paused' });

  return { email: c.email, transactions: txs.length + 4 };
}

try {
  for (const lang of ['en', 'es']) {
    const { email, transactions } = await seed(lang);
    console.log(`${lang}: ${email} with ${transactions} transactions`);
  }
  console.log('Done. Sign in at http://localhost:5173 with the password in DEMO_PASSWORD (default in this file).');
} finally {
  await sequelize.close();
}
