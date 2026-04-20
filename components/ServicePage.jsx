'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, CheckCircle, MessageCircle, Clock, DollarSign, Shield, Star } from 'lucide-react'

const services = {
  'install-driver-nvidia': {
    title: 'Install Driver NVIDIA',
    subtitle: 'Solusi driver VGA yang bermasalah',
    icon: '🎮',
    color: '#76b900',
    price: 'Rp30.000 – Rp50.000',
    duration: '30–60 menit',
    warranty: '7 hari garansi',
    description: `Driver NVIDIA yang bermasalah menyebabkan layar hitam, blue screen, atau performa GPU yang buruk. Kami menggunakan metode DDU (Display Driver Uninstaller) untuk clean install yang benar-benar bersih dan bebas error.`,
    includes: [
      'Download driver NVIDIA versi terbaru dari situs resmi',
      'Clean uninstall driver lama menggunakan DDU',
      'Install driver baru via Safe Mode',
      'Verifikasi driver di Device Manager',
      'Test performa GPU setelah install',
      'Fix error "Display driver stopped responding"',
    ],
    problems: [
      'Layar hitam saat masuk Windows',
      'Error DRIVER_IRQL_NOT_LESS_OR_EQUAL',
      'GPU tidak terdeteksi di Device Manager',
      'FPS sangat rendah di game',
      'Driver gagal install berulang kali',
    ],
    steps: [
      { n: '01', title: 'Diagnosa', desc: 'Cek kondisi driver dan GPU saat ini via Device Manager dan GPU-Z.' },
      { n: '02', title: 'Download', desc: 'Download DDU dan driver terbaru dari nvidia.com sesuai model GPU.' },
      { n: '03', title: 'Clean Uninstall', desc: 'Boot ke Safe Mode, jalankan DDU untuk bersihkan semua file driver lama.' },
      { n: '04', title: 'Install', desc: 'Install driver baru dengan opsi Clean Installation untuk hasil terbaik.' },
      { n: '05', title: 'Verifikasi', desc: 'Test GPU dengan benchmark ringan, pastikan suhu dan performa normal.' },
    ],
  },
  'install-ulang-windows': {
    title: 'Install Ulang Windows',
    subtitle: 'Fresh install Windows 10 / 11',
    icon: '🪟',
    color: '#0078d4',
    price: 'Rp100.000 – Rp150.000',
    duration: '1–2 jam',
    warranty: '3 hari garansi',
    description: `Install ulang Windows dari nol menggunakan ISO resmi dari Microsoft. Termasuk semua driver hardware, software dasar, dan aktivasi. Laptop kamu akan terasa seperti baru kembali.`,
    includes: [
      'Windows 10 atau Windows 11 (sesuai permintaan)',
      'ISO resmi dari Microsoft — bukan bajakan',
      'Semua driver dari situs resmi pabrikan laptop',
      'Browser (Chrome/Firefox)',
      'Microsoft Office (aktivasi basic)',
      'Antivirus & media player',
    ],
    problems: [
      'Windows sangat lambat dan sering hang',
      'Terkena virus atau ransomware parah',
      'Windows corrupt tidak bisa booting',
      'Ingin fresh start bersih',
      'Setelah upgrade SSD baru',
    ],
    steps: [
      { n: '01', title: 'Backup Data', desc: 'Pastikan semua data penting sudah dipindahkan ke drive lain atau USB.' },
      { n: '02', title: 'Buat Bootable', desc: 'Buat USB bootable Windows dengan Rufus menggunakan ISO resmi Microsoft.' },
      { n: '03', title: 'Install', desc: 'Boot dari USB, format partisi C, install Windows bersih.' },
      { n: '04', title: 'Driver', desc: 'Install semua driver: chipset, LAN, WiFi, audio, Bluetooth, GPU.' },
      { n: '05', title: 'Software', desc: 'Install browser, Office, antivirus, dan software dasar lainnya.' },
    ],
  },
  'ganti-thermal-paste': {
    title: 'Ganti Thermal Paste',
    subtitle: 'Atasi laptop panas berlebih',
    icon: '🔧',
    color: '#ff6b35',
    price: 'Rp80.000 – Rp200.000',
    duration: '45–90 menit',
    warranty: '14 hari garansi',
    description: `Thermal paste yang mengering menyebabkan suhu CPU melonjak drastis dan performa menurun akibat throttling. Penggantian thermal paste berkualitas akan menurunkan suhu 15–35°C secara signifikan.`,
    includes: [
      'Bongkar laptop dengan aman',
      'Bersihkan kipas dari debu',
      'Hapus thermal paste lama dari CPU & GPU',
      'Aplikasi thermal paste premium (Noctua NT-H1 / Arctic MX-4)',
      'Pasang kembali dan test suhu',
      'Laporan suhu sebelum vs sesudah',
    ],
    problems: [
      'Suhu CPU di atas 90°C saat ringan',
      'Laptop sering mati sendiri',
      'Kipas berputar kencang terus-menerus',
      'Performa game/render menurun tiba-tiba',
      'Laptop terasa sangat panas di bawah',
    ],
    steps: [
      { n: '01', title: 'Cek Suhu', desc: 'Monitor suhu CPU/GPU menggunakan HWMonitor untuk baseline.' },
      { n: '02', title: 'Bongkar', desc: 'Buka casing laptop, lepas heatsink dan kipas dengan hati-hati.' },
      { n: '03', title: 'Bersihkan', desc: 'Hapus thermal paste lama dengan IPA 90%, bersihkan debu di kipas.' },
      { n: '04', title: 'Aplikasi', desc: 'Oleskan thermal paste baru secukupnya di tengah CPU/GPU chip.' },
      { n: '05', title: 'Test', desc: 'Pasang kembali, nyalakan, monitor suhu — harusnya turun 15-35°C.' },
    ],
  },
  'cleaning-laptop': {
    title: 'Cleaning Laptop',
    subtitle: 'Bersihkan debu dan kotoran laptop',
    icon: '💨',
    color: '#f59e0b',
    price: 'Rp50.000 – Rp100.000',
    duration: '30–60 menit',
    warranty: '7 hari garansi',
    description: `Debu yang menumpuk di kipas dan heatsink menghambat aliran udara dan membuat suhu laptop naik signifikan. Cleaning rutin setiap 6–12 bulan menjaga laptop tetap dingin dan performa optimal.`,
    includes: [
      'Bongkar casing laptop',
      'Bersihkan kipas CPU/GPU dari debu',
      'Bersihkan heatsink dan saluran udara',
      'Bersihkan keyboard dari kotoran',
      'Lap layar dengan microfiber',
      'Test suhu pasca cleaning',
    ],
    problems: [
      'Laptop sangat panas meski pemakaian ringan',
      'Bunyi kipas berisik dan kasar',
      'Performa menurun karena throttling',
      'Belum pernah dibersihkan lebih dari 1 tahun',
      'Laptop gaming yang sering dipakai intensif',
    ],
    steps: [
      { n: '01', title: 'Buka Casing', desc: 'Buka casing belakang laptop dengan hati-hati menggunakan plastic pry tool.' },
      { n: '02', title: 'Bersihkan Kipas', desc: 'Semprot kipas dengan compressed air, bersihkan bilah kipas satu per satu.' },
      { n: '03', title: 'Heatsink', desc: 'Bersihkan sirip heatsink dari gumpalan debu yang menyumbat.' },
      { n: '04', title: 'Rakitan', desc: 'Pasang kembali semua komponen, kencangkan baut.' },
      { n: '05', title: 'Test', desc: 'Nyalakan laptop, monitor suhu, pastikan bunyi kipas normal.' },
    ],
  },
  'troubleshooting-software': {
    title: 'Troubleshooting Software',
    subtitle: 'Diagnosa dan perbaiki masalah software',
    icon: '🛠️',
    color: '#22c55e',
    price: 'Rp25.000 – Rp75.000',
    duration: '30–120 menit',
    warranty: '3 hari garansi',
    description: `Dari error Windows yang misterius, laptop lemot karena malware, hingga software crash berulang — kami diagnosa dan perbaiki masalah software kamu dengan cepat dan tepat.`,
    includes: [
      'Diagnosa lengkap masalah software',
      'Scan dan hapus virus/malware',
      'Perbaiki error Windows (BSOD, startup repair)',
      'Optimasi performa Windows',
      'Update driver yang bermasalah',
      'Perbaikan registry dan file sistem',
    ],
    problems: [
      'Blue Screen of Death (BSOD) berulang',
      'Windows tidak bisa booting',
      'Aplikasi crash atau error terus-menerus',
      'Laptop sangat lambat karena malware',
      'Error "Windows tidak dapat menemukan file"',
    ],
    steps: [
      { n: '01', title: 'Diagnosa', desc: 'Cek Event Viewer, error code, dan gejala untuk identifikasi masalah.' },
      { n: '02', title: 'Scan Malware', desc: 'Jalankan Malwarebytes dan Windows Defender untuk hapus ancaman.' },
      { n: '03', title: 'Perbaikan', desc: 'Jalankan SFC /scannow, DISM, atau Startup Repair sesuai masalah.' },
      { n: '04', title: 'Optimasi', desc: 'Bersihkan startup apps, hapus file sampah, update software.' },
      { n: '05', title: 'Verifikasi', desc: 'Test ulang semua fungsi, pastikan masalah sudah selesai.' },
    ],
  },
}

