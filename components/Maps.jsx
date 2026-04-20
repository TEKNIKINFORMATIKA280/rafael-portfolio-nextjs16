'use client'
import { MapPin, Navigation } from 'lucide-react'

export default function Maps() {
  return (
    <section id="maps">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" />
          <span className="label-text">08. Lokasi</span>
        </div>
        <h2 className="section-title reveal" data-delay="100">Lokasi Saya</h2>
        <p className="section-subtitle reveal" data-delay="150">Pematang Siantar, Sumatera Utara — Kode Pos 21124</p>

        <div className="maps-layout reveal" data-delay="200">
          <div className="maps-info card">
            <div className="maps-icon-wrap">
              <MapPin size={28} style={{ color: 'var(--accent)' }} />
            </div>
            <h3 className="maps-city">Pematang Siantar</h3>
            <p className="maps-prov">Sumatera Utara, Indonesia</p>
            <div className="maps-detail-list">
              <div className="maps-detail-item">
                <span className="mdl">Kode Pos</span>
                <span className="mdv">21124</span>
              </div>
              <div className="maps-detail-item">
                <span className="mdl">Provinsi</span>
                <span className="mdv">Sumatera Utara</span>
              </div>
              <div className="maps-detail-item">
                <span className="mdl">Negara</span>
                <span className="mdv">Indonesia 🇮🇩</span>
              </div>
              <div className="maps-detail-item">
                <span className="mdl">Koordinat</span>
                <span className="mdv">2.9670° N, 99.0687° E</span>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/Pematang+Siantar+21124+Sumatera+Utara"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline maps-open-btn"
            >
              <Navigation size={15} /> Buka di Google Maps
            </a>
          </div>

          <div className="maps-embed-wrap card">
            <iframe
              title="Pematang Siantar Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63732.18!2d99.0687!3d2.9670!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302e02a24d7bc8c9%3A0x49ea1a9d7d1bc1c4!2sPematangsiantar%2C%20Simalungun%20Regency%2C%20North%20Sumatra!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '10px', minHeight: '360px', display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
