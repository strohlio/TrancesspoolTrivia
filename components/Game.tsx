import { useMemo, useState } from 'react';
import type { Participant, TriviaQuestion } from '../types';
import { normalizeId } from '../lib/normalize';

type Props = { participants: Participant[]; initialQuestions: TriviaQuestion[]; };

export default function Game({ participants, initialQuestions }: Props) {
  const questions = useMemo(() => {
    const qs = initialQuestions.map(q => ({ ...q, options: q.options.map(normalizeId), answer: normalizeId(q.answer) }));
    return qs.sort(() => Math.random() - 0.5);
  }, [initialQuestions]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const pidToParticipant = (pid: string) => participants.find(p => p.id === pid);

  const choose = (pid: string) => {
    if (!current) return;
    if (pid === current.answer) setScore(s => s + 1);
    const next = index + 1;
    if (next >= questions.length) setFinished(true); else setIndex(next);
  };

  if (!questions.length) return <div className="card">No questions loaded.</div>;

  return (
    <div className="grid">
      <div className="row" style={{justifyContent:'space-between', alignItems:'center'}}>
        <div className="score">Score: {score}</div>
        <div>Q {Math.min(index + 1, questions.length)} / {questions.length}</div>
      </div>

      {finished ? (
        <div className="card">
          <h2>Game over</h2>
          <p>You scored {score}/{questions.length}.</p>
          <button className="btn btn-primary" onClick={() => { setIndex(0); setScore(0); setFinished(false); }}>Play Again</button>
        </div>
      ) : (
        <div className="card">
          <h3 style={{marginTop:0}}>Who said:</h3>
          <p style={{fontSize:'1.25rem', textAlign:'center', margin:'12px 0 20px'}}>&ldquo;{current.quote}&rdquo;</p>
          <div className="grid">
            {current.options.map(pid => {
              const p = pidToParticipant(pid);
              if (!p) return null;
              return (
                <button key={pid} className="option" onClick={() => choose(pid)}>
                  <img className="avatar" src={`/avatars/${pid}.jpg`} alt={p.displayName}
                       onError={(e)=>{(e.target as HTMLImageElement).src='/avatars/fallback.jpg'}}/>
                  <div>{p.displayName}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
