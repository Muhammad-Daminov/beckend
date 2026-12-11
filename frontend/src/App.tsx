import { useEffect, useState } from 'react';
import { apiRequest } from './api';
import { LibraryPage } from './components/LibraryPage';
import { LoginPage } from './components/LoginPage';
import type { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    apiRequest<User>('/auth/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setCheckingSession(false));
  }, []);

  if (checkingSession) return <main className="session-loading"><div className="loading">Tizim tekshirilmoqda…</div></main>;
  if (!user) return <LoginPage onLogin={setUser} />;
  return <LibraryPage user={user} onLogout={() => setUser(null)} />;
}

