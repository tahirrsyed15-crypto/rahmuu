/* ============================================================================
   DEAR RAHMU ♡ — INTERACTIVE SCRAPBOOK SCRIPT
   ----------------------------------------------------------------------------
   All text, photos, reasons, and music settings live in `content.js`.
   You don't need to edit this file unless you want to tweak animations!
   ============================================================================ */

(function () {
  "use strict";

  const C = window.SCRAPBOOK_CONTENT;
  if (!C) {
    console.error("content.js did not load. Please check that content.js is in the same folder as index.html.");
    return;
  }

  /* --------------------------------------------------------------------------
     TINY HELPERS
     -------------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const setText = (id, text) => {
    const el = $(id);
    if (el && typeof text === "string") el.textContent = text;
  };
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STORAGE_KEY = "dear-rahmu-scrapbook-v1";
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  };
  const saveState = (data) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage errors (private mode, etc.)
    }
  };

  /* --------------------------------------------------------------------------
     AMBIENT FLOATING HEARTS, FLOWERS & SPARKLES
     -------------------------------------------------------------------------- */
  function startAmbientParticles() {
    const layer = $("ambient-layer");
    if (!layer || prefersReducedMotion) return;

    const glyphs = ["♡", "✿", "✦", "·", "❀", "⋆"];
    const colors = ["#d99ea5", "#b29ec6", "#d4b06b", "#c97b84", "#9e88b5", "#a5b299"];
    const total = window.innerWidth < 600 ? 14 : 24;

    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.className = "ambient-particle";
      span.textContent = glyphs[i % glyphs.length];
      span.style.left = `${Math.random() * 100}%`;
      span.style.fontSize = `${12 + Math.random() * 15}px`;
      span.style.color = colors[i % colors.length];
      span.style.setProperty("--p-opacity", (0.28 + Math.random() * 0.34).toFixed(2));
      span.style.setProperty("--p-drift", `${(Math.random() - 0.5) * 90}px`);
      span.style.setProperty("--p-rot", `${(Math.random() - 0.5) * 200}deg`);
      const duration = 14 + Math.random() * 18;
      span.style.animationDuration = `${duration}s`;
      span.style.animationDelay = `${-Math.random() * duration}s`;
      layer.appendChild(span);
    }
  }

  /* Joyful burst of hearts, stars & flowers from an element or center */
  function spawnBurst(originEl, count = 22, palette = null) {
    const layer = $("burst-layer");
    if (!layer || prefersReducedMotion) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (originEl && typeof originEl.getBoundingClientRect === "function") {
      const rect = originEl.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    const glyphs = ["♡", "♥", "✿", "✦", "✧", "💛", "❀"];
    const colors = palette || ["#d99ea5", "#c1727c", "#b29ec6", "#d4b06b", "#a5b299"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.fontSize = `${14 + Math.random() * 14}px`;
      el.style.color = colors[i % colors.length];

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 75 + Math.random() * 145;
      el.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--by", `${Math.sin(angle) * dist - 40}px`);
      el.style.setProperty("--br", `${(Math.random() - 0.5) * 260}deg`);
      el.style.setProperty("--b-dur", `${850 + Math.random() * 550}ms`);

      layer.appendChild(el);
      window.setTimeout(() => el.remove(), 1500);
    }
  }

  /* --------------------------------------------------------------------------
     HYDRATE ALL STATIC & DYNAMIC CONTENT FROM content.js
     -------------------------------------------------------------------------- */
  function hydrateContent() {
    // Page 1: Secret Envelope
    setText("env-stamp-date", C.envelope.stampText);
    setText("env-headline", C.envelope.headline);
    setText("env-note", C.envelope.note);
    setText("env-btn-text", C.envelope.buttonText);

    // Page 2: Homepage
    setText("home-eyebrow", C.home.eyebrow);
    setText("home-heading", C.home.heading);
    setText("home-subtitle", C.home.subtitle);
    setText("home-btn-text", C.home.buttonText);
    setText("home-quote", `"${C.home.handwrittenQuote}"`);
    setText("home-sticky-text", C.home.stickyNote);

    const stickersWrap = $("home-stickers");
    if (stickersWrap) {
      stickersWrap.innerHTML = "";
      C.home.stickers.forEach((label) => {
        const pill = document.createElement("span");
        pill.className = "sticker-pill";
        pill.textContent = label;
        stickersWrap.appendChild(pill);
      });
    }

    const heroPolaroids = $("hero-polaroids");
    if (heroPolaroids) {
      heroPolaroids.innerHTML = "";
      C.home.heroPolaroids.forEach((p, idx) => {
        const card = document.createElement("figure");
        card.className = "hero-polaroid-item";
        card.style.setProperty("--tilt", p.tilt || `${idx % 2 === 0 ? -3 : 3}deg`);

        const tape = document.createElement("div");
        tape.className = `washi-strip washi-center washi-${p.tape || "pink"}`;
        tape.setAttribute("aria-hidden", "true");

        const img = document.createElement("img");
        img.src = p.image;
        img.alt = p.caption;
        img.loading = "lazy";
        img.onerror = () => {
          img.onerror = null;
          img.src = "assets/photos/placeholder-1.svg";
        };

        const cap = document.createElement("figcaption");
        cap.className = "hero-polaroid-caption";
        cap.textContent = p.caption;

        card.append(tape, img, cap);
        heroPolaroids.appendChild(card);
      });
    }

    // Page 3 intro
    setText("memories-eyebrow", C.memoriesIntro.eyebrow);
    setText("memories-heading", C.memoriesIntro.heading);
    setText("memories-subtitle", C.memoriesIntro.subtitle);

    // Page 4 intro
    setText("reasons-eyebrow", C.reasonsIntro.eyebrow);
    setText("reasons-heading", C.reasonsIntro.heading);
    setText("reasons-subtitle", C.reasonsIntro.subtitle);

    // Page 5: The Chudail Corner
    setText("chudail-eyebrow", C.chudail.eyebrow);
    setText("chudail-heading", C.chudail.heading);
    setText("chudail-subtitle", C.chudail.subtitle);
    setText("cert-badge", C.chudail.certificate.badge);
    setText("cert-title", C.chudail.certificate.title);
    setText("cert-issued-label", C.chudail.certificate.issuedToLabel);
    setText("cert-recipient", C.chudail.certificate.issuedTo);
    setText("cert-description", C.chudail.certificate.description);
    setText("cert-terms-title", C.chudail.certificate.termsTitle);
    const certClausesWrap = $("cert-clauses");
    if (certClausesWrap && Array.isArray(C.chudail.certificate.clauses)) {
      certClausesWrap.innerHTML = "";
      C.chudail.certificate.clauses.forEach((clause) => {
        const li = document.createElement("li");
        if (clause && typeof clause === "object") {
          const title = document.createElement("strong");
          title.className = "cert-clause-title";
          title.textContent = clause.title;

          const body = document.createElement("p");
          body.className = "cert-clause-text";
          body.textContent = clause.text;

          li.append(title, body);
        } else {
          li.textContent = clause;
        }
        certClausesWrap.appendChild(li);
      });
    }
    setText("cert-declaration", C.chudail.certificate.declaration);
    setText("cert-warning", C.chudail.certificate.warning);
    setText("cert-sig-left", C.chudail.certificate.signatureLeft);
    setText("cert-serial", C.chudail.certificate.serial);
    setText("cert-sig-right", C.chudail.certificate.signatureRight);
    setText("chudail-btn-text", C.chudail.buttonText);
    setText("chudail-btn-subnote", C.chudail.buttonSubnote);

    // Page 6: Heartfelt Letter
    setText("letter-eyebrow", C.letter.eyebrow);
    setText("letter-heading", C.letter.heading);
    setText("letter-subtitle", C.letter.subtitle);
    setText("letter-env-label", C.letter.envelopeLabel);
    setText("letter-env-sub", C.letter.envelopeSub);
    setText("letter-open-text", C.letter.openButton);
    setText("letter-date", C.letter.dateStamp);
    setText("letter-salutation", C.letter.salutation);
    setText("letter-signoff-line", C.letter.signOffLine);
    setText("letter-signature", C.letter.signature);

    const paragraphsWrap = $("letter-paragraphs");
    if (paragraphsWrap) {
      paragraphsWrap.innerHTML = "";
      C.letter.paragraphs.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        paragraphsWrap.appendChild(p);
      });
    }

    // Page 7: Final Surprise
    setText("surprise-eyebrow", C.surprise.eyebrow);
    setText("surprise-heading", C.surprise.heading);
    setText("surprise-subtitle", C.surprise.subtitle);
    setText("surprise-btn-text", C.surprise.buttonText);
    setText("surprise-footer-note", C.surprise.footerNote);
    setText("smile-btn-text", C.surprise.smileButton);
    setText("replay-btn-text", C.surprise.replayButton);

    const surpriseLines = $("surprise-message-lines");
    if (surpriseLines) {
      surpriseLines.innerHTML = "";
      C.surprise.messageLines.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        surpriseLines.appendChild(p);
      });
    }

    // Music player labels
    setText("music-title", C.music.title);
    setText("music-subtitle", C.music.subtitle);
  }

  /* --------------------------------------------------------------------------
     PAGE 1: SECRET ENVELOPE OPENING & REPLAY
     -------------------------------------------------------------------------- */
  function setupEnvelope() {
    const pageEnvelope = $("page-envelope");
    const envelopeWrap = $("main-envelope");
    const openBtn = $("open-envelope-btn");
    const sealBtn = $("env-seal-btn");
    const shell = $("scrapbook-shell");
    const replayButtons = [$("nav-replay-btn"), $("surprise-replay-btn")];

    let isAnimating = false;

    const openEnvelope = () => {
      if (isAnimating) return;
      isAnimating = true;
      openBtn.disabled = true;
      sealBtn.disabled = true;

      envelopeWrap.classList.add("is-opening");
      spawnBurst(sealBtn, 26);

      window.setTimeout(() => {
        pageEnvelope.classList.add("is-hidden");
        shell.classList.add("is-visible");
        shell.setAttribute("aria-hidden", "false");
        document.body.classList.remove("envelope-locked");
        goToPage("home", false);
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 1300);
    };

    const replayEnvelope = () => {
      isAnimating = false;
      openBtn.disabled = false;
      sealBtn.disabled = false;
      envelopeWrap.classList.remove("is-opening");
      pageEnvelope.classList.remove("is-hidden");
      shell.classList.remove("is-visible");
      shell.setAttribute("aria-hidden", "true");
      document.body.classList.add("envelope-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    openBtn.addEventListener("click", openEnvelope);
    sealBtn.addEventListener("click", openEnvelope);
    replayButtons.forEach((btn) => {
      if (btn) btn.addEventListener("click", replayEnvelope);
    });
  }

  /* --------------------------------------------------------------------------
     CHAPTER NAVIGATION (Pages 2–7)
     -------------------------------------------------------------------------- */
  const pageIds = ["home", "memories", "reasons", "chudail", "letter", "surprise"];

  function goToPage(target, scrollTop = true) {
    if (!pageIds.includes(target)) return;

    pageIds.forEach((id) => {
      const section = $(`page-${id}`);
      if (section) {
        section.classList.toggle("is-active", id === target);
      }
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const active = tab.dataset.target === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Close mobile menu after selecting
    const navTabs = $("nav-tabs");
    const menuToggle = $("nav-menu-toggle");
    if (navTabs && menuToggle) {
      navTabs.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setupNavigation() {
    document.querySelectorAll("[data-target]").forEach((el) => {
      el.addEventListener("click", () => goToPage(el.dataset.target));
    });

    const menuToggle = $("nav-menu-toggle");
    const navTabs = $("nav-tabs");
    if (menuToggle && navTabs) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navTabs.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  /* --------------------------------------------------------------------------
     PAGE 3: POLAROID GALLERY & LIGHTBOX
     -------------------------------------------------------------------------- */
  function setupMemories() {
    const gallery = $("memory-gallery");
    const lightbox = $("photo-lightbox");
    const lbImg = $("lightbox-img");
    const lbCap = $("lightbox-caption");
    const lbNote = $("lightbox-note");
    const lbDate = $("lightbox-date");
    const lbCat = $("lightbox-category");
    const lbClose = $("lightbox-close");
    const lbPrev = $("lightbox-prev");
    const lbNext = $("lightbox-next");

    let currentFilter = "all";
    let visibleItems = [...C.memories];
    let activeIndex = 0;

    const renderGallery = (filter) => {
      currentFilter = filter;
      visibleItems =
        filter === "all"
          ? [...C.memories]
          : C.memories.filter((item) => item.category === filter);

      gallery.innerHTML = "";
      visibleItems.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "memory-polaroid";
        btn.style.setProperty("--tilt", item.tilt || "0deg");
        btn.setAttribute("aria-label", `View photo: ${item.caption}`);

        const tape = document.createElement("div");
        tape.className = `washi-strip washi-center washi-${item.tape || "pink"}`;
        tape.setAttribute("aria-hidden", "true");

        const wrap = document.createElement("div");
        wrap.className = "memory-photo-wrap";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.caption;
        img.loading = "lazy";
        img.onerror = () => {
          img.onerror = null;
          img.src = "assets/photos/placeholder-1.svg";
        };
        wrap.appendChild(img);

        const cap = document.createElement("p");
        cap.className = "memory-caption";
        cap.textContent = item.caption;

        const date = document.createElement("span");
        date.className = "memory-date";
        date.textContent = item.date;

        btn.append(tape, wrap, cap, date);
        btn.addEventListener("click", () => openLightbox(idx));
        gallery.appendChild(btn);
      });
    };

    const showLightboxItem = (idx) => {
      if (!visibleItems.length) return;
      activeIndex = (idx + visibleItems.length) % visibleItems.length;
      const item = visibleItems[activeIndex];
      lbImg.src = item.image;
      lbImg.alt = item.caption;
      lbImg.onerror = () => {
        lbImg.onerror = null;
        lbImg.src = "assets/photos/placeholder-1.svg";
      };
      lbCap.textContent = item.caption;
      lbNote.textContent = item.note || "";
      lbDate.textContent = item.date || "";
      lbCat.textContent = item.categoryLabel || "Memory";
    };

    const openLightbox = (idx) => {
      showLightboxItem(idx);
      lightbox.hidden = false;
      lbClose.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
    };

    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        renderGallery(chip.dataset.filter);
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => showLightboxItem(activeIndex - 1));
    lbNext.addEventListener("click", () => showLightboxItem(activeIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightboxItem(activeIndex - 1);
      if (e.key === "ArrowRight") showLightboxItem(activeIndex + 1);
    });

    renderGallery(currentFilter);
  }

  /* --------------------------------------------------------------------------
     PAGE 4: 100 REASONS YOU'RE SPECIAL
     -------------------------------------------------------------------------- */
  function setupReasons() {
    const reasons = C.reasons || [];
    const total = reasons.length;
    const saved = loadState() || {};

    let currentIdx = Math.min(Math.max(0, saved.reasonIdx || 0), total - 1);
    let revealed = new Set(Array.isArray(saved.revealed) ? saved.revealed : [0]);
    let favourites = new Set(Array.isArray(saved.favourites) ? saved.favourites : []);

    const activeCard = $("reason-active-card");
    const labelEl = $("reason-card-label");
    const textEl = $("reason-card-text");
    const numEl = $("reason-current-num");
    const totalEl = $("reason-total-num");
    const revEl = $("reason-revealed-count");
    const favCountEl = $("reason-fav-count");
    const fillEl = $("reasons-progress-fill");
    const barEl = $("reasons-progressbar");
    const favBtn = $("reason-fav-btn");
    const favIcon = $("reason-fav-icon");

    const modal = $("reasons-modal");
    const modalList = $("reasons-modal-list");
    const modalClose = $("reasons-modal-close");
    let modalMode = "revealed";

    const persist = () => {
      saveState({
        reasonIdx: currentIdx,
        revealed: Array.from(revealed),
        favourites: Array.from(favourites)
      });
    };

    const renderReason = (animate = false) => {
      const update = () => {
        const padded = String(currentIdx + 1).padStart(3, "0");
        labelEl.textContent = `Reason #${padded}`;
        textEl.textContent = reasons[currentIdx];
        numEl.textContent = String(currentIdx + 1);
        totalEl.textContent = String(total);
        revEl.textContent = String(revealed.size);
        favCountEl.textContent = String(favourites.size);

        const pct = Math.max(2, Math.round((revealed.size / total) * 100));
        fillEl.style.width = `${pct}%`;
        barEl.setAttribute("aria-valuenow", String(revealed.size));
        barEl.setAttribute("aria-valuemax", String(total));

        const isFav = favourites.has(currentIdx);
        favBtn.setAttribute("aria-pressed", isFav ? "true" : "false");
        favIcon.textContent = isFav ? "♥" : "♡";
      };

      if (animate && !prefersReducedMotion) {
        activeCard.classList.add("is-flipping");
        window.setTimeout(() => {
          update();
          activeCard.classList.remove("is-flipping");
        }, 210);
      } else {
        update();
      }
    };

    const goReason = (idx, celebrate = false) => {
      currentIdx = (idx + total) % total;
      revealed.add(currentIdx);
      persist();
      renderReason(true);
      if (celebrate && (revealed.size === total || currentIdx === total - 1)) {
        spawnBurst(activeCard, 28);
      }
    };

    activeCard.addEventListener("click", () => goReason(currentIdx + 1, true));
    $("reason-next-btn").addEventListener("click", () => goReason(currentIdx + 1, true));
    $("reason-prev-btn").addEventListener("click", () => goReason(currentIdx - 1));
    $("reason-shuffle-btn").addEventListener("click", () => {
      let next = Math.floor(Math.random() * total);
      if (next === currentIdx && total > 1) next = (next + 1) % total;
      goReason(next, false);
    });

    favBtn.addEventListener("click", () => {
      if (favourites.has(currentIdx)) {
        favourites.delete(currentIdx);
      } else {
        favourites.add(currentIdx);
        spawnBurst(favBtn, 10, ["#d99ea5", "#c1727c", "#d4b06b"]);
      }
      persist();
      renderReason(false);
    });

    $("reason-reset-btn").addEventListener("click", () => {
      currentIdx = 0;
      revealed = new Set([0]);
      persist();
      renderReason(true);
    });

    // Modal for browsing revealed or saved reasons
    const renderModalList = () => {
      const indices = Array.from(modalMode === "saved" ? favourites : revealed).sort(
        (a, b) => a - b
      );
      modalList.innerHTML = "";

      if (!indices.length) {
        const empty = document.createElement("p");
        empty.className = "empty-list-msg";
        empty.textContent =
          modalMode === "saved"
            ? "No saved favourites yet — tap 'Save this one' on any reason you love ♡"
            : "Flip a card to start revealing reasons!";
        modalList.appendChild(empty);
        return;
      }

      indices.forEach((idx) => {
        const row = document.createElement("div");
        row.className = "reason-list-item";

        const badge = document.createElement("span");
        badge.className = "reason-list-num";
        badge.textContent = `#${idx + 1}`;

        const p = document.createElement("p");
        p.className = "reason-list-text";
        p.textContent = reasons[idx];

        row.append(badge, p);
        modalList.appendChild(row);
      });
    };

    $("reason-view-all-btn").addEventListener("click", () => {
      renderModalList();
      modal.hidden = false;
      modalClose.focus();
    });

    modalClose.addEventListener("click", () => (modal.hidden = true));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
    });

    document.querySelectorAll("[data-list-mode]").forEach((tab) => {
      tab.addEventListener("click", () => {
        modalMode = tab.dataset.listMode;
        document.querySelectorAll("[data-list-mode]").forEach((t) =>
          t.classList.toggle("is-active", t === tab)
        );
        renderModalList();
      });
    });

    renderReason(false);
  }

  /* --------------------------------------------------------------------------
     PAGE 5: THE CHUDAIL CORNER
     -------------------------------------------------------------------------- */
  function setupChudailCorner() {
    const grid = $("chudail-cards");
    if (grid) {
      grid.innerHTML = "";
      C.chudail.cards.forEach((card) => {
        const cardEl = document.createElement("div");
        cardEl.className = "flip-card";
        cardEl.setAttribute("role", "button");
        cardEl.setAttribute("tabindex", "0");
        cardEl.setAttribute("aria-pressed", "false");
        cardEl.setAttribute("aria-label", `${card.frontTitle} — tap to flip`);

        cardEl.innerHTML = `
          <div class="flip-card-inner">
            <div class="flip-face flip-front">
              <span class="flip-emoji" aria-hidden="true">${card.frontEmoji}</span>
              <span class="flip-title">${card.frontTitle}</span>
              <span class="flip-hint">${card.frontHint}</span>
            </div>
            <div class="flip-face flip-back">
              <p>${card.backText}</p>
              <span class="flip-hint flip-hint-back">Tap to flip back ↺</span>
            </div>
          </div>
        `;

        const toggleFlip = () => {
          const flipped = cardEl.classList.toggle("is-flipped");
          cardEl.setAttribute("aria-pressed", flipped ? "true" : "false");
          cardEl.setAttribute(
            "aria-label",
            flipped
              ? `${card.frontTitle} — showing back side, tap to flip back`
              : `${card.frontTitle} — tap to flip`
          );
        };

        cardEl.addEventListener("click", toggleFlip);
        cardEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        });
        grid.appendChild(cardEl);
      });
    }

    const secretBtn = $("chudail-secret-btn");
    const revealBox = $("chudail-reveal");
    const revealTag = $("chudail-reveal-tag");
    const revealMsg = $("chudail-reveal-msg");
    let clickCount = 0;

    if (secretBtn) {
      secretBtn.addEventListener("click", () => {
        const reveals = C.chudail.reveals;
        const item = reveals[clickCount % reveals.length];
        revealTag.textContent = item.tag;
        revealMsg.textContent = item.message;
        revealBox.hidden = false;
        // Restart gentle pop animation
        revealBox.style.animation = "none";
        void revealBox.offsetWidth;
        revealBox.style.animation = "";

        spawnBurst(secretBtn, 24);
        clickCount += 1;
      });
    }
  }

  /* --------------------------------------------------------------------------
     PAGE 6: A LETTER FOR YOU
     -------------------------------------------------------------------------- */
  function setupLetter(musicController) {
    const envTrigger = $("letter-envelope-trigger");
    const openBtn = $("letter-open-btn");
    const paper = $("full-letter-paper");
    const closeBtn = $("letter-close-btn");
    const printBtn = $("letter-print-btn");

    let isLetterOpen = false;

    const openLetter = () => {
      if (isLetterOpen) return;
      isLetterOpen = true;
      envTrigger.classList.add("is-opened");
      envTrigger.setAttribute("aria-expanded", "true");
      openBtn.classList.add("is-hidden");
      paper.hidden = false;
      if (musicController) {
        musicController.playFromStart();
      }
      spawnBurst(envTrigger, 18, ["#d99ea5", "#d4b06b", "#cbb7de"]);
      paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    const closeLetter = () => {
      isLetterOpen = false;
      paper.hidden = true;
      envTrigger.classList.remove("is-opened");
      envTrigger.setAttribute("aria-expanded", "false");
      openBtn.classList.remove("is-hidden");
    };

    envTrigger.addEventListener("click", openLetter);
    openBtn.addEventListener("click", openLetter);
    closeBtn.addEventListener("click", closeLetter);
    printBtn.addEventListener("click", () => window.print());
  }

  /* --------------------------------------------------------------------------
     PAGE 7: THE FINAL SURPRISE
     -------------------------------------------------------------------------- */
  function setupSurprise() {
    const secretBtn = $("surprise-btn");
    const triggerWrap = $("surprise-trigger-wrap");
    const revealCard = $("surprise-reveal-card");
    const smileBtn = $("send-smile-btn");
    const smileCounter = $("smile-counter");
    let smiles = 0;

    secretBtn.addEventListener("click", () => {
      triggerWrap.style.display = "none";
      revealCard.hidden = false;
      spawnBurst(revealCard, 34, ["#d99ea5", "#b29ec6", "#d4b06b", "#e8bcc2"]);
    });

    smileBtn.addEventListener("click", () => {
      smiles += 1;
      spawnBurst(smileBtn, 20, ["#d99ea5", "#d4b06b", "#b29ec6"]);
      smileCounter.textContent =
        smiles === 1
          ? "1 smile sent straight across the screen ♡"
          : `${smiles} smiles sent — mission very much complete ♡`;
    });
  }

  /* --------------------------------------------------------------------------
     FULLSCREEN CINEMA OVERLAY ("One Last Thing..." on Page 7)
     -------------------------------------------------------------------------- */
  function setupCinemaOverlay() {
    const openBtn = $("cinema-open-btn");
    const overlay = $("cinema-overlay");
    const stage = $("cinema-stage");
    const closeBtn = $("cinema-close-btn");
    const video = $("cinema-video");
    const caption = $("cinema-caption");

    if (!openBtn || !overlay || !video) return;

    let isOpen = false;
    let captionTimer = null;
    let hideTimer = null;
    let prevBodyOverflow = "";

    const clearTimers = () => {
      if (captionTimer) {
        window.clearTimeout(captionTimer);
        captionTimer = null;
      }
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
    };

    const openOverlay = () => {
      if (isOpen) return;
      isOpen = true;
      clearTimers();

      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      if (caption) caption.classList.remove("is-visible");
      overlay.hidden = false;

      // Ensure muted autoplay policy compliance on mobile & desktop
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;

      try {
        video.currentTime = 0;
      } catch (_) {
        // Video metadata may still be loading; playback starts at 0.
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Silently ignore if browser blocks programmatic play
        });
      }

      // Trigger smooth opacity fade-in on next frame
      const triggerFadeIn = () => overlay.classList.add("is-open");
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(() => window.requestAnimationFrame(triggerFadeIn));
      } else {
        triggerFadeIn();
      }

      if (closeBtn) closeBtn.focus({ preventScroll: true });

      if (caption) {
        captionTimer = window.setTimeout(() => {
          if (isOpen) caption.classList.add("is-visible");
        }, 1500);
      }
    };

    const closeOverlay = () => {
      if (!isOpen) return;
      isOpen = false;
      clearTimers();

      if (caption) caption.classList.remove("is-visible");
      overlay.classList.remove("is-open");
      document.body.style.overflow = prevBodyOverflow;

      hideTimer = window.setTimeout(() => {
        if (!isOpen) {
          video.pause();
          overlay.hidden = true;
          try {
            video.currentTime = 0;
          } catch (_) {
            // Ignore seek errors before metadata load
          }
        }
      }, 450);

      openBtn.focus({ preventScroll: true });
    };

    openBtn.addEventListener("click", openOverlay);
    if (closeBtn) closeBtn.addEventListener("click", closeOverlay);

    // Close when clicking outside the video element (on backdrop or stage margins)
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target === stage) {
        closeOverlay();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        closeOverlay();
      }
    });
  }

  /* --------------------------------------------------------------------------
     SINGLE-INSTANCE MUSIC PLAYER (Synced with the "For You" Letter)
     -------------------------------------------------------------------------- */
  function setupMusicPlayer() {
    const playerEl = $("music-player");
    const playBtn = $("music-play-btn");
    const muteBtn = $("music-mute-btn");
    const vinyl = $("vinyl-disc");
    const playIcon = $("play-state-icon");
    const muteIcon = $("mute-icon");
    const subtitleEl = $("music-subtitle");
    const letterMusicBtn = $("letter-music-btn");
    const letterMusicIcon = $("letter-music-icon");
    const letterMusicLabel = $("letter-music-label");

    // Reuse the single <audio> element from index.html so duplicates cannot happen
    let audio = $("bg-audio");
    const configuredSrc = C.music.src ? C.music.src.trim() : "";

    if (!audio) {
      audio = document.createElement("audio");
      audio.id = "bg-audio";
      audio.preload = "auto";
      audio.loop = true;
      audio.setAttribute("playsinline", "");
      if (playerEl) playerEl.prepend(audio);
    }

    if (configuredSrc) {
      const existingSource = audio.querySelector("source");
      const currentAttrSrc = existingSource
        ? existingSource.getAttribute("src")
        : audio.getAttribute("src");
      if (currentAttrSrc !== configuredSrc) {
        if (existingSource) {
          existingSource.setAttribute("src", configuredSrc);
          existingSource.setAttribute("type", "audio/mpeg");
        } else {
          const srcEl = document.createElement("source");
          srcEl.src = configuredSrc;
          srcEl.type = "audio/mpeg";
          audio.appendChild(srcEl);
        }
        audio.load();
      }
    }

    audio.loop = true;
    audio.volume = 0.65;

    let isMuted = false;
    let hasStartedOnce = false;
    let playPending = false;
    let hasError = false;

    const isActuallyPlaying = () => !audio.paused && !audio.ended;

    const updateUI = () => {
      const playing = isActuallyPlaying();

      if (playerEl) playerEl.classList.toggle("is-playing", playing);
      if (vinyl) vinyl.classList.toggle("is-spinning", playing);
      if (playIcon) playIcon.textContent = playing ? "❚❚" : "▶";
      if (playBtn) {
        playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        playBtn.setAttribute("aria-label", playing ? "Pause music" : hasStartedOnce ? "Resume music" : "Play music");
      }
      if (muteBtn) {
        muteBtn.setAttribute("aria-pressed", isMuted ? "true" : "false");
        muteBtn.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");
      }
      if (muteIcon) muteIcon.textContent = isMuted ? "🔇" : "🔊";

      if (subtitleEl) {
        if (hasError) {
          subtitleEl.textContent = "Unable to load audio file";
        } else if (playing) {
          subtitleEl.textContent = C.music.customSubtitle || "Playing for Rahmaa ♡";
        } else if (hasStartedOnce) {
          subtitleEl.textContent = C.music.pausedSubtitle || "Paused · Tap to resume ♡";
        } else {
          subtitleEl.textContent = C.music.subtitle || "Tap play anytime ♡";
        }
      }

      if (letterMusicBtn) {
        letterMusicBtn.classList.toggle("is-playing", playing);
        letterMusicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        letterMusicBtn.setAttribute(
          "aria-label",
          playing ? "Pause music" : hasStartedOnce ? "Resume music" : "Play music"
        );
      }
      if (letterMusicIcon) letterMusicIcon.textContent = playing ? "❚❚" : "▶";
      if (letterMusicLabel) {
        letterMusicLabel.textContent = playing ? "Pause" : hasStartedOnce ? "Resume" : "Play";
      }
    };

    const seekToStart = () => {
      try {
        audio.currentTime = 0;
      } catch (_) {
        // Metadata may not be ready yet; default playback starts at 0.
      }
    };

    const startPlayback = (fromBeginning) => {
      if (!configuredSrc && !audio.querySelector("source")) return;

      // Prevent duplicate/overlapping playback triggers
      if (playPending || isActuallyPlaying()) {
        updateUI();
        return;
      }

      hasError = false;
      audio.muted = isMuted;

      if (fromBeginning) {
        seekToStart();
      }

      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        playPending = true;
        promise
          .then(() => {
            playPending = false;
            hasStartedOnce = true;
            updateUI();
          })
          .catch(() => {
            playPending = false;
            updateUI();
          });
      } else {
        hasStartedOnce = true;
        updateUI();
      }
    };

    const togglePlayPause = () => {
      if (isActuallyPlaying()) {
        audio.pause();
        updateUI();
      } else {
        startPlayback(false);
      }
    };

    audio.addEventListener("play", () => {
      playPending = false;
      hasStartedOnce = true;
      hasError = false;
      updateUI();
    });
    audio.addEventListener("playing", () => {
      playPending = false;
      updateUI();
    });
    audio.addEventListener("pause", () => {
      playPending = false;
      updateUI();
    });
    audio.addEventListener("ended", () => {
      playPending = false;
      updateUI();
    });
    audio.addEventListener("error", () => {
      hasError = true;
      playPending = false;
      updateUI();
    });

    if (playBtn) {
      playBtn.addEventListener("click", togglePlayPause);
    }
    if (letterMusicBtn) {
      letterMusicBtn.addEventListener("click", togglePlayPause);
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        audio.muted = isMuted;
        updateUI();
      });
    }

    updateUI();

    return {
      playFromStart: () => startPlayback(true),
      pause: () => {
        audio.pause();
        updateUI();
      },
      toggle: togglePlayPause,
      isPlaying: isActuallyPlaying
    };
  }

  /* --------------------------------------------------------------------------
     BOOT EVERYTHING
     -------------------------------------------------------------------------- */
  hydrateContent();
  startAmbientParticles();
  setupEnvelope();
  setupNavigation();
  setupMemories();
  setupReasons();
  setupChudailCorner();
  const musicController = setupMusicPlayer();
  setupLetter(musicController);
  setupSurprise();
  setupCinemaOverlay();
})();
