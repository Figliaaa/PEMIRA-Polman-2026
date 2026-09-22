'use client';

import { useState, useEffect } from 'react';
import QRScanner from '@/components/QRScanner';

type Step = 'SCAN' | 'CONFIRM' | 'VOTE' | 'SUCCESS';

export default function VotingPage() {
  const [step, setStep] = useState<Step>('SCAN');
  const [voter, setVoter] = useState<any>(null);
  const [token, setToken] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [candidates, setCandidates] = useState<any[]>([]);

  // Fetch Paslon saat komponen di-load
  useEffect(() => {
    fetch('/api/candidates')
      .then((res) => res.json())
      .then((data) => setCandidates(data.candidates || []));
  }, []);

  // Handle ketika QR ter-scan
  const handleScanSuccess = async (rawQrData: string) => {
    setErrorMsg('');
    try {
      const res = await fetch('/api/auth/qr-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawQrData }),
      });

      const data = await res.json();

      if (!data.success) {
        setErrorMsg(data.message);
        setTimeout(() => setErrorMsg(''), 4000);
        return;
      }

      setVoter(data.voter);
      setToken(data.token);
      setStep('CONFIRM');
    } catch {
      setErrorMsg('Gagal terhubung ke server');
    }
  };

  // Handle Kirim Suara
  const handleCastVote = async (candidateId: number) => {
    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ candidateId }),
      });

      const data = await res.json();

      if (data.success) {
        setStep('SUCCESS');
        // Auto reset setelah 4 detik
        setTimeout(() => {
          setStep('SCAN');
          setVoter(null);
          setToken('');
        }, 4000);
      } else {
        alert(data.message);
      }
    } catch {
      alert('Gagal mengirim suara.');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      {/* HEADER */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-wider text-amber-400">PEMIRA KM POLMAN 2026</h1>
        <p className="text-sm text-slate-400">Sistem Pemungutan Suara Elektronik Terintegrasi</p>
      </header>

      {/* PESAN ERROR */}
      {errorMsg && (
        <div className="mb-6 px-6 py-3 bg-red-900/80 border border-red-500 text-red-200 rounded-lg text-center animate-bounce">
          {errorMsg}
        </div>
      )}

      {/* STEP 1: SCAN QR */}
      {step === 'SCAN' && <QRScanner onScanSuccess={handleScanSuccess} />}

      {/* STEP 2: KONFIRMASI PEMILIH */}
      {step === 'CONFIRM' && voter && (
        <div className="max-w-lg w-full bg-slate-900 p-8 rounded-2xl border border-amber-500/30 text-center shadow-xl">
          <h2 className="text-xl font-bold mb-4 text-amber-300">Konfirmasi Identitas Pemilih</h2>
          <div className="space-y-2 mb-6 text-left bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <p><span className="text-slate-400">Nama:</span> <strong className="text-white">{voter.name}</strong></p>
            <p><span className="text-slate-400">NIM:</span> <strong className="text-white">{voter.nim}</strong></p>
            <p><span className="text-slate-400">Prodi/Kelas:</span> <strong className="text-white">{voter.classGroup} ({voter.major})</strong></p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setStep('SCAN')}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-600 hover:bg-slate-800 transition"
            >
              Bukan Saya
            </button>
            <button
              onClick={() => setStep('VOTE')}
              className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold text-slate-950 transition"
            >
              Lanjut Memilih
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SURAT SUARA / BILIK SUARA */}
      {step === 'VOTE' && (
        <div className="max-w-4xl w-full">
          <h2 className="text-2xl font-bold text-center mb-8 text-amber-300">Surat Suara Digital Presiden KM</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {candidates.map((paslon) => (
              <div key={paslon.id} className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col items-center shadow-xl transition">
                <div className="w-16 h-16 rounded-full bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center mb-4">
                  0{paslon.candidateNumber}
                </div>
                <h3 className="text-lg font-bold text-center">{paslon.presidentialName} & {paslon.vicePresidentialName}</h3>
                <p className="text-xs text-slate-400 my-4 text-center italic">"{paslon.vision}"</p>
                <button
                  onClick={() => handleCastVote(paslon.id)}
                  className="mt-auto w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition shadow-lg"
                >
                  PILIH PASLON 0{paslon.candidateNumber}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4: SUKSES */}
      {step === 'SUCCESS' && (
        <div className="text-center bg-slate-900 p-10 rounded-2xl border border-green-500/50 shadow-2xl">
          <div className="text-6xl mb-4">✨</div>
          <h2 className="text-3xl font-bold text-green-400 mb-2">Suara Berhasil Disimpan!</h2>
          <p className="text-slate-400">Terima kasih telah berpartisipasi dalam Pemira KM POLMAN 2026.</p>
          <p className="text-xs text-slate-500 mt-6">Layar akan otomatis kembali dalam 4 detik...</p>
        </div>
      )}
    </main>
  );
}