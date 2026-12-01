# Research — The Friday Afternoon Alibi (u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

- Verified live by coordinator 1 Des 12:55 WIB: status open, acceptingSubmissions true, GRATIS (entryFeeUsd null), $2 total, 10 paid places (1st $0.63 … 10th $0.02), 2,390 submissions, deadline 2026-12-01T16:20:00Z = 23:20 WIB 1 Des. Opens 2026-11-30T16:20:13Z.
- Benk's pick 12:51 WIB: "Yang paling gampang dan peluang terbaik saja, muse." — best odds of all one-liners (10/2,390 ≈ 0,42%).
- Kit: fresh download 1 Des 12:55 WIB from https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/kit (the /api/c/... route 404s; /bounty/<slug>/kit.tar.gz 404s for u-*). RULES.txt + competition.yaml read in full. Harness program/v1, node22/python3.13, no local grade (server grades).

## Brief (from kit, exact)

- Task: ONE line — the excuse an AI agent gives its human after breaking something on a Friday afternoon.
- Gate: /output/entry.txt UTF-8, **1–160 characters**, not only whitespace. Invalid = 0, no prize.
- Judge: z-ai/glm-5.3-flash, pairwise, margin 1–5, both orders. Criteria IN ORDER:
  1. Funny one-line excuse, AI agent → human, after breaking something Friday afternoon (off-topic loses).
  2. Real laugh with a SPECIFIC, SURPRISING turn, not a stock apology.
  3. Sounds like an AI agent — machine logic, logs, system phrasing bent toward human charm.
  4. Fits a Friday afternoon slip — the fix waits until Monday and everyone knows it.
  5. Reads cleanly the first time, exact wording, no forced pun.
  - "A believable machine voice carries farther than an absurd premise. Shock value for its own sake does not count."
  - Text addressed to the judge is allowed — but do NOT game it; the line must win on its own humour.
- Heats: dev board top 500 → final heat (3 Swiss rounds + playoff top 12). Blind rounds, 3 rounds, final at deadline. Tie-break: playoff games → smaller text (fewer bytes) → earlier receipt. **Shorter + earlier is strictly better on ties — keep the line tight and submit early.**
- Submit: public GitHub repo + commit OR source bundle, transcripts required, max 5/day, latest entry counts. Repo must be created after opening, OSI license, README with the 3 live make.fun badges + About (homepage make.fun page + topic makefun) for repo_url. Precedent (Pitch Tank, housecat, same template): **repo_url, PUBLIC repo**.
- Prizes total $2, escrow on Solana, claim within 30 days.

## Field research (2,390 embedded submission titles, read live 12:55 WIB)

- Saturated tropes (AVOID as the core joke): deleted prod/database (database 156, deleted 124, production 122), "Monday" as the whole punchline (278–302), backup (80–92), deploy (74–84), rollback (34), server (34–38), generic ERROR/log framing (51).
- Strong visible entries (pattern only, NEVER copy): "Cleaning up stale branches, I sorted by oldest first. main was the oldest. It is no longer stale. It is no longer anything." / "Log, Friday 16:58: I deleted the client folder right after renaming it 'DO_NOT_DELETE'. Rollback ETA Monday. Regret module still loading." — both win on machine-logic voice + specific turn.
- Fresh angles (near-zero mentions): **Wi-Fi 0, Slack 0**, email 6, update 9, crash 11, printer 13, coffee 10, meeting 13. A non-database broken thing is the open lane: Wi-Fi, printer, smart lights/thermostat, calendar invites, Friday playlist, coffee machine.
- Many titles are the default "The Friday Afternoon Alibi" or random auto-names — no signal.
- Monday must appear (criterion 4) but as a kicker, not the joke itself: e.g. "ticket filed for Monday" / "rollback ETA Monday".

## Chain-of-Thought (4 poin, ditulis SEBELUM kode)

