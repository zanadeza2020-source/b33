/**
 * MedTerm – app.js
 * Main Application Logic
 */

// ============ STATE ============
const STATE = {
  currentPage: 'home',
  currentChapter: null,
  currentSubPage: null,
  favorites: [],
  session: {},
  currentAudio: null,
  quizState: {
    chapter: null,
    questions: [],
    current: 0,
    score: 0,
    answered: false
  }
};

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  loadFavorites();
  buildSidebarChapters();
  handleURLRouting();
  renderPage('home');
});

// ============ URL ROUTING ============
function handleURLRouting() {
  const hash = window.location.hash.slice(1);
  if (!hash) return;
  const parts = hash.split('/');
  if (parts[0] === 'chapter' && parts[1]) {
    const chId = parseInt(parts[1]);
    const chapter = CHAPTERS.find(c => c.id === chId);
    if (chapter) {
      STATE.currentChapter = chapter;
      if (parts[2] === 'explain' && parts[3]) {
        renderExplainPage(chapter, parts[3]);
        return;
      }
      if (parts[2] === 'translate') {
        renderTranslatePage(chapter);
        return;
      }
      renderChapterDetail(chapter);
      return;
    }
  }
  if (parts[0]) navigateTo(parts[0]);
}

function setURL(path) {
  history.pushState(null, '', '#' + path);
}

