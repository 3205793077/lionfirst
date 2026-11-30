import type { Subject } from './types';

/**
 * 经济学 —— 微观 + 宏观 + 金融 + 中国经济
 * 参考实现：其余学科文件请保持同样的结构与信息密度。
 */
export const economics: Subject = {
  id: 'economics',
  name: '经济学',
  shortName: '经济',
  emoji: '📈',
  category: 'general',
  color: '#2F6BFF',
  tagline: '看懂价格、增长与钱的流向',
  description:
    '从供需曲线一路走到 GDP 和货币政策，建立一套能解释身边经济现象的思维框架。经济学不是记结论，而是学会用边际、成本收益和激励去分析问题。',

  chapters: [
    {
      id: 'eco-micro',
      title: '微观经济学基础',
      goal: '掌握价格如何由供求决定，并能解释企业行为与市场结构的选择。',
      points: [
        {
          id: 'eco-micro-supply-demand',
          title: '供求与均衡价格',
          summary: '价格是供求两条曲线的交点，超额需求推涨、超额供给压跌。',
          detail:
            '需求曲线向右下倾斜（替代品变贵则需求增加），供给曲线向右上倾斜（投入品变贵则供给减少）。两者交点即均衡价格与均衡数量。\n现实中的价格更多是"黏性"的：工资、房租等受合同和习惯影响，短期不动。\n政策含义：价格上限会造成短缺，价格下限会造成过剩。',
          keywords: ['需求曲线', '供给曲线', '均衡价格', '价格管制'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'eco-micro-elasticity',
          title: '需求价格弹性',
          summary: '价格变动 1% 引起需求量变动多少，决定涨价能否增收。',
          detail:
            'EdQ = 需求量变动% / 价格变动%。弹性绝对值大于 1 为富有弹性，小于 1 为缺乏弹性。\n富有弹性的商品涨价总收入增加、降价总收入减少；缺乏弹性则相反。\n生活必需品（米面油盐）缺乏弹性，奢侈品富有弹性，这一区分直接决定企业的定价策略。',
          keywords: ['需求弹性', '收入弹性', '交叉弹性', '定价策略'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-micro-utility',
          title: '消费者选择与效用',
          summary: '人在预算约束下追求效用最大化，边际效用递减是核心。',
          detail:
            '边际效用递减解释了为什么消费会分散到多种商品，而非全部投入一种。\n预算约束线斜率是两种商品的价格比；无差异曲线与预算线相切时实现效用最大化。\n价格变化引起的两部分效应：收入效应（购买力变化）和替代效应（相对价格变化）。',
          keywords: ['效用', '边际效用递减', '预算约束', '收入效应', '替代效应'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'eco-micro-enterprise',
          title: '企业理论与成本结构',
          summary: '利润最大化等价于边际收益等于边际成本。',
          detail:
            '固定成本不随产量变化，边际成本是先降后升的 U 形曲线。\n短期看竞争的是平均成本，长期看竞争的是规模经济与技术能力。\n机会成本是经济学最容易被低估的概念——放弃的次优选项才是真正的成本。',
          keywords: ['边际成本', '平均成本', '机会成本', '规模经济'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-micro-structure',
          title: '市场结构：完全竞争到垄断',
          summary: '厂商数量越多、价格越接近成本，消费者剩余越分散。',
          detail:
            '完全竞争：价格接受者，长期利润趋近于零。\n垄断：面临需求曲线向下倾斜，可通过降价扩大销量（需求缺乏弹性时提价）。\n寡头：相互依存博弈，常见价格刚性；伯仲尔模型解释为何价格不易变动。',
          keywords: ['完全竞争', '垄断', '寡头', '垄断竞争', '勒纳指数'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'eco-micro-game',
          title: '博弈论与纳什均衡',
          summary: '在他人策略既定时，选出让自己收益最高的策略就是纳什均衡。',
          detail:
            '囚徒困境说明个体理性可能导致集体非理性，是很多制度设计的起点。\n重复博弈引入"未来惩罚"，可能维持合作。\n公共品博弈的"搭便车"问题，是政府征税与强制参与的经典依据。',
          keywords: ['纳什均衡', '囚徒困境', '公共品博弈', '重复博弈'],
          difficulty: 3,
          minutes: 40,
        },
      ],
    },
    {
      id: 'eco-macro',
      title: '宏观经济核心',
      goal: '能读懂 GDP、通胀、失业数据，并判断政策取向。',
      points: [
        {
          id: 'eco-macro-gdp',
          title: 'GDP 核算',
          summary: 'GDP 是一个国家一段时间内生产的最终产品与服务的市场价值总和。',
          detail:
            '三种核算方法：生产法、收入法、支出法，结果理论上相等。\nGDP 衡量的是"流量"而非"财富"，且不扣除环境污染等负外部性。\n名义 GDP 需用 GDP 平减指数或 CPI 折算才能与实际增长对比。',
          keywords: ['GDP', 'GDP 平减指数', '人均 GDP', '核算方法'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'eco-macro-inflation',
          title: '通货膨胀',
          summary: '货币购买力持续下降，通常由需求拉动或成本推动。',
          detail:
            '需求拉动型：总需求超过总供给，"太多货币追逐太少商品"。\n成本推动型：能源、工资等成本上升推高价格。\n通胀的隐形代价是鞋底成本（菜单频繁更换、换合同）扭曲资源配置。',
          keywords: ['CPI', '通胀', '菲利浦斯曲线', '流动性'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eco-macro-unemployment',
          title: '失业与就业',
          summary: '失业率 = 失业人数 / 劳动力人口，注意分母口径。',
          detail:
            '摩擦性失业（找工作过程中的短期失业）、结构性失业（技能与岗位错配）、周期性失业（衰退导致）。\n充分就业不等于零失业，摩擦性失业始终存在。\n自然失业率 = 摩擦性 + 结构性。',
          keywords: ['失业率', '自然失业率', '结构性失业', '劳动力参与率'],
          difficulty: 1,
          minutes: 20,
        },
        {
          id: 'eco-macro-policy',
          title: '财政政策与货币政策',
          summary: '财政管支出与税收，货币管利率与流动性，两者工具不同、时滞不同。',
          detail:
            '财政政策（政府支出、税收）见效直接但受立法程序约束，时滞长。\n货币政策（存款准备金率、公开市场操作、利率）灵活迅速，但传导依赖金融体系。\n经济下行期通常双宽松配合，上行期双紧缩。',
          keywords: ['财政政策', '货币政策', '公开市场操作', 'LM 曲线'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'eco-macro-cycle',
          title: '经济周期与增长',
          summary: '经济沿着繁荣、衰退、萧条、复苏循环波动，长期趋势向上。',
          detail:
            '四阶段模型：繁荣、衰退、萧条、复苏。\n经济周期不是精确的钟摆，而是"繁荣—危机—调整—复苏"的循环。\n长期增长取决于全要素生产率（TFP）、资本积累与人力资本。',
          keywords: ['经济周期', '全要素生产率', '潜在 GDP', '领先指标'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-macro-elasticity-fx',
          title: '汇率与国际收支',
          summary: '本币贬值使出口更便宜、进口更贵，但也有 J 曲线时滞。',
          detail:
            '直接标价法下汇率数值上升 = 本币贬值。\n国际收支平衡时汇率浮动；固定汇率下央行需用外汇储备干预。\n贬值对进出口的改善存在 J 曲线效应，短期可能先恶化。',
          keywords: ['汇率', '国际收支', 'J 曲线效应', '外汇储备'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
    {
      id: 'eco-finance',
      title: '货币金融基础',
      goal: '理解利率如何形成、风险如何定价，为个人理财与投资打底。',
      points: [
        {
          id: 'eco-fin-money',
          title: '货币与货币层次',
          summary: 'M0 是流通中现金，M1 加活期存款，M2 再加定期存款。',
          detail:
            '现代货币体系以信用为基础，货币供给由央行与商业银行共同创造。\n货币乘数理论说明基础货币变动如何放大为广义货币，但现实中受存款外流与监管约束。\n货币数量论：MV = PY，是分析通胀与名义支出的基本框架。',
          keywords: ['M0/M1/M2', '货币乘数', '信用货币', '货币数量论'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eco-fin-interest',
          title: '利率体系',
          summary: '利率是资金的价格，由资金供求与风险溢价共同决定。',
          detail:
            '基准利率是其他利率的参照（LPR、LIBOR 的演变是典型案例）。\n名义利率 = 实际利率 + 预期通胀溢价（费雪公式）。\n期限溢价、流动性溢价、违约溢价共同构成实际报价与无风险利率的差额。',
          keywords: ['LPR', '费雪公式', '期限溢价', '无风险利率'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-fin-bank',
          title: '商业银行与金融危机',
          summary: '银行靠期限转换赚利差，但挤兑时这个模式会瞬间反转。',
          detail:
            '资产负债表：资产端是贷款与债券，负债端是存款与同业负债。\n资本充足率监管（巴塞尔协议）是限制杠杆的核心机制。\n危机传导链条：挤兑 → 流动性枯竭 → 资产抛售 → 危机扩散。',
          keywords: ['商业银行', '资本充足率', '挤兑', '金融风险'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-fin-market',
          title: '金融市场与风险收益',
          summary: '收益是风险的价格，不存在既高收益又低风险的免费午餐。',
          detail:
            '风险资产包括股票、债券、基金等，风险取决于概率分布而非仅看波动。\n系统性风险无法通过分散消除，非系统性风险可以。\n组合分散、风险平价、资产配置是个人投资者的核心方法论。',
          keywords: ['系统性风险', '分散化', '资产配置', '夏普比率'],
          difficulty: 2,
          minutes: 30,
        },
      ],
    },
    {
      id: 'eco-china',
      title: '中国经济与政策框架',
      goal: '把宏观理论落到中国的增长目标、政策工具与结构问题上。',
      points: [
        {
          id: 'eco-cn-growth',
          title: '增长目标与高质量发展',
          summary: '从"有没有"转向"好不好"，创新与效率成为核心议题。',
          detail:
            '创新驱动发展战略强调原创性创新与全要素生产率提升。\n新旧动能转换：淘汰落后产能的同时培育数字经济、绿色经济等新支柱。\n供给侧结构性改革的"三去一降一补"仍是理解政策基调的钥匙。',
          keywords: ['高质量发展', '创新驱动', '供给侧改革', '新质生产力'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'eco-cn-fiscal',
          title: '财政体制与地方债',
          summary: '分税制改革后地方财权与事权不完全匹配，形成土地财政等激励。',
          detail:
            '中央与地方收入划分改革带来事权与财权的错配。\n地方政府专项债是基建投资的重要资金来源，与隐性债务风险紧密相关。\n理解地方债问题需区分显性债务、隐性债务与城投平台 obligations。',
          keywords: ['分税制', '专项债', '隐性债务', '土地财政'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-cn-monetary',
          title: '中国货币政策框架',
          summary: '从数量型调控转向价格型调控，LPR 是核心传导枢纽。',
          detail:
            '中期借贷便利（MLF）、常备借贷便利、逆回购等工具构成流动性调节体系。\nLPR 由报价行在公开市场操作利率基础上加点形成，贷款定价以此为锚。\n结构性货币政策工具定向支持特定领域（普惠小微、绿色、科创）。',
          keywords: ['MLF', 'LPR', '存款准备金率', '结构性货币政策'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eco-cn-structural',
          title: '人口、产业与区域结构',
          summary: '人口结构变化正在重塑需求侧与要素供给。',
          detail:
            '人口老龄化与生育率下行同时影响劳动力供给和消费结构。\n产业升级：从"人口红利"转向"人才红利""数据红利"。\n区域协调：都市圈、城市群战略与区域协调发展格局。',
          keywords: ['人口结构', '老龄化', '都市圈', '区域协调'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
  ],

  path: [
    {
      id: 'eco-p1',
      title: '第 1 阶段 · 建立微观直觉',
      durationWeeks: 2,
      focus: ['供求与均衡', '弹性与定价', '成本与机会成本'],
      chapterIds: ['eco-micro'],
      milestone: '能画出一张完整的供求图，并解释"为什么涨价反而可能降收入"。',
      tasks: [
        '通读微观第一章全部知识点，整理一页"供求-弹性"手绘图',
        '用生活中的例子收集 5 组替代品与互补品',
        '完成经济学题库中微观部分全部题目，错题重做一遍',
      ],
    },
    {
      id: 'eco-p2',
      title: '第 2 阶段 · 宏观框架成型',
      durationWeeks: 3,
      focus: ['GDP 核算', '通胀与失业', '财政与货币政策'],
      chapterIds: ['eco-macro'],
      milestone: '看到一份宏观经济数据，能说清它在反映什么、政策空间有多大。',
      tasks: [
        '手推一遍支出法 GDP 恒等式',
        '对比中国与美国的货币政策工具表',
        '追踪一个月度宏观数据发布，撰写 300 字解读',
      ],
    },
    {
      id: 'eco-p3',
      title: '第 3 阶段 · 金融常识打底',
      durationWeeks: 2,
      focus: ['货币层次', '利率形成', '风险收益'],
      chapterIds: ['eco-finance'],
      milestone: '能独立读懂一份理财产品的说明书，识别它的风险来源。',
      tasks: [
        '查询并记录当前 LPR 与一年期定存利率',
        '对比货币基金、债券基金、股票基金的收益来源',
        '按现代组合理论做一次个人资产配置草图',
      ],
    },
    {
      id: 'eco-p4',
      title: '第 4 阶段 · 中国经济落地',
      durationWeeks: 2,
      focus: ['增长战略', '财政与货币框架', '人口产业结构'],
      chapterIds: ['eco-china'],
      milestone: '能就一个中国经济现象（如房价、青年就业）给出有依据的分析框架。',
      tasks: [
        '梳理近三年中央经济工作会议关键词',
        '研究一个专项债项目的资金流向',
        '完成一次自选主题的经济学小报告（1500 字）',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '微观起步：价格是怎么形成的',
      days: [
        [
          {
            title: '读懂供求曲线与均衡价格',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '弹性知识点 + 5 个生活案例',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '微观题目 10 道 + 错题重做',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '消费者选择：效用与预算约束',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '企业成本结构速记',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '博弈论：纳什均衡与囚徒困境',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '微观阶段错题本复盘',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 20,
            kind: 'review',
          },
        ],
        [
          {
            title: '本周复盘：手绘供需-弹性一页图',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '休息日：看一篇高质量经济评论',
            subjectId: 'economics',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '周测：微观全章 15 题',
            subjectId: 'economics',
            chapterId: 'eco-micro',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '宏观框架：增长、通胀与失业',
      days: [
        [
          {
            title: 'GDP 三种核算方法',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '通胀的成因与度量',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '失业的类型与自然失业率',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '财政政策工具',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '货币政策工具',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '经济周期与增长理论',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '汇率与国际收支',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '宏观题目 10 道',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '手推支出法 GDP 恒等式',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：宏观全章 15 题 + 错题重做',
            subjectId: 'economics',
            chapterId: 'eco-macro',
            minutes: 40,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '金融常识：利率、货币与风险',
      days: [
        [
          {
            title: '货币层次与货币乘数',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '利率体系与费雪公式',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '商业银行与挤兑风险',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '金融市场与风险收益',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '金融部分题目 10 道',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '查当前 LPR 与存款利率',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 15,
            kind: 'practice',
          },
          {
            title: '读一份基金说明书',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 30,
            kind: 'practice',
          },
        ],
        [
          {
            title: '个人资产配置草图',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 35,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：金融全章 15 题',
            subjectId: 'economics',
            chapterId: 'eco-finance',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '中国落地：政策与结构',
      days: [
        [
          {
            title: '增长目标与高质量发展',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '财政体制与地方债',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '中国货币政策框架',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '人口、产业与区域结构',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '经济学全站题目 20 道',
            subjectId: 'economics',
            minutes: 40,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '自选主题小报告撰写',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 45,
            kind: 'review',
          },
        ],
        [
          {
            title: '梳理中央经济工作会议关键词',
            subjectId: 'economics',
            chapterId: 'eco-china',
            minutes: 25,
            kind: 'practice',
          },
        ],
        [
          {
            title: '结营测试：经济学全站 25 题',
            subjectId: 'economics',
            minutes: 45,
            kind: 'exam',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'eco-q1',
      type: 'single',
      question: '某商品需求富有弹性（|Ed| > 1）。在其他条件不变的情况下，该商品价格下降后，总收益会：',
      options: ['上升', '下降', '不变', '先升后降'],
      answer: 'A',
      analysis:
        '富有弹性意味着需求量变动幅度大于价格变动幅度。降价使需求量增加的比例大于价格下降的比例，两者相乘，总收益上升。反之，缺乏弹性的商品降价会使总收益下降。',
      difficulty: 2,
      source: '经济学基础题',
    },
    {
      id: 'eco-q2',
      type: 'single',
      question: '在实际 GDP 为 1000 万亿元、GDP 平减指数为 110 时，名义 GDP 约为：',
      options: ['1000 万亿元', '1100 万亿元', '909 万亿元', '1210 万亿元'],
      answer: 'B',
      analysis:
        'GDP 平减指数 = 名义 GDP / 实际 GDP × 100，因此名义 GDP = 实际 GDP × 平减指数 ÷ 100 = 1000 × 110 ÷ 100 = 1100 万亿元。',
      difficulty: 2,
      source: '宏观计算题',
    },
    {
      id: 'eco-q3',
      type: 'judge',
      question: '充分就业意味着失业率为零。',
      answer: 'false',
      analysis:
        '错误。充分就业指劳动力市场处于自然失业率水平，摩擦性失业和结构性失业始终存在，不可能实现零失业。',
      difficulty: 1,
      source: '宏观概念辨析',
    },
    {
      id: 'eco-q4',
      type: 'multi',
      question: '下列属于货币政策工具的有：',
      options: [
        '提高存款准备金率',
        '发行国债',
        '公开市场操作',
        '调整再贴现率',
      ],
      answer: ['A', 'C', 'D'],
      analysis:
        '发行国债属于财政政策工具（虽然它也是货币市场操作的对象，但作为政府融资工具归入财政政策）。存款准备金率、公开市场操作、再贴现率是三大传统货币政策工具。',
      difficulty: 2,
      source: '政策工具辨析',
    },
    {
      id: 'eco-q5',
      type: 'single',
      question: '导致 2008 年全球金融危机蔓延的核心机制是：',
      options: [
        '总需求急剧下滑',
        '资产价格泡沫破裂引发连锁违约与流动性枯竭',
        '劳动力成本上升',
        '技术进步放缓',
      ],
      answer: 'B',
      analysis:
        '次贷危机由资产泡沫破裂引发，并通过证券化产品的风险传导、机构间交易对手违约和挤兑扩散为全球金融危机。需求下滑是结果而非机制。',
      difficulty: 3,
      source: '金融史常识',
    },
    {
      id: 'eco-q6',
      type: 'single',
      question: '中央银行在公开市场大量买入国债，其直接效果是：',
      options: [
        '提高市场利率',
        '向市场注入流动性，降低利率压力',
        '减少商业银行准备金',
        '提高法定存款准备金率',
      ],
      answer: 'B',
      analysis:
        '央行买入国债是向市场投放基础货币，增加银行体系准备金与市场流动性，形成利率下行压力。准备金率调整是另一套工具，与公开市场操作方向不同。',
      difficulty: 2,
      source: '货币政策操作',
    },
    {
      id: 'eco-q7',
      type: 'multi',
      question: '下列关于机会成本的说法正确的有：',
      options: [
        '是放弃的次优选择的价值',
        '包含在会计成本之中',
        '是经济学家进行决策时的核心概念',
        '只适用于沉没成本',
      ],
      answer: ['A', 'C'],
      analysis:
        '机会成本是放弃的次优选项价值，属于经济学意义上的隐性成本，与会计成本（显性成本）并列而非包含其中。沉没成本不应影响决策，与机会成本概念不同。',
      difficulty: 2,
      source: '成本概念辨析',
    },
    {
      id: 'eco-q8',
      type: 'single',
      question: '在囚徒困境中，(合作, 合作) 不是一个纳什均衡的根本原因是：',
      options: [
        '合作本身不可信',
        '单方面偏离合作能获得更高收益',
        '信息不对称太严重',
        '参与人数太多',
      ],
      answer: 'B',
      analysis:
        '纳什均衡要求任何一方单独改变策略都不会让自己变好。在囚徒困境中，单方面从合作转向背叛能获得更高收益，因此 (合作,合作) 不是纳什均衡。',
      difficulty: 3,
      source: '博弈论题',
    },
    {
      id: 'eco-q9',
      type: 'judge',
      question: '通货膨胀率上升时，储蓄的真实收益率必然提高。',
      answer: 'false',
      analysis:
        '错误。真实收益率 = 名义收益率 − 通胀率。只有当名义收益率的上升幅度超过通胀率时，真实收益率才提高，否则储蓄的实际购买力下降。',
      difficulty: 2,
      source: '通胀与利率',
    },
    {
      id: 'eco-q10',
      type: 'single',
      question: '我国目前 LPR（贷款市场报价利率）最常被引用的两个期限是：',
      options: ['1 年期和 5 年期以上', '3 个月和 2 年', '6 个月和 10 年', '1 年期和 30 年'],
      answer: 'A',
      analysis:
        '1 年期 LPR 主要反映短期贷款定价，5 年期以上 LPR 主要对应房贷等长期贷款定价，这两个期限被市场最广泛引用。',
      difficulty: 1,
      source: '中国货币框架',
    },
    {
      id: 'eco-q11',
      type: 'multi',
      question: '以下哪些属于非系统性风险：',
      options: ['某公司经营失败', '行业政策突变', '系统性金融危机', '某企业高管丑闻'],
      answer: ['A', 'B', 'D'],
      analysis:
        '非系统性风险（可分散风险）来自个别公司或行业层面，可以通过组合分散消除。系统性金融危机影响整个市场，无法通过分散消除。',
      difficulty: 2,
      source: '金融市场题',
    },
    {
      id: 'eco-q12',
      type: 'single',
      question: '本币贬值在短期内使出口先下降、进口先上升，这一现象被称为：',
      options: ['马歇尔-勒纳条件', 'J 曲线效应', '米尔斯-萨姆法则', '蒙代尔效应'],
      answer: 'B',
      analysis:
        'J 曲线效应描述贬值对进出口贸易的时滞：合同与订单的调整需要时间，短期贸易条件恶化，随后才转为改善。马歇尔-勒纳条件讲的是长期贬值改善贸易收支的条件。',
      difficulty: 3,
      source: '国际金融题',
    },
    {
      id: 'eco-q13',
      type: 'single',
      question: '结构性失业的主要成因是：',
      options: [
        '经济衰退导致总需求下降',
        '劳动力的技能与岗位需求不匹配',
        '劳动者在求职过程中的等待',
        '季节性因素',
      ],
      answer: 'B',
      analysis:
        '结构性失业源于技能错配、地区错配或产业变迁带来的岗位结构变化。衰退导致的是周期性失业，求职等待期是摩擦性失业。',
      difficulty: 1,
      source: '失业类型辨析',
    },
    {
      id: 'eco-q14',
      type: 'judge',
      question: 'GDP 增长必然意味着居民生活水平提高。',
      answer: 'false',
      analysis:
        '错误。GDP 不扣除环境污染、资源消耗等负外部性，也不反映分配结构。人均 GDP 增长若伴随人口与污染同步增长，居民实际福利未必改善。',
      difficulty: 2,
      source: 'GDP 局限性',
    },
    {
      id: 'eco-q15',
      type: 'single',
      question: '在完全竞争市场上，单个企业的长期经济利润：',
      options: ['为正', '为零', '为负', '不确定'],
      answer: 'B',
      analysis:
        '完全竞争下企业是价格接受者，自由进入与退出使经济利润在长期趋近于零，产品价格等于平均成本。',
      difficulty: 1,
      source: '市场结构题',
    },
  ],
};
