import { interestFactors, personalityNeeds, assessmentCatalog } from '../data/questionBanks.js';

// Keyword rules for Edwards EPPS 15 scales
const eppsNeedRules = [
  { symbol: 'ACH', name: 'Achievement', keywords: ['best', 'accomplish', 'skill', 'puzzles', 'difficult job', 'great significance', 'recognized authority', 'successful in things'] },
  { symbol: 'DEF', name: 'Deference', keywords: ['great men and women', 'follow instructions', 'conform to custom', 'superiors', 'praise someone', 'expected of me', 'accept the leadership'] },
  { symbol: 'ORD', name: 'Order', keywords: ['precise', 'neat', 'well organized', 'plan and organize', 'things planned', 'orderly', 'meals organized', 'system'] },
  { symbol: 'EXH', name: 'Exhibition', keywords: ['jokes', 'parties', 'great novel', 'notice', 'appearance', 'adventures', 'achievements', 'center of attention', 'words other people often do not know'] },
  { symbol: 'AUT', name: 'Autonomy', keywords: ['come and go', 'independent', 'free to do', 'conventional way', 'criticize people', 'avoid responsibilities', 'own boss'] },
  { symbol: 'AFF', name: 'Affiliation', keywords: ['friendships', 'attachments', 'make as many friends', 'groups', 'loyal', 'belong', 'confide'] },
  { symbol: 'INT', name: 'Intraception', keywords: ['motives', 'feelings', 'judge people', 'predict', 'psychological', 'understand why', 'analyze'] },
  { symbol: 'SUC', name: 'Succorance', keywords: ['encourage me', 'affection', 'sorry for me', 'sympathy', 'support from friends', 'comforted'] },
  { symbol: 'DOM', name: 'Dominance', keywords: ['leader', 'supervise', 'direct the actions', 'in charge', 'influence', 'argue for my point of view', 'tell other people how'] },
  { symbol: 'ABA', name: 'Abasement', keywords: ['guilty', 'blame myself', 'inferior', 'depressed when I fail', 'apologize', 'wrong'] },
  { symbol: 'NUR', name: 'Nurturance', keywords: ['help my friends', 'kindness', 'sympathy', 'forgive', 'less fortunate', 'generous', 'care for'] },
  { symbol: 'CHG', name: 'Change', keywords: ['novelty', 'change', 'travel', 'new things', 'fads', 'different parts', 'routine'] },
  { symbol: 'END', name: 'Endurance', keywords: ['finish any job', 'work long hours', 'stick to a problem', 'avoid being interrupted', 'persist', 'until it is finished'] },
  { symbol: 'HET', name: 'Sociability', keywords: ['opposite sex', 'love', 'dating', 'social activities with', 'attractive', 'popular'] },
  { symbol: 'AGG', name: 'Assertiveness', keywords: ['angry', 'throwing', 'making fun', 'murders', 'violence', 'publicly', 'telling other people off', 'revenge'] }
];

function classifyEPPSText(text) {
  const lower = text.toLowerCase();
  for (const need of eppsNeedRules) {
    if (need.keywords.some((kw) => lower.includes(kw))) {
      return need;
    }
  }
  return eppsNeedRules[0]; // fallback
}

export function evaluateInterest(answers, questions) {
  const scores = {};
  interestFactors.forEach((f) => { scores[f.symbol] = 0; });

  answers.forEach((ans) => {
    const q = questions.find((item) => item.id === ans.item);
    if (!q) return;
    const chosen = q.options.find((o) => o.letter === ans.answer);
    if (chosen && chosen.symbol) {
      scores[chosen.symbol] = (scores[chosen.symbol] || 0) + 1;
    }
  });

  const totalAnswered = answers.length;
  const profiles = interestFactors.map((f) => {
    const raw = scores[f.symbol] || 0;
    const pct = totalAnswered > 0 ? Math.round((raw / totalAnswered) * 100) : 0;
    return {
      ...f,
      score: raw,
      pct,
      level: pct >= 20 ? 'Dominant Interest' : pct >= 12 ? 'Moderate Interest' : 'Low Interest'
    };
  }).sort((a, b) => b.score - a.score);

  return {
    type: 'interest',
    totalAnswered,
    primary: profiles[0],
    secondary: profiles[1],
    profiles,
    maxScore: Math.max(...profiles.map((p) => p.score), 1)
  };
}

