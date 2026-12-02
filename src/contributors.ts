// Kontributor Arcade Hub.
//
// Mau muncul di sini? Tambahkan dirimu lewat Pull Request:
//   1. Fork repo, edit file ini.
//   2. Tambahkan satu objek ke array di bawah (urut dari yang paling awal berkontribusi).
//   3. `github` cukup username-nya saja, avatar diambil otomatis dari GitHub.
//   4. `core: true` hanya untuk tim inti/maintainer.
//   5. Buka PR. Itu saja!
//
// Field: name (wajib), github (username, opsional), web (URL, opsional),
//        bio (1-2 kalimat, opsional), tags (array, mis. ['Engineering']), core (boolean).

export interface Contributor {
  name: string
  github?: string
  web?: string
  bio?: string
  tags?: string[]
  core?: boolean
}

export const CONTRIBUTORS: Contributor[] = [
  {
    name: 'Ravi Arnan',
    github: 'ravi-arnan',
    web: '',
    bio: 'Pembuat & maintainer Arcade Hub. Fasilitator Google Cloud Arcade 2026, ngoding tool gratis buat komunitas.',
    tags: ['Engineering', 'Direction'],
    core: true,
  },
  {
    name: 'Sulistiyanto Tiyan',
    github: '',
    web: '',
    bio: 'Peserta Google Cloud Arcade 2026 yang bantu Arcade Hub lewat laporan bug.',
    tags: ['Bug Report'],
  },
  {
    name: 'Edi Pamungkas',
    github: 'edhipamungkas',
    web: '',
    bio: 'Mahasiswa FMIPA Universitas Negeri Makassar & Peserta Google Cloud Arcade 2026 yang ikut berkontribusi di komunitas Arcade Hub.',
    tags: ['Programming', 'Community'],
  },
  {
    name: 'Tama Dio',
    github: '',
    web: '',
    bio: 'Peserta Google Cloud Arcade 2026 yang bantu Arcade Hub lewat laporan badge keahlian yang selesai tapi tidak menambah poin.',
    tags: ['Bug Report'],
  },
  {
    name: 'Leontinus',
    github: '',
    web: '',
    bio: 'Peserta Google Cloud Arcade 2026 yang melaporkan 11 game Arcade tidak terbaca di kalkulator, membantu perbaikan deteksi badge game.',
    tags: ['Bug Report'],
  },
  {
    name: 'Harfi Alfaraby',
    github: 'harfialpharaby',
    web: 'https://hopingharfi.com/',
    bio: 'Peserta Google Cloud Arcade 2026 yang bantu peningkatan UI/UX Arcade Hub.',
    tags: ['Frontend Engineer', 'UI/UX'],
  },
]
