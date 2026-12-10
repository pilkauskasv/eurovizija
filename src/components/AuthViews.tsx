import { FormEvent, useState } from 'react';
import { PARTICIPANTS } from '../data/eurovision';
import { getUserRecord, getUsers, registerUser, setCurrentUser } from '../utils/storage';
import { PageRoute } from './HomeView';

interface LoginViewProps {
  registeredSuccess: boolean;
  onLoginSuccess: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function LoginView({
  registeredSuccess,
  onLoginSuccess,
  onNavigate,
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError('Užpildykite visus laukus.');
      return;
    }

    const ok = getUsers().some(
      (u) => u.email === normalizedEmail && u.password === password
    );
    if (!ok) {
      setError('Neteisingi prisijungimo duomenys. Bandykite dar kartą.');
      return;
    }

    setCurrentUser(normalizedEmail);
    onLoginSuccess();
  }

  return (
    <div className="max-w-md mx-auto my-8 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-white tracking-tight">Prisijungimas</h1>
      <p className="mt-1.5 text-sm text-[#cfc8e6]">
        Prisijunkite, kad galėtumėte balsuoti.
      </p>

      {registeredSuccess && (
        <div
          className="mt-4 rounded-lg bg-[#2ecc71]/15 border border-[#2ecc71]/60 px-4 py-3 text-sm text-[#6ee7a0]"
          role="status"
        >
          Registracija sėkminga. Dabar galite prisijungti.
        </div>
      )}

      {error && (
        <div
          className="mt-4 rounded-lg bg-[#ff6b6b]/15 border border-[#ff6b6b]/70 px-4 py-3 text-sm text-[#ff9b9b]"
          role="alert"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <label className="block">
          <span className="block text-sm text-[#cfc8e6] mb-1.5">El. paštas</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vardas@pavyzdys.lt"
            autoComplete="username"
            className="w-full rounded-lg border border-white/20 bg-[#0b0a16]/70 px-3.5 py-2.5 text-white placeholder:text-white/35 focus:outline-2 focus:outline-[#ff2e93] focus:border-transparent"
          />
        </label>

        <label className="block">
          <span className="block text-sm text-[#cfc8e6] mb-1.5">Slaptažodis</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Slaptažodis"
            autoComplete="current-password"
            className="w-full rounded-lg border border-white/20 bg-[#0b0a16]/70 px-3.5 py-2.5 text-white placeholder:text-white/35 focus:outline-2 focus:outline-[#ff2e93] focus:border-transparent"
          />
        </label>

        <button
          type="submit"
          className="w-full py-3 px-4 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
        >
          Prisijungti
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#cfc8e6]">
        Neturite paskyros?{' '}
        <button
          type="button"
          onClick={() => onNavigate('register')}
          className="text-[#ffc83d] hover:underline font-medium cursor-pointer"
        >
          Registruotis
        </button>
      </p>

      <div className="mt-6 rounded-lg bg-[#ffc83d]/10 border border-dashed border-[#ffc83d]/50 p-3.5 text-xs text-[#e2dbf5] leading-relaxed">
        <div className="font-semibold text-[#ffc83d] mb-1">
          Demo paskyros prototipo testavimui:
        </div>
        <div>vartotojas1@pvz.lt / slaptazodis1 (Lietuva)</div>
        <div>vartotojas2@pvz.lt / slaptazodis2 (Švedija)</div>
      </div>
    </div>
  );
}

interface RegisterViewProps {
  onRegisterSuccess: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function RegisterView({
  onRegisterSuccess,
  onNavigate,
}: RegisterViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password || !country) {
      setError('Užpildykite visus laukus ir pasirinkite savo šalį.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(normalizedEmail)) {
      setError('Įveskite teisingą el. pašto adresą.');
      return;
    }
    if (password.length < 6) {
      setError('Slaptažodį turi sudaryti bent 6 simboliai.');
      return;
    }
    if (getUserRecord(normalizedEmail)) {
      setError('Toks el. paštas jau užregistruotas.');
      return;
    }

    registerUser({ email: normalizedEmail, password, country });
    onRegisterSuccess();
  }

  return (
    <div className="max-w-md mx-auto my-8 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-white tracking-tight">Registracija</h1>
      <p className="mt-1.5 text-sm text-[#cfc8e6]">
        Sukurkite paskyrą ir pasirinkite savo šalį. Už savo šalį balsuoti negalėsite.
      </p>

      {error && (
        <div
          className="mt-4 rounded-lg bg-[#ff6b6b]/15 border border-[#ff6b6b]/70 px-4 py-3 text-sm text-[#ff9b9b]"
          role="alert"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <label className="block">
          <span className="block text-sm text-[#cfc8e6] mb-1.5">El. paštas</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vardas@pavyzdys.lt"
            autoComplete="username"
            className="w-full rounded-lg border border-white/20 bg-[#0b0a16]/70 px-3.5 py-2.5 text-white placeholder:text-white/35 focus:outline-2 focus:outline-[#ff2e93] focus:border-transparent"
          />
        </label>

        <label className="block">
          <span className="block text-sm text-[#cfc8e6] mb-1.5">
            Slaptažodis (bent 6 simboliai)
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Slaptažodis"
            autoComplete="new-password"
            className="w-full rounded-lg border border-white/20 bg-[#0b0a16]/70 px-3.5 py-2.5 text-white placeholder:text-white/35 focus:outline-2 focus:outline-[#ff2e93] focus:border-transparent"
          />
        </label>

        <label className="block">
          <span className="block text-sm text-[#cfc8e6] mb-1.5">Jūsų šalis</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-[#0b0a16]/90 px-3.5 py-2.5 text-white focus:outline-2 focus:outline-[#ff2e93] focus:border-transparent"
          >
            <option value="">Pasirinkite savo šalį</option>
            {PARTICIPANTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.flag} {p.country}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="w-full py-3 px-4 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
        >
          Registruotis
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#cfc8e6]">
        Jau turite paskyrą?{' '}
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="text-[#ffc83d] hover:underline font-medium cursor-pointer"
        >
          Prisijungti
        </button>
      </p>
    </div>
  );
}
