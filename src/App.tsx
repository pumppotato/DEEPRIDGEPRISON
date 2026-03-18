/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Landing from './components/Landing';
import Portal from './components/Portal';

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="min-h-screen bg-dr-bg text-dr-text selection:bg-dr-accent selection:text-white">
      {!entered ? (
        <Landing onEnter={() => setEntered(true)} />
      ) : (
        <Portal />
      )}
    </main>
  );
}
