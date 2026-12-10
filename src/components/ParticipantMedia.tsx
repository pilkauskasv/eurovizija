import { useState } from 'react';
import { Participant, formatOrder } from '../data/eurovision';

interface HeartFlagProps {
  participant: Participant;
  className?: string;
}

export function HeartFlag({ participant, className = 'w-5 h-5' }: HeartFlagProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="inline-flex items-center justify-center shrink-0 text-base leading-none" aria-hidden="true">
        {participant.flag}
      </span>
    );
  }

  return (
    <img
      src={participant.heart}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain shrink-0 inline-block`}
    />
  );
}

interface ParticipantPhotoProps {
  participant: Participant;
  badgeText?: string;
  badgeVariant?: 'own' | 'selected';
}

export function ParticipantPhoto({
  participant,
  badgeText,
  badgeVariant,
}: ParticipantPhotoProps) {
  const [failed, setFailed] = useState(false);

  const initials = participant.artist
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="relative aspect-[4/3] w-full bg-[#100e22] overflow-hidden">
      <span className="absolute top-2.5 left-2.5 z-10 rounded-md bg-[#0b0a16]/85 border border-white/15 px-2 py-0.5 text-xs font-bold tracking-wider text-[#ffc83d] tabular-nums">
        {formatOrder(participant.num)}
      </span>

      {badgeText && (
        <span
          className={`absolute top-2.5 right-2.5 z-10 rounded-md px-2 py-0.5 text-xs font-semibold tracking-wide ${
            badgeVariant === 'selected'
              ? 'bg-[#ff2e93] text-white'
              : 'bg-[#0b0a16]/90 border border-[#ffc83d]/70 text-[#ffc83d]'
          }`}
        >
          {badgeText}
        </span>
      )}

      {!failed ? (
        <img
          src={participant.photo}
          alt={`${participant.artist} – ${participant.country}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-[center_20%] block transition-transform duration-200 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#231942] via-[#17122b] to-[#321242] p-4 text-center">
          <span className="font-display text-2xl font-bold tracking-tight text-white/90">
            {initials || formatOrder(participant.num)}
          </span>
          <span className="mt-1 text-xs text-white/60">
            {participant.country}
          </span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0b0a16]/75 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
