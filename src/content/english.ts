import type { Subject } from './types';

/**
 * 英语 —— 语音语流 + 词汇体系 + 语法核心 + 学术阅读 + 写作翻译
 * 面向中文母语成人学习者：不做低龄语法教学，目标是读懂学术文本、
 * 写出通顺书面英语，并能应对雅思托福类考试的读写要求。
 */
export const english: Subject = {
  id: 'english',
  name: '英语',
  shortName: '英语',
  emoji: '🔤',
  category: 'general',
  color: '#0891B2',
  tagline: '从听准读顺，到读懂论文、写好文章',
  description:
    '把英语拆成五条能力线：语音语流决定你听得准读得顺，词汇体系与语法核心构成表达底座，学术阅读解决长难句与信息定位，写作翻译把想法变成通顺的英文。不背低龄语法表，而是训练成人真正需要的分析能力。',

  chapters: [
    {
      id: 'eng-phonetics',
      title: '语音与语流',
      goal: '掌握国际音标、重音节奏与连读弱读规则，听得准、读得顺、说得自然。',
      points: [
        {
          id: 'eng-ipa',
          title: '国际音标与发音规则',
          summary: '48 个国际音标中元音 20、辅音 28，清浊成对辅音是听辨关键。',
          detail:
            '48 个国际音标中元音 20、辅音 28，清浊成对辅音是听辨关键。\n词尾 -ed 依前音读 /t/、/d/ 或 /ɪd/；/θ/ /s/、/v/ /w/ 最易混。\n例：three /θriː/（三）与 thirty /ˈθɜːti/（三十）仅差一音。',
          keywords: ['国际音标', '清浊辅音', '-ed 读音', '最小音差'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'eng-stress',
          title: '重音与节奏',
          summary: '英语是重音等时语言，重读音节拉长，弱读音节快速带过。',
          detail:
            '名词与动词重音常互换：record 名词重音在前（ˈrecord），动词在后（reˈcord）。\n英语是重音等时语言，重读音节拉长、弱读音节快速带过，节奏是一串音步。\n朗读时用 / 标意群、. 标句末停顿，可显著提升可听性。',
          keywords: ['名词重音', '动词重音', '重音等时', '朗读标记'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-linking',
          title: '连读、弱读与失爆',
          summary: '真实语流里词与词黏在一起：连读、弱读、失爆是听力的骨架。',
          detail:
            '辅音加元音要连读：pick it up 读成 /ˌpɪ-kɪ-tʌp/（捡起来）。\n功能词常弱读：want to → /ˈwɒnə/，a lot of → /əˈlɒtəv/。\n爆破音连用会失爆，只做口型不释放，如 /p/ 后接 /k/。',
          keywords: ['连读', '弱读', '失爆', '功能词'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-intonation',
          title: '语调与意群',
          summary: '语调标示信息重点，意群决定换气与停顿的位置。',
          detail:
            '语调体现信息重点：陈述句降调表确定，疑问句升调表询问，列举时用降—升调。\n意群（sense group）是一口气说出的最小单位，换气与停顿都按意群走。\n例：unlike others 须重读，标出与别的方法的对比点。',
          keywords: ['语调轮廓', '意群', '降升调', '停顿换气'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-minimal-pair',
          title: '最小对立对与听辨训练',
          summary: '只差一个音位的词组，是训练耳朵最快的方式。',
          detail:
            '最小对立对只差一个音位，如 ship /ʃɪp/ 与 sheep /ʃiːp/。\n训练顺序是先听辨、再跟读录音、最后换成新词，比背规则有效得多。\n成人学习者的难点集中在 /θ/ /ð/、/r/ /l/、/v/ /w/ 三组。',
          keywords: ['最小对立对', '听辨训练', '跟读', '/θ/ 与 /r/'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-accent',
          title: '英音与美音的选择',
          summary: '两套音系差别集中在元音，按考试要求选一套标准即可。',
          detail:
            '英音 RP 与美音 GA 差别主要在元音：英音 /ɒ/ 对应美音 /ɑ/，如 hot 的读法不同。\n拼写相同发音不同也是考点：schedule 英 /ˈʃedjuːl/、美 /ˈskedʒʊl/。\n备考按考试指定口音选一套标准，混用会拖慢听力反应。',
          keywords: ['RP', 'General American', '元音对应', '备考口音'],
          difficulty: 1,
          minutes: 20,
        },
      ],
    },
    {
      id: 'eng-vocabulary',
      title: '词汇体系',
      goal: '用词根词缀、搭配语块和科学复习法，把学术词汇真正写出来。',
      points: [
        {
          id: 'eng-word-family',
          title: '词根词缀与词族',
          summary: '记住一个词根，就能带出一串高价值词。',
          detail:
            '词汇多由拉丁—希腊语素拼合：前缀 pre-/re- 表方向，后缀 -ment/-tion 表动作。\n常见词根：port（搬运，如 import）、spect（看，如 inspect）、dict（说）。\n按词族记忆，一个词根能带出 5 到 10 个高价值词。',
          keywords: ['词根', '前缀', '后缀', '词族'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-academic-vocab',
          title: '高频学术词汇',
          summary: '按功能成组记：陈述、描述、比较、因果各有一套词。',
          detail:
            '学术高频词按功能成组记：陈述用 argue、claim，描述趋势用 increase、decline。\n因果用 attribute to、contribute to；近义替换是评分重点，如 show 与 demonstrate。',
          keywords: ['学术动词', '功能分组', '近义替换', '词汇多样性'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-collocation',
          title: '搭配与语块',
          summary: '搭配是习惯性组合，整体记忆比逐词翻译可靠。',
          detail:
            '搭配是习惯组合，不能逐字推导：make a decision、conduct an experiment。\n语块优于孤立单词：in terms of、the extent to which 整体存取。\n判断搭配是否自然，查语料库或词典例句最快。',
          keywords: ['collocation', '语块 chunk', '动词加名词', '语料库'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-word-class',
          title: '词性变化与一词多义',
          summary: '同一形式跨词性多义是常态，先定词性再定义。',
          detail:
            '同一形式多词性多义是常态：issue 作名词指问题，作动词指发布。\n名词化靠后缀（-ment、-tion），动词化靠前缀（back-、de-）或短语（take into account）。\n阅读时先定词性，再看句法位置，最后才定义。',
          keywords: ['一词多义', '名词化', '动词化', '词性判断'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-memory',
          title: '记忆方法与复习曲线',
          summary: '按遗忘曲线间隔重复 + 语境锚定，比反复重读有效得多。',
          detail:
            '艾宾浩斯曲线显示新词 24 小时内遗忘约 70%，复习须按 1 天、2 天、4 天、7 天间隔重复。\n把词锚在语境中（例句、搭配、个人经历）比孤立背词留存率高。\n每组 10 到 15 词配一张卡片做主动回忆，胜过反复重读词表。',
          keywords: ['艾宾浩斯曲线', '间隔重复', '主动回忆', '语境锚定'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'eng-dictionary',
          title: '词典使用',
          summary: '会读词条结构，才算会用词典。',
          detail:
            '查词先看词条结构：音标、词性、释义、例句、搭配与固定短语。\n英汉词典查得快但无搭配，学习词典带例句与辨析，更适合自学。\n原则是查完回填进自己造的句子里，否则只是认识而非掌握。',
          keywords: ['词条结构', '学习词典', '双语词典', '例句回填'],
          difficulty: 1,
          minutes: 20,
        },
      ],
    },
    {
      id: 'eng-grammar',
      title: '语法核心',
      goal: '把时态、从句、非谓语等高影响语法点打通，能自己诊断并改错。',
      points: [
        {
          id: 'eng-tense-voice',
          title: '时态与语态',
          summary: '时态看时间轴与情境，语态转换要保留时态并换主语。',
          detail:
            '时态选择看时间轴与情境：客观规律用一般现在时，刚完成用现在完成时。\n语态转换要保留时态并换主语：They collected the data → The data were collected。\n学术写作偏爱被动以隐藏施动者、增加客观感，但不可滥用。',
          keywords: ['时态选择', '语态转换', '现在完成时', '客观语态'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-clause-system',
          title: '从句体系',
          summary: '名词性、定语、状语三类从句，由引导词与句法功能决定。',
          detail:
            '从句按功能分三类：名词性（主语、宾语、表语）、定语（who、which、that）、状语（时间、条件、让步、原因）。\n引导词一旦定下，从句在主句中充当的成分也随之确定。\n写长句时先搭主干再挂从句，是最稳的顺序。',
          keywords: ['名词性从句', '定语从句', '状语从句', '引导词'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'eng-nonfinite',
          title: '非谓语动词',
          summary: '一个句子只能有一个谓语，其余动词必须变成非谓语。',
          detail:
            '一个句子只能有一个谓语，其余动词必须变成非谓语：doing、to do、done。\n选择看逻辑：主动进行用 doing，被动完成用 done，目的用 to do。\n固定搭配整体记：look forward to doing、be used to doing。',
          keywords: ['doing', 'to do', 'done', '固定搭配'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-modal-subjunctive',
          title: '情态动词与虚拟语气',
          summary: '情态表推测强度，虚拟按与事实相反的时间线选形式。',
          detail:
            '情态动词表推测强度：must 几乎肯定，may/might 可能，cannot 几乎不可能。\n虚拟看与事实相反的时间线：与过去相反用 had done + would have done。\nIt is time that 后接过去式。',
          keywords: ['推测强度', '虚拟语气', 'would have done', 'It is time that'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'eng-inversion',
          title: '倒装与强调',
          summary: '否定词前置引起部分倒装，强调句去掉后句子仍完整。',
          detail:
            '否定词或 only + 状语置句首时主句部分倒装：Never have I seen such a case。\n强调句 It is ... that ... 去掉后仍完整；若缺成分，多为定语从句。\nIt was in 2020 that the trial began，强调时间状语。',
          keywords: ['部分倒装', '否定词前置', '强调句', '定语从句辨析'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'eng-comparison',
          title: '比较结构',
          summary: 'as ... as、平级与倍数是学术表达的高频结构。',
          detail:
            '平级比较用 as ... as，不等级用 not as/so ... as。\n倍数表达：twice as many as、three times as efficient as。\n注意中文“比……多两倍”应译为 three times as many as。',
          keywords: ['as ... as', '倍数表达', 'the more ... the more', '倍数误译'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-common-errors',
          title: '常见语法错误清单',
          summary: '冠词、双谓语、主谓一致是自改稿时最先查的三类。',
          detail:
            '高频错误：冠词漏用、双谓语（He is studied）、主谓不一致（The number of students are）。\n还有时态不一致与悬垂分词（Walking down the street, the tree fell）。\n自查：朗读若出现两处谓语，多半多用了非谓语或漏了连词。',
          keywords: ['冠词', '双谓语', '主谓一致', '悬垂分词'],
          difficulty: 2,
          minutes: 30,
        },
      ],
    },
    {
      id: 'eng-reading',
      title: '阅读与长难句',
      goal: '能拆长句、判逻辑、读懂论文，并在限定时间内定位答案。',
      points: [
        {
          id: 'eng-sentence-main',
          title: '句子主干与修饰成分',
          summary: '先剥修饰再读，长难句就回到主谓宾。',
          detail:
            '任何长难句都能还原为主语加谓语加宾语或表语，其余定语状语插入语先括起来。\n剥离修饰后剩下的主干，通常就是作者真正要说的观点。\n练法：每天精读 3 个长句只抄主干，一周后回看阅读明显变快。',
          keywords: ['句子主干', '修饰成分', '插入语', '长难句拆解'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-clause-breakdown',
          title: '定语从句与名词性从句拆解',
          summary: '看关系词或 that 在从句中充当什么成分。',
          detail:
            '定语从句看关系词充当什么：who 作主语、which 作主语或宾语、that 作宾语。\n名词性从句里的 that 不充当成分，只起连接作用。\n分词短语作状语最易误读：Reduced costs, the model performs better。',
          keywords: ['关系词功能', '同位语从句', '分词状语', '从句拆解'],
          difficulty: 3,
          minutes: 35,
        },
        {
          id: 'eng-paragraph-logic',
          title: '段落逻辑与主旨题',
          summary: '主旨是作者的整体立场，不是选项原词拼接。',
          detail:
            '段落主旨多落在首句或末句，中间句是支撑。\n主旨题要复述作者整体立场，不能拿选项原词拼接；细节题问的是具体数据或事实。\n信号词定位转折与结论：however 提示反驳，therefore 提示结果。',
          keywords: ['主旨题', '细节题', '段落中心句', '信号词'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-inference-attitude',
          title: '推断题与态度题',
          summary: '推断要有文本依据，态度强度要与原文匹配。',
          detail:
            '推断题必须先在文本中找到依据再推一步，不能凭常识；依据越少、跨度越大，越可能是干扰项。\n态度题看强度词：slightly、somewhat、largely、strongly 程度不同，选项强度要与原文匹配。\n还要区分作者观点与文中某人观点。',
          keywords: ['推断题', '态度题', '态度强度词', '干扰项'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'eng-paper-structure',
          title: '学术论文结构与摘要阅读',
          summary: '先读标题与摘要，再决定要不要读全文。',
          detail:
            '论文多用 IMRaD：引言、方法、结果、讨论；摘要则压缩为背景、目的、方法、结果、结论五要素。\n只看标题与摘要就能判断主题、方法与结论，是进入陌生领域最快的方式。\n建议顺序：标题、摘要、结论、引言、正文细节。',
          keywords: ['IMRaD', '摘要五要素', '论文结构', '阅读顺序'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-skimming-scanning',
          title: '略读与查读策略',
          summary: '带着任务读：略读抓全局，查读找答案。',
          detail:
            '略读用最短时间抓全局：看标题、小标题、每段首句与末段。\n查读带明确问题去找答案，只扫关键词所在行，不逐词读。\n两类任务都要求先立问题再动笔，否则容易读完却答非所问。',
          keywords: ['skimming', 'scanning', '关键词定位', '带着问题读'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'eng-writing',
      title: '写作与翻译',
      goal: '写出结构清晰、论证充分的学术段落，并完成中英双向转换。',
      points: [
        {
          id: 'eng-topic-sentence',
          title: '学术段落结构与主题句',
          summary: 'PEEL / CER 结构：观点先行，证据与解释跟上。',
          detail:
            '学术段落常用 PEEL 或 CER 结构：观点、证据、解释，或主张、证据、理由。\n主题句常在段首，段末也可（尤其结论段），其余句子都围绕它展开。\n自检：遮住主题句只看下文，若能复述该句则结构成立。',
          keywords: ['PEEL', 'CER', 'topic sentence', '段落自检'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-argument-example',
          title: '论证展开与例证',
          summary: '主张、理由、证据、限定，缺一环说服力就下降。',
          detail:
            '论证链为主张、理由、证据、限定条件，缺一环说服力就下降。\n例证要具体：一个带数字与来源的真实案例胜过三个泛泛的例子。\n写完检查每段是否同时有观点与支撑，只陈述不论证是雅思大作文扣分主因。',
          keywords: ['论证链', '例证具体化', '限定条件', '观点加支撑'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-cohesion',
          title: '连接词与衔接',
          summary: '先定逻辑关系再选词，段落内 1 到 2 个就够。',
          detail:
            '连接词按逻辑分类：并列（moreover）、因果（thus）、转折（however）、让步（although）、递进（indeed）。\n一段之内用 1 到 2 个即可，滥用反而暴露逻辑断裂。\n先在脑中建立逻辑关系再选词，不要按中文的“因此”“但是”逐字替换。',
          keywords: ['并列', '因果', '转折', '让步'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-writing-taboos',
          title: '学术写作禁忌与中式英语',
          summary: '逐字翻译与空泛套话，是最常见的两类扣分点。',
          detail:
            '常见中式英语：I very like it、According to my opinion、With the development of society。\n禁忌：逐字翻译、不当缩写（do not 可缩写，research 不可）、随意用第一人称。\n修改时回到语块与搭配整体替换整句，而不是逐词修补。',
          keywords: ['中式英语', '逐字翻译', '缩写规范', '套话'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-ielts-criteria',
          title: '雅思写作评分维度',
          summary: '四项等权重合成，先答对题再谈语言。',
          detail:
            '雅思写作四项：任务回应与连贯、词汇资源、语法范围与准确度，等权重合成。\nTask 1 约占三分之一权重，要求趋势概述与准确数据；Task 2 占三分之二，要回应题目并论证。\n先解决答对题，再谈语言；方向错了语言再好也上不了六分。',
          keywords: ['Task Response', 'Coherence', 'Lexical Resource', 'Grammar'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'eng-ielts-tasks',
          title: '雅思写作任务拆解',
          summary: '小作文看趋势概述，大作文看立场与论证，各有一套流程。',
          detail:
            '小作文四步：概述趋势与关键特征、分段描述、按时间或高低排序、核对数据。\n动态图用动词与比较（rose sharply、peaked at），静态图用比较级，流程图用被动现在时。\n大作文 Task 2 有同意、讨论、问题解决、利弊、两问五类，审题先圈任务动词与限定词。',
          keywords: ['Task 1 图表', '流程图', 'Task 2 题型', '审题'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'eng-translation',
          title: '中英互译策略',
          summary: '拆句重组、按目标语序重排，用回译检验忠实度。',
          detail:
            '英译中先拆长句再重组语序，把被动与名词化结构还原为动词短语，并显化逻辑连接词。\n中译英按英语语序重排，不逐字对译，注意主谓一致与时态呼应。\n检验标准是回译：把译文译回英文，意义一致即说明没有过度意译。',
          keywords: ['拆句重组', '语序转换', '逻辑显化', '回译检验'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
  ],

  path: [
    {
      id: 'eng-p1',
      title: '第 1 阶段 · 语音与语流打底',
      durationWeeks: 1,
      focus: ['国际音标与发音规则', '重音与节奏', '连读弱读失爆'],
      chapterIds: ['eng-phonetics'],
      milestone: '能按意群朗读一段英文，并听辨最小对立对，听力不再是"每个词都听不清"。',
      tasks: [
        '抄写 48 个国际音标表，标出自己读错的重音位置',
        '每天跟读 5 分钟，录音回听并标出连读与弱读处',
        '用最小对立对做 20 组听辨训练并记录易混音',
      ],
    },
    {
      id: 'eng-p2',
      title: '第 2 阶段 · 词汇体系构建',
      durationWeeks: 1,
      focus: ['词根词缀与词族', '高频学术词汇', '搭配与语块'],
      chapterIds: ['eng-vocabulary'],
      milestone: '能以词族为单位记住 200 个学术核心词，并写出符合习惯的搭配。',
      tasks: [
        '整理 port、spect、dict 等 10 个词根的词族表',
        '按陈述、描述、比较、因果四类各背 25 个学术词并造句',
        '把 30 个高频搭配做成卡片，按间隔重复安排复习',
      ],
    },
    {
      id: 'eng-p3',
      title: '第 3 阶段 · 语法核心攻坚',
      durationWeeks: 1,
      focus: ['时态与语态', '从句体系', '非谓语与虚拟'],
      chapterIds: ['eng-grammar'],
      milestone: '能拆解并自改长句，写作中不再出现双谓语和时态混乱。',
      tasks: [
        '整理时态选择与虚拟语气三条时间线的对照表',
        '把 50 个长句按从句类型与句法功能逐句标注',
        '用常见错误清单自查并重写两段旧作文',
      ],
    },
    {
      id: 'eng-p4',
      title: '第 4 阶段 · 阅读与写作实战',
      durationWeeks: 1,
      focus: ['长难句拆解', '学术论文阅读', '写作与翻译'],
      chapterIds: ['eng-reading', 'eng-writing'],
      milestone: '能限时读完一篇学术论文，并写出结构完整的 250 词议论文。',
      tasks: [
        '限时阅读一篇英文论文，先读标题摘要再读正文',
        '按 PEEL 结构写三段，每段配一个具体例证',
        '完成一篇小作文图表描述与一篇 Task 2 大作文并对照评分维度自评',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '语音与语流：听得准才读得顺',
      days: [
        [
          {
            title: '国际音标与发音规则',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '最小对立对听辨训练 20 组',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '重音与节奏：名词与动词重音对照',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '重音与节奏自测',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 20,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '连读、弱读与失爆规则',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '跟读打卡：慢速与正常速各一遍',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 20,
            kind: 'review',
          },
        ],
        [
          {
            title: '语调与意群划分',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '意群朗读：一段学术摘要的停顿标记',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '英音与美音的差异及备考取舍',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '语音部分题目 8 道',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '休息日：看一段无字幕演讲并记录听不清的词',
            subjectId: 'english',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '周测：语音与语流全章 12 题',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 35,
            kind: 'exam',
          },
          {
            title: '错题复盘与重跟读',
            subjectId: 'english',
            chapterId: 'eng-phonetics',
            minutes: 25,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '词汇体系：词族、搭配与科学复习',
      days: [
        [
          {
            title: '词根词缀与词族',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '建立 port、spect、dict 三组词族表',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'review',
          },
        ],
        [
          {
            title: '高频学术词汇按功能成组记',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '学术动词 30 个抄写并造句',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '搭配与语块 chunk',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '写出 20 个动词加名词搭配',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '词性变化与一词多义',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '一词多义辨析：issue、run、address',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 20,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '记忆方法与遗忘曲线复习安排',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '间隔重复复习第 1 至 3 天词表',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'review',
          },
        ],
        [
          {
            title: '词典使用：查词流程与词条结构',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '用学习词典查 10 词并回填造句',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：词汇全章 12 题',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 35,
            kind: 'exam',
          },
          {
            title: '词表滚动复习 20 词',
            subjectId: 'english',
            chapterId: 'eng-vocabulary',
            minutes: 25,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '语法核心：从句子到长句',
      days: [
        [
          {
            title: '时态与语态',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '时态选择与语态转换练习',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '从句体系：三类从句与引导词',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '标出 20 个长句的从句类型与功能',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '非谓语动词的三种形式',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '非谓语形式改错 15 题',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '情态动词与虚拟语气',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '虚拟语气三条时间线专项练习',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '倒装与强调',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '强调句与定语从句辨析 10 题',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 20,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '比较结构与倍数表达',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '用错误清单自查并重写旧作文 3 段',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 35,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：语法全章 15 题',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 40,
            kind: 'exam',
          },
          {
            title: '错题本整理与规则归纳',
            subjectId: 'english',
            chapterId: 'eng-grammar',
            minutes: 25,
            kind: 'review',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '阅读与写作：读进去写出来',
      days: [
        [
          {
            title: '句子主干与修饰成分识别',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '长句主干抄写 15 句',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '定语从句与名词性从句拆解',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '从句拆解练习 10 句',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '段落逻辑与主旨题',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '段落主旨题 10 道',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '推断题与态度题',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '态度词强度对照练习',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 20,
            kind: 'quiz',
          },
          {
            title: '学术论文结构与摘要速读',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '略读与查读策略',
            subjectId: 'english',
            chapterId: 'eng-reading',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '学术段落结构与主题句',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '论证展开与例证',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '连接词与衔接',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '中式英语改写 20 句',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 30,
            kind: 'review',
          },
          {
            title: '雅思写作评分维度与中英互译策略',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '雅思写作任务拆解：小作文图表与 Task 2 题型',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '互译练习：英译中与中译英各 5 段',
            subjectId: 'english',
            chapterId: 'eng-writing',
            minutes: 25,
            kind: 'review',
          },
          {
            title: '结营测试：英语全站 18 题与限时写作',
            subjectId: 'english',
            minutes: 45,
            kind: 'exam',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'eng-q-stress',
      type: 'single',
      question: '单词 development 的主重音位于：',
      options: ['第一音节（de-）', '第二音节（-vel-）', '第三音节（-op-）', '第四音节（-ment-）'],
      answer: 'B',
      analysis:
        'development 读作 /dɪˈveləpmənt/，重音在第二音节；名词后缀 -ment 不承担重音。同源词 develop /dɪˈveləp/、developing /dɪˈveləpɪŋ/ 重音同样落在第二音节，故选 B；A、C、D 的重音位置均与实际发音不符。',
      difficulty: 2,
      source: '语音与重音',
    },
    {
      id: 'eng-q-weak-read',
      type: 'judge',
      question: '在正常语流中，情态动词 can 常弱读为 /kən/，重读时才读作 /kæn/。',
      answer: 'true',
      analysis:
        '正确。情态动词位于非重读位置时通常弱读：can 读 /kən/、have 读 /həv/、would 读 /wəd/；只有在强调对比、提出请求或单独回答时才重读为 /kæn/、/hæv/。',
      difficulty: 2,
      source: '弱读规则',
    },
    {
      id: 'eng-q-linking',
      type: 'multi',
      question: '下列关于英语连读、弱读与失爆的说法，正确的有：',
      options: [
        'pick it up 中三个词通常连读为 /ˌpɪ-kɪ-tʌp/',
        'want to 常整体弱读为 /ˈwɒnə/',
        '失爆指爆破音只做口型而不释放空气，如 /p/ 后接另一个爆破音',
        '朗读时每个单词都必须清晰、完整、分开地念出',
        '英语是音节等时语言，每个音节耗时相同',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        'A、B、C 正确：辅音加元音要连读，功能词常被弱读，爆破音连用时前一个只做口型不释放。D 错，真实语流中词与词黏在一起，逐词清晰朗读反而不自然。E 错，英语是重音等时语言，以重读音节为节奏单位，各音节长短并不相同。',
      difficulty: 2,
      source: '连读弱读失爆',
    },
    {
      id: 'eng-q-root-port',
      type: 'single',
      question: '词根 port 的核心含义是：',
      options: ['搬运、携带', '说、讲述', '看、观察', '领导、引导'],
      answer: 'A',
      analysis:
        'port 意为搬运、港口，由此构成 import（进口）、export（出口）、transport（运输）、portable（便携的）。说、讲述对应 dict 或 say；看、观察对应 spect；领导、引导对应 duc 与 duct。故选 A。',
      difficulty: 2,
      source: '词根词缀',
    },
    {
      id: 'eng-q-collocation',
      type: 'single',
      question: '下列搭配中，不符合英语习惯的一项是：',
      options: [
        'make a decision 做出决定',
        'conduct an experiment 开展一项实验',
        'raise a question 提出一个问题',
        'do a research 进行一项研究',
      ],
      answer: 'D',
      analysis:
        'research 作名词时是不可数名词，不能用 a 修饰，应说 do research、conduct research 或 carry out research。A、B、C 都是标准的动宾搭配，属于应整体记忆的语块。',
      difficulty: 2,
      source: '搭配与语块',
    },
    {
      id: 'eng-q-issue',
      type: 'judge',
      question: 'issue 既可以作名词表示问题、议题，也可以作动词表示发布、发行。',
      answer: 'true',
      analysis:
        '正确。issue 作名词指问题或议题，如 a major issue；作动词指发布、发行，如 the government issued new guidelines。判断义项要先看词性和句法位置，再看上下文。',
      difficulty: 1,
      source: '词性变化与一词多义',
    },
    {
      id: 'eng-q-memory',
      type: 'multi',
      question: '下列做法有助于长期记住学术词汇的有：',
      options: [
        '把单词放进完整句子或语块中一起记',
        '按 1 天、2 天、4 天、7 天的间隔重复复习',
        '只背单词表上的中英对译',
        '按词根词缀成组记忆词族',
        '每天大量重复朗读同一份单词表',
      ],
      answer: ['A', 'B', 'D'],
      analysis:
        'A、B、D 有效：语境锚定提供提取线索，间隔重复契合遗忘曲线，词族成组能显著降低记忆量。C、E 效率低：孤立的中英对译缺少提取线索，机械重复不等于主动回忆，容易出现认识但用不出的情况。',
      difficulty: 2,
      source: '记忆方法与复习曲线',
    },
    {
      id: 'eng-q-subjunctive',
      type: 'single',
      question: 'If the samples ___ stored at room temperature, their quality ___ have deteriorated significantly.',
      options: ['were / would', 'had been / would', 'have been / would', 'were / should'],
      answer: 'B',
      analysis:
        '与过去事实相反的虚拟条件句，从句用过去完成时 had been 表示过去的过去，主句用 would + have + 过去分词。选 A 时从句时态与主句不匹配，选 C 缺少与过去的时序关系，选 D 的 should 表示建议或义务，不表达虚拟语气。',
      difficulty: 3,
      source: '虚拟语气',
    },
    {
      id: 'eng-q-inversion',
      type: 'single',
      question: 'Never ___ such a compelling case for the reform.',
      options: ['I have seen', 'have I seen', 'I did see', 'saw I'],
      answer: 'B',
      analysis:
        'never 等否定词置于句首时，主句要部分倒装，把助动词提到主语之前：Never have I seen...。选 A 未触发倒装；选 C、D 结构不成立，倒装时必须是助动词加主语，不能是实义动词加主语。',
      difficulty: 2,
      source: '倒装与强调',
    },
    {
      id: 'eng-q-common-errors',
      type: 'multi',
      question: '下列句子中，含语法错误的有：',
      options: [
        'I am interesting in history.',
        'The report was wrote by the research team.',
        'Although it rained heavily, but the experiment continued.',
        'He suggested me to complete the survey on time.',
        'The findings were presented at the annual conference.',
      ],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        'A 错，interested 修饰人、interesting 修饰事物；B 错，被动语态要用过去分词 written；C 错，although 与 but 不能连用，保留一个即可；D 错，suggest 后面接动名词 suggesting，不接不定式。E 正确，被动语态与过去分词搭配无误，不属于错误项。',
      difficulty: 2,
      source: '常见语法错误清单',
    },
    {
      id: 'eng-q-nonfinite',
      type: 'single',
      question: 'After the questionnaire ___ to all participants, the data ___ analysed.',
      options: [
        'had been sent / were',
        'was sent / have been',
        'has been sent / was',
        'were sent / had been',
      ],
      answer: 'A',
      analysis:
        '问卷发出在先、数据分析在后，用过去完成时 had been sent 表示过去的过去，主句用一般过去时 were analysed。选 B 主句时态与从句先后矛盾，选 C 的 has been 指向现在、选 D 的主从句语态颠倒，均不合逻辑。',
      difficulty: 3,
      source: '时态与非谓语',
    },
    {
      id: 'eng-q-comparison',
      type: 'single',
      question: 'The new model is ___ the previous one in terms of efficiency.',
      options: [
        'three times as efficient as',
        'three times efficient than',
        'three times as more efficient as',
        'three times more efficient as',
      ],
      answer: 'A',
      analysis:
        '倍数表达用 as ... as 结构：three times as efficient as，意为效率是原来的三倍。B 缺少 as；C 把 as 与 more 重复使用；D 混用比较级与 as，两种结构不能叠加。',
      difficulty: 2,
      source: '比较结构',
    },
    {
      id: 'eng-q-main-idea',
      type: 'single',
      question:
        '阅读题：Researchers have long argued that urban green spaces improve mental health. A recent meta-analysis of 42 studies confirms the link, but notes that the effect is strongest when green space is within a ten-minute walk. This suggests that accessibility, rather than total area, should guide urban planning.\n这段文字的主旨是：',
      options: [
        '城市绿地能够改善居民心理健康',
        '绿地的心理健康效应取决于可达性而非总面积',
        '42 项研究构成了可靠的证据基础',
        '城市规划应当大幅增加绿地总面积',
      ],
      answer: 'B',
      analysis:
        'A 是背景信息，C 只是证据细节，D 与末句结论相反（文中主张按可达性规划，而非一味扩大面积）。末句 therefore 之后是作者的核心主张：可达性比总面积更重要，故选 B。',
      difficulty: 2,
      source: '主旨题',
    },
    {
      id: 'eng-q-attitude',
      type: 'single',
      question:
        '阅读题：The author of the passage states that the current funding model of public research is "increasingly difficult to sustain" and calls for "a fundamental rethink rather than incremental adjustment".\n作者对现行科研经费模式的态度是：',
      options: [
        '完全满意并希望维持现状',
        '温和肯定，认为仅需小幅调整',
        '批评，并认为需要根本性改革',
        '中立客观，未表达任何倾向',
      ],
      answer: 'C',
      analysis:
        'increasingly difficult to sustain（越来越难以维持）是明确的批评性表述，fundamental rethink rather than incremental adjustment 表明作者主张根本性改革而非小修小补。选项 A 与原文相反，B 的温和肯定弱化了原文批评力度，D 则忽略了引号中的价值判断。',
      difficulty: 3,
      source: '态度题',
    },
    {
      id: 'eng-q-reading-strategy',
      type: 'multi',
      question: '下列关于学术论文阅读的说法，正确的有：',
      options: [
        '略读时可先看标题、小标题、各段首句与末段以抓全局',
        '查读时应带着明确问题定位关键词所在行，不必逐词读完全文',
        '推荐阅读顺序是标题、摘要、结论、引言、正文细节',
        '摘要部分通常应包含背景、目的、方法、结果与结论五个要素',
        '只有从第一字读到最后一字，才能真正理解学术论文',
      ],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        'A、B、C、D 都是有效策略：略读抓结构、查读找答案、先摘要后正文，摘要五要素是 IMRaD 论文的常规压缩。E 错，学术阅读的核心是带着问题找信息，逐字精读只适用于关键段落，把全部时间耗在通读上既慢又低效。',
      difficulty: 2,
      source: '略读查读与论文结构',
    },
    {
      id: 'eng-q-chinglish',
      type: 'single',
      question: '下列改写中，哪一项是正确的英语表达？',
      options: [
        'In my opinion, the policy should be revised.',
        'According to my opinion, the policy should be revised.',
        'I very think the policy should be revised.',
        'With the development of society, the policy should be revised.',
      ],
      answer: 'A',
      analysis:
        '英语中固定用 In my view、From my perspective 或 Personally, I think，不说 According to my opinion。选 C 中 very 不能直接修饰实义动词 think，应改为 I strongly believe。选 D 属于空泛套话，未表达具体逻辑。',
      difficulty: 2,
      source: '中式英语改写',
    },
    {
      id: 'eng-q-ielts',
      type: 'multi',
      question: '关于雅思写作，下列说法正确的有：',
      options: [
        'Task 2（大作文）的权重约为 Task 1（小作文）的两倍',
        'Task 1 需要写 overview，概述整体趋势与关键特征',
        'Task 2 需要回应题目、明确表明自己的立场并展开论证',
        'Task 1 要求写个人立场与观点',
        '四项评分维度中，词汇资源的权重明显高于语法准确度',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        'A、B、C 正确：大作文权重约为小作文的两倍，小作文必须写趋势概述并准确处理数据，大作文核心是回应题目并有论证。D 错，个人立场属于大作文的任务要求。E 错，任务回应与连贯、词汇资源、语法范围与准确度四项基本等权重合成，词汇优势不能抵消语法错误带来的扣分。',
      difficulty: 2,
      source: '雅思写作评分与任务',
    },
    {
      id: 'eng-q-topic-sentence',
      type: 'judge',
      question: '在学术写作的段落中，主题句承担提出本段核心观点的功能，其余句子为它提供证据与解释。',
      answer: 'true',
      analysis:
        '正确。主题句（topic sentence）是段落的主张句，通常位于段首，概括全段要点，后续句子提供证据、解释或限定条件。主题句也可能出现在段末（尤其结论段），但功能不变。',
      difficulty: 1,
      source: '段落结构',
    },
  ],
};
