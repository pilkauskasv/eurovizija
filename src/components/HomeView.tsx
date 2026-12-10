import { PARTICIPANTS } from '../data/eurovision';
import { HeartFlag, ParticipantPhoto } from './ParticipantMedia';

export type PageRoute = 'index' | 'login' | 'register' | 'vote';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-16">
      <section className="text-center pt-6 pb-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance] leading-[1.12]">
          Balsuok už savo favoritą
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#cfc8e6] max-w-2xl mx-auto leading-relaxed">
          Internetinė Eurovizijos balsavimo sistema. Vienas vartotojas – vienas balsas: privalomai skiriami 12, 10 ir 8 taškai trims dainoms, o norint galima balsuoti ir už dar daugiau šalių iki 10 vietos (7–1 taškai).
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('vote')}
            className="px-6 py-3 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white font-semibold text-base transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
          >
            Balsuoti
          </button>
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="px-6 py-3 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Registruotis
          </button>
        </div>
      </section>

      <section aria-labelledby="how-to-vote-heading">
        <h2
          id="how-to-vote-heading"
          className="text-2xl font-bold tracking-tight text-white mb-6"
        >
          Kaip balsuoti
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl bg-white/[0.05] border border-white/12 p-6">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#ffc83d] text-[#140d2b] font-bold text-sm tabular-nums mb-3">
              01
            </span>
            <h3 className="text-lg font-semibold text-white mb-1.5">
              Registruokitės ir prisijunkite
            </h3>
            <p className="text-sm text-[#cfc8e6] leading-relaxed">
              Registracijos metu pasirinkite savo šalį.
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.05] border border-white/12 p-6">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#ffc83d] text-[#140d2b] font-bold text-sm tabular-nums mb-3">
              02
            </span>
            <h3 className="text-lg font-semibold text-white mb-1.5">
              Paskirstykite taškus
            </h3>
            <p className="text-sm text-[#cfc8e6] leading-relaxed">
              Išsirinkite bent 3 šalis (12, 10, 8 balai), o jei norite – tęskite iki 10 šalių (7–1 balai). Savo šalies rinktis negalima.
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.05] border border-white/12 p-6">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#ffc83d] text-[#140d2b] font-bold text-sm tabular-nums mb-3">
              03
            </span>
            <h3 className="text-lg font-semibold text-white mb-1.5">
              Patvirtinkite balsą
            </h3>
            <p className="text-sm text-[#cfc8e6] leading-relaxed">
              Peržiūrėkite pasirinktų šalių sąrašą ir patvirtinkite balsus. Balsuoti galima tik vieną kartą.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="participants-heading">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="participants-heading"
            className="text-2xl font-bold tracking-tight text-white"
          >
            Dalyviai
          </h2>
          <span className="text-sm text-[#cfc8e6] tabular-nums">
            {PARTICIPANTS.length} finalo dainos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PARTICIPANTS.map((p) => (
            <article
              key={p.id}
              className="group rounded-xl bg-white/[0.05] border border-white/12 overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#ff2e93]/70"
            >
              <ParticipantPhoto participant={p} />
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <HeartFlag participant={p} className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#ffc83d]">
                    {p.country}
                  </span>
                </div>
                <div className="font-semibold text-base text-white leading-snug">
                  {p.artist}
                </div>
                <div className="text-sm text-[#cfc8e6] mt-0.5">
                  {p.song}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
