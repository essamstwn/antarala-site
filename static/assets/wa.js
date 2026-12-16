/* Tombol WhatsApp Antarala + perkenalan singkat (compro sementara).
   Isi sengaja dibuat lewat JS supaya teks promosi tidak terulang di HTML setiap halaman (SEO/AdSense).
   Ubah nomor, layanan, atau klien cukup di sini. */
(() => {
  const NO = "6287783112333", WEB = "https://www.futurinc.co.id/", COMPRO = ""; // isi COMPRO dengan alamat halaman compro kalau sudah jadi; tautan bawah otomatis pindah ke sana
  const id = document.documentElement.lang !== "en";
  const base = new URL("../", document.currentScript.src).href;
  const T = id ? {
    fab: "Chat Antarala", close: "Tutup", part: "Bagian dari Futurinc",
    h: "Halo, kenalan dulu sama Antarala",
    p: "Antarala adalah bagian dari Futurinc, creative agency yang bantu brand dan musisi dari nyusun strategi sampai kampanyenya jalan.",
    q: "Lagi butuh bantuan apa?", hint: "Boleh pilih lebih dari satu.",
    svc: [["Strategic Planning", "Arah, target, dan rencana kampanye"], ["Creative Campaign", "Ide besar sampai kontennya"], ["Digital Advertising", "Iklan berbayar di media sosial"], ["KOL", "Aktivasi KOL buat lagu dan brand"], ["Creator Network", "Jaringan kreator, misalnya kreator lirik"], ["Fanbase Account Management", "Kelola akun fanbase musisi"], ["Clippers", "Akun clipper harian atau brief terbuka ke clipper"], ["Social Media Management", "Kelola akun dan konten harian"]],
    cl: "Klien kami", and: "dan lainnya", kat: ["Brand fashion", "B2B", "Musik", "FnB"],
    cta: "Lanjut ke WhatsApp", web: COMPRO ? "Lihat company profile" : "Lihat futurinc.co.id",
    pr: "Mau kirim rilis musik buat diberitakan?", prl: "Kirim rilis pers", prh: "rilis-pers.html",
    msg: s => s.length ? `Halo Antarala, saya tertarik dengan layanan ${s.join(", ")}. Boleh minta info lebih lanjut?` : "Halo Antarala, saya mau tanya soal layanannya."
  } : {
    fab: "Chat with Antarala", close: "Close", part: "Part of Futurinc",
    h: "Hi, meet Antarala",
    p: "Antarala is part of Futurinc, a creative agency that helps brands and musicians from planning the strategy to running the campaign.",
    q: "What do you need help with?", hint: "Pick as many as you like.",
    svc: [["Strategic Planning", "Direction, targets and a campaign plan"], ["Creative Campaign", "From the big idea to the content"], ["Digital Advertising", "Paid social media advertising"], ["KOL", "KOL activations for songs and brands"], ["Creator Network", "Our creator network, such as lyric creators"], ["Fanbase Account Management", "Running fanbase accounts for artists"], ["Clippers", "Always-on clip accounts or an open clipper brief"], ["Social Media Management", "Day-to-day accounts and content"]],
    cl: "Our clients", and: "and more", kat: ["Fashion brands", "B2B", "Music", "F&B"],
    cta: "Continue to WhatsApp", web: COMPRO ? "See company profile" : "Visit futurinc.co.id",
    pr: "Want to send us a music release to cover?", prl: "Send a press release", prh: "rilis-pers.html",
    msg: s => s.length ? `Hi Antarala, I'm interested in ${s.join(", ")}. Could you tell me more?` : "Hi Antarala, I'd like to ask about your services."
  };
  const KLIEN = [ // urutan sama dengan "kat"
    ["Compass", "Oaken", "Geoff Max"],
    ["isystem Asia", "Graffity Labelindo", "BSOH"],
    ["Believe", "Hindia", "Whisnu Santika", "Idgitaf", "Yura Yunita", "Ndarboy Genk"],
    ["Bakso Kirana", "Mustgo", "Northwood"]
  ];
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4A9.9 9.9 0 1 0 12 2Zm0 18.1a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.100Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.300-.9.900-.9 2.100s.9 2.400 1 2.600c.1.2 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3Z"/></svg>';
  const css = `
.wa-f,.wa-d{--bg:#f4f1ea;--paper:#fbf9f4;--ink:#1e1e1e;--mute:#6b6862;--line:#dcd6ca;--cream:#f1ede4;--serif:"Newsreader",Georgia,"Times New Roman",serif;--sans:"Figtree",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:light;box-sizing:border-box}
.wa-d *{box-sizing:border-box}
.wa-d a{color:inherit}
body.lock{overflow:hidden}
.wa-f{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));z-index:40;display:inline-flex;align-items:center;gap:9px;height:52px;padding:0 20px 0 16px;border-radius:99px;background:#0f7a43;color:#fff;font:600 15px/1 var(--sans);text-decoration:none;box-shadow:0 6px 20px rgba(30,30,30,.22)}
.wa-f:hover{background:#0b6336}.wa-f svg{width:25px;height:25px}
.wa-d{width:min(520px,calc(100% - 24px));max-height:min(88dvh,820px);padding:0;border:0;border-radius:18px;background:var(--bg);color:var(--ink);font:16px/1.5 var(--sans);box-shadow:0 20px 60px rgba(0,0,0,.3);overflow:hidden}
.wa-d[open]{display:flex;flex-direction:column}
.wa-d::backdrop{background:rgba(20,20,20,.5)}
.wa-t{display:flex;align-items:center;gap:12px;padding:12px 10px 12px 22px;background:var(--ink);color:var(--cream);font-size:13.5px}
.wa-t img{height:21px;width:auto}.wa-t span{opacity:.8}
.wa-t button{margin-left:auto;width:44px;height:44px;border:0;background:none;color:inherit;cursor:pointer;border-radius:99px}
.wa-t button svg{width:20px;height:20px;display:block;margin:auto}
.wa-t button:focus-visible{outline-color:var(--cream);outline-offset:-4px}
.wa-b{padding:22px 22px 18px;overflow-y:auto;overscroll-behavior:contain}
.wa-b h2{font:500 29px/1.12 var(--serif);letter-spacing:-.01em;margin:0 0 10px;text-wrap:balance}
.wa-b p{margin:0}.wa-q{font-weight:600;margin-top:22px!important}.wa-m{color:var(--mute);font-size:14px}
.wa-s{list-style:none;margin:10px 0 0;padding:0;border-top:1px solid var(--line)}
.wa-s label{display:flex;align-items:center;gap:13px;padding:10px 0;border-bottom:1px solid var(--line);cursor:pointer}
.wa-s input{width:20px;height:20px;margin:0;accent-color:#0f7a43;flex:none}
.wa-s b{display:block;font-weight:600;line-height:1.3}.wa-s small{display:block;color:var(--mute);font-size:14px;line-height:1.35}
.wa-k{margin:10px 0 0;border-top:1px solid var(--line)}
.wa-k div{display:grid;grid-template-columns:clamp(84px,24%,118px) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid var(--line);align-items:baseline}
.wa-k dt{color:var(--mute);font-size:14px}.wa-k dd{margin:0;font:500 17px/1.4 var(--serif)}
.wa-k i{font-style:normal;white-space:nowrap}
.wa-c{padding:14px 22px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--paper);display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}
.wa-d .wa-go{color:#fff}
.wa-go{flex:1 1 220px;display:inline-flex;justify-content:center;align-items:center;gap:9px;min-height:48px;padding:0 18px;border-radius:99px;background:#0f7a43;color:#fff;font-weight:600;text-decoration:none;white-space:nowrap}
.wa-go:hover{background:#0b6336}.wa-go svg{width:21px;height:21px}
.wa-w{flex:0 1 auto;margin:0 auto;padding:10px 0;font-weight:600;font-size:15px;text-underline-offset:3px}
@media(max-height:480px){.wa-c{flex-wrap:nowrap;padding-top:9px;padding-bottom:9px}.wa-t{padding-top:4px;padding-bottom:4px}.wa-w{margin:0}}
@media(max-width:600px){.ft{padding-bottom:88px}.wa-f{width:54px;height:54px;padding:0;justify-content:center}.wa-f span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.wa-f svg{width:29px;height:29px}
.wa-d{width:100%;max-width:100%;margin:auto 0 0;border-radius:18px 18px 0 0;max-height:92dvh}.wa-b h2{font-size:27px}}
@media(prefers-reduced-motion:no-preference){.wa-d[open]{animation:wa .2s ease-out}@keyframes wa{from{transform:translateY(14px);opacity:0}}}
@media print{.wa-f{display:none}}`;
  const link = s => `https://wa.me/${NO}?text=${encodeURIComponent(T.msg(s))}`;
  const ev = (n, p) => { if (window.gtag) gtag("event", n, p || {}); };
  document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));
  const f = Object.assign(document.createElement("a"), { className: "wa-f", href: link([]), target: "_blank", rel: "noopener" });
  f.innerHTML = WA + `<span>${T.fab}</span>`;
  f.setAttribute("aria-haspopup", "dialog");
  document.body.appendChild(f);
  let d;
  const make = () => {
    d = document.createElement("dialog"); d.className = "wa-d"; d.setAttribute("aria-labelledby", "wa-h");
    d.innerHTML = `<div class="wa-t"><img src="${base}assets/img/logo-light.png" alt="antarala"><span>${T.part}</span><button type="button" aria-label="${T.close}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class="wa-b" tabindex="-1" autofocus><h2 id="wa-h">${T.h}</h2><p>${T.p}</p>
<p class="wa-q">${T.q}</p><p class="wa-m">${T.hint}</p>
<ul class="wa-s">${T.svc.map(([n, k]) => `<li><label><input type="checkbox" value="${n}"><span><b>${n}</b><small>${k}</small></span></label></li>`).join("")}</ul>
<p class="wa-q">${T.cl}</p><dl class="wa-k">${KLIEN.map((g, i) => `<div><dt>${T.kat[i].replace("&", "&amp;")}</dt><dd>${g.map(k => `<i>${k}</i>`).join(", ")}, <i>${T.and}</i></dd></div>`).join("")}</dl>
<p class="wa-m" style="margin-top:20px">${T.pr} <a href="${base}${T.prh}">${T.prl}</a></p></div>
<div class="wa-c"><a class="wa-go" href="${link([])}" target="_blank" rel="noopener">${WA}${T.cta}</a><a class="wa-w" href="${COMPRO || WEB}" target="_blank" rel="noopener">${T.web}</a></div>`;
    document.body.appendChild(d);
    const go = d.querySelector(".wa-go"), pick = () => [...d.querySelectorAll("input:checked")].map(x => x.value);
    d.addEventListener("change", () => { go.href = link(pick()); });
    go.addEventListener("click", () => ev("wa_chat", { layanan: pick().join(", ") || "-" }));
    d.querySelector("button").onclick = () => d.close();
    d.addEventListener("click", x => { if (x.target === d) d.close(); });
    d.addEventListener("close", () => document.body.classList.remove("lock"));
  };
  f.addEventListener("click", x => {
    if (!window.HTMLDialogElement || x.ctrlKey || x.metaKey) return;
    x.preventDefault(); if (!d) make(); d.showModal(); document.body.classList.add("lock"); ev("wa_intro");
  });
})();
