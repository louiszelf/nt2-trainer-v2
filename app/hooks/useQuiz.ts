'use client';

import { useState } from 'react';

type Word = {
  front: string;
  back: string;
  weight?: number;
  interval?: number;
  nextReview?: number;
  correctCount?: number;
  wrongCount?: number;
};

type List = {
  title: string;
  words: Word[];
  fromLang: string;
  toLang: string;
};

export function useQuiz() {
  const [activeList, setActiveList] = useState<List | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<any>(null);
  const [reversed, setReversed] = useState(false);

  const normalize = (s: string) =>
    s.toLowerCase().trim().replace(/\s+/g, ' ').replace(/[’']/g, "'");

  function start(list: List) {
    setActiveList(list);
    setIndex(0);
    setScore(0);
    setAnswer('');
    setFeedback(null);
  }

  function currentWord() {
    if (!activeList) return null;
    return activeList.words[index];
  }

  function check() {
    if (!activeList) return;

    const current = activeList.words[index];

    const correctField = reversed ? current.front : current.back;
    const user = normalize(answer);
    const answers = correctField.split('|').map(normalize);

    const isCorrect = answers.includes(user);

    if (isCorrect) setScore((s) => s + 1);

    setFeedback({
      correct: isCorrect,
      correctAnswer: correctField,
    });

    setAnswer('');

    const next = index + 1;

    if (next < activeList.words.length) {
      setIndex(next);
    } else {
      alert('Klaar 🎉');
      setActiveList(null);
      setIndex(0);
    }
  }

  function toggleReverse() {
    setReversed((r) => !r);
  }

  return {
    activeList,
    index,
    answer,
    score,
    feedback,
    reversed,

    setAnswer,
    start,
    check,
    toggleReverse,
    currentWord,
  };
}