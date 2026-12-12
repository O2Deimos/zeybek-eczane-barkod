/* ==========================================================================
   Zeybek Eczane İlaç Barkod & Medula OS (v2.14 Pro) — İnteraktif Modüller
   ========================================================================== */

const SITE_CONFIG = {
  brandName: "ZEYBEK ECZANESİ",
  phoneDisplay: "0 (338) 213 59 21",
  whatsappDisplay: "+90 505 708 89 16",
  whatsappNumber: "905057088916", // Uluslararası format (başında + olmadan)
  version: "v2.14 Pro",
};

function whatsappUrl(mesaj) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(mesaj)}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function bugunTarih() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}.${d.getFullYear()}`;
}

/* ==========================================================================
   60x40mm TERMAL ETİKET HTML ÜRETİCİ (Gerçek C# Baskı Motoru ile Birebir Düzen)
   ========================================================================== */
function renderThermalLabel(opts) {
  const eczane = (opts.eczane || SITE_CONFIG.brandName).toUpperCase();
  const tel = opts.tel || SITE_CONFIG.phoneDisplay;
  const hasta = (opts.hasta || "HASTA ADI").toUpperCase();
  const tarih = opts.tarih || bugunTarih();
  const elderly = Boolean(opts.elderly);

  if (opts.mode === "tarif") {
    const ilac = (opts.ilac || "EYENAT %0,15 GÖZ DAMLASI (10ML)").toUpperCase();
    const kategori = (opts.kategori || "STERİL GÖZ DAMLASI").toUpperCase();
    const doz = (opts.doz || "GÜNDE 8 DEFA (3 SAAT ARAYLA) GÖZE 1 DAMLA DAMLATILIR.").toUpperCase();
    const uyari = opts.uyari || "UYARI: Açıldıktan sonra 28 gün içinde kullanınız. Diğer damlalarla 10 dk ara veriniz.";
    const bitis = opts.bitis || "08.01.2027";
    return `
      <div>
        <div class="lbl-top-bar">
          <span>${escapeHtml(hasta)}</span>
          <span class="mono">${escapeHtml(tarih)}</span>
        </div>
        <div class="lbl-drug-row">
          <span>${escapeHtml(ilac)}</span>
          <span class="mono">Bitiş: ${escapeHtml(bitis)}</span>
        </div>
        <div class="lbl-cat-bar">${escapeHtml(kategori)}</div>
        <div class="lbl-dose-main ${elderly ? "elderly" : ""}">${escapeHtml(doz)}</div>
        ${elderly ? "" : `<div class="lbl-warn-note">${escapeHtml(uyari)}</div>`}
      </div>
      <div class="lbl-footer">${escapeHtml(eczane)} / ${escapeHtml(tel)}</div>
    `;
  }

  if (opts.mode === "poset_detay") {
    const tutar = opts.tutar || "125,06 TL";
    const receteNo = opts.receteNo || "2S3C140";
    return `
      <div>
        <div class="lbl-top-bar">
          <span>${escapeHtml(hasta)}</span>
          <span class="mono">${escapeHtml(tarih)}</span>
        </div>
        <div class="lbl-poset-grid">
          <span>Reçete Kat. (Elden):</span><span class="mono">3,76 TL</span>
          <span>Muayene Kat. (Elden):</span><span class="mono">0,00 TL</span>
          <span>İlaç Katılım Payı:</span><span class="mono">81,72 TL</span>
          <span>Fiyat Farkı (Reçete: ${escapeHtml(receteNo)}):</span><span class="mono">39,58 TL</span>
        </div>
        <div class="lbl-poset-total">
          <span>TOPLAM ÖDENECEK:</span>
          <span class="lbl-amt mono">${escapeHtml(tutar)}</span>
        </div>
      </div>
      <div class="lbl-footer">${escapeHtml(eczane)} / ${escapeHtml(tel)}</div>
    `;
  }

  if (opts.mode === "poset_sade") {
    const tutar = opts.tutar || "125,06 TL";
    const baslik = (opts.not || "POŞET / TUTAR FİŞİ").toUpperCase();
    return `
      <div>
        <div class="lbl-top-bar">
          <span>${escapeHtml(hasta)}</span>
          <span class="mono">${escapeHtml(tarih)}</span>
        </div>
        <div style="text-align:center;font-size:0.72rem;font-weight:900;border-bottom:1.5px solid #000;padding:3px 0;">
          ${escapeHtml(baslik)}
        </div>
        <div style="text-align:center;font-size:0.64rem;font-weight:800;margin-top:5px;">TOPLAM ÖDENECEK TUTAR</div>
        <div class="lbl-poset-bigbox mono">${escapeHtml(tutar)}</div>
      </div>
      <div class="lbl-footer">${escapeHtml(eczane)} / ${escapeHtml(tel)}</div>
    `;
  }

  if (opts.mode === "cezaevi") {
    const kurum = (opts.kurum || "KARAMAN M TİPİ CEZAEVİ").toUpperCase();
    const kogus = (opts.kogus || "").trim().toUpperCase();
    const ekNot = (opts.not || "").trim();
    const altGoster = opts.altGoster !== false;
    const kogusEtiket = kogus
      ? (kogus.startsWith("KOĞUŞ") ? kogus : `KOĞUŞ: ${kogus}`)
      : "";
    return `
      <div>
        <div class="lbl-top-bar ${kogus ? "" : "center"}">
          <span>${escapeHtml(kurum)}</span>
          ${kogus ? `<span class="mono">${escapeHtml(tarih)}</span>` : ""}
        </div>
        <div class="lbl-prison-name">${escapeHtml(hasta)}</div>
        ${
          kogus
            ? `<div class="lbl-prison-ward">${escapeHtml(kogusEtiket)}</div>`
            : `<div class="lbl-prison-date mono">${escapeHtml(tarih)}</div>`
        }
        ${ekNot ? `<div style="text-align:center;font-size:0.72rem;font-weight:800;margin-top:3px;">${escapeHtml(ekNot)}</div>` : ""}
      </div>
      ${altGoster ? `<div class="lbl-footer">${escapeHtml(eczane)} / ${escapeHtml(tel)}</div>` : "<div></div>"}
    `;
  }

  // Raf İndirim
  const urun = (opts.ilac || "BEPANTHOL CİLT BAKIM KREMİ 50G").toUpperCase();
  const eskiFiyat = opts.eskiFiyat || "450,00 TL";
  const yeniFiyat = opts.tutar || "349,00 TL";
  return `
    <div>
      <div class="lbl-top-bar center"><span>İ N D İ R İ M &nbsp; F I R S A T I</span></div>
      <div style="text-align:center;font-weight:900;font-size:0.84rem;margin-top:6px;">${escapeHtml(urun)}</div>
      <div class="lbl-shelf-prices">
        <span class="lbl-old-price mono">${escapeHtml(eskiFiyat)}</span>
        <span style="font-weight:900;">&raquo;</span>
        <span class="lbl-new-price mono">${escapeHtml(yeniFiyat)}</span>
      </div>
      <div class="mono" style="text-align:center;font-size:0.62rem;font-weight:800;letter-spacing:0.06em;">
        |||| |||| || ||||| |||| (8699546010011)
      </div>
    </div>
    <div class="lbl-footer">${escapeHtml(eczane)} / ${escapeHtml(tel)}</div>
  `;
}

/* ==========================================================================
   HERO PRESETS & COMPACT HUD SIMULATOR
   ========================================================================== */
const HERO_PRESETS = {
  tarif: {
    mode: "tarif",
    hasta: "GÖKŞİN BARDAKÇI",
    ilac: "EYENAT %0,15 GÖZ DAMLASI (10ML)",
    kategori: "STERİL GÖZ DAMLASI",
    doz: "GÜNDE 8 DEFA (3 SAAT ARAYLA) GÖZE 1 DAMLA DAMLATILIR.",
    uyari: "UYARI: Açıldıktan sonra 28 gün içinde kullanınız. Diğer damlalarla 10 dk ara veriniz.",
    bitis: "08.01.2027",
    hudTitle: "⚡ GÖKŞİN BARDAKÇI 💡",
    hudPoset: "🛍️ 79,26₺",
    hudCount: "🖨️ YAZDIR (3)",
  },
  poset: {
    mode: "poset_detay",
    hasta: "İBRAHİM ARAS ÇELİK",
    tutar: "125,06 TL",
    receteNo: "2S3C140",
    hudTitle: "⚡ İBRAHİM ARAS ÇELİK",
    hudPoset: "🛍️ 125,06₺",
    hudCount: "🖨️ YAZDIR (3)",
  },
  cezaevi: {
    mode: "cezaevi",
    kurum: "KARAMAN M TİPİ CEZAEVİ",
    hasta: "SEMİH KESKİN",
    kogus: "B-4",
    not: "3 Kutu İlaç • Soğuk Zincir",
    altGoster: true,
    hudTitle: "⚡ CEZAEVİ TOPLU BASKI (12)",
    hudPoset: "🏛️ F10",
    hudCount: "🖨️ YAZDIR (12)",
  },
  raf: {
    mode: "raf",
    ilac: "BEPANTHOL CİLT BAKIM KREMİ 50G",
    eskiFiyat: "450,00 TL",
    tutar: "349,00 TL",
    hudTitle: "⚡ RAF İNDİRİM ETİKETİ",
    hudPoset: "🏷️ RAF",
    hudCount: "🖨️ YAZDIR (1)",
  },
};

function triggerPrintAnimation(el) {
  if (!el) return;
  el.classList.remove("printing");
  void el.offsetWidth;
  el.classList.add("printing");
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. WhatsApp dinamik bağlantıları
  document.querySelectorAll("[data-wa-msg]").forEach((link) => {
    const msg = link.getAttribute("data-wa-msg");
    link.setAttribute("href", whatsappUrl(msg));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // 2. Tema Değiştirici (Koyu / Açık)
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("zeybek_site_theme") || "dark";
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }
  const syncThemeIcon = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (themeBtn) themeBtn.textContent = isLight ? "🌙" : "☀️";
  };
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("zeybek_site_theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("zeybek_site_theme", "light");
      }
      syncThemeIcon();
    });
  }

  // 3. Mobil Menü
  const menuBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => drawer.classList.remove("open"));
    });
  }

  // 4. Hero Canlı Etiket + Kompakt HUD Simülatörü
  const heroLabel = document.getElementById("heroThermalLabel");
  const heroTabs = document.querySelectorAll("#heroModeTabs .mode-tab");
  const hudTitleEl = document.getElementById("hudTitle");
  const hudPosetBtn = document.getElementById("hudPosetBtn");
  const hudPrintBtn = document.getElementById("hudPrintBtn");
  const hudExpandBtn = document.getElementById("hudExpandBtn");
  const hudExpandBody = document.getElementById("hudExpandBody");
  const hudMuteBtn = document.getElementById("hudMuteBtn");
  let activeHeroMode = "tarif";
  let hudMuted = true;

  function renderHero(modeKey, animate = false) {
    activeHeroMode = modeKey;
    const preset = HERO_PRESETS[modeKey] || HERO_PRESETS.tarif;
    if (heroLabel) {
      heroLabel.innerHTML = renderThermalLabel(preset);
      if (animate) triggerPrintAnimation(heroLabel);
    }
    if (hudTitleEl) hudTitleEl.textContent = preset.hudTitle;
    if (hudPosetBtn) hudPosetBtn.textContent = preset.hudPoset;
    if (hudPrintBtn) hudPrintBtn.textContent = preset.hudCount;
    heroTabs.forEach((t) => t.classList.toggle("active", t.dataset.mode === modeKey));
  }

  heroTabs.forEach((btn) => {
    btn.addEventListener("click", () => renderHero(btn.dataset.mode, true));
  });

  if (hudPrintBtn) {
    hudPrintBtn.addEventListener("click", () => {
      triggerPrintAnimation(heroLabel);
      const prev = hudPrintBtn.textContent;
      hudPrintBtn.textContent = "✅ BASILDI (<90ms)";
      setTimeout(() => {
        hudPrintBtn.textContent = prev;
      }, 1100);
    });
  }

  if (hudPosetBtn) {
    hudPosetBtn.addEventListener("click", () => renderHero("poset", true));
  }

  if (hudExpandBtn && hudExpandBody) {
    hudExpandBtn.addEventListener("click", () => {
      const open = hudExpandBody.classList.toggle("open");
      hudExpandBtn.textContent = open ? "▴" : "▾";
    });
  }

  if (hudMuteBtn) {
    hudMuteBtn.addEventListener("click", () => {
      hudMuted = !hudMuted;
      hudMuteBtn.textContent = hudMuted ? "🔇" : "🔊";
      hudMuteBtn.title = hudMuted ? "Ses Kapalı (Açmak için tıklayın)" : "Ses Açık (Susturmak için tıklayın)";
    });
  }

  renderHero("tarif", false);

  // 5. İnteraktif 60x40mm Etiket Stüdyosu (Kullanıcı Kendi Bilgilerini Dener)
  const studioLabel = document.getElementById("studioThermalLabel");
  const studioTabs = document.querySelectorAll("#studioModeTabs .mode-tab");
  const inEczane = document.getElementById("stEczane");
  const inHasta = document.getElementById("stHasta");
  const inPrimary = document.getElementById("stPrimary");
  const inSecondary = document.getElementById("stSecondary");
  const inNote = document.getElementById("stNote");
  const lblPrimary = document.getElementById("lblStPrimary");
  const lblSecondary = document.getElementById("lblStSecondary");
  const lblNote = document.getElementById("lblStNote");
  const chkElderly = document.getElementById("stElderly");
  const chkFooter = document.getElementById("stFooter");
  const btnStudioPrint = document.getElementById("btnStudioPrint");

  const STUDIO_DEFAULTS = {
    tarif: {
      l1: "İlaç İsmi",
      v1: "PAROL 500 MG 20 TABLET",
      l2: "Kullanım Dozu",
      v2: "SABAH-AKŞAM (12 SAAT ARAYLA) 1 TANE TOK KARNINA BOL SU İLE YUTULACAK.",
      l3: "Kategori / Başlık",
      v3: "AĞRI KESİCİ VE ATEŞ DÜŞÜRÜCÜ",
      hasta: "AYŞE YILMAZ",
    },
    poset_detay: {
      l1: "Hastanın Ödeyeceği Toplam",
      v1: "125,06 TL",
      l2: "E-Reçete No",
      v2: "2S3C140",
      l3: "Kısa Not",
      v3: "Medula Katılım Payı Dökümü",
      hasta: "İBRAHİM ARAS ÇELİK",
    },
    poset_sade: {
      l1: "Ödenecek Toplam Tutar",
      v1: "185,50 TL",
      l2: "Fiş Başlığı",
      v2: "SONRA TESLİM FİŞİ",
      l3: "Ek Bilgi",
      v3: "Barkodsuz Hızlı Poşet",
      hasta: "OSMAN ÜNAL",
    },
    cezaevi: {
      l1: "Kurum Adı",
      v1: "KARAMAN M TİPİ CEZAEVİ",
      l2: "Koğuş / Blok (Boş bırakılırsa sade mod)",
      v2: "B-4",
      l3: "Ek Not",
      v3: "3 Kutu İlaç • Revir Teslim",
      hasta: "SEMİH KESKİN",
    },
    raf: {
      l1: "Ürün Adı",
      v1: "OMEGA-3 BALIK YAĞI 60 KAPSÜL",
      l2: "Yeni İndirimli Fiyat",
      v2: "389,00 TL",
      l3: "Eski Fiyat",
      v3: "495,00 TL",
      hasta: "RAF ETİKETİ",
    },
  };

  let studioMode = "tarif";

  function applyStudioDefaults(mode) {
    studioMode = mode;
    const cfg = STUDIO_DEFAULTS[mode] || STUDIO_DEFAULTS.tarif;
    if (lblPrimary) lblPrimary.textContent = cfg.l1;
    if (lblSecondary) lblSecondary.textContent = cfg.l2;
    if (lblNote) lblNote.textContent = cfg.l3;
    if (inPrimary) inPrimary.value = cfg.v1;
    if (inSecondary) inSecondary.value = cfg.v2;
    if (inNote) inNote.value = cfg.v3;
    if (inHasta) inHasta.value = cfg.hasta;
    studioTabs.forEach((t) => t.classList.toggle("active", t.dataset.studio === mode));
    updateStudioPreview(true);
  }

  function updateStudioPreview(animate = false) {
    if (!studioLabel) return;
    const ecz = inEczane ? inEczane.value.trim() : SITE_CONFIG.brandName;
    const hst = inHasta ? inHasta.value.trim() : "AYŞE YILMAZ";
    const v1 = inPrimary ? inPrimary.value.trim() : "";
    const v2 = inSecondary ? inSecondary.value.trim() : "";
    const v3 = inNote ? inNote.value.trim() : "";

    let payload = {
      mode: studioMode,
      eczane: ecz || SITE_CONFIG.brandName,
      hasta: hst || "HASTA ADI",
      elderly: chkElderly ? chkElderly.checked : false,
      altGoster: chkFooter ? chkFooter.checked : true,
    };

    if (studioMode === "tarif") {
      payload.ilac = v1;
      payload.doz = v2;
      payload.kategori = v3;
    } else if (studioMode === "poset_detay") {
      payload.tutar = v1;
      payload.receteNo = v2;
    } else if (studioMode === "poset_sade") {
      payload.tutar = v1;
      payload.not = v2;
    } else if (studioMode === "cezaevi") {
      payload.kurum = v1;
      payload.kogus = v2;
      payload.not = v3;
    } else if (studioMode === "raf") {
      payload.ilac = v1;
      payload.tutar = v2;
      payload.eskiFiyat = v3;
    }

    studioLabel.innerHTML = renderThermalLabel(payload);
    if (animate) triggerPrintAnimation(studioLabel);
  }

  studioTabs.forEach((btn) => {
    btn.addEventListener("click", () => applyStudioDefaults(btn.dataset.studio));
  });

  [inEczane, inHasta, inPrimary, inSecondary, inNote].forEach((el) => {
    if (el) el.addEventListener("input", () => updateStudioPreview(false));
  });
  [chkElderly, chkFooter].forEach((el) => {
    if (el) el.addEventListener("change", () => updateStudioPreview(false));
  });

  if (btnStudioPrint) {
    btnStudioPrint.addEventListener("click", () => {
      triggerPrintAnimation(studioLabel);
      const old = btnStudioPrint.textContent;
      btnStudioPrint.textContent = "✅ 60×40mm Termal Çıktı Hazır!";
      setTimeout(() => {
        btnStudioPrint.textContent = old;
      }, 1200);
    });
  }

  applyStudioDefaults("tarif");

  // 5b. Gerçek Program Ekran Görüntüleri Galerisi + Tam Ekran Lightbox
  const GALLERY_SHOTS = [
    {
      src: "./ekran-recete.jpg",
      badge: "ZEYBEK ECZANE İLAÇ BARKOD // v2.14 PRO — ANA REÇETE EKRANI",
      title: "Ana Reçete, Elden Satış Hızlı Doz & Kompakt HUD",
      desc: "Sol menüden tek tıkla tüm etiket türlerine geçiş, sağda canlı 60×40mm sarı termal önizleme, altta elden satış hızlı doz şeridi ve ekranı kaplamayan 80px kompakt yüzen HUD widget.",
      alt: "Zeybek Eczane İlaç Barkod v2.14 Pro Ana Reçete Ekranı ve Kompakt HUD",
    },
    {
      src: "./ekran-cezaevi.jpg",
      badge: "ZEYBEK ECZANE İLAÇ BARKOD // v2.14 PRO — CEZAEVİ ETİKETİ (F10)",
      title: "Cezaevi Hasta İlaç Etiketi & Toplu Yazdırma Merkezi (F10)",
      desc: "Kurum adı, koğuş/blok, kopya adedi, canlı 60×40mm cezaevi etiketi önizlemesi, görünür toplu yazdırma tablosu ve harici eklentisiz .xlsx / .csv toplu hasta yükleme.",
      alt: "Zeybek Eczane İlaç Barkod v2.14 Pro Cezaevi Etiketi ve Excel Toplu Baskı Ekranı",
    },
    {
      src: "./ekran-poset.jpg",
      badge: "ZEYBEK ECZANE İLAÇ BARKOD // v2.14 PRO — POŞET / TUTAR FİŞİ (F9)",
      title: "Barkodsuz Hasta Poşet / Tutar Fişi Penceresi (F9)",
      desc: "İlaç barkodu okutmadan sadece Hasta Adı + Ödenecek Tutar ile sade veya Medula katılım payı dökümlü (Muayene / Reçete / İlaç / Fiyat Farkı) 60×40mm poşet etiketi basar.",
      alt: "Zeybek Eczane İlaç Barkod v2.14 Pro Barkodsuz Poşet ve Tutar Fişi Penceresi",
    },
  ];

  const gImg = document.getElementById("galleryMainImg");
  const gBadge = document.getElementById("galleryStageBadge");
  const gTitle = document.getElementById("galleryTitle");
  const gDesc = document.getElementById("galleryDesc");
  const gCounter = document.getElementById("galleryCounter");
  const gThumbs = document.querySelectorAll("#galleryThumbs .gallery-thumb");
  const gPrev = document.getElementById("galleryPrevBtn");
  const gNext = document.getElementById("galleryNextBtn");
  const gZoom = document.getElementById("galleryZoomBtn");
  const lbModal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");
  let activeShot = 0;

  function selectShot(index) {
    activeShot = (index + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
    const s = GALLERY_SHOTS[activeShot];
    if (gImg) { gImg.src = s.src; gImg.alt = s.alt; }
    if (gBadge) gBadge.textContent = s.badge;
    if (gTitle) gTitle.textContent = s.title;
    if (gDesc) gDesc.textContent = s.desc;
    if (gCounter) gCounter.textContent = `${activeShot + 1} / ${GALLERY_SHOTS.length}`;
    if (lbImg) { lbImg.src = s.src; lbImg.alt = s.alt; }
    if (lbCap) lbCap.textContent = `${s.title} — (${activeShot + 1}/${GALLERY_SHOTS.length})`;
    gThumbs.forEach((btn, idx) => btn.classList.toggle("active", idx === activeShot));
  }

  function openLightbox() {
    if (!lbModal) return;
    selectShot(activeShot);
    lbModal.classList.add("open");
    lbModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lbModal) return;
    lbModal.classList.remove("open");
    lbModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  gThumbs.forEach((btn) => {
    btn.addEventListener("click", () => selectShot(Number(btn.dataset.shot || 0)));
  });
  if (gPrev) gPrev.addEventListener("click", () => selectShot(activeShot - 1));
  if (gNext) gNext.addEventListener("click", () => selectShot(activeShot + 1));
  if (gImg) gImg.addEventListener("click", openLightbox);
  if (gZoom) gZoom.addEventListener("click", openLightbox);
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => selectShot(activeShot - 1));
  if (lbNext) lbNext.addEventListener("click", () => selectShot(activeShot + 1));
  if (lbModal) {
    lbModal.addEventListener("click", (e) => {
      if (e.target === lbModal) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lbModal || !lbModal.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") selectShot(activeShot - 1);
    else if (e.key === "ArrowRight") selectShot(activeShot + 1);
  });

  // 5c. Program Nasıl Kullanılır? (5 Sekmeli Rehber)
  const guideTabs = document.querySelectorAll("#guideTabs .guide-tab");
  const guidePanels = document.querySelectorAll(".guide-panel");
  guideTabs.forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.dataset.guide;
      guideTabs.forEach((b) => {
        const active = b.dataset.guide === target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      guidePanels.forEach((p) => {
        p.classList.toggle("active", p.dataset.guidePanel === target);
      });
    });
  });

  // 6. SSS Akordeon
  document.querySelectorAll(".faq-q").forEach((qBtn) => {
    qBtn.addEventListener("click", () => {
      const item = qBtn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((el) => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // 7. Yumuşak Scroll Reveal (Mobilde uzun bölümlerin asla gizli kalmaması için düşük eşik + güvenlik yedeği)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 100px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => el.classList.add("visible"));
    }, 1500);
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }
});
