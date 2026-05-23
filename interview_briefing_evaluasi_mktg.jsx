import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  {
    id: "opening",
    title: "Opening Statement",
    duration: "2 menit",
    icon: "🎯",
    script: `"Terima kasih atas kesempatannya. Dokumen yang saya presentasikan ini adalah Evaluasi Anggaran Marketing — sebuah simulasi bagaimana saya akan merespons jika Divisi Marketing mengajukan tambahan anggaran 30% dari plan yang sudah di-lock oleh Finance.

Evaluasi ini saya susun dalam lima langkah sistematis: mulai dari cek kelengkapan dokumen, uji relevansi, analisis kewajaran biaya terhadap benchmark industri, perhitungan ROI, sampai verifikasi ketersediaan dana.

Kesimpulan akhirnya: permintaan ini saya TANGGUHKAN — bukan tolak mentah-mentah, bukan juga langsung setuju. Saya berikan empat syarat konkret yang harus dipenuhi sebelum bisa naik ke level CFO/Board."`,
    keyPoints: [
      "Tunjukkan bahwa kamu tidak reaktif — tidak langsung tolak, tidak langsung setuju",
      "Framing: kamu menggunakan pendekatan lima langkah yang terstruktur",
      "Pesan utama: keputusan berbasis data, bukan opini"
    ],
    tone: "Percaya diri tapi tidak arogan. Sampaikan bahwa kamu punya framework, bukan hanya intuisi."
  },
  {
    id: "langkah1",
    title: "Langkah 1: Kelengkapan Dokumen",
    duration: "2 menit",
    icon: "📋",
    script: `"Hal pertama yang saya periksa bukan angkanya — tapi dokumennya. Apakah Marketing menyertakan RAB rinci, target ROAS per kanal, dan perbandingan benchmark vendor?

Dalam kasus ini, Marketing sudah melampirkan semuanya. Ini penting — karena artinya pengajuan ini memenuhi syarat untuk diproses secara formal. Tanpa dokumen lengkap, saya tidak akan membuang waktu mengevaluasi angka yang belum punya dasar.

Catatan kepatuhan: anggaran sudah di-lock, jadi perubahan apapun tetap butuh eskalasi CFO/Board. Tapi dengan dokumen lengkap, prosesnya kini bisa dimulai."`,
    keyPoints: [
      "Kamu menunjukkan disiplin prosedural — tidak langsung lompat ke angka",
      "Apresiasi bahwa Marketing sudah comply — tunjukkan kamu fair, bukan antagonis",
      "Jelaskan bahwa 'lock' anggaran bukan sekadar aturan — ini melindungi seluruh perencanaan kas"
    ],
    tone: "Netral dan objektif. Kamu bukan musuh Marketing — kamu gatekeeper yang adil."
  },
  {
    id: "langkah2",
    title: "Langkah 2: Relevansi & Prioritas",
    duration: "2 menit",
    icon: "⚖️",
    script: `"Dokumen lengkap bukan tiket masuk otomatis. Pertanyaan berikutnya: apakah ini kebutuhan strategis, urgent, dan tidak bisa digantikan cara lain?

Saya uji empat kriteria: Strategic Fit, Urgensi, Prioritas, dan Alternatif.

Hasilnya: dari empat kriteria, hanya urgensi KOL Ramadan yang mendapat lampu hijau — karena timing seasonal tidak bisa ditunda. Tiga sisanya masih butuh justifikasi lebih lanjut, terutama soal proyeksi revenue yang belum cukup spesifik.

Yang menarik, Marketing sudah mengevaluasi opsi realokasi internal — tapi menyimpulkan itu tidak cukup. Ini menunjukkan mereka sudah berpikir, tapi kita perlu memverifikasi perhitungannya."`,
    keyPoints: [
      "Tunjukkan kamu punya prioritization framework — bukan hanya 'ya atau tidak'",
      "Urgensi KOL Ramadan diakui — kamu tidak asal menolak seasonal opportunity",
      "Tapi kamu juga tidak gampang terpancing oleh urgency tanpa data pendukung"
    ],
    tone: "Analitis tapi tidak kaku. Tunjukkan bahwa kamu mendengar argumen Marketing, bukan sekadar memblokir."
  },
  {
    id: "langkah3",
    title: "Langkah 3: Kewajaran Biaya vs Benchmark",
    duration: "3 menit",
    icon: "📊",
    script: `"Ini langkah yang paling kritis. Sebelum bicara tambahan 30%, pertanyaan yang lebih mendasar: apakah anggaran marketing yang SUDAH ADA ini wajar?

Benchmark industri e-commerce untuk total marketing spend adalah 15–35% dari Gross Revenue. Brand yang sedang growth agresif mungkin bisa 40–50%.

Kenyataannya: plan awal kita sudah di angka 247% dari GR. Dengan tambahan 30%, naik ke 321%. Ini bukan soal lebih atau kurang — ini angka yang secara fundamental tidak sehat.

Artinya: setiap Rp 1 revenue yang kita hasilkan, kita habiskan Rp 2,47 untuk marketing. Model bisnis seperti ini tidak sustainable tanpa perubahan struktural."`,
    keyPoints: [
      "INI yang membuat interviewer terkesan — kamu tidak hanya melihat permintaan, tapi mengevaluasi kondisi existing",
      "Gunakan benchmark sebagai senjata utama — bukan opini kamu, tapi standar industri",
      "Framing: 'bukan soal tambahan 30% — tapi plan awal pun sudah bermasalah'"
    ],
    tone: "Tegas tapi berbasis data. Jangan terkesan judgemental — sampaikan fakta dan biarkan angka yang berbicara."
  },
  {
    id: "langkah4",
    title: "Langkah 4: ROI & Risiko",
    duration: "3 menit",
    icon: "💰",
    script: `"Pertanyaan kunci: berapa revenue tambahan yang harus dihasilkan agar Rp 927 juta ini bisa balik modal?

Dengan Gross Margin 74,3%, revenue tambahan minimum yang dibutuhkan adalah Rp 1,25 triliun. Itu artinya revenue harus naik hampir 100% dari plan awal — hanya untuk impas di level Gross Profit, belum bicara Operating Profit.

ROAS saat ini 0,41x — setiap Rp 1 marketing hanya menghasilkan Rp 0,41 revenue. Benchmark minimum industri: 3,0x. Kalau tambahan disetujui tanpa perubahan, ROAS turun ke 0,31x.

Tapi saya tidak hanya melihat risiko persetujuan. Saya juga evaluasi risiko jika terlalu lama menunda — karena slot KOL Tier 1 Ramadan itu terbatas dan kompetitor bisa lebih dulu. Ini bukan keputusan hitam-putih."`,
    keyPoints: [
      "Angka Rp 1,25T dan ~100% kenaikan revenue adalah 'wow factor' — hafal angka ini",
      "ROAS 0,41x vs benchmark 3,0x — gap-nya dramatis, gunakan ini",
      "Tunjukkan kamu melihat KEDUA sisi — risiko tolak DAN risiko setuju"
    ],
    tone: "Ini momen paling impactful. Sampaikan dengan tenang tapi biarkan angkanya yang mengejutkan."
  },
  {
    id: "langkah5",
    title: "Langkah 5: Ketersediaan Dana",
    duration: "1 menit",
    icon: "🏦",
    script: `"Pertanyaan teknis yang tetap harus dijawab: apakah dananya ada? Jawabannya ya — sisa plafon Q2–Q4 masih mencukupi. Ads tersisa Rp 903 juta, KOL tersisa Rp 1,75 triliun.

Tapi saya selalu sampaikan prinsip ini: ketersediaan dana bukan berarti penggunaan dana dibenarkan. Uang ada bukan berarti harus dibelanjakan.

Opsi terbaik yang saya rekomendasikan: realokasi dari KOL tier bawah yang ROAS-nya rendah ke KOL Tier 1 Ramadan. Net zero tambahan anggaran — tapi tetap bisa mengejar momentum seasonal."`,
    keyPoints: [
      "Jangan skip langkah ini — interviewer ingin tahu kamu bisa baca neraca kas",
      "'Uang ada bukan berarti harus dibelanjakan' — kalimat yang powerful",
      "Opsi realokasi menunjukkan kamu berpikir solutif, bukan hanya blocking"
    ],
    tone: "Ringkas dan to the point. Langkah ini bukan klimaks — hanya konfirmasi teknis."
  },
  {
    id: "keputusan",
    title: "Keputusan Akhir & Closing",
    duration: "3 menit",
    icon: "🔁",
    script: `"Keputusan saya: DITANGGUHKAN. Bukan ditolak, bukan disetujui.

Mengapa bukan ditolak? Karena Marketing sudah comply — dokumen lengkap, RAB ada, ROAS target ada. Menolak pengajuan yang sudah memenuhi syarat administratif itu tidak fair dan tidak profesional.

Mengapa bukan disetujui? Karena ada empat hal yang belum terjawab:

Pertama — proyeksi revenue yang spesifik. Tunjukkan bagaimana Rp 927 juta tambahan akan menghasilkan minimal Rp 1,25 triliun revenue baru.

Kedua — bukti ROAS historis. Bukan proyeksi di atas kertas, tapi data aktual dari campaign sebelumnya.

Ketiga — performance gate. Klausul otomatis: jika ROAS di bawah 2x setelah 2 bulan, spending dihentikan tanpa perlu approval ulang.

Keempat — ini bukan keputusan Finance. Ini keputusan CFO/Board. Finance menyiapkan analisis dan rekomendasi — authority ada di atas.

Skenario yang saya rekomendasikan: efisiensi marketing 30% dari plan awal, yang bisa memperbaiki Operating Profit dari -Rp 3,08T menjadi -Rp 2,16T dan menaikkan ROAS ke 0,58x."`,
    keyPoints: [
      "Tekankan 'ditangguhkan' — ini menunjukkan nuance, bukan binary thinking",
      "Empat syarat harus bisa kamu jelaskan tanpa melihat catatan",
      "Tutup dengan skenario ideal — tunjukkan kamu punya pandangan ke depan",
      "Kalimat kunci: 'Finance menyiapkan analisis — authority ada di atas'"
    ],
    tone: "Ini closing statement-mu. Sampaikan dengan tegas tapi tetap humble. Kamu bukan yang memutuskan — kamu yang mempersiapkan keputusan."
  }
];

