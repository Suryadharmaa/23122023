// Edit this file to change the experience for everyone after redeployment.
// Relative media paths are resolved against the deployed site's base URL.
import { demoPhotos } from './memory-data';

export type StoryPhoto = { src: string; caption?: string; alt: string };
export type StoryMoment = { date: string; title: string; description?: string };
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const anniversaryStory = {
  opening: {
    title: 'Tiga tahun,',
    emphasis: 'masih kamu.',
    subtitle: 'Kalau bisa kembali ke 23 Desember itu, aku akan memilihmu lagi.',
  },
  // Replace this list with selected photos, e.g.
  // { src: asset('anniversary/photos/01.jpg'), caption: '...', alt: 'Foto kita' }
  photos: demoPhotos.filter(p => p.url).map(p => ({ src: p.url!, alt: p.title })) as StoryPhoto[],
  // Add your own real dates in chronological order (YYYY-MM-DD).
  moments: [
    { date: '2023-12-23', title: 'Awal cerita kita' },
    { date: '2026-12-23', title: 'Tiga tahun bersama' },
  ] as StoryMoment[],
  music: { src: asset('music/perfect.mp3'), title: 'Perfect — Ed Sheeran (Instrumental)' },
  letter: {
    // Draft for the preview. Replace with your own letter before sharing.
    prelude: 'Ada yang nggak tertangkap kamera.',
    title: 'Sayang,',
    // Each entry is a paragraph; write your letter here.
    paragraphs: [
      'Waktu milih foto buat kamu, aku malah kepikiran hal-hal yang nggak sempat kita foto.',
      'Kayak saat aku lihat sesuatu yang lucu, dan bahkan sebelum selesai ketawa, aku udah pengin cerita ke kamu.',
      'Tiga tahun sejak 23 Desember itu, kamu masih jadi orang pertama yang kepikiran setiap kali aku mau bilang, “Eh, tau nggak?”',
      'Aku suka sekali punya kamu untuk diajak bicara tentang apa saja.',
    ],
    signature: 'Selamat tiga tahun, sayang.',
    postscript: 'Besok, kalau ada cerita kecil lagi, aku mau dengar yang punyamu dulu.',
  },
};

export { asset as anniversaryAsset };
