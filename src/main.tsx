import React from 'react';
import ReactDOM from 'react-dom/client';
import './presentation/styles/base.css';
import './presentation/styles/layout.css';
import './presentation/styles/components.css';
import './presentation/styles/navigation.css';
import './presentation/styles/accessibility.css';

function ClosurePage() {
  const [stage, setStage] = React.useState<'loading' | 'transitioning' | 'closed'>('loading');

  React.useEffect(() => {
    let finishTimer: number;
    const timer = window.setTimeout(() => {
      setStage('transitioning');
      finishTimer = window.setTimeout(() => setStage('closed'), 900);
    }, 10000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <>
      {stage !== 'loading' && (
        <main className="closure-reveal" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', position: 'relative', isolation: 'isolate', overflow: 'hidden' }}>
          <img className="closure-background" src={`${import.meta.env.BASE_URL}1CL_harbourCity.webp`} alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(45%) blur(2px)', transform: 'scale(1.02)', zIndex: -1 }} />
          <h1 style={{ fontSize: '2.5rem', textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)' }}>Website closed due to Foxhole tribalism.</h1>
        </main>
      )}
      {stage !== 'closed' && (
        <main className={`closure-intro${stage === 'transitioning' ? ' closure-intro-exit' : ''}`} aria-hidden={stage === 'transitioning'}>
          <div className="closure-intro-content">
            <p className="closure-intro-label">System error</p>
            <h1>Connection lost.</h1>
            <p className="closure-intro-code">ERR_TRUST_BREACH</p>
            <div className="closure-progress" role="progressbar" aria-label="Loading closure notice">
              <div className="closure-progress-fill" />
            </div>
          </div>
        </main>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ClosurePage />
  </React.StrictMode>
);
