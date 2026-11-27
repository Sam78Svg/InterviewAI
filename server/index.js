import { randomUUID } from 'node:crypto';
import cors from 'cors';
import express from 'express';
import { MongoClient } from 'mongodb';
import { questionBank } from './questions.js';
import { evaluateWithGemini, sampleFeedback } from './evaluation.js';

const { PORT = 5000, MONGODB_URI, CLIENT_ORIGIN, GEMINI_API_KEY, GEMINI_MODEL, AI_DAILY_LIMIT = '10' } = process.env;
const limit = Number(AI_DAILY_LIMIT);
if (Boolean(GEMINI_API_KEY) !== Boolean(GEMINI_MODEL)) throw new Error('Set both GEMINI_API_KEY and GEMINI_MODEL to enable AI.');
const aiEnabled = Boolean(GEMINI_API_KEY);
if (!Number.isSafeInteger(limit) || limit < 1) throw new Error('AI_DAILY_LIMIT must be a positive integer.');
if (aiEnabled && !MONGODB_URI) throw new Error('Enable MongoDB to persist AI quota.');

const mongo = MONGODB_URI ? new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 }) : null;
await mongo?.connect();
const database = mongo?.db('mock_interview');
const reports = database?.collection('reports');
const quotas = database?.collection('quotas');
await reports?.createIndex({ createdAt: 1 }, { expireAfterSeconds: 30 * 86400 });
await quotas?.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
const demoReports = new Map();

const app = express();
app.disable('x-powered-by');
if (CLIENT_ORIGIN) app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: '64kb' }));

app.get('/api/interview', (req, res) => {
  const { difficulty } = req.query;
  if (typeof difficulty !== 'string' || !Object.hasOwn(questionBank, difficulty)) {
    return res.status(400).json({ error: 'Choose a valid difficulty.' });
  }
  res.json({ aiEnabled, questions: questionBank[difficulty].map(([topic, question]) => ({ topic, question })) });
});

app.post('/api/reports', async (req, res) => {
  const { difficulty, answers, useAI } = req.body ?? {};
  const questions = typeof difficulty === 'string' && Object.hasOwn(questionBank, difficulty) && questionBank[difficulty];
  if (!questions || !Array.isArray(answers) || answers.length !== questions.length ||
      answers.some(answer => typeof answer !== 'string' || !answer.trim() || answer.length > 1500)) {
    return res.status(400).json({ error: 'Answer all five questions in 1–1,500 characters each.' });
  }

  let feedback = sampleFeedback(questions);
  if (useAI === true) {
    if (!aiEnabled) return res.status(503).json({ error: 'AI is unavailable. You can generate a reference report.' });
    const day = new Date().toISOString().slice(0, 10);
    const expiresAt = new Date(Date.now() + 2 * 86400_000);
    try {
      await quotas.updateOne({ _id: day }, { $setOnInsert: { used: 0, expiresAt } }, { upsert: true });
    } catch (error) {
      if (error.code !== 11000) throw error;
    }
    const reservation = await quotas.updateOne({ _id: day, used: { $lt: limit } }, { $inc: { used: 1 } });
    if (!reservation.modifiedCount) return res.status(429).json({ error: 'The daily AI limit was reached. Generate a reference report or try tomorrow.' });
    try {
      feedback = await evaluateWithGemini(questions, answers, { key: GEMINI_API_KEY, model: GEMINI_MODEL });
    } catch (error) {
      console.error('AI evaluation failed:', error.name);
      return res.status(502).json({ error: 'AI evaluation failed. Your answers are still here. Retry or generate a reference report.' });
    }
  }

  const report = {
    _id: randomUUID(),
    createdAt: new Date(),
    difficulty,
    mode: useAI === true ? 'ai' : 'reference',
    overallScore: useAI === true ? feedback.reduce((sum, item) => sum + item.score, 0) / feedback.length : null,
    items: feedback.map((item, index) => ({ ...item, question: questions[index][1], answer: answers[index].trim() })),
  };
  if (reports) await reports.insertOne(report);
  else {
    if (demoReports.size >= 100) demoReports.delete(demoReports.keys().next().value);
    demoReports.set(report._id, report);
  }
  res.status(201).json(report);
});

app.get('/api/reports/:id', async (req, res) => {
  const report = reports ? await reports.findOne({ _id: req.params.id }) : demoReports.get(req.params.id);
  if (!report) return res.status(404).json({ error: 'This report has expired or is unavailable.' });
  res.set('Cache-Control', 'no-store').json(report);
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status === 400 || error.status === 413) return res.status(error.status).json({ error: 'The request could not be read.' });
  console.error(error.name);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});
app.listen(PORT, () => console.log('Interview API listening on port ' + PORT));
