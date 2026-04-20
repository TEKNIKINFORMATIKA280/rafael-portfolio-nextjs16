export const posts = [
  {
    id:1, slug:'cara-ganti-thermal-paste',
    tag:'Hardware', tagColor:'#ff6b35', date:'28 Mar 2026', readTime:'8 menit',
    title:'Cara Ganti Thermal Paste Laptop yang Benar — Panduan Lengkap 2026',
    excerpt:'Thermal paste yang sudah kering menyebabkan laptop overheat parah. Panduan step-by-step ganti thermal paste sendiri agar suhu turun 20–35°C.',
    coverImg: '/images/thermal-paste.jpg',
    sections: [
      {
        type: 'text',
        body: `Thermal paste adalah material penghantar panas berbentuk pasta yang mengisi celah mikroskopis antara CPU/GPU dengan heatsink. Tanpa thermal paste yang baik, panas tidak bisa dipindahkan secara efisien dan prosesor akan overheat.\n\nSeiring waktu pasta ini mengering dan retak-retak. Kemampuan menghantarkan panas pun turun drastis — itulah mengapa laptop yang sudah berumur 2–3 tahun mulai terasa panas berlebih.`
      },
      {
        type: 'image',
        src: '/images/thermal-paste.jpg',
        caption: 'Thermal paste yang sudah kering dan retak — perlu segera diganti',
        alt: 'Dried thermal paste on CPU'
      },
      {
        type: 'heading', text: 'Tanda-Tanda Thermal Paste Perlu Diganti'
      },
      {
        type: 'list',
        items: [
          'Suhu CPU mencapai 90–100°C saat pemakaian ringan',
          'Laptop sering throttling (performa tiba-tiba turun)',
          'Fan berputar kencang terus-menerus bahkan saat idle',
          'Laptop mati sendiri karena overheat',
          'Panas ekstrem di bawah laptop'
        ]
      },
      {
        type: 'heading', text: 'Alat yang Diperlukan'
      },
      {
        type: 'image',
        src: '/images/thermal-paste.jpg',
        caption: 'Peralatan yang diperlukan: obeng, thermal paste premium, IPA 90%, cotton bud',
        alt: 'Tools for thermal paste replacement'
      },
      {
        type: 'list',
        items: [
          'Obeng Phillips PH0 atau PH00',
          'Thermal paste baru (Noctua NT-H1, Arctic MX-4, atau Thermal Grizzly Kryonaut)',
          'Isopropyl alcohol 90% atau lebih',
          'Cotton bud atau kain microfiber',
          'Plastic pry tool untuk membuka casing'
        ]
      },
      {
        type: 'heading', text: 'Langkah-Langkah Penggantian'
      },
      {
        type: 'steps',
        items: [
          'Matikan laptop, cabut charger, tunggu 10–15 menit sampai dingin',
          'Lepas baterai jika bisa dilepas dari luar casing',
          'Buka casing belakang dengan plastic pry tool dan obeng',
          'Foto posisi semua kabel sebelum membongkar',
          'Lepas kipas dan heatsink secara diagonal',
          'Bersihkan pasta lama dengan IPA 90% dan cotton bud',
          'Oleskan pasta baru setitik kecil di tengah CPU/GPU',
          'Pasang kembali heatsink secara diagonal, kencangkan baut',
          'Nyalakan dan monitor suhu — harusnya turun 15–35°C'
        ]
      },
      {
        type: 'image',
        src: '/images/thermal-paste.jpg',
        caption: 'Proses aplikasi thermal paste — cukup setitik kecil di tengah chip',
        alt: 'Applying thermal paste on CPU'
      },
      {
        type: 'tip',
        body: 'Jangan oleskan terlalu banyak pasta! Sebesar biji jagung di tengah sudah cukup. Tekanan heatsink akan menyebarkannya merata. Pasta berlebih justru bisa menetes ke komponen lain.'
      }
    ]
  },
  {
    id:2, slug:'install-driver-nvidia-windows-11',
    tag:'Software', tagColor:'#76b900', date:'20 Mar 2026', readTime:'10 menit',
    title:'Install Driver NVIDIA Tanpa Error di Windows 11 — Panduan DDU 2026',
    excerpt:'Driver NVIDIA crash, black screen, atau gagal install? Tutorial lengkap clean install dengan DDU yang benar-benar berhasil.',
    coverImg: '/images/nvidia-driver.jpg',
    sections: [
      {
        type: 'text',
        body: 'Driver NVIDIA adalah perangkat lunak yang memungkinkan sistem operasi berkomunikasi dengan kartu grafis GeForce. Driver yang rusak atau tidak kompatibel menyebabkan berbagai masalah serius dari black screen hingga BSOD.'
      },
      {
        type: 'image',
        src: '/images/nvidia-driver.jpg',
        caption: 'GPU NVIDIA GeForce — driver yang tepat penting untuk performa optimal',
        alt: 'NVIDIA GPU graphics card'
      },
      {
        type: 'heading', text: 'Gejala Driver NVIDIA Bermasalah'
      },
      {
        type: 'list',
        items: [
          'Layar hitam setelah login Windows',
          'Error "Display driver nvlddmkm stopped responding"',
          'Blue Screen of Death (BSOD)',
          'FPS sangat rendah di game',
          'GPU tidak muncul di Device Manager'
        ]
      },
      {
        type: 'heading', text: 'Download DDU dan Driver'
      },
      {
        type: 'image',
        src: '/images/nvidia-driver.jpg',
        caption: 'Download DDU dari guru3d.com dan driver terbaru dari nvidia.com',
        alt: 'Downloading NVIDIA driver'
      },
      {
        type: 'list',
        items: [
          'Download DDU dari situs resmi: guru3d.com/files-details/display-driver-uninstaller-download.html',
          'Download driver NVIDIA resmi: nvidia.com/en-us/drivers/',
          'Untuk laptop ASUS dengan GPU NVIDIA: asus.com/support/',
          'Untuk laptop Lenovo: support.lenovo.com',
          'Untuk laptop HP: support.hp.com/drivers',
          'Untuk laptop Dell: dell.com/support/home',
          'Simpan semua file di Desktop sebelum mulai proses'
        ]
      },
      {
        type: 'heading', text: 'Langkah Clean Install dengan DDU'
      },
      {
        type: 'steps',
        items: [
          'Boot ke Safe Mode (Win + I → System → Recovery → Advanced Startup)',
          'Jalankan DDU, pilih GPU type: GPU, pilih brand: NVIDIA',
          'Klik "Clean and restart" — DDU akan hapus semua file driver',
          'Setelah restart, jalankan installer NVIDIA',
          'Pilih Custom Installation → centang Clean Installation',
          'Restart setelah install selesai',
          'Verifikasi di Device Manager — pastikan tidak ada tanda seru'
        ]
      },
      {
        type: 'image',
        src: '/images/thermal-paste.jpg',
        caption: 'Device Manager setelah driver berhasil terinstall dengan benar',
        alt: 'Windows Device Manager showing GPU'
      },
      {
        type: 'tip',
        body: 'Selalu download driver dari nvidia.com resmi, bukan situs pihak ketiga. Hindari GeForce Experience jika hanya butuh driver — installer standalone lebih ringan dan bisa dipilih komponennya.'
      }
    ]
  },
  {
    id:3, slug:'reactjs-vs-flutter',
    tag:'Development', tagColor:'#00f5ff', date:'15 Mar 2026', readTime:'12 menit',
    title:'ReactJS vs Flutter 2026: Perbandingan Mendalam untuk Developer Indonesia',
    excerpt:'Mana yang lebih cocok: ReactJS atau Flutter? Perbandingan lengkap dari performa, ekosistem, hingga peluang karier di Indonesia.',
    coverImg: '/images/react-flutter.jpg',
    sections: [
      {
        type: 'text',
        body: 'Di tahun 2026, pilihan antara ReactJS dan Flutter masih menjadi pertanyaan yang sering dihadapi developer pemula maupun senior. Keduanya adalah teknologi yang sangat matang dengan komunitas besar, namun melayani kebutuhan yang berbeda.'
      },
      {
        type: 'image',
        src: '/images/react-flutter.jpg',
        caption: 'Coding dengan ReactJS dan Flutter — dua pilihan terpopuler developer 2026',
        alt: 'Developer coding React and Flutter'
      },
      {
        type: 'heading', text: 'ReactJS — Raja Frontend Web'
      },
      {
        type: 'list',
        items: [
          'Library JavaScript untuk web dari Meta/Facebook',
          'Ekosistem sangat besar — jutaan package di npm',
          'Cocok untuk web app, dashboard, e-commerce',
          'Bisa jadi mobile via React Native',
          'Kurva belajar landai jika sudah tahu HTML/CSS/JS'
        ]
      },
      {
        type: 'image',
        src: '/images/react-flutter.jpg',
        caption: 'ReactJS ecosystem — komponen, hooks, dan ekosistem npm yang luas',
        alt: 'React.js code on screen'
      },
      {
        type: 'heading', text: 'Flutter — Cross-Platform dari Google'
      },
      {
        type: 'list',
        items: [
          'Framework Dart dari Google untuk cross-platform',
          'Satu kode untuk Android, iOS, Web, dan Desktop',
          'Performa native yang sangat baik',
          'UI konsisten di semua platform',
          'Komunitas berkembang sangat pesat'
        ]
      },
      {
        type: 'image',
        src: '/images/flutter-state.jpg',
        caption: 'Aplikasi Flutter berjalan di Android dan iOS dengan UI yang konsisten',
        alt: 'Flutter mobile app development'
      },
      {
        type: 'heading', text: 'Kapan Pilih Mana?'
      },
      {
        type: 'list',
        items: [
          'Mau buat website / web app → ReactJS',
          'Mau mobile app Android + iOS → Flutter',
          'Mau keduanya dengan satu codebase → Flutter',
          'Sudah tahu JavaScript → mulai dengan ReactJS',
          'Tim baru tanpa legacy code → Flutter lebih future-proof'
        ]
      },
      {
        type: 'tip',
        body: 'Saran pribadi: pelajari ReactJS dulu karena peluang kerja lebih banyak di Indonesia. Setelah mahir, tambahkan Flutter untuk mobile. Dua skill ini sangat dicari di pasar kerja 2026.'
      }
    ]
  },
  {
    id:4, slug:'tips-merawat-laptop',
    tag:'Hardware', tagColor:'#ff6b35', date:'10 Mar 2026', readTime:'7 menit',
    title:'10 Tips Merawat Laptop agar Awet dan Tahan Lama',
    excerpt:'Dengan perawatan yang benar, laptop bisa bertahan 6–8 tahun. Ini 10 tips yang sering diabaikan pengguna laptop Indonesia.',
    coverImg: '/images/laptop-care.jpg',
    sections: [
      {
        type: 'text',
        body: 'Laptop adalah investasi yang tidak murah. Sayang sekali jika rusak lebih cepat hanya karena kurang perawatan. Dengan 10 tips sederhana ini, laptop kamu bisa bertahan jauh lebih lama.'
      },
      {
        type: 'image',
        src: '/images/laptop-care.jpg',
        caption: 'Laptop yang dirawat dengan baik bisa bertahan 6–8 tahun',
        alt: 'Well-maintained laptop on desk'
      },
      {
        type: 'heading', text: '1. Jaga Ventilasi Udara'
      },
      {
        type: 'text',
        body: 'Ini tip paling penting namun paling sering diabaikan. Jangan pernah meletakkan laptop di kasur, bantal, atau permukaan lembut yang menghalangi lubang ventilasi. Gunakan meja keras atau laptop stand.'
      },
      {
        type: 'heading', text: '2. Kelola Baterai dengan Benar'
      },
      {
        type: 'image',
        src: '/images/laptop-care.jpg',
        caption: 'Charge baterai di rentang 20–80% untuk memperpanjang usia baterai',
        alt: 'Laptop charging battery'
      },
      {
        type: 'text',
        body: 'Baterai lithium-ion bekerja optimal di antara 20–80% kapasitas. Kebiasaan men-charge sampai 100% dan membiarkannya sampai 0% mempercepat degradasi baterai. Aktifkan fitur battery health charging jika tersedia.'
      },
      {
        type: 'heading', text: '3–10. Tips Lainnya'
      },
      {
        type: 'steps',
        items: [
          'Cleaning rutin setiap 3 bulan — bersihkan debu di ventilasi',
          'Ganti thermal paste setiap 1–2 tahun',
          'Update Windows dan driver secara rutin',
          'Scan antivirus minimal seminggu sekali',
          'Jaga kebersihan keyboard dan layar',
          'Hindari perubahan suhu ekstrem tiba-tiba',
          'Simpan di tempat kering dan sejuk',
          'Monitor suhu dengan HWMonitor secara berkala'
        ]
      },
      {
        type: 'tip',
        body: 'Monitor suhu CPU secara rutin menggunakan HWMonitor atau Core Temp. Jika suhu konsisten di atas 85°C saat idle, segera lakukan cleaning atau ganti thermal paste.'
      }
    ]
  },
  {
    id:5, slug:'rest-api-laravel-11',
    tag:'Backend', tagColor:'#0a84ff', date:'5 Mar 2026', readTime:'15 menit',
    title:'Membangun REST API Profesional dengan Laravel 11',
    excerpt:'Dari setup project hingga autentikasi Sanctum. Tutorial REST API Laravel 11 paling lengkap dalam bahasa Indonesia.',
    coverImg: '/images/laravel-api.jpg',
    sections: [
      {
        type: 'text',
        body: 'Laravel 11 yang dirilis Maret 2024 membawa banyak perubahan struktural yang menyederhanakan arsitektur aplikasi. File konfigurasi lebih sedikit, bootstrapping lebih ringkas, dan performa lebih baik.'
      },
      {
        type: 'image',
        src: '/images/laravel-api.jpg',
        caption: 'Laravel 11 — framework PHP paling populer untuk membangun REST API',
        alt: 'Laravel PHP framework code'
      },
      {
        type: 'heading', text: 'Setup Project Laravel 11'
      },
      {
        type: 'code',
        language: 'bash',
        body: `composer create-project laravel/laravel blog-api\ncd blog-api\nphp artisan install:api`
      },
      {
        type: 'heading', text: 'Membuat Model dan Migration'
      },
      {
        type: 'code',
        language: 'bash',
        body: `php artisan make:model Post -m\nphp artisan make:controller Api/PostController --api --model=Post`
      },
      {
        type: 'image',
        src: '/images/laravel-api.jpg',
        caption: 'Struktur folder Laravel 11 yang bersih dan terorganisir',
        alt: 'Laravel project structure'
      },
      {
        type: 'heading', text: 'Definisikan Routes API'
      },
      {
        type: 'code',
        language: 'php',
        body: `// routes/api.php\nRoute::post('/register', [AuthController::class, 'register']);\nRoute::post('/login',    [AuthController::class, 'login']);\n\nRoute::middleware('auth:sanctum')->group(function () {\n    Route::post('/logout', [AuthController::class, 'logout']);\n    Route::apiResource('posts', PostController::class);\n});`
      },
      {
        type: 'heading', text: 'Test dengan Postman'
      },
      {
        type: 'image',
        src: '/images/mysql-optimize.jpg',
        caption: 'Test endpoint API menggunakan Postman — sertakan Bearer token di header',
        alt: 'Postman API testing'
      },
      {
        type: 'tip',
        body: 'Selalu gunakan Form Request untuk validasi dan API Resource untuk transformasi response. Jangan kembalikan model Eloquent langsung ke response karena bisa mengekspos data sensitif.'
      }
    ]
  },
  {
    id:6, slug:'flutter-state-management',
    tag:'Mobile', tagColor:'#a855f7', date:'1 Mar 2026', readTime:'13 menit',
    title:'Flutter State Management 2026: Provider vs Riverpod vs GetX',
    excerpt:'Panduan memilih state management Flutter yang tepat. Perbandingan kode, performa, dan rekomendasi untuk berbagai skala project.',
    coverImg: '/images/flutter-state.jpg',
    sections: [
      {
        type: 'text',
        body: 'State management adalah salah satu keputusan arsitektur terpenting dalam Flutter. Pilihan yang salah bisa membuat kode menjadi sulit di-maintain seiring project berkembang.'
      },
      {
        type: 'image',
        src: '/images/flutter-state.jpg',
        caption: 'Flutter state management — pilihan arsitektur yang menentukan maintainability',
        alt: 'Flutter mobile app development'
      },
      {
        type: 'heading', text: 'Provider — Solusi Resmi Google'
      },
      {
        type: 'list',
        items: [
          'Direkomendasikan resmi oleh tim Flutter Google',
          'Learning curve rendah, dokumentasi excellent',
          'Terintegrasi baik dengan widget tree Flutter',
          'Bergantung pada BuildContext',
          'Cocok untuk project kecil–menengah'
        ]
      },
      {
        type: 'heading', text: 'Riverpod — Evolusi Modern'
      },
      {
        type: 'image',
        src: '/images/react-flutter.jpg',
        caption: 'Riverpod — type-safe dan tidak bergantung BuildContext',
        alt: 'Flutter Riverpod code'
      },
      {
        type: 'list',
        items: [
          'Compile-time safe — error ketahuan saat build',
          'Tidak bergantung pada BuildContext',
          'Auto-dispose untuk bersihkan state otomatis',
          'Excellent untuk async state dengan AsyncValue',
          'Rekomendasi untuk project baru dan profesional'
        ]
      },
      {
        type: 'heading', text: 'GetX — All-in-One'
      },
      {
        type: 'list',
        items: [
          'State management + routing + dependency injection',
          'Boilerplate paling sedikit dari semua pilihan',
          'Performa sangat baik',
          'Opinionated — berbeda dari "Flutter way"',
          'Cocok untuk prototyping cepat'
        ]
      },
      {
        type: 'tip',
        body: 'Rekomendasi: Pemula → Provider. Project profesional → Riverpod. Prototyping cepat → GetX. Saya sendiri pakai Riverpod untuk semua project Flutter baru sejak 2024.'
      }
    ]
  },
  {
    id:7, slug:'optimasi-query-mysql',
    tag:'Database', tagColor:'#f59e0b', date:'22 Feb 2026', readTime:'11 menit',
    title:'Optimasi Query MySQL: Dari Lambat ke Cepat dalam 10 Langkah',
    excerpt:'Query lambat menghancurkan pengalaman pengguna. Pelajari teknik indexing, EXPLAIN, dan query optimization yang digunakan developer profesional.',
    coverImg: '/images/mysql-optimize.jpg',
    sections: [
      {
        type: 'text',
        body: 'Query MySQL yang tidak dioptimasi bisa membuat halaman web yang seharusnya load dalam 200ms menjadi 5 detik. Ini bukan hanya masalah performa tapi juga masalah bisnis dan pengalaman pengguna.'
      },
      {
        type: 'image',
        src: '/images/mysql-optimize.jpg',
        caption: 'Database MySQL — optimasi query adalah skill wajib backend developer',
        alt: 'MySQL database server'
      },
      {
        type: 'heading', text: 'Langkah 1: Gunakan EXPLAIN'
      },
      {
        type: 'code',
        language: 'sql',
        body: `EXPLAIN SELECT * FROM users WHERE email = 'test@test.com';\n\n-- Perhatikan kolom 'type':\n-- ALL = full table scan (BURUK!)\n-- ref = menggunakan index (BAGUS!)`
      },
      {
        type: 'heading', text: 'Langkah 2: Buat Index yang Tepat'
      },
      {
        type: 'code',
        language: 'sql',
        body: `-- Index single kolom\nCREATE INDEX idx_users_email ON users(email);\n\n-- Index composite untuk query multi-kolom\nCREATE INDEX idx_posts_user_created ON posts(user_id, created_at);`
      },
      {
        type: 'image',
        src: '/images/mysql-optimize.jpg',
        caption: 'Monitoring query performance dengan MySQL Workbench atau phpMyAdmin',
        alt: 'MySQL query performance monitoring'
      },
      {
        type: 'heading', text: 'Langkah 3-10: Tips Lanjutan'
      },
      {
        type: 'steps',
        items: [
          'Hindari SELECT * — selalu spesifikasikan kolom yang dibutuhkan',
          'Pastikan kolom JOIN sudah terindex',
          'Gunakan cursor-based pagination untuk dataset besar',
          'Aktifkan query cache dengan Redis atau Memcached',
          'Jalankan ANALYZE TABLE secara berkala',
          'Aktifkan slow query log untuk monitoring',
          'Pertimbangkan partitioning untuk tabel jutaan baris',
          'Gunakan connection pooling untuk kurangi overhead koneksi'
        ]
      },
      {
        type: 'tip',
        body: 'Aturan emas: index kolom yang sering dipakai di WHERE, JOIN, dan ORDER BY. Tapi jangan over-index karena setiap index memperlambat operasi INSERT/UPDATE.'
      }
    ]
  },
  {
    id:8, slug:'install-ulang-windows-11',
    tag:'Windows', tagColor:'#0078d4', date:'15 Feb 2026', readTime:'9 menit',
    title:'Panduan Lengkap Install Ulang Windows 11 — Dari Nol Sampai Siap Pakai',
    excerpt:'Install ulang Windows 11 yang benar membuat laptop terasa baru. Step-by-step dari download ISO hingga semua driver terpasang.',
    coverImg: '/images/windows-install.jpg',
    sections: [
      {
        type: 'text',
        body: 'Install ulang Windows adalah solusi ampuh untuk laptop yang sudah lemot, terkena virus parah, atau mengalami error sistem yang tidak bisa diperbaiki. Jika dilakukan dengan benar, hasilnya seperti memiliki laptop baru.'
      },
      {
        type: 'image',
        src: '/images/windows-install.jpg',
        caption: 'Windows 11 clean install — laptop terasa baru kembali',
        alt: 'Windows 11 installation'
      },
      {
        type: 'heading', text: 'Persiapan Sebelum Install'
      },
      {
        type: 'list',
        items: [
          'USB flashdisk minimal 8GB (semua data akan terhapus)',
          'Koneksi internet stabil untuk download ISO',
          'Backup semua data penting dari drive C:',
          'Catat product key Windows jika ada',
          'Download driver laptop dari situs pabrikan terlebih dahulu'
        ]
      },
      {
        type: 'heading', text: 'Buat Bootable USB dengan Rufus'
      },
      {
        type: 'image',
        src: '/images/windows-install.jpg',
        caption: 'Rufus — tool terbaik untuk membuat bootable USB Windows 11',
        alt: 'Rufus bootable USB creation'
      },
      {
        type: 'steps',
        items: [
          'Download ISO Windows 11 dari microsoft.com/software-download/windows11',
          'Download Rufus dari rufus.ie',
          'Masukkan USB, jalankan Rufus',
          'Pilih USB drive, pilih ISO Windows 11',
          'Partition scheme: GPT, File system: NTFS',
          'Klik START dan tunggu 10–20 menit'
        ]
      },
      {
        type: 'heading', text: 'Proses Instalasi Windows'
      },
      {
        type: 'steps',
        items: [
          'Restart laptop, tekan F2/F12/Del untuk boot menu',
          'Pilih USB flashdisk, Enter',
          'Pilih bahasa → Install Now',
          'Masukkan product key atau klik "I don\'t have a product key"',
          'Pilih Custom: Install Windows only',
          'Pilih partisi C:, klik Format, lalu Next',
          'Tunggu 20–40 menit hingga selesai'
        ]
      },
      {
        type: 'tip',
        body: 'Urutan install driver yang benar: Chipset → LAN → WiFi → Audio → Bluetooth → GPU. Selalu restart setelah setiap driver jika diminta.'
      }
    ]
  },
  {
    id:9, slug:'keamanan-web-sql-injection-xss',
    tag:'Security', tagColor:'#22c55e', date:'8 Feb 2026', readTime:'12 menit',
    title:'Keamanan Web: Mencegah SQL Injection, XSS, dan CSRF',
    excerpt:'Tiga celah keamanan paling berbahaya di web. Cara kerja serangan dan teknik pencegahan yang efektif untuk developer Indonesia.',
    coverImg: '/images/web-security.jpg',
    sections: [
      {
        type: 'text',
        body: 'Keamanan aplikasi web bukan hanya tanggung jawab security team — setiap developer harus memahami ancaman dasar dan cara mencegahnya. Tiga serangan paling umum: SQL Injection, XSS, dan CSRF.'
      },
      {
        type: 'image',
        src: '/images/web-security.jpg',
        caption: 'Keamanan web — penting untuk setiap developer, bukan hanya security team',
        alt: 'Cybersecurity web application'
      },
      {
        type: 'heading', text: '1. SQL Injection'
      },
      {
        type: 'code',
        language: 'php',
        body: `// ❌ RENTAN terhadap SQL Injection\n$query = "SELECT * FROM users WHERE email = '".$_POST['email']."'";\n\n// ✅ AMAN - menggunakan Prepared Statement\n$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");\n$stmt->execute([$_POST['email']]);\n\n// ✅ Di Laravel - otomatis aman\n$user = User::where('email', $email)->first();`
      },
      {
        type: 'heading', text: '2. Cross-Site Scripting (XSS)'
      },
      {
        type: 'image',
        src: '/images/web-security.jpg',
        caption: 'XSS attack — script berbahaya dieksekusi di browser korban',
        alt: 'XSS web security attack'
      },
      {
        type: 'code',
        language: 'php',
        body: `// ❌ RENTAN - output langsung ke HTML\necho "Halo, " . $_GET['name'];\n\n// ✅ AMAN - escape output\necho "Halo, " . htmlspecialchars($_GET['name'], ENT_QUOTES, 'UTF-8');`
      },
      {
        type: 'heading', text: '3. CSRF Protection'
      },
      {
        type: 'list',
        items: [
          'Selalu gunakan CSRF token di setiap form',
          'Di Laravel Blade: tambahkan @csrf di dalam form',
          'Untuk API: gunakan token-based auth (Sanctum/JWT)',
          'Set SameSite=Strict pada cookie session'
        ]
      },
      {
        type: 'tip',
        body: 'Prinsip utama: jangan pernah percaya input dari user. Validasi di client DAN server. Escape semua output. Gunakan HTTPS selalu.'
      }
    ]
  },
  {
    id:10, slug:'android-kotlin-mvvm',
    tag:'Mobile', tagColor:'#a855f7', date:'1 Feb 2026', readTime:'14 menit',
    title:'Membangun Aplikasi Android Native dengan Kotlin dan MVVM',
    excerpt:'Tutorial membangun Android app yang scalable dengan Kotlin, MVVM architecture, Room database, dan Retrofit.',
    coverImg: '/images/react-flutter.jpg',
    sections: [
      {
        type: 'text',
        body: 'Kotlin telah menjadi bahasa resmi Android sejak 2019 dan kini digunakan oleh lebih dari 95% developer Android profesional. Dikombinasikan dengan MVVM dan Jetpack, kamu bisa membangun aplikasi yang maintainable.'
      },
      {
        type: 'image',
        src: '/images/react-flutter.jpg',
        caption: 'Android Studio dengan Kotlin — setup project MVVM profesional',
        alt: 'Android Studio Kotlin development'
      },
      {
        type: 'heading', text: 'Setup Project di Android Studio'
      },
      {
        type: 'steps',
        items: [
          'Buka Android Studio, New Project',
          'Pilih Empty Views Activity',
          'Language: Kotlin, Min SDK: API 24',
          'Tambahkan dependencies di build.gradle'
        ]
      },
      {
        type: 'heading', text: 'Arsitektur MVVM'
      },
      {
        type: 'image',
        src: '/images/flutter-state.jpg',
        caption: 'Arsitektur MVVM — Model, View, ViewModel dengan aliran data yang jelas',
        alt: 'MVVM architecture diagram'
      },
      {
        type: 'list',
        items: [
          'Model: data class, DAO, dan repository layer',
          'ViewModel: business logic, tidak tahu tentang UI',
          'View: Activity/Fragment, hanya observe LiveData/StateFlow',
          'Repository: single source of truth untuk data'
        ]
      },
      {
        type: 'heading', text: 'Contoh ViewModel dengan Coroutines'
      },
      {
        type: 'code',
        language: 'kotlin',
        body: `@HiltViewModel\nclass NoteViewModel @Inject constructor(\n    private val repository: NoteRepository\n) : ViewModel() {\n\n    val notes = repository.getAllNotes().stateIn(\n        viewModelScope,\n        SharingStarted.WhileSubscribed(5000),\n        emptyList()\n    )\n\n    fun addNote(title: String, content: String) {\n        viewModelScope.launch {\n            repository.insertNote(Note(title = title, content = content))\n        }\n    }\n}`
      },
      {
        type: 'tip',
        body: 'Gunakan single source of truth: data hanya mengalir dari database lokal (Room). Remote API digunakan untuk mengisi database, bukan langsung ke UI. Ini membuat app bisa bekerja offline.'
      }
    ]
  },
  {
    id:11, slug:'vite-vs-create-react-app',
    tag:'Development', tagColor:'#00f5ff', date:'25 Jan 2026', readTime:'8 menit',
    title:'Vite vs Create React App: Kenapa Semua Developer Beralih ke Vite',
    excerpt:'CRA sudah deprecated. Vite adalah masa depan React development. Kenapa Vite 100x lebih cepat dan cara migrasi.',
    coverImg: '/images/vite-react.jpg',
    sections: [
      {
        type: 'text',
        body: 'Per Januari 2023, Create React App (CRA) secara resmi tidak lagi direkomendasikan oleh tim React. Dokumentasi React official sekarang merekomendasikan Vite, Next.js, atau Remix.'
      },
      {
        type: 'image',
        src: '/images/vite-react.jpg',
        caption: 'Vite — build tool generasi baru yang mengubah cara developer bekerja',
        alt: 'Vite build tool React development'
      },
      {
        type: 'heading', text: 'Kenapa Vite Sangat Cepat?'
      },
      {
        type: 'list',
        items: [
          'Native ES Modules saat development — tidak perlu bundle',
          'esbuild untuk pre-bundling dependencies (10–100x lebih cepat dari Webpack)',
          'HMR hanya update modul yang berubah, bukan rebuild seluruhnya',
          'Cold start 1–3 detik vs CRA yang 30–60 detik'
        ]
      },
      {
        type: 'heading', text: 'Buat Project React dengan Vite'
      },
      {
        type: 'code',
        language: 'bash',
        body: `# Buat project baru\nnpm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev\n\n# vs CRA (sudah deprecated!)\n# npx create-react-app my-app  ← jangan pakai ini lagi`
      },
      {
        type: 'image',
        src: '/images/react-flutter.jpg',
        caption: 'Terminal menunjukkan Vite startup dalam 1–2 detik saja',
        alt: 'Vite fast development server'
      },
      {
        type: 'heading', text: 'Cara Migrasi dari CRA ke Vite'
      },
      {
        type: 'steps',
        items: [
          'Hapus react-scripts dari dependencies',
          'Install vite dan @vitejs/plugin-react',
          'Pindahkan public/index.html ke root folder',
          'Tambahkan <script type="module" src="/src/main.jsx"> ke index.html',
          'Ganti REACT_APP_ dengan VITE_ di semua env variables',
          'Update scripts di package.json'
        ]
      },
      {
        type: 'tip',
        body: 'Selalu buat project baru saat migrasi, jangan edit in-place. Copy semua file src/ ke project Vite baru. Lebih aman dan hasilnya lebih bersih.'
      }
    ]
  },
  {
    id:12, slug:'tips-freelance-developer',
    tag:'Career', tagColor:'#e1306c', date:'18 Jan 2026', readTime:'10 menit',
    title:'Tips Freelance Developer dari Pematang Siantar — Pengalaman Nyata',
    excerpt:'Bisa jadi freelance developer sukses dari kota kecil? Cara dapat klien, pricing, dan membangun reputasi dari nol.',
    coverImg: '/images/freelance.jpg',
    sections: [
      {
        type: 'text',
        body: 'Banyak developer dari kota kecil berpikir peluang freelance hanya ada di Jakarta. Ini tidak benar. Di era digital, lokasi bukan hambatan. Saya membuktikannya dari Pematang Siantar.'
      },
      {
        type: 'image',
        src: '/images/freelance.jpg',
        caption: 'Remote work dari mana saja — freelance developer tidak terbatas lokasi',
        alt: 'Freelance developer working remotely'
      },
      {
        type: 'heading', text: 'Mulai dari Sekitar Kamu'
      },
      {
        type: 'list',
        items: [
          'Bantu teman atau keluarga yang punya usaha kecil',
          'Jasa service laptop adalah pintu masuk yang bagus',
          'Bangun reputasi dari proyek kecil terlebih dahulu',
          'Minta testimoni di setiap proyek selesai'
        ]
      },
      {
        type: 'image',
        src: '/images/freelance.jpg',
        caption: 'Portfolio GitHub yang aktif adalah CV terpenting seorang developer',
        alt: 'Developer portfolio on computer'
      },
      {
        type: 'heading', text: 'Platform Cari Klien'
      },
      {
        type: 'list',
        items: [
          'Lokal: Sribu.com, Projects.co.id, Fastwork.id',
          'Internasional: Upwork, Freelancer.com, Fiverr',
          'Social: LinkedIn, Instagram, Facebook groups freelance Indonesia',
          'GitHub: tampilkan portfolio project berkualitas'
        ]
      },
      {
        type: 'heading', text: 'Menentukan Harga'
      },
      {
        type: 'steps',
        items: [
          'Research harga pasar di daerahmu',
          'Hitung kebutuhan bulanan ÷ jam kerja efektif = hourly rate',
          'Tambahkan buffer 20–30% untuk revisi',
          'Naikkan harga bertahap seiring bertambahnya pengalaman',
          'Jangan terlalu murah — merusak pasar dan kualitas diri'
        ]
      },
      {
        type: 'tip',
        body: 'Selalu buat kontrak tertulis, minta DP minimal 50% sebelum mulai, dan batasi jumlah revisi. Konsistensi adalah kunci — satu proyek yang selesai dengan baik lebih berharga dari banyak proyek setengah jadi.'
      }
    ]
  }
]
