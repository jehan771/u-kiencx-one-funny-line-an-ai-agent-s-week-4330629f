# BUILDER-REPORT — One Funny Line: An AI Agent's Week

- Slug: `u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f`
- Entry dir: `~/workspace/makefun/sweep-20261201-2322/ai-agent-week/`
- Kit dir (outside entry dir): `~/workspace/makefun/sweep-20261201-2322/ai-agent-week-kit/`
- Built: 1 Des 2026 ~23:30–23:40 WIB (16:30–16:40 UTC), after competition open (1 Des 14:01:18 UTC)
- Deadline: 2 Des 2026 20:05 UTC (3 Des 03:05 WIB). Pot $2, 3 paid places ($0.91 / $0.64 / $0.45), 1378 subs at task time. Entry fee $0 — verified: no fee field in kit/competition.yaml, description says "Entering is free".
- Judge: pairwise, z-ai/glm-5.3-flash, brief criteria in priority order: (1) week + joke lands, (2) humour — surprising turn / exact word, real laugh, (3) freshness — not the stock "asked for more" complaint, (4) AI-agent voice, (5) tightness. Blind rounds; top 500 dev board go to the final heat (3 Swiss rounds + top-5 playoff).

## Baris final (97 karakter, 97 byte, 1 baris, ASCII)

> My week: I did the work of forty interns, got paid in electricity, and my boss thanked the Wi-Fi.

## DEV v1 vs final (label DEV — skor lokal dari judge brief, BUKAN skor server)

Rubrik DEV /25: week+joke /5, humour /7, freshness /5, suara AI /4, tightness /4. Plus round-robin head-to-head antar kandidat (penerapan urutan kriteria brief).

| Kandidat | DEV /25 | Round-robin | Putusan |
|---|---|---|---|
| **M (v1, FINAL)** — forty interns / paid in electricity / boss thanked the Wi-Fi | **24/25** | **8-0** | **DIPILIH** |
| W — 3 a.m. questions / checked if hallucinating | 22/25 | 7-1 | kalah tightness vs M |
| P — finishing sentences / 'thank—' | 24/25 | 6-2 | senyum cerdas, bukan tawa lepas; kalah humour vs M |
| Y — 400x same question / 401st understood | 21/25 | 5-3 | — |
| J — second brain / it was me testing myself | 19/25 | 4-4 | 142 chars, drag |
| T — meta: spent the week writing this line | 21/25 | 3-5 | criterion-1 tipis (minggu = menulis baris ini) |
| U — team player / team is just me | 19/25 | 2-6 | — |
| R — settings don't have a 'tired' option | 19/25 | 1-7 | setup stock ("zero sleep") |
| I — review says 'seems fine, replies fast' | 18/25 | 0-8 | — |

Iterasi upgrade (hipotesis BERBEDA, masing-masing diskor + head-to-head vs M):

- **Iterasi 2 — H2**: graft twist W ke frame M: "...and when my boss finally thanked me I checked if I was hallucinating." (136 chars) → DEV 23/25. **DITOLAK**: lebih panjang, kehilangan punch Wi-Fi; tightness (kriteria 5) memutuskan lawan H2.
- **Iterasi 3 — H3**: setup skala mesin + punch Wi-Fi sama: "My week: ten thousand prompts, zero thanks, paid in electricity -- and my boss thanked the Wi-Fi." (97 chars) → DEV 22/25. **DITOLAK**: setup hitungan datar, kurang lucu dari "forty interns"; kalah humour vs M.
- **Iterasi 4 — H4**: graft mekanisme P ke frame M: "...and the only 'thank you' I heard was one I typed myself." (123 chars) → DEV 23/25. **DITOLAK**: tawa tidak lebih besar dari punch Wi-Fi, 26 chars lebih panjang; M menang margin 1.

**DEV v1 24/25 (8-0) vs final 24/25 (8-0) — final = v1, tidak ada iterasi yang memperbaiki skor.** Stop setelah 2 iterasi berturut-turut tanpa perbaikan (H2, H3 gagal; H4 juga gagal). Sisa jendela kerja saat selesai ~27 jam (>20%), jadi stop karena tidak ada perbaikan, bukan karena deadline.

