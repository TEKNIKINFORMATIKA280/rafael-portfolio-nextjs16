'use client'

const stats = [
  { label: 'Projects Built', value: '20+' },
  { label: 'Laptops Serviced', value: '50+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Years Coding', value: '3+' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" />
          <span className="label-text">01. About</span>
        </div>
        <div className="about-grid">
          <div className="about-text reveal-left" data-delay="100">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Siapa saya?</p>
            <p className="about-p">
              Saya <strong>Rafael Sitompul</strong>, seorang developer dan teknisi laptop berbasis di
              <span className="text-accent"> Pematang Siantar, Sumatera Utara</span>. Saya fokus pada
              pengembangan aplikasi web, mobile, dan jasa perbaikan perangkat keras laptop.
            </p>
            <p className="about-p">
              Dalam dunia coding, saya berpengalaman membangun aplikasi full-stack menggunakan ReactJS,
              Laravel, Flutter, dan berbagai teknologi modern lainnya. Saya juga aktif sebagai freelancer
              yang melayani jasa service laptop dari install ulang Windows, cleaning, hingga penggantian thermal paste.
            </p>
            <p className="about-p">
              Dengan semangat terus belajar dan menghadirkan solusi digital yang bersih, fungsional, dan
              berdampak, saya siap berkolaborasi dalam berbagai proyek yang menantang.
            </p>
          </div>
          <div className="about-stats">
            {stats.map((s, i) => (
              <div key={s.label} className="stat-card card reveal-scale" data-delay={i * 80}>
                <span className="stat-val">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
