import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateWithGemini, sampleFeedback } from './evaluation.js';
import { questionBank } from './questions.js';

test('both interview levels have five topics and reference answers without AI scores', () => {
  for (const questions of Object.values(questionBank)) {
    assert.equal(questions.length, 5);
    assert.equal(new Set(questions.map(([topic]) => topic)).size, 5);
    assert.ok(sampleFeedback(questions).every(item => item.reference && item.score === null));
  }
});

test('evaluation batches all answers and rejects invalid scores', async () => {
  const questions = questionBank.beginner;
  const answers = questions.map(() => 'Example answer');
  const feedback = answers.map(() => ({ score: 8, strength: 'Correct', improvement: 'Add detail' }));
  const request = async (url, options) => {
    assert.match(url, /:generateContent$/);
    const { contents } = JSON.parse(options.body);
    assert.equal(JSON.parse(contents[0].parts[0].text).length, 5);
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: JSON.stringify(feedback) }] } }],
    }));
  };
  const options = { key: 'test', model: 'test-model', request };
  const result = await evaluateWithGemini(questions, answers, options);
  assert.equal(result[0].score, 8);
  assert.equal(result[0].reference, questions[0][2]);
  feedback[0].score = 11;
  await assert.rejects(evaluateWithGemini(questions, answers, options), /invalid feedback/);
});
