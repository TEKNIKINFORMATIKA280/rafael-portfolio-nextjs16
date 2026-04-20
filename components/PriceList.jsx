'use client'

const prices = [
  { layanan: 'Install Driver NVIDIA', harga: 'Rp30.000 – Rp50.000', cat: 'Software', color: '#76b900' },
  { layanan: 'Install Ulang Windows 10/11', harga: 'Rp100.000 – Rp150.000', cat: 'Software', color: '#3b82f6' },
  { layanan: 'Ganti Thermal Paste (Standar)', harga: 'Rp80.000 – Rp150.000', cat: 'Hardware', color: '#ff6b35' },
  { layanan: 'Ganti Thermal Paste (Gaming)', harga: 'Rp150.000 – Rp200.000', cat: 'Hardware', color: '#ff6b35' },
  { layanan: 'Cleaning Laptop', harga: 'Rp50.000 – Rp100.000', cat: 'Hardware', color: '#f59e0b' },
  { layanan: 'Update BIOS / Driver Laptop', harga: 'Rp30.000 – Rp50.000', cat: 'Software', color: '#7b2fff' },
  { layanan: 'Troubleshooting Software', harga: 'Rp25.000 – Rp75.000', cat: 'Software', color: '#22c55e' },
  { layanan: 'Install Office + Aktivasi', harga: 'Rp30.000 – Rp50.000', cat: 'Software', color: '#64dc78' },
]

export default function PriceList() {
  return (
    <section id="pricelist">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" />
          <span className="label-text">04. Price List</span>
        </div>
        <h2 className="section-title reveal" data-delay="100">Daftar Harga</h2>
        <p className="section-subtitle reveal" data-delay="150">Harga terjangkau & transparan</p>

        <div className="price-table-wrap card reveal" data-delay="200">
          <table className="price-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Layanan</th>
                <th>Kategori</th>
                <th>Harga</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((p, i) => (
                <tr key={p.layanan}>
                  <td className="row-num">{String(i + 1).padStart(2, '0')}</td>
                  <td className="row-layanan">{p.layanan}</td>
                  <td>
                    <span className="cat-badge" style={{ color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                      {p.cat}
                    </span>
                  </td>
                  <td className="row-harga" style={{ color: p.color }}>{p.harga}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="price-note">
          * Harga dapat berubah tergantung kondisi perangkat. Konsultasi gratis via WhatsApp.
        </p>
      </div>
    </section>
  )
}
