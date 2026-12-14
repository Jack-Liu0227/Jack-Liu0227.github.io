window.homepageContent = {
  zh: {
    lang: 'zh-CN',
    title: '刘宇杰 | Yujie Liu',
    description: '刘宇杰的学术个人主页 - 西安交通大学材料科学与工程学院',
    profile: {
      name: '刘宇杰',
      position: '博士研究生（硕博连读）',
      supervisor: '导师：Turab Lookman 教授（美国物理学会会士 APS Fellow）',
      badges: ['中共党员', '英语 CET-6', 'GPA: 3.958/5', '材料信息学', '机器学习预测', '大模型逆向设计', 'AI Agent'],
      affiliations: [
        '西安交通大学 材料科学与工程学院',
        '金属材料强度国家重点实验室 / 多孔金属材料国家重点实验室'
      ],
      emails: [
        { text: 'liu_yujie@stu.xjtu.edu.cn', address: 'liu_yujie@stu.xjtu.edu.cn' }
      ],
      phone: '176-7117-1543',
      links: [
        { text: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=jOu_s-sAAAAJ' },
        { text: 'GitHub', url: 'https://github.com/Jack-Liu0227' }
      ]
    },
    sections: {
      about: {
        title: '个人简介',
        paragraphs: [
          '我是西安交通大学材料科学与工程学院硕博连读研究生，导师为 **Turab Lookman 教授**（美国物理学会会士 APS Fellow，前美国洛斯阿拉莫斯国家实验室资深科学家）。本科毕业于武汉理工大学新能源材料与器件专业（保研至西安交通大学）。',
          '我的研究方向为**材料信息学（Materials Informatics）**，关注如何提高机器学习与大语言模型（LLMs）在材料性能预测中的准确性与外推能力，并将其用于新材料的逆向设计。目前的工作沿三条主线展开：一是建立晶格热导率与弹性性质的快速预测模型，并以大语言模型辅助设计超低晶格热导率硫族化物；二是评估大语言模型在合金力学性能预测中的分布外（OOD）泛化能力，同时建设开源金属材料数据库作为数据基础；三是将上述方法封装为科研智能体，使文献调研、候选筛选到实验方案起草的流程自动化。相关成果发表于 ***Advanced Science***（第一作者）、***Advanced Materials***、***Applied Physics Letters*** 等期刊。',
          '科研之外，我长期关注 AI 编程工具与 Vibe Coding 开发方式，个人工作流从单一 Agent 逐步迭代到多 Agent 任务看板协同，相关智能体作品获中国教育技术协会“AI+教育”创新应用技能大赛全国二等奖。平时喜欢打篮球、听音乐。欢迎各位学术同仁与朋友交流合作！'
        ],
        skillsTitle: '核心技术栈：',
        skills: [
          'Python（PyTorch / pymatgen / FastAPI）',
          'TypeScript / React',
          'Rust（Tauri）',
          'Docker / PostgreSQL',
          'AI Agent & MCP 开发'
        ]
      },
      education: {
        title: '教育背景',
        items: [
          {
            period: '2023.09 — 至今',
            institution: '西安交通大学 (985)',
            degree: '材料科学与工程（保研） · 硕博连读（工学博士在读）',
            gpa: 'GPA：3.958 / 5',
            supervisor: '导师：Turab Lookman 教授（APS Fellow）',
            courses: '主修课程：计算方法、有限元方法及 CAE 软件应用、计算材料学、Physical Properties of Materials 等。'
          },
          {
            period: '2019.09 — 2023.07',
            institution: '武汉理工大学 (211)',
            degree: '新能源材料与器件 · 工学学士',
            gpa: 'GPA：3.92 / 5',
            courses: '主修课程：物理化学、材料科学基础、固体物理、半导体物理、新能源材料制备与性能实验等。'
          }
        ]
      },
      projects: {
        title: '核心科研项目',
        items: [
          {
            period: '2025.09 — 至今',
            title: '大语言模型在金属材料中的性能预测与设计（含开源数据库 matdb）',
            role: '课题负责人',
            content: '评估通用大语言模型对合金力学性能的预测能力，重点刻画其面对陌生成分、工艺与性能区间时的分布外（OOD）泛化表现，并建设支撑该研究的开源金属材料数据库 matdb。',
            method: '以 Wasserstein 距离量化测试数据相对训练分布的偏移程度，构建大语言模型合金性能预测的 OOD 基准，并对比“陌生成分/工艺”与“前所未有的性能值”两类外推场景下的失效模式；基于 Web 前端 + 后端服务 + PostgreSQL（Docker Compose）开发 matdb，收录铝合金、高熵合金（HEA）、钢与钛合金数据，提供按数据集授权访问、SHA-256 校验的固定版本下载、基线模型预测与多目标成分逆向设计接口。',
            results: [
              'Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials informatics: Emergence to autonomous discovery in the age of ai**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">二作 · 顶刊</span> <span class="paper-tag hot">高被引</span>',
              '**Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>',
              '**Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>',
              '开源金属材料数据库 **matdb**：[Jack-Liu0227/AlloyDatabase](https://github.com/Jack-Liu0227/AlloyDatabase)（铝合金 / HEA / 钢 / 钛合金数据检索、校验下载、性能预测与多目标逆向设计） <span class="paper-tag">开源平台</span>'
            ]
          },
          {
            period: '2023.09 — 2025.09',
            title: '基于机器学习与大语言模型的材料性质预测与逆向设计',
            role: '课题负责人',
            content: '建立晶格热导率与弹性性质的机器学习快速预测模型，并在此基础上以大语言模型辅助逆向设计超低晶格热导率硫族化物。',
            method: '采用物理信息机器学习（PINK）预测晶格热导率，利用卷积神经网络（CNN）预测无机晶体弹性性质；结合晶体图神经网络（GNN）性质预测模型与大语言模型，完成超低晶格热导率硫族化物的筛选与逆向设计。',
            results: [
              '**Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">一作 · 顶刊</span>',
              '**Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">一作</span>',
              '**刘宇杰#**，王振宇#，雷航#，张国宇，咸家伟，高志斌*，孙军，宋海峰，丁向东*. **卷积神经网络辅助无机晶体弹性性质预测**. *物理学报 (Acta Physica Sinica)*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">共一</span>'
            ]
          },
          {
            period: '2025.03 — 至今',
            title: '科研 AI Agent 智能体架构与自动化工作流（Vibe Coding · 含 KappaPilot）',
            role: '课题负责人',
            content: '将大语言模型智能体引入科研流程，覆盖文献调研、数据分析、材料设计与实验方案生成等环节。代表性系统 **KappaPilot** 延续上述 Ag 基硫族化物超低晶格热导率研究，面向该体系开展自动化材料设计。',
            method: '基于 Cursor → Augment Code → Trae/Qoder → Claude Code/Codex/OpenCode → WorkBuddy → Pi → Multica/Orca/AionUI 工具链迭代开发，由单一 Agent 逐步过渡到任务看板驱动的多 Agent 协同。KappaPilot 采用 Tauri 桌面端 + OpenCode 智能体运行时 + 带身份认证的浏览器网关架构，通过 MCP 接入 OpenAlex、Materials Project、Zotero 等数据源，以可编辑工作流串联文献与晶体数据调研、AI4Kappa 热导率筛选（300 K）、候选结构逆向生成、声子与稳定性校验及实验方案起草，研究对象限定为不超过四元的 Ag 基硫族化合物。',
            results: [
              '开源热导率研究智能体 **KappaPilot**：[Jack-Liu0227/KappaPilot](https://github.com/Jack-Liu0227/KappaPilot)（面向 Ag 基硫族化物低晶格热导率材料设计，支持三维晶体结构预览、跨对话任务看板与全流程证据留痕） <span class="paper-tag">开源智能体</span>',
              '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**：《启途智学——与AI共成长，启发新思维》（团队负责人，大学生AI创新创业组 · 大学生OPC创新创业 AI Agent，2026年11月）',
              '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**：《览籍智研——个人科研辅助 Agent》（团队成员，AI+教科研服务创新赛道，2026年11月）',
              '玻尔 + SciMaster 科研智能体开发大赛——ResearchMind 队（**优秀奖**，2026年1月）',
              '西安交通大学“人工智能先导计划”——“火山杯”人工智能创新大赛（交小智平台）：《深度调研助手》（**三等奖**，科研增效赛道，2025年7月）'
            ]
          },
          {
            period: '2021.01 — 2022.09',
            title: '碳基材料用于分相传输 Zn 空气电池正极',
            role: '国家级大创项目负责人',
            content: '制备用于分相传输锌空气电池正极的碳基双功能多孔骨架，并优化其制备工艺。',
            method: '采用 3D 打印成型，结合冷冻干燥、碳化与电沉积工艺，调控骨架孔结构与电化学性能。',
            results: [
              '国家授权发明专利一项：《一种基于 3D 打印的锌空气电池复合正极的制备方法》（已授权，第二发明人）'
            ]
          }
        ]
      },
      publications: {
        title: '代表性学术论文 (Selected Publications)',
        scholarNote: '（仅展示第一作者/共同第一作者与第二作者代表性论文，全部论文详见 Google Scholar）',
        scholarLinkText: '查看 Google Scholar 完整论文列表 ↗',
        scholarUrl: 'https://scholar.google.com/citations?hl=en&user=jOu_s-sAAAAJ',
        items: [
          '[1] **Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">一作 · 顶刊</span>',
          '[2] Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials Informatics: Emergence to Autonomous Discovery in the Age of AI**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">二作 · 顶刊</span> <span class="paper-tag hot">高被引</span>',
          '[3] Yuzhou Hao, **Yujie Liu**, Xuejie Li, Turab Lookman, Xiangdong Ding, Jun Sun, Zhibin Gao*. **LLM-driven discovery for carbon allotropes with bond-network entropy**. ***Applied Physics Letters***, 2026, 128(10): 102103. [DOI: 10.1063/5.0314279](https://doi.org/10.1063/5.0314279) <span class="paper-tag">二作</span>',
          '[4] **Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">一作</span>',
          '[5] **刘宇杰#**，王振宇#，雷航#，张国宇，咸家伟，高志斌*，孙军，宋海峰，丁向东*. **卷积神经网络辅助无机晶体弹性性质预测**. *物理学报 (Acta Physica Sinica)*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">共一</span>',
          '[6] **Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>',
          '[7] **Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>'
        ]
      },
      awards: {
        title: '荣誉奖励',
        certificatesNote: '（仅展示部分代表性荣誉，全部 16 项获奖及资格证书支持在线浏览与打包下载）',
        certificatesLinkText: '查看与下载全部证书 ↗',
        certificatesUrl: 'certificates.html',
        items: [
          { period: '2026.11', institution: '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**', detail: '作品《启途智学——与AI共成长，启发新思维》· 团队负责人 · 大学生AI创新创业组（大学生OPC创新创业 AI Agent）' },
          { period: '2026.11', institution: '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**', detail: '作品《览籍智研——个人科研辅助 Agent》· 团队成员 · AI+教科研服务创新赛道' },
          { period: '2026.01', institution: '玻尔 + SciMaster 科研智能体开发大赛 **优秀奖**', detail: 'ResearchMind 队 · 文献调研到实验方案推荐一体化平台' },
          { period: '2025.07', institution: '西安交通大学“人工智能先导计划”——“火山杯”人工智能创新大赛 **三等奖**', detail: '作品《深度调研助手》· 科研增效赛道' },
          { period: '2024.12', institution: '中国移动创客马拉松大赛（西安交大-中国移动数字政府联合研究院 AI+行业应用专题赛）**三等奖**', detail: '项目《智热未来——AI驱动的热界面材料创新》' },
          { period: '2023 — 2024', institution: '西安交通大学 校级一等学业奖学金', detail: '' },
          { period: '2022', institution: '国家授权发明专利：《一种基于 3D 打印的锌空气电池复合正极的制备方法》', detail: '第二发明人，已授权' },
          { period: '2020 — 2021', institution: '国家励志奖学金（连续两届）', detail: '武汉理工大学 (2019–2020、2020–2021 学年)' },
          { period: '2020 — 2021', institution: '武汉理工大学 校优秀学生干部', detail: '2020–2021 学年' }
        ]
      },
      practice: {
        title: '社会实践 & 学生工作',
        items: [
          {
            period: '2025.09 — 2026.03',
            institution: 'WSP-全职妈妈再就业帮扶',
            detail: '基于 Coze 平台搭建简历生成、岗位查询、岗位推荐与法规咨询智能体，辅助全职妈妈再就业。'
          },
          {
            period: '2024.07 — 2024.09',
            institution: '挑战杯暑期社会实践',
            detail: '调研材料学院团委赴挑战杯志愿服务情况，负责问卷调查、实地走访与数据分析。'
          },
          {
            period: '2023.02 — 2023.06',
            institution: '学院综合办公室学生助理',
            detail: '协助老师完成学院各部门间沟通协调与日常会议组织工作。'
          }
        ]
      }
    },
    labels: {
      skip: '跳到正文', photo: '照片', email: '电子邮箱', phone: '联系电话',
      navigation: '栏目导航', profile: '个人资料', unfilled: '待补充',
      resumeNav: '求职简历 ↗', resumePageBtn: '在线求职简历 (PPTX) ↗', resumeDownloadBtn: '下载求职简历 (.pptx)',
      pageViews: '访问次数', viewUnit: '次', visitors: '访客人数', visitorUnit: '人',
      statisticsLoading: '访问统计加载中…', statisticsUnavailable: '访问统计暂不可用',
      logos: { xjtu: '西安交通大学', whut: '武汉理工大学' },
      contentLabel: '研究内容：', methodLabel: '研究方法：', resultLabel: '工作成果：', courseLabel: '主修课程：'
    }
  },
  en: {
    lang: 'en',
    title: 'Yujie Liu',
    description: 'Academic homepage of Yujie Liu - School of Materials Science and Engineering, Xi\'an Jiaotong University',
    profile: {
      name: 'Yujie Liu',
      position: 'Ph.D. Student',
      supervisor: 'Supervisor: Prof. Turab Lookman (Fellow of APS)',
      badges: ['CPC Member', 'CET-6', 'GPA: 3.958/5', 'Materials Informatics', 'ML Prediction', 'LLM Inverse Design', 'AI Agent'],
      affiliations: [
        'School of Materials Science and Engineering, Xi\'an Jiaotong University',
        'State Key Laboratory for Mechanical Behavior of Materials / State Key Laboratory of Porous Metal Materials'
      ],
      emails: [
        { text: 'liu_yujie@stu.xjtu.edu.cn', address: 'liu_yujie@stu.xjtu.edu.cn' }
      ],
      phone: '+86 176-7117-1543',
      links: [
        { text: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=jOu_s-sAAAAJ' },
        { text: 'GitHub', url: 'https://github.com/Jack-Liu0227' }
      ]
    },
    sections: {
      about: {
        title: 'About Me',
        paragraphs: [
          'I am a Ph.D. student (direct Ph.D. track) in the School of Materials Science and Engineering at Xi\'an Jiaotong University, supervised by **Prof. Turab Lookman** (Fellow of the American Physical Society, APS, former Senior Scientist at Los Alamos National Laboratory). I received my Bachelor\'s degree in New Energy Materials and Devices from Wuhan University of Technology (recommended for exemption from the National Entrance Exam to XJTU).',
          'My research lies in **Materials Informatics**, focusing on making machine learning and large language models (LLMs) more accurate and more reliable in extrapolation for materials property prediction, and applying them to inverse materials design. My work follows three lines: (1) fast prediction models for lattice thermal conductivity and elastic properties, together with LLM-assisted design of ultralow-κ chalcogenides; (2) evaluating the out-of-distribution (OOD) generalization of LLMs in alloy mechanical property prediction, supported by an open-source alloy materials database; and (3) packaging these methods into scientific AI agents that automate the path from literature review and candidate screening to experimental planning. Results have appeared in ***Advanced Science*** (first author), ***Advanced Materials***, and ***Applied Physics Letters***.',
          'Beyond research, I follow AI coding tools and Vibe Coding closely, and have evolved my own workflow from a single agent to Kanban-driven multi-agent collaboration; related agent work received a National Second Prize at the CAET "AI + Education" Innovation Application Skills Competition. In my spare time, I enjoy basketball and music. Academic discussions and collaborations are always welcome!'
        ],
        skillsTitle: 'Technical Stack:',
        skills: [
          'Python (PyTorch / pymatgen / FastAPI)',
          'TypeScript / React',
          'Rust (Tauri)',
          'Docker / PostgreSQL',
          'AI Agent & MCP Development'
        ]
      },
      education: {
        title: 'Education',
        items: [
          {
            period: '2023.09 - Present',
            institution: 'Xi\'an Jiaotong University (985)',
            degree: 'Materials Science and Engineering (Direct Ph.D. Track, Early Admission)',
            gpa: 'GPA: 3.958 / 5',
            supervisor: 'Supervisor: Prof. Turab Lookman (APS Fellow)',
            courses: 'Key Courses: Computational Methods, Finite Element Method & CAE Applications, Computational Materials Science, Physical Properties of Materials, etc.'
          },
          {
            period: '2019.09 - 2023.07',
            institution: 'Wuhan University of Technology (211)',
            degree: 'New Energy Materials and Devices · B.Eng.',
            gpa: 'GPA: 3.92 / 5',
            courses: 'Key Courses: Physical Chemistry, Fundamentals of Materials Science, Solid State Physics, Semiconductor Physics, Experiments on New Energy Materials Preparation and Performance, etc.'
          }
        ]
      },
      projects: {
        title: 'Core Research Projects',
        items: [
          {
            period: '2025.09 - Present',
            title: 'Large Language Models in Metal Materials: Property Prediction and Autonomous Design (incl. matdb)',
            role: 'Project Leader',
            content: 'Evaluating how well general-purpose LLMs predict alloy mechanical properties, with emphasis on their out-of-distribution (OOD) generalization to unfamiliar compositions, processing routes, and property ranges, and building matdb, an open-source alloy materials database that supports this research.',
            method: 'Quantifying the shift of test data from the training distribution with Wasserstein distances to build an OOD benchmark for LLM-based alloy property prediction, and comparing failure modes under unfamiliar composition/processing versus unprecedented property values; developing matdb on a Docker Compose stack (Web frontend, Backend API, PostgreSQL) covering aluminum alloys, HEAs, steels, and titanium alloys, with per-dataset access control, SHA-256 checksummed pinned-version downloads, baseline model prediction, and multi-objective composition inverse design APIs.',
            results: [
              'Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials informatics: Emergence to autonomous discovery in the age of ai**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">Second Author · Top Journal</span> <span class="paper-tag hot">Highly Cited</span>',
              '**Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>',
              '**Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>',
              'Open-source alloy materials database **matdb**: [Jack-Liu0227/AlloyDatabase](https://github.com/Jack-Liu0227/AlloyDatabase) (Al / HEA / steel / Ti alloy data query, checksummed downloads, property prediction, and multi-objective inverse design) <span class="paper-tag">Open Source</span>'
            ]
          },
          {
            period: '2023.09 - 2025.09',
            title: 'Materials Property Prediction and Inverse Design via Machine Learning and LLMs',
            role: 'Project Leader',
            content: 'Building machine learning models for fast prediction of lattice thermal conductivity and elastic properties, and on this basis using LLMs to assist the inverse design of ultralow-κ chalcogenides.',
            method: 'Applying physics-informed machine learning (PINK) to predict lattice thermal conductivity and convolutional neural networks (CNN) to predict elastic properties of inorganic crystals; combining crystal graph neural network (GNN) property models with LLMs for the screening and inverse design of ultralow-κ chalcogenides.',
            results: [
              '**Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">First Author · Top Journal</span>',
              '**Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">First Author</span>',
              '**Yujie Liu#**, Zhenyu Wang#, Hang Lei#, Guoyu Zhang, Jiawei Xian, Zhibin Gao*, Jun Sun, Haifeng Song, Xiangdong Ding*. **Convolutional neural network-assisted prediction of elastic properties of inorganic crystals** (卷积神经网络辅助无机晶体弹性性质预测). *Acta Phys. Sin.*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">Co-first Author</span>'
            ]
          },
          {
            period: '2025.03 - Present',
            title: 'Scientific AI Agents & Workflow Automation (Vibe Coding · incl. KappaPilot)',
            role: 'Project Leader',
            content: 'Bringing LLM agents into the research workflow, covering literature review, data analysis, materials design, and experimental planning. The flagship system **KappaPilot** extends the Ag-based ultralow-κ chalcogenide research above into automated materials design for this family.',
            method: 'Iterating across the Cursor → Augment Code → Trae/Qoder → Claude Code/Codex/OpenCode → WorkBuddy → Pi → Multica/Orca/AionUI toolchain, moving from single-agent use to Kanban-driven multi-agent collaboration. KappaPilot combines a Tauri desktop shell, the OpenCode agent runtime, and an authenticated browser gateway; it connects to OpenAlex, Materials Project, Zotero, and other sources via MCP, and links literature and crystal-data review, AI4Kappa thermal conductivity screening (300 K), inverse candidate generation, phonon and stability checks, and experimental proposals through editable workflows, scoped to Ag-based chalcogenides with at most four elements.',
            results: [
              'Open-source thermal conductivity research agent **KappaPilot**: [Jack-Liu0227/KappaPilot](https://github.com/Jack-Liu0227/KappaPilot) (designing low-lattice-thermal-conductivity Ag-based chalcogenides, with 3D crystal preview, a cross-conversation tasks board, and traceable evidence) <span class="paper-tag">Open-Source Agent</span>',
              'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET): "Qitu Zhixue: Growing with AI, Inspiring New Thinking" (Team Leader, University OPC AI Agent Track, Nov. 2026)',
              'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET): "Lanjing Zhiyan: Personal Research Assistant Agent" (Team Member, AI + Education & Research Service Track, Nov. 2026)',
              'Bohr + SciMaster Scientific AI Agent Development Contest — ResearchMind Team (**Excellence Award**, Jan. 2026)',
              'AI Initiative "Volcano Cup" AI Innovation Contest (Jiao-Xiao-Zhi Platform), Xi\'an Jiaotong University: "Deep Research Assistant" (**3rd Prize**, Research Efficiency Track, Jul. 2025)'
            ]
          },
          {
            period: '2021.01 - 2022.09',
            title: 'Carbon-Based Scaffolds for Phase-Separated Transport in Zinc-Air Battery Cathodes',
            role: 'National Undergraduate Innovation Program Leader',
            content: 'Fabricating dual-functional carbon-based porous scaffolds for phase-separated transport zinc-air battery cathodes and optimizing their preparation process.',
            method: 'Fabricating scaffolds by 3D printing, then tuning pore structure and electrochemical performance through freeze drying, carbonization, and electrodeposition.',
            results: [
              'Authorized National Invention Patent: A method for preparing 3D-printed composite cathode for zinc-air batteries (Granted, Second Inventor)'
            ]
          }
        ]
      },
      publications: {
        title: 'Selected Publications',
        scholarNote: '(Displaying selected First-Author and Second-Author publications. For the complete list, please visit Google Scholar)',
        scholarLinkText: 'View complete publication list on Google Scholar ↗',
        scholarUrl: 'https://scholar.google.com/citations?hl=en&user=jOu_s-sAAAAJ',
        items: [
          '[1] **Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">First Author · Top Journal</span>',
          '[2] Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials Informatics: Emergence to Autonomous Discovery in the Age of AI**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">Second Author · Top Journal</span> <span class="paper-tag hot">Highly Cited</span>',
          '[3] Yuzhou Hao, **Yujie Liu**, Xuejie Li, Turab Lookman, Xiangdong Ding, Jun Sun, Zhibin Gao*. **LLM-driven discovery for carbon allotropes with bond-network entropy**. ***Applied Physics Letters***, 2026, 128(10): 102103. [DOI: 10.1063/5.0314279](https://doi.org/10.1063/5.0314279) <span class="paper-tag">Second Author</span>',
          '[4] **Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">First Author</span>',
          '[5] **Yujie Liu#**, Zhenyu Wang#, Hang Lei#, Guoyu Zhang, Jiawei Xian, Zhibin Gao*, Jun Sun, Haifeng Song, Xiangdong Ding*. **Convolutional neural network-assisted prediction of elastic properties of inorganic crystals** (卷积神经网络辅助无机晶体弹性性质预测). *Acta Phys. Sin.*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">Co-first Author</span>',
          '[6] **Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>',
          '[7] **Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>'
        ]
      },
      awards: {
        title: 'Honors & Awards',
        certificatesNote: '(Displaying selected honors only. Browse and download all 16 certificates in the full gallery)',
        certificatesLinkText: 'View & Download All Certificates ↗',
        certificatesUrl: 'certificates.html',
        items: [
          { period: '2026.11', institution: 'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET)', detail: '"Qitu Zhixue: Growing with AI, Inspiring New Thinking" · Team Leader · University AI Innovation & Entrepreneurship OPC Agent Track' },
          { period: '2026.11', institution: 'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET)', detail: '"Lanjing Zhiyan: Personal Research Assistant Agent" · Team Member · AI + Education & Research Service Innovation Track' },
          { period: '2026.01', institution: '**Excellence Award**, Bohr + SciMaster Scientific AI Agent Development Contest', detail: 'ResearchMind Team · Literature-to-Experiment Integrated Platform' },
          { period: '2025.07', institution: '**3rd Prize**, "Volcano Cup" AI Innovation Contest, Xi\'an Jiaotong University', detail: '"Deep Research Assistant" · Research Efficiency Track' },
          { period: '2024.12', institution: '**3rd Prize**, China Mobile Maker Marathon (XJTU–China Mobile Joint Research Institute AI+ Industry Application Track)', detail: '"Smart Thermal Future: AI-Driven Innovation in Thermal Interface Materials"' },
          { period: '2023 - 2024', institution: 'First-Class Academic Scholarship, Xi\'an Jiaotong University', detail: '' },
          { period: '2022', institution: 'Authorized National Invention Patent: A method for preparing 3D-printed composite cathode for zinc-air batteries', detail: 'Second Inventor, Granted' },
          { period: '2020 - 2021', institution: 'National Encouragement Scholarship (Consecutive 2 Years)', detail: 'Wuhan University of Technology (2019–2020, 2020–2021)' },
          { period: '2020 - 2021', institution: 'Outstanding Student Leader, Wuhan University of Technology', detail: '2020–2021 Academic Year' }
        ]
      },
      practice: {
        title: 'Social Practice & Student Work',
        items: [
          {
            period: '2025.09 - 2026.03',
            institution: 'WSP — Re-employment Support for Full-Time Mothers',
            detail: 'Built AI agents on the Coze platform for resume generation, job search, job recommendation, and labor-regulation consultation to assist full-time mothers returning to work.'
          },
          {
            period: '2024.07 - 2024.09',
            institution: '"Challenge Cup" Summer Social Practice',
            detail: 'Investigated volunteer services organized by the School Youth League Committee for the Challenge Cup, responsible for questionnaire surveys, field visits, and data analysis.'
          },
          {
            period: '2023.02 - 2023.06',
            institution: 'Student Assistant, School General Office',
            detail: 'Assisted faculty with inter-departmental communication, coordination, and routine meeting organization across the School.'
          }
        ]
      }
    },
    labels: {
      skip: 'Skip to content', photo: 'Photo', email: 'Email', phone: 'Phone',
      navigation: 'Page Navigation', profile: 'Personal Information', unfilled: 'TBD',
      resumeNav: 'Resume (PPTX) ↗', resumePageBtn: 'Interactive Resume (PPTX) ↗', resumeDownloadBtn: 'Download Resume (.pptx)',
      pageViews: 'Page Views', viewUnit: '', visitors: 'Visitors', visitorUnit: '',
      statisticsLoading: 'Loading visitor statistics...', statisticsUnavailable: 'Visitor statistics unavailable',
      logos: { xjtu: 'Xi\'an Jiaotong University', whut: 'Wuhan University of Technology' },
      contentLabel: 'Research Focus: ', methodLabel: 'Methodology: ', resultLabel: 'Outcomes: ', courseLabel: 'Key Courses: '
    }
  }
};
