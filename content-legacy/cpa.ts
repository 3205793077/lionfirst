import type { Subject } from './types';

/**
 * 注册会计师（CPA）—— 会计 / 审计 / 财务成本管理 / 经济法 / 税法 / 公司战略与风险管理
 * 参考实现：其余学科文件请保持同样的结构与信息密度。
 */
export const cpa: Subject = {
  id: 'cpa',
  name: '注册会计师（CPA）',
  shortName: 'CPA',
  emoji: '🧾',
  category: 'exam',
  color: '#7C3AED',
  tagline: '六科通关，把准则变成拿分的手感',
  description:
    '中国注册会计师全国统一考试专业阶段的六科备考地图：从会计的确认计量、审计的证据与意见，到财管的估值与杠杆、经济法的法条、税法的税率与优惠、战略的风险框架。每章按"能背下来的结论"组织，配合真题改编题把知识点练成条件反射。',

  examInfo: {
    name: '注册会计师（CPA）全国统一考试',
    subjects: ['会计', '审计', '财务成本管理', '经济法', '税法', '公司战略与风险管理'],
    duration:
      '会计、审计、财务成本管理各 3 小时；经济法、税法、公司战略与风险管理各 2 小时（机考模式下按系统公布时间作答）',
    passRule: '单科合格分数线为 60 分；专业阶段 6 科在 5 年内全部合格即可',
    note:
      '备考节奏建议：第 1 周通读六科考纲、摸清题型；第 2 周按科目轮转突破主干知识点；第 3 周串联重点法条与计算题型，形成跨章关联；第 4 周全真机考模考。每完成一科立即做一次该科真题专项，错题当天入本，按"会计+审计"重、"税法+财管"算、"经济法+战略"背的方式分配精力。',
  },

  chapters: [
    {
      id: 'cpa-acc',
      title: '会计',
      goal: '能按准则判断"何时确认、按什么金额计量"，并完成合并与所得税的处理。',
      points: [
        {
          id: 'cpa-acc-financial-instrument',
          title: '金融工具确认与计量',
          summary: '金融资产按业务模式与合同现金流量特征分为三类，后续计量口径完全不同。',
          detail:
            '金融资产按业务模式与合同现金流特征，分为以摊余成本计量、以公允价值计量且其变动计入其他综合收益、以公允价值计量且其变动计入当期损益三类。\n分类一经确定不得随意变更；指定为其他综合收益的权益工具，处置时不得转入损益。\n预期信用损失模型分三阶段计提减值，损失变动计入当期损益。',
          keywords: ['金融资产三分类', '摊余成本', '预期信用损失', '其他综合收益'],
          difficulty: 3,
          minutes: 40,
        },
        {
          id: 'cpa-acc-revenue',
          title: '收入确认五步法',
          summary: '识别合同、识别履约义务、确定交易价格、分摊交易价格、履行时确认收入。',
          detail:
            '五步法：识别与客户订立的合同、识别合同中的单项履约义务、确定交易价格、将交易价格分摊至各单项履约义务、履行每一履约义务时确认收入。\n交易价格不含代收代缴的增值税；存在重大融资成分的要按实际利率拆分。\n时段内确认收入须满足客户在企业履约的同时即取得并消耗经济利益等条件之一。',
          keywords: ['五步法', '交易价格', '履约义务', '时段内确认'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'cpa-acc-inventory-ppe',
          title: '存货与固定资产',
          summary: '存货按成本与可变现净值孰低计量，固定资产计提折旧并按规定计提减值。',
          detail:
            '存货成本高于可变现净值时计提跌价准备并计入资产减值损失；价值恢复的可在原已计提金额内转回。\n固定资产折旧方法有年限平均法、工作量法、双倍余额递减法和年数总和法，当月增加的次月计提折旧。\n固定资产减值损失一经计提不得转回。',
          keywords: ['可变现净值', '存货跌价准备', '折旧方法', '减值不得转回'],
          difficulty: 2,
          minutes: 40,
        },
        {
          id: 'cpa-acc-lt-equity-consolidation',
          title: '长期股权投资与合并报表范围',
          summary: '重大影响用权益法，取得控制才编制合并财务报表。',
          detail:
            '对被投资单位能施加重大影响（通常持股 20%~50%）采用权益法核算，个别情况下持股 20% 以下也可能适用。\n投资方拥有控制权时编制合并财务报表，判断标准是实质控制而非名义持股比例。\n母公司个别报表对子公司长期股权投资采用成本法，合并时再抵消内部交易。',
          keywords: ['权益法', '重大影响', '实质控制', '合并范围'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'cpa-acc-employee-contingency',
          title: '职工薪酬与或有事项',
          summary: '或有事项按"很可能"与"最佳估计数"确认预计负债，或有资产一般不确认。',
          detail:
            '职工薪酬包括短期薪酬、设定提存计划、设定受益计划和辞退福利，分别按各自规则确认。\n或有事项在同时满足"很可能导致经济利益流出"和"金额能可靠计量"时确认预计负债。\n或有资产一般不予确认，只有基本确定能收到时才确认为资产。',
          keywords: ['设定提存', '设定受益', '预计负债', '或有资产'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-acc-income-tax',
          title: '所得税与递延所得税',
          summary: '资产负债表债务法下，暂时性差异形成递延所得税资产或负债。',
          detail:
            '暂时性差异是资产或负债的账面价值与其计税基础之间的差额，分为应纳税暂时性差异与可抵扣暂时性差异。\n应纳税暂时性差异确认递延所得税负债，可抵扣暂时性差异确认递延所得税资产。\n递延所得税资产确认以未来很可能取得的应纳税所得额为限。',
          keywords: ['计税基础', '暂时性差异', '递延所得税负债', '递延所得税资产'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'cpa-acc-subsequent-events',
          title: '资产负债表日后事项',
          summary: '日后事项分调整事项与非调整事项，前者调整报表，后者仅披露。',
          detail:
            '资产负债表日后至财务报告批准报出日之间发生的事项，区分调整事项与非调整事项。\n调整事项提供资产负债表日已存在情况的新证据，应调整报表；非调整事项表明日后新发生的情况，只需披露。\n典型调整事项：日后诉讼判决、销售退回、资产减值。',
          keywords: ['调整事项', '非调整事项', '批准报出日', '日后调整'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'cpa-audit',
      title: '审计',
      goal: '能识别重大错报风险、设计有针对性的程序，并准确判断审计意见类型。',
      points: [
        {
          id: 'cpa-audit-objective-materiality',
          title: '审计目标与重要性',
          summary: '合理保证是积极式结论，重要性水平决定可接受的错报上限。',
          detail:
            '审计目标是对财务报表整体是否不存在重大错报获取合理保证，并出具审计报告。\n重要性用于确定错报的重要性程度，直接影响审计程序的性质、时间与范围。\n财务报表整体重要性按基准乘以一定百分比确定，实际执行的重要性低于整体重要性。',
          keywords: ['合理保证', '重要性水平', '实际执行的重要性', '审计基准'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-audit-risk-assessment',
          title: '风险评估程序',
          summary: '了解被审计单位及其环境是起点，识别与评估风险贯穿审计全程。',
          detail:
            '风险评估程序包括了解被审计单位及其环境、识别和评估重大错报风险、以及针对变化采取的应对措施。\n了解环境包括询问管理层和治理层、分析程序、观察与检查。\n识别出重大错报风险后，应设计有针对性的进一步审计程序加以应对。',
          keywords: ['了解环境', '重大错报风险', '固有风险', '控制风险'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-audit-internal-control',
          title: '内部控制与审计风险',
          summary: '审计风险 = 重大错报风险 × 检查风险，内部控制影响风险评估结果。',
          detail:
            '重大错报风险独立于审计存在，包括固有风险和控制风险。\n检查风险取决于审计程序设计的合理性与执行的有效性，与被审计单位无关。\n审计风险模型：审计风险 = 重大错报风险 × 检查风险。\n了解内部控制可识别控制风险，但小型企业的内部控制通常只能依赖实质性程序。',
          keywords: ['审计风险模型', '检查风险', '控制风险', '固有风险'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'cpa-audit-evidence-procedures',
          title: '审计证据与审计程序',
          summary: '证据可靠性取决于来源与性质，程序类型决定能取到什么样的证据。',
          detail:
            '审计证据的可靠性：外部来源比内部来源可靠，直接获取比间接获取或推论得到更可靠，控制有效时更可靠。\n审计程序包括检查、观察、函证、重新计算、重新执行、分析程序和询问。\n所需证据数量受审计风险与证据可靠性共同影响，可靠性越高所需数量越少。',
          keywords: ['可靠性', '充分性', '分析程序', '重新执行'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-audit-report-opinion',
          title: '审计报告意见类型',
          summary: '按错报的重大性与广泛性分为无保留、保留、否定、无法表示意见。',
          detail:
            '无保留意见：财务报表在所有重大方面公允反映。\n保留意见：错报重大但不具广泛性，或无法获取充分适当审计证据但可能产生的影响不具广泛性。\n否定意见：错报单独或汇总起来对财务报表影响重大且具有广泛性。\n无法表示意见：无法获取充分适当审计证据，且可能产生的影响重大且具有广泛性。',
          keywords: ['无保留意见', '保留意见', '否定意见', '无法表示意见'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-audit-confirm-inventory',
          title: '函证与监盘',
          summary: '函证获取第三方证据，监盘获取存货存在性与完整性的证据。',
          detail:
            '函证是注册会计师直接从第三方获取答复以获取审计证据的程序，主要针对应收账款和银行存款。\n函证方式包括肯定式（积极式）与否定式（消极式），消极式对回函的要求明显更低。\n监盘包括现场观察存货状况、检查存货并执行抽盘程序，以验证盘点记录的完整性和准确性。',
          keywords: ['肯定式函证', '否定式函证', '监盘', '抽盘'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-audit-fraud',
          title: '舞弊风险与审计责任',
          summary: '舞弊三角为动机、机会、态度，凌驾于控制之上属于特别风险。',
          detail:
            '舞弊风险取决于动机、机会和态度三要素，三者同时存在才会产生重大错报风险。\n管理层凌驾于控制之上的舞弊是特别风险，注册会计师应评价针对该项特别风险的审计程序。\n注册会计师有责任对管理层和治理层违反法律法规的行为向审计委员会或监管机构报告。',
          keywords: ['舞弊三角', '凌驾', '特别风险', '报告责任'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
    {
      id: 'cpa-fin',
      title: '财务成本管理',
      goal: '能用货币时间价值、资本成本和杠杆工具，算出可落地的财务决策结论。',
      points: [
        {
          id: 'cpa-fin-time-value',
          title: '货币时间价值',
          summary: '资金具有时间价值，用复利与年金公式算终值和现值。',
          detail:
            '单利终值 = 本金×(1+i×n)，复利终值 = 本金×(1+i)^n。\n普通年金现值系数 =(1-(1+i)^-n)/i，i 为折现率，n 为期数。\n永续年金没有终值只有现值，其现值 = 年金 ÷ 折现率。',
          keywords: ['复利', '普通年金', '永续年金', '折现率'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cpa-fin-capital-cost',
          title: '资本成本与资本结构',
          summary: 'WACC = Σ(各类资本比重 × 各类资本成本)，是投资决策的折现率。',
          detail:
            '税后债务资本成本 = 税前成本×(1-所得税税率)，权益资本成本用 CAPM 模型估计。\n加权平均资本成本 WACC = Σ 各类资本比重 × 各类资本成本。\n在企业价值最大化目标下，WACC 最低的资本结构即为最优资本结构。',
          keywords: ['WACC', 'CAPM', '税后债务成本', '最优资本结构'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-fin-valuation',
          title: '企业价值评估',
          summary: 'DCF 折现未来现金流，相对估值用可比公司倍数定价。',
          detail:
            '现金流量折现法：企业价值 = Σ 自由现金流量现值 + 后续期价值现值。\n相对估值法常用市盈率 P/E、市净率 P/B、市销率 P/S 和 EV/EBITDA。\n折现率要与现金流口径匹配，股权自由现金流对应股权资本成本，实体自由现金流对应 WACC。',
          keywords: ['DCF', 'P/E', 'EV/EBITDA', '后续期价值'],
          difficulty: 3,
          minutes: 45,
        },
        {
          id: 'cpa-fin-working-capital',
          title: '营运资本管理与现金预算',
          summary: '现金转换周期 = 存货周转天数 + 应收账款周转天数 − 应付账款周转天数。',
          detail:
            '营运资本 = 流动资产 − 流动负债；现金转换周期衡量从付款到收款占用资金的时间长短。\n缩短现金转换周期可释放资金占用，常用手段是缩短信用期、加快存货周转、延长应付账款期限。\n现金预算按可动用现金、现金流入、现金流出和期末现金余额四部分编制。',
          keywords: ['营运资本', '现金转换周期', '周转天数', '现金预算'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-fin-dividend-split',
          title: '股利政策与股票分割',
          summary: '股利无关论认为政策不影响价值，剩余收益理论主张投资优先。',
          detail:
            '股利无关论认为完全市场下股利政策不影响公司价值；剩余收益理论主张留存收益优先投资于净现值为正的项目。\n常见股利政策有固定股利政策、固定股利支付率政策、剩余股利政策和股利固定增长政策。\n股票分割只改变股数与每股金额，不改变股东权益总额。',
          keywords: ['股利无关论', '剩余收益', '固定股利支付率', '股票分割'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-fin-leverage',
          title: '财务杠杆与经营杠杆',
          summary: 'DOL 衡量经营杠杆，DFL 衡量财务杠杆，总杠杆 = DOL × DFL。',
          detail:
            '经营杠杆系数 DOL = 息税前利润变动率 ÷ 销量变动率。\n财务杠杆系数 DFL = 息税前利润变动率 ÷ 每股收益变动率。\n总杠杆系数 DTL = DOL × DFL，表示销量每变动 1% 每股收益变动的百分比。',
          keywords: ['DOL', 'DFL', 'DTL', '每股收益'],
          difficulty: 2,
          minutes: 30,
        },
      ],
    },
    {
      id: 'cpa-law',
      title: '经济法',
      goal: '能判断法律行为效力、物权变动与合同责任，并说清公司、证券与破产规则。',
      points: [
        {
          id: 'cpa-law-act-agency',
          title: '法律行为与代理',
          summary: '有效法律行为看行为能力、真实意思与不违法；代理后果归被代理人。',
          detail:
            '有效要件：行为人具有相应的民事行为能力、意思表示真实、不违反法律行政法规的强制性规定且不违背公序良俗。\n代理分为委托代理和法定代理，代理人以被代理人名义实施法律行为，后果归属于被代理人。\n表见代理虽属无权代理，但善意相对人有理由相信行为人有代理权时，代理行为有效。',
          keywords: ['有效要件', '表见代理', '委托代理', '公序良俗'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-law-property',
          title: '物权法基本原理',
          summary: '物权变动原则上以交付或登记为生效要件，具有优先与追索效力。',
          detail:
            '物权具有排他性、优先权和追索性三大特征，物权变动分为设立、变更、转让和消灭。\n不动产以登记为生效要件，动产以交付为生效要件，法律另有规定的除外。\n不动产登记具有公示公信力，但原则上只发生对抗第三人的效力，不发生物权本身变动的效力。',
          keywords: ['物权特征', '不动产登记', '动产交付', '公示公信力'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-law-contract',
          title: '合同法律',
          summary: '经要约与承诺订立，效力分有效、无效、可撤销与效力待定。',
          detail:
            '合同订立经要约与承诺两个阶段，承诺生效时合同成立。\n合同生效要求当事人具有相应民事行为能力、意思表示真实、不违反强制性规定且不违背公序良俗。\n违约责任形式包括继续履行、采取补救措施、赔偿损失、支付违约金和定金罚则。',
          keywords: ['要约', '承诺', '效力待定', '违约金'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-law-partnership',
          title: '合伙企业法',
          summary: '普通合伙人承担无限连带责任，有限合伙人以出资额为限担责。',
          detail:
            '普通合伙人对合伙企业债务承担无限连带责任，有限合伙企业中的有限合伙人以其认缴出资额为限承担责任。\n合伙人执行合伙事务的权利与义务在合伙人之间具有相互制约性。\n合伙人向合伙人以外的人转让出资的应通知其他合伙人，其他合伙人在同等条件下享有优先受让权。',
          keywords: ['普通合伙人', '有限合伙人', '相互制约', '份额转让'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-law-company',
          title: '公司法与股东权利',
          summary: '股东享有资产收益、参与重大决策、选择管理者等法定权利。',
          detail:
            '股东权利包括查阅复制公司章程和股东名册、查阅会计凭证、提出质询建议、出席股东会并表决、按实缴出资比例分红。\n有限责任公司股东向股东以外的人转让股权应书面通知其他股东，其他股东在同等条件下有优先购买权。\n股东滥用股东权利给公司造成损失的，应当承担赔偿责任。',
          keywords: ['知情权', '表决权', '优先购买权', '利润分配'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-law-securities',
          title: '证券法',
          summary: '证券发行实行注册制，核心义务是信息披露，内幕交易被严格禁止。',
          detail:
            '证券发行实行注册制，发行人应依法披露招股说明书并保证信息真实、准确、完整。\n内幕交易指证券交易内幕信息的知情人或非法获取者，利用该信息买卖证券的行为。\n短线交易指持股 5% 以上股东、董事监事高管在六个月内买卖本公司证券，收益可能归公司所有。',
          keywords: ['注册制', '内幕交易', '短线交易', '信息披露'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'cpa-law-bankruptcy-payment',
          title: '破产法与支付结算票据',
          summary: '破产清算、重整、和解三条路径；票据靠背书转让权利、形式要式齐备。',
          detail:
            '破产清算、和解与重整是破产程序的三种方式，重整适用于具有重整价值的企业。\n票据行为包括出票、背书、承兑、保证和付款，票据权利通过背书转让，背书人对票据债务承担连带责任。\n票据为要式票据，未记载的事项依票据法规定补充，不得任意记载。',
          keywords: ['破产重整', '和解', '背书', '要式票据'],
          difficulty: 3,
          minutes: 35,
        },
      ],
    },
    {
      id: 'cpa-tax',
      title: '税法',
      goal: '能算准增值税、企业所得税与个人所得税，并说清各税种的优惠适用。',
      points: [
        {
          id: 'cpa-tax-vat',
          title: '增值税',
          summary: '一般纳税人适用 13%、9%、6% 三档税率，进项税额按项目判断能否抵扣。',
          detail:
            '一般纳税人销售货物适用 13% 税率，销售交通运输、邮政、基础电信、建筑与不动产租赁等适用 9%，服务与无形资产一般适用 6%。\n用于简易计税、免税项目、集体福利和个人消费以及非正常损失的进项税额不得抵扣。\n小规模纳税人按 3% 征收率计算应纳税额。',
          keywords: ['13%', '9%', '6%', '进项抵扣'],
          difficulty: 2,
          minutes: 40,
        },
        {
          id: 'cpa-tax-consumption',
          title: '消费税',
          summary: '在生产、委托加工、进口环节单一环节征收，分从价、从量与复合计税。',
          detail:
            '消费税在生产、委托加工和进口环节征收，境内销售连续生产应税消费品的单位为纳税义务人。\n计税方法有从价定率（如卷烟）、从量定额（如啤酒）和从价从量复合计税（如复合计税的卷烟、白酒）。\n委托加工物资用于连续生产应税消费品的，受托方代收代缴消费税。',
          keywords: ['单一环节', '从价定率', '从量定额', '复合计税'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-tax-cit',
          title: '企业所得税',
          summary: '法定税率 25%，符合条件的高新技术企业等可适用优惠税率。',
          detail:
            '法定税率 25%；国家需要重点扶持的高新技术企业减按 15% 税率，符合条件的小型微利企业实际税负约 5%。\n应纳税所得额 = 收入总额 − 不征税收入 − 免税收入 − 各项扣除 − 允许弥补的以前年度亏损。\n企业实际发生的与取得收入有关的、合理的支出准予扣除。',
          keywords: ['25%', '15%', '应纳税所得额', '税前扣除'],
          difficulty: 2,
          minutes: 40,
        },
        {
          id: 'cpa-tax-iit',
          title: '个人所得税',
          summary: '综合所得按 3%~45% 七级超额累进税率计税，其余所得另有税率。',
          detail:
            '居民个人的工资薪金、劳务报酬、稿酬和特许权使用费合并为综合所得，按纳税年度合并计算个人所得税。\n综合所得适用 3%~45% 七级超额累进税率，经营所得适用 5%~35% 五级超额累进税率。\n利息股息红利、财产租赁、财产转让、偶然所得适用 20% 的比例税率。',
          keywords: ['综合所得', '七级超额累进', '经营所得', '比例税率'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-tax-land-value',
          title: '土地增值税',
          summary: '按增值额占扣除项目的比率适用 30%~60% 四级超率累进税率。',
          detail:
            '土地增值税实行 30%、40%、50%、60% 四级超率累进税率。\n增值额 = 转让房地产收入 − 扣除项目金额，扣除项目含土地价款、开发成本、开发费用和税金。\n增值率超 50% 未超 100% 的部分适用 40%，超 100% 的部分适用 50%，其余适用 30%。',
          keywords: ['四级超率累进', '增值额', '扣除项目', '加计扣除'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'cpa-tax-other-admin',
          title: '其他税种与税收征收管理',
          summary: '附加税以实际缴纳的增值税、消费税为计税依据，各税种各有纳税人规则。',
          detail:
            '城市维护建设税以实际缴纳的增值税、消费税为计税依据，税率 7%、5%、1%，分别适用于市区、县城、建制镇和其他地区。\n房产税从价计征，个人所有非营业用的房产免征。\n印花税实行正列举税目与比例税率。',
          keywords: ['城建税', '房产税', '印花税', '正列举'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cpa-tax-preference',
          title: '税收优惠',
          summary: '优惠形式包括减税免税、起征点、扣除加计扣除等，起征点是普惠形式。',
          detail:
            '税收优惠的主要形式有减税免税、起征点、扣除加计扣除等，其中起征点是普遍适用的优惠形式。\n企业从事国家鼓励扶持的产业或项目所取得的所得，可以减征或免征企业所得税。\n研发费用按一定比例加计扣除、小型微利企业优惠等属于普惠性优惠。',
          keywords: ['起征点', '加计扣除', '减税免税', '普惠性优惠'],
          difficulty: 1,
          minutes: 20,
        },
      ],
    },
    {
      id: 'cpa-strategy',
      title: '公司战略与风险管理',
      goal: '能用战略分析框架定位问题，用风险工具选择应对并落到绩效指标上。',
      points: [
        {
          id: 'cpa-strategy-analysis',
          title: '战略分析：PEST、五力与竞争战略',
          summary: '宏观看 PEST、行业看五力、企业选成本领先、差异化或集中化。',
          detail:
            'PEST 分析用于识别政治、经济、社会与技术等宏观环境因素对企业的影响。\n五力模型包括供应商议价能力、购买者议价能力、替代品威胁、潜在进入者威胁和行业间竞争。\n波特基本竞争战略有成本领先、差异化和集中化，企业不应同时追求成本领先与差异化。',
          keywords: ['PEST', '五力模型', '成本领先', '差异化'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-strategy-choice',
          title: '战略选择与业务组合',
          summary: '用吸引力与实力两维度把业务分成明星、金牛、问题、瘦狗四类。',
          detail:
            '业务组合分析以市场吸引力（增长率、利润率）和业务实力（相对市场份额）两个维度划分四类业务：明星、金牛、问题、瘦狗。\n明星业务应加大投入，金牛业务用于产生现金，问题业务选择性投入，瘦狗业务通常考虑剥离。\n基本战略选择还包括一体化、多样化和紧缩战略。',
          keywords: ['业务组合', '明星业务', '金牛业务', '紧缩战略'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-strategy-risk-control',
          title: '风险管理与内部控制',
          summary: '风险管理五步走，内部控制五要素是落地抓手。',
          detail:
            '风险管理流程为收集信息、进行风险评估、制定风险策略、实施风险应对和风险监控。\n风险应对策略包括风险规避、风险承担、风险转移、风险转换、风险对冲和风险补偿。\n内部控制五要素为内部环境、风险评估、控制活动、信息与沟通、内部监督。',
          keywords: ['风险管理流程', '风险策略', '内部控制五要素', '风险对冲'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cpa-strategy-risk-technique',
          title: '风险评估技术与方法',
          summary: '定性与定量并用，VaR、期望值、标准差是主要计量指标。',
          detail:
            '风险评估方法包括头脑风暴、德尔菲法、失效模式影响和危害度分析 FMEA、流程图与马奇模型。\n风险的定量计量指标包括风险价值 VaR、期望值、标准差与波动率、风险敞口。\nVaR 表示给定置信水平和持有期内可能损失的最大金额，不包含极端尾部损失。',
          keywords: ['VaR', '期望值', 'FMEA', '德尔菲法'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'cpa-strategy-change',
          title: '变革管理',
          summary: '先定变革动因与类型，再管沟通、培训与阻力化解。',
          detail:
            '变革类型包括渐进式与突变式、局部与全局、正式与非正式。\n变革实施应识别变革动因与关键角色，做好沟通与培训，化解来自既得利益者的阻力。\n关键在于变革时机、范围与实施方式的选择，以及对组织文化和人员影响的评估。',
          keywords: ['变革动因', '突变式', '阻力管理', '变革实施'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cpa-strategy-performance',
          title: '战略绩效管理',
          summary: '平衡计分卡从财务、客户、内部流程、学习成长四维度评价绩效。',
          detail:
            '平衡计分卡四个维度：财务维度、客户维度、内部流程维度、学习与成长维度。\n关键绩效指标法通过设定可量化的关键指标衡量绩效，标杆管理法通过与最佳实践对标持续改进。\n战略地图用因果关系把战略目标与四个维度连接起来。',
          keywords: ['平衡计分卡', 'KPI', '标杆管理', '战略地图'],
          difficulty: 2,
          minutes: 30,
        },
      ],
    },
  ],

  path: [
    {
      id: 'cpa-p1',
      title: '第 1 阶段 · 基础夯实',
      durationWeeks: 1,
      focus: ['六科考纲与题型摸底', '会计与审计准则主线', '税法税率与经济法框架'],
      chapterIds: ['cpa-acc', 'cpa-audit', 'cpa-fin', 'cpa-law', 'cpa-tax', 'cpa-strategy'],
      milestone: '能说清六科各考什么、题型怎么分布，并背下各科最核心的 10 条结论。',
      tasks: [
        '通读六科教材目录与考纲，整理一页"六科题型与分值分布"对照表',
        '精读会计与审计两章主干知识点，画出确认计量与风险评估两条流程图',
        '背诵税法各税种税率表与经济法常见法条数字，建立首轮记忆卡',
      ],
    },
    {
      id: 'cpa-p2',
      title: '第 2 阶段 · 单科突破',
      durationWeeks: 1,
      focus: ['按科目轮转突破主干', '财管与税法的计算题型', '经济法与战略的记忆块'],
      chapterIds: ['cpa-acc', 'cpa-audit', 'cpa-fin', 'cpa-law', 'cpa-tax', 'cpa-strategy'],
      milestone: '能独立完成任一单科的主观题框架，公式与税率用时不查资料。',
      tasks: [
        '按科目逐个通关六章知识点，每章完成 5 道专项题并标注错因',
        '集中训练财管计算题型：时间价值、WACC、现金流转换周期、杠杆系数',
        '整理税法各税种的计算公式卡，重点突破增值税进项抵扣与企业所得税',
      ],
    },
    {
      id: 'cpa-p3',
      title: '第 3 阶段 · 冲刺串联',
      durationWeeks: 1,
      focus: ['重点法条与判断标准', '跨章节关联', '错题与高频考点回炉'],
      chapterIds: ['cpa-acc', 'cpa-audit', 'cpa-fin', 'cpa-law', 'cpa-tax', 'cpa-strategy'],
      milestone: '能判断"属于/不属于""应当/不应当"的边界题，并在跨章组合题中选出正确路径。',
      tasks: [
        '背诵审计意见类型判断标准与舞弊三要素，用真题改编题逐条验证',
        '串联会计与税法：收入确认与增值税纳税义务发生时间、资产计税基础与递延所得税',
        '串联经济法与战略：公司治理、证券法律责任与风险管理的对应关系',
      ],
    },
    {
      id: 'cpa-p4',
      title: '第 4 阶段 · 机考模考',
      durationWeeks: 1,
      focus: ['全真机考节奏', '错题清零', '考前状态与答题顺序'],
      chapterIds: ['cpa-acc', 'cpa-audit', 'cpa-fin', 'cpa-law', 'cpa-tax', 'cpa-strategy'],
      milestone: '在机考环境下完成六科整卷模考，学会取舍，把会做的题全部拿下。',
      tasks: [
        '完成会计与审计两科整卷机考模拟，逐题复盘失分点',
        '完成税法、财管、经济法、战略四科整卷模考，统计各科分数波动',
        '重做全部错题并背熟易混法条，清空最后一批知识盲区',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '基础夯实：六科考纲与核心准则过一遍',
      days: [
        [
          {
            title: '会计 · 收入确认五步法与金融工具分类',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '会计 · 金融工具三分类速记卡片',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '审计 · 审计目标、重要性与审计风险模型',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '审计 · 风险评估程序与证据可靠性排序',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '税法 · 增值税税率与进项抵扣清单',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '税法 · 消费税计税方法三分类',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '财管 · 货币时间价值与年金公式',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '财管 · WACC 计算与资本结构',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '经济法 · 法律行为有效要件与代理',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '经济法 · 物权变动与登记效力',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '战略 · PEST 与波特五力模型',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '战略 · 业务组合矩阵与基本战略',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '周测：会计 + 审计各 10 题并订正',
            subjectId: 'cpa',
            minutes: 45,
            kind: 'exam',
          },
          {
            title: '错题本建立与本周知识卡片归档',
            subjectId: 'cpa',
            minutes: 25,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '单科突破：六科主干知识点全通一轮',
      days: [
        [
          {
            title: '会计 · 存货、固定资产与长期股权投资',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 45,
            kind: 'read',
          },
          {
            title: '会计 · 合并报表范围的判断',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '审计 · 内部控制与审计程序类型',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '审计 · 函证、监盘与舞弊三要素',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '税法 · 企业所得税应纳税所得额计算',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 40,
            kind: 'read',
          },
          {
            title: '税法 · 个人所得税综合所得与税率表',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '财管 · 企业价值评估 DCF 与相对估值',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 45,
            kind: 'read',
          },
          {
            title: '财管 · 营运资本与现金预算编制',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '经济法 · 合同订立、效力与违约责任',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '经济法 · 合伙企业责任划分与份额转让',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '战略 · 风险管理流程与内部控制五要素',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '战略 · 风险计量指标与变革管理',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '周测：六科各 6 题共 36 题',
            subjectId: 'cpa',
            minutes: 50,
            kind: 'exam',
          },
          {
            title: '本周错题重做与公式复默',
            subjectId: 'cpa',
            minutes: 30,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '冲刺串联：重点法条、计算题型与跨章关联',
      days: [
        [
          {
            title: '会计 · 职工薪酬与或有事项判断标准',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '会计 · 所得税与递延所得税计算',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '会计 · 资产负债表日后事项分类',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '审计 · 四种审计意见类型的判断标准',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '审计 · 函证方式选择与监盘抽盘',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '审计 · 舞弊特别风险与报告责任',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '税法 · 土地增值税四级超率累进计算',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '税法 · 城建税、房产税与印花税',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '税法 · 税收优惠形式与适用范围',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '财管 · 股利政策四种类型辨析',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '财管 · DOL、DFL 与总杠杆计算',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '财管 · 财管计算专项 10 题',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '经济法 · 公司法与股东权利清单',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 35,
            kind: 'read',
          },
          {
            title: '经济法 · 证券法注册制与内幕交易',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '经济法 · 破产程序与票据行为',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '战略 · 变革管理与阻力化解',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '战略 · 平衡计分卡与 KPI',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '战略 · 跨章关联复盘',
            subjectId: 'cpa',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '错题本全量重做',
            subjectId: 'cpa',
            minutes: 50,
            kind: 'review',
          },
          {
            title: '会计与税法、审计与财管的跨章关联梳理',
            subjectId: 'cpa',
            minutes: 40,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '机考模考：全真模拟与查漏补缺',
      days: [
        [
          {
            title: '会计整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 60,
            kind: 'exam',
          },
          {
            title: '会计卷逐题复盘',
            subjectId: 'cpa',
            chapterId: 'cpa-acc',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '审计整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 60,
            kind: 'exam',
          },
          {
            title: '审计卷逐题复盘与意见类型复默',
            subjectId: 'cpa',
            chapterId: 'cpa-audit',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '税法整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 50,
            kind: 'exam',
          },
          {
            title: '税法卷复盘与税率表默写',
            subjectId: 'cpa',
            chapterId: 'cpa-tax',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '财管整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-fin',
            minutes: 50,
            kind: 'exam',
          },
          {
            title: '战略整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-strategy',
            minutes: 40,
            kind: 'exam',
          },
        ],
        [
          {
            title: '经济法整卷机考模拟',
            subjectId: 'cpa',
            chapterId: 'cpa-law',
            minutes: 40,
            kind: 'exam',
          },
          {
            title: '六科混合随机抽测',
            subjectId: 'cpa',
            minutes: 40,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '错题二刷与数字类计算专项',
            subjectId: 'cpa',
            minutes: 50,
            kind: 'quiz',
          },
          {
            title: '易混法条与结论对比表过一遍',
            subjectId: 'cpa',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '考前全真模拟：六科随机 30 题',
            subjectId: 'cpa',
            minutes: 60,
            kind: 'exam',
          },
          {
            title: '考前清单核对：证件、准考证、机考演练',
            subjectId: 'cpa',
            minutes: 30,
            kind: 'review',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'cpa-q1',
      type: 'single',
      question:
        '按照收入准则的五步法模型，企业确定交易价格之后，下一步应当是：',
      options: [
        '识别合同中的单项履约义务',
        '将交易价格分摊至各单项履约义务',
        '在履行履约义务时确认收入',
        '判断合同是否成立并具有商业实质',
      ],
      answer: 'B',
      analysis:
        '五步法的顺序是：识别与客户订立的合同→识别合同中的单项履约义务→确定交易价格→将交易价格分摊至各单项履约义务→履行每一单项履约义务时确认收入。确定交易价格后的下一步是分摊。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q2',
      type: 'multi',
      question: '根据企业会计准则，金融资产按业务模式和合同现金流量特征分类时，可以划分为的类别有：',
      options: [
        '以摊余成本计量的金融资产',
        '以公允价值计量且其变动计入其他综合收益的金融资产',
        '以公允价值计量且其变动计入当期损益的金融资产',
        '以实际利率法计量的金融资产',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '新金融工具准则下金融资产分为三类：以摊余成本计量、以公允价值计量且其变动计入其他综合收益、以公允价值计量且其变动计入当期损益。分类依据是业务模式与合同现金流量特征，"实际利率法"只是摊余成本类别的后续计量方法，不是独立的类别。',
      difficulty: 3,
      source: '2022 年真题改编',
    },
    {
      id: 'cpa-q3',
      type: 'single',
      question:
        '甲公司期末存货账面成本为 500 万元，可变现净值为 440 万元，本期尚未计提存货跌价准备。甲公司应当：',
      options: [
        '按 500 万元列报并计提 60 万元存货跌价准备',
        '按 440 万元列报且不计提跌价准备',
        '按 500 万元列报且不计提跌价准备',
        '按 460 万元列报并计提 40 万元跌价准备',
      ],
      answer: 'A',
      analysis:
        '资产负债表日存货按成本与可变现净值孰低计量。该存货成本 500 万元高于可变现净值 440 万元，应计提存货跌价准备 60 万元，存货按 440 万元列报，差额计入资产减值损失。以前期间计提的跌价准备在价值恢复的范围内可以转回。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q4',
      type: 'single',
      question:
        'A 公司持有 B 公司 40% 的股权并能够对 B 公司施加重大影响，B 公司当年实现净利润 200 万元（不考虑其他因素）。A 公司应采用的核算方法及确认的投资收益为：',
      options: [
        '成本法，确认投资收益 0',
        '权益法，确认投资收益 80 万元',
        '权益法，确认投资收益 40 万元',
        '公允价值计量，确认投资收益 80 万元',
      ],
      answer: 'B',
      analysis:
        '持股 20%~50% 且能施加重大影响时，对被投资单位采用权益法核算长期股权投资。确认的投资收益 = 200 × 40% = 80 万元（不考虑内部交易未实现损益与公允价值调整等因素）。',
      difficulty: 2,
      source: '2021 年真题改编',
    },
    {
      id: 'cpa-q5',
      type: 'single',
      question:
        '注册会计师审计某上市公司财务报表，发现公司存在重大错报，该错报对财务报表的影响重大且具有广泛性，且管理层拒绝调整。注册会计师应当出具：',
      options: [
        '保留意见的审计报告',
        '否定意见的审计报告',
        '无法表示意见的审计报告',
        '带强调事项段的无保留意见审计报告',
      ],
      answer: 'B',
      analysis:
        '错报单独或汇总起来对财务报表影响重大且具有广泛性时，应出具否定意见的审计报告。保留意见适用于错报重大但不具广泛性的情形。强调事项段不影响审计意见类型，该情形仍属无保留意见。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q6',
      type: 'judge',
      question: '检查风险是指财务报表中存在重大错报，而注册会计师未能发现这种错报的风险。',
      answer: 'false',
      analysis:
        '错误。检查风险是指某项错报单独或连同其他错报可能未能被注册会计师发现的风险，与被审计单位无关。"财务报表存在重大错报而未被发现"是审计风险，审计风险 = 重大错报风险 × 检查风险。',
      difficulty: 2,
      source: '审计基础概念',
    },
    {
      id: 'cpa-q7',
      type: 'multi',
      question: '关于函证与监盘，下列说法正确的有：',
      options: [
        '函证可以采用肯定式和否定式两种方式',
        '否定式函证对被询证者回函的要求明显低于肯定式函证',
        '监盘是获取存货存在性和完整性证据的关键审计程序',
        '注册会计师可以完全依赖被审计单位自行盘点结果而不实施抽盘',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '函证方式包括肯定式（积极式）与否定式（消极式），消极式仅在被询证者存在异议时才要求回复。监盘时注册会计师应当检查存货并实施抽盘程序，验证盘点记录的完整性与准确性，不能完全依赖被审计单位自行盘点结果。',
      difficulty: 2,
      source: '2022 年真题改编',
    },
    {
      id: 'cpa-q8',
      type: 'judge',
      question: '注册会计师有责任对管理层和治理层违反法律法规的行为向审计委员会或监管机构报告。',
      answer: 'true',
      analysis:
        '正确。注册会计师在审计过程中识别出管理层和治理层违反法律法规的行为，应当按照职业道德守则的要求向审计委员会或监管机构报告，这是注册会计师不可豁免的责任。',
      difficulty: 2,
      source: '2020 年真题改编',
    },
    {
      id: 'cpa-q9',
      type: 'single',
      question:
        '某公司目标资本结构为债务 40%、权益 60%，债务资本成本为 6%（税前），所得税税率为 25%，权益资本成本为 12%。该公司的加权平均资本成本为：',
      options: ['9.6%', '9.0%', '10.2%', '8.4%'],
      answer: 'B',
      analysis:
        '税后债务资本成本 = 6% × (1 − 25%) = 4.5%。加权平均资本成本 WACC = 40% × 4.5% + 60% × 12% = 1.8% + 7.2% = 9.0%。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q10',
      type: 'single',
      question:
        '已知某企业的经营杠杆系数为 2，财务杠杆系数为 1.5，在其他条件不变的情况下，销量变动 10% 将引起每股收益变动：',
      options: ['10%', '20%', '30%', '15%'],
      answer: 'C',
      analysis:
        '总杠杆系数 DTL = DOL × DFL = 2 × 1.5 = 3，表示销量每变动 1% 每股收益变动 3%。销量变动 10% 时，每股收益变动 10% × 3 = 30%。',
      difficulty: 2,
      source: '财务成本管理计算题',
    },
    {
      id: 'cpa-q11',
      type: 'single',
      question:
        '某企业存货周转天数 60 天，应收账款周转天数 45 天，应付账款周转天数 30 天，其现金转换周期为：',
      options: ['45 天', '60 天', '75 天', '105 天'],
      answer: 'C',
      analysis:
        '现金转换周期 = 存货周转天数 + 应收账款周转天数 − 应付账款周转天数 = 60 + 45 − 30 = 75 天。缩短现金转换周期可释放营运资金占用。',
      difficulty: 2,
      source: '2022 年真题改编',
    },
    {
      id: 'cpa-q12',
      type: 'single',
      question: '甲公司实施 1 分割为 2 的股票分割后，下列各项中不受影响的是：',
      options: ['股东权益总额', '每股收益', '每股面值', '股票市价'],
      answer: 'A',
      analysis:
        '股票分割只改变股份数量和每股金额，不改变股东权益总额。1 分割为 2 后股数翻倍、每股面值和每股盈余相应减半，理论股价同比例下降，但股东持股比例与权益总额不变。',
      difficulty: 2,
      source: '财务成本管理概念辨析',
    },
    {
      id: 'cpa-q13',
      type: 'multi',
      question: '根据《公司法》，下列属于股东权利的有：',
      options: [
        '查阅、复制公司章程和股东名册',
        '查阅、复制公司会计凭证',
        '参与公司重大决策并在股东会上行使表决权',
        '直接决定公司的经营方针与日常经营管理',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '股东享有资产收益、参与重大决策和选择管理者等权利，包括查阅复制章程、股东名册、股东会决议和会计凭证，提出质询建议并按出资比例分红等。股东并不直接决定公司经营方针，股东会形成决议后由董事会执行。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q14',
      type: 'single',
      question: '在有限合伙企业中，有限合伙人不执行合伙事务的，其责任承担方式是：',
      options: [
        '与普通合伙人承担无限连带责任',
        '以认缴出资额为限承担责任',
        '以实缴出资额为限并承担无限连带责任',
        '不承担任何责任',
      ],
      answer: 'B',
      analysis:
        '有限合伙企业中的有限合伙人以其认缴出资额为限对合伙企业债务承担责任。有限合伙人执行合伙事务的，对执行合伙事务所产生的债务承担无限连带责任。',
      difficulty: 2,
      source: '2022 年真题改编',
    },
    {
      id: 'cpa-q15',
      type: 'judge',
      question: '动产物权的设立和转让，自交付时发生效力，但法律另有规定的除外。',
      answer: 'true',
      analysis:
        '正确。动产物权自交付时设立和转让，法律另有规定的除外。不动产以登记为生效要件；机动车、船舶、航空器等特殊动产以登记对抗善意第三人。',
      difficulty: 1,
      source: '经济法基础概念',
    },
    {
      id: 'cpa-q16',
      type: 'single',
      question: '下列各项中，一般纳税人适用 9% 增值税税率的是：',
      options: [
        '销售有形动产',
        '提供有形动产租赁服务',
        '销售不动产',
        '提供鉴证咨询服务',
      ],
      answer: 'C',
      analysis:
        '一般纳税人适用 13%、9%、6% 三档税率。销售有形动产与有形动产租赁服务适用 13%；销售不动产适用 9%；鉴证咨询服务属于现代服务，一般适用 6%。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q17',
      type: 'single',
      question: '下列所得中，减按 15% 的税率征收企业所得税的是：',
      options: [
        '居民企业来源于境外的所得',
        '非居民企业来源于中国境内的所得',
        '经认定属于国家需要重点扶持的高新技术企业取得的所得',
        '企业取得的国债利息收入',
      ],
      answer: 'C',
      analysis:
        '国家需要重点扶持的高新技术企业减按 15% 的税率征收企业所得税。居民企业适用 25% 法定税率，国债利息收入属于免税收入，非居民企业就其境内机构、场所相关所得一般适用 25% 税率。',
      difficulty: 2,
      source: '2022 年真题改编',
    },
    {
      id: 'cpa-q18',
      type: 'judge',
      question: '一般纳税人购进的旅客运输服务，其进项税额一律不得抵扣。',
      answer: 'false',
      analysis:
        '错误。取得增值税专用发票或注明旅客身份信息的航空运输电子客票、铁路车票等凭证的，可以计算抵扣进项税额。只有用于简易计税、免税项目、集体福利和个人消费以及非正常损失的进项税额才不得抵扣。',
      difficulty: 3,
      source: '2023 年真题改编',
    },
    {
      id: 'cpa-q19',
      type: 'multi',
      question: '根据波特五力模型，影响行业竞争强度与盈利水平的五种力量包括：',
      options: [
        '现有竞争者之间的竞争',
        '潜在进入者的威胁',
        '替代品的威胁',
        '供应商的议价能力',
      ],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        '波特五力模型包括：潜在进入者的威胁、现有竞争者之间的竞争、替代品的威胁、购买者的议价能力以及供应商的议价能力。购买者议价能力虽未列在选项中，但同属五力框架。',
      difficulty: 1,
      source: '公司战略基础概念',
    },
    {
      id: 'cpa-q20',
      type: 'single',
      question: '企业购买商业保险以应对汇率波动风险，这属于的风险应对策略是：',
      options: ['风险规避', '风险承担', '风险转移', '风险对冲'],
      answer: 'C',
      analysis:
        '购买保险将风险转由保险人承担，属于风险转移。风险对冲是建立相反头寸抵消风险，如远期结售汇、期货套期保值；风险规避是改变或放弃带来风险的方案；风险承担是不采取措施自行消化风险。',
      difficulty: 2,
      source: '2023 年真题改编',
    },
  ],
};