const QNA = [
  {
    category: "Proses & Metodologi",
    icon: "🔧",
    questions: [
      {
        q: "Kenapa kamu tidak langsung tolak padahal angkanya sudah jelas tidak wajar?",
        a: "Karena Marketing sudah comply secara prosedural — dokumen lengkap, RAB ada, target ROAS dicantumkan. Menolak mentah-mentah pengajuan yang sudah memenuhi syarat administratif itu bukan governance yang baik — itu arogansi. Tugas Finance adalah memberikan analisis dan rekomendasi berbasis data, lalu membiarkan otoritas yang tepat (CFO/Board) yang mengambil keputusan final.",
        difficulty: "🟢 Mudah"
      },
      {
        q: "Kalau kamu jadi CFO, kamu setuju atau tolak?",
        a: "Saya akan setujui SEBAGIAN — khusus untuk KOL Tier 1 Ramadan sekitar Rp 175 juta, bukan full Rp 927 juta. Tapi dengan dua syarat ketat: performance gate otomatis jika ROAS di bawah 2x setelah 2 bulan, dan pendanaan dari realokasi internal (potong KOL tier bawah), bukan dana segar. Ini mengejar momentum seasonal tanpa memperparah kondisi keuangan.",
        difficulty: "🔴 Sulit"
      },
      {
        q: "Framework 5 langkah ini kamu ambil dari mana? Ini standar atau kamu buat sendiri?",
        a: "Ini framework yang saya kembangkan berdasarkan best practice budget governance — dimulai dari compliance check, lalu relevansi, kewajaran biaya, ROI analysis, dan verifikasi dana. Urutannya deliberate: kalau langkah 1 gagal (dokumen tidak lengkap), tidak perlu buang waktu di langkah selanjutnya. Ini menghemat waktu semua pihak.",
        difficulty: "🟡 Sedang"
      }
    ]
  },
  {
    category: "Angka & Analisis",
    icon: "📈",
    questions: [
      {
        q: "ROAS 0,41x — ini sangat rendah. Menurut kamu kenapa bisa sampai serendah ini?",
        a: "Ada beberapa kemungkinan. Pertama, brand mungkin masih di fase sangat awal dimana awareness spending memang tinggi tapi belum terkonversi ke revenue proporsional. Kedua, kemungkinan ada inefficiency di pemilihan kanal atau KOL — tidak semua KOL menghasilkan ROAS yang sama. Ketiga, bisa juga pricing strategy yang belum optimal sehingga GR per transaksi rendah. Inilah kenapa saya minta data ROAS historis per kanal — untuk mengisolasi mana yang sebenarnya work dan mana yang drain budget.",
        difficulty: "🔴 Sulit"
      },
      {
        q: "Benchmark 15–35% GR itu kan untuk brand established. Kalau brand baru, wajar kan spending lebih tinggi?",
        a: "Betul, brand di fase growth bisa reach 40–50% dari GR dan itu masih bisa dijustifikasi. Tapi 247%? Itu bukan growth spending — itu dependensi total. Artinya jika marketing dimatikan, revenue practically hilang. Bahkan untuk brand baru yang paling agresif sekalipun, 247% adalah distress signal yang membutuhkan evaluasi model bisnis secara menyeluruh, bukan hanya evaluasi budget.",
        difficulty: "🟡 Sedang"
      },
      {
        q: "Kamu sebut breakeven butuh revenue naik ~100%. Itu realistis nggak?",
        a: "Secara teori bisa — tapi hanya jika ROAS dari tambahan spending ini jauh lebih tinggi dari ROAS rata-rata saat ini. Artinya setiap rupiah tambahan harus menghasilkan revenue 2–3x lebih efisien dari yang existing. Mungkin? Ya. Probable tanpa data pendukung? Tidak. Makanya saya minta bukti ROAS historis per KOL Tier 1 — kalau data menunjukkan historical ROAS mereka 4–5x, maka angka 100% itu bisa dijustifikasi.",
        difficulty: "🔴 Sulit"
      }
    ]
  },
  {
    category: "Situasional & Improvisasi",
    icon: "🎭",
    questions: [
      {
        q: "Bagaimana kalau CEO sudah setuju secara verbal dan kamu diminta 'formalkan saja'?",
        a: "Saya tetap akan menyiapkan memo evaluasi lengkap — karena tugas Finance bukan menghalangi, tapi memastikan semua pihak paham risiko yang diambil. Saya akan sampaikan ke CEO: 'Pak/Bu, saya siapkan analisis risiko dan rekomendasi mitigasi agar keputusan ini tercatat dengan baik. Ini melindungi semua pihak.' Finance yang hanya rubber stamp itu bukan Finance — itu admin.",
        difficulty: "🔴 Sulit"
      },
      {
        q: "Marketing Head marah karena pengajuannya ditangguhkan. Bagaimana kamu handle?",
        a: "Pertama, saya akan ajak bicara one-on-one, bukan di forum. Saya sampaikan bahwa ini bukan penolakan — ini proses. Dokumen sudah comply dan saya apresiasi itu. Yang saya butuhkan adalah empat data tambahan yang justru akan memperkuat posisi mereka di depan Board. Framing-nya: 'Saya bantu kamu menyiapkan case yang lebih kuat agar Board tidak bisa menolak.' Finance dan Marketing harus partner, bukan adversary.",
        difficulty: "🟡 Sedang"
      },
      {
        q: "Di tengah presentasi, interviewer ubah angkanya — misalnya: 'Bagaimana kalau GR naik 3x di Q2?'",
        a: "Kalau GR naik 3x, maka rasio marketing/GR turun drastis — dari 247% menjadi sekitar 82%. Masih tinggi dibanding benchmark, tapi sudah bergerak ke arah yang lebih sehat. Dalam skenario ini, saya akan merekomendasikan approval bertahap: setujui 50% dari permintaan dulu dengan performance gate 2 bulan, sisanya menyusul jika ROAS terbukti. Ini menunjukkan bahwa framework saya adaptif, bukan rigid.",
        difficulty: "🔴 Sulit"
      },
      {
        q: "Kalau kamu diminta bikin keputusan dalam 24 jam, tanpa waktu tunggu syarat keempat, kamu ambil keputusan apa?",
        a: "Saya akan approve skenario 'revisi': KOL Ramadan saja sebesar Rp 175 juta, didanai dari realokasi KOL tier bawah. Alasannya: ini skenario dengan risiko terendah tapi tetap menangkap momentum seasonal. Full Rp 927 juta terlalu berisiko tanpa bukti ROI. Dan saya tetap akan minta performance gate tertulis — itu non-negotiable bahkan dalam 24 jam.",
        difficulty: "🔴 Sulit"
      }
    ]
  },
  {
    category: "Leadership & Soft Skill",
    icon: "👔",
    questions: [
      {
        q: "Apa peran Finance Manager dalam situasi seperti ini? Kamu gatekeeper atau enabler?",
        a: "Keduanya, dan timing-nya yang menentukan. Di awal — gatekeeper: pastikan prosedur diikuti, angka wajar, risiko teridentifikasi. Di akhir — enabler: setelah semua risiko terpetakan, bantu manajemen ambil keputusan yang informed. Finance Manager yang hanya bisa bilang 'tidak' itu gagal. Tapi yang bilang 'ya' tanpa analisis, itu lebih berbahaya.",
        difficulty: "🟡 Sedang"
      },
      {
        q: "Bagaimana kamu memastikan hubungan dengan Marketing tetap baik setelah ini?",
        a: "Dengan transparansi dan konsistensi. Saya tidak pernah memblokir tanpa alasan, dan alasan saya selalu bisa diverifikasi — benchmark publik, angka dari P&L, formula yang bisa dicek. Setelah evaluasi selesai, saya biasanya follow up: 'Ini yang kamu perlu siapkan agar pengajuan berikutnya lebih cepat diproses.' Saya membangun trust lewat predictability — orang bisa setuju atau tidak setuju, tapi mereka tahu stance saya tidak berubah-ubah.",
        difficulty: "🟢 Mudah"
      }
    ]
  }
];

