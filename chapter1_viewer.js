/**
 * MedTerm – chapter1_viewer.js
 * Complete Chapter 1 viewer with rich display, images, sections
 */

// ============ OPEN CHAPTER 1 RICH VIEW ============
function openChapter1Rich() {
  if (typeof CHAPTER1_FULL === 'undefined') {
    openChapter(CHAPTERS.find(c => c.id === 1));
    return;
  }
  const ch = CHAPTER1_FULL;
  STATE.currentChapter = ch;
  setURL('chapter/1');
  renderChapter1Detail(ch);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderChapter1Detail(ch) {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="chapter-hero" data-icon="${ch.icon}"
         style="background:linear-gradient(135deg,${darken(ch.color)},${ch.color});padding:28px 20px 32px">
      <span class="back-btn" onclick="navigateTo('chapters')">→ الفصول</span>
      <div class="ch-hero-num">الفصل 1 • صفحات ${ch.pages}</div>
      <h1 class="ch-hero-title">${ch.title}</h1>
      <p class="ch-hero-desc" style="font-size:12px;opacity:0.85">${ch.titleEn}</p>
      <p class="ch-hero-desc" style="margin-top:8px">${ch.description}</p>
      <div style="margin-top:10px;font-size:11px;opacity:0.7">📚 ${ch.author}</div>
    </div>

    <!-- ACTION CARDS -->
    <div class="ch-action-cards" style="padding:16px;gap:12px">
      <div class="ch-action" onclick="renderChapter1Sections()" style="border-color:rgba(42,111,151,0.2)">
        <div class="ca-icon">📖</div>
        <div class="ca-title">شرح الفصل</div>
        <div class="ca-sub">${ch.sections.length} موضوع مفصّل</div>
      </div>
      <div class="ch-action" onclick="renderChapter1AIExplain('doctor')" style="border-color:rgba(42,111,151,0.2)">
        <div class="ca-icon">🤖</div>
        <div class="ca-title">شرح الذكاء الاصطناعي</div>
        <div class="ca-sub">4 مصادر مختلفة</div>
      </div>
      <div class="ch-action" onclick="renderChapter1Terms()" style="border-color:rgba(42,111,151,0.2)">
        <div class="ca-icon">🌐</div>
        <div class="ca-title">المصطلحات + النطق</div>
        <div class="ca-sub">${ch.terms.length} مصطلح مع صوت</div>
      </div>
      <div class="ch-action" onclick="renderChapter1Images()" style="border-color:rgba(42,111,151,0.2)">
        <div class="ca-icon">🖼️</div>
        <div class="ca-title">صور الفصل</div>
        <div class="ca-sub">${ch.images.length} صورة تشريحية</div>
      </div>
      <div class="ch-action" onclick="openQuizForChapter(1)" style="border-color:rgba(82,183,136,0.2)">
        <div class="ca-icon">📝</div>
        <div class="ca-title">اختبار الفصل</div>
        <div class="ca-sub">${ch.quiz.length} سؤال</div>
      </div>
    </div>

    <!-- QUICK TOPICS -->
    <div style="padding:0 16px 16px">
      <div class="section-title" style="margin-bottom:12px">📋 مواضيع الفصل</div>
      ${ch.sections.map(sec => `
        <div onclick="renderSection('${sec.id}')"
             style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:8px;
                    display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:var(--shadow);
                    transition:all 0.2s;border-right:3px solid ${ch.color}"
             onmouseenter="this.style.transform='translateX(-2px)'"
             onmouseleave="this.style.transform=''">
          <span style="font-size:22px">${sec.icon}</span>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700;color:var(--text)">${sec.title}</div>
            <div style="font-size:12px;color:var(--text-muted)">${sec.titleEn}</div>
          </div>
          <span style="color:var(--text-muted);font-size:18px">←</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ============ SECTIONS VIEW ============
function renderChapter1Sections() {
  const ch = CHAPTER1_FULL;
  setURL('chapter/1/sections');
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(ch.color)},${ch.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="renderChapter1Detail(CHAPTER1_FULL)">→ الفصل 1</span>
      <div style="font-size:18px;font-weight:800">📖 شرح الفصل الأول – كامل</div>
    </div>
    ${ch.sections.map(sec => `
      <div onclick="renderSection('${sec.id}')"
           style="background:var(--bg-card);margin:8px 16px;border-radius:var(--radius);
                  padding:18px;cursor:pointer;box-shadow:var(--shadow);
                  border-right:4px solid ${ch.color};transition:all 0.2s"
           onmouseenter="this.style.transform='translateX(-3px)'"
           onmouseleave="this.style.transform=''">
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:28px">${sec.icon}</span>
          <div>
            <div style="font-size:15px;font-weight:700;color:var(--text)">${sec.title}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${sec.titleEn}</div>
          </div>
          <span style="margin-right:auto;color:var(--text-muted);font-size:18px">←</span>
        </div>
      </div>
    `).join('')}
    <div style="height:20px"></div>
  `;
}

// ============ SINGLE SECTION VIEW ============
function renderSection(sectionId) {
  const ch = CHAPTER1_FULL;
  const sec = ch.sections.find(s => s.id === sectionId);
  if (!sec) return;
  setURL(`chapter/1/section/${sectionId}`);
  const main = document.getElementById('mainContent');

  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(ch.color)},${ch.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="renderChapter1Sections()">→ مواضيع الفصل</span>
      <div style="font-size:18px;font-weight:800">${sec.icon} ${sec.title}</div>
      <div style="font-size:12px;opacity:0.8;margin-top:4px">${sec.titleEn}</div>
    </div>
    <div style="padding:16px" id="sectionContent">
      ${buildSectionContent(sec)}
    </div>
  `;
}

function buildSectionContent(sec) {
  let html = '';
  for (const item of sec.content) {
    switch(item.type) {
      case 'definition':
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:16px;margin-bottom:12px;
                      border-right:4px solid var(--primary);box-shadow:var(--shadow)">
            <div style="font-size:13px;font-weight:800;color:var(--primary);margin-bottom:6px">${item.term}</div>
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')">▶</button>
              <span style="font-size:14px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
            ${item.textEn ? `<div class="sentence-block" style="margin-top:6px">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.textEn)}','en')" style="background:var(--secondary)">▶</button>
              <span style="font-size:12px;color:var(--text-muted);font-style:italic">${item.textEn}</span>
            </div>` : ''}
          </div>`;
        break;
      case 'intro':
        html += `
          <div style="background:rgba(42,111,151,0.07);border-radius:12px;padding:14px 16px;margin-bottom:12px">
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')">▶</button>
              <span style="font-size:14px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'subheading':
        html += `<div style="font-size:16px;font-weight:800;color:var(--primary-dark);margin:20px 0 12px;padding-right:8px;border-right:3px solid var(--primary)">${item.text}</div>`;
        break;
      case 'description':
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:12px;box-shadow:var(--shadow)">
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')">▶</button>
              <span style="font-size:14px;line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'level':
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:10px;
                      box-shadow:var(--shadow);display:flex;gap:12px;align-items:flex-start">
            <div style="width:32px;height:32px;border-radius:10px;background:var(--primary);color:white;
                        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex-shrink:0">${item.num}</div>
            <div style="flex:1">
              <div style="font-size:13px;font-weight:800;color:var(--primary-dark);margin-bottom:6px">${item.term}</div>
              <div class="sentence-block">
                <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')">▶</button>
                <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
              </div>
            </div>
          </div>`;
        break;
      case 'tissue':
        const tColors = ['#2a6f97','#52b788','#f4a261','#e76f51'];
        const tColor = tColors[parseInt(item.num)-1] || '#2a6f97';
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:10px;
                      box-shadow:var(--shadow);border-right:4px solid ${tColor}">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
              <div style="width:28px;height:28px;border-radius:8px;background:${tColor};color:white;
                          display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0">${item.num}</div>
              <div style="font-size:14px;font-weight:800;color:var(--text)">${item.term}</div>
            </div>
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')" style="background:${tColor}">▶</button>
              <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'direction_table':
        html += buildDirectionTable(item.directions);
        break;
      case 'plane':
      case 'region':
      case 'cavity':
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:10px;box-shadow:var(--shadow)">
            <div style="font-size:14px;font-weight:700;color:var(--primary);margin-bottom:8px">📍 ${item.term}</div>
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')">▶</button>
              <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'sub_cavity':
        html += `
          <div style="background:rgba(42,111,151,0.05);border-radius:12px;padding:12px 14px;margin-bottom:8px;margin-right:16px;border-right:3px solid var(--primary-light)">
            <div style="font-size:13px;font-weight:700;color:var(--primary-dark);margin-bottom:6px">▸ ${item.term}</div>
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')" style="width:18px;height:18px;font-size:9px">▶</button>
              <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'numbered':
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:12px 14px;margin-bottom:8px;
                      box-shadow:var(--shadow);display:flex;gap:10px">
            <div style="width:26px;height:26px;border-radius:8px;background:var(--secondary);color:white;
                        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;flex-shrink:0">${item.num}</div>
            <div>
              <div style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:4px">${item.term}</div>
              <div class="sentence-block">
                <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')" style="background:var(--secondary)">▶</button>
                <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
              </div>
            </div>
          </div>`;
        break;
      case 'feedback':
        const isNeg = item.term.includes('السلبية');
        const fbColor = isNeg ? '#52b788' : '#f4a261';
        html += `
          <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:10px;
                      box-shadow:var(--shadow);border-right:4px solid ${fbColor}">
            <div style="font-size:13px;font-weight:800;color:${fbColor};margin-bottom:8px">${item.term}</div>
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(item.text)}','ar')" style="background:${fbColor}">▶</button>
              <span style="font-size:13px;color:var(--text);line-height:1.7">${item.text}</span>
            </div>
          </div>`;
        break;
      case 'subregions':
        html += `<div style="font-size:14px;font-weight:700;color:var(--text);margin:14px 0 8px">${item.title}</div>`;
        html += item.items.map(i => `
          <div style="background:var(--bg-card);border-radius:10px;padding:10px 14px;margin-bottom:6px;
                      box-shadow:0 2px 8px rgba(0,0,0,0.06);border-right:3px solid var(--secondary)">
            <div style="font-size:13px;font-weight:700;color:var(--primary-dark);margin-bottom:3px">${i.term}</div>
            <span style="font-size:12px;color:var(--text-muted)">${i.text}</span>
          </div>
        `).join('');
        break;
      case 'abdominal_regions':
        html += `
          <div style="margin-bottom:16px">
            <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:10px">${item.title}</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px">
              ${item.regions9.map(r => `
                <div style="background:var(--bg-card);border-radius:8px;padding:8px;text-align:center;
                            box-shadow:var(--shadow);font-size:11px;font-weight:600;color:var(--text)">${r}</div>
              `).join('')}
            </div>
            <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:10px">الأرباع الأربعة:</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">
              ${item.quadrants4.map(q => `
                <div style="background:rgba(42,111,151,0.08);border-radius:8px;padding:10px;text-align:center;
                            font-size:12px;font-weight:700;color:var(--primary)">${q}</div>
              `).join('')}
            </div>
          </div>`;
        break;
      case 'organs_list':
        html += `<div style="font-size:14px;font-weight:700;margin:12px 0 8px">${item.title}</div>`;
        html += item.items.map(i => `
          <div style="background:var(--bg-card);border-radius:10px;padding:12px 14px;margin-bottom:6px;box-shadow:var(--shadow)">
            <div style="font-size:13px;font-weight:700;color:var(--primary)">${i.cavity}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px">${i.organs}</div>
          </div>
        `).join('');
        break;
      default:
        if (item.text) html += `<p style="margin-bottom:10px;font-size:14px;line-height:1.7">${item.text}</p>`;
    }
  }
  return html;
}

