import { VoteMap, findParticipant } from '../data/eurovision';
import { HeartFlag } from './ParticipantMedia';

interface VoteSummaryListProps {
  vote: VoteMap;
}

export function VoteSummaryList({ vote }: VoteSummaryListProps) {
  const entries = Object.entries(vote).sort((a, b) => b[1] - a[1]);

  return (
    <ul className="divide-y divide-white/10 text-left my-4 border-t border-b border-white/10">
      {entries.map(([id, pts], idx) => {
        const participant = findParticipant(id);
        if (!participant) return null;

        return (
          <li
            key={id}
            className="flex items-center justify-between gap-4 py-3 px-2"
          >
            <span className="flex items-center gap-2.5 min-w-0 text-sm sm:text-base text-white/95">
              <strong className="tabular-nums text-white/70 w-6 shrink-0">
                {idx + 1}.
              </strong>
              <HeartFlag participant={participant} className="w-5 h-5" />
              <span className="truncate">
                <span className="font-semibold text-white">{participant.country}</span>
                <span className="text-white/65">
                  {' '}– {participant.artist} („{participant.song}“)
                </span>
              </span>
            </span>
            <strong className="tabular-nums text-[#ffc83d] font-bold whitespace-nowrap shrink-0 text-sm sm:text-base">
              {pts} bal.
            </strong>
          </li>
        );
      })}
    </ul>
  );
}
