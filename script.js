/* ============================================================
   ALIPS — Advanced Laboratory IPS  |  script.js
   ============================================================ */

'use strict';

// ─── Page Navigation ──────────────────────────────────────────
let currentPage = 'beranda';
let mapInitialized = false;

function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav active
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
  currentPage = pageId;

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');

  // Init map on first open
  if (pageId === 'peta' && !mapInitialized) {
    setTimeout(initMap, 120);
  }
}

// ─── Navbar scroll effect ──────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ─── Mobile Menu ───────────────────────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ─── RUANG BACA ────────────────────────────────────────────────
let activeFilter = 'semua';

function setFilter(kategori, btn) {
  activeFilter = kategori;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterMateri();
}

function filterMateri() {
  const query  = document.getElementById('searchInput').value.toLowerCase();
  const cards  = document.querySelectorAll('.materi-card');

  cards.forEach(card => {
    const kat    = card.dataset.kategori;
    const title  = card.querySelector('h3').textContent.toLowerCase();
    const desc   = card.querySelector('p').textContent.toLowerCase();
    const matchF = activeFilter === 'semua' || kat === activeFilter;
    const matchS = title.includes(query) || desc.includes(query);
    card.classList.toggle('hidden', !(matchF && matchS));
  });
}

// Materi content database
const materiData = {
  1: {
    tag: 'Lingkungan',
    title: 'Berkenalan dengan Lingkungan Sekitar',
    content: `
      <div class="modal-tag">Kelas 7 · Tema 1</div>
      <h2 class="modal-title">Berkenalan dengan Lingkungan Sekitar</h2>
      <div class="modal-body">
        <p>Lingkungan sekitar adalah segala sesuatu yang berada di sekitar kita, baik berupa benda hidup maupun benda mati. Lingkungan terbagi menjadi dua komponen utama: lingkungan alam dan lingkungan sosial-masyarakat.</p>

        <h4>A. Berkenalan dengan Alam</h4>
        <p>Alam merupakan lingkungan fisik yang mencakup unsur-unsur seperti tanah, air, udara, hutan, gunung, dan berbagai makhluk hidup. Indonesia sebagai negara kepulauan memiliki kekayaan alam yang sangat beragam, mulai dari hutan tropis yang lebat hingga lautan yang kaya biota.</p>
        <ul>
          <li>Kondisi alam memengaruhi cara hidup dan mata pencaharian masyarakat.</li>
          <li>Keberagaman alam Indonesia menjadi aset penting bagi pembangunan.</li>
          <li>Interaksi manusia dengan alam harus bersifat bijaksana dan berkelanjutan.</li>
        </ul>

        <h4>B. Berkenalan dengan Masyarakat</h4>
        <p>Masyarakat adalah kumpulan manusia yang hidup bersama dan saling berinteraksi. Setiap masyarakat memiliki norma, nilai, dan budaya yang membentuk cara hidup mereka.</p>
        <ul>
          <li>Masyarakat desa dan kota memiliki karakteristik yang berbeda.</li>
          <li>Interaksi sosial menjadi dasar terbentuknya kehidupan bersama.</li>
          <li>Gotong royong merupakan nilai sosial penting di Indonesia.</li>
        </ul>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> Materi ini berkaitan dengan konsep interaksi sosial, keberagaman lingkungan, dan hubungan manusia dengan alam sekitarnya.
        </div>
      </div>
    `
  },
  2: {
    tag: 'Pelestarian',
    title: 'Pembiasaan Diri untuk Melestarikan Lingkungan',
    content: `
      <div class="modal-tag">Kelas 7 · Tema 2</div>
      <h2 class="modal-title">Pembiasaan Diri untuk Melestarikan Lingkungan</h2>
      <div class="modal-body">
        <p>Pelestarian lingkungan bukan hanya tugas pemerintah, tetapi dimulai dari kebiasaan kecil setiap individu. Ada tiga sumber daya utama yang harus kita jaga bersama.</p>

        <h4>A. Melestarikan Sumber Daya Udara</h4>
        <p>Udara bersih adalah hak setiap makhluk hidup. Polusi udara berasal dari asap kendaraan, pabrik, dan pembakaran sampah. Cara melestarikannya:</p>
        <ul>
          <li>Menggunakan transportasi umum atau bersepeda.</li>
          <li>Menanam pohon di sekitar rumah dan sekolah.</li>
          <li>Tidak membakar sampah sembarangan.</li>
        </ul>

        <h4>B. Melestarikan Sumber Daya Air</h4>
        <p>Air adalah sumber kehidupan. Indonesia memiliki banyak sumber air, namun pencemaran dan penggunaan berlebihan mengancam ketersediaannya.</p>
        <ul>
          <li>Tidak membuang sampah ke sungai atau danau.</li>
          <li>Menggunakan air secara hemat dan bijaksana.</li>
          <li>Meresapkan air hujan melalui biopori atau sumur resapan.</li>
        </ul>

        <h4>C. Melestarikan Sumber Daya Tanah</h4>
        <p>Tanah yang subur mendukung pertanian dan kehidupan manusia. Erosi dan alih fungsi lahan mengancam kesuburan tanah.</p>
        <ul>
          <li>Membuat terasering di lahan miring untuk mencegah erosi.</li>
          <li>Menggunakan pupuk organik daripada kimia.</li>
          <li>Menjaga hutan sebagai pelindung lapisan tanah.</li>
        </ul>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> Pelestarian lingkungan berkaitan erat dengan konsep pembangunan berkelanjutan dan tanggung jawab sosial setiap warga negara.
        </div>
      </div>
    `
  },
  3: {
    tag: 'Pembangunan',
    title: 'Pembangunan Berkelanjutan dan Kelangkaan',
    content: `
      <div class="modal-tag">Kelas 7 · Tema 3</div>
      <h2 class="modal-title">Pembangunan Berkelanjutan dan Kelangkaan</h2>
      <div class="modal-body">
        <p>Pembangunan berkelanjutan (sustainable development) adalah pembangunan yang memenuhi kebutuhan masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhannya sendiri.</p>

        <h4>A. Pengertian Pembangunan Berkelanjutan</h4>
        <p>Konsep ini pertama kali dirumuskan dalam Laporan Brundtland (1987) oleh Komisi Dunia untuk Lingkungan dan Pembangunan. Tiga pilar utamanya adalah:</p>
        <ul>
          <li><strong>Ekologi:</strong> Menjaga keseimbangan lingkungan alam.</li>
          <li><strong>Ekonomi:</strong> Pertumbuhan ekonomi yang inklusif dan merata.</li>
          <li><strong>Sosial:</strong> Keadilan sosial dan kesejahteraan masyarakat.</li>
        </ul>

        <h4>B. Karakteristik Pembangunan Berkelanjutan</h4>
        <ul>
          <li>Berorientasi jangka panjang, bukan hanya kepentingan sesaat.</li>
          <li>Menjaga keseimbangan antara eksploitasi dan pemulihan sumber daya.</li>
          <li>Melibatkan partisipasi seluruh lapisan masyarakat.</li>
          <li>Memperhatikan dampak terhadap lingkungan di setiap kegiatan.</li>
        </ul>

        <h4>C. Tujuan Pembangunan Berkelanjutan (SDGs)</h4>
        <p>PBB menetapkan 17 Tujuan Pembangunan Berkelanjutan (SDGs) yang harus dicapai pada tahun 2030, mencakup pengentasan kemiskinan, pendidikan berkualitas, energi bersih, dan aksi iklim.</p>

        <h4>D. Kelangkaan Sumber Daya</h4>
        <p>Kelangkaan terjadi ketika kebutuhan manusia melebihi ketersediaan sumber daya. Ini mendorong manusia untuk menggunakan sumber daya secara lebih efisien dan mencari alternatif.</p>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> SDGs adalah kerangka global yang menghubungkan isu geografis, ekonomi, sosial, dan lingkungan — inti dari pembelajaran IPS.
        </div>
      </div>
    `
  },
  4: {
    tag: 'Geografi',
    title: 'Keberagaman Geografis Indonesia',
    content: `
      <div class="modal-tag">Kelas 7 · Geografi</div>
      <h2 class="modal-title">Keberagaman Geografis Indonesia</h2>
      <div class="modal-body">
        <p>Indonesia adalah negara kepulauan terbesar di dunia, terdiri dari lebih dari 17.000 pulau dengan keragaman alam yang luar biasa.</p>

        <h4>A. Letak Geografis Indonesia</h4>
        <p>Indonesia terletak di antara dua benua (Asia dan Australia) dan dua samudra (Hindia dan Pasifik). Posisi strategis ini menjadikan Indonesia:</p>
        <ul>
          <li>Jalur perdagangan internasional yang penting.</li>
          <li>Negara dengan keanekaragaman hayati tinggi.</li>
          <li>Rentan terhadap bencana alam (gempa, tsunami, gunung berapi).</li>
        </ul>

        <h4>B. Kondisi Iklim</h4>
        <p>Indonesia beriklim tropis dengan dua musim utama: musim hujan dan musim kemarau. Iklim ini mempengaruhi aktivitas pertanian, kehidupan sosial, dan ekonomi masyarakat.</p>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> Letak geografis memengaruhi kondisi sosial, ekonomi, dan budaya suatu wilayah — konsep fundamental dalam IPS.
        </div>
      </div>
    `
  },
  5: {
    tag: 'Ekonomi',
    title: 'Konektivitas Antarruang dan Sumber Daya Alam',
    content: `
      <div class="modal-tag">Kelas 7 · Ekonomi</div>
      <h2 class="modal-title">Konektivitas Antarruang dan SDA</h2>
      <div class="modal-body">
        <p>Konektivitas antarruang merujuk pada hubungan dan keterkaitan antara satu wilayah dengan wilayah lainnya yang mempengaruhi pemanfaatan sumber daya alam.</p>

        <h4>A. Interaksi Antarruang</h4>
        <p>Setiap wilayah memiliki kelebihan dan kekurangan sumber daya. Interaksi terjadi melalui perdagangan, migrasi, dan pertukaran informasi untuk memenuhi kebutuhan masing-masing.</p>
        <ul>
          <li>Wilayah pantai menghasilkan ikan; wilayah pertanian menghasilkan pangan.</li>
          <li>Transportasi dan infrastruktur menghubungkan antarwilayah.</li>
          <li>Globalisasi memperluas konektivitas hingga skala internasional.</li>
        </ul>

        <h4>B. Pemanfaatan SDA yang Bijaksana</h4>
        <p>Sumber daya alam harus dimanfaatkan secara bertanggung jawab untuk menjamin ketersediaannya bagi generasi mendatang.</p>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> Konsep ini menghubungkan geografi, ekonomi, dan keberlanjutan dalam satu kerangka pemahaman.
        </div>
      </div>
    `
  },
  6: {
    tag: 'Sosial',
    title: 'Perubahan Iklim dan Mitigasi Bencana',
    content: `
      <div class="modal-tag">Kelas 7 · Sosial-Lingkungan</div>
      <h2 class="modal-title">Perubahan Iklim dan Mitigasi Bencana</h2>
      <div class="modal-body">
        <p>Perubahan iklim adalah perubahan jangka panjang pada pola suhu dan cuaca bumi, sebagian besar disebabkan oleh aktivitas manusia sejak era industri.</p>

        <h4>A. Dampak Perubahan Iklim</h4>
        <ul>
          <li><strong>Ekonomi:</strong> Gagal panen, kerusakan infrastruktur, penurunan produktivitas.</li>
          <li><strong>Sosial:</strong> Perpindahan penduduk (pengungsi iklim), konflik sumber daya.</li>
          <li><strong>Budaya:</strong> Terancamnya wilayah bersejarah akibat kenaikan permukaan laut.</li>
        </ul>

        <h4>B. Mitigasi Bencana</h4>
        <p>Mitigasi adalah upaya untuk mengurangi risiko dan dampak bencana, baik bencana alam maupun yang dipicu perubahan iklim.</p>
        <ul>
          <li>Membangun sistem peringatan dini bencana.</li>
          <li>Menanam mangrove untuk mencegah abrasi pantai.</li>
          <li>Merancang bangunan tahan gempa di daerah rawan.</li>
          <li>Edukasi masyarakat tentang prosedur tanggap bencana.</li>
        </ul>

        <div class="highlight-box">
          💡 <strong>Koneksi dengan IPS:</strong> Perubahan iklim adalah isu lintas batas yang menuntut respons kolektif — inti dari SDGs dan pembelajaran IPS kontekstual.
        </div>
      </div>
    `
  }
};

