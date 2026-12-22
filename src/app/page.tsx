"use client";

import React, { useState } from "react";

interface NavItem {
  id: string;
  label: string;
  badge?: string;
  focus: string;
  sampleNote: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard Meta",
    badge: "DEMO",
    focus: "Ringkasan Win Rate, Pick Rate, dan Ban Rate semasa.",
    sampleNote:
      "Paparan utama untuk memantau arah aliran meta sebelum masuk Ranked atau scrim.",
  },
  {
    id: "heroes",
    label: "Hero Database",
    focus: "Statistik hero mengikut lane, role, dan tahap rank.",
    sampleNote:
      "Sesuai untuk semak prestasi hero EXP, Gold, Mid, Roam, dan Jungler.",
  },
  {
    id: "regions",
    label: "MY vs PH vs ID",
    focus:
      "Perbandingan gaya permainan dan prioriti hero antara Malaysia, Filipina, dan Indonesia.",
    sampleNote:
      "Lihat perbezaan tempo draft dan pemilihan hero mengikut region.",
  },
  {
    id: "draft",
    label: "Draft Assistant",
    focus: "Idea Ban, Pick prioriti, dan Counter pick dalam fasa Draft.",
    sampleNote:
      "Membantu merancang komposisi pasukan mengikut situasi musuh.",
  },
  {
    id: "synergy",
    label: "Team Combination",
    focus:
      "Gabungan hero untuk initiator, pick-off, poke, dan teamfight lewat permainan.",
    sampleNote:
      "Menilai keserasian skill set dan peranan setiap lane dalam satu pasukan.",
  },
  {
    id: "builds",
    label: "Build & Equipment",
    focus:
      "Cadangan item teras, sepatu, dan emblem mengikut situasi match.",
    sampleNote:
      "Laraskan item mengikut damage musuh sama ada physical atau magic.",
  },
  {
    id: "patches",
    label: "Patch Notes",
    focus: "Kesan Buff, Nerf, dan adjust sistem terkini terhadap meta.",
    sampleNote:
      "Fahami perubahan patch supaya tidak tertinggal hero yang naik atau turun kuasa.",
  },
  {
    id: "tournaments",
    label: "Tournament Center",
    focus: "Liputan statistik kejohanan tempatan dan antarabangsa.",
    sampleNote:
      "Rujukan corak draft pasukan profesional dalam siri kejohanan utama.",
  },
  {
    id: "m8-wildcard",
    label: "M8 Wild Card",
    focus:
      "Fokus perlawanan, pasukan peserta, dan meta pusingan Wild Card M8.",
    sampleNote:
      "Ruang khusus menjejak prestasi dan persaingan peringkat Wild Card.",
  },
  {
    id: "meta-compare",
    label: "Kejohanan vs Ranked",
    focus:
      "Perbezaan meta antara perlawanan kompetitif dan Ranked biasa.",
    sampleNote:
      "Bandingkan hero yang laku di kejohanan berbanding hero yang mudah menang di Ranked.",
  },
  {
    id: "history",
    label: "Meta History",
    focus: "Arkib perubahan meta mengikut musim dan patch terdahulu.",
    sampleNote:
      "Menelusuri evolusi strategi dan hero dominan dari satu fasa ke fasa lain.",
  },
  {
    id: "community",
    label: "Community",
    focus:
      "Perbincangan strategi, perkongsian line-up, dan komuniti LEPAK MLBB.",
    sampleNote:
      "Ruang santai komuniti untuk bertukar pandangan meta secara berhemah.",
  },
];

const DEMO_HIGHLIGHTS = [
  {
    title: "Top Win Rate (DEMO DATA)",
    value: "58.4%",
    subtitle: "Contoh metrik Ranked • Belum disambungkan ke data sebenar",
  },
  {
    title: "Top Pick Rate (DEMO DATA)",
    value: "41.2%",
    subtitle: "Contoh metrik Ranked • Label DEMO DATA aktif",
  },
  {
    title: "Top Ban Rate (DEMO DATA)",
    value: "76.8%",
    subtitle: "Contoh metrik Draft • Label DEMO DATA aktif",
  },
  {
    title: "Region Aktif (MY / PH / ID)",
    value: "3 Region",
    subtitle: "Perbandingan Malaysia, Philippines, Indonesia",
  },
];

