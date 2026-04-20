'use client'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Monitor, Wifi, Volume2, Cpu, Bluetooth, Search } from 'lucide-react'
import { useState } from 'react'

const brands = [
  {
    name: 'ASUS',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
    logoText: 'ASUS',
    color: '#1a6aff',
    url: 'https://www.asus.com/support/',
    desc: 'Support resmi ASUS — cari model laptop, download driver & software',
    popular: ['ASUS ROG', 'ASUS VivoBook', 'ASUS ZenBook', 'ASUS TUF Gaming'],
  },
  {
    name: 'Lenovo',
    logoText: 'Lenovo',
    color: '#e60000',
    url: 'https://support.lenovo.com/',
    desc: 'Lenovo Support Center — download driver by serial number atau model',
    popular: ['ThinkPad', 'IdeaPad', 'Legion', 'Yoga'],
  },
  {
    name: 'HP',
    logoText: 'HP',
    color: '#0096d6',
    url: 'https://support.hp.com/drivers',
    desc: 'HP Support — auto-detect laptop model dan download semua driver',
    popular: ['HP Pavilion', 'HP Envy', 'HP Spectre', 'HP Omen'],
  },
  {
    name: 'Dell',
    logoText: 'Dell',
    color: '#007db8',
    url: 'https://www.dell.com/support/home',
    desc: 'Dell Support — masukkan Service Tag untuk driver yang tepat',
    popular: ['Dell Inspiron', 'Dell XPS', 'Dell Latitude', 'Dell Alienware'],
  },
  {
    name: 'Acer',
    logoText: 'Acer',
    color: '#83b81a',
    url: 'https://www.acer.com/ac/en/US/content/support',
    desc: 'Acer Driver & Manuals — cari berdasarkan model number',
    popular: ['Aspire', 'Swift', 'Nitro', 'Predator'],
  },
  {
    name: 'MSI',
    logoText: 'MSI',
    color: '#ff0000',
    url: 'https://www.msi.com/support/download/',
    desc: 'MSI Download Center — driver gaming & professional laptop',
    popular: ['MSI GF63', 'MSI Katana', 'MSI Raider', 'MSI Prestige'],
  },
  {
    name: 'Toshiba / Dynabook',
    logoText: 'Dynabook',
    color: '#e4002b',
    url: 'https://www.dynabook.com/support/downloads.html',
    desc: 'Dynabook (Toshiba) Support — download driver dan firmware',
    popular: ['Satellite', 'Portégé', 'Tecra'],
  },
  {
    name: 'Samsung',
    logoText: 'Samsung',
    color: '#1428a0',
    url: 'https://www.samsung.com/global/galaxy/apps/samsung-update/',
    desc: 'Samsung Update — auto update driver laptop Galaxy Book',
    popular: ['Galaxy Book', 'Galaxy Book Pro', 'Galaxy Book Flex'],
  },
  {
    name: 'Apple / MacBook',
    logoText: 'Apple',
    color: '#555',
    url: 'https://support.apple.com/downloads',
    desc: 'Apple Support Downloads — update macOS dan driver via App Store',
    popular: ['MacBook Air', 'MacBook Pro', 'iMac'],
  },
  {
    name: 'Huawei / Honor',
    logoText: 'Huawei',
    color: '#cf0a2c',
    url: 'https://consumer.huawei.com/en/support/',
    desc: 'Huawei Consumer Support — driver MateBook dan laptop lainnya',
    popular: ['MateBook D', 'MateBook X Pro', 'Honor MagicBook'],
  },
  {
    name: 'Xiaomi / Redmi',
    logoText: 'Xiaomi',
    color: '#ff6900',
    url: 'https://www.mi.com/global/service/support',
    desc: 'Xiaomi Service Support — driver Mi Notebook dan Redmi Book',
    popular: ['Mi Notebook', 'Redmi Book', 'Xiaomi Book'],
  },
  {
    name: 'Razer',
    logoText: 'Razer',
    color: '#00d100',
    url: 'https://mysupport.razer.com/app/answers/detail/a_id/87',
    desc: 'Razer Support — driver Synapse dan laptop gaming Razer Blade',
    popular: ['Razer Blade 14', 'Razer Blade 15', 'Razer Blade 16'],
  },
]

// GPU Driver links
const gpuDrivers = [
  {
    name: 'NVIDIA GeForce',
    color: '#76b900',
    url: 'https://www.nvidia.com/en-us/drivers/',
    desc: 'Driver resmi NVIDIA — auto-detect atau pilih seri GPU manual',
    note: 'GTX, RTX, MX series',
  },
  {
    name: 'AMD Radeon',
    color: '#ed1c24',
    url: 'https://www.amd.com/en/support/download/drivers.html',
    desc: 'AMD Software: Adrenalin Edition — driver GPU dan APU AMD',
    note: 'RX, Vega, integrated Radeon',
  },
  {
    name: 'Intel Graphics',
    color: '#0068b5',
    url: 'https://www.intel.com/content/www/us/en/download-center/home.html',
    desc: 'Intel Download Center — driver Intel HD, UHD, Iris, Arc',
    note: 'Intel HD/UHD/Iris/Arc',
  },
]

