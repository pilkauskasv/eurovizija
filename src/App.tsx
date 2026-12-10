import { useState } from 'react';
import { LoginView, RegisterView } from './components/AuthViews';
import { HomeView, PageRoute } from './components/HomeView';
import { VoteView } from './components/VoteView';
import {
  clearCurrentUser,
  getCurrentUser,
  resetDemoData,
} from './utils/storage';

export default function App() {
  const [page, setPage] = useState<PageRoute>('index');
  const [currentUser, setCurrentUserState] = useState<string | null>(() =>
    getCurrentUser()
  );
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  function navigate(target: PageRoute, options?: { registered?: boolean }) {
    const activeUser = getCurrentUser();
    setCurrentUserState(activeUser);

    if (target === 'vote' && !activeUser) {
      setRegisteredSuccess(false);
      setPage('login');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setRegisteredSuccess(Boolean(options?.registered));
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleLogout() {
    clearCurrentUser();
    setCurrentUserState(null);
    navigate('index');
  }

  function handleResetDemo() {
    resetDemoData();
    setCurrentUserState(null);
    navigate('index');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-white/12 bg-[#0b0a16]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('index')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
          >
            Eurovizija <span className="text-[#ff2e93]">Balsavimas</span>
          </button>

          <nav
            aria-label="Pagrindinė navigacija"
            className="flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => navigate('index')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === 'index'
                  ? 'text-white border-[#ff2e93]'
                  : 'text-[#cfc8e6] border-transparent hover:text-white'
              }`}
            >
              Pradžia
            </button>
            <button
              type="button"
              onClick={() => navigate('vote')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === 'vote'
                  ? 'text-white border-[#ff2e93]'
                  : 'text-[#cfc8e6] border-transparent hover:text-white'
              }`}
            >
              Balsuoti
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {currentUser ? (
              <>
                <span className="hidden sm:inline text-sm text-[#cfc8e6] truncate max-w-[180px]">
                  {currentUser}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Atsijungti
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => navigate('login')}
                className="px-4 py-2 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Prisijungti
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
        {page === 'index' && <HomeView onNavigate={(p) => navigate(p)} />}
        {page === 'login' && (
          <LoginView
            registeredSuccess={registeredSuccess}
            onLoginSuccess={() => navigate('vote')}
            onNavigate={(p) => navigate(p)}
          />
        )}
        {page === 'register' && (
          <RegisterView
            onRegisterSuccess={() => navigate('login', { registered: true })}
            onNavigate={(p) => navigate(p)}
          />
        )}
        {page === 'vote' && currentUser && (
          <VoteView userEmail={currentUser} onNavigate={(p) => navigate(p)} />
        )}
      </main>

      <footer className="border-t border-white/12 bg-[#0b0a16]/70 py-5 px-5 text-center text-xs sm:text-sm text-[#cfc8e6]">
        <span>Studijų projekto prototipas. </span>
        <button
          type="button"
          onClick={handleResetDemo}
          className="text-[#ffc83d] hover:underline font-medium cursor-pointer"
        >
          Išvalyti demo duomenis
        </button>
      </footer>
    </div>
  );
}
