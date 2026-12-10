import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MAX_PICKS,
  MIN_PICKS,
  PARTICIPANTS,
  PLACES,
  VoteMap,
  findParticipant,
} from '../data/eurovision';
import { getUserRecord, getVotes, saveVote } from '../utils/storage';
import { PageRoute } from './HomeView';
import { HeartFlag, ParticipantPhoto } from './ParticipantMedia';
import { VoteSummaryList } from './VoteSummaryList';

interface VoteViewProps {
  userEmail: string;
  onNavigate: (page: PageRoute) => void;
}

type VoteStage = 'voting' | 'confirm' | 'result' | 'already';

export function VoteView({ userEmail, onNavigate }: VoteViewProps) {
  const existingVote = getVotes()[userEmail];

  const [stage, setStage] = useState<VoteStage>(() =>
    existingVote ? 'already' : 'voting'
  );
  const [picks, setPicks] = useState<string[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [askingMore, setAskingMore] = useState(false);
  const [submittedVote, setSubmittedVote] = useState<VoteMap | null>(
    existingVote ?? null
  );

  // Sync if userEmail changes
  useEffect(() => {
    const existing = getVotes()[userEmail];
    if (existing) {
      setSubmittedVote(existing);
      setStage('already');
    } else {
      setPicks([]);
      setStepIndex(0);
      setAskingMore(false);
      setSubmittedVote(null);
      setStage('voting');
    }
  }, [userEmail]);

  const record = getUserRecord(userEmail);
  const ownId = record?.country ?? null;
  const ownParticipant = findParticipant(ownId);

  function buildVoteMap(currentPicks: string[]): VoteMap {
    const voteMap: VoteMap = {};
    currentPicks.forEach((id, idx) => {
      if (id && idx < PLACES.length) {
        voteMap[id] = PLACES[idx].pts;
      }
    });
    return voteMap;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function advanceAfterPick(currentStepIndex: number) {
    // 10-oji vieta (indeksas 9) – balsavimo procesas nutraukiamas automatiškai
    if (currentStepIndex === MAX_PICKS - 1) {
      setAskingMore(false);
      setStage('confirm');
      scrollToTop();
      return;
    }
    // Nuo 3-ios vietos (indeksas >= 2) klausiama, ar balsuoti už dar daugiau šalių
    if (currentStepIndex >= MIN_PICKS - 1) {
      setAskingMore(true);
      scrollToTop();
      return;
    }
    // 1-a ir 2-a vietos iškart pereina prie kitos vietos
    setStepIndex(currentStepIndex + 1);
    setAskingMore(false);
    scrollToTop();
  }

  function handleSelectSong(id: string) {
    if (id === ownId) return;

    const nextPicks = [...picks];
    // Jei keičiamas ankstesnis pasirinkimas ir ši daina buvo vėlesnėse vietose, pašaliname dublikatą
    for (let i = nextPicks.length - 1; i > stepIndex; i--) {
      if (nextPicks[i] === id) {
        nextPicks.splice(i, 1);
      }
    }
    nextPicks[stepIndex] = id;
    setPicks(nextPicks);
    advanceAfterPick(stepIndex);
  }

  function handlePrevStep() {
    if (askingMore) {
      setAskingMore(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setAskingMore(false);
      scrollToTop();
    }
  }

  function handleNextStep() {
    if (askingMore || !picks[stepIndex]) return;
    advanceAfterPick(stepIndex);
  }

  function handleMoreYes() {
    setAskingMore(false);
    if (stepIndex < MAX_PICKS - 1) {
      setStepIndex(stepIndex + 1);
    }
    scrollToTop();
  }

  function handleMoreNo() {
    setAskingMore(false);
    setPicks((prev) => prev.slice(0, stepIndex + 1));
    setStage('confirm');
    scrollToTop();
  }

  function handleCancelConfirm() {
    setStage('voting');
    setAskingMore(false);
    setStepIndex(Math.max(0, picks.length - 1));
    scrollToTop();
  }

  function handleConfirmVote() {
    const voteMap = buildVoteMap(picks);
    saveVote(userEmail, voteMap);
    setSubmittedVote(voteMap);
    setStage('result');
    scrollToTop();
  }

  if (stage === 'already') {
    return (
      <section className="max-w-xl mx-auto my-8 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8 text-center">
        <div
          className="rounded-lg bg-[#ffc83d]/12 border border-[#ffc83d]/60 px-4 py-3 text-sm font-medium text-[#ffc83d]"
          role="status"
        >
          Balsuoti pakartotinai negalima
        </div>
        <p className="mt-4 text-[#cfc8e6]">
          Jūs jau balsavote. Pakartotinai balsuoti negalima.
        </p>
        {submittedVote && <VoteSummaryList vote={submittedVote} />}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('index')}
            className="px-5 py-2.5 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Į pradžią
          </button>
        </div>
      </section>
    );
  }

  if (stage === 'confirm') {
    const voteMap = buildVoteMap(picks);
    return (
      <section className="max-w-xl mx-auto my-8 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8 text-center">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Patvirtinkite balsus
        </h1>
        <p className="mt-2 text-sm text-[#cfc8e6]">
          Jūsų pasirinktos šalys ir skirti balai:
        </p>
        <VoteSummaryList vote={voteMap} />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleConfirmVote}
            className="px-6 py-3 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
          >
            Patvirtinti balsus
          </button>
          <button
            type="button"
            onClick={handleCancelConfirm}
            className="px-6 py-3 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Grįžti atgal ir keisti
          </button>
        </div>
      </section>
    );
  }

  if (stage === 'result') {
    return (
      <section className="max-w-xl mx-auto my-8 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8 text-center">
        <div
          className="rounded-lg bg-[#2ecc71]/15 border border-[#2ecc71]/60 px-4 py-3 text-sm font-semibold text-[#6ee7a0]"
          role="status"
        >
          Balsas užskaitytas
        </div>
        <p className="mt-4 text-[#cfc8e6]">Ačiū! Jūsų skirti balai:</p>
        {submittedVote && <VoteSummaryList vote={submittedVote} />}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('index')}
            className="px-5 py-2.5 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Į pradžią
          </button>
        </div>
      </section>
    );
  }

  const place = PLACES[stepIndex];
  const nextPlace = PLACES[stepIndex + 1];
  const earlierPicks = new Set(picks.slice(0, stepIndex));
  const availableParticipants = PARTICIPANTS.filter(
    (p) => !earlierPicks.has(p.id)
  );
  const currentPick = picks[stepIndex] ?? null;

  return (
    <section className="pb-6">
      <div className="mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight [text-wrap:balance]">
          {place.title}
        </h1>
        <p className="mt-1 text-base font-semibold text-[#ffc83d]">
          {place.ptsText}
        </p>
      </div>

      {ownParticipant && (
        <p className="mb-6 flex items-center gap-2 flex-wrap text-sm font-medium text-[#ffc83d]">
          <span>Jūsų šalis:</span>
          <HeartFlag participant={ownParticipant} className="w-5 h-5" />
          <span>{ownParticipant.country}. Už ją balsuoti negalima.</span>
        </p>
      )}

      {askingMore && nextPlace ? (
        <div className="max-w-lg mx-auto my-10 rounded-xl bg-white/[0.06] border border-white/15 p-6 sm:p-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight [text-wrap:balance]">
            Ar norite balsuoti už dar daugiau šalių?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#cfc8e6] leading-relaxed">
            Šiuo metu pasirinkote {stepIndex + 1} iš {MAX_PICKS} šalių. Pasirinkus „Taip“, kita bus {nextPlace.nextLabel}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleMoreYes}
              className="px-7 py-3 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93]"
            >
              Taip
            </button>
            <button
              type="button"
              onClick={handleMoreNo}
              className="px-7 py-3 rounded-lg border border-white/20 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Ne
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-5">
          {availableParticipants.map((p) => {
            const isOwn = p.id === ownId;
            const isSelected = !isOwn && p.id === currentPick;

            return (
              <button
                key={p.id}
                type="button"
                disabled={isOwn}
                onClick={() => handleSelectSong(p.id)}
                className={`group text-left rounded-xl overflow-hidden flex flex-col border-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2e93] ${
                  isOwn
                    ? 'opacity-45 grayscale border-dashed border-white/20 bg-white/[0.03] cursor-not-allowed'
                    : isSelected
                    ? 'border-[#ff2e93] bg-[#ff2e93]/15 cursor-pointer'
                    : 'border-white/15 bg-white/[0.05] hover:border-[#ff2e93] hover:-translate-y-0.5 cursor-pointer'
                }`}
              >
                <ParticipantPhoto
                  participant={p}
                  badgeText={
                    isOwn
                      ? 'Jūsų šalis'
                      : isSelected
                      ? 'Pasirinkta'
                      : undefined
                  }
                  badgeVariant={isSelected ? 'selected' : isOwn ? 'own' : undefined}
                />
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <HeartFlag participant={p} className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ffc83d]">
                      {p.country}
                    </span>
                  </div>
                  <span className="font-semibold text-base text-white leading-snug">
                    {p.artist}
                  </span>
                  <span className="text-sm text-[#cfc8e6] mt-0.5">
                    {p.song}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="sticky bottom-3 z-20 mt-6 flex items-center justify-between gap-3 rounded-xl bg-[#0b0a16]/92 border border-white/15 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={handlePrevStep}
          disabled={!askingMore && stepIndex === 0}
          aria-label="Atgal"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 bg-white/[0.04] hover:bg-white/[0.08] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Atgal</span>
        </button>

        <div className="text-xs sm:text-sm text-[#cfc8e6] text-center tabular-nums truncate">
          {askingMore
            ? `Pasirinkta vietų: ${picks.length} iš ${MAX_PICKS}`
            : `${stepIndex + 1} vieta iš ${MAX_PICKS} · ${
                currentPick ? 'Pasirinkta' : 'Pasirinkite dainą'
              }`}
        </div>

        <button
          type="button"
          onClick={handleNextStep}
          disabled={askingMore || !currentPick}
          aria-label="Į priekį"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ff2e93] hover:bg-[#e82282] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <span>Į priekį</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