export default function ServicePage() {
  const { slug } = useParams()
  const svc = services[slug]

  if (!svc) return (
    <div className="svc-notfound">
      <h2>Layanan tidak ditemukan</h2>
      <Link href="/#services" className="btn btn-primary">← Kembali ke Layanan</Link>
    </div>
  )

  return (
    <div className="svc-page">
      <div className="svc-bg">
        <div className="svc-orb1" style={{background: `radial-gradient(circle, ${svc.color}12 0%, transparent 70%)`}}/>
        <div className="svc-orb2"/>
      </div>

      <div className="svc-container">
        <Link href="/#services" className="svc-back">
          <ArrowLeft size={15}/> Kembali ke Layanan
        </Link>

        {/* Hero header */}
        <div className="svc-hero">
          <div className="svc-icon-big" style={{background:`${svc.color}15`, border:`2px solid ${svc.color}30`}}>
            <span>{svc.icon}</span>
          </div>
          <div>
            <div className="svc-badge" style={{color: svc.color, background:`${svc.color}12`, border:`1px solid ${svc.color}28`}}>
              Jasa Profesional
            </div>
            <h1 className="svc-title">{svc.title}</h1>
            <p className="svc-subtitle">{svc.subtitle}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="svc-stats">
          <div className="svc-stat">
            <DollarSign size={18} style={{color: svc.color}}/>
            <div>
              <span className="svc-stat-label">Harga</span>
              <span className="svc-stat-val" style={{color: svc.color}}>{svc.price}</span>
            </div>
          </div>
          <div className="svc-stat">
            <Clock size={18} style={{color: svc.color}}/>
            <div>
              <span className="svc-stat-label">Durasi</span>
              <span className="svc-stat-val">{svc.duration}</span>
            </div>
          </div>
          <div className="svc-stat">
            <Shield size={18} style={{color: svc.color}}/>
            <div>
              <span className="svc-stat-label">Garansi</span>
              <span className="svc-stat-val">{svc.warranty}</span>
            </div>
          </div>
          <div className="svc-stat">
            <Star size={18} style={{color: svc.color}}/>
            <div>
              <span className="svc-stat-label">Rating</span>
              <span className="svc-stat-val">★★★★★</span>
            </div>
          </div>
        </div>

        <div className="svc-body">
          <div className="svc-left">
            {/* Description */}
            <div className="svc-section card">
              <h2>Tentang Layanan</h2>
              <p>{svc.description}</p>
            </div>

            {/* Steps */}
            <div className="svc-section card">
              <h2>Proses Pengerjaan</h2>
              <div className="svc-steps">
                {svc.steps.map(s => (
                  <div key={s.n} className="svc-step">
                    <div className="svc-step-num" style={{background:`${svc.color}18`, color: svc.color, border:`1px solid ${svc.color}30`}}>
                      {s.n}
                    </div>
                    <div>
                      <div className="svc-step-title">{s.title}</div>
                      <div className="svc-step-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="svc-right">
            {/* Includes */}
            <div className="svc-section card">
              <h2>Yang Sudah Termasuk</h2>
              <ul className="svc-includes">
                {svc.includes.map(item => (
                  <li key={item}>
                    <CheckCircle size={14} style={{color: svc.color, flexShrink:0}}/>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Problems solved */}
            <div className="svc-section card">
              <h2>Masalah yang Kami Atasi</h2>
              <ul className="svc-problems">
                {svc.problems.map(p => (
                  <li key={p}><span style={{color: svc.color}}>▸</span>{p}</li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="svc-cta" style={{borderColor:`${svc.color}30`, background:`${svc.color}08`}}>
              <p>Siap memperbaiki laptop kamu?</p>
              <a
                href={`https://wa.me/6289509789282?text=Halo Rafael! Saya ingin menggunakan jasa ${svc.title}.`}
                target="_blank" rel="noreferrer"
                className="btn btn-primary svc-wa-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Pesan via WhatsApp
              </a>
              <p className="svc-cta-note">Respon cepat · Pematang Siantar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
