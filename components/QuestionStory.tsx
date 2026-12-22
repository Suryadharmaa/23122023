'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Music2, Pause, Play, RotateCcw, Volume2, X } from 'lucide-react';
import { anniversaryStory as story } from '@/lib/anniversary-story';
import StorySky from './StorySky';
import './question-story.css';
import { LetterLock, useHunt } from './Collection';
import { LetterPaper, SealedLetter } from './StoryLetter';

const chapters = ['Pembukaan', 'Kenangan', 'Perjalanan', 'Surat'];
const dateLabel = (date: string) => {
  const parsed = new Date(date + 'T12:00:00');
  return Number.isNaN(parsed.valueOf()) ? date : parsed.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

export default function QuestionStory({ onClose, reducedMotion, volume }: { onClose: () => void; reducedMotion: boolean; volume: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const main = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const hunt = useHunt();
  const [chapter, setChapter] = useState(hunt.resumePhoto === null ? 0 : 3);
  const [photo, setPhoto] = useState(hunt.resumePhoto ?? 0);

  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [stage, setStage] = useState<'sealed' | 'opening' | 'prelude' | 'reading'>('sealed');
  const [systemReduced, setSystemReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const still = reducedMotion || systemReduced;
  const [auto, setAuto] = useState(false);
  const opened = stage === 'reading';
  const [badPhotos, setBadPhotos] = useState<Set<string>>(new Set());
  const photos = story.photos;
  const selected = photos[photo];
  const hasMusic = Boolean(story.music.src);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  useEffect(() => {
    main.current?.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [chapter]);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Keep one player mounted outside the keyed chapter. Buffering doesn't
  // advance the fade, and pausing preserves both the level and position.
  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    let active = true;
    let frame = 0;
    const fade = () => {
      const fraction = Math.min(1, player.currentTime / 3.5);
      player.volume = Math.max(0, Math.min(1, volume / 100)) * fraction;
      if (fraction < 1 && !player.paused) frame = requestAnimationFrame(fade);
    };
    const startFade = () => {
      cancelAnimationFrame(frame);
      fade();
    };
    player.volume = 0;
    player.addEventListener('playing', startFade);
    player.play().catch(() => { if (active) setAudioError(true); });
    return () => {
      active = false;
      player.removeEventListener('playing', startFade);
      cancelAnimationFrame(frame);
      player.pause();
    };
  }, [volume]);
  useEffect(() => {
    if (!auto || chapter !== 1 || photos.length < 2 || still) return;
    const timer = window.setInterval(() => setPhoto(p => (p + 1) % photos.length), 4500);
    return () => window.clearInterval(timer);
  }, [auto, chapter, photos.length, still]);
  useEffect(() => {
    if (chapter !== 3) return;
    if (stage === 'opening' || stage === 'prelude') {
      const timer = window.setTimeout(() => {
        setStage(still || stage === 'prelude' ? 'reading' : 'prelude');
      }, still ? 0 : stage === 'opening' ? 1750 : 2650);
      return () => window.clearTimeout(timer);
    }
    if (stage === 'reading') {
      main.current?.scrollTo({ top: 0 });
      heading.current?.focus({ preventScroll: true });
    }
  }, [chapter, stage, still]);
  const startMusic = () => {
    setAudioError(false);
    audio.current?.play().catch(() => setAudioError(true));
  };
  const move = (direction: number) => {
    setAuto(false);
    setPhoto(p => (p + direction + photos.length) % Math.max(1, photos.length));
  };
  const go = (next: number) => {
    setAuto(false);
    setStage('sealed');
    setChapter(next);
  };
  const close = () => { audio.current?.pause(); dialog.current?.close(); };
  const replay = () => { setPhoto(0); go(0); };
  return (
    <dialog ref={dialog} className={`qs-dialog qs-chapter-${chapter}${reducedMotion ? ' qs-motion-off' : ''}`} aria-label="?" lang="id"
      onClose={() => { if (chapter !== 3 || hunt.unlocked) hunt.setResumePhoto(null); else hunt.setResumePhoto(photo); onClose(); }} onClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}>
      {hasMusic && <audio ref={audio} src={story.music.src} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true); }} />}
      <div className="qs-atmosphere" aria-hidden="true"><StorySky/></div>
      <header className="qs-header">
        <span className="qs-brand">?</span>
        <div className="qs-progress" aria-label={`Bab ${chapter + 1} dari ${chapters.length}: ${chapters[chapter]}`}>
          {chapters.map((label, index) => <span key={label} className={index <= chapter ? 'qs-progress-filled' : ''} title={label}/>)}
        </div>
        <div className="qs-tools">
          {hasMusic && <button type="button" className={`qs-sound${playing ? ' qs-playing' : ''}`} title={story.music.title} aria-label={playing ? 'Jeda lagu' : 'Putar lagu'} onClick={() => playing ? audio.current?.pause() : startMusic()}>{playing ? <Volume2 size={18}/> : <Music2 size={18}/>}<span className="qs-track">Perfect</span><span className="qs-equalizer"><i/><i/><i/></span></button>}
          <button type="button" className="qs-icon" aria-label="Tutup ?" onClick={close}><X size={21}/></button>
        </div>
      </header>
      {audioError && <p className="qs-audio-error" role="status">Lagu belum dapat diputar. Coba tombol musik lagi.</p>}
      <main ref={main} className="qs-main">
        <section className={`qs-scene qs-scene-${chapter}`} key={chapter}>
          {chapter === 0 && <>
            <svg className="qs-thread" viewBox="0 0 400 106" aria-hidden="true">
              {[1,-1].map(side => <g key={side} transform={side < 0 ? 'translate(400 0) scale(-1 1)' : undefined}>
                <path pathLength="1" d="M1 74 C90 74 111 22 145 41 S190 103 205 88 C260 34 224 1 200 36"/>
                <circle cx="145" cy="41" r="2.6"/>
              </g>)}
              <path className="qs-spark" d="M200 21 Q201 35 211 36 Q201 37 200 51 Q199 37 189 36 Q199 35 200 21"/>
            </svg>
            <p className="qs-kicker">23 Desember 2023 · 23 Desember 2026</p>
            <h1 ref={heading} tabIndex={-1}>{story.opening.title} <em>{story.opening.emphasis}</em></h1>
            <p className="qs-subtitle">{story.opening.subtitle}</p>
            <button className="qs-primary" onClick={() => { if (audioError) startMusic(); go(1); }}>Mulai cerita kita <ArrowRight size={19}/></button>
          </>}
          {chapter === 1 && <>
            <h1 ref={heading} tabIndex={-1}>Potongan kenangan.</h1>
            {selected ? <>
              <div className="qs-gallery">
                <button className="qs-gallery-arrow" onClick={() => move(-1)} disabled={photos.length < 2} aria-label="Foto sebelumnya"><ChevronLeft/></button>
                <figure className="qs-polaroid" key={selected.src}>
                  {!badPhotos.has(selected.src) ? <img src={selected.src} alt={selected.alt} onError={() => setBadPhotos(prev => new Set(prev).add(selected.src))}/> : <div className="qs-photo-empty">Foto belum tersedia</div>}
                  <figcaption><span>{selected.caption || selected.alt}</span><span>{String(photo+1).padStart(2,'0')} / {String(photos.length).padStart(2,'0')}</span></figcaption>
                </figure>
                <button className="qs-gallery-arrow" onClick={() => move(1)} disabled={photos.length < 2} aria-label="Foto berikutnya"><ChevronRight/></button>
              </div>
              <div className="qs-gallery-controls">
                <div className="qs-filmstrip" aria-label="Pilih foto">{photos.map((p, index) => <button key={index} aria-label={p.alt} aria-current={index === photo ? 'true' : undefined} onClick={() => { setAuto(false); setPhoto(index); }} className={index === photo ? 'qs-thumb-active' : ''}>{badPhotos.has(p.src) ? <span>{index+1}</span> : <img src={p.src} alt="" loading="lazy" onError={() => setBadPhotos(prev => new Set(prev).add(p.src))}/>}</button>)}</div>
                {!still && photos.length > 1 && <button className="qs-text-button" onClick={() => setAuto(v => !v)}>{auto ? <Pause size={15}/> : <Play size={15}/>} {auto ? 'Jeda' : 'Slideshow'}</button>}
              </div>
            </> : <div className="qs-photo-empty">Foto akan ditambahkan di sini.</div>}
          </>}
          {chapter === 2 && <>
            <h1 ref={heading} tabIndex={-1}>Tanggal yang berarti.</h1>
            <div className="qs-timeline">{[...story.moments].sort((a,b) => a.date.localeCompare(b.date)).map((moment, i) => <article key={i} style={{ '--qs-delay': `${Math.min(i, 10) * 130}ms` } as React.CSSProperties}><span className="qs-timeline-dot"/><time dateTime={moment.date}>{dateLabel(moment.date)}</time><h2>{moment.title}</h2>{moment.description && <p>{moment.description}</p>}</article>)}</div>
          </>}
          {chapter === 3 && <>
            <h1 ref={heading} tabIndex={-1} className={stage === 'sealed' ? '' : stage === 'opening' ? 'qs-leaving' : 'qs-visually-hidden'}>Surat untukmu.</h1>
            {!hunt.unlocked ? <LetterLock onSearch={() => {
              hunt.setResumePhoto(photo);
              close();
            }}/> : opened ? <LetterPaper photo={selected && !badPhotos.has(selected.src) ? selected : undefined}/> :
              stage === 'prelude' ?
                <button type="button" className="qs-prelude" autoFocus onClick={() => setStage('reading')}>
                  <span>{story.letter.prelude}</span>
                  <small>Langsung baca <ArrowRight size={15}/></small>
                </button> :
                <SealedLetter opening={stage === 'opening'} onOpen={() => setStage(still ? 'reading' : 'opening')}/>}
          </>}
        </section>
      </main>
      <footer className="qs-footer">
        {chapter > 0 ? <button className="qs-text-button" onClick={() => go(chapter - 1)}><ArrowLeft size={17}/> Kembali</button> : <span/>}
        <span className="qs-chapter-label">{chapters[chapter]}</span>
        {chapter === 1 || chapter === 2 ? <button className="qs-primary qs-next" onClick={() => go(chapter + 1)}>Lanjut <ArrowRight size={17}/></button> : chapter === 3 && opened ? <button className="qs-text-button" onClick={replay}><RotateCcw size={16}/> Ulangi</button> : <span/>}
      </footer>
    </dialog>
  );
}
