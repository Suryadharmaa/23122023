import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { anniversaryStory as story, type StoryPhoto } from '@/lib/anniversary-story';
import './story-letter.css';

function Sprig() {
  return <svg viewBox="0 0 120 132" aria-hidden="true" className="qs-sprig" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M6 128Q70 84 89 19M35 103Q63 69 45 29M64 69Q73 48 109 42M23 114Q46 92 89 92"/>
    <path d="M88 23Q82 12 97 2Q98 15 88 23ZM45 30Q33 26 35 9Q47 17 45 30ZM53 61Q58 45 65 42Q66 54 53 61ZM50 78Q45 61 27 56Q32 71 50 78ZM81 46Q79 31 70 26Q68 38 81 46ZM75 57Q92 54 96 65Q82 65 75 57ZM61 96Q78 95 86 106Q70 108 61 96ZM34 102Q17 95 17 81Q34 87 34 102Z"/>
    <g fill="currentColor"><circle cx="109" cy="42" r="3"/><circle cx="101" cy="35" r="2"/><circle cx="89" cy="92" r="3"/><circle cx="86" cy="84" r="2"/></g>
  </svg>;
}

export function SealedLetter({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return <button type="button" className={opening ? 'qs-mail qs-breaking' : 'qs-mail'}
    aria-label="Buka surat" aria-disabled={opening} onClick={onOpen}>
    <span className="qs-wallet" aria-hidden="true">
      <span className="qs-lid"/>
      <span className="qs-note">Untukmu,</span>
      <span className="qs-pocket"/>
      <Sprig/><Sprig/>
      <span className="qs-wax">23</span>
    </span>
    <span className="qs-break-label">Buka surat <ArrowRight size={17}/></span>
  </button>;
}

function Postmark() {
  return <svg className="qs-postmark" viewBox="0 0 150 96" aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="100" cy="48" r="45"/><circle cx="100" cy="48" r="41"/>
    <path d="M2 40q13 -9 28 0t29 0M2 48q13 -9 28 0t29 0M2 56q13 -9 28 0t29 0M76 35h48M76 61h48"/>
    <g fill="currentColor" stroke="none" textAnchor="middle" fontFamily="Georgia,serif">
      <text x="100" y="28" fontSize="11" letterSpacing="2">DES</text>
      <text x="100" y="56" fontSize="24">23</text>
      <text x="100" y="75" fontSize="11" letterSpacing="1">2026</text>
    </g>
  </svg>;
}

export function LetterPaper({ photo }: { photo?: StoryPhoto }) {
  const [revealed, setRevealed] = useState(false);
  const [missing, setMissing] = useState(false);
  const letter = story.letter;
  const keepsake = useRef<HTMLElement>(null);
  useEffect(() => {
    if (revealed) keepsake.current?.scrollIntoView({ block: 'nearest' });
  }, [revealed]);
  return <article className="qs-paper" aria-label="Surat cinta">
    <Postmark/>
    <time dateTime="2026-12-23">23 Desember 2026</time>
    <h2>{letter.title}</h2>
    {letter.paragraphs.map((paragraph, i) =>
      <p key={i} style={{ animationDelay: `${400 + Math.min(i, 5) * 230}ms` }}>{paragraph}</p>)}
    {letter.signature && <p className="qs-signed">{letter.signature}</p>}
    <div className="qs-postscript">
      <button type="button" aria-expanded={revealed} aria-controls="qs-keepsake"
        onClick={() => setRevealed(v => !v)}>
        {revealed ? 'Love you baby, wish u all the best!' : 'Cek inii'} <ChevronDown size={16}/>
      </button>
      <div id="qs-keepsake" hidden={!revealed}>
        {revealed && <figure ref={keepsake}>
          {photo && !missing && <img src={photo.src} alt={photo.alt} onError={() => setMissing(true)}/>}
          <figcaption>{letter.postscript}</figcaption>
        </figure>}
      </div>
    </div>
  </article>;
}
