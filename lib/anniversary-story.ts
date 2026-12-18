// Edit this file to change the experience for everyone after redeployment.
// Relative media paths are resolved against the deployed site's base URL.
import { demoPhotos } from './memory-data';

export type StoryPhoto = { src: string; caption?: string; alt: string };
export type StoryMoment = { date: string; title: string; description?: string };
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const anniversaryStory = {
  opening: {
    title: 'Ada sesuatu untukmu.',
    subtitle: 'Sebelum membaca suratnya, mari kembali sebentar ke cerita kita.',
  },
  // Replace this list with selected photos, e.g.
  // { src: asset('anniversary/photos/01.jpg'), caption: '...', alt: 'Foto kita' }
  photos: demoPhotos.filter(p => p.url).map(p => ({ src: p.url!, alt: p.title })) as StoryPhoto[],
  // Add your own real dates in chronological order (YYYY-MM-DD).
  moments: [
    { date: '2023-12-23', title: 'Awal cerita kita' },
    { date: '2026-12-23', title: 'Tiga tahun bersama' },
  ] as StoryMoment[],
  // Set src to asset('anniversary/music.mp3') after uploading the file.
  music: { src: '', title: '' },
  letter: {
    title: 'Untukmu.',
    // Each entry is a paragraph; write your letter here.
    paragraphs: [] as string[],
    signature: '',
  },
};

export { asset as anniversaryAsset };
