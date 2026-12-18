'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Music2, Pause, Play, RotateCcw, Volume2, X } from 'lucide-react';
import { anniversaryStory as story } from '@/lib/anniversary-story';
import './question-story.css';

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
  const [chapter, setChapter] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [auto, setAuto] = useState(false);
  const [opened, setOpened] = useState(false);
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
    if (audio.current) audio.current.volume = Math.max(0, Math.min(1, volume / 100));
  }, [volume]);
  useEffect(() => {
    if (!auto || chapter !== 1 || photos.length < 2 || reducedMotion) return;
    const timer = window.setInterval(() => setPhoto(p => (p + 1) % photos.length), 4500);
    return () => window.clearInterval(timer);
  }, [auto, chapter, photos.length, reducedMotion]);
  const startMusic = () => {
    if (audio.current) {
      setAudioError(false);
      audio.current.play().catch(() => setAudioError(true));
    }
  };
  const move = (direction: number) => {
    setAuto(false);
    setPhoto(p => (p + direction + photos.length) % Math.max(1, photos.length));
  };
  const go = (next: number) => {
    setAuto(false);
    setChapter(next);
    if (next === 3) setOpened(false);
  };
  const close = () => { audio.current?.pause(); dialog.current?.close(); };
  const replay = () => { setPhoto(0); setOpened(false); go(0); if (audio.current) audio.current.currentTime = 0; };
  return (
    <dialog ref={dialog} className={`qs-dialog qs-chapter-${chapter}${reducedMotion ? ' qs-motion-off' : ''}`} aria-label="?" lang="id"
      onClose={onClose} onClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}>
      {hasMusic && <audio ref={audio} src={story.music.src} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true); }} />}
      <div className="qs-atmosphere" aria-hidden="true"><i/><i/><i/><div className="qs-grain"/></div>
      <header className="qs-header">
        <span className="qs-brand">?</span>
        <div className="qs-progress" aria-label={`Bab ${chapter + 1} dari ${chapters.length}: ${chapters[chapter]}`}>
          {chapters.map((label, index) => <span key={label} className={index <= chapter ? 'qs-progress-filled' : ''} title={label}/>)}
        </div>
        <div className="qs-tools">
          {hasMusic && <button type="button" className={`qs-sound${playing ? ' qs-playing' : ''}`} aria-label={playing ? 'Jeda lagu' : 'Putar lagu'} onClick={() => playing ? audio.current?.pause() : startMusic()}>{playing ? <Volume2 size={18}/> : <Music2 size={18}/>}<span className="qs-equalizer"><i/><i/><i/></span></button>}
          <button type="button" className="qs-icon" aria-label="Tutup ?" onClick={close}><X size={21}/></button>
        </div>
      </header>
      {audioError && <p className="qs-audio-error" role="status">Lagu belum dapat diputar. Coba tombol musik lagi.</p>}
      <main ref={main} className="qs-main">
        <section className={`qs-scene qs-scene-${chapter}`} key={chapter}>
          {chapter === 0 && <>
            <div className="qs-orbit" aria-hidden="true"><span/><span/><span/><b>23</b><small>12 · 23</small></div>
            <p className="qs-kicker">23.12.2023 — 23.12.2026</p>
            <h1 ref={heading} tabIndex={-1}>{story.opening.title}</h1>
            <p className="qs-subtitle">{story.opening.subtitle}</p>
            <button className="qs-primary" onClick={() => { startMusic(); go(1); }}>Mulai cerita kita <ArrowRight size={19}/></button>
            {hasMusic && <p className="qs-hint">Nyalakan suara untuk menikmati ceritanya.</p>}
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
                {!reducedMotion && photos.length > 1 && <button className="qs-text-button" onClick={() => setAuto(v => !v)}>{auto ? <Pause size={15}/> : <Play size={15}/>} {auto ? 'Jeda' : 'Slideshow'}</button>}
              </div>
            </> : <div className="qs-photo-empty">Foto akan ditambahkan di sini.</div>}
          </>}
          {chapter === 2 && <>
            <h1 ref={heading} tabIndex={-1}>Tanggal yang berarti.</h1>
            <div className="qs-timeline">{[...story.moments].sort((a,b) => a.date.localeCompare(b.date)).map((moment, i) => <article key={i} style={{ '--qs-delay': `${Math.min(i, 10) * 130}ms` } as React.CSSProperties}><span className="qs-timeline-dot"/><time dateTime={moment.date}>{dateLabel(moment.date)}</time><h2>{moment.title}</h2>{moment.description && <p>{moment.description}</p>}</article>)}</div>
          </>}
          {chapter === 3 && <>
            <h1 ref={heading} tabIndex={-1}>Satu hal terakhir.</h1>
            {!opened ? <button className="qs-envelope-button" onClick={() => setOpened(true)}><span className="qs-envelope" aria-hidden="true"><i/><b>23</b></span><span>Buka surat <ArrowRight size={17}/></span></button> :
              <article className="qs-letter" aria-label="Surat cinta"><time>23 Desember 2026</time><h2>{story.letter.title}</h2>{story.letter.paragraphs.length ? story.letter.paragraphs.map((p, i) => <p key={i} style={{ '--qs-delay': `${Math.min(i, 8) * 100}ms` } as React.CSSProperties}>{p}</p>) : <p className="qs-letter-placeholder">Suratnya belum ditulis.</p>}{story.letter.signature && <p className="qs-signature">{story.letter.signature}</p>}<span className="qs-letter-heart" aria-hidden="true">♥</span></article>}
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
