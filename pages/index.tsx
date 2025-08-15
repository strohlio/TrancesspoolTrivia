import { useEffect, useMemo, useRef, useState } from 'react';
import type { Participant, TriviaQuestion } from '../types';
import Game from '../components/Game';
import { normalizeId } from '../lib/normalize';

type JsonShape = { questions: { quote: string; options: string[]; answer: string }[] };

export default function Home() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const run = async () => {
      const p = await fetch('/participants.json').then(r => r.json());
      setParticipants(p);
      try {
        const resp = await fetch('/questions.json');
        if (resp.ok) {
          const data: JsonShape = await resp.json();
          if (Array.isArray(data.questions) && data.questions.length) {
            setQuestions(data.questions.map(q => ({
              quote: q.quote,
              options: q.options.map(normalizeId),
              answer: normalizeId(q.answer),
            })));
          }
        }
      } catch {}
    };
    run();
  }, []);

  const ready = useMemo(() => questions.length > 0, [questions]);
  const onPickFile = () => fileRef.current?.click();

  const onFileChange: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data: JsonShape = JSON.parse(text);
      if (!Array.isArray(data.questions)) throw new Error('Invalid JSON shape');
      const qs: TriviaQuestion[] = data.questions.map(q => ({
        quote: q.quote,
        options: q.options.map(normalizeId),
        answer: normalizeId(q.answer),
      }));
      setQuestions(qs);
    } catch (err: any) {
      setError(err?.message ?? 'Import failed');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="container">
      <div className="h1">TRANScesspool Trivia</div>
      {ready ? (
        <div className="subtle">{questions.length} questions ready</div>
      ) : (
        <div className="subtle">Import the questions JSON to get started.</div>
      )}

      <div className="row" style={{marginBottom: 16}}>
        <button className="btn btn-primary" onClick={onPickFile}>Import Questions JSON</button>
        <input ref={fileRef} type="file" accept="application/json" onChange={onFileChange} style={{display:'none'}} />
      </div>

      {error && <div className="card" style={{borderColor:'#fecaca', background:'#fff1f2', color:'#991b1b'}}>{error}</div>}

      {ready ? (
        <Game participants={participants} initialQuestions={questions} />
      ) : (
        <div className="card">Waiting for questions…</div>
      )}
    </div>
  );
}
