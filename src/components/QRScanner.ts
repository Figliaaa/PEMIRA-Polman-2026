'use client';

import { createElement, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export default function QRScanner({ onScanSuccess }: QRScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const onScanSuccessRef = useRef(onScanSuccess);

  useEffect(() => {
    onScanSuccessRef.current = onScanSuccess;
  }, [onScanSuccess]);

  useEffect(() => {
    let isCancelled = false;

    const timer = setTimeout(() => {
      if (isCancelled) return;

      const container = document.getElementById('qr-reader');
      if (container) {
        container.innerHTML = '';
      }

      const scanner = new Html5QrcodeScanner(
        'qr-reader',
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        /* verbose= */ false
      );
      scannerRef.current = scanner;

      scanner.render(
        (decodedText) => {
          scanner.clear().catch(console.error);
          onScanSuccessRef.current(decodedText);
        },
        () => {
          // Handle scan error / silent
        }
      );
    }, 0);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      if (scannerRef.current) {
        const scanner = scannerRef.current;
        scannerRef.current = null;
        scanner.clear().catch(console.error);
      }
    };
  }, []);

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