function buildDirectionTable(directions) {
  return `
    <div style="overflow-x:auto;margin-bottom:16px">
      ${directions.map(d => `
        <div style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:8px;
                    box-shadow:var(--shadow);border-right:3px solid var(--primary)">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <div>
              <span style="font-size:14px;font-weight:800;color:var(--primary-dark)">${d.term}</span>
              <span style="font-size:13px;font-weight:600;color:var(--secondary);margin-right:8px"> / ${d.ar}</span>
            </div>
            <div style="display:flex;gap:6px">
              <button onclick="speakText('${d.term}','en')" 
                      style="padding:4px 10px;background:var(--primary);color:white;border-radius:12px;font-size:11px;font-weight:700">EN</button>
              <button onclick="speakText('${d.ar}','ar')" 
                      style="padding:4px 10px;background:var(--secondary);color:white;border-radius:12px;font-size:11px;font-weight:700">AR</button>
            </div>
          </div>
          <div style="font-size:13px;color:var(--text);margin-bottom:6px">📌 ${d.def}</div>
          <div style="background:rgba(42,111,151,0.07);border-radius:8px;padding:8px 10px">
            <div class="sentence-block">
              <button class="audio-play-btn" onclick="speakText('${escapeForJS(d.example)}','ar')" style="width:18px;height:18px;font-size:9px">▶</button>
              <span style="font-size:12px;color:var(--text-muted)">مثال: ${d.example}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ============ TERMS VIEW ============
function renderChapter1Terms() {
  const ch = CHAPTER1_FULL;
  setURL('chapter/1/terms');
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(ch.color)},${ch.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="renderChapter1Detail(CHAPTER1_FULL)">→ الفصل 1</span>
      <div style="font-size:18px;font-weight:800">🌐 المصطلحات + النطق</div>
      <div style="font-size:13px;opacity:0.8;margin-top:4px">${ch.terms.length} مصطلح طبي مترجم</div>
    </div>

    <!-- Search -->
    <div style="padding:12px 16px">
      <div style="background:var(--bg-card);border-radius:12px;padding:0 14px;display:flex;align-items:center;gap:10px;box-shadow:var(--shadow)">
        <span style="font-size:16px;color:var(--text-muted)">🔍</span>
        <input id="termSearch" type="text" placeholder="ابحث عن مصطلح..."
               style="width:100%;border:none;background:none;padding:12px 0;font-family:var(--font);font-size:14px;outline:none;color:var(--text);direction:rtl"
               oninput="filterTerms(this.value)"/>
      </div>
    </div>

    <div id="termsList" style="padding:0 16px 16px">
      ${ch.terms.map((t, i) => buildTermCard(t, i)).join('')}
    </div>
  `;
}

function buildTermCard(t, i) {
  return `
    <div class="term-card-full" data-search="${t.en.toLowerCase()} ${t.ar}" 
         style="background:var(--bg-card);border-radius:12px;padding:14px 16px;margin-bottom:10px;
                box-shadow:var(--shadow);border-right:3px solid var(--primary)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--primary-dark)">${t.en}</div>
          <div style="font-size:13px;color:var(--secondary);font-weight:600;margin-top:2px">${t.ar}</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:2px">النطق: ${t.pronunciation}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <button onclick="speakText('${escapeForJS(t.en)}','en')"
                  style="padding:6px 12px;background:linear-gradient(135deg,var(--primary),var(--primary-light));color:white;border-radius:20px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:4px">
            🔊 EN
          </button>
          <button onclick="speakText('${escapeForJS(t.ar)}','ar')"
                  style="padding:6px 12px;background:linear-gradient(135deg,var(--secondary),#3a9e70);color:white;border-radius:20px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:4px">
            🔊 AR
          </button>
        </div>
      </div>
      ${t.def ? `<div style="background:rgba(42,111,151,0.07);border-radius:8px;padding:8px 10px;font-size:12px;color:var(--text);line-height:1.6">${t.def}</div>` : ''}
    </div>
  `;
}

function filterTerms(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.term-card-full').forEach(card => {
    const search = card.dataset.search || '';
    card.style.display = search.includes(q) ? 'block' : 'none';
  });
}

// ============ IMAGES VIEW ============
function renderChapter1Images() {
  const ch = CHAPTER1_FULL;
  setURL('chapter/1/images');
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div style="background:linear-gradient(135deg,${darken(ch.color)},${ch.color});padding:16px 20px;color:white">
      <span class="back-btn" onclick="renderChapter1Detail(CHAPTER1_FULL)">→ الفصل 1</span>
      <div style="font-size:18px;font-weight:800">🖼️ صور الفصل الأول</div>
      <div style="font-size:13px;opacity:0.8;margin-top:4px">${ch.images.length} صورة تشريحية مشروحة</div>
    </div>
    <div style="padding:16px">
      ${ch.images.map(img => buildImageCard(img)).join('')}
    </div>
  `;
}