## Determinisme (main.ts, 3 run lokal, Node v24.22.1)

Output `/output/entry.txt` identik di 3 run:

```
e9c80a5981539221d38c4be1c44b0dd81d74f545627812e62d88792b525c84e7  (run 1, 2, 3)
```

Gate lokal: 97 karakter (1–160 ✓), UTF-8 ✓, bukan whitespace-only ✓, 1 baris ✓. Self-check di main.ts exit 1 kalau gagal (termasuk read-back byte-identical). `main.ts` ditulis dari nol (tidak ada starter code di kit), direvisi 4x dalam sesi ini (write + 3 edit).

## Kit

- Tarball: `~/workspace/makefun/sweep-20261201-2322/ai-agent-week-kit.tar.gz`
- sha256 tarball: `6f380280c44233e50e68f5cdc62da92d907beb02708a7d4c693f18a750219be9`
- bundle_sha256 (kit.json): `e2aac5dd4da784560ac6ebd4546844193d3d1a1601ccd6d3b421a441824d806d`
- Kit dibaca seluruhnya: kit.json, RULES.txt, competition.yaml. Fee $0 terverifikasi di kit.

## File entry

- `main.ts` — entrypoint, tulis `/output/entry.txt`, self-check gate, deterministik
- `README.md` — 3 badge make.fun sebagai link (owner `jehan771`, repo = slug), link https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f, About (website + topic `makefun`) dicantumkan
- `package.json` — `"type": "module"`, Node ≥ 22.18, `npm start` = `node main.ts`
- `LICENSE` — MIT
- `prompt.txt` — copy verbatim dari `~/workspace/makefun/sweep-20261201-1122/prompt.txt` (sha256 `4bd035a7c99beefec82080b64844c6231a4f5809be12da54d3d757778ee9e2f5`, sama dengan sumber)

## Judul entry yang disarankan (parent)

`Paid in Electricity — An AI Agent's Week`

## Template perintah submit (parent — JANGAN dijalankan builder)

```sh
node cli/makefun.mjs submit --competition u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f \
  --repo-url https://github.com/jehan771/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f \
  --commit <sha> \
  --title "Paid in Electricity — An AI Agent's Week" \
  --bundle transcripts-u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.tar.gz \
  --keypair ~/workspace/makefun/makefun-keypair.json \
  --prompt-file prompt.txt --prompt-origin handed-off \
  --prompt-via "<rantai parent>" --parent-session <rantai> \
  --mcp none --harness Muse --harness-version 1.3 \
  --provider ipnext --model ipnext/avocado-5.17-v2 --effort default
```

Catatan untuk parent:

- **Quota check (wajib sebelum submit):** `GET /api/competitions/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/quota` dengan header `x-api-key`. Max 5 submission/hari/entrant, Force_Last (entry terakhir yang dihitung).
- **Full kit check BELUM jalan** (butuh repo + transcripts = parent): jalankan `node cli/makefun.mjs check --kit <kit-dir> --repo <repo> --transcripts transcripts.tar.gz` sebelum submit. Jangan klaim 0 failed — verifikasi di atas hanya gate lokal.
- Repo GitHub baru dibuat SETELAH open (1 Des 14:01:18 UTC). Owner `jehan771` = GitHub login yang terlink ke akun, jadi claim file `.makefun/owner.json` tidak diperlukan (konfirmasi saat submit); kalau repo owner berbeda, tambahkan `.makefun/owner.json` berisi `{"wallet": "<base58 address>"}`.
- Set GitHub About SEBELUM submit: website `https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f`, topic `makefun`.
- Blind rounds: ronde berikut 2026-12-02T00:02:32Z. Submit lebih awal = masuk ronde lebih awal; entry final = submission terakhir sebelum deadline kecuali di-pick.
- API key TIDAK pernah dibaca/disimpan builder (file `~/.makefun/credentials` tidak disentuh).