// Other essential driver tools
const tools = [
  {
    name: 'DDU (Display Driver Uninstaller)',
    color: '#f59e0b',
    url: 'https://www.guru3d.com/files-details/display-driver-uninstaller-download.html',
    desc: 'Tool wajib untuk clean uninstall driver GPU — hapus total sebelum install ulang',
  },
  {
    name: 'Snappy Driver Installer Origin',
    color: '#22c55e',
    url: 'https://www.snappy-driver-installer.org/',
    desc: 'Auto-detect dan install semua driver yang hilang — offline pack tersedia',
  },
  {
    name: 'Driver Booster (IObit)',
    color: '#0a84ff',
    url: 'https://www.iobit.com/en/driver-booster.php',
    desc: 'Scan dan update semua driver outdated secara otomatis',
  },
  {
    name: 'Device Manager (Windows)',
    color: '#7b2fff',
    url: 'ms-settings:about',
    desc: 'Buka: Win + X → Device Manager — cek driver yang bermasalah (tanda ⚠)',
    isLocal: true,
  },
]

export default function DriverPage() {
  const [search, setSearch] = useState('')

  const filtered = brands.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.popular.some(m => m.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="drv-page">
      <div className="drv-bg"><div className="drv-orb1"/><div className="drv-orb2"/></div>

      <div className="drv-container">
        <Link href="/" className="drv-back"><ArrowLeft size={15}/> Kembali ke Portfolio</Link>

        {/* Header */}
        <div className="drv-header">
          <div className="drv-tag"><Monitor size={13}/> Driver Guide</div>
          <h1 className="drv-title">Website Resmi Driver Semua Brand Laptop</h1>
          <p className="drv-sub">
            Kumpulan link resmi untuk download driver laptop — ASUS, Lenovo, HP, Dell, Acer, MSI, dan banyak lagi.
            Selalu download dari situs resmi untuk keamanan dan kompatibilitas terbaik.
          </p>
        </div>

        {/* Search */}
        <div className="drv-search-wrap">
          <Search size={16} className="drv-search-icon"/>
          <input
            type="text"
            placeholder="Cari brand atau model laptop..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="drv-search"
          />
        </div>

        {/* Laptop Brands */}
        <section className="drv-section">
          <h2 className="drv-sec-title">🖥️ Driver by Brand Laptop</h2>
          <div className="drv-grid">
            {filtered.map(b => (
              <a key={b.name} href={b.url} target="_blank" rel="noreferrer" className="drv-card card">
                <div className="drv-card-header">
                  <div className="drv-brand-logo" style={{background:`${b.color}18`, border:`1px solid ${b.color}30`}}>
                    <span style={{color:b.color, fontWeight:800, fontSize:'0.85rem', letterSpacing:'-0.01em'}}>
                      {b.logoText}
                    </span>
                  </div>
                  <ExternalLink size={14} className="drv-ext-icon"/>
                </div>
                <div className="drv-card-name" style={{color:b.color}}>{b.name}</div>
                <div className="drv-card-url">{b.url.replace('https://', '').split('/')[0]}</div>
                <p className="drv-card-desc">{b.desc}</p>
                <div className="drv-popular">
                  {b.popular.map(m => (
                    <span key={m} className="drv-pop-tag">{m}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* GPU Drivers */}
        <section className="drv-section">
          <h2 className="drv-sec-title">🎮 Driver GPU (Kartu Grafis)</h2>
          <div className="drv-gpu-grid">
            {gpuDrivers.map(g => (
              <a key={g.name} href={g.url} target="_blank" rel="noreferrer"
                className="drv-gpu-card card">
                <div className="drv-gpu-icon" style={{background:`${g.color}15`, border:`1px solid ${g.color}30`}}>
                  <Monitor size={20} style={{color:g.color}}/>
                </div>
                <div>
                  <div className="drv-gpu-name" style={{color:g.color}}>{g.name}</div>
                  <div className="drv-gpu-note">{g.note}</div>
                  <div className="drv-gpu-desc">{g.desc}</div>
                </div>
                <ExternalLink size={14} className="drv-ext-icon drv-gpu-ext"/>
              </a>
            ))}
          </div>
        </section>

        {/* Tools */}
        <section className="drv-section">
          <h2 className="drv-sec-title">🛠️ Tools Driver Wajib</h2>
          <div className="drv-tools-grid">
            {tools.map(t => (
              <a key={t.name} href={t.url} target={t.isLocal ? '_self' : '_blank'}
                rel="noreferrer" className="drv-tool-card card">
                <div className="drv-tool-dot" style={{background:t.color}}/>
                <div>
                  <div className="drv-tool-name">{t.name}</div>
                  <div className="drv-tool-desc">{t.desc}</div>
                </div>
                {!t.isLocal && <ExternalLink size={13} className="drv-ext-icon"/>}
              </a>
            ))}
          </div>
        </section>

        {/* Tips */}
        <div className="drv-tips card">
          <h3>⚠️ Tips Penting Saat Download Driver</h3>
          <ul>
            {[
              'Selalu download dari website RESMI — hindari situs pihak ketiga',
              'Cocokkan model laptop dengan tepat — beda model bisa beda driver',
              'Urutan install: Chipset → LAN → WiFi → Audio → Bluetooth → GPU',
              'Restart setelah setiap driver jika diminta sistem',
              'Gunakan DDU sebelum install driver GPU baru untuk hasil bersih',
              'Simpan semua file driver di folder tersendiri sebelum mulai',
            ].map((t, i) => (
              <li key={i}><span>✓</span>{t}</li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="drv-cta card">
          <div>
            <h3>Mau dibantu install driver?</h3>
            <p>Jasa install driver lengkap di Pematang Siantar — cepat, bersih, bergaransi.</p>
          </div>
          <a href="https://wa.me/6289509789282?text=Halo Rafael! Saya butuh bantuan install driver laptop."
            target="_blank" rel="noreferrer" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