function buildImageCard(img) {
  return `
    <div style="background:var(--bg-card);border-radius:var(--radius);overflow:hidden;margin-bottom:20px;box-shadow:var(--shadow-lg)">
      <!-- Image Header -->
      <div style="padding:14px 16px 10px;background:var(--bg)">
        <div style="font-size:15px;font-weight:800;color:var(--text)">${img.title}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${img.titleEn}</div>
      </div>

      <!-- Image Container -->
      <div style="background:#f8f9fa;min-height:200px;position:relative;overflow:hidden;cursor:pointer"
           onclick="openImageFullscreen('${escapeForJS(img.url)}','${escapeForJS(img.fallbackUrl || img.url)}','${escapeForJS(img.title)}')">
        <img src="${img.url}"
             alt="${img.title}"
             style="width:100%;max-height:280px;object-fit:contain;display:block"
             onerror="this.src='${img.fallbackUrl || ''}';this.onerror=function(){this.parentElement.innerHTML=getFallbackImageHTML('${escapeForJS(img.title)}')}"/>
        <div style="position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,0.6);color:white;
                    padding:4px 10px;border-radius:12px;font-size:11px">
          🔍 اضغط للتكبير
        </div>
      </div>

      <!-- Labels -->
      ${img.labels && img.labels.length > 0 ? `
        <div style="padding:10px 16px;display:flex;gap:6px;flex-wrap:wrap">
          ${img.labels.map(l => `<span style="background:rgba(42,111,151,0.1);color:var(--primary);
                                              padding:3px 10px;border-radius:12px;font-size:11px;font-weight:600">${l}</span>`).join('')}
        </div>
      ` : ''}

      <!-- Description -->
      <div style="padding:10px 16px 16px">
        <div class="sentence-block">
          <button class="audio-play-btn" onclick="speakText('${escapeForJS(img.description)}','ar')">▶</button>
          <span style="font-size:13px;color:var(--text);line-height:1.7">${img.description}</span>
        </div>
      </div>
    </div>
  `;
}

