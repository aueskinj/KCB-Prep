import { useMemo, useState } from 'react';
import { buildInitialDashboard } from './dashboard';
import type { AssessmentCard, PracticeMode } from './types';

export default function App() {
  const [mode, setMode] = useState<PracticeMode>('simulation');
  const [cards, setCards] = useState<AssessmentCard[]>(() => buildInitialDashboard());

  const completedCount = useMemo(() => cards.filter((card) => card.status === 'Completed').length, [cards]);
  const reportUnlocked = completedCount === 4;

  const startTest = (id: AssessmentCard['id']) => {
    setCards((current) =>
      current.map((card) => {
        if (card.id !== id) {
          return card;
        }

        return { ...card, status: card.status === 'Completed' ? 'Completed' : 'In progress' };
      }),
    );
  };

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">KCB Assessment Pro</p>
        <h1>Graduate and managerial assessment practice</h1>
        <p className="lede">
          A high-pressure simulation shell for SJT, verbal, numerical, and abstract reasoning prep.
        </p>

        <div className="mode-switch" role="group" aria-label="Practice mode">
          <button className={mode === 'simulation' ? 'active' : ''} type="button" onClick={() => setMode('simulation')}>
            Simulation Mode
          </button>
          <button className={mode === 'practice' ? 'active' : ''} type="button" onClick={() => setMode('practice')}>
            Practice Mode
          </button>
        </div>
      </section>

      <section className="grid">
        {cards.map((card) => (
          <article className={`card${card.locked ? ' locked' : ''}`} key={card.title}>
            <div>
              <h2>{card.title}</h2>
              <p className="tag">{card.tag}</p>
            </div>
            <div className="status-row">
              <span className="status">{card.locked && !reportUnlocked ? 'Locked' : card.status}</span>
              <button
                type="button"
                disabled={card.locked && !reportUnlocked}
                onClick={() => startTest(card.id)}
              >
                Start
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
