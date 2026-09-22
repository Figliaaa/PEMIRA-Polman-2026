import { NextResponse } from 'next/server';
import { db } from '@/db';
import { voters } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { createVotingSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { rawQrData } = await req.json();

    if (!rawQrData) {
      return NextResponse.json({ success: false, message: 'Data QR tidak terbaca' }, { status: 400 });
    }

    // Ekstrak NIM dari QR Code (misal format QR: "NIM:221524001" atau langsung "221524001")
    const nimMatch = rawQrData.match(/\d{8,10}/);
    const nim = nimMatch ? nimMatch[0] : rawQrData.trim();

    // Cari di database DPT
    const voter = await db.query.voters.findFirst({
      where: eq(voters.nim, nim),
    });

    if (!voter) {
      return NextResponse.json({ success: false, message: 'NIM tidak terdaftar dalam DPT!' }, { status: 404 });
    }

    if (voter.hasVoted) {
      return NextResponse.json({ success: false, message: 'NIM ini sudah menggunakan hak pilih!' }, { status: 403 });
    }

    // Buat session voting sementara
    const token = await createVotingSession(voter.nim);

    return NextResponse.json({
      success: true,
      token,
      voter: {
        name: voter.name,
        nim: voter.nim,
        classGroup: voter.classGroup,
      },
    });
  } catch (error) {
    console.error('QR Scan Error:', error);
    return NextResponse.json({ success: false, message: 'Terjadi kesalahan sistem' }, { status: 500 });
  }
}