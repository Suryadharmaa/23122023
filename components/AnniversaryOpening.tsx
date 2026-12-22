'use client';

import { useEffect, useRef, useState } from 'react';
import type { Photo } from '@/lib/memory-data';
import './anniversary-opening.css';

export const anniversaryOpeningSeenKey = 'memory-desktop-anniversary-opening-v1';

type Props = {
  photos: Photo[];
  reducedMotion: boolean;
  onDone: () => void;
};

export default function AnniversaryOpening({ photos, reducedMotion, onDone }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const revealHeading = useRef<HTMLHeadingElement>(null);
  const [opened, setOpened] = useState(false);
  const openingPhotos = photos.filter(photo => photo.url).slice(0, 3);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  useEffect(() => {
    if (opened) {
      if (dialog.current) dialog.current.scrollTop = 0;
      revealHeading.current?.focus();
    }
  }, [opened]);

  return (
    <dialog
      ref={dialog}
      className={`anniversary-opening${reducedMotion ? ' anniversary-reduced-motion' : ''}`}
      lang="id"
      aria-labelledby={opened ? 'anniversary-reveal-title' : 'anniversary-opening-title'}
      onClose={onDone}
    >
      <div className="anniversary-opening-inner">
        {opened ? (
          <section className="anniversary-reveal">
            <p className="anniversary-date"><time dateTime="2023-12-23">23 Desember 2023</time></p>
            <h1 id="anniversary-reveal-title" ref={revealHeading} tabIndex={-1}>Happy 3rd Anniversary!</h1>
            {openingPhotos.length > 0 && (
              <div className="anniversary-photo-strip">
                {openingPhotos.map(photo => (
                  <figure key={photo.id} className="anniversary-photo">
                    <img src={photo.url} alt={photo.title} decoding="async" />
                  </figure>
                ))}
              </div>
            )}
            <button type="button" className="anniversary-primary" onClick={() => dialog.current?.close()}>
              Masuk ke desktop <span aria-hidden="true">↗</span>
            </button>
          </section>
        ) : (
          <section className="anniversary-invitation">
            <p className="anniversary-date"><time dateTime="2023-12-23">23 Desember 2023</time></p>
            <h1 id="anniversary-opening-title">3 years!!</h1>
            <button type="button" className="anniversary-open-envelope" onClick={() => setOpened(true)}>
              <span className="anniversary-envelope" aria-hidden="true">
                <span className="anniversary-envelope-flap" />
                <span className="anniversary-seal">23</span>
              </span>
              <span className="anniversary-primary">Buka amplop <span aria-hidden="true">↗</span></span>
            </button>
            <button type="button" className="anniversary-skip" onClick={() => dialog.current?.close()}>
              Lewati
            </button>
          </section>
        )}
      </div>
    </dialog>
  );
}
