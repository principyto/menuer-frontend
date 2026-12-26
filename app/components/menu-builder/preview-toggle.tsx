import { useState } from 'react';
import { MobileFrame } from './mobile-frame';
import { MenuPreview } from './menu-preview';
import { DeviceSelector } from './device-selector';
import type { Menu, Theme } from '@appTypes';

export function PreviewToggle({ menu, theme }: { menu: Menu; theme: Theme | null }) {
  const [open, setOpen] = useState(false);
  const [deviceWidth, setDeviceWidth] = useState(375);

  return (
    <>
      {/* Floating button — visible only below lg */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex size-12 items-center justify-center rounded-full bg-zinc-900 text-white shadow-lg lg:hidden dark:bg-white dark:text-zinc-900"
        aria-label="Abrir vista previa"
      >
        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Slide-up overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col lg:hidden">
          <div className="flex-[0.2] bg-black/40" onClick={() => setOpen(false)} />
          <div className="flex flex-[0.8] flex-col rounded-t-2xl bg-white shadow-2xl dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2 dark:border-zinc-800">
              <DeviceSelector selected={deviceWidth} onChange={setDeviceWidth} />
              <button
                onClick={() => setOpen(false)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="Cerrar vista previa"
              >
                <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <MobileFrame width={Math.min(deviceWidth, window.innerWidth - 48)}>
                <MenuPreview menu={menu} theme={theme} />
              </MobileFrame>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
