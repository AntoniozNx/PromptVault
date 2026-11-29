/* PromptVault Cloud Web & PWA v2.1 — 100% compatible with Windows .EXE Firebase schema */
(function () {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyB-HGviKCrh4Xe9Lv8s7771CR-Q7-z3Kjg',
    authDomain: 'promptvault-7ea3a.firebaseapp.com',
    databaseURL: 'https://promptvault-7ea3a-default-rtdb.firebaseio.com',
    projectId: 'promptvault-7ea3a',
    storageBucket: 'promptvault-7ea3a.firebasestorage.app',
    messagingSenderId: '953133318477',
    appId: '1:953133318477:web:e9ce40c07c902513937704'
  };

  const PRESET_ICONS = ['🎓', '✍️', '🤖', '💻', '💡', '📚', '🎯', '📊', '🎨', '🧠', '📝', '🔧', '🌍', '🚀', '📌', '⚡'];
  const PRESET_COLORS = ['#6366F1', '#10B981', '#8B5CF6', '#06B6D4', '#F59E0B', '#EC4899', '#EF4444', '#3B82F6'];
  const ROLE_PRESETS = [
    'Profesor universitar răbdător',
    'Copywriter & Redactor Senior',
    'Inginer Software Senior',
    'Mentor de învățare rapidă',
    'Consultant de Business & Strategie',
    'Traducător și Lingvist nativ'
  ];

  const PRO_TEMPLATES = [
    {
      Category: 'De învățat', Icon: '🎓', ColorHex: '#6366F1', TargetAi: 'ChatGPT',
      Title: 'Principiul Pareto 80/20 — Învață rapid esențialul',
      Tags: 'pareto, studiu, rapid, examen',
      Content: 'Vreau să învăț eficient domeniul „[subiect]”.\nAplică Principiul Pareto (80/20): identifică acele 20% dintre conceptele fundamentale care îmi vor oferi 80% din înțelegerea practică a materiei.\nPentru fiecare concept esențial:\n1. Explică-l clar în 2-3 fraze\n2. Arată de ce este vital\n3. Dă-mi un exemplu concret.'
    },
    {
      Category: 'De învățat', Icon: '🎓', ColorHex: '#6366F1', TargetAi: 'Claude',
      Title: 'Generator de Quiz & Flashcards pentru Examen',
      Tags: 'examen, quiz, flashcards, verificare',
      Content: 'Pe baza materiei / subiectului „[materie_sau_lectie]”, pregătește o sesiune de testare activă la nivel [nivel]:\n1. Creează 8 întrebări grilă cu 4 variante (de dificultate progresivă), dar pune răspunsurile corecte și explicațiile abia la finalul mesajului.\n2. Creează 5 Flashcards în format Întrebare -> Răspuns memorabil pentru recapitulare rapidă.'
    },
    {
      Category: 'De învățat', Icon: '🎓', ColorHex: '#6366F1', TargetAi: 'ChatGPT',
      Title: 'Partener de conversație pentru limbi străine',
      Tags: 'limbi-straine, engleza, conversatie',
      Content: 'Acționează ca un profesor nativ și prietenos de limba [limba] (nivelul meu actual este [nivel]).\nHai să purtăm un dialog natural despre tema „[tema_conversatiei]”.\nLa fiecare mesaj al meu:\n1. Corectează blând eventualele greșeli gramaticale sau de vocabular (explicând scurt în română de ce).\n2. Sugerează o expresie mai naturală folosită de vorbitorii nativi.\n3. Continuă conversația cu o întrebare deschisă.'
    },
    {
      Category: 'De învățat', Icon: '🎓', ColorHex: '#6366F1', TargetAi: 'Gemini',
      Title: 'Sinteză de curs / capitol în idei acționabile',
      Tags: 'rezumat, carte, curs, notite',
      Content: 'Analizează și sintetizează următorul text / capitol despre „[titlu_sau_subiect]”:\n- Ideea centrală într-o singură frază\n- Cele mai importante 5-7 concepte explicate clar\n- Termeni cheie și definițiile lor pe scurt\n- Cum pot aplica concret aceste informații.\n\nText / Notițe:\n[lipeste_textul_aici]'
    },
    {
      Category: 'De scris', Icon: '✍️', ColorHex: '#10B981', TargetAi: 'Claude',
      Title: 'Email Profesional Clar, Politicos și Convingător',
      Tags: 'email, comunicare, business',
      Content: 'Scrie un email în limba [limba] adresat către [destinatar] având ca scop: „[scopul_emailului]”.\nTonul trebuie să fie [ton] (ex: profesionist dar cald, ferm, diplomat).\nInclude:\n- 3 variante atractive pentru linia de Subiect (Subject)\n- Corpul emailului structurat aerisit, concis și ușor de citit\n- Un îndemn clar la final (următorul pas).'
    },
    {
      Category: 'De scris', Icon: '✍️', ColorHex: '#10B981', TargetAi: 'Claude',
      Title: 'Eseu / Articol Argumentativ bine documentat',
      Tags: 'eseu, articol, argumentare, scoala',
      Content: 'Ajută-mă să redactez un eseu / articol solid pe tema „[tema_eseului]”, având aproximativ [numar_cuvinte] cuvinte.\nRespectă următoarea structură:\n1. Introducere captivantă + formularea clară a tezei\n2. Trei argumente puternice susținute de exemple reale și explicații logice\n3. Abordarea unui contra-argument și nuanțarea lui obiectivă\n4. Concluzie memorabilă care sintetizează perspectiva.'
    },
    {
      Category: 'De scris', Icon: '✍️', ColorHex: '#10B981', TargetAi: 'ChatGPT',
      Title: 'Editor & Corector Stilistic pentru Texte în Română',
      Tags: 'corectare, gramatica, stil, diacritice',
      Content: 'Verifică și îmbunătățește textul meu de mai jos în limba română (inclusiv diacriticele corecte):\n1. Corectează orice greșeală gramaticală, de punctuație sau exprimare stângace.\n2. Oferă varianta finală curată și fluentă, fără să schimbi vocea mea personală.\n3. Listează pe scurt principalele 3 îmbunătățiri făcute ca să învăț din ele.\n\nText:\n[textul_meu]'
    },
    {
      Category: 'Programare & Tehnic', Icon: '💻', ColorHex: '#06B6D4', TargetAi: 'Claude',
      Title: 'Debugging Expert — Rezolvă eroarea și explică cauza',
      Tags: 'debug, eroare, cod, fix',
      Content: 'Întâmpin următoarea problemă în [limbaj_tehnologie]:\nEroarea / comportamentul neașteptat:\n[eroare]\n\nCodul relevant:\n[cod]\n\nTe rog:\n1. Explică exact cauza rădăcină a problemei.\n2. Oferă codul corectat și complet funcțional.\n3. Spune-mi cum pot preveni acest tip de bug pe viitor.'
    },
    {
      Category: 'Programare & Tehnic', Icon: '💻', ColorHex: '#06B6D4', TargetAi: 'Claude',
      Title: 'Code Review Senior (Performanță, Securitate, Clean Code)',
      Tags: 'code-review, clean-code, refactor',
      Content: 'Fă un Code Review exigent dar constructiv pentru următorul cod scris în [limbaj]:\n[cod]\n\nAnalizează:\n1. Posibile bug-uri sau cazuri limită netratate\n2. Probleme de securitate sau performanță\n3. Lizibilitate și arhitectură (Clean Code)\n4. Rescrie varianta refactorizată optimă.'
    },
    {
      Category: 'AI & Productivitate', Icon: '🤖', ColorHex: '#8B5CF6', TargetAi: 'ChatGPT',
      Title: 'Transformă notițe dezordonate în Plan de Acțiune clar',
      Tags: 'productivitate, organizare, taskuri',
      Content: 'Am următoarele notițe / gânduri nestructurate:\n[notite_brute]\n\nTransformă-le într-un plan organizat:\n1. Obiectivele principale identificate\n2. Lista de sarcini concrete ordonate după prioritate (Urgent / Important)\n3. Următoarele 3 acțiuni imediate pe care să le încep astăzi.'
    },
    {
      Category: 'AI & Productivitate', Icon: '🤖', ColorHex: '#8B5CF6', TargetAi: 'Claude',
      Title: 'Analiză de Decizie Grea (Matrice Pro / Contra / Riscuri)',
      Tags: 'decizii, analiza, strategie',
      Content: 'Trebuie să iau o decizie importantă legată de: „[decizia_ta]”.\nOpțiunile mele sunt: [optiuni].\nAjută-mă să gândesc limpede:\n1. Analizează avantajele și dezavantajele reale pentru fiecare opțiune pe termen scurt și lung.\n2. Evidențiază unghiurile moarte sau riscurile ascunse.\n3. Pune-mi 3 întrebări decisive care mă vor ajuta să aleg varianta potrivită.'
    },
    {
      Category: 'Idei & Brainstorming', Icon: '💡', ColorHex: '#F59E0B', TargetAi: 'ChatGPT',
      Title: 'Simulator de Interviu de Angajare + Feedback',
      Tags: 'interviu, cariera, cv, job',
      Content: 'Vreau să mă pregătesc pentru un interviu pe poziția de „[pozitie_job]” (nivel [senioritate]).\nAcționează ca intervievatorul tehnic și de HR:\n1. Pune-mi pe rând câte o singură întrebare realistă de interviu.\n2. Așteaptă răspunsul meu.\n3. Evaluează răspunsul meu (nota 1-10), arată-mi cum îl pot îmbunătăți (metoda STAR) și treci la următoarea întrebare.'
    }
  ];

  // ==================== UTILITIES ====================
  function makeId() {
    return (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : (Date.now().toString(16) + Math.random().toString(16).slice(2)));
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
           pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  // Matches .NET DateTime.UtcNow.Ticks so Windows .EXE and Web App compare timestamps identically!
  function currentDotNetTicks() {
    return 621355968000000000 + Date.now() * 10000;
  }

  function toArray(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val.filter(Boolean);
    if (typeof val === 'object') return Object.values(val).filter(Boolean);
    return [];
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#6366F1').replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16) || 99;
    const g = parseInt(clean.substring(2, 4), 16) || 102;
    const b = parseInt(clean.substring(4, 6), 16) || 241;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function createStarterData() {
    const now = formatNow();
    return {
      DarkMode: true,
      LastSelectedFilter: 'ALL',
      UpdatedAtUtcTicks: 0,
      Lists: [
        { Id: 'list_invatat', Name: 'De învățat', Icon: '🎓', ColorHex: '#6366F1', SortOrder: 0 },
        { Id: 'list_scris', Name: 'De scris', Icon: '✍️', ColorHex: '#10B981', SortOrder: 1 },
        { Id: 'list_ai', Name: 'AI & Productivitate', Icon: '🤖', ColorHex: '#8B5CF6', SortOrder: 2 },
        { Id: 'list_tech', Name: 'Programare & Tehnic', Icon: '💻', ColorHex: '#06B6D4', SortOrder: 3 },
        { Id: 'list_idei', Name: 'Idei & Brainstorming', Icon: '💡', ColorHex: '#F59E0B', SortOrder: 4 }
      ],
      Prompts: [
        {
          Id: makeId(),
          ListId: 'list_invatat',
          Title: 'Explică un concept greu pe înțelesul meu (Feynman)',
          Content: 'Acționează ca un profesor excelent. Explică-mi subiectul „[subiect]” folosind Tehnica Feynman:\n1. Explică ideea de bază în limbaj simplu, fără jargon inutil.\n2. Oferă o analogie memorabilă din viața de zi cu zi.\n3. Dă-mi 3 exemple practice unde se aplică.\n4. La final, pune-mi 3 întrebări scurte ca să verifici dacă am înțeles corect.',
          Tags: 'studiu, feynman, explicatii',
          Notes: 'Completează variabila [subiect] înainte să copiezi sau să lansezi în AI.',
          TargetAi: 'ChatGPT',
          IsFavorite: true,
          CreatedAt: now,
          UpdatedAt: now,
          CopyCount: 0,
          Versions: []
        },
        {
          Id: makeId(),
          ListId: 'list_scris',
          Title: 'Rescrie și șlefuiește un text păstrând ideea',
          Content: 'Te rog să îmbunătățești textul de mai jos pentru a avea un ton [ton] (ex: profesionist, prietenos, convingător), fraze clare și fluență naturală în limba română.\nPăstrează mesajul original, elimină repetițiile și oferă-mi 2 variante:\n- Varianta 1: Concisă și directă\n- Varianta 2: Mai expresivă și detaliată\n\nTextul meu:\n[text]',
          Tags: 'editare, email, redactare',
          Notes: '',
          TargetAi: 'Claude',
          IsFavorite: true,
          CreatedAt: now,
          UpdatedAt: now,
          CopyCount: 0,
          Versions: []
        }
      ]
    };
  }

  function normalizeAppData(raw) {
    const d = raw && typeof raw === 'object' ? raw : createStarterData();
    d.Lists = toArray(d.Lists).map((l, idx) => ({
      Id: l.Id || makeId(),
      Name: l.Name || 'Listă',
      Icon: l.Icon || '📁',
      ColorHex: l.ColorHex || '#6366F1',
      SortOrder: typeof l.SortOrder === 'number' ? l.SortOrder : idx
    }));
    d.Prompts = toArray(d.Prompts).map((p) => ({
      Id: p.Id || makeId(),
      ListId: p.ListId || '',
      Title: p.Title || '',
      Content: p.Content || '',
      Tags: p.Tags || '',
      Notes: p.Notes || '',
      TargetAi: p.TargetAi || 'Oricare AI',
      IsFavorite: !!p.IsFavorite,
      CreatedAt: p.CreatedAt || formatNow(),
      UpdatedAt: p.UpdatedAt || p.CreatedAt || formatNow(),
      CopyCount: Number(p.CopyCount) || 0,
      Versions: toArray(p.Versions).map((v) => ({
        SavedAt: v.SavedAt || formatNow(),
        Title: v.Title || '',
        Content: v.Content || ''
      }))
    }));
    d.DarkMode = d.DarkMode !== false;
    d.LastSelectedFilter = d.LastSelectedFilter || 'ALL';
    d.UpdatedAtUtcTicks = Number(d.UpdatedAtUtcTicks) || 0;
    return d;
  }

  // ==================== STATE ====================
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth();
  const db = firebase.database();

  let currentUser = null;
  let userDbRef = null;
  let commDbRef = null;
  let lastLocalWriteStamp = 0;

  let data = loadLocalStorage(null);
  let activeFilter = 'ALL';
  let searchQuery = '';
  let sortMode = 0;

  let currentPrompt = null;
  let isCreatingNew = false;
  let isDirty = false;
  let suppressEvents = false;
  let variableValues = {};
  let toastTimer = null;

  let communityItems = [];
  let selectedCommunityItem = null;
  let syncStatusMessage = '';

  const VAR_REGEX = /\[([^\[\]\r\n]{1,36})\]/g;

  function storageKeyFor(uid) {
    return uid ? ('promptvault_user_' + uid) : 'promptvault_guest';
  }

  function loadLocalStorage(uid) {
    try {
      const raw = localStorage.getItem(storageKeyFor(uid));
      if (raw) {
        return normalizeAppData(JSON.parse(raw));
      }
    } catch (e) {}
    const starter = createStarterData();
    saveLocalStorage(uid, starter);
    return starter;
  }

  function saveLocalStorage(uid, appData) {
    try {
      localStorage.setItem(storageKeyFor(uid), JSON.stringify(appData));
    } catch (e) {}
  }

  // ==================== DOM ELEMENTS ====================
  const el = (id) => document.getElementById(id);

  const sidebar = el('sidebar');
  const drawerOverlay = el('drawerOverlay');
  const themeToggleBtn = el('themeToggleBtn');
  const accountHost = el('accountHost');
  const quickFiltersList = el('quickFiltersList');
  const customListsContainer = el('customListsContainer');
  const sidebarStatsText = el('sidebarStatsText');

  const paneTitleText = el('paneTitleText');
  const paneCountText = el('paneCountText');
  const middlePrimaryBtn = el('middlePrimaryBtn');
  const searchInput = el('searchInput');
  const clearSearchBtn = el('clearSearchBtn');
  const sortRowWrap = el('sortRowWrap');
  const sortSelect = el('sortSelect');
  const cardsContainer = el('cardsContainer');

  const personalEditorView = el('personalEditorView');
  const communityDetailView = el('communityDetailView');

  const editorModeBadge = el('editorModeBadge');
  const dirtyStatusText = el('dirtyStatusText');
  const toastPill = el('toastPill');

  const favToggleBtn = el('favToggleBtn');
  const versionsBtn = el('versionsBtn');
  const publishCommBtn = el('publishCommBtn');
  const duplicateBtn = el('duplicateBtn');
  const deletePromptBtn = el('deletePromptBtn');
  const savePromptBtn = el('savePromptBtn');
  const copyPromptBtn = el('copyPromptBtn');

  const titleInput = el('titleInput');
  const listSelect = el('listSelect');
  const targetAiSelect = el('targetAiSelect');
  const tagsInput = el('tagsInput');
  const contentInput = el('contentInput');
  const notesInput = el('notesInput');
  const statsCounterText = el('statsCounterText');
  const variablesCard = el('variablesCard');
  const variablesGrid = el('variablesGrid');
  const nativeShareBtn = el('nativeShareBtn');

  const modalBackdrop = el('modalBackdrop');
  const modalBox = el('modalBox');
  const modalTitle = el('modalTitle');
  const modalBody = el('modalBody');
  const modalFooter = el('modalFooter');

  if (navigator.share) {
    nativeShareBtn.style.display = 'inline-flex';
  }

  // ==================== THEME & RESPONSIVE ====================
  function applyTheme(dark) {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeToggleBtn.textContent = dark ? '☀' : '☾';
    themeToggleBtn.style.color = dark ? 'var(--gold)' : 'var(--accent)';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0b1120' : '#f8fafc');
  }

  function setMobileScreen(view) {
    document.body.setAttribute('data-mobile-view', view);
  }

  function toggleDrawer(open) {
    if (open) {
      sidebar.classList.add('drawer-open');
      drawerOverlay.classList.add('open');
    } else {
      sidebar.classList.remove('drawer-open');
      drawerOverlay.classList.remove('open');
    }
  }

  // ==================== FIREBASE AUTH & REAL-TIME SYNC ====================
  async function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      await auth.signInWithPopup(provider);
    } catch (err) {
      if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment')) {
        await auth.signInWithRedirect(provider);
      } else if (err && err.code !== 'auth/popup-closed-by-user') {
        showInfoModal('Eroare la autentificare Google', err.message || String(err));
      }
    }
  }

  auth.onAuthStateChanged((user) => {
    if (userDbRef) {
      userDbRef.off();
      userDbRef = null;
    }

    currentUser = user || null;

    if (!currentUser) {
      syncStatusMessage = '';
      data = loadLocalStorage(null);
      activeFilter = data.LastSelectedFilter || 'ALL';
      currentPrompt = null;
      isCreatingNew = false;
      isDirty = false;
      applyTheme(data.DarkMode);
      refreshAllUI(true);
      return;
    }

    // Load cached data for this UID immediately, then attach real-time Firebase listener!
    syncStatusMessage = '🔄 Se sincronizează...';
    data = loadLocalStorage(currentUser.uid);
    applyTheme(data.DarkMode);
    refreshAllUI(true);

    userDbRef = db.ref('users/' + currentUser.uid);
    userDbRef.on('value', (snapshot) => {
      const val = snapshot.val();
      if (!val) {
        // Brand-new Google account in Firebase: initialize private vault in Cloud!
        syncStatusMessage = '☁️ Cloud activ ✓';
        pushDataToCloud();
        renderAccountCard();
        return;
      }

      // Avoid overwriting active typing echo within 1.2s of our own save
      if (Date.now() - lastLocalWriteStamp < 1200) {
        syncStatusMessage = '☁️ Sincronizat în timp real ✓';
        renderAccountCard();
        return;
      }

      const incoming = normalizeAppData(val);
      const selectedId = currentPrompt ? currentPrompt.Id : null;

      data = incoming;
      saveLocalStorage(currentUser.uid, data);
      applyTheme(data.DarkMode);

      if (!isDirty) {
        if (selectedId) {
          const updatedMatch = data.Prompts.find((p) => p.Id === selectedId);
          if (updatedMatch) loadPromptIntoEditor(updatedMatch);
        }
        refreshAllUI(!currentPrompt && !isCreatingNew);
      } else {
        refreshSidebar();
        refreshListDropdown();
      }

      syncStatusMessage = '☁️ Sincronizat în timp real ✓';
      renderAccountCard();
    }, (err) => {
      syncStatusMessage = '⚠️ Offline (salvat local)';
      renderAccountCard();
      console.warn('Firebase sync warning:', err);
    });

    attachCommunityListener();
  });

  function attachCommunityListener() {
    if (commDbRef) commDbRef.off();
    if (!currentUser) return;

    commDbRef = db.ref('community_prompts');
    commDbRef.on('value', (snap) => {
      const raw = snap.val();
      if (!raw) {
        communityItems = [];
      } else {
        communityItems = Object.entries(raw).map(([k, v]) => ({
          Id: (v && v.Id) || k,
          AuthorUid: (v && v.AuthorUid) || '',
          AuthorName: (v && v.AuthorName) || 'Utilizator',
          Title: (v && v.Title) || '',
          Content: (v && v.Content) || '',
          Category: (v && v.Category) || 'General',
          Tags: (v && v.Tags) || '',
          Likes: Number(v && v.Likes) || 0,
          LikedByUids: toArray(v && v.LikedByUids),
          CreatedAt: (v && v.CreatedAt) || ''
        })).sort((a, b) => (b.Likes - a.Likes) || String(b.CreatedAt).localeCompare(String(a.CreatedAt)));
      }
      refreshSidebar();
      if (activeFilter === 'COMMUNITY') renderCardsList(false);
    });
  }

  function persistData() {
    data.UpdatedAtUtcTicks = currentDotNetTicks();
    saveLocalStorage(currentUser ? currentUser.uid : null, data);
    pushDataToCloud();
  }

  function pushDataToCloud() {
    if (!currentUser || !userDbRef) return;
    lastLocalWriteStamp = Date.now();
    syncStatusMessage = '🔄 Salvare în Cloud...';
    renderAccountCard();

    const cleanPayload = JSON.parse(JSON.stringify(data));
    userDbRef.set(cleanPayload)
      .then(() => {
        syncStatusMessage = '☁️ Sincronizat în timp real ✓';
        renderAccountCard();
      })
      .catch(() => {
        syncStatusMessage = '⚠️ Salvat local (Offline)';
        renderAccountCard();
      });
  }

  // ==================== RENDER SIDEBAR & ACCOUNT ====================
  function renderAccountCard() {
    if (!currentUser) {
      accountHost.innerHTML = `
        <div class="account-card-guest">
          <h4>☁️ Sincronizare Multi-Device</h4>
          <p>Conectează-te cu Google ca să îți accesezi aceleași liste și prompt-uri de pe PC, MacBook, iPhone sau Android.</p>
          <button id="loginGoogleBtn" class="btn google-btn-inline btn-block">
            <svg width="16" height="16" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            <span>Conectează-te cu Google</span>
          </button>
        </div>
      `;
      const btn = el('loginGoogleBtn');
      if (btn) btn.addEventListener('click', signInWithGoogle);
      return;
    }

    const dispName = currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'Cont Google');
    const initial = dispName.charAt(0).toUpperCase();
    const avatarInner = currentUser.photoURL
      ? `<img src="${escapeHtml(currentUser.photoURL)}" alt="" referrerpolicy="no-referrer"/>`
      : escapeHtml(initial);

    accountHost.innerHTML = `
      <div class="account-card-user">
        <div class="user-row">
          <div class="user-avatar">${avatarInner}</div>
          <div class="user-meta">
            <div class="user-name">${escapeHtml(dispName)}</div>
            <div class="user-email">${escapeHtml(currentUser.email || '')}</div>
          </div>
        </div>
        <div class="sync-bar">
          <span class="sync-status">${escapeHtml(syncStatusMessage || '☁️ Cloud sincronizat ✓')}</span>
          <button id="signOutBtn" class="btn btn-ghost btn-sm">Ieșire</button>
        </div>
      </div>
    `;
    const outBtn = el('signOutBtn');
    if (outBtn) {
      outBtn.addEventListener('click', () => {
        showConfirmModal(
          'Deconectare cont Google',
          'Prompt-urile tale rămân salvate în siguranță în Cloud. Vrei să te deconectezi de pe acest browser?',
          'Deconectează-mă',
          false,
          () => auth.signOut()
        );
      });
    }
  }

  function refreshSidebar() {
    const total = data.Prompts.length;
    const favs = data.Prompts.filter((p) => p.IsFavorite).length;

    quickFiltersList.innerHTML = '';
    quickFiltersList.appendChild(buildNavRow('ALL', '📋', 'Toate prompt-urile', '#6366F1', total, null));
    quickFiltersList.appendChild(buildNavRow('FAV', '⭐', 'Favorite', '#F59E0B', favs, null));
    quickFiltersList.appendChild(buildNavRow('COMMUNITY', '🌐', 'Comunitate Cloud', '#10B981', communityItems.length, null));

    customListsContainer.innerHTML = '';
    const sortedLists = [...data.Lists].sort((a, b) => a.SortOrder - b.SortOrder);
    sortedLists.forEach((list) => {
      const cnt = data.Prompts.filter((p) => p.ListId === list.Id).length;
      customListsContainer.appendChild(buildNavRow(list.Id, list.Icon, list.Name, list.ColorHex, cnt, list));
    });

    sidebarStatsText.textContent = `${data.Lists.length} liste · ${total} prompt-uri personale`;
    updateMobileTabHighlight();
  }

  function buildNavRow(key, icon, label, colorHex, count, customList) {
    const div = document.createElement('div');
    div.className = 'nav-row' + (activeFilter === key ? ' active' : '');
    div.style.setProperty('--row-color', colorHex);

    let actionsHtml = '';
    if (customList) {
      actionsHtml = `
        <div class="nav-actions">
          <button class="btn btn-ghost btn-sm edit-list-btn" title="Editează lista">✎</button>
          <button class="btn btn-ghost btn-sm del-list-btn" title="Șterge lista">🗑</button>
        </div>
      `;
    }

    const showBadge = key !== 'COMMUNITY' || count > 0;
    div.innerHTML = `
      <span class="nav-indicator"></span>
      <span class="nav-icon" style="color:${escapeHtml(colorHex)}">${escapeHtml(icon)}</span>
      <span class="nav-label">${escapeHtml(label)}</span>
      ${actionsHtml}
      ${showBadge ? `<span class="nav-badge">${count}</span>` : ''}
    `;

    if (customList) {
      div.querySelector('.edit-list-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openListModal(customList);
      });
      div.querySelector('.del-list-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        confirmDeleteList(customList);
      });
    }

    div.addEventListener('click', () => {
      selectFilter(key);
      toggleDrawer(false);
      setMobileScreen('list');
    });

    return div;
  }

  function selectFilter(key) {
    flushPendingChanges();
    activeFilter = key;
    if (key !== 'COMMUNITY') {
      data.LastSelectedFilter = key;
      saveLocalStorage(currentUser ? currentUser.uid : null, data);
    }
    updateRightPaneMode();
    refreshSidebar();
    renderCardsList(true);
  }

  function updateRightPaneMode() {
    const isComm = activeFilter === 'COMMUNITY';
    personalEditorView.style.display = isComm ? 'none' : 'flex';
    communityDetailView.style.display = isComm ? 'flex' : 'none';
    sortRowWrap.style.display = isComm ? 'none' : 'flex';
    middlePrimaryBtn.textContent = isComm ? '🔄 Reîncarcă' : '+ Prompt Nou';
  }

  function refreshListDropdown() {
    const prevVal = listSelect.value;
    listSelect.innerHTML = '';
    const sortedLists = [...data.Lists].sort((a, b) => a.SortOrder - b.SortOrder);
    sortedLists.forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.Id;
      opt.textContent = `${l.Icon}  ${l.Name}`;
      listSelect.appendChild(opt);
    });
    if (sortedLists.some((l) => l.Id === prevVal)) {
      listSelect.value = prevVal;
    } else if (sortedLists.length > 0) {
      listSelect.value = sortedLists[0].Id;
    }
  }

  // ==================== MIDDLE CARDS LIST ====================
  function getFilteredPrompts() {
    let arr = [...data.Prompts];
    if (activeFilter === 'FAV') {
      arr = arr.filter((p) => p.IsFavorite);
    } else if (activeFilter !== 'ALL' && activeFilter !== 'COMMUNITY') {
      arr = arr.filter((p) => p.ListId === activeFilter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const tq = q.startsWith('#') ? q.slice(1) : q;
      arr = arr.filter((p) =>
        (p.Title || '').toLowerCase().includes(q) ||
        (p.Content || '').toLowerCase().includes(q) ||
        (p.Tags || '').toLowerCase().includes(tq) ||
        (p.Notes || '').toLowerCase().includes(q)
      );
    }

    if (sortMode === 1) {
      arr.sort((a, b) => String(b.UpdatedAt).localeCompare(String(a.UpdatedAt)));
    } else if (sortMode === 2) {
      arr.sort((a, b) => String(a.Title).localeCompare(String(b.Title), 'ro'));
    } else if (sortMode === 3) {
      arr.sort((a, b) => (b.CopyCount - a.CopyCount) || String(b.UpdatedAt).localeCompare(String(a.UpdatedAt)));
    } else {
      arr.sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)));
    }
    return arr;
  }

  function renderCardsList(selectFirstIfNone) {
    if (activeFilter === 'COMMUNITY') {
      renderCommunityCards();
      return;
    }

    if (activeFilter === 'ALL') {
      paneTitleText.textContent = '📋 Toate prompt-urile';
    } else if (activeFilter === 'FAV') {
      paneTitleText.textContent = '⭐ Favorite';
    } else {
      const l = data.Lists.find((x) => x.Id === activeFilter);
      paneTitleText.textContent = l ? `${l.Icon} ${l.Name}` : 'Listă';
    }

    const items = getFilteredPrompts();
    paneCountText.textContent = items.length === 1 ? '1 prompt salvat' : `${items.length} prompt-uri salvate`;
    cardsContainer.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <div class="empty-icon">${searchQuery ? '🔍' : '✨'}</div>
        <h4>${searchQuery ? 'Niciun prompt găsit' : 'Această listă este goală'}</h4>
        <p>${searchQuery ? 'Încearcă alte cuvinte cheie.' : 'Adaugă un prompt nou sau importă unul din 📚 Șabloane!'}</p>
        ${!searchQuery ? '<button class="btn btn-primary" id="emptyCreateBtn">+ Adaugă prompt aici</button>' : ''}
      `;
      cardsContainer.appendChild(empty);
      const b = el('emptyCreateBtn');
      if (b) {
        b.addEventListener('click', () => {
          startNewPrompt(true);
          setMobileScreen('editor');
        });
      }
      if (selectFirstIfNone && !isCreatingNew) startNewPrompt(false);
      return;
    }

    const exists = currentPrompt && items.some((p) => p.Id === currentPrompt.Id);
    if (selectFirstIfNone && !isCreatingNew && !exists) {
      loadPromptIntoEditor(items[0]);
    }

    items.forEach((item) => {
      const isSel = !isCreatingNew && currentPrompt && currentPrompt.Id === item.Id;
      const listObj = data.Lists.find((l) => l.Id === item.ListId);
      const listColor = listObj ? listObj.ColorHex : '#6366F1';

      const card = document.createElement('div');
      card.className = 'prompt-card' + (isSel ? ' selected' : '');

      const tagsPills = (item.Tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 2)
        .map((t) => `<span class="pill pill-tag">#${escapeHtml(t.replace(/^#/, ''))}</span>`)
        .join('');

      const listPill = listObj
        ? `<span class="pill" style="background:${hexToRgba(listColor, data.DarkMode ? 0.18 : 0.12)}; color:${escapeHtml(listColor)};">${escapeHtml(listObj.Icon)} ${escapeHtml(listObj.Name)}</span>`
        : '';

      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${escapeHtml(item.Title || '(Fără titlu)')}</div>
          <button class="star-btn ${item.IsFavorite ? 'fav' : ''}" title="Favorit">${item.IsFavorite ? '★' : '☆'}</button>
        </div>
        <div class="card-preview">${escapeHtml((item.Content || 'Fără conținut...').replace(/\s+/g, ' '))}</div>
        <div class="card-bottom">
          <div class="pills-wrap">${listPill}${tagsPills}</div>
          <button class="btn btn-sm quick-copy-btn">📋 Copiază</button>
        </div>
      `;

      card.querySelector('.star-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        item.IsFavorite = !item.IsFavorite;
        item.UpdatedAt = formatNow();
        persistData();
        if (currentPrompt && currentPrompt.Id === item.Id) updateFavBtnVisual(item.IsFavorite);
        refreshSidebar();
        renderCardsList(false);
      });

      const qc = card.querySelector('.quick-copy-btn');
      qc.addEventListener('click', (e) => {
        e.stopPropagation();
        copyTextToClipboard(item.Content, '✓ Copiat în clipboard!');
        item.CopyCount = (item.CopyCount || 0) + 1;
        persistData();
        qc.textContent = '✓ Copiat!';
        setTimeout(() => { qc.textContent = '📋 Copiază'; }, 1300);
      });

      card.addEventListener('click', () => {
        flushPendingChanges();
        loadPromptIntoEditor(item);
        renderCardsList(false);
        setMobileScreen('editor');
      });

      cardsContainer.appendChild(card);
    });
  }

  // ==================== COMMUNITY VIEW ====================
  function renderCommunityCards() {
    paneTitleText.textContent = '🌐 Comunitate Cloud';
    cardsContainer.innerHTML = '';

    if (!currentUser) {
      paneCountText.textContent = 'Necesită autentificare Google';
      const gate = document.createElement('div');
      gate.className = 'empty-state';
      gate.innerHTML = `
        <div class="empty-icon">☁️</div>
        <h4>Conectează-te la Comunitatea Cloud</h4>
        <p>Autentifică-te cu Google pentru a explora, aprecia și salva prompt-uri publicate de comunitate.</p>
        <button class="btn btn-primary" id="commLoginGateBtn">🔐 Conectează-te cu Google</button>
      `;
      cardsContainer.appendChild(gate);
      el('commLoginGateBtn').addEventListener('click', signInWithGoogle);
      return;
    }

    let filtered = [...communityItems];
    if (searchQuery) {
      const sq = searchQuery.toLowerCase();
      filtered = filtered.filter((c) =>
        c.Title.toLowerCase().includes(sq) ||
        c.Content.toLowerCase().includes(sq) ||
        c.Category.toLowerCase().includes(sq) ||
        c.AuthorName.toLowerCase().includes(sq)
      );
    }

    paneCountText.textContent = `${filtered.length} prompt-uri în Comunitate`;
    if (filtered.length > 0 && (!selectedCommunityItem || !filtered.some((c) => c.Id === selectedCommunityItem.Id))) {
      selectCommunityItem(filtered[0]);
    }

    filtered.forEach((cp) => {
      const isSel = selectedCommunityItem && selectedCommunityItem.Id === cp.Id;
      const card = document.createElement('div');
      card.className = 'prompt-card' + (isSel ? ' selected' : '');
      card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${escapeHtml(cp.Title)}</div>
          <span style="font-size:11.5px; color:var(--accent-text); font-weight:700;">❤️ ${cp.Likes}</span>
        </div>
        <div class="card-preview">${escapeHtml(cp.Content.replace(/\s+/g, ' '))}</div>
        <div class="card-bottom">
          <span class="field-hint">👤 ${escapeHtml(cp.AuthorName)} · ${escapeHtml(cp.Category)}</span>
        </div>
      `;
      card.addEventListener('click', () => {
        selectCommunityItem(cp);
        renderCommunityCards();
        setMobileScreen('editor');
      });
      cardsContainer.appendChild(card);
    });
  }

  function selectCommunityItem(cp) {
    selectedCommunityItem = cp;
    if (!cp) return;
    el('commTitleText').textContent = cp.Title;
    el('commMetaText').textContent = `Publicat de ${cp.AuthorName}  ·  Categorie: ${cp.Category}  ·  ❤️ ${cp.Likes} aprecieri`;
    el('commContentBox').value = cp.Content;

    const liked = currentUser && cp.LikedByUids.includes(currentUser.uid);
    el('commLikeBtn').textContent = liked ? `❤️ Apreciat (${cp.Likes})` : `🤍 Apreciază (${cp.Likes})`;
    el('commDeleteOwnBtn').style.display = (currentUser && cp.AuthorUid === currentUser.uid) ? 'inline-flex' : 'none';
  }

  // ==================== PERSONAL EDITOR LOGIC ====================
  function defaultListId() {
    if (activeFilter !== 'ALL' && activeFilter !== 'FAV' && activeFilter !== 'COMMUNITY') {
      if (data.Lists.some((l) => l.Id === activeFilter)) return activeFilter;
    }
    const sorted = [...data.Lists].sort((a, b) => a.SortOrder - b.SortOrder);
    return sorted.length > 0 ? sorted[0].Id : '';
  }

  function startNewPrompt(focusTitle) {
    if (activeFilter === 'COMMUNITY') {
      activeFilter = 'ALL';
      updateRightPaneMode();
      refreshSidebar();
    }
    flushPendingChanges();

    suppressEvents = true;
    currentPrompt = null;
    isCreatingNew = true;
    isDirty = false;
    variableValues = {};

    titleInput.value = '';
    tagsInput.value = '';
    contentInput.value = '';
    notesInput.value = '';
    targetAiSelect.value = 'Oricare AI';
    refreshListDropdown();
    listSelect.value = defaultListId();
    updateFavBtnVisual(false);

    editorModeBadge.textContent = '✨ Prompt Nou';
    dirtyStatusText.textContent = 'Nesalvat încă';
    duplicateBtn.disabled = true;
    deletePromptBtn.disabled = true;
    versionsBtn.disabled = true;
    versionsBtn.textContent = '🕒 Versiuni';

    updateStatsAndVariables();
    suppressEvents = false;
    renderCardsList(false);
    if (focusTitle) titleInput.focus();
  }

  function loadPromptIntoEditor(item) {
    if (!item) {
      startNewPrompt(false);
      return;
    }
    suppressEvents = true;
    currentPrompt = item;
    isCreatingNew = false;
    isDirty = false;
    variableValues = {};

    titleInput.value = item.Title || '';
    tagsInput.value = item.Tags || '';
    contentInput.value = item.Content || '';
    notesInput.value = item.Notes || '';
    refreshListDropdown();
    if (data.Lists.some((l) => l.Id === item.ListId)) {
      listSelect.value = item.ListId;
    }
    targetAiSelect.value = item.TargetAi || 'Oricare AI';
    updateFavBtnVisual(!!item.IsFavorite);

    editorModeBadge.textContent = 'Editare';
    dirtyStatusText.textContent = 'Salvat ✓';
    duplicateBtn.disabled = false;
    deletePromptBtn.disabled = false;
    versionsBtn.disabled = false;
    const vc = (item.Versions || []).length;
    versionsBtn.textContent = vc > 0 ? `🕒 Versiuni (${vc})` : '🕒 Versiuni';

    updateStatsAndVariables();
    suppressEvents = false;
  }

  function updateFavBtnVisual(isFav) {
    favToggleBtn.dataset.fav = isFav ? '1' : '0';
    favToggleBtn.textContent = isFav ? '★' : '☆';
    favToggleBtn.style.color = isFav ? 'var(--gold)' : 'var(--text-primary)';
  }

  function currentFavFlag() {
    return favToggleBtn.dataset.fav === '1';
  }

  function markDirty() {
    if (suppressEvents) return;
    isDirty = true;
    dirtyStatusText.textContent = '● Nesalvat';
  }

  function pushVersionSnapshotIfChanged(item) {
    const newContent = contentInput.value || '';
    const newTitle = (titleInput.value || '').trim();
    if (item.Content && (item.Content !== newContent || item.Title !== newTitle)) {
      if (!Array.isArray(item.Versions)) item.Versions = [];
      item.Versions.push({
        SavedAt: item.UpdatedAt || formatNow(),
        Title: item.Title || '',
        Content: item.Content
      });
      while (item.Versions.length > 12) item.Versions.shift();
    }
  }

  function applyFieldsToItem(target) {
    let title = (titleInput.value || '').trim();
    const content = contentInput.value || '';
    if (!title) {
      const first = content.replace(/\s+/g, ' ').trim();
      title = first ? (first.length > 48 ? first.slice(0, 48).trim() + '...' : first) : 'Prompt fără titlu';
    }
    target.Title = title;
    target.ListId = listSelect.value || defaultListId();
    target.TargetAi = targetAiSelect.value || 'Oricare AI';
    target.Tags = (tagsInput.value || '').trim();
    target.Content = content;
    target.Notes = (notesInput.value || '').trim();
    target.IsFavorite = currentFavFlag();
    target.UpdatedAt = formatNow();
  }

  function flushPendingChanges() {
    if (!isDirty) return;
    const t = (titleInput.value || '').trim();
    const c = (contentInput.value || '').trim();
    if (isCreatingNew) {
      if (t || c) saveCurrentPrompt(false);
      else isDirty = false;
    } else if (currentPrompt) {
      pushVersionSnapshotIfChanged(currentPrompt);
      applyFieldsToItem(currentPrompt);
      persistData();
      isDirty = false;
      dirtyStatusText.textContent = 'Salvat ✓';
    }
  }

  function saveCurrentPrompt(showFeedback) {
    const rawTitle = (titleInput.value || '').trim();
    const rawContent = (contentInput.value || '').trim();
    if (!rawTitle && !rawContent) {
      showToast('Completează titlul sau textul prompt-ului!');
      titleInput.focus();
      return;
    }

    if (data.Lists.length === 0) {
      data.Lists.push({ Id: makeId(), Name: 'Prompt-urile mele', Icon: '🤖', ColorHex: '#6366F1', SortOrder: 0 });
      refreshListDropdown();
    }

    if (isCreatingNew || !currentPrompt) {
      const now = formatNow();
      const created = {
        Id: makeId(),
        ListId: '',
        Title: '',
        Content: '',
        Tags: '',
        Notes: '',
        TargetAi: 'Oricare AI',
        IsFavorite: false,
        CreatedAt: now,
        UpdatedAt: now,
        CopyCount: 0,
        Versions: []
      };
      applyFieldsToItem(created);
      data.Prompts.push(created);
      persistData();

      currentPrompt = created;
      isCreatingNew = false;
      isDirty = false;

      if (activeFilter !== 'ALL' && activeFilter !== 'FAV' && activeFilter !== created.ListId) {
        activeFilter = created.ListId;
      }

      loadPromptIntoEditor(created);
      refreshSidebar();
      renderCardsList(false);
      if (showFeedback) showToast('✓ Prompt salvat și sincronizat!');
    } else {
      pushVersionSnapshotIfChanged(currentPrompt);
      applyFieldsToItem(currentPrompt);
      persistData();
      isDirty = false;

      loadPromptIntoEditor(currentPrompt);
      refreshSidebar();
      renderCardsList(false);
      if (showFeedback) showToast('✓ Modificări salvate!');
    }
  }

  // ==================== DYNAMIC VARIABLES & AI LAUNCH ====================
  function updateStatsAndVariables() {
    const text = contentInput.value || '';
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const tokens = Math.ceil(chars / 3.8);
    statsCounterText.textContent = `${words} cuvinte · ${chars} caractere · ~${tokens} tokeni`;

    const vars = [];
    const seen = new Set();
    let m;
    VAR_REGEX.lastIndex = 0;
    while ((m = VAR_REGEX.exec(text)) !== null && vars.length < 8) {
      const vName = m[1].trim();
      const key = vName.toLowerCase();
      if (vName && !seen.has(key)) {
        seen.add(key);
        vars.push(vName);
      }
    }

    if (vars.length === 0) {
      variablesCard.style.display = 'none';
      variablesGrid.innerHTML = '';
      return;
    }

    variablesCard.style.display = 'block';
    variablesGrid.innerHTML = '';
    vars.forEach((vName) => {
      const key = vName.toLowerCase();
      const wrap = document.createElement('div');
      wrap.className = 'var-item';
      wrap.innerHTML = `
        <label>[${escapeHtml(vName)}]</label>
        <input type="text" placeholder="Valoare pentru ${escapeHtml(vName)}..." value="${escapeHtml(variableValues[key] || '')}"/>
      `;
      const inp = wrap.querySelector('input');
      inp.addEventListener('input', () => {
        variableValues[key] = inp.value;
      });
      variablesGrid.appendChild(wrap);
    });
  }

  function buildResolvedPrompt() {
    const raw = contentInput.value || '';
    return raw.replace(VAR_REGEX, (full, inner) => {
      const val = variableValues[inner.trim().toLowerCase()];
      return (val && val.trim()) ? val.trim() : full;
    });
  }

  async function copyTextToClipboard(text, msg) {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (msg) showToast(msg);
    return true;
  }

  function launchInAi(platform) {
    const resolved = buildResolvedPrompt();
    if (!resolved.trim()) {
      showToast('Scrie mai întâi textul prompt-ului!');
      contentInput.focus();
      return;
    }
    copyTextToClipboard(resolved, null);
    if (!isCreatingNew && currentPrompt) {
      currentPrompt.CopyCount = (currentPrompt.CopyCount || 0) + 1;
      persistData();
    }

    const q = encodeURIComponent(resolved.slice(0, 3200));
    let url = 'https://chatgpt.com/';
    const p = platform.toLowerCase();
    if (p.includes('chatgpt')) url = 'https://chatgpt.com/?q=' + q;
    else if (p.includes('perplexity')) url = 'https://www.perplexity.ai/search?q=' + q;
    else if (p.includes('claude')) url = 'https://claude.ai/new';
    else if (p.includes('gemini')) url = 'https://gemini.google.com/app';
    else if (p.includes('copilot')) url = 'https://copilot.microsoft.com/';

    window.open(url, '_blank', 'noopener');
    showToast(`🚀 Deschis în ${platform} (copiat și în clipboard)!`);
  }

  function showToast(msg) {
    toastPill.textContent = msg;
    toastPill.style.display = 'inline-block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastPill.style.display = 'none';
    }, 2700);
  }

  // ==================== MODALS ====================
  function openModal(title, bodyHtml, footerButtons, large) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFooter.innerHTML = '';
    modalBox.classList.toggle('modal-lg', !!large);

    (footerButtons || []).forEach((b) => {
      const btn = document.createElement('button');
      btn.className = 'btn ' + (b.cls || '');
      btn.textContent = b.label;
      btn.addEventListener('click', () => b.onClick());
      modalFooter.appendChild(btn);
    });

    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  function showInfoModal(title, message) {
    openModal(title, `<p style="line-height:1.6; color:var(--text-secondary);">${escapeHtml(message)}</p>`, [
      { label: 'Am înțeles', cls: 'btn-primary', onClick: closeModal }
    ]);
  }

  function showConfirmModal(title, message, confirmText, isDanger, onConfirm) {
    openModal(title, `<p style="line-height:1.6; color:var(--text-secondary);">${escapeHtml(message)}</p>`, [
      { label: 'Anulează', onClick: closeModal },
      {
        label: confirmText,
        cls: isDanger ? 'btn-danger' : 'btn-primary',
        onClick: () => {
          closeModal();
          onConfirm();
        }
      }
    ]);
  }

  // Create / Edit List Modal
  function openListModal(existingList, assignToSelectAfter) {
    let iconVal = existingList ? existingList.Icon : '🎓';
    let colorVal = existingList ? existingList.ColorHex : '#6366F1';
    const nameVal = existingList ? existingList.Name : '';

    const html = `
      <div style="display:grid; grid-template-columns:76px 1fr; gap:10px; margin-bottom:14px;">
        <div>
          <div class="field-label"><strong>SIMBOL</strong></div>
          <input id="dlgListIcon" type="text" maxlength="4" value="${escapeHtml(iconVal)}" style="text-align:center; font-size:18px; width:100%;"/>
        </div>
        <div>
          <div class="field-label"><strong>NUMELE LISTEI</strong></div>
          <input id="dlgListName" type="text" maxlength="60" value="${escapeHtml(nameVal)}" placeholder="ex: Anatomie, De scris, Facultate..." style="width:100%;"/>
        </div>
      </div>
      <div class="field-label"><strong>ALEGE PICTOGRAME RAPIDE</strong></div>
      <div class="emoji-grid" style="margin-bottom:14px;">
        ${PRESET_ICONS.map((ic) => `<button type="button" class="emoji-btn" data-ic="${ic}">${ic}</button>`).join('')}
      </div>
      <div class="field-label"><strong>CULOARE LISTĂ</strong></div>
      <div class="swatch-grid">
        ${PRESET_COLORS.map((hex) => `<div class="color-swatch ${hex.toLowerCase() === colorVal.toLowerCase() ? 'active' : ''}" data-hex="${hex}" style="background:${hex};"></div>`).join('')}
      </div>
    `;

    openModal(existingList ? 'Editează lista' : 'Creează o listă nouă', html, [
      { label: 'Anulează', onClick: closeModal },
      {
        label: existingList ? 'Salvează' : 'Creează lista',
        cls: 'btn-primary',
        onClick: () => {
          const nm = (el('dlgListName').value || '').trim();
          const ic = (el('dlgListIcon').value || '').trim() || '📁';
          if (!nm) {
            el('dlgListName').focus();
            return;
          }
          if (existingList) {
            existingList.Name = nm;
            existingList.Icon = ic;
            existingList.ColorHex = colorVal;
          } else {
            const newL = {
              Id: makeId(),
              Name: nm,
              Icon: ic,
              ColorHex: colorVal,
              SortOrder: data.Lists.length
            };
            data.Lists.push(newL);
            if (assignToSelectAfter) {
              refreshListDropdown();
              listSelect.value = newL.Id;
              markDirty();
            } else {
              activeFilter = newL.Id;
            }
          }
          persistData();
          refreshAllUI(false);
          closeModal();
          showToast('✓ Lista a fost salvată!');
        }
      }
    ]);

    modalBody.querySelectorAll('.emoji-btn').forEach((b) => {
      b.addEventListener('click', () => {
        el('dlgListIcon').value = b.dataset.ic;
      });
    });
    modalBody.querySelectorAll('.color-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        colorVal = sw.dataset.hex;
        modalBody.querySelectorAll('.color-swatch').forEach((x) => x.classList.remove('active'));
        sw.classList.add('active');
      });
    });
    setTimeout(() => el('dlgListName').focus(), 60);
  }

  function confirmDeleteList(list) {
    const cnt = data.Prompts.filter((p) => p.ListId === list.Id).length;
    const msg = cnt === 0
      ? `Vrei să ștergi lista goală „${list.Name}”?`
      : `Vrei să ștergi lista „${list.Name}” împreună cu cele ${cnt} prompt-uri din ea?`;

    showConfirmModal('Ștergere listă', msg, 'Da, șterge lista', true, () => {
      data.Prompts = data.Prompts.filter((p) => p.ListId !== list.Id);
      data.Lists = data.Lists.filter((l) => l.Id !== list.Id);
      if (activeFilter === list.Id) activeFilter = 'ALL';
      if (currentPrompt && currentPrompt.ListId === list.Id) {
        currentPrompt = null;
        isDirty = false;
      }
      persistData();
      refreshAllUI(true);
      showToast('Lista a fost ștearsă.');
    });
  }

  // AI Prompt Wizard Modal
  function openWizardModal() {
    const html = `
      <div class="split-modal">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <div class="field-label"><strong>1. ROLUL AI-ULUI</strong></div>
            <input id="wizRole" type="text" value="${escapeHtml(ROLE_PRESETS[0])}" style="width:100%; margin-bottom:6px;"/>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">
              ${ROLE_PRESETS.map((r) => `<button type="button" class="btn btn-sm wiz-role-chip">${escapeHtml(r)}</button>`).join('')}
            </div>
          </div>
          <div>
            <div class="field-label"><strong>2. OBIECTIVUL TĂU</strong></div>
            <textarea id="wizGoal" style="width:100%; min-height:66px;">Explică-mi subiectul „[subiect]” și ajută-mă să îl rețin ușor</textarea>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div>
              <div class="field-label"><strong>NIVEL</strong></div>
              <select id="wizLevel" style="width:100%;">
                <option>Începător (fără jargon)</option>
                <option selected>Intermediar / Practic</option>
                <option>Avansat / Academic</option>
              </select>
            </div>
            <div>
              <div class="field-label"><strong>TON</strong></div>
              <select id="wizTone" style="width:100%;">
                <option selected>Clar, cald și structurat</option>
                <option>Profesionist și direct</option>
                <option>Creativ și expresiv</option>
              </select>
            </div>
          </div>
          <div>
            <div class="field-label"><strong>FORMAT REZULTAT</strong></div>
            <select id="wizFormat" style="width:100%;">
              <option selected>Pași numerotați + exemple practice</option>
              <option>Rezumat executiv + Tabel comparativ</option>
              <option>Ghid complet cu analogii și mini-quiz la final</option>
            </select>
          </div>
        </div>
        <div style="display:flex; flex-direction:column;">
          <div class="field-label"><strong>PREVIZUALIZARE PROMPT GENERAT</strong></div>
          <textarea id="wizPreview" style="flex:1; width:100%; min-height:240px;"></textarea>
        </div>
      </div>
    `;

    openModal('✨ Constructor Inteligent de Prompt-uri', html, [
      { label: 'Anulează', onClick: closeModal },
      {
        label: '✨ Folosește și Salvează în Editor',
        cls: 'btn-primary',
        onClick: () => {
          const generated = el('wizPreview').value;
          const goalTxt = (el('wizGoal').value || '').trim().replace(/\s+/g, ' ');
          closeModal();
          startNewPrompt(false);
          titleInput.value = goalTxt.length > 52 ? goalTxt.slice(0, 52) + '...' : (goalTxt || 'Prompt Structurat AI');
          contentInput.value = generated;
          tagsInput.value = 'structurat, kreator';
          saveCurrentPrompt(true);
          setMobileScreen('editor');
        }
      }
    ], true);

    const buildWizText = () => {
      const role = el('wizRole').value.trim();
      const goal = el('wizGoal').value.trim() || '[obiectiv]';
      const lvl = el('wizLevel').value;
      const tone = el('wizTone').value;
      const fmt = el('wizFormat').value;
      el('wizPreview').value =
        `ROL:\nAcționează ca un ${role} cu experiență practică aprofundată.\n\n` +
        `OBIECTIV PRINCIPAL:\n${goal}\n\n` +
        `CERINȚE DE STIL ȘI STRUCTURĂ:\n` +
        `- Nivel de explicație adaptat pentru: ${lvl}\n` +
        `- Tonul răspunsului: ${tone}\n` +
        `- Formatul rezultatului: ${fmt}\n` +
        `- Include exemple concrete și adresează-mi 2-3 întrebări scurte de clarificare la final.`;
    };

    ['wizRole', 'wizGoal', 'wizLevel', 'wizTone', 'wizFormat'].forEach((id) => {
      el(id).addEventListener('input', buildWizText);
      el(id).addEventListener('change', buildWizText);
    });
    modalBody.querySelectorAll('.wiz-role-chip').forEach((c) => {
      c.addEventListener('click', () => {
        el('wizRole').value = c.textContent;
        buildWizText();
      });
    });
    buildWizText();
  }

  // Pro Templates Gallery Modal
  function openTemplatesModal() {
    let activeTpl = PRO_TEMPLATES[0];

    const html = `
      <div class="split-modal">
        <div id="tplListHost" class="tpl-list"></div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <h4 id="tplTitle" style="font-size:15.5px;"></h4>
          <div id="tplMeta" style="font-size:12px; color:var(--accent-text); font-weight:600;"></div>
          <textarea id="tplPreview" readonly style="flex:1; width:100%; min-height:230px;"></textarea>
        </div>
      </div>
    `;

    openModal('📚 Galerie Șabloane Pro', html, [
      { label: 'Închide', onClick: closeModal },
      {
        label: '📥 Salvează în listele mele',
        cls: 'btn-primary',
        onClick: () => {
          if (!activeTpl) return;
          let targetList = data.Lists.find((l) => l.Name.toLowerCase() === activeTpl.Category.toLowerCase());
          if (!targetList) {
            targetList = {
              Id: makeId(),
              Name: activeTpl.Category,
              Icon: activeTpl.Icon,
              ColorHex: activeTpl.ColorHex,
              SortOrder: data.Lists.length
            };
            data.Lists.push(targetList);
          }
          const now = formatNow();
          const newItem = {
            Id: makeId(),
            ListId: targetList.Id,
            Title: activeTpl.Title,
            Content: activeTpl.Content,
            Tags: activeTpl.Tags,
            Notes: '',
            TargetAi: activeTpl.TargetAi,
            IsFavorite: false,
            CreatedAt: now,
            UpdatedAt: now,
            CopyCount: 0,
            Versions: []
          };
          data.Prompts.push(newItem);
          persistData();
          activeFilter = targetList.Id;
          closeModal();
          updateRightPaneMode();
          loadPromptIntoEditor(newItem);
          refreshAllUI(false);
          setMobileScreen('editor');
          showToast(`📚 Șablon salvat în lista „${targetList.Name}”!`);
        }
      }
    ], true);

    const renderTpls = () => {
      const host = el('tplListHost');
      host.innerHTML = '';
      PRO_TEMPLATES.forEach((t) => {
        const d = document.createElement('div');
        d.className = 'prompt-card' + (activeTpl === t ? ' selected' : '');
        d.style.marginBottom = '0';
        d.innerHTML = `
          <div style="font-size:11px; font-weight:700; color:${t.ColorHex}; margin-bottom:3px;">${t.Icon} ${escapeHtml(t.Category)}</div>
          <div style="font-size:13px; font-weight:600;">${escapeHtml(t.Title)}</div>
        `;
        d.addEventListener('click', () => {
          activeTpl = t;
          renderTpls();
        });
        host.appendChild(d);
      });
      el('tplTitle').textContent = activeTpl.Title;
      el('tplMeta').textContent = `${activeTpl.Icon} ${activeTpl.Category}  ·  Recomandat: ${activeTpl.TargetAi}`;
      el('tplPreview').value = activeTpl.Content;
    };
    renderTpls();
  }

  // Version History Modal
  function openVersionsModal() {
    if (!currentPrompt) return;
    const versions = [...(currentPrompt.Versions || [])].reverse();
    if (versions.length === 0) {
      showInfoModal(
        '🕒 Istoric Versiuni',
        'Acest prompt nu are încă versiuni anterioare. De fiecare dată când modifici și salvezi un prompt existent, versiunea anterioară este păstrată automat aici.'
      );
      return;
    }

    let selVer = versions[0];
    const html = `
      <div class="split-modal">
        <div id="verListHost" class="tpl-list"></div>
        <textarea id="verPreview" readonly style="width:100%; min-height:240px;"></textarea>
      </div>
    `;

    openModal('🕒 Istoric versiuni — ' + currentPrompt.Title, html, [
      { label: 'Închide', onClick: closeModal },
      {
        label: '⏪ Restaurează această versiune',
        cls: 'btn-primary',
        onClick: () => {
          pushVersionSnapshotIfChanged(currentPrompt);
          titleInput.value = selVer.Title;
          contentInput.value = selVer.Content;
          closeModal();
          saveCurrentPrompt(false);
          showToast('⏪ Versiune restaurată!');
        }
      }
    ], true);

    const renderVers = () => {
      const host = el('verListHost');
      host.innerHTML = '';
      versions.forEach((v) => {
        const d = document.createElement('div');
        d.className = 'prompt-card' + (selVer === v ? ' selected' : '');
        d.style.marginBottom = '0';
        d.innerHTML = `
          <div style="font-size:12px; font-weight:700;">🕒 ${escapeHtml(v.SavedAt)}</div>
          <div style="font-size:11.5px; color:var(--text-secondary);">${escapeHtml(v.Title)}</div>
        `;
        d.addEventListener('click', () => {
          selVer = v;
          renderVers();
        });
        host.appendChild(d);
      });
      el('verPreview').value = selVer.Content;
    };
    renderVers();
  }

  // Stats Modal
  function openStatsModal() {
    const totalLists = data.Lists.length;
    const totalPrompts = data.Prompts.length;
    const totalCopies = data.Prompts.reduce((acc, p) => acc + (p.CopyCount || 0), 0);
    const totalWords = data.Prompts.reduce((acc, p) => acc + ((p.Content || '').trim() ? p.Content.trim().split(/\s+/).length : 0), 0);
    const maxCnt = Math.max(1, ...data.Lists.map((l) => data.Prompts.filter((p) => p.ListId === l.Id).length));

    const barsHtml = data.Lists.map((l) => {
      const cnt = data.Prompts.filter((p) => p.ListId === l.Id).length;
      const pct = Math.max(3, Math.round((cnt / maxCnt) * 100));
      return `
        <div style="display:grid; grid-template-columns:150px 1fr 32px; align-items:center; gap:10px; margin-bottom:8px;">
          <span style="font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(l.Icon)} ${escapeHtml(l.Name)}</span>
          <div style="height:9px; background:var(--bg-pane); border-radius:5px; overflow:hidden;">
            <div style="height:100%; width:${pct}%; background:${escapeHtml(l.ColorHex)}; border-radius:5px;"></div>
          </div>
          <strong style="font-size:12px; text-align:right;">${cnt}</strong>
        </div>
      `;
    }).join('');

    const html = `
      <div style="margin-bottom:12px; font-size:12.5px; color:var(--accent-text); font-weight:600;">
        ${currentUser ? '☁️ Conectat: ' + escapeHtml(currentUser.email || currentUser.displayName) : '💻 Mod local în browser'}
      </div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-val" style="color:#6366F1">${totalLists}</div><div class="stat-lbl">Liste</div></div>
        <div class="stat-card"><div class="stat-val" style="color:#10B981">${totalPrompts}</div><div class="stat-lbl">Prompt-uri</div></div>
        <div class="stat-card"><div class="stat-val" style="color:#F59E0B">${totalCopies}</div><div class="stat-lbl">Copieri</div></div>
        <div class="stat-card"><div class="stat-val" style="color:#06B6D4">${totalWords}</div><div class="stat-lbl">Cuvinte</div></div>
      </div>
      <div class="field-label" style="margin-bottom:8px;"><strong>DISTRIBUȚIA PE LISTE</strong></div>
      ${barsHtml}
    `;

    openModal('📊 Statistici PromptVault', html, [
      { label: 'Închide', cls: 'btn-primary', onClick: closeModal }
    ]);
  }

  // ==================== REFRESH ALL & EVENT WIRING ====================
  function refreshAllUI(selectFirstIfNone) {
    renderAccountCard();
    refreshSidebar();
    refreshListDropdown();
    updateRightPaneMode();
    renderCardsList(selectFirstIfNone);
  }

  function updateMobileTabHighlight() {
    document.querySelectorAll('.mob-tab').forEach((t) => {
      const act = t.dataset.mobAction;
      const isAct = (act === 'community' && activeFilter === 'COMMUNITY') ||
                    (act === 'prompts' && activeFilter !== 'COMMUNITY');
      t.classList.toggle('active', isAct);
    });
  }

  // Event Listeners
  themeToggleBtn.addEventListener('click', () => {
    data.DarkMode = !data.DarkMode;
    applyTheme(data.DarkMode);
    persistData();
    renderCardsList(false);
  });

  el('mobileMenuBtn').addEventListener('click', () => toggleDrawer(true));
  drawerOverlay.addEventListener('click', () => toggleDrawer(false));
  el('mobileBackBtn').addEventListener('click', () => {
    flushPendingChanges();
    setMobileScreen('list');
  });
  el('mobileCommBackBtn').addEventListener('click', () => setMobileScreen('list'));

  el('newListSidebarBtn').addEventListener('click', () => openListModal(null, false));
  el('inlineAddListBtn').addEventListener('click', () => openListModal(null, true));
  el('openWizardBtn').addEventListener('click', openWizardModal);
  el('openTemplatesBtn').addEventListener('click', openTemplatesModal);
  el('openStatsBtn').addEventListener('click', openStatsModal);

  middlePrimaryBtn.addEventListener('click', () => {
    if (activeFilter === 'COMMUNITY') {
      attachCommunityListener();
    } else {
      startNewPrompt(true);
      setMobileScreen('editor');
    }
  });

  searchInput.addEventListener('input', () => {
    searchQuery = (searchInput.value || '').trim();
    clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    renderCardsList(false);
  });
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderCardsList(false);
  });
  sortSelect.addEventListener('change', () => {
    sortMode = Number(sortSelect.value) || 0;
    renderCardsList(false);
  });

  [titleInput, listSelect, targetAiSelect, tagsInput, notesInput].forEach((inp) => {
    inp.addEventListener('input', markDirty);
    inp.addEventListener('change', markDirty);
  });
  contentInput.addEventListener('input', () => {
    updateStatsAndVariables();
    markDirty();
  });

  favToggleBtn.addEventListener('click', () => {
    const next = !currentFavFlag();
    updateFavBtnVisual(next);
    if (!isCreatingNew && currentPrompt) {
      currentPrompt.IsFavorite = next;
      currentPrompt.UpdatedAt = formatNow();
      persistData();
      refreshSidebar();
      renderCardsList(false);
      showToast(next ? '★ Adăugat la Favorite!' : 'Actualizat');
    } else {
      markDirty();
    }
  });

  savePromptBtn.addEventListener('click', () => saveCurrentPrompt(true));
  copyPromptBtn.addEventListener('click', () => {
    const resolved = buildResolvedPrompt();
    if (!resolved.trim()) {
      showToast('Prompt-ul este gol!');
      return;
    }
    copyTextToClipboard(resolved, '✓ Prompt copiat în clipboard!');
    if (!isCreatingNew && currentPrompt) {
      currentPrompt.CopyCount = (currentPrompt.CopyCount || 0) + 1;
      persistData();
    }
  });

  el('copyRawBtn').addEventListener('click', () => {
    copyTextToClipboard(contentInput.value, '✓ Șablonul brut a fost copiat!');
  });

  duplicateBtn.addEventListener('click', () => {
    if (isCreatingNew || !currentPrompt) return;
    if (isDirty) saveCurrentPrompt(false);
    const now = formatNow();
    const copy = {
      ...JSON.parse(JSON.stringify(currentPrompt)),
      Id: makeId(),
      Title: currentPrompt.Title + ' (Copie)',
      CreatedAt: now,
      UpdatedAt: now,
      Versions: []
    };
    data.Prompts.push(copy);
    persistData();
    loadPromptIntoEditor(copy);
    refreshSidebar();
    renderCardsList(false);
    showToast('✓ Prompt duplicat!');
  });

  deletePromptBtn.addEventListener('click', () => {
    if (isCreatingNew || !currentPrompt) return;
    showConfirmModal(
      'Ștergi acest prompt?',
      `Ești sigur că vrei să ștergi prompt-ul „${currentPrompt.Title}”?`,
      'Șterge prompt-ul',
      true,
      () => {
        data.Prompts = data.Prompts.filter((p) => p.Id !== currentPrompt.Id);
        persistData();
        currentPrompt = null;
        isDirty = false;
        refreshSidebar();
        renderCardsList(true);
        setMobileScreen('list');
        showToast('Prompt șters.');
      }
    );
  });

  versionsBtn.addEventListener('click', openVersionsModal);

  publishCommBtn.addEventListener('click', () => {
    if (!currentUser) {
      showConfirmModal(
        'Conectare necesară',
        'Conectează-te mai întâi cu Google pentru a publica în Comunitatea Cloud.',
        'Conectează-te cu Google',
        false,
        signInWithGoogle
      );
      return;
    }
    if (isCreatingNew || isDirty) saveCurrentPrompt(false);
    if (!currentPrompt || !currentPrompt.Content.trim()) return;

    showConfirmModal(
      'Publică în Comunitatea Cloud',
      `Vrei să distribui o copie a prompt-ului „${currentPrompt.Title}” în galeria publică Comunitate Cloud?\n(Celelalte prompt-uri din listele tale rămân 100% private.)`,
      '🌐 Publică acum',
      false,
      () => {
        const listObj = data.Lists.find((l) => l.Id === currentPrompt.ListId);
        const id = makeId();
        const post = {
          Id: id,
          AuthorUid: currentUser.uid,
          AuthorName: currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'Utilizator'),
          Title: currentPrompt.Title,
          Content: currentPrompt.Content,
          Category: listObj ? listObj.Name : 'General',
          Tags: currentPrompt.Tags || '',
          Likes: 1,
          LikedByUids: [currentUser.uid],
          CreatedAt: formatNow()
        };
        db.ref('community_prompts/' + id).set(post).then(() => {
          showToast('🌐 Publicat în Comunitate!');
        });
      }
    );
  });

  // Community viewer buttons
  el('commCopyBtn').addEventListener('click', () => {
    if (selectedCommunityItem) copyTextToClipboard(selectedCommunityItem.Content, '✓ Prompt copiat!');
  });
  el('commLikeBtn').addEventListener('click', () => {
    if (!selectedCommunityItem || !currentUser) return;
    const cp = selectedCommunityItem;
    const idx = cp.LikedByUids.indexOf(currentUser.uid);
    if (idx >= 0) {
      cp.LikedByUids.splice(idx, 1);
      cp.Likes = Math.max(0, cp.Likes - 1);
    } else {
      cp.LikedByUids.push(currentUser.uid);
      cp.Likes += 1;
    }
    db.ref('community_prompts/' + cp.Id).set(cp);
    selectCommunityItem(cp);
  });
  el('commDeleteOwnBtn').addEventListener('click', () => {
    if (!selectedCommunityItem || !currentUser) return;
    db.ref('community_prompts/' + selectedCommunityItem.Id).remove();
    selectedCommunityItem = null;
    setMobileScreen('list');
  });
  el('commSaveToMineBtn').addEventListener('click', () => {
    if (!selectedCommunityItem) return;
    const cp = selectedCommunityItem;
    let targetList = data.Lists.find((l) => l.Name.toLowerCase() === cp.Category.toLowerCase());
    if (!targetList) {
      targetList = { Id: makeId(), Name: cp.Category || 'General', Icon: '🤖', ColorHex: '#6366F1', SortOrder: data.Lists.length };
      data.Lists.push(targetList);
    }
    const now = formatNow();
    const copy = {
      Id: makeId(),
      ListId: targetList.Id,
      Title: cp.Title,
      Content: cp.Content,
      Tags: cp.Tags || '',
      Notes: `Salvat din Comunitatea Cloud (Autor: ${cp.AuthorName})`,
      TargetAi: 'Oricare AI',
      IsFavorite: false,
      CreatedAt: now,
      UpdatedAt: now,
      CopyCount: 0,
      Versions: []
    };
    data.Prompts.push(copy);
    persistData();
    activeFilter = targetList.Id;
    updateRightPaneMode();
    loadPromptIntoEditor(copy);
    refreshAllUI(false);
    showToast(`✓ Salvat în lista „${targetList.Name}”!`);
  });

  // AI Launchers + Native Share
  document.querySelectorAll('.ai-launch-btn').forEach((btn) => {
    btn.addEventListener('click', () => launchInAi(btn.dataset.ai));
  });
  nativeShareBtn.addEventListener('click', async () => {
    const resolved = buildResolvedPrompt();
    if (!resolved.trim()) return;
    try {
      await navigator.share({
        title: titleInput.value || 'Prompt AI',
        text: resolved
      });
    } catch (e) {}
  });

  // Export / Import JSON (100% compatible with Windows .EXE backups)
  el('exportJsonBtn').addEventListener('click', () => {
    flushPendingChanges();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `promptvault_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('✓ Backup JSON descărcat!');
  });

  el('importJsonBtn').addEventListener('click', () => el('importFileInput').click());
  el('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = normalizeAppData(JSON.parse(String(reader.result)));
        const listMap = {};
        let addedL = 0;
        let addedP = 0;

        imported.Lists.forEach((il) => {
          const match = data.Lists.find((l) => l.Id === il.Id || l.Name.toLowerCase() === il.Name.toLowerCase());
          if (match) {
            listMap[il.Id] = match.Id;
          } else {
            const nid = makeId();
            listMap[il.Id] = nid;
            data.Lists.push({ ...il, Id: nid, SortOrder: data.Lists.length });
            addedL++;
          }
        });

        imported.Prompts.forEach((ip) => {
          const dup = data.Prompts.some((p) => p.Title.toLowerCase() === ip.Title.toLowerCase() && p.Content === ip.Content);
          if (!dup) {
            data.Prompts.push({
              ...ip,
              Id: makeId(),
              ListId: listMap[ip.ListId] || defaultListId()
            });
            addedP++;
          }
        });

        persistData();
        refreshAllUI(true);
        showInfoModal('Import finalizat', `Au fost importate ${addedL} liste noi și ${addedP} prompt-uri noi.`);
      } catch (err) {
        showInfoModal('Fișier invalid', 'Nu s-a putut citi fișierul JSON selectat.');
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  });

  // Mobile Bottom Navigation
  document.querySelectorAll('.mob-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const act = tab.dataset.mobAction;
      if (act === 'prompts') {
        toggleDrawer(false);
        if (activeFilter === 'COMMUNITY') selectFilter('ALL');
        setMobileScreen('list');
      } else if (act === 'lists') {
        toggleDrawer(!sidebar.classList.contains('drawer-open'));
      } else if (act === 'new') {
        toggleDrawer(false);
        startNewPrompt(true);
        setMobileScreen('editor');
      } else if (act === 'community') {
        toggleDrawer(false);
        selectFilter('COMMUNITY');
        setMobileScreen('list');
      } else if (act === 'templates') {
        toggleDrawer(false);
        openTemplatesModal();
      }
      updateMobileTabHighlight();
    });
  });

  // Modal Dismiss & Keyboard Shortcuts (Mac Cmd + Windows Ctrl)
  el('modalCloseX').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    } else if (mod && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (activeFilter !== 'COMMUNITY') saveCurrentPrompt(true);
    } else if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  // Register PWA Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial Paint
  applyTheme(data.DarkMode);
  refreshAllUI(true);
})();
