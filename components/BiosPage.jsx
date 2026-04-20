'use client'
import Link from 'next/link'
import { ArrowLeft, AlertTriangle, CheckCircle, Download, Cpu, RefreshCw, ShieldCheck } from 'lucide-react'

const steps = [
  {
    icon: <Download size={22} />, color: '#64dc78',
    title: '1. Download Driver dari Situs Resmi',
    body: 'Kunjungi situs resmi pabrikan laptop kamu (ASUS, Lenovo, HP, Dell, Acer, MSI). Masukkan model laptop di kolom pencarian, pilih OS Windows 10/11, lalu download semua driver yang tersedia termasuk Chipset, LAN, Audio, Bluetooth, dan GPU.',
  },
  {
    icon: <Cpu size={22} />, color: '#a855f7',
    title: '2. Cek Versi BIOS Saat Ini',
    body: 'Tekan Win + R, ketik "msinfo32" lalu Enter. Lihat baris BIOS Version/Date. Catat versi ini. Buka situs pabrikan dan bandingkan dengan versi BIOS terbaru. Update hanya jika ada versi lebih baru.',
  },
  {
    icon: <AlertTriangle size={22} />, color: '#f59e0b',
    title: '3. Persiapan Sebelum Update BIOS',
    body: 'PENTING: Pastikan baterai laptop minimal 80% atau sambungkan ke charger selama proses. Jangan matikan laptop saat proses update berlangsung. Backup data penting terlebih dahulu. Tutup semua aplikasi yang berjalan.',
  },
  {
    icon: <RefreshCw size={22} />, color: '#64dc78',
    title: '4. Proses Update BIOS',
    body: 'Jalankan file update BIOS yang sudah didownload. Ikuti instruksi di layar. Laptop akan restart otomatis beberapa kali. Jangan interrupt proses ini. Setelah selesai, masuk ke BIOS setup (tekan F2/Del saat booting) dan pilih "Load Optimized Defaults" lalu Save & Exit.',
  },
  {
    icon: <ShieldCheck size={22} />, color: '#64dc78',
    title: '5. Install Driver Setelah Update',
    body: 'Setelah BIOS update selesai, install driver satu per satu dimulai dari Chipset → LAN → Audio → Bluetooth → GPU. Restart setelah setiap driver jika diminta. Cek Device Manager untuk memastikan tidak ada tanda seru kuning.',
  },
]

const warnings = [
  'Jangan update BIOS jika laptop berfungsi normal tanpa masalah',
  'Gunakan power supply, jangan hanya baterai',
  'Download BIOS hanya dari situs resmi pabrikan',
  'Jangan interrupt proses update meski tampak lama',
  'Update BIOS yang gagal bisa membrick laptop',
]

export default function BiosPage() {
  return (
    <div className="bios-page">
      <div className="bios-bg"><div className="bios-orb1" /><div className="bios-orb2" /></div>

      <div className="bios-container">
        <Link href="/" className="bios-back"><ArrowLeft size={15} /> Kembali ke Portfolio</Link>

        <div className="bios-header">
          <div className="bios-tag">
            <Cpu size={13} /> Hardware Guide
          </div>
          <h1 className="bios-title">Panduan Update BIOS & Driver Laptop</h1>
          <p className="bios-sub">Langkah-langkah aman update BIOS dan install driver di Pematang Siantar. Jika ragu, hubungi kami untuk jasa update profesional.</p>
        </div>

        {/* Warning box */}
        <div className="bios-warning">
          <div className="bios-warning-header"><AlertTriangle size={18} /> Peringatan Penting</div>
          <ul>
            {warnings.map((w, i) => <li key={i}><span>⚠</span> {w}</li>)}
          </ul>
        </div>

        {/* Steps */}
        <div className="bios-steps">
          {steps.map((s, i) => (
            <div key={i} className="bios-step card">
              <div className="bios-step-icon" style={{ background: `${s.color}18`, border: `1px solid ${s.color}30`, color: s.color }}>
                {s.icon}
              </div>
              <div className="bios-step-body">
                <h3 style={{ color: s.color }}>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Success checklist */}
        <div className="bios-checklist card">
          <h3 className="bios-check-title"><CheckCircle size={18} style={{color:'var(--accent)'}} /> Checklist Setelah Update</h3>
          <ul>
            {['Laptop booting normal', 'Semua driver terinstall (cek Device Manager)', 'WiFi dan Bluetooth berfungsi', 'Audio berfungsi normal', 'Suhu laptop normal', 'Performa tidak berubah/meningkat'].map((c, i) => (
              <li key={i}><span className="check-tick">✓</span> {c}</li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="bios-cta card">
          <div>
            <h3>Tidak yakin melakukan sendiri?</h3>
            <p>Kami menyediakan jasa update BIOS & driver profesional di Pematang Siantar. Aman, cepat, bergaransi.</p>
          </div>
          <a href="https://wa.me/6289509789282" target="_blank" rel="noreferrer" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Hubungi via WhatsApp
          </a>
        </div>

        <Link href="/" className="btn btn-outline bios-back-btn">← Kembali ke Portfolio</Link>
      </div>
    </div>
  )
}