function openMateri(id) {
  const data = materiData[id];
  if (!data) return;
  document.getElementById('modalContent').innerHTML = data.content;
  document.getElementById('materiModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMateri(e) {
  if (e && e.target !== document.getElementById('materiModal') && !e.target.closest('.modal-close')) return;
  document.getElementById('materiModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ─── RUANG GURU ────────────────────────────────────────────────
let modulText = '';

async function generateModul() {
  const topik = document.getElementById('topikInput').value.trim();
  if (!topik) {
    document.getElementById('topikInput').focus();
    document.getElementById('topikInput').style.borderColor = 'var(--c-accent)';
    setTimeout(() => document.getElementById('topikInput').style.borderColor = '', 1500);
    return;
  }

  const kelas  = document.getElementById('kelasSelect').value;
  const fokus  = document.getElementById('fokusSelect').value;
  const waktu  = document.getElementById('waktuSelect').value;
  const cbCp   = document.getElementById('cb-cp').checked;
  const cbAk   = document.getElementById('cb-ak').checked;
  const cbAs   = document.getElementById('cb-as').checked;
  const cbLk   = document.getElementById('cb-lk').checked;

  const btn    = document.getElementById('generateBtn');
  const output = document.getElementById('modulOutput');
  btn.disabled = true;
  document.getElementById('generateBtnText').innerHTML = `
    <div class="loading-dots">
      <span></span><span></span><span></span>
    </div>&nbsp; AI sedang menyusun...
  `;

  output.innerHTML = `
    <div class="output-placeholder">
      <div class="loading-dots" style="font-size:1.5rem">
        <span></span><span></span><span></span>
      </div>
      <p>AI sedang menyusun modul ajar untuk topik:<br><strong>"${topik}"</strong></p>
    </div>
  `;

  // Build prompt
  const komponen = [];
  if (cbCp) komponen.push('Capaian Pembelajaran, Tujuan Pembelajaran, dan Indikator Pembelajaran');
  if (cbAk) komponen.push('Aktivitas Pembelajaran dengan pendekatan saintifik (5M)');
  if (cbAs) komponen.push('Asesmen formatif dan sumatif');
  if (cbLk) komponen.push('Lembar Kerja Peserta Didik (LKPD)');

  const systemPrompt = `Kamu adalah ahli kurikulum IPS SMP dan pakar Kurikulum Merdeka. 
Tugasmu adalah membantu guru IPS SMP membuat modul ajar yang lengkap, kontekstual, dan sesuai Kurikulum Merdeka.
Format output: gunakan markdown dengan heading (##, ###), bullet list, dan tabel bila perlu.
Gunakan bahasa Indonesia yang baik, jelas, dan mudah dipahami guru.
Buat modul yang praktis dan langsung bisa digunakan di kelas.`;

  const userPrompt = `Buatkan modul ajar IPS Kurikulum Merdeka dengan detail berikut:

**Topik:** ${topik}
**Kelas:** ${kelas}
**Fokus Mata Pelajaran:** ${fokus}
**Alokasi Waktu:** ${waktu}

**Komponen yang perlu disertakan:**
${komponen.map(k => `- ${k}`).join('\n')}

Berikan:
1. Identitas Modul (nama penyusun placeholder, kelas, alokasi waktu, fokus)
2. ${cbCp ? 'Capaian Pembelajaran (sesuai CP IPS Kelas 7 Kurikulum Merdeka)\n3. Tujuan Pembelajaran (3–5 tujuan spesifik)\n4. Indikator Ketercapaian Tujuan Pembelajaran' : ''}
${cbAk ? '5. Langkah-langkah Kegiatan Pembelajaran (Pendahuluan, Inti, Penutup) dengan pendekatan saintifik' : ''}
${cbAs ? '6. Rancangan Asesmen (formatif dan sumatif dengan rubrik penilaian sederhana)' : ''}
${cbLk ? '7. Lembar Kerja Peserta Didik (LKPD) dengan minimal 3 pertanyaan/aktivitas' : ''}

Pastikan modul relevan dengan konteks lokal Yogyakarta jika topiknya memungkinkan.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    });

    const data = await response.json();
    const text = data.content?.map(c => c.text || '').join('') || '';

    modulText = text;
    output.innerHTML = `<div class="modul-result">${markdownToHtml(text)}</div>`;
    document.getElementById('downloadBtn').style.display = 'flex';
  } catch (err) {
    // Fallback sample modul
    modulText = generateFallbackModul(topik, kelas, fokus, waktu, cbCp, cbAk, cbAs, cbLk);
    output.innerHTML = `<div class="modul-result">${markdownToHtml(modulText)}</div>`;
    document.getElementById('downloadBtn').style.display = 'flex';
  } finally {
    btn.disabled = false;
    document.getElementById('generateBtnText').innerHTML = '✨ Buat Modul dengan AI';
  }
}

function generateFallbackModul(topik, kelas, fokus, waktu, cbCp, cbAk, cbAs, cbLk) {
  let out = `## MODUL AJAR IPS — KURIKULUM MERDEKA\n\n`;
  out += `### Identitas Modul\n`;
  out += `- **Mata Pelajaran:** Ilmu Pengetahuan Sosial (IPS)\n`;
  out += `- **Kelas / Semester:** ${kelas} / Semester 1\n`;
  out += `- **Fokus Materi:** ${fokus.charAt(0).toUpperCase() + fokus.slice(1)}\n`;
  out += `- **Topik:** ${topik}\n`;
  out += `- **Alokasi Waktu:** ${waktu}\n\n`;

  if (cbCp) {
    out += `### Capaian Pembelajaran\n`;
    out += `Peserta didik memahami topik "${topik}" sebagai bagian dari pemahaman keberagaman kondisi geografis, sosial, ekonomi, dan budaya Indonesia dalam konteks lokal, regional, dan global.\n\n`;
    out += `### Tujuan Pembelajaran\n`;
    out += `1. Peserta didik dapat menjelaskan konsep utama dari topik "${topik}".\n`;
    out += `2. Peserta didik dapat mengidentifikasi faktor-faktor yang mempengaruhi ${topik.toLowerCase()}.\n`;
    out += `3. Peserta didik dapat menganalisis dampak ${topik.toLowerCase()} terhadap kehidupan masyarakat.\n`;
    out += `4. Peserta didik dapat merefleksikan nilai-nilai yang terkandung dalam topik ini.\n\n`;
  }

  if (cbAk) {
    out += `### Langkah-langkah Pembelajaran\n\n`;
    out += `**Pendahuluan (10 menit)**\n`;
    out += `- Guru membuka pelajaran dengan salam dan doa.\n`;
    out += `- Apersepsi: guru mengajukan pertanyaan pemantik terkait "${topik}".\n`;
    out += `- Guru menyampaikan tujuan pembelajaran.\n\n`;
    out += `**Kegiatan Inti (60 menit)**\n`;
    out += `- *Mengamati:* Peserta didik mengamati gambar/video terkait ${topik}.\n`;
    out += `- *Menanya:* Peserta didik mengajukan pertanyaan berdasarkan pengamatan.\n`;
    out += `- *Mengumpulkan Informasi:* Membaca materi, diskusi kelompok.\n`;
    out += `- *Mengasosiasi:* Menganalisis informasi dan menyusun kesimpulan.\n`;
    out += `- *Mengomunikasikan:* Presentasi hasil diskusi kelompok.\n\n`;
    out += `**Penutup (10 menit)**\n`;
    out += `- Guru dan peserta didik menyimpulkan materi bersama.\n`;
    out += `- Refleksi pembelajaran.\n`;
    out += `- Guru memberikan tugas mandiri untuk pertemuan berikutnya.\n\n`;
  }

  if (cbAs) {
    out += `### Asesmen\n`;
    out += `**Formatif:** Observasi diskusi, kuis lisan, tanya-jawab selama pembelajaran.\n\n`;
    out += `**Sumatif:** Esai singkat (150–200 kata) tentang "${topik}" dan relevansinya dengan kehidupan sehari-hari.\n\n`;
    out += `**Rubrik Penilaian:**\n`;
    out += `| Aspek | Skor 4 | Skor 3 | Skor 2 | Skor 1 |\n`;
    out += `|-------|--------|--------|--------|--------|\n`;
    out += `| Pemahaman Konsep | Sangat paham | Cukup paham | Kurang paham | Tidak paham |\n`;
    out += `| Analisis | Mendalam | Cukup mendalam | Dangkal | Tidak ada analisis |\n`;
    out += `| Komunikasi | Sangat jelas | Jelas | Kurang jelas | Tidak jelas |\n\n`;
  }

  if (cbLk) {
    out += `### Lembar Kerja Peserta Didik (LKPD)\n\n`;
    out += `**Nama:** _______________________ **Kelas:** _______ **Tanggal:** _______\n\n`;
    out += `**Topik:** ${topik}\n\n`;
    out += `**Petunjuk:** Jawablah pertanyaan berikut dengan jelas dan berdasarkan data/fakta.\n\n`;
    out += `1. Jelaskan dengan kata-kata sendiri apa yang kamu pahami tentang "${topik}"!\n\n`;
    out += `   _________________________________________________________________\n\n`;
    out += `2. Sebutkan minimal 3 contoh nyata dari "${topik}" yang kamu temukan di lingkungan sekitarmu!\n\n`;
    out += `   a. _________________________________________________________________\n`;
    out += `   b. _________________________________________________________________\n`;
    out += `   c. _________________________________________________________________\n\n`;
    out += `3. Menurut kamu, apa yang bisa dilakukan oleh siswa SMP untuk menghadapi isu ini? Jelaskan!\n\n`;
    out += `   _________________________________________________________________\n\n`;
  }

  return out;
}

// Simple markdown to HTML converter
function markdownToHtml(md) {
  let html = md
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m + '</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hul])/gm, '')
    .replace(/<p><\/p>/g, '');

  // Handle tables
  html = html.replace(/\|(.+)\|\n\|[-| ]+\|\n((?:\|.+\|\n?)+)/gm, (match, header, body) => {
    const headers = header.split('|').filter(h => h.trim()).map(h => `<th>${h.trim()}</th>`).join('');
    const rows = body.trim().split('\n').map(row => {
      const cells = row.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    return `<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.85rem">
      <thead style="background:var(--c-bg)"><tr>${headers}</tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  });

  return `<p>${html}</p>`;
}

function downloadModul() {
  if (!modulText) return;
  const blob = new Blob([modulText], { type: 'text/plain;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = 'Modul_Ajar_ALIPS.txt';
  a.click();
  URL.revokeObjectURL(url);
}

// ─── PETA INTERAKTIF ────────────────────────────────────────────
const lokasiYogya = [
  {
    nama: 'Keraton Yogyakarta',
    lat: -7.8051, lng: 110.3644, icon: '🏛️',
    kategori: 'Sejarah & Budaya',
    deskripsi: 'Keraton Yogyakarta merupakan pusat pemerintahan Kesultanan Yogyakarta dan simbol penting sejarah, budaya, dan politik masyarakat Yogyakarta sejak berdirinya pada 1755.',
    sejarah: 'Dibangun oleh Sri Sultan Hamengkubuwono I pasca Perjanjian Giyanti, Keraton menjadi pusat kekuasaan sekaligus pusat seni-budaya Jawa. Arsitekturnya mencerminkan kosmologi Jawa yang sarat makna filosofis.',
    ips: 'Berkaitan dengan sejarah lokal, kebudayaan, struktur sosial-politik, dan perkembangan kota. Contoh nyata interaksi manusia dengan lingkungan budaya.',
    refleksi: 'Mengapa keraton masih relevan dalam kehidupan masyarakat Yogyakarta modern? Apa yang bisa kita pelajari dari pelestarian budaya ini?'
  },
  {
    nama: 'Taman Sari',
    lat: -7.8100, lng: 110.3594, icon: '🌊',
    kategori: 'Sejarah',
    deskripsi: 'Taman Sari adalah bekas taman kerajaan yang berfungsi sebagai tempat istirahat, rekreasi, dan meditasi Sultan beserta keluarga kerajaan.',
    sejarah: 'Dibangun sekitar 1758-1765, kompleks ini dahulu memiliki kolam pemandian yang dipasok air dari saluran bawah tanah. Sebagian besar bangunannya kini telah rusak akibat gempa dan konflik.',
    ips: 'Mencerminkan sistem tata ruang dan arsitektur pada masa kesultanan. Juga menggambarkan hubungan penguasa dengan lingkungan fisik.',
    refleksi: 'Bagaimana cara masyarakat dulu memanfaatkan sumber daya air? Apa bedanya dengan cara kita memanfaatkan air sekarang?'
  },
  {
    nama: 'Malioboro',
    lat: -7.7925, lng: 110.3657, icon: '🛍️',
    kategori: 'Ekonomi & Sosial',
    deskripsi: 'Malioboro adalah jantung ekonomi dan sosial Yogyakarta — kawasan perdagangan paling ikonik yang menjadi simbol identitas kota.',
    sejarah: 'Jalan ini telah ada sejak zaman kolonial Belanda dan terus berkembang menjadi pusat perdagangan batik, kerajinan, dan suvenir. Nama "Malioboro" berasal dari bahasa Sansekerta yang berarti "karangan bunga".',
    ips: 'Berkaitan dengan kegiatan ekonomi (produksi, distribusi, konsumsi), interaksi sosial di ruang publik, dan perkembangan kawasan perkotaan.',
    refleksi: 'Malioboro merupakan contoh interaksi antarruang. Dari mana sajakah wisatawan yang datang ke sini, dan apa dampaknya bagi ekonomi lokal?'
  },
  {
    nama: 'Benteng Vredeburg',
    lat: -7.7995, lng: 110.3665, icon: '🏰',
    kategori: 'Sejarah Kolonial',
    deskripsi: 'Benteng Vredeburg adalah benteng peninggalan kolonial Belanda yang kini difungsikan sebagai museum sejarah perjuangan bangsa Indonesia.',
    sejarah: 'Dibangun Belanda pada 1760 untuk mengawasi Keraton Yogyakarta. Pada masa revolusi kemerdekaan, benteng ini menjadi saksi bisu pertempuran dan negosiasi penting antara Indonesia dan Belanda.',
    ips: 'Menggambarkan periode kolonialisme, perlawanan bangsa, dan proses terbentuknya identitas nasional Indonesia.',
    refleksi: 'Mengapa penting untuk mempelajari sejarah kolonialisme? Apa dampak kolonialisme yang masih terasa hingga hari ini?'
  },
  {
    nama: 'Candi Prambanan',
    lat: -7.7520, lng: 110.4915, icon: '🛕',
    kategori: 'Arkeologi',
    deskripsi: 'Candi Prambanan adalah kompleks candi Hindu terbesar di Indonesia, dibangun pada abad ke-9 sebagai persembahan untuk Trimurti (Brahma, Wisnu, Siwa).',
    sejarah: 'Dibangun sekitar tahun 850 M oleh Raja Rakai Pikatan dari Kerajaan Mataram Hindu. Candi ini pernah terbengkalai setelah letusan gunung berapi, ditemukan kembali pada era kolonial, dan kini menjadi Warisan Dunia UNESCO.',
    ips: 'Menunjukkan bukti peradaban Hindu-Buddha di Nusantara, keterampilan arsitektur kuno, serta hubungan antara kepercayaan dan struktur sosial masyarakat.',
    refleksi: 'Apa yang bisa kita pelajari tentang masyarakat masa lalu dari warisan arsitektur seperti Candi Prambanan?'
  },
  {
    nama: 'Gunung Merapi',
    lat: -7.5407, lng: 110.4457, icon: '🌋',
    kategori: 'Geografi & Bencana',
    deskripsi: 'Gunung Merapi adalah salah satu gunung berapi paling aktif di Indonesia, berdampingan dengan peradaban manusia selama ribuan tahun.',
    sejarah: 'Letusan besar Merapi tercatat berkali-kali, termasuk letusan dahsyat 2010 yang memakan korban jiwa. Meski berbahaya, masyarakat sekitar tetap bertahan karena tanah subur akibat abu vulkanik.',
    ips: 'Contoh nyata hubungan manusia-alam: risiko bencana, mitigasi, adaptasi masyarakat, dan kesuburan tanah vulkanik untuk pertanian.',
    refleksi: 'Mengapa masyarakat memilih tinggal di lereng gunung berapi aktif? Bagaimana konsep risiko dan adaptasi bekerja dalam konteks ini?'
  },
  {
    nama: 'Monumen Jogja Kembali',
    lat: -7.7539, lng: 110.3674, icon: '🏟️',
    kategori: 'Sejarah Kemerdekaan',
    deskripsi: 'Monumen Jogja Kembali (Monjali) memperingati peristiwa kembalinya pemerintahan RI ke Yogyakarta pada 29 Juni 1949 setelah serangan umum 1 Maret.',
    sejarah: 'Dibangun tahun 1985, monumen berbentuk kerucut ini menjadi simbol kemenangan perjuangan kemerdekaan RI atas penjajahan Belanda. Di dalamnya terdapat museum berisi artefak dan diorama perjuangan.',
    ips: 'Berkaitan dengan sejarah perjuangan kemerdekaan, peran Yogyakarta sebagai ibu kota RI, dan pembentukan identitas nasional.',
    refleksi: 'Apa peran Yogyakarta dalam perjuangan kemerdekaan Indonesia? Mengapa kota ini menjadi sangat penting pada masa revolusi?'
  },
  {
    nama: 'Kotagede',
    lat: -7.8381, lng: 110.3887, icon: '⚙️',
    kategori: 'Sejarah & Ekonomi',
    deskripsi: 'Kotagede adalah kota kuno bekas ibu kota Kerajaan Mataram Islam, kini dikenal sebagai pusat kerajinan perak Yogyakarta.',
    sejarah: 'Berdiri sekitar abad ke-16 di bawah pemerintahan Panembahan Senopati. Di sini terdapat makam raja-raja Mataram dan sisa-sisa tembok kota kuno yang masih dapat dilihat hingga kini.',
    ips: 'Menggambarkan perkembangan kerajaan Islam di Jawa, warisan budaya, dan transformasi ekonomi dari pusat kekuasaan menjadi sentra industri kreatif.',
    refleksi: 'Bagaimana sebuah kota bisa bertransformasi dari pusat kerajaan menjadi sentra kerajinan? Apa faktor-faktor yang mendorong perubahan tersebut?'
  },
  {
    nama: 'Museum Sonobudoyo',
    lat: -7.8004, lng: 110.3647, icon: '🏛️',
    kategori: 'Budaya',
    deskripsi: 'Museum Sonobudoyo adalah museum kebudayaan Jawa terlengkap kedua di Indonesia setelah Museum Nasional, menyimpan ribuan artefak sejarah dan budaya Jawa.',
    sejarah: 'Didirikan pada 1935 oleh Budi Utomo, museum ini menyimpan koleksi berupa wayang, batik, keris, artefak prasejarah, dan berbagai benda budaya Jawa lainnya.',
    ips: 'Representasi kekayaan budaya material masyarakat Jawa, sistem nilai, dan pentingnya pelestarian warisan budaya dalam kehidupan modern.',
    refleksi: 'Mengapa museum penting bagi suatu masyarakat? Apa hubungan antara pelestarian budaya dan identitas bangsa?'
  },
  {
    nama: 'Alun-Alun Kidul',
    lat: -7.8124, lng: 110.3644, icon: '🌳',
    kategori: 'Sosial & Budaya',
    deskripsi: 'Alun-Alun Kidul adalah ruang publik selatan Keraton yang menjadi tempat berkumpulnya masyarakat dan lokasi berbagai tradisi budaya.',
    sejarah: 'Dua pohon beringin kembar di tengah alun-alun memiliki makna sakral dalam kosmologi Jawa. Tradisi masangin (berjalan di antara dua pohon beringin dengan mata tertutup) masih dilakukan hingga kini.',
    ips: 'Contoh ruang publik yang memiliki fungsi sosial, budaya, dan ritual. Menggambarkan interaksi manusia dalam ruang dan waktu.',
    refleksi: 'Apa fungsi ruang publik dalam kehidupan sosial masyarakat? Bagaimana Alun-Alun Kidul mencerminkan nilai-nilai budaya Jawa?'
  },
  {
    nama: 'Candi Ratu Boko',
    lat: -7.7701, lng: 110.4892, icon: '🏯',
    kategori: 'Arkeologi',
    deskripsi: 'Situs Ratu Boko adalah kompleks istana kuno di atas bukit yang menawarkan pemandangan spektakuler dan kaya nilai arkeologi.',
    sejarah: 'Diperkirakan berdiri pada abad ke-8-9 M, situs ini pernah menjadi istana kerajaan. Ditemukan prasasti yang menunjukkan penggunaan sebagai tempat tinggal sekaligus tempat ibadah.',
    ips: 'Menggambarkan tata ruang pemukiman kuno, penggunaan lahan berdasarkan fungsi, dan keterkaitan antara alam (bukit) dengan aktivitas manusia.',
    refleksi: 'Mengapa nenek moyang kita memilih membangun istana di atas bukit? Apa pertimbangan geografis dan strategisnya?'
  },
  {
    nama: 'Kawasan Imogiri',
    lat: -7.9211, lng: 110.3877, icon: '⛰️',
    kategori: 'Sejarah & Religi',
    deskripsi: 'Imogiri adalah kompleks pemakaman raja-raja Mataram Islam yang terletak di puncak bukit, menjadi tempat ziarah penting bagi masyarakat Jawa.',
    sejarah: 'Dibangun oleh Sultan Agung pada abad ke-17, pemakaman ini menjadi tempat peristirahatan terakhir raja-raja Kesultanan Yogyakarta dan Kasunanan Surakarta.',
    ips: 'Mencerminkan sistem kepercayaan, struktur sosial kerajaan, dan pentingnya penghormatan terhadap leluhur dalam budaya Jawa.',
    refleksi: 'Bagaimana praktik menghormati leluhur mencerminkan nilai-nilai budaya suatu masyarakat? Apakah tradisi ini masih relevan di era modern?'
  },
  {
    nama: 'Kaliurang',
    lat: -7.6082, lng: 110.4222, icon: '🌿',
    kategori: 'Geografi & Wisata',
    deskripsi: 'Kaliurang adalah kawasan wisata alam di lereng Gunung Merapi, dikenal dengan udara sejuk, wisata alam, dan sebagai titik pengamatan Merapi.',
    sejarah: 'Berkembang sebagai kawasan peristirahatan sejak era kolonial Belanda. Kini menjadi pusat wisata alam, penelitian Merapi, dan edukasi mitigasi bencana.',
    ips: 'Contoh pemanfaatan potensi alam untuk pariwisata dan ekonomi lokal. Juga mencerminkan hubungan manusia dengan gunung berapi aktif.',
    refleksi: 'Bagaimana pariwisata bisa menjadi penggerak ekonomi lokal? Apa yang harus diperhatikan agar pariwisata tidak merusak lingkungan?'
  }
];

function initMap() {
  const map = L.map('map', { zoomControl: true }).setView([-7.795, 110.369], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  lokasiYogya.forEach(lokasi => {
    const iconHtml = `<div class="custom-map-marker"><span>${lokasi.icon}</span></div>`;
    const customIcon = L.divIcon({
      html: iconHtml, className: '',
      iconSize: [36, 36], iconAnchor: [18, 36]
    });

    const marker = L.marker([lokasi.lat, lokasi.lng], { icon: customIcon }).addTo(map);
    marker.on('click', () => showPetaInfo(lokasi));
  });

  mapInitialized = true;

  // Fix map size after container is visible
  setTimeout(() => map.invalidateSize(), 200);
}

function showPetaInfo(lokasi) {
  const panel = document.getElementById('petaPanel');
  panel.innerHTML = `
    <div class="peta-info">
      <div class="pi-badge">${lokasi.kategori}</div>
      <h2>${lokasi.icon} ${lokasi.nama}</h2>
      <p class="pi-desc">${lokasi.deskripsi}</p>

      <div class="pi-section">
        <div class="pi-section-label">Sejarah</div>
        <div class="pi-section-content">${lokasi.sejarah}</div>
      </div>

      <div class="pi-section">
        <div class="pi-section-label">Hubungan dengan Materi IPS</div>
        <div class="pi-section-content">${lokasi.ips}</div>
      </div>

      <div class="pi-reflect">
        💭 <strong>Pertanyaan Refleksi:</strong><br>${lokasi.refleksi}
      </div>
    </div>
  `;
}

// ─── ASESMEN / KUIS ────────────────────────────────────────────
const quizData = {
  lingkungan: {
    title: 'Lingkungan Sekitar',
    soal: [
      {
        q: 'Apa yang dimaksud dengan lingkungan alam dalam IPS?',
        opts: [
          'Segala sesuatu yang diciptakan manusia',
          'Lingkungan fisik alami seperti tanah, air, udara, dan makhluk hidup',
          'Gedung-gedung dan infrastruktur kota',
          'Kelompok manusia yang tinggal bersama'
        ],
        jawab: 1,
        explain: 'Lingkungan alam mencakup semua komponen fisik alami seperti tanah, air, udara, hutan, dan berbagai makhluk hidup yang ada tanpa campur tangan manusia.'
      },
      {
        q: 'Nilai sosial yang penting dalam kehidupan masyarakat Indonesia yang mencerminkan kerja sama adalah...',
        opts: ['Individualisme', 'Gotong royong', 'Materialisme', 'Isolasionisme'],
        jawab: 1,
        explain: 'Gotong royong adalah nilai kerja sama yang mengakar dalam budaya Indonesia, mencerminkan semangat kebersamaan dan saling membantu.'
      },
      {
        q: 'Perbedaan utama antara masyarakat desa dan kota terletak pada...',
        opts: [
          'Bahasa yang digunakan',
          'Jenis makanan yang dikonsumsi',
          'Karakteristik mata pencaharian dan kepadatan penduduk',
          'Warna kulit penduduknya'
        ],
        jawab: 2,
        explain: 'Masyarakat desa umumnya bermata pencaharian pertanian dengan kepadatan penduduk rendah, sementara masyarakat kota lebih heterogen dengan kepadatan tinggi.'
      },
      {
        q: 'Interaksi sosial paling dasar dalam kehidupan bermasyarakat adalah...',
        opts: ['Persaingan tanpa aturan', 'Komunikasi dan kerja sama antar individu', 'Konflik kepentingan', 'Pemisahan berdasarkan status'],
        jawab: 1,
        explain: 'Interaksi sosial yang sehat didasarkan pada komunikasi, kerja sama, dan saling menghormati antar individu dalam masyarakat.'
      },
      {
        q: 'Indonesia memiliki keanekaragaman hayati yang tinggi karena...',
        opts: [
          'Jumlah penduduknya yang besar',
          'Posisi geografisnya yang strategis di antara dua benua dan dua samudra',
          'Teknologi pertaniannya yang maju',
          'Luas wilayah daratannya yang besar'
        ],
        jawab: 1,
        explain: 'Posisi Indonesia di persimpangan dua benua dan dua samudra menciptakan iklim tropis yang mendukung keanekaragaman hayati tertinggi di dunia.'
      }
    ]
  },
  pelestarian: {
    title: 'Pelestarian Lingkungan',
    soal: [
      {
        q: 'Pembuatan biopori bermanfaat untuk...',
        opts: [
          'Mengurangi polusi udara',
          'Meresapkan air hujan ke dalam tanah',
          'Menghasilkan energi listrik',
          'Mempercepat pertumbuhan tanaman'
        ],
        jawab: 1,
        explain: 'Biopori adalah lubang resapan yang dibuat untuk membantu air hujan meresap ke dalam tanah, mengurangi banjir dan mengisi cadangan air tanah.'
      },
      {
        q: 'Terasering dibuat di lahan miring bertujuan untuk...',
        opts: [
          'Memperindah pemandangan',
          'Mencegah erosi dan menjaga kesuburan tanah',
          'Mempercepat aliran air',
          'Memudahkan transportasi'
        ],
        jawab: 1,
        explain: 'Terasering menciptakan bidang datar di lereng yang memperlambat aliran air, mengurangi erosi, dan menjaga lapisan tanah subur tetap di tempat.'
      },
      {
        q: 'Cara terbaik untuk melestarikan sumber daya udara di lingkungan sekolah adalah...',
        opts: [
          'Memperbanyak penggunaan kendaraan bermotor',
          'Menanam pohon dan tanaman di area sekolah',
          'Membakar sampah di belakang sekolah',
          'Menggunakan AC di setiap ruangan'
        ],
        jawab: 1,
        explain: 'Menanam pohon dan tanaman menyerap CO₂ dan menghasilkan O₂, serta menyaring polutan udara secara alami.'
      },
      {
        q: 'Prinsip utama penggunaan air yang bijaksana adalah...',
        opts: [
          'Menggunakan air sebanyak-banyaknya',
          'Menggunakan air sesuai kebutuhan dan menghindari pemborosan',
          'Tidak menggunakan air sama sekali',
          'Menjual air ke negara lain'
        ],
        jawab: 1,
        explain: 'Menggunakan air sesuai kebutuhan dan menghindari pemborosan adalah kunci pelestarian sumber daya air yang berkelanjutan.'
      },
      {
        q: 'Pupuk organik lebih baik daripada pupuk kimia untuk tanah karena...',
        opts: [
          'Harganya lebih mahal',
          'Memperbaiki struktur tanah dan tidak mencemari lingkungan',
          'Bekerja lebih cepat',
          'Lebih mudah dibuat di pabrik'
        ],
        jawab: 1,
        explain: 'Pupuk organik memperbaiki struktur tanah, meningkatkan aktivitas mikroorganisme, dan tidak meninggalkan residu kimia berbahaya bagi lingkungan.'
      }
    ]
  },
  sdgs: {
    title: 'SDGs & Pembangunan',
    soal: [
      {
        q: 'Pembangunan berkelanjutan (sustainable development) didefinisikan sebagai...',
        opts: [
          'Pembangunan yang mengutamakan keuntungan ekonomi semata',
          'Pembangunan yang memenuhi kebutuhan masa kini tanpa mengorbankan kemampuan generasi mendatang',
          'Pembangunan yang hanya dilakukan di kota besar',
          'Pembangunan yang hanya fokus pada teknologi'
        ],
        jawab: 1,
        explain: 'Definisi ini pertama kali dirumuskan dalam Laporan Brundtland (1987), menekankan keseimbangan antara kebutuhan saat ini dan masa depan.'
      },
      {
        q: 'Tiga pilar utama pembangunan berkelanjutan adalah...',
        opts: [
          'Politik, militer, dan ekonomi',
          'Ekologi, ekonomi, dan sosial',
          'Pertanian, industri, dan jasa',
          'Lokal, regional, dan global'
        ],
        jawab: 1,
        explain: 'Tiga pilar — ekologi (lingkungan), ekonomi (pertumbuhan), dan sosial (keadilan) — harus berjalan seimbang dalam pembangunan berkelanjutan.'
      },
      {
        q: 'SDGs (Sustainable Development Goals) ditetapkan oleh...',
        opts: ['ASEAN', 'Perserikatan Bangsa-Bangsa (PBB)', 'Bank Dunia', 'Pemerintah Indonesia'],
        jawab: 1,
        explain: 'PBB menetapkan 17 SDGs yang harus dicapai pada 2030, sebagai agenda global untuk pembangunan yang inklusif dan berkelanjutan.'
      },
      {
        q: 'Kelangkaan sumber daya terjadi ketika...',
        opts: [
          'Sumber daya melimpah ruah',
          'Kebutuhan manusia melebihi ketersediaan sumber daya',
          'Tidak ada orang yang membutuhkan sumber daya',
          'Teknologi sudah sangat canggih'
        ],
        jawab: 1,
        explain: 'Kelangkaan adalah ketimpangan antara kebutuhan yang tidak terbatas dengan ketersediaan sumber daya yang terbatas — konsep inti dalam ekonomi.'
      },
      {
        q: 'Dalam konteks SDGs, "aksi iklim" (climate action) bertujuan untuk...',
        opts: [
          'Mempercepat perubahan iklim',
          'Mengambil tindakan nyata untuk mengurangi dampak perubahan iklim',
          'Memindahkan populasi ke planet lain',
          'Meningkatkan suhu bumi'
        ],
        jawab: 1,
        explain: 'Aksi iklim dalam SDGs (Goal 13) mencakup pengurangan emisi gas rumah kaca, adaptasi terhadap perubahan iklim, dan penguatan ketahanan terhadap bencana iklim.'
      }
    ]
  }
};

let currentQuiz = null;
let currentSoalIndex = 0;
let score = 0;
let answered = false;

function startQuiz(topik) {
  currentQuiz = quizData[topik];
  currentSoalIndex = 0;
  score = 0;
  answered = false;

  document.getElementById('quizMenu').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizContainer').style.display = 'block';

  renderSoal();
}

function renderSoal() {
  if (!currentQuiz) return;
  const soal = currentQuiz.soal[currentSoalIndex];
  const total = currentQuiz.soal.length;
  answered = false;

  document.getElementById('quizTopic').textContent = currentQuiz.title;
  document.getElementById('quizCounter').textContent = `Soal ${currentSoalIndex + 1} dari ${total}`;
  document.getElementById('progressFill').style.width = `${(currentSoalIndex / total) * 100}%`;
  document.getElementById('quizQuestion').textContent = soal.q;
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('nextBtn').style.display = 'none';

  const optDiv = document.getElementById('quizOptions');
  optDiv.innerHTML = '';
  soal.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = `${String.fromCharCode(65+i)}. ${opt}`;
    btn.onclick = () => pilihJawaban(i, btn);
    optDiv.appendChild(btn);
  });
}

function pilihJawaban(index, btn) {
  if (answered) return;
  answered = true;

  const soal = currentQuiz.soal[currentSoalIndex];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach(o => o.disabled = true);

  const feedback = document.getElementById('quizFeedback');
  const nextBtn  = document.getElementById('nextBtn');

  if (index === soal.jawab) {
    score++;
    btn.classList.add('correct');
    opts[soal.jawab].classList.add('correct');
    feedback.className = 'quiz-feedback correct';
    feedback.innerHTML = `✅ <strong>Benar!</strong> ${soal.explain}`;
  } else {
    btn.classList.add('wrong');
    opts[soal.jawab].classList.add('correct');
    feedback.className = 'quiz-feedback wrong';
    feedback.innerHTML = `❌ <strong>Belum tepat.</strong> Jawaban yang benar: <strong>${String.fromCharCode(65+soal.jawab)}. ${soal.opts[soal.jawab]}</strong>. ${soal.explain}`;
  }

  feedback.style.display = 'block';

  const isLast = currentSoalIndex >= currentQuiz.soal.length - 1;
  nextBtn.textContent = isLast ? 'Lihat Hasil →' : 'Soal Berikutnya →';
  nextBtn.style.display = 'block';
}

function nextQuestion() {
  currentSoalIndex++;
  if (currentSoalIndex >= currentQuiz.soal.length) {
    showResult();
  } else {
    renderSoal();
  }
}

function showResult() {
  document.getElementById('quizContainer').style.display = 'none';
  document.getElementById('quizResult').style.display = 'block';

  const total = currentQuiz.soal.length;
  const pct   = Math.round((score / total) * 100);

  document.getElementById('progressFill').style.width = '100%';

  let icon, title, desc;
  if (pct >= 80) {
    icon = '🏆'; title = 'Luar Biasa!'; desc = 'Pemahamanmu tentang materi ini sangat baik. Pertahankan!';
  } else if (pct >= 60) {
    icon = '👍'; title = 'Bagus!'; desc = 'Kamu sudah memahami sebagian besar materi. Pelajari kembali bagian yang masih salah.';
  } else {
    icon = '📚'; title = 'Semangat Belajar!'; desc = 'Masih ada beberapa konsep yang perlu dipelajari ulang. Baca kembali materinya ya!';
  }

  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultDesc').textContent = desc;
  document.getElementById('resultScore').textContent = `${score} / ${total} benar (${pct}%)`;
}

function resetQuiz() {
  currentQuiz = null;
  currentSoalIndex = 0;
  score = 0;
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizContainer').style.display = 'none';
  document.getElementById('quizMenu').style.display = 'block';
  document.getElementById('progressFill').style.width = '0%';
}

// ─── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  showPage('beranda');
});