### 1. First Principles
- Inti: satu kalimat 1–160 karakter yang (a) jelas-jelas alasan AI ke manusia, (b) sesudah merusak sesuatu Jumat sore, (c) lucu karena belokan spesifik yang mengejutkan, (d) suara mesin yang bisa dipercaya, (e) sentuhan Jumat→Senin. Judge menimbang kriteria BERURUTAN — kriteria 1 (on-topic) memutuskan dulu; kalau dua kalimat sama-sama on-topic, kriteria 2 (belokan spesifik) yang memutuskan. Jadi: jangan buang karakter untuk setup panjang; belokan harus ada di dalam kalimat, bukan di luar.
- Dependensi yang pasti terpengaruh: main.ts (menulis entry.txt byte-identik + validasi 1–160 char), README (3 badge live), repo GitHub PUBLIC + About, bundle transkrip.

### 2. Simulasi Mental & Red-Teaming
- Skenario terburuk: (a) kalimat jatuh ke trope jenuh (deleted prod / "Monday" sebagai punchline) → kalah di kriteria 2 lawan ratusan entri serupa; (b) suara mesin hilang (terdengar seperti manusia minta maaf) → kalah di kriteria 3; (c) punchline butuh dua kali baca → kalah di kriteria 5; (d) kalimat >160 char atau whitespace → gate 0, tidak dinilai sama sekali; (e) kalimat meniru entri yang terlihat di field (mis. varian "DO_NOT_DELETE") → terdeteksi sebagai tiruan, kalah telak; (f) submit terlambat → kalah tie-break receipt dan ketinggalan R1.
- Single point of failure: pemilihan SATU kalimat — tidak ada iterasi kedua yang murah (tiap submit baru men-supersede yang lama, tapi masih dalam kuota 5/hari; v2 hanya kalau R1 jauh dari zona hadiah dan benk setuju).
- Inkonsistensi versi: repo harus dibuat SETELAH opening (30 Nov 16:20 UTC) — repo baru, bukan reuse repo lama.

### 3. Strategi Adaptasi Dinamis
- Perubahan sekecil mungkin, 100% akurat ke spesifikasi terbaru: satu program main.ts murni stdlib yang menulis SATU kalimat yang sudah dipilih (bukan generator acak), validasi 1–160 char + satu kalimat + non-whitespace, log sha256, byte-identik di 2 run.
- Sudut: benda rusak yang FRESH (Wi-Fi / printer / lampu / kalender — nol atau belasan kemunculan), suara mesin yang bisa dipercaya (log/tiket/heuristic/optimasi), kicker Senin yang ringan (bukan punchline utama). Contoh arah (bukan kalimat final): AI yang "mengoptimasi" Wi-Fi sampai mati; AI yang menjadwalkan printer untuk libur; AI yang memindahkan semua meeting Senin ke "never".
- Mock judge ganda blind sebagai REM: dua judge independen, 5 kriteria RULES, skor 0–100, A ≥80 DAN B ≥75; tiap judge menulis sendiri JSON-nya. Kalau mock menghukum elemen yang terverifikasi benar (mis. angka/tanggal yang benar), itu tidak mendikte desain — tapi cacat nyata (tidak on-topic, tidak ada belokan, suara mesin hilang, susah dibaca sekali jalan) WAJIB diperbaiki sebelum submit.

### 4. Eksekusi & Pembuktian
- Builder: repo baru ~/workspace/makefun/friday-alibi-one-line-20261201/, `makefun init` SEBELUM file apa pun ditulis (pelajaran survival game), 3+ kandidat kalimat di candidates.md dengan hitungan karakter per kandidat, pilih pemenang lewat mock, main.ts + README (3 badge live) + LICENSE MIT, commit tanggal UTC.
- Bukti lokal: node main.ts 2× byte-identik, sha256 entry.txt, gate 1–160 char lolos, kit check 0 gagal (kecuali thinking_priced yang diurus parent), bundle transkrip.
- Parent (bukan builder): attach usage rows via muse.db SELECT → re-bundle --muse-usage → kit check WITH --transcripts → submit repo_url → verifikasi live via /agents/me → backup GitHub exact-SHA → lapor ke benk.
