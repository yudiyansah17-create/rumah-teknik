(() => {
  const P = window.PENGATURAN || {}, nomor = P.whatsapp || "6285288728245";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Asal pengunjung ikut tertulis di pesan, supaya hasil tiap iklan bisa dicatat */
  const q = new URLSearchParams(location.search);
  let asal = q.get("utm_source") || (q.has("ttclid") ? "tiktok" : q.has("fbclid") ? "meta" : "");
  asal = asal.replace(/[^\w -]/g, "").slice(0, 30);
  try { asal ? sessionStorage.setItem("asal", asal) : (asal = sessionStorage.getItem("asal") || ""); } catch {}
  const tautan = t => `https://wa.me/${nomor}?text=${encodeURIComponent(t + (asal ? `\n\n(Sumber: ${asal})` : ""))}`;
  const pasang = r => $$("[data-wa]", r).forEach(a => { a.href = tautan(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
  pasang(document);

  /* Meta Pixel, hanya bila ID diisi */
  if (/^\d+$/.test(P.metaPixel || "")) {
    const f = window.fbq = window._fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.append(s);
    fbq("init", P.metaPixel); fbq("track", "PageView");
  }
  const catat = () => window.fbq && fbq("track", "Contact");
  document.addEventListener("click", e => e.target.closest("[data-wa]") && catat());

  /* Harga dan foto */
  $$("[data-harga]").forEach(e => { const h = (P.harga || {})[e.dataset.harga]; if (h) e.textContent = "Mulai " + h; });
  if ((P.hasil || []).length) {
    $("#hasil").hidden = false;
    P.hasil.forEach(h => {
      const f = document.createElement("figure"), d = document.createElement("div"), c = document.createElement("figcaption");
      ["sebelum", "sesudah"].forEach(k => { const i = new Image(); i.src = h[k]; i.loading = "lazy"; i.alt = `${h.keterangan}, ${k}`; d.append(i); });
      c.textContent = h.keterangan + " (kiri sebelum, kanan sesudah)"; f.append(d, c); $(".foto").append(f);
    });
  }

  /* Cek keluhan */
  const K = [
    ["Keran kecil", "Buka saringan kecil di ujung keran dan bersihkan. Kalau hanya satu keran yang kecil, masalahnya sering ada di sana.", "Detox pipa air", "Bila beberapa keran mengecil bersamaan, kemungkinan ada endapan di jalur pipanya."],
    ["Keruh atau kuning", "Tampung air langsung dari sumber sebelum masuk toren. Diamkan sebentar, lalu lihat apakah ada endapan.", "Filter air", "Bila dari sumbernya sudah keruh, air perlu disaring sebelum masuk ke pipa."],
    ["Berbau", "Buka tutup toren dan lihat dasar serta dindingnya. Lumut dan lumpur mudah terlihat dengan senter.", "Cuci toren", "Bila toren bersih tetapi air tetap bau, sumber air dan pipanya perlu dicek juga."],
    ["Berpasir", "Cek pasir di dasar toren dan di saringan mesin cuci.", "Filter air", "Pasir biasanya terbawa dari sumur. Penyaring di awal jalur mencegahnya menumpuk lagi."],
    ["Filter tidak mempan", "Ingat kapan media filter terakhir diganti dan apakah filter rutin dicuci balik.", "Ganti media filter", "Media yang jenuh tidak lagi menyaring dengan baik, walau tabungnya masih bagus."],
    ["Ingin air minum sendiri", "Catat sumber air dan ruang kosong di bawah wastafel. Keduanya menentukan jenis alat.", "Filter RO", "Uji air sebelum dan sesudah pemasangan supaya hasilnya jelas."]
  ];
  const kotak = $("#jawab");
  K.forEach((k, i) => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = k[0]; b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      $$(".pilih button").forEach(x => x.setAttribute("aria-pressed", x === b));
      kotak.innerHTML = `<div><h3>Cek sendiri dulu</h3><p>${k[1]}</p></div><div><h3>Arah penanganan: ${k[2].toLowerCase().replace(/\bro\b/, "RO")}</h3><p>${k[3]}</p></div><a class="tombol" data-wa="Halo Rumah Teknik, keluhan air saya: ${k[0].toLowerCase()}. Bisa dibantu?">Tanyakan keluhan ini</a>`;
      pasang(kotak);
    };
    $(".pilih").append(b); if (!i) b.click();
  });

  /* Formulir menjadi pesan WhatsApp */
  $("#formulir").onsubmit = e => {
    e.preventDefault(); const d = new FormData(e.target), b = ["Halo Rumah Teknik, saya ingin minta perkiraan harga.", "", "Kebutuhan: " + d.get("butuh"), "Area: " + d.get("area")];
    if (d.get("keran")) b.push("Jumlah keran: " + d.get("keran"));
    b.push("Sumber air: " + d.get("sumber")); if (d.get("catatan").trim()) b.push("Keluhan: " + d.get("catatan").trim());
    catat(); const u = tautan(b.join("\n")); window.open(u, "_blank", "noopener");
  };

  /* Ilustrasi pipa */
  const svg = $("#pipa"), geser = $("#bersih"), NS = "http://www.w3.org/2000/svg", tenang = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let benih = 7; const acak = () => (benih = benih * 16807 % 2147483647) / 2147483647;
  const lapis = (y, arah, tebal, warna) => { let d = `M-20 ${y}`; for (let x = -20; x <= (arah > 0 ? 930 : 870); x += 22) { const m = Math.min(1, ((arah > 0 ? 960 : 900) - x) / 130); d += ` Q${x + 11} ${y + arah * (tebal * .5 + acak() * tebal) * m} ${x + 22} ${y + arah * (tebal * .3 + acak() * tebal * .5) * m}`; } const p = document.createElementNS(NS, "path"); p.setAttribute("d", d + `V${y - arah * 20}H-20Z`); p.setAttribute("fill", warna); return p; };
  $("#kerak").append(lapis(104, 1, 28, "#8A5A22"), lapis(186, -1, 30, "#8A5A22"), lapis(104, 1, 15, "#5E3A12"), lapis(186, -1, 16, "#5E3A12"));
  const G = Array.from({ length: 34 }, () => { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", 2 + acak() * 4); c.setAttribute("fill", "#fff"); c.setAttribute("opacity", .55); $("#gelembung").append(c); return { c, x: acak() * 960, y: 128 + acak() * 34, v: .7 + acak() * .7 }; });
  const campur = t => { const a = [168, 122, 66], b = [79, 169, 245]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`; };
  let nilai = 0, lebar = 0;
  const gambar = w => {
    const r = svg.getBoundingClientRect(), L = innerWidth <= 820 ? 1040 : 1200, skala = Math.max(r.width / L, r.height / 340), kiri = Math.max(0, L - r.width / skala);
    if (L !== lebar) { lebar = L; svg.setAttribute("viewBox", `0 0 ${L} 340`); }
    const t = nilai / 100, x = kiri + (1010 - kiri) * t;
    $("#batas").setAttribute("x", x); $("#sapu").setAttribute("x", x - 8); $("#sapu").style.display = t > .01 && t < .99 ? "" : "none";
    const l = 7 + 25 * t, g = tenang ? 0 : Math.sin(w / 140) * (3 - t * 2);
    $("#pancur").setAttribute("d", `M${951 - l} 244 Q${951 - l + g} 290 ${951 - l * .82 - g} 344 H${951 + l * .82 - g} Q${951 + l + g} 290 ${951 + l} 244Z`); $("#pancur").setAttribute("fill", campur(t));
    G.forEach(b => { if (!tenang) b.x += b.v * (.6 + 3.4 * t); if (b.x > 975) b.x = -10; b.c.setAttribute("cx", b.x); b.c.setAttribute("cy", b.y); });
  };
  let mulai = 0, otomatis = !tenang, terlihat = true, jalan = 0;
  const bingkai = w => {
    jalan = 0; if (!mulai) mulai = w;
    if (otomatis) { const k = Math.min(1, (w - mulai) / 2400); nilai = 55 * (1 - Math.pow(1 - k, 3)); geser.value = nilai; if (k === 1) otomatis = false; }
    gambar(w); if (terlihat && !tenang) jalan = requestAnimationFrame(bingkai);
  };
  if (tenang) nilai = 55;
  geser.oninput = () => { otomatis = false; nilai = +geser.value; if (tenang) gambar(0); };
  addEventListener("resize", () => gambar(performance.now()));
  new IntersectionObserver(e => { terlihat = e[0].isIntersecting; if (terlihat && !jalan) jalan = requestAnimationFrame(bingkai); }).observe(svg);
  gambar(0);
})();
