'use client';

import { useState, useEffect } from 'react';
import { parseCSV } from '@/lib/csv';
import Dashboard from '../components/Dashboard';
import { useQuiz } from './hooks/useQuiz';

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

const STORAGE_KEY = 'lists';

export default function Page() {
  const quiz = useQuiz();

  const [lists, setLists] = useState<List[]>([]);
  const [title, setTitle] = useState('');
  const [csv, setCsv] = useState('');
  const [adminMode, setAdminMode] = useState(false);
  const [password, setPassword] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // -----------------------
  // STORAGE
  // -----------------------
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setLists(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
  }, [lists]);

  // -----------------------
  // ADMIN
  // -----------------------
  function unlockAdmin() {
    if (password === 'nt2admin') {
      setAdminMode(true);
      setPassword('');
    } else {
      alert('Fout wachtwoord');
    }
  }

  // -----------------------
  // SAVE LIST (multi-language)
  // -----------------------
  function saveList() {
    if (!title || !csv) return;

    const lines = csv
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    // 🔍 check: moet minimaal 2 waarden hebben
    if (lines.length === 0) {
      alert('CSV is leeg');
      return;
    }

    const header = lines[0].split(',').map((s) => s.trim());

    if (header.length !== 2 || !header[0] || !header[1]) {
      setError('Eerste regel moet taalcodes bevatten (bijv. nl,en)');
      return;
    }

    const [fromLang, toLang] = header;

    const words = parseCSV(csv).map((w: Word) => ({
      ...w,
      weight: 1,
      interval: 1,
      nextReview: Date.now(),
      correctCount: 0,
      wrongCount: 0,
    }));

    setLists((prev) => [
      ...prev,
      {
        title,
        fromLang,
        toLang,
        words,
      },
    ]);

    setError(null);
    setTitle('');
    setCsv('');
    setShowForm(false);
  }

  // -----------------------
  // FILE UPLOAD
  // -----------------------
  function handleFileUpload(file: File) {
    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCsv(text);
    };

    reader.readAsText(file);
  }

  // -----------------------
  // DELETE
  // -----------------------
  function deleteList(i: number) {
    if (!confirm('Verwijderen?')) return;
    setLists((prev) => prev.filter((_, idx) => idx !== i));
  }

  // -----------------------
  // UI
  // -----------------------
  return (
    <main style={{ padding: 40, fontFamily: 'sans-serif', maxWidth: 800 }}>
      <h1>NT2 Trainer</h1>

      {/* ===================== */}
      {/* OVERVIEW MODE */}
      {/* ===================== */}
      {!quiz.activeList && (
        <>
          {error && (
            <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>
          )}
          <button onClick={() => setShowForm(true)}>➕ Nieuwe lijst</button>

          {showForm && (
            <div style={{ marginTop: 20 }}>
              <input
                placeholder="Titel"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                placeholder="nl,en\nhuis,house"
                value={csv}
                onChange={(e) => setCsv(e.target.value)}
                rows={6}
              />

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                style={{
                  border: '2px dashed #999',
                  padding: 20,
                  marginTop: 10,
                  textAlign: 'center',
                }}
              >
                <p>📁 Sleep CSV hierheen</p>
              </div>

              <button onClick={saveList}>Opslaan</button>
            </div>
          )}

          {/* ADMIN */}
          <div style={{ marginTop: 20 }}>
            {!adminMode ? (
              <>
                <input
                  type="password"
                  placeholder="Admin"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={unlockAdmin}>Unlock</button>
              </>
            ) : (
              <p>🔐 admin actief</p>
            )}
          </div>

          <hr />

          <Dashboard lists={lists} />

          <h2>Lijsten</h2>

          {lists.map((l, i) => (
            <div key={i} style={{ marginBottom: 15 }}>
              <strong>
                {l.title} ({l.fromLang} → {l.toLang})
              </strong>

              <div style={{ marginTop: 5 }}>
                <button onClick={() => quiz.start(l)}>Start quiz</button>

                {adminMode && (
                  <button onClick={() => deleteList(i)}>Verwijder</button>
                )}
              </div>
            </div>
          ))}
        </>
      )}

      {/* ===================== */}
      {/* QUIZ MODE */}
      {/* ===================== */}
      {quiz.activeList && (
        <div>
          <h2>
            {quiz.activeList.fromLang} → {quiz.activeList.toLang}
          </h2>

          <button onClick={quiz.toggleReverse}>
            🔄 {quiz.reversed ? 'Omgekeerd' : 'Normaal'}
          </button>

          <h3>
            {quiz.reversed
              ? quiz.currentWord()?.back
              : quiz.currentWord()?.front}
          </h3>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              quiz.check();
            }}
          >
            <input
              value={quiz.answer}
              onChange={(e) => quiz.setAnswer(e.target.value)}
            />
            <button>Check</button>
          </form>

          {quiz.feedback && (
            <p>{quiz.feedback.correct ? '✅ Goed' : '❌ Fout'}</p>
          )}

          <p>Score: {quiz.score}</p>
        </div>
      )}
    </main>
  );
}
