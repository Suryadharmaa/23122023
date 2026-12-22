// Edit this file to change the experience for everyone after redeployment.
// Relative media paths are resolved against the deployed site's base URL.
import { demoPhotos } from './memory-data';

export type StoryPhoto = { src: string; caption?: string; alt: string };
export type StoryMoment = { date: string; title: string; description?: string };
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const anniversaryStory = {
  opening: {
    title: '3 Tahun ',
    emphasis: 'Masih sama kamu',
    subtitle: 'Kalo bisa balik ke 23 Desember aku masih bakal pilih kamu lagi.',
  },
  // Replace this list with selected photos, e.g.
  // { src: asset('anniversary/photos/01.jpg'), caption: '...', alt: 'Foto kita' }
  photos: demoPhotos.filter(p => p.url).map(p => ({ src: p.url!, alt: p.title })) as StoryPhoto[],
  // Add your own real dates in chronological order (YYYY-MM-DD).
  moments: [
    { date: '2023-12-23', title: 'Masih inget pas kamu ngechat aku jam 7' },
    { date: '2026-12-23', title: 'Ga kerasa ini udah 23 Desember ke tiga nya kita' },
  ] as StoryMoment[],
  music: { src: asset('music/perfect.mp3'), title: 'Perfect — Ed Sheeran (Instrumental)' },
  letter: {
    // Draft for the preview. Replace with your own letter before sharing.
    prelude: 'Ada yang aku mau bilang ke kamu',
    title: 'Farah,',
    // Each entry is a paragraph; write your letter here.
    paragraphs: [
      'Waktu milih foto buat kamu, aku malah kepikiran hal-hal yang nggak sempat kita foto, banyak ternyata hal yang kita laluin tapi ternyata itu ga kita dokumentasiin. Kaya pas kita hug for the first time abis aku jatoh di lantai, or even pas kamu lagi sakit tapi tetep mau nemenin aku. Semua itu jadi kenangan yang aku inget banget, ga semua nya aku inget tanggalnya, tapi aku inget banget rasanya.',
      'Aku seneng banget bisa punya kamu, and aku bersyukur banget kamu mau sama aku. Aku ga tau apa yang bakal kejadian di hari, minggu, bulan atau tahun depan, tapi aku mau kamu tau kalo aku bakal tetep ada buat kamu, and aku bakal terus sayang kamu.',
      'Tiga tahun sejak 23 Desember itu, kamu masih jadi orang pertama yang aku pikirin setiap kali aku mau bilang, “Eh, tau nggak?” kaya aku selalu mau cerita ke kamu abt hal-hal kecil yang aku alamin. Aku seneng banget kamu mau jadi temen cerita aku sampe sekarang, aku juga mau kamu tau kalo kamu bebas cerita apa aja ke aku, aku bakal dengerin kamu sampe abis.',
      'Wish aku buat kamu di 23 Desember ini, semoga seluruh mimpi kamu bisa tercapai, selalu dikelilingi orang-orang yang sayang sama kamu, kalo pun ada hal yang bikin kamu down semoga kamu bisa cepet bangkit lagi, dan semoga kita bisa terus bareng.',
    ],
    signature: 'Selamat tiga tahun sayangg.',
    postscript: 'Kamu boleh jadi bocil, fafa, farah, atau apapun yang kamu mau, selama itu KAMU aku bakal tetep sayang.',
  },
};

export { asset as anniversaryAsset };
