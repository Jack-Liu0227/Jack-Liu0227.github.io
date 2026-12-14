window.homepageContent = {
  zh: {
    lang: 'zh-CN',
    title: '刘宇杰 | Yujie Liu',
    description: '刘宇杰的学术个人主页 - 西安交通大学材料科学与工程学院',
    profile: {
      name: '刘宇杰',
      position: '博士研究生（硕博连读）',
      supervisor: '导师：Turab Lookman 教授（美国物理学会会士 APS Fellow）',
      badges: ['中共党员', '英语 CET-6', 'GPA: 3.958/5', '机器学习预测', '大模型逆向设计', 'AI Agent'],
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
          '我的主要研究方向为**机器学习模型预测**以及**大语言模型在材料中的性能预测与逆向设计**，紧密围绕材料信息学（Materials Informatics）前沿。致力于结合数据驱动算法、高通量计算与大语言模型（LLMs），解决先进金属材料与功能晶体的关键性能预测、分布外泛化（OOD）及新型材料的自主逆向发现问题。已在 ***Advanced Science***（第一作者）、***Advanced Materials***、***Applied Physics Letters*** 等顶级期刊发表多篇高水平论文。',
          '学术之外：我热爱前沿 AI 技术的探索与 Vibe Coding 智能开发工作流，长期实践从单一 Agent 到多 Agent 协同任务看板架构，致力于打造端到端个人科研智能体（AI Agent）以实现自动化工作流，相关作品获中国教育技术协会“AI+教育”创新应用技能大赛全国二等奖；平时喜欢运动（篮球）和听音乐，保持积极乐观的生活态度。很高兴认识各位学术同仁与朋友，欢迎交流探讨！'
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
            title: '大语言模型在金属材料中的性能预测与设计',
            role: '课题负责人',
            content: '利用大语言模型增强金属材料性能预测与自主设计。',
            method: '利用通用大语言模型预测金属力学性能，结合 Wasserstein 距离量化分布外（OOD）数据严重程度并构建泛化基准；通过数据驱动和大模型结合实现新材料自主发现。',
            results: [
              'Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials informatics: Emergence to autonomous discovery in the age of ai**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">二作 · 顶刊</span> <span class="paper-tag hot">高被引</span>',
              '**Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>',
              '**Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">审稿中</span>'
            ]
          },
          {
            period: '2023.09 — 2025.09',
            title: '基于机器学习与大语言模型的材料性质预测与逆向设计',
            role: '课题负责人',
            content: '机器学习模型快速预测晶格热导率与力学弹性性质，大语言模型辅助超低晶格热导率硫属化物材料逆向设计。',
            method: '利用晶体图卷积网络（GNN）与深度卷积神经网络（CNN）训练性质预测模型，结合大语言模型实现新型功能晶体结构的筛选与逆向发现。',
            results: [
              '**Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">顶刊一作 · 匹配最新论文</span>',
              '**Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">一作</span>',
              '**刘宇杰#**，王振宇#，雷航#，张国宇，咸家伟，高志斌*，孙军，宋海峰，丁向东*. **卷积神经网络辅助无机晶体弹性性质预测**. *物理学报 (Acta Physica Sinica)*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">共一</span>'
            ]
          },
          {
            period: '2026.12 — 至今',
            title: 'KappaPilot：本地优先、模型无关的热导率研究 AI 智能体',
            role: '核心开发者',
            content: '面向 macOS、Windows 与 Linux 的热导率研究工作区与智能体系统，在统一工作区中串联晶体结构、热输运证据、候选材料与实验方案研究，并将输入数据、代码、图表、日志与证据局限性一并留痕保存（内置 Ag 基硫族化合物热输运示例）。',
            method: '结合 Tauri 桌面应用、OpenCode 智能体运行时与带身份认证的浏览器网关（osd 服务端与终端客户端），支持中英文切换、自定义/本地模型服务商、MCP 连接器（文献检索、OpenAlex、Materials Project、Zotero、Docling、PubChem、Hugging Face 等）及可编辑科研工作流，覆盖文献数据调研、数据分析、AI4Kappa 300 K 候选筛选、逆向结构生成、声子与稳定性模拟校验及实验方案起草。',
            results: [
              '开源代码仓库：[Jack-Liu0227/KappaPilot](https://github.com/Jack-Liu0227/KappaPilot) <span class="paper-tag">开源项目</span>',
              '实现跨对话任务看板、工作流模板库、交互式三维晶体结构预览及严格区分模型估算/输运模拟/实验测量/未执行方案的科学核查工作流。'
            ]
          },
          {
            period: '2026.11 — 至今',
            title: 'matdb：金属材料数据库与性能预测逆向设计平台',
            role: '项目开发者',
            content: '提供铝合金、高熵合金（HEA）、钢与钛合金成分、性能观测、来源与数据集检索的中英文双语材料数据库平台，支持公开资料库免登录浏览与受限资料库按数据集授权访问。',
            method: '采用 Web 前端 + 后端服务 + PostgreSQL 的 Docker Compose 全栈架构，支持固定版本清单分片校验下载、经验性质估算、带分组留出验证说明的成分研究基线模型预测及多目标逆向设计接口；配套后台数据集授权与模型训练发布（/admin/access、/admin/model-training）、程序 API Key 审批配额及结构化数据字典文档体系。',
            results: [
              '开源代码仓库：[Jack-Liu0227/AlloyDatabase](https://github.com/Jack-Liu0227/AlloyDatabase) <span class="paper-tag">开源项目</span>',
              '打通网页端账号会话与程序 API 查询、SHA-256 校验分片下载、单点预测及多目标成分逆向设计全流程。'
            ]
          },
          {
            period: '2025.03 — 至今',
            title: '科研 AI Agent 智能体架构与自动化工作流 (Vibe Coding)',
            role: '课题负责人',
            content: '聚焦多 Agent 协同体系、交小智平台及 Scimaster 科研智能体大赛获奖成果。',
            method: '深度实践 Cursor → Augment Code → Trae/Qoder → Claude Code/Codex/Opencode → WorkBuddy → Pi → Multica/Orca/AionUI 工具链，实现任务看板驱动的端到端自动化科研流水线。',
            results: [
              '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**：《启途智学——与AI共成长，启发新思维》（团队负责人，大学生AI创新创业组 · 大学生OPC创新创业 AI Agent，2026年11月）',
              '“AI+教育”创新应用技能大赛（中国教育技术协会）全国**二等奖**：《览籍智研——个人科研辅助 Agent》（团队成员，AI+教科研服务创新赛道，2026年11月）',
              '玻尔 + SciMaster 科研智能体开发大赛——ResearchMind 队（**优秀奖**，2026年1月）',
              '西安交通大学“人工智能先导计划”——“火山杯”人工智能创新大赛（交小智平台）：《深度调研助手》（**三等奖**，科研增效赛道，2025年7月）'
            ]
          },
          {
            period: '2021.01 — 2022.09',
            title: '碳基材料用于分相传输 Zn 空气电池正极',
            role: '课题负责人',
            content: '碳基骨架及其性能调优化的工艺调控。',
            method: '通过 3D 打印制备、冷干、碳化、电沉积等工艺调控电化学性能，实现了碳基双功能多孔骨架制备。',
            results: [
              '国家授权发明专利一项：《一种基于 3D 打印的锌空气电池复合正极的制备方法》（已授权）'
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
          { period: '2020 — 2021', institution: '国家励志奖学金（连续两届）', detail: '武汉理工大学 (2019–2020、2020–2021 学年)' }
        ]
      }
    },
    labels: {
      skip: '跳到正文', photo: '照片', email: '电子邮箱', phone: '联系电话',
      navigation: '栏目导航', profile: '个人资料', unfilled: '待补充',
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
      badges: ['CPC Member', 'CET-6', 'GPA: 3.958/5', 'ML Prediction', 'LLM Inverse Design', 'AI Agent'],
      affiliations: [
        'School of Materials Science and Engineering, Xi\'an Jiaotong University',
        'State Key Laboratory for Mechanical Behavior of Materials'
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
          'My core research focuses on **Machine Learning Model Prediction** and **Large Language Models (LLMs) for Materials Property Prediction and Inverse Design**, closely situated within the frontier of Materials Informatics. I integrate data-driven algorithms, high-throughput calculations, and foundation models to tackle critical property prediction, out-of-distribution (OOD) generalization, and autonomous inverse discovery of novel inorganic materials and alloys. I have published papers in premier journals including ***Advanced Science*** (first author), ***Advanced Materials***, and ***Applied Physics Letters***.',
          'Outside academia, I am passionate about pioneering AI agent architectures and Vibe Coding workflows to build end-to-end scientific agents for workflow automation; related work received a National Second Prize at the CAET "AI + Education" Innovation Application Skills Competition. In my spare time, I enjoy basketball and music. I warmly welcome academic discussions and collaborations!'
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
            title: 'Large Language Models in Metal Materials: Property Prediction and Autonomous Design',
            role: 'Project Leader',
            content: 'Utilizing foundation models to enhance metal material property prediction and autonomous design.',
            method: 'Employing general-purpose LLMs to predict mechanical behavior, quantifying out-of-distribution (OOD) severity with Wasserstein distances, and discovering novel materials via data-driven foundation model workflows.',
            results: [
              'Turab Lookman*, **Yujie Liu**, Zhibin Gao*. **Materials informatics: Emergence to autonomous discovery in the age of ai**. ***Advanced Materials***, 2026, 38(29): e2515941. [DOI: 10.1002/adma.202515941](https://doi.org/10.1002/adma.202515941) <span class="paper-tag">Second Author · Top Journal</span> <span class="paper-tag hot">Highly Cited</span>',
              '**Yujie Liu**, et al. **Quantifying Out-of-Distribution Data Severity with Wasserstein Distances: Benchmarking Large Language Models for Alloy Property Prediction** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>',
              '**Yujie Liu**, et al. **Machine Learning for Materials Fails Differently on Unfamiliar Composition and Processing than on Unprecedented Properties** (*Under peer review*, 2026) <span class="paper-tag review">Under Review</span>'
            ]
          },
          {
            period: '2023.09 - 2025.09',
            title: 'Materials Property Prediction and Inverse Design via Machine Learning and LLMs',
            role: 'Project Leader',
            content: 'Rapid prediction of lattice thermal conductivity and elastic properties via machine learning models, and LLM-assisted inverse design of ultralow-κ chalcogenides.',
            method: 'Crystal graph convolutional networks (GNN) and convolutional neural networks (CNN) for property modeling, combined with foundation models for crystal screening and autonomous inverse discovery.',
            results: [
              '**Yujie Liu**, Congran Jia, Yuzhou Hao, Xuejie Li, Yang Wang, Artem R. Oganov, Jun Sun, Xiangdong Ding, Turab Lookman*, Zhibin Gao*. **LLM-Assisted Design of Ultralow-κ Chalcogenides**. ***Advanced Science***, 2026: e78175. [DOI: 10.1002/advs.78175](https://doi.org/10.1002/advs.78175) <span class="paper-tag">First Author · Top Journal</span>',
              '**Yujie Liu**, Xiaoying Wang, Yuzhou Hao, Xuejie Li, Jun Sun, Turab Lookman, Xiangdong Ding, Zhibin Gao*. **PINK: physical-informed machine learning for lattice thermal conductivity**. *Journal of Materials Informatics*, 2025, 5: 12. [DOI: 10.20517/jmi.2024.86](https://doi.org/10.20517/jmi.2024.86) | [arXiv:2503.17060](https://arxiv.org/abs/2503.17060) <span class="paper-tag">First Author</span>',
              '**Yujie Liu#**, Zhenyu Wang#, Hang Lei#, Guoyu Zhang, Jiawei Xian, Zhibin Gao*, Jun Sun, Haifeng Song, Xiangdong Ding*. **Convolutional neural network-assisted prediction of elastic properties of inorganic crystals** (卷积神经网络辅助无机晶体弹性性质预测). *Acta Phys. Sin.*, 2025, 74(12): 120702. [DOI: 10.7498/aps.74.20250127](https://doi.org/10.7498/aps.74.20250127) <span class="paper-tag">Co-first Author</span>'
            ]
          },
          {
            period: '2026.12 - Present',
            title: 'KappaPilot: Local-First, Model-Agnostic AI Agent for Thermal Conductivity Research',
            role: 'Core Developer',
            content: 'A cross-platform (macOS, Windows, Linux) thermal conductivity research workspace and AI agent system unifying crystal structures, thermal transport evidence, candidate materials, and experimental plans while preserving inputs, code, figures, logs, and explicit evidence gaps alongside each result (bundled with an Ag-chalcogenide thermal workflow).',
            method: 'Combines a Tauri desktop shell, OpenCode agent runtime, and an authenticated browser gateway (osd headless server & terminal client), supporting bilingual EN/ZH UI, custom/local model endpoints, curated MCP connectors (literature search, OpenAlex, Materials Project, Zotero, Docling, PubChem, Hugging Face), and editable workflows covering literature review, thermal data analysis, AI4Kappa 300 K candidate screening, inverse structure generation, phonon/stability validation checks, and experimental proposals.',
            results: [
              'Open-source repository: [Jack-Liu0227/KappaPilot](https://github.com/Jack-Liu0227/KappaPilot) <span class="paper-tag">Open Source</span>',
              'Features a cross-conversation tasks board, reusable workflow library, interactive 3D crystal structure preview, and scientific verification rules separating estimates, simulations, measurements, and proposed protocols.'
            ]
          },
          {
            period: '2026.11 - Present',
            title: 'matdb: Alloy Materials Database & Property Prediction Platform',
            role: 'Developer',
            content: 'A bilingual (EN/ZH) alloy materials database and modeling platform covering aluminum alloys, high-entropy alloys (HEAs), steels, and titanium alloys, providing open dataset browsing without login alongside per-dataset authorized workspaces.',
            method: 'Built on a full-stack Docker Compose architecture (Web frontend, Backend API, and PostgreSQL), supporting pinned-version manifest downloads with SHA-256 verification, empirical property estimation, group-holdout-validated composition baseline predictions, multi-target inverse design, admin access/model-training consoles (/admin/access, /admin/model-training), and API key approval/quota workflows.',
            results: [
              'Open-source repository: [Jack-Liu0227/AlloyDatabase](https://github.com/Jack-Liu0227/AlloyDatabase) <span class="paper-tag">Open Source</span>',
              'Delivers unified web-session and programmatic API workflows for alloy query, checksummed dataset downloads, property prediction, and multi-objective inverse composition design.'
            ]
          },
          {
            period: '2025.03 - Present',
            title: 'Scientific AI Agents & Workflow Automation (Vibe Coding)',
            role: 'Project Leader',
            content: 'Multi-agent collaborative pipelines, the Jiao-Xiao-Zhi platform assistant, and award-winning Scimaster scientific agent system.',
            method: 'Extensively leveraging: Cursor → Augment Code → Trae/Qoder → Claude Code/Codex/Opencode → WorkBuddy → Pi → Multica/Orca/AionUI for end-to-end automated research Kanban pipelines.',
            results: [
              'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET): "Qitu Zhixue: Growing with AI, Inspiring New Thinking" (Team Leader, University OPC AI Agent Track, Nov. 2026)',
              'National **Second Prize**, "AI + Education" Innovation Application Skills Competition (CAET): "Lanjing Zhiyan: Personal Research Assistant Agent" (Team Member, AI + Education & Research Service Track, Nov. 2026)',
              'Bohr + SciMaster Scientific AI Agent Development Contest — ResearchMind Team (**Excellence Award**, Jan. 2026)',
              'AI Initiative "Volcano Cup" AI Innovation Contest (Jiao-Xiao-Zhi Platform), Xi\'an Jiaotong University: "Deep Research Assistant" (**3rd Prize**, Research Efficiency Track, Jul. 2025)'
            ]
          },
          {
            period: '2021.01 - 2022.09',
            title: 'Carbon-Based Scaffolds for Phase-Separated Transport in Zinc-Air Battery Cathodes',
            role: 'Project Leader',
            content: 'Microstructural and electrochemical tuning of carbon-based porous matrices.',
            method: '3D printing, freeze drying, carbonization, and electrodeposition to tailor dual-functional porous frameworks for zinc-air battery cathodes.',
            results: [
              'Authorized National Invention Patent: A method for preparing 3D-printed composite cathode for zinc-air batteries (Granted)'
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
          { period: '2020 - 2021', institution: 'National Encouragement Scholarship (Consecutive 2 Years)', detail: 'Wuhan University of Technology (2019–2020, 2020–2021)' }
        ]
      }
    },
    labels: {
      skip: 'Skip to content', photo: 'Photo', email: 'Email', phone: 'Phone',
      navigation: 'Page Navigation', profile: 'Personal Information', unfilled: 'TBD',
      pageViews: 'Page Views', viewUnit: '', visitors: 'Visitors', visitorUnit: '',
      statisticsLoading: 'Loading visitor statistics...', statisticsUnavailable: 'Visitor statistics unavailable',
      logos: { xjtu: 'Xi\'an Jiaotong University', whut: 'Wuhan University of Technology' },
      contentLabel: 'Research Focus: ', methodLabel: 'Methodology: ', resultLabel: 'Outcomes: ', courseLabel: 'Key Courses: '
    }
  }
};