export function evaluatePersonality(answers, questions) {
  const scores = {};
  personalityNeeds.forEach((n) => { scores[n.symbol] = 0; });

  answers.forEach((ans) => {
    const q = questions.find((item) => item.id === ans.item);
    if (!q) return;
    const chosenOpt = q.options.find((o) => o.letter === ans.answer);
    if (chosenOpt) {
      const need = classifyEPPSText(chosenOpt.text);
      scores[need.symbol] = (scores[need.symbol] || 0) + 1;
    }
  });

  const totalAnswered = answers.length;
  const profiles = personalityNeeds.map((n) => {
    const raw = scores[n.symbol] || 0;
    const pct = totalAnswered > 0 ? Math.round((raw / totalAnswered) * 100) : 0;
    return {
      ...n,
      score: raw,
      pct,
      level: pct >= 12 ? 'High Drive' : pct >= 6 ? 'Balanced' : 'Low Expression'
    };
  }).sort((a, b) => b.score - a.score);

  return {
    type: 'personality',
    totalAnswered,
    topNeeds: profiles.slice(0, 3),
    profiles,
    maxScore: Math.max(...profiles.map((p) => p.score), 1)
  };
}

export function evaluateWorkValues(answers, questions) {
  const pointsMap = { 'Always Important': 3, 'Sort Of Important': 2, 'Not Important': 1 };
  const sectionScores = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const sectionCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const alwaysValues = [];

  answers.forEach((ans) => {
    const q = questions.find((item) => item.id === ans.item);
    if (!q) return;
    const pts = pointsMap[ans.answer] || 2;
    sectionScores[q.section] = (sectionScores[q.section] || 0) + pts;
    sectionCounts[q.section] = (sectionCounts[q.section] || 0) + 1;
    if (ans.answer === 'Always Important') {
      alwaysValues.push({ id: q.id, name: q.name, definition: q.definition, section: q.section, sectionTitle: q.sectionTitle });
    }
  });

  const sectionAverages = [
    { section: 1, title: 'Core Life Values', score: sectionCounts[1] ? (sectionScores[1] / sectionCounts[1]).toFixed(1) : '0.0' },
    { section: 2, title: 'Work Environments', score: sectionCounts[2] ? (sectionScores[2] / sectionCounts[2]).toFixed(1) : '0.0' },
    { section: 3, title: 'Work Interactions', score: sectionCounts[3] ? (sectionScores[3] / sectionCounts[3]).toFixed(1) : '0.0' },
    { section: 4, title: 'Work Activities', score: sectionCounts[4] ? (sectionScores[4] / sectionCounts[4]).toFixed(1) : '0.0' }
  ];

  return {
    type: 'values',
    totalAnswered: answers.length,
    topValues: alwaysValues.slice(0, 5),
    allAlwaysValues: alwaysValues,
    sectionAverages
  };
}

export function evaluateAptitude(answers, questions, subtest) {
  let correctCount = 0;
  const breakdown = [];

  answers.forEach((ans) => {
    const q = questions.find((item) => item.id === ans.item);
    if (!q) return;
    const isCorrect = String(ans.answer).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
    if (isCorrect) correctCount++;
    breakdown.push({
      id: q.id,
      prompt: q.prompt,
      studentAnswer: ans.answer,
      correctAnswer: q.answer,
      isCorrect
    });
  });

  const total = questions.length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const level = pct >= 80 ? 'Superior Aptitude' : pct >= 60 ? 'Above Average' : pct >= 40 ? 'Average' : 'Developing';

  return {
    type: 'aptitude',
    subtest,
    score: correctCount,
    total,
    pct,
    level,
    breakdown
  };
}
