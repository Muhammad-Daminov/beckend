import { FormEvent, useState } from 'react';
import { apiRequest } from '../api';
import type { User } from '../types';

type LoginPageProps = {
  onLogin: (user: User) => void;
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiRequest<User>(
        '/auth/signin',
        {
          method: 'POST',
          body: JSON.stringify({ username, password }),
        },
        false,
      );
      const user = await apiRequest<User>('/auth/me');
      onLogin(user);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : 'Kirish amalga oshmadi.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <a
          className="brand brand-light"
          href="/"
          aria-label="Lug‘at bosh sahifasi"
        >
          <span className="brand-mark">L</span>
          <span>Lug‘at</span>
        </a>
        <div className="login-copy">
          <span className="eyebrow">SO‘ZLAR OLAMI</span>
          <h1>Har bir so‘zda yangi ma’no.</h1>
          <p>
            So‘zlar, talaffuzlar va ularning ma’nolarini bir joyda o‘rganing.
          </p>
        </div>
        <div className="login-foot">Shaxsiy lug‘atingizga xush kelibsiz</div>
      </section>
      <section className="login-side">
        <form className="login-card" onSubmit={submit}>
          <span className="eyebrow">XUSH KELIBSIZ</span>
          <h2>Tizimga kiring</h2>
          <p>Lug‘atni ko‘rish uchun hisobingiz ma’lumotlarini kiriting.</p>
          <label className="field">
            <span>Foydalanuvchi nomi</span>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="field">
            <span>Parol</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && (
            <div className="notice" role="alert">
              {error}
            </div>
          )}
          <button className="primary" type="submit" disabled={loading}>
            {loading ? 'Tekshirilmoqda…' : 'Kirish'}
          </button>
          <div className="login-hint">
            Kirish ma’lumotlarini loyiha administratori beradi.
          </div>
        </form>
      </section>
    </main>
  );
}
