/* Libris Interactive GitHub Pages Live Demo */
(() => {
  const STORAGE_KEY = "libris_demo_state_v1";

  const SEED_STATE = {
    goalTarget: 24,
    books: [
      {
        id: "b1",
        title: "Dune",
        author: "Frank Herbert",
        isbn: "978-0-441-17271-9",
        genre: "Science Fiction",
        series: "Dune Chronicles #1",
        status: "Finished",
        rating: 5,
        currentPage: 688,
        totalPages: 688,
        color: "#9a4b25",
        height: 218,
        width: 56,
        notes: "Masterpiece of ecological world-building and political tension.",
      },
      {
        id: "b2",
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        isbn: "978-1-4493-7332-0",
        genre: "Technology",
        series: "",
        status: "Currently Reading",
        rating: 5,
        currentPage: 412,
        totalPages: 616,
        color: "#1e4b6e",
        height: 224,
        width: 58,
        notes: "Best systems book ever written on replication, partitioning, and consensus.",
      },
      {
        id: "b3",
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        isbn: "978-0-7564-0474-1",
        genre: "Fantasy",
        series: "The Kingkiller Chronicle #1",
        status: "Finished",
        rating: 5,
        currentPage: 662,
        totalPages: 662,
        color: "#2b5b44",
        height: 215,
        width: 55,
        notes: "Lyrical prose and unforgettable framing device.",
      },
      {
        id: "b4",
        title: "Meditations",
        author: "Marcus Aurelius",
        isbn: "978-0-8129-6825-5",
        genre: "Philosophy & Religion",
        series: "",
        status: "Finished",
        rating: 5,
        currentPage: 254,
        totalPages: 254,
        color: "#4b3b5c",
        height: 185,
        width: 42,
        notes: "Gregory Hays translation — timeless clarity on composure and focus.",
      },
      {
        id: "b5",
        title: "Project Hail Mary",
        author: "Andy Weir",
        isbn: "978-0-593-13520-4",
        genre: "Science Fiction",
        series: "",
        status: "Finished",
        rating: 5,
        currentPage: 496,
        totalPages: 496,
        color: "#b36b19",
        height: 205,
        width: 50,
        notes: "Pure engineering joy wrapped in an interstellar survival thriller.",
      },
      {
        id: "b6",
        title: "The Pragmatic Programmer",
        author: "David Thomas & Andrew Hunt",
        isbn: "978-0-13-595705-9",
        genre: "Technology",
        series: "",
        status: "Finished",
        rating: 5,
        currentPage: 352,
        totalPages: 352,
        color: "#7a2c38",
        height: 196,
        width: 46,
        notes: "Orthogonality, tracer bullets, and pragmatic software craftsmanship.",
      },
      {
        id: "b7",
        title: "Piranesi",
        author: "Susanna Clarke",
        isbn: "978-1-63557-563-7",
        genre: "Fantasy",
        series: "",
        status: "Currently Reading",
        rating: 4,
        currentPage: 164,
        totalPages: 272,
        color: "#355e6b",
        height: 188,
        width: 42,
        notes: "Atmospheric labyrinth of statues and tides.",
      },
      {
        id: "b8",
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        isbn: "978-0-374-53355-7",
        genre: "Psychology",
        series: "",
        status: "Finished",
        rating: 4,
        currentPage: 499,
        totalPages: 499,
        color: "#5c4d3c",
        height: 210,
        width: 52,
        notes: "Essential mental models on System 1 vs. System 2 cognitive biases.",
      },
      {
        id: "b9",
        title: "The Three-Body Problem",
        author: "Cixin Liu",
        isbn: "978-0-7653-8203-0",
        genre: "Science Fiction",
        series: "Remembrance of Earth's Past #1",
        status: "Finished",
        rating: 4,
        currentPage: 400,
        totalPages: 400,
        color: "#223354",
        height: 202,
        width: 48,
        notes: "Hard sci-fi scale that redefines first contact.",
      },
      {
        id: "b10",
        title: "Sapiens",
        author: "Yuval Noah Harari",
        isbn: "978-0-06-231609-7",
        genre: "History",
        series: "",
        status: "Finished",
        rating: 4,
        currentPage: 464,
        totalPages: 464,
        color: "#8c3d2b",
        height: 208,
        width: 50,
        notes: "Sweeping synthesis of cognitive, agricultural, and scientific revolutions.",
      },
      {
        id: "b11",
        title: "The Left Hand of Darkness",
        author: "Ursula K. Le Guin",
        isbn: "978-0-441-47812-5",
        genre: "Science Fiction",
        series: "Hainish Cycle #4",
        status: "Want to Read",
        rating: 0,
        currentPage: 0,
        totalPages: 304,
        color: "#3e4e6e",
        height: 192,
        width: 44,
        notes: "Next on winter sci-fi reading list.",
      },
      {
        id: "b12",
        title: "Deep Work",
        author: "Cal Newport",
        isbn: "978-1-4555-8669-1",
        genre: "Self-Help & Personal Development",
        series: "",
        status: "Want to Read",
        rating: 0,
        currentPage: 0,
        totalPages: 296,
        color: "#2d615c",
        height: 190,
        width: 44,
        notes: "Rules for focused engineering and distraction-free depth.",
      },
    ],
    quotes: [
      {
        id: "q1",
        bookId: "b1",
        text: "I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration.",
        page: 12,
        favorite: true,
      },
      {
        id: "q2",
        bookId: "b4",
        text: "You have power over your mind — not outside events. Realize this, and you will find strength.",
        page: 78,
        favorite: true,
      },
      {
        id: "q3",
        bookId: "b2",
        text: "Reliability means continuing to work correctly, even when things go wrong.",
        page: 6,
        favorite: true,
      },
      {
        id: "q4",
        bookId: "b7",
        text: "The Beauty of the House is immeasurable; its Kindness infinite.",
        page: 19,
        favorite: false,
      },
      {
        id: "q5",
        bookId: "b6",
        text: "Don't live with broken windows. Fix bad designs, wrong decisions, and poor code when you see them.",
        page: 14,
        favorite: true,
      },
    ],
    monthlyPages: [
      { month: "Jul", pages: 620 },
      { month: "Aug", pages: 780 },
      { month: "Sep", pages: 540 },
      { month: "Oct", pages: 910 },
      { month: "Nov", pages: 865 },
    ],
  };

  /* Mirrors lib/validation.ts ISBN-10 / ISBN-13 checksum algorithm */
  function validateISBN(raw) {
    if (!raw || !raw.trim()) return { valid: true, empty: true, message: "Optional" };
    const clean = raw.replace(/[-\s]/g, "");
    if (!/^[\dX]+$/i.test(clean)) return { valid: false, message: "Invalid characters" };
    if (clean.length === 10) {
      let sum = 0;
      for (let i = 0; i < 9; i++) sum += parseInt(clean[i], 10) * (10 - i);
      const last = clean[9].toUpperCase() === "X" ? 10 : parseInt(clean[9], 10);
      if (Number.isNaN(last)) return { valid: false, message: "Invalid ISBN-10" };
      sum += last;
      return sum % 11 === 0
        ? { valid: true, message: "Valid ISBN-10 checksum" }
        : { valid: false, message: "Invalid ISBN-10 checksum" };
    }
    if (clean.length === 13) {
      let sum = 0;
      for (let i = 0; i < 13; i++) sum += parseInt(clean[i], 10) * (i % 2 === 0 ? 1 : 3);
      return sum % 10 === 0
        ? { valid: true, message: "Valid ISBN-13 checksum" }
        : { valid: false, message: "Invalid ISBN-13 checksum" };
    }
    return { valid: false, message: "ISBN must be 10 or 13 digits" };
  }

  /* Mirrors lib/genre-mapper.ts taxonomy rules */
  const GENRE_MAP = {
    "sci-fi": "Science Fiction",
    scifi: "Science Fiction",
    "science fiction": "Science Fiction",
    cyberpunk: "Science Fiction",
    fantasy: "Fantasy",
    "epic fantasy": "Fantasy",
    "high fantasy": "Fantasy",
    mystery: "Mystery & Thriller",
    thriller: "Mystery & Thriller",
    philosophy: "Philosophy & Religion",
    psychology: "Psychology",
    history: "History",
    "computer science": "Technology",
    programming: "Technology",
    technology: "Technology",
    "self-help": "Self-Help & Personal Development",
  };

  function normalizeGenre(raw) {
    if (!raw || !raw.trim()) return "Fiction";
    const cleaned = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (GENRE_MAP[cleaned]) return GENRE_MAP[cleaned];
    const parts = cleaned.split(/[\/,]/).map((p) => p.trim());
    for (let i = parts.length - 1; i >= 0; i--) {
      if (GENRE_MAP[parts[i]]) return GENRE_MAP[parts[i]];
    }
    for (const [k, v] of Object.entries(GENRE_MAP)) {
      if (cleaned.includes(k)) return v;
    }
    return raw.trim().replace(/\b\w/g, (c) => c.toUpperCase());
  }

  const SPINE_COLORS = ["#8b5a2b", "#1e4b6e", "#2b5b44", "#4b3b5c", "#7a2c38", "#355e6b", "#9a4b25", "#2d615c"];

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      /* ignore */
    }
    return structuredClone(SEED_STATE);
  }

  let state = loadState();
  let filterStatus = "all";
  let filterGenre = "all";
  let searchQuery = "";
  let viewMode = "shelf";
  let quotesFavOnly = false;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function coverUrlFor(book) {
    const clean = (book.isbn || "").replace(/[-\s]/g, "");
    return clean ? `https://covers.openlibrary.org/b/isbn/${clean}-M.jpg?default=false` : "";
  }

  function renderAll() {
    renderLibraryKpis();
    renderGenreOptions();
    renderBooks();
    renderAnalytics();
    renderQuotes();
  }

  function renderLibraryKpis() {
    const total = state.books.length;
    const finished = state.books.filter((b) => b.status === "Finished").length;
    const reading = state.books.filter((b) => b.status === "Currently Reading").length;
    const pages = state.books.reduce((acc, b) => acc + (b.currentPage || 0), 0);
    const rated = state.books.filter((b) => b.rating > 0);
    const avg = rated.length ? (rated.reduce((a, b) => a + b.rating, 0) / rated.length).toFixed(2) : "—";

    $("libraryKpis").innerHTML = [
      [total, "Volumes in Library"],
      [finished, "Finished"],
      [reading, "Currently Reading"],
      [pages.toLocaleString(), "Pages Read"],
      [`${avg} ★`, "Average Rating"],
    ]
      .map(([v, l]) => `<div class="kpi-card"><div class="kpi-val">${v}</div><div class="kpi-lbl">${l}</div></div>`)
      .join("");
  }

  function renderGenreOptions() {
    const genres = [...new Set(state.books.map((b) => b.genre))].sort();
    const sel = $("genreFilter");
    const prev = filterGenre;
    sel.innerHTML = `<option value="all">All Genres (${genres.length})</option>` +
      genres.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("");
    sel.value = genres.includes(prev) ? prev : "all";
  }

  function getFilteredBooks() {
    const q = searchQuery.trim().toLowerCase();
    return state.books.filter((b) => {
      if (filterStatus !== "all" && b.status !== filterStatus) return false;
      if (filterGenre !== "all" && b.genre !== filterGenre) return false;
      if (q) {
        const hay = `${b.title} ${b.author} ${b.genre} ${b.series || ""} ${b.isbn || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderBooks() {
    const books = getFilteredBooks();
    $("shelfCount").textContent = `${books.length} of ${state.books.length} volumes`;

    // Shelf view (rows of 8 spines)
    const rowsEl = $("shelfRows");
    if (books.length === 0) {
      rowsEl.innerHTML = `<p class="muted" style="padding:20px 0">No books match your filters.</p>`;
    } else {
      const perShelf = 8;
      const chunks = [];
      for (let i = 0; i < books.length; i += perShelf) chunks.push(books.slice(i, i + perShelf));
      rowsEl.innerHTML = chunks
        .map(
          (row) => `
          <div class="shelf-unit">
            <div class="shelf-books">
              ${row
                .map((b) => {
                  const pct = b.totalPages ? Math.round((b.currentPage / b.totalPages) * 100) : 0;
                  return `
                    <button class="spine" data-book-id="${esc(b.id)}"
                      style="background:${esc(b.color)};height:${b.height || 200}px;width:${b.width || 48}px;"
                      title="${esc(b.title)} — ${esc(b.author)} (${pct}%)">
                      <span class="spine-dot" style="opacity:${b.status === "Finished" ? 1 : 0.35}"></span>
                      <span class="spine-title">${esc(b.title)}</span>
                      <span class="spine-author">${esc(b.author.split(" ").slice(-1)[0])}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            <div class="shelf-plank"></div>
          </div>
        `
        )
        .join("");
    }

    // Grid view
    const gridEl = $("gridView");
    gridEl.innerHTML = books
      .map((b) => {
        const pct = b.totalPages ? Math.min(100, Math.round((b.currentPage / b.totalPages) * 100)) : 0;
        const statusKey = b.status.split(" ")[0];
        const cover = coverUrlFor(b);
        return `
          <article class="book-card" data-book-id="${esc(b.id)}">
            <div class="book-cover" style="background:${esc(b.color)}">
              ${cover ? `<img src="${esc(cover)}" alt="${esc(b.title)}" loading="lazy" onerror="this.remove()" />` : ""}
              <div class="book-cover-fallback">${esc(b.title)}</div>
            </div>
            <div class="book-card-body">
              <span class="status-tag status-${statusKey}">${esc(b.status)}</span>
              <div class="book-card-title">${esc(b.title)}</div>
              <div class="book-card-author">${esc(b.author)} · ${esc(b.genre)}</div>
              <div class="stars">${"★".repeat(b.rating)}${"☆".repeat(5 - b.rating)}</div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="muted" style="font-size:11.5px">${b.currentPage} / ${b.totalPages} pages (${pct}%)</div>
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll("[data-book-id]").forEach((el) => {
      el.addEventListener("click", () => openBookDetail(el.dataset.bookId));
    });
  }

  function openBookDetail(bookId) {
    const b = state.books.find((x) => x.id === bookId);
    if (!b) return;
    const bookQuotes = state.quotes.filter((q) => q.bookId === b.id);
    const pct = b.totalPages ? Math.min(100, Math.round((b.currentPage / b.totalPages) * 100)) : 0;
    const cover = coverUrlFor(b);

    $("detailContent").innerHTML = `
      <div class="detail-grid">
        <div class="detail-cover" style="background:${esc(b.color)}">
          ${cover ? `<img src="${esc(cover)}" alt="${esc(b.title)}" onerror="this.remove()" />` : ""}
          <div style="position:relative;z-index:1;font-family:'Playfair Display',serif;font-weight:700">${esc(b.title)}</div>
        </div>
        <div>
          <div class="kicker">${esc(b.genre)}${b.series ? ` · ${esc(b.series)}` : ""}</div>
          <h2 style="margin:4px 0 2px">${esc(b.title)}</h2>
          <div class="muted" style="margin-bottom:12px">${esc(b.author)}${b.isbn ? ` · ISBN ${esc(b.isbn)}` : ""}</div>

          <div class="field-row" style="margin-bottom:10px">
            <div class="field">
              <label>Status</label>
              <select id="editStatus">
                ${["Want to Read", "Currently Reading", "Finished"]
                  .map((s) => `<option value="${s}" ${b.status === s ? "selected" : ""}>${s}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label>Rating</label>
              <div class="star-picker" id="starPicker">
                ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}">${n <= b.rating ? "★" : "☆"}</button>`).join("")}
              </div>
            </div>
          </div>

          <div class="field" style="margin-bottom:10px">
            <label>Reading Progress: <span id="progLabel">${b.currentPage} / ${b.totalPages} pages (${pct}%)</span></label>
            <input id="editPageRange" type="range" min="0" max="${b.totalPages}" value="${b.currentPage}" />
          </div>

          <div class="field" style="margin-bottom:12px">
            <label>Personal Notes</label>
            <textarea id="editNotes" rows="2">${esc(b.notes || "")}</textarea>
          </div>
        </div>
      </div>

      <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
        <div class="kicker" style="margin-bottom:8px">Quotes (${bookQuotes.length})</div>
        ${bookQuotes.map((q) => `<div style="font-style:italic;margin-bottom:6px;font-size:13.5px">“${esc(q.text)}” <span class="muted">(p. ${q.page || "—"})</span></div>`).join("") || `<div class="muted" style="margin-bottom:8px">No quotes saved yet.</div>`}
        <form id="quickQuoteForm" style="display:flex;gap:8px;margin-top:10px">
          <input id="quickQuoteText" placeholder="Add a quote from this book..." style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--ink)" required />
          <input id="quickQuotePage" type="number" min="1" placeholder="Page" style="width:74px;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--ink)" />
          <button type="submit" class="btn-primary">Add Quote</button>
        </form>
      </div>
    `;

    $("editStatus").addEventListener("change", (e) => {
      b.status = e.target.value;
      if (b.status === "Finished") b.currentPage = b.totalPages;
      saveState();
      renderAll();
      openBookDetail(b.id);
    });

    $("starPicker").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        b.rating = Number(btn.dataset.star);
        saveState();
        renderAll();
        openBookDetail(b.id);
      });
    });

    $("editPageRange").addEventListener("input", (e) => {
      b.currentPage = Number(e.target.value);
      b.status = b.currentPage === 0 ? "Want to Read" : b.currentPage >= b.totalPages ? "Finished" : "Currently Reading";
      const p = b.totalPages ? Math.round((b.currentPage / b.totalPages) * 100) : 0;
      $("progLabel").textContent = `${b.currentPage} / ${b.totalPages} pages (${p}%)`;
      saveState();
      renderAll();
    });

    $("editNotes").addEventListener("change", (e) => {
      b.notes = e.target.value;
      saveState();
    });

    $("quickQuoteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = $("quickQuoteText").value.trim();
      const page = Number($("quickQuotePage").value) || null;
      if (!text) return;
      state.quotes.unshift({ id: `q_${Date.now()}`, bookId: b.id, text, page, favorite: false });
      saveState();
      renderAll();
      openBookDetail(b.id);
    });

    $("detailModal").classList.remove("hidden");
  }

  function renderAnalytics() {
    const finished = state.books.filter((b) => b.status === "Finished").length;
    const target = state.goalTarget || 24;
    const pct = Math.min(100, Math.round((finished / target) * 100));
    $("goalHeadline").textContent = `${finished} / ${target} books finished`;
    $("goalTargetInput").value = target;
    $("goalBar").style.width = `${pct}%`;
    $("goalSubtext").textContent = `${pct}% of your annual reading goal achieved · ${Math.max(0, target - finished)} remaining.`;

    const totalPages = state.books.reduce((a, b) => a + (b.currentPage || 0), 0);
    $("momentumStats").innerHTML = [
      ["14 days", "Active Streak"],
      ["42 p/hr", "Avg Reading Speed"],
      [totalPages.toLocaleString(), "Total Pages Logged"],
      [`${state.quotes.length}`, "Saved Quotes"],
    ]
      .map(([v, l]) => `<div class="momentum-box"><div class="momentum-val">${v}</div><div class="momentum-lbl">${l}</div></div>`)
      .join("");

    const counts = {};
    state.books.forEach((b) => { counts[b.genre] = (counts[b.genre] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const maxC = sorted[0]?.[1] || 1;
    $("genreBars").innerHTML = sorted
      .map(
        ([g, c]) => `
        <div class="bar-row">
          <span>${esc(g)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.round((c / maxC) * 100)}%"></div></div>
          <span style="font-family:'JetBrains Mono',monospace;text-align:right">${c}</span>
        </div>
      `
      )
      .join("");

    const maxP = Math.max(...state.monthlyPages.map((m) => m.pages), 1);
    $("monthlyChart").innerHTML = state.monthlyPages
      .map(
        (m) => `
        <div class="month-col">
          <span class="month-val">${m.pages}</span>
          <div class="month-bar" style="height:${Math.round((m.pages / maxP) * 130)}px"></div>
          <span class="month-lbl">${esc(m.month)}</span>
        </div>
      `
      )
      .join("");
  }

  function renderQuotes() {
    const items = quotesFavOnly ? state.quotes.filter((q) => q.favorite) : state.quotes;
    $("quotesGrid").innerHTML = items
      .map((q) => {
        const book = state.books.find((b) => b.id === q.bookId);
        return `
          <div class="card quote-card">
            <div class="quote-text">“${esc(q.text)}”</div>
            <div class="quote-foot">
              <span><strong>${esc(book?.title || "Unknown")}</strong> · ${esc(book?.author || "")}${q.page ? ` · p. ${q.page}` : ""}</span>
              <button class="fav-btn" data-fav-quote="${esc(q.id)}" title="Toggle favorite">${q.favorite ? "★" : "☆"}</button>
            </div>
          </div>
        `;
      })
      .join("");

    document.querySelectorAll("[data-fav-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = state.quotes.find((x) => x.id === btn.dataset.favQuote);
        if (q) {
          q.favorite = !q.favorite;
          saveState();
          renderQuotes();
        }
      });
    });
  }

  /* EVENT WIRING */
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  });

  document.querySelectorAll("#statusFilters .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      filterStatus = pill.dataset.status;
      document.querySelectorAll("#statusFilters .pill").forEach((p) => p.classList.toggle("active", p === pill));
      renderBooks();
    });
  });

  $("genreFilter").addEventListener("change", (e) => {
    filterGenre = e.target.value;
    renderBooks();
  });

  $("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderBooks();
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      viewMode = btn.dataset.view;
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.toggle("active", b === btn));
      $("shelfView").classList.toggle("hidden", viewMode !== "shelf");
      $("gridView").classList.toggle("hidden", viewMode !== "grid");
    });
  });

  $("goalTargetInput").addEventListener("change", (e) => {
    state.goalTarget = Math.max(1, Number(e.target.value) || 24);
    saveState();
    renderAnalytics();
  });

  $("quotesAllBtn").addEventListener("click", () => {
    quotesFavOnly = false;
    $("quotesAllBtn").classList.add("active");
    $("quotesFavBtn").classList.remove("active");
    renderQuotes();
  });

  $("quotesFavBtn").addEventListener("click", () => {
    quotesFavOnly = true;
    $("quotesFavBtn").classList.add("active");
    $("quotesAllBtn").classList.remove("active");
    renderQuotes();
  });

  $("themeToggle").addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("libris-demo-theme", next);
  });

  const savedTheme = localStorage.getItem("libris-demo-theme");
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

  $("openAddBookBtn").addEventListener("click", () => $("addBookModal").classList.remove("hidden"));

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => $(el.dataset.close).classList.add("hidden"));
  });

  $("newIsbn").addEventListener("input", (e) => {
    const res = validateISBN(e.target.value);
    const hint = $("isbnHint");
    hint.textContent = res.message;
    hint.className = `field-hint ${res.empty ? "" : res.valid ? "ok" : "err"}`;
  });

  $("newGenre").addEventListener("input", (e) => {
    const v = e.target.value.trim();
    const hint = $("genreHint");
    if (!v) {
      hint.textContent = "Maps noisy API strings to standard Libris categories";
      hint.className = "field-hint";
    } else {
      hint.textContent = `Normalized category → ${normalizeGenre(v)}`;
      hint.className = "field-hint ok";
    }
  });

  $("addBookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const isbn = $("newIsbn").value.trim();
    const check = validateISBN(isbn);
    if (!check.valid) {
      $("isbnHint").textContent = check.message;
      $("isbnHint").className = "field-hint err";
      return;
    }
    const status = $("newStatus").value;
    const totalPages = Math.max(1, Number($("newPages").value) || 300);
    const newBook = {
      id: `b_${Date.now()}`,
      title: $("newTitle").value.trim(),
      author: $("newAuthor").value.trim(),
      isbn,
      genre: normalizeGenre($("newGenre").value),
      series: "",
      status,
      rating: status === "Finished" ? 4 : 0,
      currentPage: status === "Finished" ? totalPages : status === "Currently Reading" ? Math.round(totalPages * 0.25) : 0,
      totalPages,
      color: SPINE_COLORS[state.books.length % SPINE_COLORS.length],
      height: 190 + (state.books.length % 4) * 8,
      width: 46 + (state.books.length % 3) * 4,
      notes: $("newNotes").value.trim(),
    };
    state.books.unshift(newBook);
    saveState();
    renderAll();
    $("addBookForm").reset();
    $("isbnHint").textContent = "Optional — validated with live ISBN-10/13 checksum";
    $("isbnHint").className = "field-hint";
    $("genreHint").textContent = "Maps noisy API strings to standard Libris categories";
    $("genreHint").className = "field-hint";
    $("addBookModal").classList.add("hidden");
  });

  $("resetDemoBtn").addEventListener("click", () => {
    state = structuredClone(SEED_STATE);
    saveState();
    renderAll();
  });

  renderAll();
})();