function openImageFullscreen(url, fallback, title) {
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px`;
  box.innerHTML = `
    <button onclick="this.parentElement.remove()" 
            style="position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.15);color:white;
                   width:44px;height:44px;border-radius:50%;font-size:20px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer">✕</button>
    <img src="${url}" alt="${title}"
         style="max-width:100%;max-height:80vh;border-radius:12px;object-fit:contain"
         onerror="this.src='${fallback}'"/>
    <div style="color:white;margin-top:14px;font-size:15px;font-weight:700;text-align:center">${title}</div>
  `;
  box.onclick = e => { if(e.target === box) box.remove(); };
  document.body.appendChild(box);
}

function getFallbackImageHTML(title) {
  return `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:200px;background:var(--bg)">
    <span style="font-size:48px">🖼️</span>
    <div style="font-size:13px;color:var(--text-muted);margin-top:8px">${title}</div>
    <div style="font-size:11px;color:var(--text-light);margin-top:4px">الصورة غير متاحة</div>
  </div>`;
}

// ============ AI EXPLAIN VIEW ============
function renderChapter1AIExplain(source) {
  const ch = CHAPTER1_FULL;
  openExplainPage(1, source);
}

// ============ HELPER ============
function escapeForJS(str) {
  if (!str) return '';
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');
}

// Override openChapter for chapter 1 to use rich view
const _originalOpenChapter = window.openChapter;
window.openChapter = function(chapter) {
  if (!chapter) return;
  if (chapter.id === 1 && typeof CHAPTER1_FULL !== 'undefined') {
    STATE.currentChapter = CHAPTER1_FULL;
    setURL('chapter/1');
    renderChapter1Detail(CHAPTER1_FULL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    if (_originalOpenChapter) _originalOpenChapter(chapter);
  }
};
