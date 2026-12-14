(() => {
  'use strict';

  const STORAGE_KEY = 'resume_ppt_edits_v3';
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
          x: cm(0.60), y: cm(topCm), w: cm(17.85), h: cm(0.44),
          fontFace: 'Microsoft YaHei', fontSize: 10.8, bold: true, color: BLUE, margin: 0
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: cm(0.60), y: cm(topCm + 0.43), w: cm(17.85), h: cm(0.035),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addDashLine = (slide, topCm, heightCm) => {
        slide.addShape(pptx.ShapeType.line, {
          x: cm(0.76), y: cm(topCm), w: 0, h: cm(heightCm),
          line: { color: BLUE, width: 0.9, dashType: 'dash' }
        });
      };

      const addDot = (slide, topCm, offsetY = 0.13) => {
        slide.addShape(pptx.ShapeType.ellipse, {
          x: cm(0.69), y: cm(topCm + offsetY), w: cm(0.14), h: cm(0.14),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addProj = (slide, topCm, hCm, prefix) => {
        addDot(slide, topCm);
        slide.addText(val(`${prefix}_title`), {
          x: cm(0.94), y: cm(topCm), w: cm(13.95), h: cm(0.40),
          fontFace: 'Microsoft YaHei', fontSize: 9.4, bold: true, color: DARK, margin: 0
        });
        slide.addText(val(`${prefix}_period`), {
          x: cm(14.95), y: cm(topCm), w: cm(3.50), h: cm(0.40),
          fontFace: 'Microsoft YaHei', fontSize: 9.0, color: BLUE, align: 'right', margin: 0
        });
        slide.addText([
          { text: '• 内容与方法：', options: { bold: true, fontSize: 8.3, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_focus`) + '\n', options: { fontSize: 8.3, fontFace: 'SimSun', color: DARK } },
          { text: '• 工作成果：', options: { bold: true, fontSize: 8.3, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_result`), options: { fontSize: 8.3, fontFace: 'SimSun', color: DARK } }
        ], {
          x: cm(0.94), y: cm(topCm + 0.40), w: cm(17.51), h: cm(hCm - 0.40),
          valign: 'top', margin: 0, lineSpacingMultiple: 1.09
        });
      };

      // Single-page Slide 1
      const s1 = pptx.addSlide();
      s1.addImage({ data: bannerData, x: cm(0.60), y: cm(0.28), w: cm(4.95), h: cm(1.32) });
      s1.addImage({ data: portraitData, x: cm(16.30), y: cm(0.30), w: cm(2.15), h: cm(2.85) });
      s1.addText(val('name'), {
        x: cm(9.00), y: cm(0.30), w: cm(4.00), h: cm(0.95),
        fontFace: 'STXinwei', fontSize: 22, bold: true, color: DARK, margin: 0
      });
      s1.addText([
        { text: val('meta1') + '\n', options: { fontSize: 9.0, fontFace: 'SimSun', color: DARK } },
        { text: val('meta2') + '\n', options: { fontSize: 9.0, fontFace: 'SimSun', color: DARK } },
        { text: val('meta3'), options: { fontSize: 8.8, fontFace: 'Times New Roman', color: MUTED } }
      ], { x: cm(0.60), y: cm(1.62), w: cm(15.45), h: cm(1.48), margin: 0, lineSpacingMultiple: 1.22 });

      addSection(s1, val('s1_edu_title'), 3.16);
      const addEdu = (topCm, prefix) => {
        const cols = [
          [0.60, 3.25, `${prefix}_period`, 'left'],
          [3.90, 3.70, `${prefix}_school`, 'left'],
          [7.65, 4.75, `${prefix}_major`, 'left'],
          [12.45, 2.80, `${prefix}_degree`, 'left'],
          [15.35, 3.10, `${prefix}_gpa`, 'right']
        ];
        for (const [x, w, k, align] of cols) {
          s1.addText(val(k), {
            x: cm(x), y: cm(topCm), w: cm(w), h: cm(0.38),
            fontFace: 'SimSun', fontSize: 9.0, bold: true, color: DARK, align, margin: 0
          });
        }
        s1.addText(val(`${prefix}_courses`), {
          x: cm(0.78), y: cm(topCm + 0.38), w: cm(17.67), h: cm(0.40),
          fontFace: 'SimSun', fontSize: 8.0, color: MUTED, valign: 'top', margin: 0
        });
      };
      addEdu(3.68, 'edu1');
      addEdu(4.56, 'edu2');

      addSection(s1, val('s1_proj_title'), 5.42);
      addDashLine(s1, 6.10, 8.70);
      addProj(s1, 5.96, 2.38, 'p1');
      addProj(s1, 8.44, 2.02, 'p2');
      addProj(s1, 10.56, 2.68, 'p3');
      addProj(s1, 13.34, 1.65, 'p4');

      addSection(s1, val('s1_pub_title'), 15.10);
      const pubRuns = ['pub1', 'pub2', 'pub3', 'pub4', 'pub5', 'pub6', 'pub7'].map(k => ({
        text: val(k) + '\n',
        options: { fontFace: 'Times New Roman', fontSize: 7.15, color: DARK }
      }));
      s1.addText(pubRuns, {
        x: cm(0.60), y: cm(15.62), w: cm(17.85), h: cm(2.85),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.15
      });

      addSection(s1, val('s1_awd_title'), 18.55);
      const awdRuns = ['awd1', 'awd2', 'awd3', 'awd4', 'awd5'].map(k => ({
        text: `• ${val(k)}\n`,
        options: { fontFace: 'SimSun', fontSize: 8.3, color: DARK }
      }));
      s1.addText(awdRuns, {
        x: cm(0.60), y: cm(19.08), w: cm(17.85), h: cm(3.00),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.18
      });

      addSection(s1, val('s1_prac_title'), 22.10);
      addDashLine(s1, 22.76, 1.55);
      const pracTops = [22.64, 23.48, 24.04];
      ['pr1', 'pr2', 'pr3'].forEach((pr, idx) => {
        const top = pracTops[idx];
        addDot(s1, top, 0.11);
        s1.addText([
          { text: `${val(`${pr}_title`)}：`, options: { fontFace: 'Microsoft YaHei', fontSize: 8.4, bold: true, color: DARK } },
          { text: val(`${pr}_desc`), options: { fontFace: 'SimSun', fontSize: 8.3, color: DARK } }
        ], {
          x: cm(0.94), y: cm(top), w: cm(14.00), h: cm(0.72),
          valign: 'top', margin: 0, lineSpacingMultiple: 1.12
        });
        s1.addText(val(`${pr}_period`), {
          x: cm(14.95), y: cm(top), w: cm(3.50), h: cm(0.36),
          fontFace: 'Microsoft YaHei', fontSize: 8.4, color: BLUE, align: 'right', margin: 0
        });
      });

      addSection(s1, val('s1_hobby_title'), 24.85);
      s1.addText([
        { text: `• ${val('hob1')}\n`, options: { fontFace: 'SimSun', fontSize: 8.45, color: DARK } },
        { text: `• ${val('hob2')}`, options: { fontFace: 'SimSun', fontSize: 8.45, color: DARK } }
      ], { x: cm(0.60), y: cm(25.40), w: cm(17.85), h: cm(1.55), valign: 'top', margin: 0, lineSpacingMultiple: 1.18 });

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
