(() => {
  'use strict';

  const STORAGE_KEY = 'resume_ppt_edits_v2';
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
          x: cm(0.65), y: cm(topCm), w: cm(17.75), h: cm(0.54),
          fontFace: 'Microsoft YaHei', fontSize: 12, bold: true, color: BLUE, margin: 0
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: cm(0.65), y: cm(topCm + 0.54), w: cm(17.75), h: cm(0.04),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addDashLine = (slide, topCm, heightCm) => {
        slide.addShape(pptx.ShapeType.line, {
          x: cm(0.83), y: cm(topCm), w: 0, h: cm(heightCm),
          line: { color: BLUE, width: 1, dashType: 'dash' }
        });
      };

      const addDot = (slide, topCm) => {
        slide.addShape(pptx.ShapeType.ellipse, {
          x: cm(0.75), y: cm(topCm + 0.14), w: cm(0.16), h: cm(0.16),
          fill: { color: BLUE }, line: { color: BLUE, width: 0 }
        });
      };

      const addProj = (slide, topCm, hCm, prefix, resultKeys) => {
        addDot(slide, topCm);
        slide.addText(val(`${prefix}_title`), {
          x: cm(1.02), y: cm(topCm), w: cm(13.75), h: cm(0.50),
          fontFace: 'Microsoft YaHei', fontSize: 10.2, bold: true, color: DARK, margin: 0
        });
        slide.addText(val(`${prefix}_period`), {
          x: cm(14.80), y: cm(topCm), w: cm(3.60), h: cm(0.50),
          fontFace: 'Microsoft YaHei', fontSize: 10, color: BLUE, align: 'right', margin: 0
        });
        const runs = [
          { text: '• 研究内容：', options: { bold: true, fontSize: 9.3, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_content`) + '\n', options: { fontSize: 9.3, fontFace: 'SimSun', color: DARK } },
          { text: '• 研究方法：', options: { bold: true, fontSize: 9.3, fontFace: 'SimSun', color: DARK } },
          { text: val(`${prefix}_method`) + '\n', options: { fontSize: 9.3, fontFace: 'SimSun', color: DARK } },
          { text: '• 工作成果：', options: { bold: true, fontSize: 9.3, fontFace: 'SimSun', color: DARK } }
        ];
        if (resultKeys.length === 1) {
          runs.push({ text: val(resultKeys[0]), options: { fontSize: 9.3, fontFace: 'SimSun', color: DARK } });
        } else {
          runs.push({ text: '\n', options: { fontSize: 9.3 } });
          for (const rk of resultKeys) {
            runs.push({ text: `  - ${val(rk)}\n`, options: { fontSize: 8.9, fontFace: 'SimSun', color: DARK } });
          }
        }
        slide.addText(runs, {
          x: cm(1.02), y: cm(topCm + 0.50), w: cm(17.38), h: cm(hCm - 0.50),
          valign: 'top', margin: 0, lineSpacingMultiple: 1.13
        });
      };

      // Slide 1
      const s1 = pptx.addSlide();
      s1.addImage({ data: bannerData, x: cm(0.65), y: cm(0.35), w: cm(5.45), h: cm(1.45) });
      s1.addImage({ data: portraitData, x: cm(16.05), y: cm(0.42), w: cm(2.35), h: cm(3.12) });
      s1.addText(val('name'), {
        x: cm(9.6), y: cm(0.42), w: cm(4.0), h: cm(1.05),
        fontFace: 'STXinwei', fontSize: 24, bold: true, color: DARK, margin: 0
      });
      s1.addText([
        { text: val('meta1') + '\n', options: { fontSize: 10, fontFace: 'SimSun', color: DARK } },
        { text: val('meta2') + '\n', options: { fontSize: 10, fontFace: 'SimSun', color: DARK } },
        { text: val('meta3'), options: { fontSize: 9.5, fontFace: 'Times New Roman', color: MUTED } }
      ], { x: cm(0.65), y: cm(1.88), w: cm(15.1), h: cm(1.48), margin: 0, lineSpacingMultiple: 1.25 });

      addSection(s1, val('s1_edu_title'), 3.55);
      const addEdu = (topCm, prefix) => {
        const cols = [
          [0.65, 3.45, `${prefix}_period`, 'left'],
          [4.15, 3.70, `${prefix}_school`, 'left'],
          [7.90, 4.75, `${prefix}_major`, 'left'],
          [12.70, 2.55, `${prefix}_degree`, 'left'],
          [15.30, 3.10, `${prefix}_gpa`, 'right']
        ];
        for (const [x, w, k, align] of cols) {
          s1.addText(val(k), {
            x: cm(x), y: cm(topCm), w: cm(w), h: cm(0.48),
            fontFace: 'SimSun', fontSize: 10, bold: true, color: DARK, align, margin: 0
          });
        }
        s1.addText(val(`${prefix}_courses`), {
          x: cm(0.85), y: cm(topCm + 0.50), w: cm(17.55), h: cm(0.82),
          fontFace: 'SimSun', fontSize: 9.0, color: MUTED, valign: 'top', margin: 0
        });
      };
      addEdu(4.20, 'edu1');
      addEdu(5.65, 'edu2');

      addSection(s1, val('s1_proj_title'), 6.95);
      addDashLine(s1, 7.90, 18.2);
      addProj(s1, 7.68, 5.95, 'p1', ['p1_r1', 'p1_r2', 'p1_r3']);
      addProj(s1, 13.80, 5.75, 'p2', ['p2_r1', 'p2_r2', 'p2_r3']);
      addProj(s1, 19.72, 7.15, 'p3', ['p3_r1', 'p3_r2', 'p3_r3']);

      // Slide 2
      const s2 = pptx.addSlide();
      addSection(s2, val('s2_proj_title'), 0.55);
      addDashLine(s2, 1.45, 1.75);
      addProj(s2, 1.25, 2.75, 'p4', ['p4_r1']);

      addSection(s2, val('s2_pub_title'), 4.18);
      const pubRuns = ['pub1', 'pub2', 'pub3', 'pub4', 'pub5', 'pub6', 'pub7'].map(k => ({
        text: val(k) + '\n',
        options: { fontFace: 'Times New Roman', fontSize: 8.85, color: DARK }
      }));
      s2.addText(pubRuns, {
        x: cm(0.65), y: cm(4.82), w: cm(17.75), h: cm(6.75),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.12
      });

      addSection(s2, val('s2_awd_title'), 11.75);
      const awdRuns = ['awd1', 'awd2', 'awd3', 'awd4', 'awd5', 'awd6'].map(k => ({
        text: `• ${val(k)}\n`,
        options: { fontFace: 'SimSun', fontSize: 9.4, color: DARK }
      }));
      s2.addText(awdRuns, {
        x: cm(0.65), y: cm(12.40), w: cm(17.75), h: cm(4.65),
        valign: 'top', margin: 0, lineSpacingMultiple: 1.15
      });

      addSection(s2, val('s2_prac_title'), 17.20);
      addDashLine(s2, 18.05, 3.85);
      ['pr1', 'pr2', 'pr3'].forEach((pr, idx) => {
        const top = 17.87 + idx * 1.48;
        addDot(s2, top);
        s2.addText(val(`${pr}_title`), {
          x: cm(1.02), y: cm(top), w: cm(13.5), h: cm(0.48),
          fontFace: 'Microsoft YaHei', fontSize: 10.5, bold: true, color: DARK, margin: 0
        });
        s2.addText(val(`${pr}_period`), {
          x: cm(14.55), y: cm(top), w: cm(3.85), h: cm(0.48),
          fontFace: 'Microsoft YaHei', fontSize: 10, color: BLUE, align: 'right', margin: 0
        });
        s2.addText(val(`${pr}_desc`), {
          x: cm(1.02), y: cm(top + 0.50), w: cm(17.38), h: cm(0.80),
          fontFace: 'SimSun', fontSize: 9.5, color: DARK, margin: 0
        });
      });

      addSection(s2, val('s2_hobby_title'), 22.70);
      s2.addText([
        { text: `• ${val('hob1')}\n`, options: { fontFace: 'SimSun', fontSize: 9.6, color: DARK } },
        { text: `• ${val('hob2')}`, options: { fontFace: 'SimSun', fontSize: 9.6, color: DARK } }
      ], { x: cm(0.65), y: cm(23.37), w: cm(17.75), h: cm(2.20), valign: 'top', margin: 0, lineSpacingMultiple: 1.18 });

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
