import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Album, Clover, Flower2, KeyRound, LockKeyhole, Moon, Shell, X } from 'lucide-react';
import './collection.css';

const pieces = [
  { name:'Bulan', Icon:Moon, code:'02', color:'#976011', paper:'#ffebba' },
  { name:'Bunga', Icon:Flower2, code:'28', color:'#a33661', paper:'#ffd9e5' },
  { name:'Kerang', Icon:Shell, code:'05', color:'#285eab', paper:'#cee8ff' },
  { name:'Semanggi', Icon:Clover, code:'07', color:'#236b4e', paper:'#d7f4d8' },
];
const clues = {
  finder:'Di tempat folder dan berkas disimpan.',
  photos:'Di antara foto-foto kita.',
  music:'Di dekat album lagu di laptop ini.',
  spotify:'Di aplikasi hijau tempat menyimpan tautan lagu.',
  games:'Di dekat puzzle kucing.',
  pet:'Di rumah si kucing kecil.',
  settings:'Di tempat kamu bisa mengganti wallpaper.',
};
type Place = keyof typeof clues;
type Progress = { places:Place[]; found:boolean[]; unlocked:boolean };
const storageKey = 'anniversary-collection-v1';

function initialProgress(): Progress {
  const pool = Object.keys(clues) as Place[];
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || 'null') as Progress | null;
    if (data && Array.isArray(data.places) && data.places.length === pieces.length &&
      new Set(data.places).size === pieces.length && data.places.every(p => pool.includes(p)) &&
      Array.isArray(data.found) && data.found.length === pieces.length && data.found.every(v => typeof v === 'boolean') &&
      typeof data.unlocked === 'boolean' && (!data.unlocked || data.found.every(Boolean))) return data;
  } catch { /* Start a session collection if storage is unavailable. */ }
  const places = pieces.map(() => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return { places, found:pieces.map(() => false), unlocked:false };
}

export function useCollection() {
  const [progress, setProgress] = useState(initialProgress);
  const [notice, setNotice] = useState<number | null>(null);
  const [temporary, setTemporary] = useState(false);
  const [resumePhoto, setResumePhoto] = useState<number | null>(null);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
    catch { queueMicrotask(() => setTemporary(true)); }
  }, [progress]);
  const count = progress.found.filter(Boolean).length;
  const complete = count === pieces.length;
  function collect(index:number) {
    setProgress(prev => ({ ...prev, found:prev.found.map((v,i) => v || i === index) }));
    setNotice(index);
  }
  function unlock(value:string) {
    if (!complete || value !== pieces.map(item => item.code).join('')) return false;
    setProgress(prev => ({ ...prev, unlocked:true }));
    return true;
  }
  return { ...progress, notice, setNotice, temporary, count, complete, collect, unlock, resumePhoto, setResumePhoto };
}

export const CollectionContext = createContext<ReturnType<typeof useCollection> | null>(null);
export function useHunt() {
  const hunt = useContext(CollectionContext);
  if (!hunt) throw new Error('CollectionContext missing');
  return hunt;
}
function Emblem({ index }: { index:number }) {
  const { Icon, color, paper } = pieces[index];
  return <span className="hc-emblem" style={{color, backgroundColor:paper}}><Icon size={23} strokeWidth={1.7}/></span>;
}

export function Treasure({ place }: { place:Place }) {
  const hunt = useHunt();
  const i = hunt.places.indexOf(place);
  if (i < 0 || hunt.found[i]) return null;
  const label = 'Ambil ' + pieces[i].name;
  return <button type="button" className="hc-treasure" aria-label={label} title={label}
    onClick={() => hunt.collect(i)}><Emblem index={i}/></button>;
}

function Pages() {
  const hunt = useHunt();
  return <>
    <ol className="hc-pages">
      {pieces.map((piece,i) => <li key={piece.name} className={hunt.found[i] ? 'hc-got' : ''}>
        <small>0{i+1}</small>
        {hunt.found[i] ? <Emblem index={i}/> : <piece.Icon size={24} strokeWidth={1.4}/>}
        <span>{piece.name}</span>
        <strong>{hunt.found[i] ? piece.code : '··'}</strong>
      </li>)}
    </ol>
    {hunt.temporary && <p role="status">Koleksi ini hanya tersimpan selama halaman terbuka.</p>}
    {!hunt.complete && <div className="hc-clues">
      {hunt.found.map((found,i) => found ? null :
        <details key={i}><summary>Petunjuk {pieces[i].name}</summary><p>{clues[hunt.places[i]]}</p></details>)}
    </div>}
  </>;
}

export function CollectionMenu({ onReturn }: { onReturn:() => void }) {
  const hunt = useHunt();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (hunt.notice !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [hunt.notice]);
  const title = hunt.notice !== null && hunt.notice >= 0 ? pieces[hunt.notice].name + ' ditemukan!' : 'Koleksi kita';
  return <>
    <button className="hc-menu" aria-label="Koleksi kita" title="Koleksi kita" onClick={() => hunt.setNotice(-1)}>
      <Album size={16}/> <span>Koleksi</span> {hunt.count}/4
    </button>
    {hunt.notice !== null && createPortal(<dialog ref={dialog} className="hc-book" aria-label="Koleksi kita" lang="id" onClose={() => hunt.setNotice(null)}>
      <button className="hc-close" aria-label="Tutup koleksi" onClick={() => dialog.current?.close()}><X size={18}/></button>
      <h2>{title}</h2>
      <p>{hunt.unlocked ? 'Suratmu sudah terbuka.' : hunt.complete ? 'Susun empat pasangan angka dari kiri ke kanan.' : 'Cari empat benda kecil di aplikasi berbeda untuk membuka surat di “?”.'}</p>
      <Pages/>
      <button className="hc-action" onClick={() => {
        dialog.current?.close();
        if (hunt.complete) { hunt.setResumePhoto(hunt.resumePhoto ?? 0); onReturn(); }
      }}>{hunt.complete ? 'Ke surat' : 'Lanjut mencari'}</button>
    </dialog>, document.querySelector('.desktop')!)}
  </>;
}

export function LetterLock({ onSearch }: { onSearch:() => void }) {
  const hunt = useHunt();
  const [digits,setDigits] = useState('');
  const [error,setError] = useState(false);
  return <div className="hc-lock">
    <p><LockKeyhole size={16}/>{hunt.complete ? 'Masukkan kode sesuai urutan koleksi.' : 'Temukan empat benda di desktop untuk membuka surat ini.'}</p>
    <Pages/>
    {hunt.complete ? <form onSubmit={e => {
      e.preventDefault();
      setError(!hunt.unlock(digits));
    }}>
      <input inputMode="numeric" autoComplete="off" aria-label="Kode surat" placeholder="00 00 00 00"
        value={digits.replace(/(\d{2})(?=\d)/g,'$1 ')} aria-invalid={error}
        onChange={e => {setDigits(e.target.value.replace(/\D/g,'').slice(0,8)); setError(false);}}/>
      <button className="qs-primary" disabled={digits.length !== 8}><KeyRound size={17}/>Buka kunci</button>
      {error && <p role="alert">Belum cocok. Cek urutan angka dari kiri ke kanan.</p>}
    </form> : <button className="qs-primary" type="button" onClick={onSearch}><Album size={17}/>Cari di desktop · {hunt.count}/4</button>}
  </div>;
}