const CHEATSHEET = [
  { label: "Total Tambahan", value: "Rp 927 juta", detail: "Ads +Rp 314M + KOL +Rp 613M" },
  { label: "Plan Awal vs GR", value: "247% dari GR", detail: "Benchmark industri: 15–35%" },
  { label: "Setelah +30% vs GR", value: "321% dari GR", detail: "Semakin jauh dari standar" },
  { label: "ROAS Plan Awal", value: "0,41x", detail: "Benchmark minimum: 3,0x" },
  { label: "ROAS jika Disetujui", value: "0,31x", detail: "Efisiensi makin memburuk" },
  { label: "BEP Revenue Tambahan", value: "Rp 1,25T", detail: "Revenue harus naik ~100%" },
  { label: "Gross Margin FY", value: "74,3%", detail: "Dari P&L Report" },
  { label: "Keputusan", value: "DITANGGUHKAN", detail: "4 syarat harus dipenuhi" },
];

const ANGKA_HAFAL = [
  "Rp 927 juta → total tambahan yang diminta",
  "247% → marketing spend vs GR saat ini (sudah tidak wajar)",
  "321% → jadi berapa kalau +30% disetujui",
  "0,41x → ROAS saat ini (benchmark min 3,0x)",
  "0,31x → ROAS kalau disetujui",
  "Rp 1,25T → revenue tambahan minimum untuk BEP",
  "~100% → % kenaikan revenue yang harus dicapai",
  "74,3% → Gross Margin FY",
  "15–35% → benchmark wajar industri e-commerce",
  "Rp 175 juta → skenario revisi KOL Ramadan saja",
];