// ============ NAVIGATION ============
function navigateTo(page) {
  STATE.currentPage = page;
  setURL(page);
  updateBottomNav(page);
  updateSidebarLinks(page);
  renderPage(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPage(page) {
  const main = document.getElementById('mainContent');
  main.innerHTML = '';
  main.style.animation = 'none';
  requestAnimationFrame(() => {
    main.style.animation = 'fadeIn 0.35s ease';
    switch(page) {
      case 'home': renderHome(); break;
      case 'chapters': renderChapters(); break;
      case 'favorites': renderFavorites(); break;
      case 'quiz': renderQuiz(); break;
      case 'overview': renderOverview(); break;
      default: renderHome();
    }
  });
}

function updateBottomNav(page) {
  document.querySelectorAll('.bnav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
}

function updateSidebarLinks(page) {
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}

// ============ SIDEBAR ============
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('open');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

function buildSidebarChapters() {
  const container = document.getElementById('sidebarChapters');
  container.innerHTML = CHAPTERS.map(ch => `
    <a href="#" onclick="openChapterFromSidebar(${ch.id})" class="sidebar-ch-link">
      <span class="sidebar-ch-num" style="background:${ch.colorLight};color:${ch.color}">${ch.id}</span>
      <span>${ch.title}</span>
    </a>
  `).join('');
}

function openChapterFromSidebar(id) {
  closeSidebar();
  const chapter = CHAPTERS.find(c => c.id === id);
  if (chapter) openChapter(chapter);
}

// ============ HOME PAGE ============
function renderHome() {
  const favCount = STATE.favorites.length;
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="home-hero">
      <p class="hero-greeting">مرحباً يا طالب التمريض 👋</p>
      <h1 class="hero-title">تعلّم علم التشريح<br/>بطريقة ذكية</h1>
      <p class="hero-subtitle">14 فصلاً مشروحاً بأساليب متعددة، مع ترجمة، اختبارات، وصوت</p>
      <div class="hero-stats">
        <div class="hero-stat">
          <div class="hero-stat-num">14</div>
          <div class="hero-stat-label">فصلاً</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num">140</div>
          <div class="hero-stat-label">صفحة</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num">${favCount}</div>
          <div class="hero-stat-label">محفوظ</div>
        </div>
      </div>
    </div>

    <div class="home-sections">
      <div class="quick-grid">
        <div class="quick-card" onclick="navigateTo('quiz')">
          <div class="qc-icon" style="background:rgba(82,183,136,0.12)">📝</div>
          <div>
            <div class="qc-title">ابدأ اختباراً</div>
            <div class="qc-sub">اختبر معلوماتك</div>
          </div>
        </div>
        <div class="quick-card" onclick="navigateTo('favorites')">
          <div class="qc-icon" style="background:rgba(244,162,97,0.12)">⭐</div>
          <div>
            <div class="qc-title">المفضلة</div>
            <div class="qc-sub">${favCount} محفوظة</div>
          </div>
        </div>
        <div class="quick-card" onclick="showBodyImages()">
          <div class="qc-icon" style="background:rgba(236,72,153,0.12)">🫀</div>
          <div>
            <div class="qc-title">صور الجسم</div>
            <div class="qc-sub">تشريح مصوّر</div>
          </div>
        </div>
        <div class="quick-card" onclick="navigateTo('overview')">
          <div class="qc-icon" style="background:rgba(108,99,255,0.12)">💡</div>
          <div>
            <div class="qc-title">لمحة عامة</div>
            <div class="qc-sub">نظرة شاملة</div>
          </div>
        </div>
      </div>

      <div class="section-header">
        <h2 class="section-title">📚 الفصول الدراسية</h2>
        <span class="section-more" onclick="navigateTo('chapters')">عرض الكل</span>
      </div>
      <div class="chapters-grid" id="homeChaptersGrid">
        ${CHAPTERS.slice(0, 6).map(ch => buildChapterCard(ch)).join('')}
      </div>
    </div>
  `;
}

function buildChapterCard(ch) {
  return `
    <div class="chapter-card" onclick="openChapter(CHAPTERS.find(c=>c.id===${ch.id}))" 
         style="border-color:transparent">
      <div class="chapter-card-bar" style="position:absolute;top:0;left:0;right:0;height:4px;background:${ch.color};border-radius:12px 12px 0 0"></div>
      <div class="ch-icon">${ch.icon}</div>
      <div class="ch-num">الفصل ${ch.id}</div>
      <div class="ch-title">${ch.title}</div>
      <div class="ch-pages">📄 ${ch.pages}</div>
      <div class="ch-progress"><div class="ch-progress-bar" style="width:${Math.floor(Math.random()*60+20)}%;background:${ch.color}"></div></div>
    </div>
  `;
}

// ============ CHAPTERS LIST ============
function renderChapters() {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="page-header">
      <h1>📚 الفصول الدراسية</h1>
      <p>140 صفحة – 14 فصلاً – كل فصل 10 صفحات</p>
    </div>
    <div class="chapters-list">
      ${CHAPTERS.map(ch => `
        <div class="chapter-list-item" onclick="openChapter(CHAPTERS.find(c=>c.id===${ch.id}))"
             style="border-right-color:${ch.color}">
          <div class="cli-color-dot" style="background:${ch.colorLight}">
            <span style="font-size:22px">${ch.icon}</span>
          </div>
          <div class="cli-info">
            <div class="cli-num">الفصل ${ch.id} • ${ch.pages}</div>
            <div class="cli-title">${ch.title}</div>
            <div class="cli-meta">${ch.titleEn} • ${ch.terms.length} مصطلح</div>
          </div>
          <span class="cli-arrow">←</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ============ CHAPTER DETAIL ============
function openChapter(chapter) {
  if (!chapter) return;
  STATE.currentChapter = chapter;
  setURL(`chapter/${chapter.id}`);
  renderChapterDetail(chapter);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderChapterDetail(chapter) {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="chapter-hero" data-icon="${chapter.icon}"
         style="background: linear-gradient(135deg, ${darken(chapter.color)}, ${chapter.color})">
      <span class="back-btn" onclick="navigateTo('chapters')">→ الفصول</span>
      <div class="ch-hero-num">الفصل ${chapter.id} • صفحات ${chapter.pages}</div>
      <h1 class="ch-hero-title">${chapter.title}</h1>
      <p class="ch-hero-desc">${chapter.description}</p>
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
        ${chapter.terms.slice(0,4).map(t => `<span class="pill" style="background:rgba(255,255,255,0.15);color:rgba(255,255,255,0.9);border-color:rgba(255,255,255,0.2)">${t.en}</span>`).join('')}
      </div>
    </div>

    <div class="ch-action-cards">
      <div class="ch-action" onclick="openExplainPage(${chapter.id},'doctor')"
           style="border-color:${chapter.color}20">
        <div class="ca-icon">📖</div>
        <div class="ca-title">شرح الفصل</div>
        <div class="ca-sub">4 مصادر ذكاء اصطناعي</div>
      </div>
      <div class="ch-action" onclick="openTranslatePage(${chapter.id})"
           style="border-color:${chapter.color}20">
        <div class="ca-icon">🌐</div>
        <div class="ca-title">ترجمة المصطلحات</div>
        <div class="ca-sub">${chapter.terms.length} مصطلح طبي</div>
      </div>
      <div class="ch-action" onclick="openQuizForChapter(${chapter.id})"
           style="border-color:${chapter.color}20">
        <div class="ca-icon">📝</div>
        <div class="ca-title">اختبار الفصل</div>
        <div class="ca-sub">${chapter.quiz.length} سؤال</div>
      </div>
      <div class="ch-action" onclick="showBodyImages()"
           style="border-color:${chapter.color}20">
        <div class="ca-icon">🫀</div>
        <div class="ca-title">صور التشريح</div>
        <div class="ca-sub">صور + نماذج ثلاثية الأبعاد</div>
      </div>
    </div>

    <div style="padding:0 16px 16px">
      <div class="section-title" style="margin-bottom:12px">📋 المصطلحات الرئيسية</div>
      ${chapter.terms.map(t => `
        <div class="term-card">
          <div style="flex:1">
            <div class="term-en">${t.en}</div>
            <div class="term-ar">${t.ar}</div>
          </div>
          <button class="term-play" onclick="speakText('${t.en}', 'en')" title="استمع للنطق الإنجليزي">🔊</button>
          <button class="term-play" style="background:linear-gradient(135deg,var(--secondary),#3a9e70)" 
                  onclick="speakText('${t.ar}', 'ar')" title="استمع للنطق العربي">🔊</button>
        </div>
      `).join('')}
    </div>
  `;
}

function darken(hex) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (num >> 16) - 40);
  const g = Math.max(0, ((num >> 8) & 0xff) - 40);
  const b = Math.max(0, (num & 0xff) - 40);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

// ============ EXPLAIN PAGE ============
function openExplainPage(chId, source) {
  const chapter = CHAPTERS.find(c => c.id === chId);
  if (!chapter) return;
  STATE.currentChapter = chapter;
  renderExplainPage(chapter, source || 'doctor');
}

function renderExplainPage(chapter, activeSource) {
  setURL(`chapter/${chapter.id}/explain/${activeSource}`);
  const sources = [
    { id: 'doctor', label: '👨‍⚕️ شرح الدكتور', emoji: '👨‍⚕️' },
    { id: 'chatgpt', label: '🤖 ChatGPT', emoji: '🤖' },
    { id: 'gemini', label: '✨ Gemini', emoji: '✨' },
    { id: 'notebook', label: '📒 NotebookLM', emoji: '📒' },
  ];
  const main = document.getElementById('mainContent');
  const favKey = `${chapter.id}-${activeSource}`;
  const isFav = STATE.favorites.some(f => f.key === favKey);

  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(chapter.color)},${chapter.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="openChapter(CHAPTERS.find(c=>c.id===${chapter.id}))">→ الفصل ${chapter.id}</span>
      <div style="font-size:18px;font-weight:800">${chapter.icon} ${chapter.title}</div>
    </div>
    <div class="explain-tabs">
      ${sources.map(s => `
        <button class="etab ${s.id === activeSource ? 'active' : ''}" 
                onclick="renderExplainPage(CHAPTERS.find(c=>c.id===${chapter.id}),'${s.id}')">
          ${s.label}
        </button>
      `).join('')}
    </div>
    <div class="explain-content" id="explainBody">
      <button class="fav-section-btn ${isFav ? 'active' : ''}" 
              onclick="toggleFavSection('${chapter.id}','${activeSource}',this)">
        ${isFav ? '⭐ محفوظ في المفضلة' : '☆ حفظ في المفضلة'}
      </button>
      <div class="ai-source-badge">
        ${sources.find(s=>s.id===activeSource)?.emoji} 
        ${sources.find(s=>s.id===activeSource)?.label}
      </div>
      <div id="explainMarkdown" class="explain-body">
        ${renderMarkdownToHTML(chapter.content[activeSource] || '# قريباً\nسيتم إضافة هذا الشرح قريباً.')}
      </div>
    </div>
  `;
}

function renderMarkdownToHTML(md) {
  if (!md) return '';
  let html = md
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hli])/gm, '<p>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\n/g, '');

  // Wrap in sentences with audio buttons
  const sentences = md.split(/(?<=[.!؟\n])\s+/).filter(s => s.trim().length > 10);
  if (sentences.length > 0) {
    return `
      <div>
        ${sentences.map((s, i) => {
          const clean = s.replace(/[*#\[\]`]/g, '').trim();
          if (!clean) return '';
          const isHeader = s.startsWith('#');
          if (isHeader) {
            const hLevel = (s.match(/^#+/) || [''])[0].length;
            const text = s.replace(/^#+\s*/, '');
            return `<h${hLevel} style="margin:16px 0 8px">${text}</h${hLevel}>`;
          }
          const safeText = clean.replace(/'/g, "\\'").replace(/"/g, '\\"');
          return `
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${safeText}', 'ar')" title="استمع">▶</button>
              <span class="sentence-text">${renderInlineMarkdown(clean)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
  return html;
}

function renderInlineMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

// ============ TRANSLATE PAGE ============
function openTranslatePage(chId) {
  const chapter = CHAPTERS.find(c => c.id === chId);
  if (!chapter) return;
  renderTranslatePage(chapter);
}

function renderTranslatePage(chapter) {
  setURL(`chapter/${chapter.id}/translate`);
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(chapter.color)},${chapter.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="openChapter(CHAPTERS.find(c=>c.id===${chapter.id}))">→ الفصل ${chapter.id}</span>
      <div style="font-size:18px;font-weight:800">🌐 ترجمة مصطلحات – ${chapter.title}</div>
    </div>
    <div class="translation-content">
      <div class="ai-source-badge" style="margin-bottom:20px">🌐 ${chapter.terms.length} مصطلح طبي مترجم</div>
      ${chapter.terms.map((t, i) => `
        <div class="term-card" style="animation-delay:${i*0.05}s">
          <div style="flex:1">
            <div class="term-en">${t.en}</div>
            <div class="term-ar">${t.ar}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button class="term-play" onclick="speakText('${t.en}', 'en')" title="🔊 إنجليزي">EN</button>
            <button class="term-play" style="background:linear-gradient(135deg,var(--secondary),#3a9e70)" 
                    onclick="speakText('${t.ar}', 'ar')" title="🔊 عربي">AR</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ============ FAVORITES ============
function loadFavorites() {
  try {
    const saved = localStorage.getItem('medterm_favorites');
    STATE.favorites = saved ? JSON.parse(saved) : [];
  } catch(e) {
    STATE.favorites = [];
  }
  updateFavBadge();
}

function saveFavorites() {
  try {
    localStorage.setItem('medterm_favorites', JSON.stringify(STATE.favorites));
  } catch(e) {}
  updateFavBadge();
}

function updateFavBadge() {
  const badge = document.getElementById('favCount');
  const count = STATE.favorites.length;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

function toggleFavSection(chId, source, btn) {
  const key = `${chId}-${source}`;
  const chapter = CHAPTERS.find(c => c.id == chId);
  const existing = STATE.favorites.findIndex(f => f.key === key);

  if (existing >= 0) {
    STATE.favorites.splice(existing, 1);
    btn.textContent = '☆ حفظ في المفضلة';
    btn.classList.remove('active');
  } else {
    const sources = { doctor: 'شرح الدكتور', chatgpt: 'ChatGPT', gemini: 'Gemini', notebook: 'NotebookLM' };
    STATE.favorites.push({
      key,
      chId: parseInt(chId),
      source,
      sourceLabel: sources[source],
      chTitle: chapter?.title || '',
      chColor: chapter?.color || '#2a6f97',
      preview: chapter?.content[source]?.substring(0, 120) + '...' || ''
    });
    btn.textContent = '⭐ محفوظ في المفضلة';
    btn.classList.add('active');
  }
  saveFavorites();
}

function renderFavorites() {
  const main = document.getElementById('mainContent');
  if (STATE.favorites.length === 0) {
    main.innerHTML = `
      <div class="page-header" style="background:linear-gradient(135deg,#f4a261,#e76f51)">
        <h1>⭐ المفضلة</h1>
        <p>احفظ الشروحات المهمة هنا</p>
      </div>
      <div class="empty-state">
        <div class="empty-icon">⭐</div>
        <div class="empty-title">لا يوجد محفوظات بعد</div>
        <div class="empty-sub">ادخل أي فصل وانقر على "حفظ في المفضلة"<br/>وستظهر هنا حتى بعد إعادة تحميل الصفحة</div>
        <button onclick="navigateTo('chapters')" 
                style="margin-top:20px;background:var(--primary);color:white;padding:12px 28px;border-radius:30px;font-size:14px;font-weight:700">
          استعرض الفصول
        </button>
      </div>
    `;
    return;
  }
  main.innerHTML = `
    <div class="page-header" style="background:linear-gradient(135deg,#f4a261,#e76f51)">
      <h1>⭐ المفضلة</h1>
      <p>${STATE.favorites.length} شرح محفوظ</p>
    </div>
    <div class="favorites-page">
      ${STATE.favorites.map((fav, i) => `
        <div class="fav-item">
          <div class="fav-item-color" style="background:${fav.chColor};min-height:60px"></div>
          <div class="fav-item-body">
            <div class="fav-item-ch">📚 الفصل ${fav.chId} – ${fav.chTitle}</div>
            <div class="fav-item-source">${fav.sourceLabel}</div>
            <div class="fav-item-text">${fav.preview.replace(/[*#]/g, '')}</div>
            <button onclick="openExplainPage(${fav.chId},'${fav.source}')" 
                    style="margin-top:8px;background:var(--bg);border:1.5px solid var(--border);padding:6px 14px;border-radius:20px;font-size:12px;font-weight:600;color:var(--primary)">
              📖 فتح الشرح
            </button>
          </div>
          <button class="fav-item-remove" onclick="removeFav('${fav.key}')">✕</button>
        </div>
      `).join('')}
    </div>
  `;
}

function removeFav(key) {
  STATE.favorites = STATE.favorites.filter(f => f.key !== key);
  saveFavorites();
  renderFavorites();
}

// ============ QUIZ PAGE ============
function renderQuiz() {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="page-header" style="background:linear-gradient(135deg,#52b788,#3a9e70)">
      <h1>📝 الاختبارات</h1>
      <p>اختبر معلوماتك في علم التشريح</p>
    </div>
    <div class="quiz-page">
      <div class="quiz-chapter-select">
        <div class="quiz-ch-label">اختر الفصل:</div>
        <div class="quiz-ch-chips">
          <div class="quiz-chip active" onclick="selectQuizChapter(null,this)">الكل</div>
          ${CHAPTERS.map(ch => `
            <div class="quiz-chip" onclick="selectQuizChapter(${ch.id},this)">${ch.icon} ${ch.id}</div>
          `).join('')}
        </div>
      </div>
      <button class="quiz-start-btn" onclick="startQuiz()">🚀 ابدأ الاختبار</button>
    </div>
  `;
}

let selectedQuizChapter = null;
function selectQuizChapter(id, el) {
  selectedQuizChapter = id;
  document.querySelectorAll('.quiz-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function startQuiz() {
  let questions = [];
  const chapters = selectedQuizChapter
    ? CHAPTERS.filter(c => c.id === selectedQuizChapter)
    : CHAPTERS;
  chapters.forEach(ch => {
    ch.quiz.forEach(q => questions.push({ ...q, chTitle: ch.title, chId: ch.id }));
  });
  if (questions.length === 0) { alert('لا توجد أسئلة!'); return; }
  questions = shuffle(questions).slice(0, Math.min(10, questions.length));
  STATE.quizState = { questions, current: 0, score: 0, answered: false };
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { questions, current, score } = STATE.quizState;
  if (current >= questions.length) {
    renderQuizResult();
    return;
  }
  const q = questions[current];
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div style="background:linear-gradient(135deg,#52b788,#3a9e70);padding:20px;color:white">
      <div style="font-size:13px;opacity:0.85">السؤال ${current+1} من ${questions.length} • النتيجة: ${score}</div>
      <div style="font-size:11px;opacity:0.7;margin-top:4px">${q.chTitle}</div>
    </div>
    <div class="quiz-page">
      <div class="quiz-question-card">
        <div class="quiz-q-num">السؤال ${current+1}</div>
        <div class="quiz-q-text">${q.q}</div>
        <div class="quiz-options" id="quizOptions">
          ${q.options.map((opt, i) => `
            <div class="quiz-option" onclick="answerQuiz(${i})">${opt}</div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  STATE.quizState.answered = false;
}

function answerQuiz(selected) {
  if (STATE.quizState.answered) return;
  STATE.quizState.answered = true;
  const q = STATE.quizState.questions[STATE.quizState.current];
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach((opt, i) => {
    if (i === q.correct) opt.classList.add('correct');
    else if (i === selected && selected !== q.correct) opt.classList.add('wrong');
  });
  if (selected === q.correct) STATE.quizState.score++;
  setTimeout(() => {
    STATE.quizState.current++;
    renderQuizQuestion();
  }, 1200);
}

function renderQuizResult() {
  const { score, questions } = STATE.quizState;
  const pct = Math.round((score / questions.length) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="quiz-page">
      <div style="text-align:center;padding:40px 20px">
        <div style="font-size:64px;margin-bottom:16px">${emoji}</div>
        <h2 style="font-size:24px;font-weight:800;color:var(--text);margin-bottom:8px">
          ${score} / ${questions.length}
        </h2>
        <p style="font-size:16px;color:var(--text-muted);margin-bottom:8px">${pct}% نتيجتك</p>
        <p style="font-size:14px;color:var(--text-muted);margin-bottom:24px">
          ${pct >= 80 ? 'ممتاز! أنت تتقن المادة 🎉' : pct >= 60 ? 'جيد! استمر في المراجعة' : 'راجع الفصول مرة أخرى 💪'}
        </p>
        <button onclick="startQuiz()" class="quiz-start-btn">🔄 حاول مجدداً</button>
        <button onclick="navigateTo('chapters')" 
                style="width:100%;margin-top:12px;padding:14px;border:2px solid var(--primary);border-radius:var(--radius-sm);font-size:15px;font-weight:700;color:var(--primary)">
          📚 راجع الفصول
        </button>
      </div>
    </div>
  `;
}

function openQuizForChapter(chId) {
  selectedQuizChapter = chId;
  const chapter = CHAPTERS.find(c => c.id === chId);
  let questions = chapter.quiz.map(q => ({ ...q, chTitle: chapter.title, chId: chapter.id }));
  if (questions.length === 0) { alert('لا توجد أسئلة لهذا الفصل بعد!'); return; }
  STATE.quizState = { questions, current: 0, score: 0, answered: false };
  renderQuizQuestion();
}

// ============ OVERVIEW PAGE ============
function renderOverview() {
  const main = document.getElementById('mainContent');
  const topics = [
    { icon: '🔬', title: 'ما هو علم التشريح؟', desc: 'علم يدرس بنية جسم الإنسان وتركيب أعضائه وأجهزته المختلفة' },
    { icon: '🎯', title: 'أهمية التشريح للممرض', desc: 'أساس كل العلوم السريرية – بدونه لا يمكن فهم الأمراض أو إجراء الإجراءات التمريضية' },
    { icon: '📚', title: 'أجهزة الجسم الـ11', desc: 'هيكلي، عضلي، عصبي، قلبي وعائي، تنفسي، هضمي، بولي، غدي، تناسلي، جلدي، مناعي' },
    { icon: '🗺️', title: 'الاتجاهات التشريحية', desc: 'مصطلحات موحدة تستخدم في التقارير الطبية: Superior, Inferior, Anterior, Posterior...' },
    { icon: '⚕️', title: 'الأهمية السريرية', desc: 'فهم مواقع الأعضاء يساعد في قراءة الأشعة، الحقن الصحيحة، والتقييم السريري' },
    { icon: '💡', title: 'نصيحة للدراسة', desc: 'ربط المصطلحات الإنجليزية بالعربية، استخدام الصور، والتكرار المتباعد أفضل وسيلة لحفظ التشريح' },
  ];

  main.innerHTML = `
    <div class="page-header" style="background:linear-gradient(135deg,#6c63ff,#3b82f6)">
      <h1>💡 لمحة عامة</h1>
      <p>نظرة شاملة على علم التشريح</p>
    </div>
    <div class="overview-page">
      ${topics.map(t => `
        <div class="overview-topic">
          <span class="ot-icon">${t.icon}</span>
          <div>
            <div class="ot-title">${t.title}</div>
            <div class="ot-desc">${t.desc}</div>
          </div>
        </div>
      `).join('')}
      
      <div class="divider"></div>
      <div class="section-title" style="margin-bottom:16px">📊 الفصول دفعةً واحدة</div>
      ${CHAPTERS.map(ch => `
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="font-size:20px">${ch.icon}</span>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700">${ch.title}</div>
            <div style="font-size:12px;color:var(--text-muted)">${ch.titleEn} • ${ch.pages}</div>
          </div>
          <button onclick="openChapter(CHAPTERS.find(c=>c.id===${ch.id}))"
                  style="padding:6px 14px;background:${ch.color};color:white;border-radius:20px;font-size:12px;font-weight:700">
            فتح
          </button>
        </div>
      `).join('')}
    </div>
  `;
}

// ============ BODY IMAGES ============
function showBodyImages() {
  const main = document.getElementById('mainContent');
  setURL('body-images');
  main.innerHTML = `
    <div class="page-header" style="background:linear-gradient(135deg,#ec4899,#be185d)">
      <span class="back-btn" style="color:rgba(255,255,255,0.8)" onclick="navigateTo('home')">→ الرئيسية</span>
      <h1>🫀 صور التشريح</h1>
      <p>صور تشريحية للجسم البشري</p>
    </div>
    
    <div style="padding:16px">
      <div class="model-3d-card">
        <div class="model-3d-icon">🔭</div>
        <div class="model-3d-title">نماذج ثلاثية الأبعاد</div>
        <div class="model-3d-sub">استعرض تشريح الجسم بتقنية ثلاثية الأبعاد التفاعلية</div>
        <button class="model-3d-btn" onclick="open3DModel()">🚀 فتح النموذج</button>
      </div>

      <div class="section-title" style="margin:16px 0 12px">صور تشريحية</div>
      <div class="body-img-grid">
        ${BODY_IMAGES.map((img, i) => `
          <div class="body-img-card" onclick="openLightbox('${img.url}','${img.label}')">
            <div style="background:linear-gradient(135deg,${CHAPTERS[i]?.colorLight||'#eef'} 0%,${CHAPTERS[i]?.color||'#99f'}22 100%);height:120px;display:flex;align-items:center;justify-content:center;font-size:48px">
              ${img.emoji}
            </div>
            <div class="body-img-label">${img.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function open3DModel() {
  window.open('https://human.biodigital.com/viewer/?id=production/maleAdult/male_region_body.json&lang=ar', '_blank');
}

function openLightbox(url, label) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `
    <button class="lightbox-close" onclick="this.parentElement.remove()">✕</button>
    <div style="text-align:center">
      <img src="${url}" alt="${label}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
      <div style="display:none;width:200px;height:200px;background:rgba(255,255,255,0.1);border-radius:12px;align-items:center;justify-content:center;font-size:60px;margin:0 auto">🫀</div>
      <div style="color:white;margin-top:16px;font-size:16px;font-weight:700">${label}</div>
    </div>
  `;
  box.onclick = e => { if (e.target === box) box.remove(); };
  document.body.appendChild(box);
}

// ============ TEXT TO SPEECH ============
function speakText(text, lang) {
  if (!('speechSynthesis' in window)) {
    alert('متصفحك لا يدعم تحويل النص إلى صوت. يرجى استخدام Chrome أو Safari.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
  utterance.rate = 0.85;
  utterance.pitch = 1;
  
  showAudioPlayer(text);
  
  utterance.onstart = () => {
    document.getElementById('audioPlayPause').textContent = '⏸';
  };
  utterance.onend = () => {
    document.getElementById('audioPlayPause').textContent = '▶';
    setTimeout(hideAudioPlayer, 1500);
  };
  utterance.onerror = () => hideAudioPlayer();
  
  STATE.currentAudio = utterance;
  window.speechSynthesis.speak(utterance);
}

function showAudioPlayer(text) {
  const player = document.getElementById('audioPlayer');
  player.style.display = 'flex';
  document.getElementById('audioText').textContent = text.substring(0, 50) + (text.length > 50 ? '...' : '');
}

function hideAudioPlayer() {
  document.getElementById('audioPlayer').style.display = 'none';
}

function stopAudio() {
  window.speechSynthesis.cancel();
  hideAudioPlayer();
}

function toggleAudio() {
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
    document.getElementById('audioPlayPause').textContent = '⏸';
  } else {
    window.speechSynthesis.pause();
    document.getElementById('audioPlayPause').textContent = '▶';
  }
}

// ============ UTILITIES ============
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Handle browser back button
window.addEventListener('popstate', () => {
  handleURLRouting();
});

// Prevent audio on page unload
window.addEventListener('beforeunload', () => {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
});
