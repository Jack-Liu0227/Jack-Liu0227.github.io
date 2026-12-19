(() => {
  'use strict';

  const STORAGE_KEY = 'resume_ppt_edits_v6';
  const editToggle = document.getElementById('resume-edit-toggle');
  const resetBtn = document.getElementById('resume-reset-btn');
  const exportPptxBtn = document.getElementById('resume-export-pptx');
  const printBtn = document.getElementById('resume-print-btn');
  const saveStatus = document.getElementById('resume-save-status');
  const workspace = document.getElementById('resume-workspace');
  const editableEls = [...document.querySelectorAll('[data-key]')];

  const defaults = {};
  for (const node of editableEls) {
    defaults[node.dataset.key] = node.textContent;
  }

  let isEditing = false;

  function showStatus(msg) {
    saveStatus.textContent = msg;
    clearTimeout(showStatus._t);
    showStatus._t = setTimeout(() => {
      saveStatus.textContent = '';
    }, 2500);
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      for (const node of editableEls) {
        const k = node.dataset.key;
        if (typeof saved[k] === 'string') node.textContent = saved[k];
      }
    } catch {
      // Ignore storage errors
    }
  }

  function persist() {
    const data = {};
    for (const node of editableEls) {
      data[node.dataset.key] = node.textContent;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      showStatus('已自动保存至浏览器本地');
    } catch {
      showStatus('本地保存失败');
    }
  }

  function setEditing(enabled) {
    isEditing = enabled;
    workspace.classList.toggle('is-editing', enabled);
    editToggle.setAttribute('aria-pressed', String(enabled));
    editToggle.textContent = enabled ? '退出编辑模式' : '开启编辑模式';
    editToggle.classList.toggle('active', enabled);
    for (const node of editableEls) {
      node.contentEditable = enabled ? 'true' : 'false';
    }
    showStatus(enabled ? '已开启在线编辑（点击任意文字即可修改）' : '已退出编辑模式');
  }

  function val(key) {
    const node = document.querySelector(`[data-key="${key}"]`);
    return node ? node.textContent.trim() : (defaults[key] || '');
  }

  async function toBase64(url) {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function exportCurrentPptx() {
    if (typeof window.PptxGenJS !== 'function') {
      showStatus('在线 PPTX 生成库未加载，转为下载预制版 PPTX');
      window.location.href = 'assets/resume/刘宇杰_求职简历.pptx';
      return;
    }

    exportPptxBtn.disabled = true;
    showStatus('正在生成 PPTX...');

    try {
      const pptx = new window.PptxGenJS();
      pptx.defineLayout({ name: 'A4_PORTRAIT', width: 7.5, height: 10.835 }); // 19.05cm x 27.52cm
      pptx.layout = 'A4_PORTRAIT';

      const BLUE = '0070C0';
      const DARK = '1E293B';
      const MUTED = '475569';
      const cm = v => v / 2.54;

      const [bannerData, portraitData] = await Promise.all([
        toBase64('assets/logos/header_banner.png'),
        toBase64('avatar.png')
      ]);

      const addSection = (slide, title, topCm) => {
        slide.addText(title, {
          x: cm(0.45), y: cm(topCm), w: cm(18.15), h: cm(0.48),
          fontFace: 'Microsoft YaHei', fontSize: 12.0, bold: true, color: BLUE, margin: 0
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: cm(0.45), y: cm(topCm + 0.48), w: cm(18.15), h: cm(0.038),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addDashLine = (slide, topCm, heightCm) => {
        slide.addShape(pptx.ShapeType.line, {
          x: cm(0.61), y: cm(topCm), w: 0, h: cm(heightCm),
          line: { color: BLUE, width: 1.0, dashType: 'dash' }
        });
      };

      const addDot = (slide, topCm, offsetY = 0.14) => {
        slide.addShape(pptx.ShapeType.ellipse, {
          x: cm(0.54), y: cm(topCm + offsetY), w: cm(0.14), h: cm(0.14),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addProj = (slide, topCm, hCm, prefix) => {
        addDot(slide, topCm);
        slide.addText(val(`${prefix}_title`), {
          x: cm(0.79), y: cm(topCm), w: cm(14.15), h: cm(0.45),
          fontFace: 'Microsoft YaHei', fontSize: 10.6, bold: true, color: DARK, margin: 0
        });
        slide.addText(val(`${prefix}_period`), {
          x: cm(15.00), y: cm(topCm), w: cm(3.60), h: cm(0.45),
          fontFace: 'Microsoft YaHei', fontSize: 9.9, color: BLUE, align: 'right', margin: 0
        });
        slide.addText([
          { text: '• 内容与方法：', options: { bold: true, fontSize: 9.55, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_focus`) + '\n', options: { fontSize: 9.55, fontFace: 'SimSun', color: DARK } },
          { text: '• 工作成果：', options: { bold: true, fontSize: 9.55, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_result`), options: { fontSize: 9.55, fontFace: 'SimSun', color: DARK } }
        ], {
          x: cm(0.79), y: cm(topCm + 0.45), w: cm(17.81), h: cm(hCm - 0.45),
          valign: 'top', margin: 0, lineSpacingMultiple: 1.15
        });
      };

      // Single-page Slide 1
      const s1 = pptx.addSlide();
      s1.addImage({ data: bannerData, x: cm(0.45), y: cm(0.20), w: cm(4.90), h: cm(1.30) });
      s1.addImage({ data: portraitData, x: cm(16.50), y: cm(0.20), w: cm(2.10), h: cm(3.00) });
      s1.addText(val('name'), {
        x: cm(8.80), y: cm(0.22), w: cm(4.00), h: cm(0.95),
        fontFace: 'STXinwei', fontSize: 24.5, bold: true, color: DARK, margin: 0
      });
      s1.addText([
        { text: val('meta1') + '\n', options: { fontSize: 9.9, fontFace: 'SimSun', color: DARK } },
        { text: val('meta2') + '\n', options: { fontSize: 9.9, fontFace: 'SimSun', color: DARK } },
        { text: val('meta3'), options: { fontSize: 9.7, fontFace: 'Times New Roman', color: MUTED } }
      ], { x: cm(0.45), y: cm(1.56), w: cm(15.85), h: cm(1.56), margin: 0, lineSpacingMultiple: 1.24 });

      addSection(s1, val('s1_edu_title'), 3.20);
      const addEdu = (topCm, prefix) => {
        const cols = [
          [0.45, 3.65, `${prefix}_period`, 'left'],
          [4.15, 3.70, `${prefix}_school`, 'left'],
          [7.90, 4.75, `${prefix}_major`, 'left'],
          [12.70, 2.70, `${prefix}_degree`, 'left'],
          [15.45, 3.15, `${prefix}_gpa`, 'right']
        ];
        for (const [x, w, k, align] of cols) {
          s1.addText(val(k), {
            x: cm(x), y: cm(topCm), w: cm(w), h: cm(0.43),
            fontFace: 'SimSun', fontSize: 9.9, bold: true, color: DARK, align, margin: 0
          });
        }
        s1.addText(val(`${prefix}_courses`), {
          x: cm(0.65), y: cm(topCm + 0.43), w: cm(17.95), h: cm(0.44),
          fontFace: 'SimSun', fontSize: 9.05, color: MUTED, valign: 'top', margin: 0
        });
      };
      addEdu(3.76, 'edu1');
      addEdu(4.70, 'edu2');

      addSection(s1, val('s1_skill_title'), 5.64);
      const skillRuns = [1, 2, 3].flatMap((i, idx) => ([
        { text: `• ${val(`sk${i}_head`)}`, options: { bold: true, fontFace: 'SimSun', fontSize: 9.55, color: DARK } },
        { text: val(`sk${i}_desc`) + (idx < 2 ? '\n' : ''), options: { fontFace: 'SimSun', fontSize: 9.55, color: DARK } }
      ]));
      s1.addText(skillRuns, {
        x: cm(0.45), y: cm(6.20), w: cm(18.15), h: cm(2.75),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.15
      });

      addSection(s1, val('s1_proj_title'), 8.95);
      addDashLine(s1, 9.65, 7.75);
      addProj(s1, 9.51, 2.30, 'p1');
      addProj(s1, 11.90, 1.80, 'p2');
      addProj(s1, 13.78, 1.92, 'p3');
      addProj(s1, 15.78, 1.85, 'p4');

      addSection(s1, val('s1_pub_title'), 17.78);
      const pubRuns = ['pub1', 'pub2', 'pub3', 'pub4', 'pub5', 'pub6', 'pub7'].map((k, idx) => ({
        text: val(k) + (idx < 6 ? '\n' : ''),
        options: { fontFace: 'Times New Roman', fontSize: 8.4, color: DARK }
      }));
      s1.addText(pubRuns, {
        x: cm(0.45), y: cm(18.34), w: cm(18.15), h: cm(4.35),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.18
      });

      addSection(s1, val('s1_awd_title'), 22.72);
      const awdRuns = ['awd1', 'awd2', 'awd3', 'awd4', 'awd5'].map((k, idx) => ({
        text: `• ${val(k)}` + (idx < 4 ? '\n' : ''),
        options: { fontFace: 'SimSun', fontSize: 9.6, color: DARK }
      }));
      s1.addText(awdRuns, {
        x: cm(0.45), y: cm(23.28), w: cm(18.15), h: cm(2.60),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.24
      });

      addSection(s1, val('s1_hobby_title'), 26.05);
      s1.addText(`• ${val('hob1')}`, {
        x: cm(0.45), y: cm(26.60), w: cm(18.15), h: cm(0.65),
        fontFace: 'SimSun', fontSize: 9.6, color: DARK, valign: 'top', margin: 0, lineSpacingMultiple: 1.18
      });

      await pptx.writeFile({ fileName: '刘宇杰_求职简历_自定义.pptx' });
      showStatus('已导出当前编辑为 PPTX');
    } catch (err) {
      console.error(err);
      showStatus('导出失败，请尝试下载预制版 PPTX');
    } finally {
      exportPptxBtn.disabled = false;
    }
  }

  for (const node of editableEls) {
    node.addEventListener('input', persist);
  }

  editToggle.addEventListener('click', () => setEditing(!isEditing));

  resetBtn.addEventListener('click', () => {
    for (const node of editableEls) {
      node.textContent = defaults[node.dataset.key];
    }
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* Ignore */ }
    showStatus('已重置为默认简历内容');
  });

  exportPptxBtn.addEventListener('click', exportCurrentPptx);
  printBtn.addEventListener('click', () => window.print());

  loadSaved();
})();