export default function InterviewBriefing() {
  const [activeTab, setActiveTab] = useState("flow");
  const [activeSection, setActiveSection] = useState(0);
  const [expandedQ, setExpandedQ] = useState(null);
  const [expandedCat, setExpandedCat] = useState(0);
  const [showCheat, setShowCheat] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const sectionRef = useRef(null);

  const toggleCheck = (key) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const tabs = [
    { id: "flow", label: "Alur Presentasi", icon: "📖" },
    { id: "qna", label: "Prediksi Q&A", icon: "❓" },
    { id: "prep", label: "Persiapan", icon: "✅" },
  ];

  return (
    <div style={{
      fontFamily: "'Newsreader', 'Georgia', serif",
      background: "linear-gradient(135deg, #0a0f1c 0%, #111827 50%, #0d1321 100%)",
      color: "#e2e8f0",
      minHeight: "100vh",
      padding: "0",
      overflow: "hidden"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #0f2744 100%)",
        borderBottom: "1px solid rgba(59,130,246,0.3)",
        padding: "20px 24px 16px",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#60a5fa", textTransform: "uppercase", marginBottom: 4 }}>
              Interview Briefing
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", margin: 0, lineHeight: 1.2 }}>
              Evaluasi Anggaran Marketing
            </h1>
          </div>
          <button
            onClick={() => setShowCheat(!showCheat)}
            style={{
              background: showCheat ? "#f59e0b" : "rgba(245,158,11,0.15)",
              color: showCheat ? "#000" : "#f59e0b",
              border: "1px solid #f59e0b",
              borderRadius: 8,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            {showCheat ? "✕ Tutup" : "🔢 Angka Kunci"}
          </button>
        </div>

        {/* Cheat Sheet Dropdown */}
        {showCheat && (
          <div style={{
            background: "rgba(0,0,0,0.5)",
            borderRadius: 10,
            padding: 14,
            marginBottom: 8,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8
          }}>
            {CHEATSHEET.map((item, i) => (
              <div key={i} style={{
                background: "rgba(30,58,95,0.6)",
                borderRadius: 8,
                padding: "8px 12px",
                borderLeft: "3px solid #f59e0b"
              }}>
                <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#f59e0b" }}>{item.value}</div>
                <div style={{ fontSize: 10, color: "#64748b", fontFamily: "'DM Sans', sans-serif" }}>{item.detail}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Bar */}
        <div style={{ display: "flex", gap: 4, background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: 3 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: "10px 8px",
                borderRadius: 8,
                border: "none",
                background: activeTab === tab.id ? "rgba(59,130,246,0.25)" : "transparent",
                color: activeTab === tab.id ? "#93c5fd" : "#64748b",
                fontSize: 13,
                fontWeight: activeTab === tab.id ? 700 : 500,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'DM Sans', sans-serif",
                borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "2px solid transparent"
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px 16px 100px" }}>

        {/* ============= TAB: ALUR PRESENTASI ============= */}
        {activeTab === "flow" && (
          <div>
            {/* Timeline nav */}
            <div style={{
              display: "flex",
              overflowX: "auto",
              gap: 6,
              paddingBottom: 12,
              marginBottom: 16,
              WebkitOverflowScrolling: "touch"
            }}>
              {SECTIONS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(i)}
                  style={{
                    flexShrink: 0,
                    padding: "8px 14px",
                    borderRadius: 20,
                    border: activeSection === i ? "1px solid #3b82f6" : "1px solid rgba(100,116,139,0.3)",
                    background: activeSection === i ? "rgba(59,130,246,0.2)" : "rgba(15,23,42,0.6)",
                    color: activeSection === i ? "#93c5fd" : "#94a3b8",
                    fontSize: 12,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: activeSection === i ? 700 : 400,
                    transition: "all 0.2s"
                  }}
                >
                  {s.icon} {s.title}
                </button>
              ))}
            </div>

            {/* Active section content */}
            {(() => {
              const sec = SECTIONS[activeSection];
              return (
                <div ref={sectionRef} style={{ animation: "fadeIn 0.3s ease" }}>
                  {/* Section header */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 16,
                    paddingBottom: 12,
                    borderBottom: "1px solid rgba(59,130,246,0.2)"
                  }}>
                    <div style={{
                      fontSize: 32,
                      width: 52,
                      height: 52,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(59,130,246,0.15)",
                      borderRadius: 12
                    }}>
                      {sec.icon}
                    </div>
                    <div>
                      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", margin: 0 }}>{sec.title}</h2>
                      <div style={{ fontSize: 12, color: "#60a5fa", fontFamily: "'DM Sans', sans-serif" }}>
                        ⏱ Estimasi: {sec.duration}
                      </div>
                    </div>
                  </div>

                  {/* Script */}
                  <div style={{
                    background: "rgba(30,58,95,0.3)",
                    borderRadius: 12,
                    padding: 18,
                    marginBottom: 16,
                    borderLeft: "4px solid #3b82f6",
                    lineHeight: 1.7
                  }}>
                    <div style={{ fontSize: 11, color: "#60a5fa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
                      💬 Skrip Bicara
                    </div>
                    {sec.script.split("\n\n").map((para, i) => (
                      <p key={i} style={{ fontSize: 14, color: "#cbd5e1", margin: "0 0 12px", fontStyle: "italic" }}>
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Tone guide */}
                  <div style={{
                    background: "rgba(245,158,11,0.1)",
                    border: "1px solid rgba(245,158,11,0.3)",
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 16
                  }}>
                    <div style={{ fontSize: 11, color: "#f59e0b", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                      🎙️ Nada & Gaya Bicara
                    </div>
                    <p style={{ fontSize: 13, color: "#fbbf24", margin: 0, lineHeight: 1.6 }}>{sec.tone}</p>
                  </div>

                  {/* Key points */}
                  <div style={{
                    background: "rgba(16,185,129,0.08)",
                    border: "1px solid rgba(16,185,129,0.25)",
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 20
                  }}>
                    <div style={{ fontSize: 11, color: "#34d399", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>
                      🎯 Hal yang Harus Tercapai
                    </div>
                    {sec.keyPoints.map((pt, i) => (
                      <div key={i} style={{
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                        marginBottom: 8
                      }}>
                        <span style={{ color: "#34d399", fontSize: 14, flexShrink: 0 }}>✦</span>
                        <span style={{ fontSize: 13, color: "#a7f3d0", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Nav buttons */}
                  <div style={{ display: "flex", gap: 10 }}>
                    {activeSection > 0 && (
                      <button
                        onClick={() => setActiveSection(activeSection - 1)}
                        style={{
                          flex: 1, padding: "12px", borderRadius: 10, border: "1px solid rgba(100,116,139,0.3)",
                          background: "rgba(15,23,42,0.6)", color: "#94a3b8", fontSize: 13, cursor: "pointer",
                          fontFamily: "'DM Sans', sans-serif"
                        }}
                      >
                        ← Sebelumnya
                      </button>
                    )}
                    {activeSection < SECTIONS.length - 1 && (
                      <button
                        onClick={() => setActiveSection(activeSection + 1)}
                        style={{
                          flex: 1, padding: "12px", borderRadius: 10, border: "none",
                          background: "linear-gradient(135deg, #1d4ed8, #2563eb)", color: "#fff",
                          fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
                        }}
                      >
                        Selanjutnya →
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ============= TAB: Q&A ============= */}
        {activeTab === "qna" && (
          <div>
            <div style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 10,
              padding: 14,
              marginBottom: 16
            }}>
              <p style={{ fontSize: 13, color: "#fca5a5", margin: 0, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
                ⚡ <strong>Tips:</strong> Jawab dengan tenang. Jika butuh waktu berpikir, bilang: <em>"Pertanyaan bagus — izin saya strukturkan jawabannya dulu."</em> Ini menunjukkan kedewasaan, bukan ketidaktahuan.
              </p>
            </div>

            {QNA.map((cat, ci) => (
              <div key={ci} style={{ marginBottom: 12 }}>
                <button
                  onClick={() => setExpandedCat(expandedCat === ci ? null : ci)}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: expandedCat === ci ? "10px 10px 0 0" : 10,
                    border: "1px solid rgba(59,130,246,0.2)",
                    background: expandedCat === ci ? "rgba(59,130,246,0.15)" : "rgba(15,23,42,0.6)",
                    color: "#93c5fd",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    textAlign: "left",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: "'Newsreader', serif"
                  }}
                >
                  <span>{cat.icon} {cat.category} ({cat.questions.length})</span>
                  <span style={{ fontSize: 12 }}>{expandedCat === ci ? "▲" : "▼"}</span>
                </button>

                {expandedCat === ci && (
                  <div style={{
                    border: "1px solid rgba(59,130,246,0.2)",
                    borderTop: "none",
                    borderRadius: "0 0 10px 10px",
                    overflow: "hidden"
                  }}>
                    {cat.questions.map((item, qi) => {
                      const qKey = `${ci}-${qi}`;
                      const isOpen = expandedQ === qKey;
                      return (
                        <div key={qi} style={{
                          borderBottom: qi < cat.questions.length - 1 ? "1px solid rgba(59,130,246,0.1)" : "none"
                        }}>
                          <button
                            onClick={() => setExpandedQ(isOpen ? null : qKey)}
                            style={{
                              width: "100%",
                              padding: "14px 16px",
                              border: "none",
                              background: isOpen ? "rgba(30,58,95,0.4)" : "rgba(15,23,42,0.4)",
                              color: "#e2e8f0",
                              fontSize: 13,
                              cursor: "pointer",
                              textAlign: "left",
                              lineHeight: 1.5,
                              fontFamily: "'DM Sans', sans-serif",
                              display: "flex",
                              gap: 10,
                              alignItems: "flex-start"
                            }}
                          >
                            <span style={{ flexShrink: 0, fontSize: 11, marginTop: 2 }}>{item.difficulty}</span>
                            <span style={{ fontWeight: 600 }}>"{item.q}"</span>
                          </button>

                          {isOpen && (
                            <div style={{
                              padding: "0 16px 16px 46px",
                              background: "rgba(30,58,95,0.4)"
                            }}>
                              <div style={{
                                background: "rgba(16,185,129,0.08)",
                                border: "1px solid rgba(16,185,129,0.2)",
                                borderRadius: 8,
                                padding: 14
                              }}>
                                <div style={{ fontSize: 10, color: "#34d399", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
                                  Jawaban yang Direkomendasikan
                                </div>
                                <p style={{
                                  fontSize: 13, color: "#a7f3d0", margin: 0, lineHeight: 1.7,
                                  fontStyle: "italic"
                                }}>
                                  {item.a}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ============= TAB: PERSIAPAN ============= */}
        {activeTab === "prep" && (
          <div>
            {/* Angka yang harus dihafal */}
            <div style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
              borderRadius: 12,
              padding: 16,
              marginBottom: 20
            }}>
              <div style={{ fontSize: 11, color: "#f59e0b", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
                🧠 10 Angka yang Wajib Dihafal
              </div>
              {ANGKA_HAFAL.map((item, i) => (
                <div
                  key={i}
                  onClick={() => toggleCheck(`hafal-${i}`)}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom: i < ANGKA_HAFAL.length - 1 ? "1px solid rgba(245,158,11,0.1)" : "none",
                    cursor: "pointer"
                  }}
                >
                  <span style={{
                    width: 22, height: 22, borderRadius: 6,
                    border: checkedItems[`hafal-${i}`] ? "2px solid #34d399" : "2px solid rgba(245,158,11,0.4)",
                    background: checkedItems[`hafal-${i}`] ? "rgba(16,185,129,0.2)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, flexShrink: 0, transition: "all 0.2s"
                  }}>
                    {checkedItems[`hafal-${i}`] ? "✓" : ""}
                  </span>
                  <span style={{
                    fontSize: 13,
                    color: checkedItems[`hafal-${i}`] ? "#34d399" : "#fbbf24",
                    textDecoration: checkedItems[`hafal-${i}`] ? "line-through" : "none",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s"
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Pre-interview checklist */}
            <div style={{
              background: "rgba(59,130,246,0.08)",
              border: "1px solid rgba(59,130,246,0.25)",
              borderRadius: 12,
              padding: 16,
              marginBottom: 20
            }}>
              <div style={{ fontSize: 11, color: "#60a5fa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
                📋 Checklist Sebelum Masuk Ruangan
              </div>
              {[
                "Buka dokumen Word di laptop — siap scroll ke tabel manapun",
                "Pastikan bisa jelaskan framework 5 langkah tanpa lihat catatan",
                "Hafal 4 syarat untuk persetujuan (proyeksi revenue, ROAS historis, performance gate, approval CFO)",
                "Siapkan kalimat: 'Finance menyiapkan analisis — authority ada di atas'",
                "Latih menjawab: 'Kenapa tidak langsung tolak?' (2 kali latihan minimal)",
                "Latih menjawab: 'Kalau kamu jadi CFO?' (ini pasti ditanya)",
                "Siapkan contoh realokasi internal sebagai solusi alternatif",
                "Tenang — kamu sudah menguasai datanya"
              ].map((item, i) => (
                <div
                  key={i}
                  onClick={() => toggleCheck(`check-${i}`)}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    padding: "10px 0",
                    borderBottom: i < 7 ? "1px solid rgba(59,130,246,0.1)" : "none",
                    cursor: "pointer"
                  }}
                >
                  <span style={{
                    width: 22, height: 22, borderRadius: 6,
                    border: checkedItems[`check-${i}`] ? "2px solid #34d399" : "2px solid rgba(59,130,246,0.4)",
                    background: checkedItems[`check-${i}`] ? "rgba(16,185,129,0.2)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, flexShrink: 0, transition: "all 0.2s", marginTop: 1
                  }}>
                    {checkedItems[`check-${i}`] ? "✓" : ""}
                  </span>
                  <span style={{
                    fontSize: 13,
                    color: checkedItems[`check-${i}`] ? "#34d399" : "#93c5fd",
                    textDecoration: checkedItems[`check-${i}`] ? "line-through" : "none",
                    fontFamily: "'DM Sans', sans-serif",
                    lineHeight: 1.5,
                    transition: "all 0.2s"
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Power phrases */}
            <div style={{
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: 12,
              padding: 16
            }}>
              <div style={{ fontSize: 11, color: "#a78bfa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
                💎 Power Phrases — Kalimat yang Membekas
              </div>
              {[
                { phrase: "Ketersediaan dana bukan berarti penggunaan dana dibenarkan.", context: "Saat bicara Langkah 5 — menunjukkan financial prudence" },
                { phrase: "Finance yang hanya bisa bilang 'tidak' itu gagal. Tapi yang bilang 'ya' tanpa analisis, itu lebih berbahaya.", context: "Jika ditanya soal peran Finance Manager" },
                { phrase: "Saya tidak menolak — saya memastikan semua pihak paham risiko yang diambil.", context: "Jika Marketing atau interviewer push back" },
                { phrase: "Ini bukan keputusan Finance. Ini keputusan CFO/Board. Finance menyiapkan analisis.", context: "Closing statement — menunjukkan awareness of authority" },
                { phrase: "Saya bantu kamu menyiapkan case yang lebih kuat agar Board tidak bisa menolak.", context: "Jika ditanya cara handle Marketing yang kecewa" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "rgba(139,92,246,0.1)",
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 8,
                  borderLeft: "3px solid #8b5cf6"
                }}>
                  <p style={{ fontSize: 14, color: "#c4b5fd", margin: "0 0 6px", fontWeight: 600, fontStyle: "italic" }}>
                    "{item.phrase}"
                  </p>
                  <p style={{ fontSize: 11, color: "#7c3aed", margin: 0, fontFamily: "'DM Sans', sans-serif" }}>
                    📌 {item.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { height: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.3); border-radius: 4px; }
      `}</style>
    </div>
  );
}