const DRAFT_DEMO_IDEAS = [
  {
    step: "1. Ban Prioriti (DEMO DATA)",
    title: "Kunci Hero Gangguan Awal & Tempo Tinggi",
    detail:
      "Fokus Ban kepada hero yang boleh mengucar-ngacirkan Gold Lane, objektif Turtle, atau tempo rotasi awal musuh.",
  },
  {
    step: "2. First Pick / Core Setup (DEMO DATA)",
    title: "Ambil Role Fleksibel atau Penentu Objektif",
    detail:
      "Utamakan hero yang sukar di-counter terus atau membantu kawalan objektif awal tanpa mendedahkan keseluruhan komposisi pasukan.",
  },
  {
    step: "3. Counter & Teamfight (DEMO DATA)",
    title: "Imbangkan Sustain, Crowd Control & Damage",
    detail:
      "Pastikan ada hero pembuka war (initiator), pertahanan barisan belakang, serta damage yang mencukupi untuk fasa mid hingga late game.",
  },
];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<string>("draft");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeSection) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 border-b border-purple-800/50 bg-black/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka atau tutup menu navigasi"
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-amber-500/40 bg-purple-950/60 px-3 py-2 text-sm font-semibold text-amber-300 hover:bg-purple-900/60 transition"
            >
              {mobileMenuOpen ? "Tutup" : "Menu"}
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-3 w-3 rounded-full bg-amber-400 shrink-0" />
              <span className="font-bold tracking-wider text-base sm:text-lg text-amber-400 truncate">
                LEPAK MLBB
              </span>
              <span className="hidden sm:inline-flex items-center rounded-md border border-purple-500/40 bg-purple-950/80 px-2 py-0.5 text-xs font-medium text-purple-200">
                Esports Analytics
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="rounded-md border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-300">
              DEMO DATA
            </span>
          </div>
        </div>
      </header>

      {/* Menu Navigasi Mudah Alih (Telefon / Tablet Kecil) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi mudah alih"
          className="lg:hidden border-b border-purple-800/50 bg-neutral-950 px-4 py-3"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition border ${
                    isActive
                      ? "bg-purple-900/70 border-amber-400 text-amber-300"
                      : "bg-neutral-900/80 border-purple-900/60 text-neutral-300 hover:border-purple-600"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Badan Utama: Sidebar Desktop + Kandungan */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 rounded-2xl border border-purple-800/50 bg-neutral-900/70 p-3 space-y-1">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-amber-400/90">
              Modul LEPAK MLBB
            </p>
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition border ${
                    isActive
                      ? "bg-purple-900/70 border-amber-400/80 text-amber-300"
                      : "border-transparent text-neutral-300 hover:bg-purple-950/60 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Ruang Kandungan Utama */}
        <main className="flex-1 min-w-0 space-y-6">
          {/* Hero Banner */}
          <section className="rounded-2xl border border-purple-700/50 bg-gradient-to-br from-purple-950/90 via-neutral-950 to-black p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 mb-4">
              <span>Fasa 3 • Reka Bentuk & Homepage</span>
              <span>•</span>
              <span>DEMO DATA</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              LEPAK MLBB —{" "}
              <span className="text-amber-400">Analisis Meta & Kejohanan</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-3xl leading-relaxed">
              Platform analisis Mobile Legends: Bang Bang dalam Bahasa Melayu
              untuk pemain Ranked, Mythical Glory/Immortal, serta peminat
              kejohanan MY, PH, ID, MPL, dan pentas antarabangsa. Semua angka
              awal di halaman ini adalah{" "}
              <strong className="text-amber-300">DEMO DATA</strong> sementara
              sambungan data sebenar dibina pada fasa seterusnya.
            </p>
          </section>

          {/* Kad Ringkasan DEMO DATA */}
          <section
            aria-label="Ringkasan statistik demo"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
          >
            {DEMO_HIGHLIGHTS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-purple-800/50 bg-neutral-900/75 p-5 flex flex-col justify-between gap-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-purple-300">
                  {card.title}
                </span>
                <p className="text-2xl sm:text-3xl font-bold text-amber-400">
                  {card.value}
                </p>
                <p className="text-xs text-neutral-400">{card.subtitle}</p>
              </div>
            ))}
          </section>

          {/* Kotak Modul Aktif */}
          <section className="rounded-2xl border border-amber-500/30 bg-neutral-900/60 p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-amber-300">
                Modul Dipilih: {currentNav.label}
              </h2>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-900/60 text-purple-200 border border-purple-600/40">
                DEMO DATA — Dalam Pembangunan Berfasa
              </span>
            </div>
            <p className="text-sm font-medium text-white">{currentNav.focus}</p>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {currentNav.sampleNote} Struktur navigasi untuk{" "}
              <strong className="text-white">{currentNav.label}</strong> sudah
              sedia diuji pada paparan telefon, tablet, dan skrin lebar.
            </p>
          </section>

          {/* Kerangka Awal Khusus Apabila Draft Assistant Dipilih */}
          {activeSection === "draft" && (
            <section
              aria-label="Kerangka Draft Assistant"
              className="rounded-2xl border border-purple-700/50 bg-neutral-900/75 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-amber-400">
                    Kerangka Draft Assistant (DEMO DATA)
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                    Rangka awal susunan fasa *Draft* sebelum senarai hero,
                    *counter*, dan *synergy* sebenar dimasukkan.
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/40">
                  DEMO DATA
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DRAFT_DEMO_IDEAS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-purple-800/60 bg-black/50 p-4 space-y-2"
                  >
                    <p className="text-xs font-semibold text-amber-300">
                      {item.step}
                    </p>
                    <h4 className="text-sm font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}