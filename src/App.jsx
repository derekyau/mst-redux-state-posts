import React, { useState } from 'react';
import './App.css';

import ReduxRootComponent from './redux/components/reduxRootComponent';
import MSTRootComponent from './mst/components/mstRootComponent';

const MODES = {
  REDUX: 'redux',
  MST: 'mst',
};

function App() {
  const [mode, setMode] = useState(null);

  return (
    <main className="app-shell container py-5">
      {mode == null ? (
        <section className="choice-panel text-center shadow-sm">
          <h1 className="display-5 fw-bold mb-3">Welcome to Tweeeter</h1>
          <p className="lead text-muted mb-4">Choose your state container.</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => setMode(MODES.REDUX)}
            >
              Blue Pill (Redux)
            </button>
            <button
              type="button"
              className="btn btn-danger btn-lg"
              onClick={() => setMode(MODES.MST)}
            >
              Red Pill (MST)
            </button>
          </div>
        </section>
      ) : null}

      {mode === MODES.REDUX ? <ReduxRootComponent /> : null}
      {mode === MODES.MST ? <MSTRootComponent /> : null}
    </main>
  );
}

export default App;
