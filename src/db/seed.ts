import { db } from './index';
import { voters, candidates } from './schema';

async function seed() {
  console.log('🌱 Seeding database...');

  // Reset/Insert Paslon
  await db.insert(candidates).values([
    {
      candidateNumber: 1,
      presidentialName: 'Ahmad Fauzi',
      vicePresidentialName: 'Siti Rahma',
      vision: 'Mewujudkan KM POLMAN yang Adaptif, Inovatif, dan Berintegritas.',
      mission: JSON.stringify(['Pengembangan Skill', 'Advokasi Transparan']),
      photoUrl: '/paslon/paslon-1.jpg',
    },
    {
      candidateNumber: 2,
      presidentialName: 'Budi Santoso',
      vicePresidentialName: 'Dewi Lestari',
      vision: 'KM POLMAN Kolaboratif dan Berdampak Bagi Industri.',
      mission: JSON.stringify(['Sinergi DPT', 'Penguatan Riset IoT']),
      photoUrl: '/paslon/paslon-2.jpg',
    },
  ]);

  // Insert Sample DPT
  await db.insert(voters).values([
    { nim: '225443001', name: 'Abdul Majid', classGroup: '2AEC-1', hasVoted: false },
    { nim: '225443008', name: 'Farhan Maulana', classGroup: '2AEC-1', hasVoted: false },
  ]);

  console.log('✅ Seeding selesai!');
}

seed();