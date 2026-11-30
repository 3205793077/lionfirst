import type { Subject } from './types';

/**
 * 软考 —— 计算机技术与软件专业技术资格
 * 覆盖：公共基础（信息化、系统技术、法规标准）+ 项目管理通识 + 案例论文。
 * 与"计算机"学科互补：计算机讲技术原理，软考讲法规、标准、项目管理与人机协作。
 */
export const softExam: Subject = {
  id: 'softExam',
  name: '软考（计算机技术与软件专业技术资格）',
  shortName: '软考',
  emoji: '🛡️',
  category: 'exam',
  color: '#DC2626',
  tagline: '用法规、标准与项目管理语言，解释并驾驭信息系统',
  description:
    '面向国家软考（中级系统集成项目管理工程师 / 高级信息系统项目管理师）的备考主线：把信息化常识、信息技术与工程基础、十大知识域、法律法规与标准规范串成一条线，再用案例分析与论文写作把知识变成得分。技术原理部分与"计算机"学科互补，本学科侧重规范、方法与表达。',

  examInfo: {
    name: '计算机技术与软件专业技术资格（软考）',
    subjects: ['信息系统', '信息系统项目管理师（高级）', '系统集成项目管理工程师（中级）'],
    duration: '综合知识 75 题 150 分钟，案例分析 90-120 分钟',
    passRule: '各科目满分 75 分，45 分及格；当次通过全部科目为合格',
    note:
      '机考改革后综合知识改为机考、案例分析采用机考与纸考并行，务必提前适应机考打字与时间分配。备考节奏建议：第 1-2 周通读公共基础与十大知识域，第 3 周集中练案例与论文提纲，第 4 周做全真模考；综合知识靠刷题巩固，案例与论文必须动笔手写输出，每周至少各写一篇才能在考场上手感不生。',
  },

  chapters: [
    {
      id: 'se-ch1-info',
      title: '信息系统基础',
      goal: '建立信息化与信息系统的基本语言，能讲清一个信息系统"为什么建、怎么建、由谁支撑"。',
      points: [
        {
          id: 'se-ch1-info-concept',
          title: '信息与信息化',
          summary: '信息是加工后的数据，信息化是以信息资源开发利用为核心的系统性变革。',
          detail:
            '数据是符号，信息是有背景、有意义并可被理解的数据，信息的载体是数据本身。\n信息化是充分利用信息技术、开发利用信息资源，推动经济社会转型的历史进程。\n我国信息化建设的核心脉络是工业化与信息化深度融合，考核常把它与"数字经济""新型基础设施"放在同一知识点上。',
          keywords: ['数据', '信息', '知识', '信息化', '两化融合'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'se-ch1-info-lifecycle',
          title: '信息系统生命周期',
          summary: '信息系统生命周期分系统规划、分析、设计、实施、运行维护与废弃六个阶段。',
          detail:
            '生命周期起点是系统规划，终点是系统废弃，废弃阶段要做资料归档与经验总结。\n系统分析产出需求规格说明书，系统设计产出概要设计与详细设计说明书。\n实施阶段包括编码、集成、测试与部署，测试通常按单元、集成、系统、验收的顺序推进。',
          keywords: ['系统规划', '需求分析', '概要设计', '系统测试', '运行维护'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'se-ch1-info-six-elements',
          title: '信息化体系六要素',
          summary: '信息资源、信息网络、信息技术应用、信息技术和产业、信息化人才、信息化政策法规和标准规范。',
          detail:
            '六要素常被概括为"一库、一网、一应用、一产业、一人才、一法规"，缺一不可。\n信息资源是核心与根本，信息技术应用是龙头，信息化人才是成功之本。\n信息化政策法规和标准规范是根本保障，信息技术和产业是物质基础。',
          keywords: ['信息资源', '信息网络', '信息技术应用', '信息化人才', '标准规范'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'se-ch1-info-strategy',
          title: '企业信息化战略',
          summary: '信息化战略必须与业务战略对齐，遵循总体规划、分步实施、效益驱动。',
          detail:
            '信息化战略包含愿景、目标、任务与实施路径，常用方法有 SWOT、PEST、波特五力与价值链分析。\n实施路径遵循"总体规划、分步实施、试点先行"，避免一次性铺开造成沉没成本。\n信息化素有"一把手工程"之说，IT 部门定位通常是战略伙伴、服务提供者与变革推动者。',
          keywords: ['信息化战略', '总体规划', 'IT 治理', '一把手工程', '价值链'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'se-ch1-info-knowledge',
          title: '数据与知识管理',
          summary: 'DIKW 描述了从数据到智慧的层级，知识分显性与隐性两类。',
          detail:
            '数据经加工成为信息，信息进一步加工形成知识，DIKW 即 Data-Information-Knowledge-Wisdom。\n知识分显性知识（可编码、可传播）与隐性知识（经验、直觉），二者靠"共同学习"实现转化。\n知识管理依托知识库、协同工具与实践社区三大载体运转。',
          keywords: ['DIKW', '显性知识', '隐性知识', '知识库', '实践社区'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'se-ch1-info-emerging',
          title: '新型信息技术',
          summary: '云计算、大数据、物联网、人工智能、区块链各自解决不同层次的问题。',
          detail:
            '云计算按服务层次分 IaaS、PaaS、SaaS，特征是按需自助、弹性伸缩与资源池化。\n大数据强调 4V（Volume、Velocity、Variety、Value），物联网分感知、网络与应用三层。\n人工智能以机器学习为主流，区块链提供分布式账本与可信存证。',
          keywords: ['云计算', '大数据', '物联网', '人工智能', '区块链'],
          difficulty: 2,
          minutes: 35,
        },
      ],
    },
    {
      id: 'se-ch2-tech',
      title: '信息技术与工程基础',
      goal: '掌握网络、存储、数据库、架构、中间件与信息安全的关键概念与选型判据。',
      points: [
        {
          id: 'se-ch2-tech-network',
          title: '计算机与网络基础',
          summary: 'OSI 七层与 TCP/IP 四层是理解网络协议与设备选型的骨架。',
          detail:
            'OSI 七层为物理、数据链路、网络、传输、会话、表示、应用；TCP/IP 分网络接口层、网际层、传输层与应用层。\n交换机在数据链路层按 MAC 转发，路由器在网络层按 IP 转发。\n常见协议：IP/ICMP、TCP/UDP、HTTP/HTTPS、DNS、SMTP、SNMP。',
          keywords: ['OSI 七层', 'TCP/IP', '交换机', '路由器', 'HTTP'],
          difficulty: 1,
          minutes: 30,
        },
        {
          id: 'se-ch2-tech-storage',
          title: '存储与数据库',
          summary: '存储按介质与层级分层，关系数据库按范式组织结构化数据。',
          detail:
            '数据存储从寄存器、缓存、主存到外存，容量逐级放大、成本逐级下降。\n常用 RAID：RAID 0 无冗余，RAID 1 镜像，RAID 5 允许坏 1 块，RAID 6 允许坏 2 块。\n关系数据库按范式设计，1NF 属性不可再分，3NF 消除传递依赖，索引与分区是优化重点。',
          keywords: ['存储层次', 'RAID', '关系数据库', '范式', '索引'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'se-ch2-tech-warehouse',
          title: '数据仓库与数据挖掘',
          summary: '数据仓库面向主题与决策支持，数据挖掘从数据中发现隐藏模式。',
          detail:
            '数据仓库特征是面向主题、集成、稳定、随时间变化，常见分层为 ODS、DM 明细与 DW 汇总。\nOLTP 面向事务处理，OLAP 面向多维分析，两者选型失误是常见案例扣分点。\n数据挖掘任务包括关联分析、分类、聚类、预测与离群点检测，关联规则用支持度与置信度度量。',
          keywords: ['数据仓库', 'ODS', 'OLAP', '数据挖掘', '关联规则'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'se-ch2-tech-architecture',
          title: '系统架构风格与中间件',
          summary: '架构风格决定系统的基本组织方式，中间件屏蔽底层差异提供通用服务。',
          detail:
            '常见架构风格有管道-过滤器、分层、客户机/服务器、面向服务（SOA）、微服务与事件驱动。\nSOA 以服务契约与松耦合为核心，微服务强调独立部署与去中心化治理，微服务不是 SOA 的同义词。\n中间件包括数据库访问中间件、远程过程调用中间件、消息中间件、事务中间件与对象请求代理。',
          keywords: ['架构风格', 'SOA', '微服务', '中间件', '消息中间件'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'se-ch2-tech-software',
          title: '软件工程与质量',
          summary: '过程决定质量，敏捷与瀑布只是不同的过程组织方式。',
          detail:
            '过程模型有瀑布、增量、迭代、螺旋与敏捷；Scrum 三大角色为产品负责人、Scrum Master 与开发团队。\nXP 强调测试驱动开发、结对编程、持续集成与重构；敏捷宣言核心是个体与协作高于流程与工具。\n质量成本分预防、评估、内部失败与外部失败四类，缺陷越早发现成本越低。',
          keywords: ['过程模型', 'Scrum', 'XP', '质量成本', '缺陷预防'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'se-ch2-tech-security',
          title: '信息安全技术',
          summary: '加密、认证、访问控制是信息安全的三大基础机制。',
          detail:
            '对称加密（DES、3DES、AES）速度快但密钥分发难；非对称加密（RSA、ECC）用公钥加密私钥解密；哈希不可逆。\n数字签名用私钥签名、公钥验签，提供身份认证、完整性与不可否认性。\n访问控制模型有自主访问控制 DAC、强制访问控制 MAC、基于角色的 RBAC；等级保护分五级。',
          keywords: ['AES', 'RSA', '数字签名', 'RBAC', '等级保护'],
          difficulty: 3,
          minutes: 40,
        },
      ],
    },
    {
      id: 'se-ch3-pm',
      title: '信息系统项目管理基础',
      goal: '吃透十大知识域，能用挣值、关键路径和变更控制把项目管住。',
      points: [
        {
          id: 'se-ch3-pm-character',
          title: '项目与项目管理的特征',
          summary: '项目是创造独特产品、服务或成果的临时性努力，项目管理是用知识与技能达成目标。',
          detail:
            '临时性与独特性是项目的核心属性，其他属性包括渐进明细以及对范围、进度、成本、质量、资源、风险的权衡约束。\n项目管理的核心是用计划、组织、指导、控制资源达成目标。\n项目与日常运营的区别在于：项目追求一次性成果，运营维持持续产出，两者资源与考核方式不同。',
          keywords: ['临时性', '独特性', '权衡约束', '渐进明细', '运营'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'se-ch3-pm-lifecycle',
          title: '项目生命周期与阶段划分',
          summary: '启动—规划—执行—监控—收尾构成项目生命周期的主线。',
          detail:
            '生命周期各阶段输出渐进明细，越靠前的不确定性越大、变更成本越低。\n五大过程组为启动、规划、执行、监控、收尾，其中监控贯穿其余过程组始终。\n典型阶段划分：可行性研究、招标采购、需求调研、设计、开发测试、试运行、验收与后评价。',
          keywords: ['生命周期', '渐进明细', '五大过程组', '阶段评审', '后评价'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'se-ch3-pm-domains',
          title: '项目管理十大知识域',
          summary: '整合、范围、进度、成本、质量、资源、沟通、风险、采购、相关方构成十大知识域。',
          detail:
            '十大知识域之间存在明确的流程关系：范围与进度喂给成本与质量，采购与沟通贯穿全过程。\n整合管理是唯一贯穿全部知识域的领域，负责制定项目章程、制定项目管理计划与实施整体变更控制。\n相关方管理由早期的"干系人管理"演变而来，强调尽早识别、分类并差异化参与。',
          keywords: ['十大知识域', '整合管理', '相关方管理', '过程关系'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'se-ch3-pm-integrate',
          title: '整体管理与整体变更控制',
          summary: '整合管理负责章程、项目管理计划、监控与整体变更控制。',
          detail:
            '制定项目章程把立项批准转化为可执行的项目授权；制定项目管理计划把各子计划、基准与治理结构整合成整体。\n实施整体变更控制是唯一有权批准项目基准变更的流程，须走提出—评估—审批—实施—验证—沟通的闭环。\n配置管理强调配置项基线与版本控制，配置项包括产品、文档与代码。',
          keywords: ['项目章程', '项目管理计划', '整体变更控制', 'CCB', '配置管理'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'se-ch3-pm-scope-schedule',
          title: '范围管理与进度管理',
          summary: '范围用 WBS 分解，进度用网络图和关键路径控制。',
          detail:
            '范围管理流程含规划范围管理、收集需求、定义范围、创建 WBS、确认范围与控制范围。\nWBS 最底层是工作包，8/80 原则建议工时不超过 8 小时、80% 的人在 80% 时间内完成。\n进度管理用活动清单与网络图计算关键路径，总时差为零的活动即关键路径，决定最短工期。',
          keywords: ['WBS', '工作包', '8/80 原则', '关键路径', '总时差'],
          difficulty: 2,
          minutes: 40,
        },
        {
          id: 'se-ch3-pm-cost-quality',
          title: '成本管理与质量管理',
          summary: '成本靠估算、预算、控制三段推进，质量靠规划、保证、控制三步落地。',
          detail:
            '成本估算用类比、参数、三点、自下而上四类方法；成本基准与资金需求是预算基础。\n挣值管理是核心工具：CV = EV − AC 判成本偏差，SV = EV − PV 判进度偏差，CPI = EV/AC、SPI = EV/PV 判效率。\n质量管理强调预防为主、全员参与、过程与结果并重。',
          keywords: ['成本估算', '成本基准', '挣值管理', 'CV/SV', '预防为主'],
          difficulty: 3,
          minutes: 40,
        },
        {
          id: 'se-ch3-pm-risk-procure',
          title: '风险管理与采购管理',
          summary: '风险管理识别—分析—应对—监督，采购管理覆盖合同类型与供应商选择。',
          detail:
            '风险识别用头脑风暴、德尔菲、SWOT 与清单法；定性分析用概率—影响矩阵定级，定量分析用蒙特卡洛模拟。\n威胁应对有规避、转移、减轻、接受，机会应对有开拓、分享、提高、放弃与接受。\n采购合同类型有总价合同、成本加固定费用、成本加激励费用，采购方式有招标、谈判、单一来源。',
          keywords: ['风险登记册', '概率影响矩阵', '蒙特卡洛', '采购合同类型', '单一来源'],
          difficulty: 3,
          minutes: 35,
        },
      ],
    },
    {
      id: 'se-ch4-law',
      title: '项目管理法律法规与标准规范',
      goal: '记住高频法条数字与标准体系，考试选择题一眼定位。',
      points: [
        {
          id: 'se-ch4-law-copyright',
          title: '著作权法与计算机软件保护条例',
          summary: '自然人作品保护期为作者终生及其死亡后 50 年，软件著作权自首次发表后保护 50 年。',
          detail:
            '自然人作品保护期为作者终生及其死亡后 50 年，截止于作者死亡后第 50 年的 12 月 31 日。\n法人作品与职务作品保护期为创作完成后 50 年，视听作品为首次发表后 50 年。\n《计算机软件保护条例》规定软件著作权保护期为首次发表后 50 年，署名权等人身权永久受保护。',
          keywords: ['著作权保护期', '软件著作权', '职务作品', '人身权'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'se-ch4-law-bidding',
          title: '招标投标法与政府采购法',
          summary: '法定招标范围、20 日最短投标期与 30 日合同签订期是必考点。',
          detail:
            '依法必须招标的项目包括使用国有资金或国家融资、使用外国政府贷款援助资金，以及关系公共利益、公众安全的大型基建项目。\n招标文件发出至投标截止最短不得少于 20 日，澄清或修改应在投标截止 15 日前书面通知。\n《政府采购法》要求采购人与中标供应商在中标通知书发出之日起 30 日内签合同。',
          keywords: ['依法必须招标', '20 日', '澄清 15 日', '30 日签合同', '公开招标'],
          difficulty: 3,
          minutes: 40,
        },
        {
          id: 'se-ch4-law-labor',
          title: '劳动合同法',
          summary: '试用期长度、试用期工资下限与解除规则是常考细节。',
          detail:
            '合同期限 3个月以上不满 1年，试用期不超 1个月；1年以上不满 3年不超 2个月；3年以上及无固定期限不超 6个月。\n试用期工资不低于同岗位最低档工资或约定工资的 80%，也不低于当地最低工资标准。\n解除合同需提前 30日书面通知或支付一个月工资；满 10年可签无固定期限合同。',
          keywords: ['试用期上限', '80% 工资', '无固定期限', '经济补偿'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'se-ch4-law-standard',
          title: '标准化法与国家标准体系',
          summary: '强制性标准必须执行，推荐性标准鼓励采用，标准分为五个层级。',
          detail:
            '《标准化法》规定国家标准、行业标准、地方标准、团体标准、企业标准五个层级，企业标准应公开并接受社会监督。\n国家标准分强制性标准（GB）与推荐性标准（GB/T），行业标准与地方标准是推荐性标准。\n标准化是技术创新与成果转化的桥梁，国家鼓励采用推荐性标准，强制性标准必须执行。',
          keywords: ['五个层级', '强制性标准', '推荐性标准', 'GB/T', '团体标准'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'se-ch4-law-itss',
          title: 'ITSS 信息技术服务标准',
          summary: 'ITSS 由服务基础、服务交付、服务治理、服务运营四大模块构成。',
          detail:
            'ITSS 体系包含基础标准、服务交付标准、服务治理标准与服务运营标准四大模块。\n服务交付覆盖信息技术服务全过程，是投标应答与合同条款对标的重点；服务治理涵盖 IT 服务管理、质量与审计。\nITSS 符合性评估从人员、过程、工具三个维度展开，是企业承揽信息化服务的重要加分资质。',
          keywords: ['ITSS', '服务交付', '服务治理', '符合性评估'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'se-ch4-law-cmmi',
          title: 'CMMI 与项目管理成熟度',
          summary: 'CMMI 阶段式表示为五个成熟度等级，连续式表示强调能力改进。',
          detail:
            'CMMI 由 SEI 开发，阶段式表示含初始级、已管理级、已定义级、量化管理级、优化级五个等级。\n达到已定义级要求组织级过程文档化、项目级过程受控；量化管理级要求建立组织级度量基线。\n成熟度提升路径是过程制度化、标准化、量化到优化，与信息系统集成资质评审高度相关。',
          keywords: ['CMMI', '五个等级', '量化管理', '度量基线', 'SEI'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'se-ch4-law-supervision',
          title: '信息系统工程监理规范',
          summary: '监理工作内容通常概括为"四控三管一协调"。',
          detail:
            '《信息化工程监理规范》（GB/T 19668 系列）规定监理单位资质分甲、乙、丙三级。\n监理内容为"四控三管一协调"：质量、投资、进度、变更四项控制，合同、信息、安全三项管理，以及组织协调。\n监理依据合同与验收标准独立公正履职，是信息系统工程第三方把关的关键角色。',
          keywords: ['GB/T 19668', '监理资质', '四控三管一协调', '第三方'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
    {
      id: 'se-ch5-opm',
      title: '组织级项目管理与人机协同',
      goal: '从单个项目视角升级到组织视角，同时练好干系人与跨文化协同。',
      points: [
        {
          id: 'se-ch5-opm-overview',
          title: '组织级项目管理（OPM）',
          summary: 'OPM 是站在组织层面用项目管理方法达成战略目标的一整套体系。',
          detail:
            'OPM 把项目管理方法、流程与工具延伸到组织层面，涵盖战略管理、流程框架、变更管理、度量、知识管理与风险管理等职能域。\n其价值在于把偶然的项目成功转化为可复制的组织能力，实现从"做对项目"到"做对事情"的转变。\n典型制度保障包括项目立项审批、阶段评审、配置审计与项目后评价。',
          keywords: ['OPM', '流程框架', '组织级过程', '后评价'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'se-ch5-opm-strategy',
          title: '战略管理与战略一致性',
          summary: '项目必须与组织战略、业务目标和收益计划对齐。',
          detail:
            '战略管理输出战略规划与关键绩效指标（KPI），项目组合与项目集承接战略分解。\n战略一致性检查看三点：项目目标是否支撑业务目标、收益是否可度量、范围边界是否清晰。\n收益管理贯穿立项、交付与运营全过程，收益兑现责任通常由业务方而非项目经理承担。',
          keywords: ['战略一致性', 'KPI', '收益管理', '业务目标'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'se-ch5-opm-portfolio',
          title: '项目集与项目组合管理',
          summary: '项目集管关联项目求整体收益，项目组合管项目选择求战略最优。',
          detail:
            '项目集是相互关联且被协调管理的一组项目及相关活动，核心是管理依赖关系并交付整体收益。\n项目组合管理在组织层面选择、排序、授权项目以实现战略目标，常用方法有评分模型、组合看板与财务指标（NPV、IRR）。\n项目集强调整体大于部分之和，项目组合强调稀缺资源在项目间的最优配置。',
          keywords: ['项目集', '项目组合', '依赖关系', 'NPV', '资源优化'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'se-ch5-opm-pmo',
          title: '项目管理办公室（PMO）',
          summary: 'PMO 有支持型、控制型、指令型三种形态。',
          detail:
            '支持型 PMO 提供模板、培训与咨询，项目经理保留全部决策权，PMO 充当顾问角色。\n控制型 PMO 要求项目遵守模板与规则，并直接参与监控与变更审批。\n指令型 PMO 直接管理项目经理甚至项目团队，权力最大；三种形态可共存于同一组织。',
          keywords: ['PMO', '支持型', '控制型', '指令型'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'se-ch5-opm-pm-role',
          title: '项目经理职责与任职能力',
          summary: '项目经理是项目成功的直接责任人，需同时具备管理能力与领导力。',
          detail:
            '项目经理核心职责包括目标与范围管理、计划与进度控制、成本与质量管理、风险管理、沟通与相关方管理、团队建设与项目收尾。\n任职能力由经验、专业知识、通用管理能力与领导力四部分构成。\n领导力强调用"右脑"型影响力——目标感、号召力与同理心——凝聚团队并驱动变革。',
          keywords: ['项目经理职责', '任职能力', '领导力', '同理心'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'se-ch5-opm-stakeholder',
          title: '跨文化与相关方管理',
          summary: '相关方按权力与利益矩阵分类，跨文化管理需识别文化维度差异。',
          detail:
            '相关方管理四过程为识别相关方、规划参与、管理参与与监督参与。\n权力—利益矩阵把相关方分为重点管理、令其满意、随时告知与监督四类。\n跨文化维度包括权力距离、个人主义与集体主义、不确定性规避、长短期导向，跨国项目需据此调整沟通与激励方式。',
          keywords: ['相关方', '权力利益矩阵', '跨文化', '权力距离', '不确定性规避'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
    {
      id: 'se-ch6-exam',
      title: '案例分析与论文写作',
      goal: '把知识变成得分：会找问题、会算数字、会搭结构、会写项目。',
      points: [
        {
          id: 'se-ch6-exam-case',
          title: '案例分析答题结构与得分点',
          summary: '案例题找问题、扣知识点、给措施，一问一答分点作答。',
          detail:
            '答题结构统一为"现象描述→问题定性→对应知识点→应采取的措施"，每问独立编号成段。\n得分点主要来自识别出题文中隐含的问题并给出理论依据，如未做整体变更控制、缺少风险登记册。\n忌长篇复述题干，措施要落到题目给定的项目情境，每问控制在 300 字以内。',
          keywords: ['得分点', '问题定性', '分点作答', '措施落地'],
          difficulty: 3,
          minutes: 40,
        },
        {
          id: 'se-ch6-exam-paper',
          title: '论文写作八股结构',
          summary: '论文按摘要、正文、结尾三段写，正文按背景—实施—控制—体会展开。',
          detail:
            '摘要 250-300 字，概述项目背景、本人职责、主要工作与成效，正文分节展开。\n正文第一部分写项目背景与本人职责，第二部分写项目实施过程（占 60% 以上篇幅），第三部分写项目控制，结尾写体会与不足。\n开篇即交代时间跨度、项目规模、本人角色，忌通篇理论复述而无项目细节。',
          keywords: ['摘要', '项目实施过程', '本人职责', '项目控制', '体会'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'se-ch6-exam-schedule',
          title: '进度与成本计算题解法',
          summary: '网络图算关键路径，挣值算偏差，先写公式再代数字。',
          detail:
            '进度：列工期→画网络图→正推 ES/EF、逆推 LS/LF→总时差为零即关键路径，工期取其长度。\n成本：明确 PV、EV、AC→算 CV = EV − AC、SV = EV − PV→算 CPI、SPI。\n计算题写清公式、代入过程与单位，结论落在超支、滞后及措施。',
          keywords: ['网络图', '正推逆推', '关键路径', 'PV/EV/AC'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'se-ch6-exam-ev',
          title: '质量与挣值管理 EV 计算',
          summary: '挣值三量与四个指数是案例计算题的核心。',
          detail:
            'PV 为计划工作的预算费用，EV 为已完成工作的预算费用，AC 为已完工作的实际花费。\n偏差 CV = EV − AC、SV = EV − PV；比率 CPI = EV ÷ AC、SPI = EV ÷ PV。\nCPI < 1 成本超支、SPI < 1 进度滞后，计算须统一口径与基准版本。',
          keywords: ['PV', 'EV', 'AC', 'CPI', 'SPI'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'se-ch6-exam-pitfalls',
          title: '案例高频失分点',
          summary: '漏问题、答非所问、无数字支撑是最常见的三类失分。',
          detail:
            '常见失分：一是只描述现象不给措施，二是措施不落到题干给出的项目情境，三是计算题不写公式与过程直接给结论。\n其次是遗漏题干中隐蔽的问题线索，如"未与相关方确认需求""无变更评审记录"。\n对策是按"问题清单"整理真题，每道案例题先花 5 分钟列出全部问题点再动笔作答。',
          keywords: ['失分点', '问题清单', '措施情境化', '答题流程'],
          difficulty: 2,
          minutes: 30,
        },
      ],
    },
  ],

  path: [
    {
      id: 'se-p1',
      title: '第 1 阶段 · 基础通读',
      durationWeeks: 1,
      focus: ['信息化与信息系统', '信息技术与工程基础', '信息安全常识'],
      chapterIds: ['se-ch1-info', 'se-ch2-tech'],
      milestone: '能用自己的话讲清一个信息系统"为什么建、怎么建、靠什么撑住"，并说得出法规与标准的常见考点。',
      tasks: [
        '通读第 1、2 章全部知识点，整理"信息化六要素 + 信息系统生命周期"一页对照表',
        '做一张加密与访问控制对比表，记住对称/非对称/哈希的分工',
        '完成第 1、2 章题库全部题目并订正',
      ],
    },
    {
      id: 'se-p2',
      title: '第 2 阶段 · 十大知识域突破',
      durationWeeks: 1,
      focus: ['十大知识域', '挣值与关键路径', '法律法规与标准规范'],
      chapterIds: ['se-ch3-pm', 'se-ch4-law'],
      milestone: '拿到一份项目数据，能算出 CV、SV、CPI、SPI 并写出纠偏措施；法条数字能条件反射。',
      tasks: [
        '默写十大知识域名称，画出各域之间的流程关系图',
        '手推 5 道挣值计算题与 2 道网络图关键路径题',
        '做"法条数字专项"清单：20 日、15 日、30 日、50 年、试用期 1/2/6 个月',
      ],
    },
    {
      id: 'se-p3',
      title: '第 3 阶段 · 案例论文强化',
      durationWeeks: 1,
      focus: ['组织级项目管理', '案例得分点', '论文八股结构'],
      chapterIds: ['se-ch5-opm', 'se-ch6-exam'],
      milestone: '拿到案例题能在 5 分钟内列出全部问题点，论文能在 40 分钟内搭出完整框架。',
      tasks: [
        '通读第 5、6 章，整理 PMO 三种形态与项目集/项目组合辨析卡片',
        '精做 5 道案例题，逐题建立"问题清单"笔记',
        '按论文提纲写 2 篇论文（各 2200 字）并对照评分标准自评',
      ],
    },
    {
      id: 'se-p4',
      title: '第 4 阶段 · 全真模考',
      durationWeeks: 1,
      focus: ['机考节奏', '高频错题', '考前速记'],
      chapterIds: ['se-ch1-info', 'se-ch2-tech', 'se-ch3-pm', 'se-ch4-law', 'se-ch5-opm', 'se-ch6-exam'],
      milestone: '在机考节奏下完成两套全真模考，案例与论文不再超时，错题率降到可控范围。',
      tasks: [
        '完成 2 套综合知识全真模考（每套 75 题 150 分钟）',
        '完成 2 套案例分析限时训练（120 分钟）与 1 篇论文限时写作',
        '整理考前 20 页速记清单，回顾全部错题与法规数字',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '基础通读：信息化体系与技术底座',
      days: [
        [
          {
            title: '信息与信息化 + 信息系统生命周期',
            subjectId: 'softExam',
            chapterId: 'se-ch1-info',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '信息化体系六要素 + 企业信息化战略',
            subjectId: 'softExam',
            chapterId: 'se-ch1-info',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '数据与知识管理 + 新型信息技术',
            subjectId: 'softExam',
            chapterId: 'se-ch1-info',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '计算机与网络基础',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '存储与数据库',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '数据仓库与数据挖掘',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '信息系统基础题目 8 道',
            subjectId: 'softExam',
            chapterId: 'se-ch1-info',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '系统架构风格与中间件',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '软件工程与质量',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '信息安全技术：加密、认证、访问控制',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '技术基础题目 8 道 + 错题重做',
            subjectId: 'softExam',
            chapterId: 'se-ch2-tech',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '周测：第 1、2 章全章 16 题',
            subjectId: 'softExam',
            minutes: 40,
            kind: 'exam',
          },
          {
            title: '本周复盘：整理"加密方式 + RAID"对照卡',
            subjectId: 'softExam',
            minutes: 25,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '十大知识域突破 + 法规标准',
      days: [
        [
          {
            title: '项目与项目管理特征 + 生命周期阶段划分',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '项目管理十大知识域',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '整体管理与整体变更控制',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '范围管理与进度管理（含关键路径计算）',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '手推 2 道网络图关键路径题',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '成本管理与质量管理（挣值三量四指数）',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '风险管理与采购管理',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '著作权法与计算机软件保护条例',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '招标投标法与政府采购法',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 40,
            kind: 'read',
          },
        ],
        [
          {
            title: '劳动合同法 + 标准化法与国标体系',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 35,
            kind: 'read',
          },
          {
            title: 'ITSS + CMMI 与项目管理成熟度',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '信息系统工程监理规范：四控三管一协调',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '周测：法规与标准专题 20 题',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 35,
            kind: 'exam',
          },
          {
            title: '法条数字专项速记（20/15/30 日、50 年、1-2-6 个月）',
            subjectId: 'softExam',
            minutes: 20,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '组织级项目管理 + 案例论文强化',
      days: [
        [
          {
            title: '组织级项目管理 OPM + 战略一致性',
            subjectId: 'softExam',
            chapterId: 'se-ch5-opm',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '项目集与项目组合管理',
            subjectId: 'softExam',
            chapterId: 'se-ch5-opm',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '项目管理办公室 PMO 三种形态',
            subjectId: 'softExam',
            chapterId: 'se-ch5-opm',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '项目经理职责与任职能力',
            subjectId: 'softExam',
            chapterId: 'se-ch5-opm',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '跨文化与相关方管理',
            subjectId: 'softExam',
            chapterId: 'se-ch5-opm',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '案例分析答题结构与得分点',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '论文写作八股结构',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 45,
            kind: 'read',
          },
        ],
        [
          {
            title: '进度与成本计算题解法',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 45,
            kind: 'read',
          },
          {
            title: '质量与挣值管理 EV 计算',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 45,
            kind: 'read',
          },
        ],
        [
          {
            title: '案例高频失分点 + 建立个人问题清单',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '精做 3 道案例题并按问题清单复盘',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 45,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '限时写第 1 篇论文（2200 字）并自评',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 60,
            kind: 'review',
          },
          {
            title: '全站题库 20 道速刷 + 错题重做',
            subjectId: 'softExam',
            minutes: 40,
            kind: 'quiz',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '全真模考冲刺',
      days: [
        [
          {
            title: '综合知识全真模考一（75 题 150 分钟）',
            subjectId: 'softExam',
            minutes: 90,
            kind: 'exam',
          },
        ],
        [
          {
            title: '案例分析限时训练（120 分钟）',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 120,
            kind: 'exam',
          },
          {
            title: '案例订正：逐题补齐遗漏的问题点',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '论文限时写作（2200 字，90 分钟）',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 90,
            kind: 'exam',
          },
          {
            title: '论文自评：对照评分标准逐项打分',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '高频考点快刷 30 题',
            subjectId: 'softExam',
            minutes: 40,
            kind: 'quiz',
          },
          {
            title: '十大知识域 + 整体变更控制再过一遍',
            subjectId: 'softExam',
            chapterId: 'se-ch3-pm',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '综合知识全真模考二（75 题 150 分钟）',
            subjectId: 'softExam',
            minutes: 90,
            kind: 'exam',
          },
          {
            title: '模考二错题二刷',
            subjectId: 'softExam',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '法规与标准专题复盘（著作权、招标、监理）',
            subjectId: 'softExam',
            chapterId: 'se-ch4-law',
            minutes: 35,
            kind: 'review',
          },
          {
            title: '挣值与网络图计算专项练习',
            subjectId: 'softExam',
            chapterId: 'se-ch6-exam',
            minutes: 40,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '结营全真模考（综合 + 案例连考）',
            subjectId: 'softExam',
            minutes: 120,
            kind: 'exam',
          },
          {
            title: '考前 20 页速记清单定稿',
            subjectId: 'softExam',
            minutes: 30,
            kind: 'review',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'se-q1',
      type: 'single',
      question: '信息化体系六要素中，被称为"龙头"的是：',
      options: ['信息资源', '信息技术应用', '信息化人才', '信息网络'],
      answer: 'B',
      analysis:
        '信息化体系六要素中，信息资源是核心和根本，信息技术应用是龙头，信息化人才是成功之本，信息化政策法规和标准规范是根本保障，信息网络是基础设施。',
      difficulty: 1,
      source: '软考真题改编',
    },
    {
      id: 'se-q2',
      type: 'single',
      question: '信息系统生命周期中，"系统分析"阶段的主要输出是：',
      options: ['项目章程', '需求规格说明书', '概要设计说明书', '测试计划'],
      answer: 'B',
      analysis:
        '系统分析阶段的任务是明确"做什么"，核心产出是需求规格说明书；概要设计属于系统设计阶段，测试计划在实施阶段编制，项目章程在启动阶段形成。',
      difficulty: 2,
      source: '软考真题改编',
    },
    {
      id: 'se-q3',
      type: 'multi',
      question: '下列关于信息加密与安全技术的说法正确的有：',
      options: [
        'AES 属于对称加密算法',
        'RSA 可以用公钥加密、私钥解密',
        '数字签名通常使用私钥签名、公钥验证',
        '哈希算法（如 SHA）是可逆的加密算法',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '对称加密加解密用同一密钥，速度快但密钥分发困难；非对称加密用公钥加密、私钥解密，妥善解决了密钥分发问题；数字签名由私钥签名、公钥验签，提供身份认证与不可否认性。哈希是单向摘要函数，不可逆，作用是校验完整性而非解密。',
      difficulty: 3,
      source: '软考真题改编',
    },
    {
      id: 'se-q4',
      type: 'single',
      question: '在 RAID 阵列中，RAID 5 通过分布式奇偶校验允许同时损坏的硬盘数量是：',
      options: ['0 块', '1 块', '2 块', '3 块'],
      answer: 'B',
      analysis:
        'RAID 0 没有任何冗余，任意一块盘损坏都会导致数据全部丢失；RAID 1 是镜像；RAID 5 采用分布式奇偶校验（至少 3 块盘），允许 1 块盘故障而不丢数据；RAID 6 采用双重校验，允许 2 块盘故障。',
      difficulty: 2,
      source: '存储技术题',
    },
    {
      id: 'se-q5',
      type: 'single',
      question: '下列选项中，不属于项目管理十大知识域的是：',
      options: ['整合管理', '范围管理', '人力资源管理', '相关方管理'],
      answer: 'C',
      analysis:
        '项目管理十大知识域为整合、范围、进度、成本、质量、资源、沟通、风险、采购和相关方管理。人力资源管理在 PMBOK 第 6 版中已改为资源管理，人力资源管理属于团队建设等实践的内容，不是独立知识域。',
      difficulty: 2,
      source: '软考真题改编',
    },
    {
      id: 'se-q6',
      type: 'single',
      question: '某项目计划完成工作的预算费用（PV）为 800 万元，已完成工作的预算费用（EV）为 600 万元，已完成工作的实际费用（AC）为 700 万元。该项目当前的成本偏差 CV 与进度偏差 SV 分别是：',
      options: [
        'CV = −100 万元，SV = −200 万元',
        'CV = 100 万元，SV = 200 万元',
        'CV = −100 万元，SV = 200 万元',
        'CV = 100 万元，SV = −200 万元',
      ],
      answer: 'A',
      analysis:
        '成本偏差 CV = EV − AC = 600 − 700 = −100 万元，为负值说明成本超支；进度偏差 SV = EV − PV = 600 − 800 = −200 万元，为负值说明进度落后。注意 SV 用的是 PV 而非 AC，这是最常见的记错点。',
      difficulty: 3,
      source: '软考真题改编',
    },
    {
      id: 'se-q7',
      type: 'multi',
      question: '已知某项目 EV = 600 万元，AC = 700 万元，PV = 800 万元。下列说法正确的有：',
      options: [
        'CPI = EV ÷ AC ≈ 0.857，说明成本效率低于计划',
        'SPI = EV ÷ PV = 0.75，说明进度落后',
        'CV = EV − AC = −100 万元，存在成本超支',
        'SV = EV − PV = −200 万元，存在进度滞后',
        '该项目的成本与进度绩效均优于计划',
      ],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        'CPI = 600 ÷ 700 ≈ 0.857 < 1 成本超支；SPI = 600 ÷ 800 = 0.75 < 1 进度落后；CV、SV 均为负值，与两个比率结论一致。选项 E 与计算结果相反，故不选。',
      difficulty: 3,
      source: '挣值计算专题',
    },
    {
      id: 'se-q8',
      type: 'single',
      question: '在双代号网络图中，总时差为零的活动所组成的路径称为关键路径，它决定的是项目的：',
      options: ['总成本最低的工期', '最短（必需）工期', '资源投入最少的工期', '工期最长的可行方案'],
      answer: 'B',
      analysis:
        '关键路径是网络图中总工期最长的路径，决定项目的最短工期。路径上的活动总时差为零，一旦延误且不采取措施，项目总工期就会同步延误。工期最长的方案恰恰是关键路径本身，而成本最优不是关键路径的定义。',
      difficulty: 3,
      source: '软考真题改编',
    },
    {
      id: 'se-q9',
      type: 'single',
      question: '关于项目变更控制，下列说法正确的是：',
      options: [
        '项目经理可以直接批准项目基准的变更',
        '变更须经变更控制委员会评估审批后实施，并同步更新基准与相关文档',
        '变更控制只针对进度基准，不涉及成本与范围基准',
        '为保证进度，变更请求可以先实施再补办审批',
      ],
      answer: 'B',
      analysis:
        '实施整体变更控制是唯一有权批准项目基准变更的流程，变更须走提出、评估、审批、实施、验证与沟通的闭环，并同步更新项目管理计划、基准与相关文件。范围、成本、进度三大基准都在受控之列，未经审批先实施属于典型的变更管理失控。',
      difficulty: 3,
      source: '软考真题改编',
    },
    {
      id: 'se-q10',
      type: 'single',
      question: '根据《著作权法》，自然人作品的著作权保护期为：',
      options: [
        '作者终生及其死亡后 50 年',
        '首次发表后 50 年',
        '作品创作完成后 50 年',
        '作者终生及其死亡后 30 年',
      ],
      answer: 'A',
      analysis:
        '自然人作品的保护期为作者终生及其死亡后 50 年，截止于作者死亡后第 50 年的 12 月 31 日。法人或非法人组织的作品、职务作品的保护期为作品创作完成后 50 年，视听作品为首次发表后 50 年。',
      difficulty: 2,
      source: '法规常识题',
    },
    {
      id: 'se-q11',
      type: 'single',
      question: '依法必须进行招标的项目，自招标文件开始发出之日起至投标人提交投标文件截止之日止，最短不得少于：',
      options: ['10 日', '15 日', '20 日', '30 日'],
      answer: 'C',
      analysis:
        '《招标投标法》规定，依法必须招标的项目，自招标文件开始发出之日起至投标人提交投标文件截止之日止，最短不得少于 20 日，以保证投标人有合理的编制时间。15 日是招标人澄清或修改招标文件应当提前通知的期限，两者常被混淆。',
      difficulty: 3,
      source: '法规常识题',
    },
    {
      id: 'se-q12',
      type: 'multi',
      question: '下列关于招标投标与政府采购的说法正确的有：',
      options: [
        '采购人与中标、成交供应商应在中标成交通知书发出之日起 30 日内订立书面合同',
        '公开招标是政府采购的主要采购方式',
        '招标人对已发出的招标文件进行澄清或修改，应在投标截止 15 日前以书面形式通知所有获取招标文件的投标人',
        '依法必须招标的项目，提交投标文件的投标人少于 3 个的，招标人应依法重新招标',
        '招标人可以在中标候选人确定后与中标候选人协商压低报价再签订合同',
      ],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        'A 依据《政府采购法》的 30 日签约要求；B 公开招标是政府采购的主要方式，另有邀请招标、竞争性谈判、单一来源等方式；C 是招标文件澄清修改的时限要求；D 少于 3 个投标人应重新招标。选项 E 属于串通投标、规避招标的典型违规行为。',
      difficulty: 3,
      source: '法规常识题',
    },
    {
      id: 'se-q13',
      type: 'single',
      question: '下列关于 CMMI 阶段式表示能力成熟度等级的排序，正确的是：',
      options: [
        '初始级、已管理级、已定义级、量化管理级、优化级',
        '初始级、已管理级、量化管理级、已定义级、优化级',
        '已管理级、初始级、已定义级、优化级、量化管理级',
        '初始级、已定义级、已管理级、量化管理级、优化级',
      ],
      answer: 'A',
      analysis:
        'CMMI 阶段式表示的五个等级依次为初始级、已管理级、已定义级、量化管理级、优化级。达到已定义级要求组织级过程文档化、项目级过程受控；量化管理级要求建立组织级度量基线并实施量化控制。',
      difficulty: 2,
      source: '标准规范题',
    },
    {
      id: 'se-q14',
      type: 'single',
      question: '信息系统工程监理的职责通常概括为"四控三管一协调"。下列不属于"三管"的是：',
      options: ['合同管理', '信息管理', '安全管理', '质量管理'],
      answer: 'D',
      analysis:
        '"四控"是质量控制、投资控制、进度控制、变更控制，"三管"是合同管理、信息管理、安全管理，"一协调"是组织协调。质量管理属于四控之一，不在三管范围内。',
      difficulty: 2,
      source: '标准规范题',
    },
    {
      id: 'se-q15',
      type: 'single',
      question: '某单位设立项目管理办公室（PMO），只提供模板、培训与咨询服务，不直接参与项目决策，项目经理保留全部决策权。该 PMO 属于：',
      options: ['支持型', '控制型', '指令型', '组合型'],
      answer: 'A',
      analysis:
        '支持型 PMO 作为顾问提供模板、培训与咨询，项目经理保留全部决策权；控制型 PMO 要求项目遵守模板与规则并参与监控与变更审批；指令型 PMO 直接管理项目经理甚至项目团队。',
      difficulty: 2,
      source: '软考真题改编',
    },
    {
      id: 'se-q16',
      type: 'single',
      question: '关于项目集与项目组合管理，下列说法正确的是：',
      options: [
        '项目集管理的核心是在组织层面选择与排序项目以实现战略目标',
        '项目组合管理关注相互关联项目之间的依赖关系与整体收益交付',
        '项目集等同于日常运维，负责维持业务持续运行',
        '项目组合管理的目的是让组织同时开展的项目数量最大化',
      ],
      answer: 'B',
      analysis:
        '项目集管理聚焦相互关联项目的依赖协调与整体收益交付，强调"整体大于部分之和"；项目组合管理在组织层面选择、排序、授权项目以实现战略目标，并优化稀缺资源配置。日常运维不属于项目管理范畴。',
      difficulty: 3,
      source: '软考真题改编',
    },
    {
      id: 'se-q17',
      type: 'single',
      question: '信息系统项目管理师论文写作中，阅卷老师重点关注、且应当占据正文最大篇幅的部分是：',
      options: ['项目背景与项目规模', '项目实施过程', '相关理论综述', '术语与标准列举'],
      answer: 'B',
      analysis:
        '论文正文一般分三部分：项目背景与本人职责、项目实施过程、项目控制，结尾写体会。实施过程是核心，必须占 60% 以上篇幅，写清本人承担的具体工作、方法与结果；理论综述与术语罗列不能替代项目细节。',
      difficulty: 2,
      source: '论文写作题',
    },
    {
      id: 'se-q18',
      type: 'judge',
      question: '案例分析题只要把题干的现象描述清楚、复述准确即可得分，不必给出具体措施。',
      answer: 'false',
      analysis:
        '错误。案例分析的得分点在于识别出题文中隐含的问题并给出对应的理论依据与可执行的改进措施。只复述现象既拿不到问题分，也拿不到措施分，是最典型的失分方式。',
      difficulty: 1,
      source: '论文写作题',
    },
    {
      id: 'se-q19',
      type: 'multi',
      question: '下列属于案例分析题常见得分点的有：',
      options: [
        '识别出题文中隐含的、未经说明的管理问题',
        '指出该问题对应的项目管理理论依据',
        '提出结合题目情境、可落地的改进措施',
        '大段复述题干背景以凑字数',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '案例题按"问题—依据—措施"三段式给分，问题识别准确、理论对应正确、措施可落地是主要得分来源。大段复述题干背景既不加分，还会挤占作答时间。',
      difficulty: 3,
      source: '论文写作题',
    },
    {
      id: 'se-q20',
      type: 'judge',
      question: '与 RSA 等非对称加密相比，AES 等对称加密算法在密钥的安全分发上更容易实现。',
      answer: 'false',
      analysis:
        '错误。对称加密加解密使用同一把密钥，双方必须事先安全地共享该密钥，分发困难正是对称加密的核心短板。非对称加密用公钥加密、私钥解密，恰好解决密钥分发问题；对称加密的优势在于加解密速度快。',
      difficulty: 2,
      source: '信息技术题',
    },
  ],
};
