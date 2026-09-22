'use client';

import { createElement, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export default function QRScanner({ onScanSuccess }: QRScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    scannerRef.current = new Html5QrcodeScanner(
      'qr-reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      },
      /* verbose= */ false
    );

    scannerRef.current.render(
      (decodedText) => {
        if (scannerRef.current) {
          scannerRef.current.clear();
        }
        onScanSuccess(decodedText);
      },
      (errorMessage) => {
        // Handle scan error / silent
      }
    );

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(console.error);
      }
    };
  }, [onScanSuccess]);

  return createElement(
    'div',
    {
      className:
        'w-full max-w-md mx-auto p-4 border-2 border-amber-500/50 rounded-xl bg-slate-900/80 shadow-2xl backdrop-blur',
    },
    createElement(
      'h2',
      { className: 'text-center font-bold text-amber-400 mb-4 text-lg' },
      'Arahkan QR KTM ke Kamera'
    ),
    createElement('div', {
      id: 'qr-reader',
      className: 'overflow-hidden rounded-lg border border-slate-700',
    })
  );
}