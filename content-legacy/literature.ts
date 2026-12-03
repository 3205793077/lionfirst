import type { Subject } from './types';

/**
 * 文学 —— 文学原理 + 中国文学史 + 世界文学史 + 现当代 + 鉴赏与写作
 */
export const literature: Subject = {
  id: 'literature',
  name: '文学',
  shortName: '文学',
  emoji: '📖',
  category: 'general',
  color: '#C2410C',
  tagline: '读懂作品，也读懂自己',
  description:
    '文学不是背诵作家名字的学科，而是一套训练感受力与表达力的方法。本课程先建立文学的基本观念，再沿中国与世界两条文学史脉络读代表作，最后落到鉴赏与写作的具体技巧上。',

  chapters: [
    {
      id: 'lit-theory',
      title: '文学基本原理',
      goal: '建立文学的本体认知：文学是什么、靠什么成立、如何判断好坏。',
      points: [
        {
          id: 'lit-theory-definition',
          title: '文学的定义与特征',
          summary: '文学是以语言为媒介、以审美为核心的表达活动。',
          detail:
            '文学用语言塑造艺术形象，审美是其本体属性，意识形态性则让它始终与时代对话。\n形象性、情感性、审美性是三个基本特征，其中"审美"是文学区别于新闻、历史、说明文的根本。\n理解"文学"要同时接受两条判断：它既是有技巧的构造，也是真诚的生命表达。',
          keywords: ['审美意识形态', '艺术形象', '情感性', '语言媒介'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'lit-theory-image',
          title: '文学形象与典型',
          summary: '形象是具体可感的，典型则是共性与个性高度统一的概括。',
          detail:
            '文学形象指作品中以语言描绘的具体可感的感性形态，人物形象由"个性"与"共性"两部分构成。\n典型人物如阿Q、祥林嫂，既是具体的一个人，又承载一个群体的精神特征。\n典型化是现实主义文学的核心方法论，追求"带有个性的普遍性"。',
          keywords: ['典型', '共性与个性', '典型化', '艺术概括'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-theory-mood',
          title: '意境',
          summary: '情景交融、虚实相生，能引发审美想象的整体氛围。',
          detail:
            '意境是抒情性作品中呈现的、情景交融的形象系统及其诱发出的审美想象空间。\n常见造境手法：情景交融（借景抒情）、虚实相生、动静结合、以小见大。\n"意境"偏重感性体验，"意蕴"偏重理性意味，二者常被混用。',
          keywords: ['意境', '意蕴', '情景交融', '虚实相生'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-theory-form',
          title: '内容与形式关系',
          summary: '形式不是外壳，内容也不能脱离形式独立存在。',
          detail:
            '"文质彬彬，然后君子"出自《论语·雍也》，是中文世界对形式与内容关系的经典表述。\n形式主义把形式当作目的，会导致形式主义写作；内容主义把内容当作唯一，同样会损害表达。\n真正成熟的文学是形式与内容在特定文体中达到的高度统一。',
          keywords: ['文质彬彬', '形式与内容', '文体', '统一'],
          difficulty: 2,
          minutes: 20,
        },
        {
          id: 'lit-theory-genre',
          title: '文学体裁与文体',
          summary: '诗、词、曲、小说、散文、戏剧，各有专属的表现优势。',
          detail:
            '诗歌重在抒情与凝练，词依声填词、曲依曲牌，散文重在真实自然，小说重在叙事与人物，戏剧靠冲突与对白推进。\n"文体"指作品的语言风格与组织方式，"体裁"指文学作品的类别，二者常被混称但并不相同。\n选择体裁就是选择一种表现策略。',
          keywords: ['体裁', '文体', '诗', '小说', '戏剧'],
          difficulty: 1,
          minutes: 20,
        },
      ],
    },
    {
      id: 'lit-china-ancient',
      title: '中国古代文学',
      goal: '沿时间线抓住各代文学的主导体裁与代表人物。',
      points: [
        {
          id: 'lit-china-pre-qin',
          title: '先秦诸子与《诗经》',
          summary: '诸子散文奠定思想表达范式，《诗经》确立中国诗歌审美底色。',
          detail:
            '诸子散文以《论语》《孟子》《老子》《庄子》为代表，其中《庄子》善用寓言与想象。\n《诗经》是我国最早的诗歌总集，分风雅颂三部分，以"赋比兴"为基本表现手法。\n"诗言志""诗缘情"两条传统，自此成为中国诗歌理论的起点。',
          keywords: ['诸子', '《诗经》', '赋比兴', '风雅颂'],
          difficulty: 1,
          minutes: 30,
        },
        {
          id: 'lit-china-chu-ci',
          title: '楚辞与屈原',
          summary: '以香草美人寄托政治理想，开创中国浪漫主义诗歌传统。',
          detail:
            '《楚辞》由屈原的作品为主，标志我国浪漫主义诗歌的诞生。\n代表作《离骚》以"香草美人"寄托忠贞，痛斥党人蔽贤，篇幅宏大而意象瑰丽。\n《九歌》吸收楚地巫风祭歌传统，塑造了诸神形象，是神话与文学结合的典范。',
          keywords: ['楚辞', '屈原', '《离骚》', '香草美人', '浪漫主义'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'lit-china-han',
          title: '汉赋与乐府',
          summary: '辞赋铺陈声势，乐府缘事而歌，两条线共同塑造汉代文学。',
          detail:
            '汉赋以铺陈夸饰、辞藻堆砌为特征，司马相如《子虚赋》《上林赋》最为著名。\n乐府本是掌管音乐的官署，后成为诗歌体裁，"感于哀乐，缘事而发"。\n汉乐府与唐诗宋词构成中国诗歌的两大源头。',
          keywords: ['汉赋', '乐府', '缘事而发', '《子虚赋》'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-china-wei-jin',
          title: '魏晋南北朝：建安风骨与陶渊明',
          summary: '乱世催生慷慨悲凉的建安文学，田园诗在陶渊明手中成型。',
          detail:
            '建安文学以三曹七子为代表，"慷慨悲凉"是其基调，反映社会动荡与个体觉醒。\n陶渊明归园田居，开创田园诗派，其"采菊东篱下"成为中国诗歌的经典意象。\n同时期还有《文心雕龙》——中国第一部系统的文学理论批评专著。',
          keywords: ['建安风骨', '三曹七子', '陶渊明', '《文心雕龙》'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'lit-china-tang',
          title: '唐诗',
          summary: '把汉语诗歌的可能性推到顶点，初盛中晚风格各异。',
          detail:
            '初唐王勃"初唐四杰"；盛唐李白代表浪漫主义高峰、杜甫代表现实主义高峰，王维兼擅山水田园。\n中唐白居易倡导"文章合为时而著"，倡导新乐府运动；李商隐以朦胧深情著称。\n晚唐杜牧、韦庄等转入另一路径。诗歌体式上，古体与近体并存，近体格律严整。',
          keywords: ['初唐四杰', '李白', '杜甫', '王维', '白居易', '李商隐'],
          difficulty: 1,
          minutes: 35,
        },
        {
          id: 'lit-china-song',
          title: '宋词与元曲',
          summary: '词依声填词分婉约豪放，曲为散曲与杂剧。',
          detail:
            '词按字数分小令、中调、长调；婉约派以柳永、晏殊、李清照为代表，豪放派以苏轼、辛弃疾为代表。\n宋代理学兴盛，诗文趋向理趣，理学诗派与江西诗派相继出现。\n元曲包括散曲与杂剧，关汉卿《窦娥冤》、马致远《汉宫秋》为代表。',
          keywords: ['婉约派', '豪放派', '苏轼', '李清照', '辛弃疾', '元杂剧'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'lit-china-ming-qing',
          title: '明清小说',
          summary: '市民阶层壮大推动章回小说成熟，幻词话与世情小说双峰并立。',
          detail:
            '四大名著：《红楼梦》曹雪芹、《水浒传》施耐庵、《西游记》吴承恩、《三国演义》罗贯中。\n《金瓶梅》开创世情小说先河；蒲松龄《聊斋志异》文言短篇集萃。\n"说好、写好、演好"三评点系统的出现，标志着小说进入自觉的批评阶段。',
          keywords: ['四大名著', '《红楼梦》', '《聊斋志异》', '章回小说', '市民文学'],
          difficulty: 1,
          minutes: 30,
        },
      ],
    },
    {
      id: 'lit-china-modern',
      title: '中国现当代文学',
      goal: '把握近现代文学的社会关切、形式探索与当代生态。',
      points: [
        {
          id: 'lit-china-late-qing',
          title: '晚清谴责小说与五四文学',
          summary: '从批判小说到文学革命，语言与观念同时换代。',
          detail:
            '晚清谴责小说以李宝嘉《官场现形记》、吴趼人《二十年目睹之怪现状》为代表，暴露官场黑暗。\n五四文学革命以胡适《文学改良刍议》为理论起点，陈独秀《敬告青年》推波助澜。\n新文化运动高举"民主"与"科学"，白话文取代文言文，文学从此与读者大众真正接通。',
          keywords: ['谴责小说', '《官场现形记》', '文学革命', '白话文'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'lit-china-lu-xun',
          title: '鲁迅',
          summary: '以冷峻笔法解剖国民性，是中国现代文学的奠基者。',
          detail:
            '代表作《呐喊》《彷徨》《故事新编》；《狂人日记》是中国第一篇现代白话小说。\n《阿Q正传》塑造了"精神胜利法"，成为国民性的经典象征。\n《孔乙己》《故乡》《祝福》分别揭示看客心态、农民悲凉与封建礼教吃人。杂文方面杂以《论雷峰塔的倒掉》。',
          keywords: ['《呐喊》', '《狂人日记》', '阿Q', '精神胜利法', '国民性'],
          difficulty: 1,
          minutes: 30,
        },
        {
          id: 'lit-china-others',
          title: '茅盾、巴金、老舍与京味',
          summary: '左翼作家与京派作家共同构成 1930—40 年代文学的多样面貌。',
          detail:
            '茅盾《子夜》《林家铺子》以阶级分析笔法写都市经济；巴金《家》《寒夜》书写家族与反封建。\n老舍《骆驼祥子》《四世同堂》《茶馆》以京味儿语言写北京的人与世。\n沈从文以《边城》写湘西牧歌；张爱玲以《金锁记》《倾城之恋》写上海都市的苍凉。',
          keywords: ['茅盾', '巴金', '老舍', '沈从文', '张爱玲', '京派'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'lit-china-poetry-modern',
          title: '现代诗与先锋小说',
          summary: '新月、象征、朦胧诗层层推进，小说形式空前多样。',
          detail:
            '新月派主张三美（音乐美、绘画美、建筑美）；象征主义以戴望舒《雨巷》为标志。\n朦胧诗兴起于八十年代，以象征、多义与暗示突破传统，含顾城、北岛、多多等人。\n先锋小说以马原、格非、莫言、余华为代表，实验叙事与魔幻现实主义并行。',
          keywords: ['新月派', '戴望舒', '朦胧诗', '先锋小说', '魔幻现实主义'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'lit-china-contemporary',
          title: '当代文学与网络文学',
          summary: '伤痕反思、寻根、先锋之后，文学进入多元共生与产业化阶段。',
          detail:
            '伤痕文学以刘心武《班主任》为起点；寻根文学追问文化根脉；新写实小说（如池莉）追求生活质感。\n莫言获诺贝尔文学奖代表中国文学在世界范围内的重要突破。\n网络文学已成为产业规模最大的文学类型之一，类型化、IP 化趋势明显，也带来质量与评价标准的争议。',
          keywords: ['伤痕文学', '寻根文学', '新写实', '网络文学', 'IP'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'lit-world',
      title: '世界文学',
      goal: '把握西方文学的主干脉络与各时代精神气质。',
      points: [
        {
          id: 'lit-world-greece',
          title: '古希腊史诗与戏剧',
          summary: '史诗与悲剧喜剧奠定西方叙事与戏剧的原型。',
          detail:
            '荷马史诗《伊利亚特》《奥德赛》分别讲述特洛伊战争与返乡历程，是英雄时代的集体记忆。\n悲剧之父埃斯库罗斯、悲剧哲人索福克勒斯、喜剧之父阿里斯托芬三位并称。\n亚里士多德《诗学》提出悲剧的"摹仿"与"卡塔西斯"（净化）说，是西方戏剧理论的奠基之作。',
          keywords: ['荷马史诗', '三大悲剧家', '亚里士多德', '摹仿', '卡塔西斯'],
          difficulty: 1,
          minutes: 30,
        },
        {
          id: 'lit-world-renaissance',
          title: '文艺复兴',
          summary: '人的重新发现，古典传统与世俗生活同时回归。',
          detail:
            '但丁《神曲》是承上启下的史诗，被视为"中世纪的最后一位诗人，同时又是新时代的最初一位诗人"。\n人文主义以薄伽丘《十日谈》为代表，肯定人的欲望与智慧。\n莎士比亚把戏剧推到难以逾越的高度，《哈姆雷特》《奥赛罗》《李尔王》《麦克白》四大悲剧与《威尼斯商人》等喜剧并世。',
          keywords: ['但丁', '《神曲》', '人文主义', '莎士比亚', '四大悲剧'],
          difficulty: 1,
          minutes: 30,
        },
        {
          id: 'lit-world-enlightenment',
          title: '启蒙运动与古典主义',
          summary: '理性成为标尺，规则与规范追求秩序和谐。',
          detail:
            '古典主义兴盛于十七世纪法国，以高、雅、达三原则为规范，代表为高乃依、拉辛、莫里哀。\n启蒙运动以理性批判权威，孟德斯鸠《论法的精神》、伏尔泰《老实人》代表批判精神。\n歌德《浮士德》以"永远在前进"的精神写出人类的不安与执着。',
          keywords: ['古典主义', '三一律', '启蒙运动', '孟德斯鸠', '歌德'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-world-romantic',
          title: '浪漫主义与十九世纪现实主义',
          summary: '前者向外求自然与情感，后者向内审视社会结构。',
          detail:
            '浪漫主义以拜伦、雪莱、华兹华斯为代表，反对理性统治，强调情感、自然与个人体验。\n现实主义在法国形成，巴尔扎克《人间喜剧》被称为"资本主义社会的百科全书"，还有福楼拜、莫泊桑。\n俄国现实主义别具一格：陀思妥耶夫斯基探问灵魂与罪，托尔斯泰《战争与和平》《安娜·卡列尼娜》展示历史与家庭的重量。',
          keywords: ['浪漫主义', '拜伦', '《人间喜剧》', '巴尔扎克', '托尔斯泰', '陀思妥耶夫斯基'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'lit-world-modern',
          title: '二十世纪现代主义与后现代',
          summary: '传统叙事崩塌后，文学转向意识流、荒诞与解构。',
          detail:
            '意识流以伍尔夫《达洛卫夫人》、普鲁斯特《追忆似水年华》为代表，写意识本身的流动。\n卡夫卡《变形记》《城堡》开现代主义先声；贝克特《等待戈多》写荒诞；伍尔夫《达洛卫夫人》写现代人的疏离。\n后现代主义以罗伯-格里耶《橡皮擦》、伊恩·麦克尤恩《阿佛洛狄克》等质疑叙事的可靠性；当代又兴起魔幻现实主义与新历史主义。',
          keywords: ['意识流', '卡夫卡', '荒诞派', '后现代', '新历史主义'],
          difficulty: 3,
          minutes: 30,
        },
      ],
    },
    {
      id: 'lit-criticism',
      title: '文学鉴赏与写作',
      goal: '掌握可操作的阅读方法，并能把审美感受转成有依据的评论文字。',
      points: [
        {
          id: 'lit-criticism-close-read',
          title: '细读与品味',
          summary: '细读是回到文本本身，逐字逐句分析语言如何生成意义。',
          detail:
            '细读（close reading）关注词语选择、句式节奏、意象系统与叙述视角。\n先描述后解释：说清"作品写了什么"再谈"为什么这样写"。\n避免用现成结论代替阅读，警惕"主题先行"式解读。',
          keywords: ['细读', '文本', '意象系统', '叙述视角'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-criticism-bi-xing',
          title: '比兴与意象',
          summary: '比兴是"由此及彼"的修辞传统，意象是承载情感的基本单位。',
          detail:
            '"比"是以彼物比此物，"兴"是先言他物以引起所咏之词，出自《毛诗序》。\n意象是融入了主观情思的具体物象，如"月"在李白与李清照笔下含义迥异。\n意象系统之间的呼应与对立，往往比单个意象更能揭示作品的结构。',
          keywords: ['比兴', '意象', '《毛诗序》', '意象系统'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-criticism-methods',
          title: '常见文学批评方法',
          summary: '社会学、文本学、心理分析、形式主义各有侧重，可组合使用。',
          detail:
            '社会学批评关注阶层、时代与意识形态；文本学细读语言结构；精神分析挖掘无意识与欲望。\n形式主义分析作品本身的构成规律；新历史主义把文本放回特定权力结构中解读。\n好的评论会明确自己的方法位置，而不是罗列术语。',
          keywords: ['社会学批评', '文本学', '精神分析', '形式主义', '新历史主义'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'lit-criticism-narrative',
          title: '叙事视角与结构',
          summary: '谁在说、用什么时态说，决定读者看到的世界。',
          detail:
            '第一人称增强代入感但视野受限；第三人称全知无所不能；第三人称限知最常用也最有效。\n顺叙、倒叙、插叙、补叙构成时间安排；伏笔与照应织就结构网络。\n不可靠叙述者会刻意让叙述与事实产生落差。',
          keywords: ['叙事视角', '不可靠叙述者', '倒叙', '伏笔'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-criticism-write',
          title: '写好一篇文学评论',
          summary: '评论的骨架是"文本证据 + 文学判断"，不是感想抒发。',
          detail:
            '标准结构：提出问题（我关注什么）— 引用文本证据 — 分析语言如何运作 — 给出评价与理由。\n引用要短而准，一两处关键句胜过大段转述。\n结论允许有偏好，但必须让读者理解你为何这样判断。',
          keywords: ['文学评论', '文本证据', '结构', '判断'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'lit-criticism-materials',
          title: '素材与灵感管理',
          summary: '读写结合是文学素养的基本功：读要留痕，写要成例。',
          detail:
            '建立个人阅读档案，记录触动你的句子、写法与想法，比做大量无效摘抄更有用。\n模仿是最快的学习方式：选定一位作家，刻意仿写一段并逐句对照差异。\n灵感管理依赖固定输出习惯，而非等待状态降临。',
          keywords: ['阅读档案', '模仿', '刻意练习', '输出习惯'],
          difficulty: 1,
          minutes: 20,
        },
      ],
    },
  ],

  path: [
    {
      id: 'lit-p1',
      title: '第 1 阶段 · 建立文学的眼睛',
      durationWeeks: 2,
      focus: ['文学是什么', '形象与典型', '意境', '体裁'],
      chapterIds: ['lit-theory'],
      milestone: '能用文学的眼光分析一段文字，说清它用了什么手法、产生了什么效果。',
      tasks: [
        '读完文学原理章，整理一份"文学四特征"笔记',
        '找 3 首诗与 3 篇小说，标注它们的体裁差异',
        '练习用 200 字分析一段散文的意境',
      ],
    },
    {
      id: 'lit-p2',
      title: '第 2 阶段 · 中国文学史主干',
      durationWeeks: 3,
      focus: ['先秦到唐宋', '明清小说', '现当代转折'],
      chapterIds: ['lit-china-ancient', 'lit-china-modern'],
      milestone: '能按朝代串起文学脉络，并选出每代两部能代表气质的作品。',
      tasks: [
        '画一张中国文学史时间轴，标注每代体裁与代表人物',
        '精读《史记》选段与《聊斋志异》一则',
        '读完一部现当代小说并写 300 字读后感',
      ],
    },
    {
      id: 'lit-p3',
      title: '第 3 阶段 · 世界文学谱系',
      durationWeeks: 2,
      focus: ['希腊与文艺复兴', '浪漫与现实', '现代主义'],
      chapterIds: ['lit-world'],
      milestone: '能用"人的觉醒—理性批判—情感反叛—现代焦虑"概括西方文学的推进逻辑。',
      tasks: [
        '对比《神曲》与《失乐园》，理解史诗的演变',
        '读《人间喜剧》选段与《安娜·卡列尼娜》开篇',
        '整理一张西方文学流派关系图',
      ],
    },
    {
      id: 'lit-p4',
      title: '第 4 阶段 · 从读到写',
      durationWeeks: 2,
      focus: ['细读方法', '批评方法', '评论写作'],
      chapterIds: ['lit-criticism'],
      milestone: '完成一篇 1200 字的文学评论，结构完整、有文本证据支撑。',
      tasks: [
        '精读一篇经典文本，逐句标注关键表达',
        '模仿一位作家的句式，写 300 字仿作',
        '完成并修改一篇 1200 字评论',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '文学是什么：从概念到鉴赏',
      days: [
        [
          {
            title: '文学的定义与三个特征',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '形象与典型：共性与个性',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '找 3 个典型人物做对比',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 20,
            kind: 'practice',
          },
        ],
        [
          {
            title: '意境与情景交融',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '古诗意境赏析 3 首',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 25,
            kind: 'practice',
          },
        ],
        [
          {
            title: '内容与形式关系',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '体裁与文体辨析',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '文学部分题目 10 道 + 错题重做',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '本周复盘：整理"文学四特征"一页笔记',
            subjectId: 'literature',
            chapterId: 'lit-theory',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '休息日：读一篇喜欢的散文',
            subjectId: 'literature',
            minutes: 25,
            kind: 'read',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '中国文学史：从诗经到明清',
      days: [
        [
          {
            title: '先秦诸子与《诗经》',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '楚辞与屈原《离骚》选段',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '汉赋与乐府',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '魏晋：建安风骨与陶渊明',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '唐诗：初盛中晚的风格流变',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 35,
            kind: 'read',
          },
        ],
        [
          {
            title: '宋词与元曲',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '明清小说：四大名著与聊斋',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '画一张中国文学史时间轴',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：中国古代文学 15 题',
            subjectId: 'literature',
            chapterId: 'lit-china-ancient',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '现当代与世界文学',
      days: [
        [
          {
            title: '晚清谴责小说与五四文学革命',
            subjectId: 'literature',
            chapterId: 'lit-china-modern',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '鲁迅与《呐喊》选读',
            subjectId: 'literature',
            chapterId: 'lit-china-modern',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '茅盾、巴金、老舍与沈从文张爱玲',
            subjectId: 'literature',
            chapterId: 'lit-china-modern',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '现代诗、先锋小说与网络文学',
            subjectId: 'literature',
            chapterId: 'lit-china-modern',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '古希腊史诗与戏剧',
            subjectId: 'literature',
            chapterId: 'lit-world',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '文艺复兴与莎士比亚',
            subjectId: 'literature',
            chapterId: 'lit-world',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '浪漫主义与现实主义',
            subjectId: 'literature',
            chapterId: 'lit-world',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '二十世纪现代主义与后现代',
            subjectId: 'literature',
            chapterId: 'lit-world',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '整理西方文学流派关系图',
            subjectId: 'literature',
            chapterId: 'lit-world',
            minutes: 30,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：现当代与世界文学 15 题',
          subjectId: 'literature',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '从读到写：鉴赏方法与评论实践',
      days: [
        [
          {
            title: '细读与品味方法',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '比兴与意象系统',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '叙事视角与结构',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '常见文学批评方法',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '精读一篇经典文本并逐句标注',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 40,
            kind: 'practice',
          },
        ],
        [
          {
            title: '写好一篇文学评论：结构拆解',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '模仿一位作家写 300 字仿作',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 30,
            kind: 'practice',
          },
        ],
        [
          {
            title: '撰写 1200 字文学评论初稿',
            subjectId: 'literature',
            chapterId: 'lit-criticism',
            minutes: 45,
            kind: 'practice',
          },
        ],
        [
          {
            title: '修改定稿 + 结营测试 20 题',
          subjectId: 'literature',
            minutes: 45,
            kind: 'exam',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'lit-q1',
      type: 'single',
      question: '我国第一篇现代白话短篇小说是：',
      options: ['《狂人日记》', '《阿Q正传》', '《药》', '《祝福》'],
      answer: 'A',
      analysis:
        '鲁迅 1918 年发表于《新青年》的《狂人日记》，是中国第一篇现代白话小说，塑造了"觉醒的狂人"形象。',
      difficulty: 1,
      source: '文学史常识',
    },
    {
      id: 'lit-q2',
      type: 'single',
      question: '《子虚赋》《上林赋》的作者是：',
      options: ['张衡', '司马相如', '扬雄', '班固'],
      answer: 'B',
      analysis: '司马相如是西汉辞赋代表作家，《子虚赋》《上林赋》为汉赋的巅峰之作。',
      difficulty: 1,
      source: '文学史常识',
    },
    {
      id: 'lit-q3',
      type: 'judge',
      question: '《诗经》是我国最早的一部诗歌总集。',
      answer: 'true',
      analysis: '正确。《诗经》收录西周初年至春秋中叶的诗歌 305 篇，分风、雅、颂三部分。',
      difficulty: 1,
      source: '文学史常识',
    },
    {
      id: 'lit-q4',
      type: 'multi',
      question: '下列属于豪放派词人的有：',
      options: ['苏轼', '辛弃疾', '李清照', '柳永'],
      answer: ['A', 'B'],
      analysis:
        '苏轼、辛弃疾为豪放派代表；柳永、李清照、晏殊、秦观属婉约派。',
      difficulty: 1,
      source: '宋词流派',
    },
    {
      id: 'lit-q5',
      type: 'single',
      question: '"诗缘情而绮靡，赋体物而浏亮"这一文学理论的提出者是：',
      options: ['刘勰', '钟嵘', '陆机', '严羽'],
      answer: 'C',
      analysis:
        '出自西晋陆机《文赋》，是中国文学批评史上第一篇完整而系统的文学理论作品。',
      difficulty: 2,
      source: '文学理论',
    },
    {
      id: 'lit-q6',
      type: 'single',
      question: '中国现代文学史上，倡导"新写实小说"并以《烦恼人生》等作品闻名的作家是：',
      options: ['莫言', '池莉', '余华', '残雪'],
      answer: 'B',
      analysis:
        '池莉是新写实小说的代表作家之一，其作品注重还原生活的原生态。1990 年代新写实与先锋小说并行。',
      difficulty: 3,
      source: '现当代文学',
    },
    {
      id: 'lit-q7',
      type: 'multi',
      question: '下列关于"典型"的说法正确的有：',
      options: [
        '典型是共性与个性的高度统一',
        '典型化是现实主义文学的核心方法',
        '典型只指某一类人物的平均特征',
        '典型人物具有鲜明的个性色彩',
      ],
      answer: ['A', 'B', 'D'],
      analysis:
        '典型不是"平均"，而是共性通过鲜明个性体现出来。把典型理解成"平均脸"是最常见的误读。',
      difficulty: 2,
      source: '文学原理',
    },
    {
      id: 'lit-q8',
      type: 'judge',
      question: '《等待戈多》是荒诞派戏剧的代表作，作者是萨特。',
      answer: 'false',
      analysis:
        '错误。《等待戈多》的作者是塞缪尔·贝克特，萨特是存在主义哲学与文学的代表人物之一。',
      difficulty: 1,
      source: '世界文学',
    },
    {
      id: 'lit-q9',
      type: 'single',
      question: '亚里士多德在《诗学》中提出的著名概念是：',
      options: ['摹仿与净化', '典型与共性', '白描与间色', '意境与神韵'],
      answer: 'A',
      analysis:
        '《诗学》提出悲剧是对行动的摹仿，通过引起怜悯与恐惧达到"卡塔西斯"（净化）的效果。',
      difficulty: 2,
      source: '西方文论',
    },
    {
      id: 'lit-q10',
      type: 'multi',
      question: '下列作品与作者对应正确的有：',
      options: [
        '《边城》——沈从文',
        '《围城》——钱钟书',
        '《茶馆》——老舍',
        '《骆驼祥子》——巴金',
      ],
      answer: ['A', 'B', 'C'],
      analysis: '《骆驼祥子》是老舍的作品，不是巴金的；巴金的代表作是《家》《寒夜》《憩园》。',
      difficulty: 1,
      source: '作品辨识',
    },
    {
      id: 'lit-q11',
      type: 'single',
      question: '《聊斋志异》的作者是：',
      options: ['吴敬梓', '蒲松龄', '纪昀', '冯梦龙'],
      answer: 'B',
      analysis:
        '蒲松龄《聊斋志异》是文言短篇小说集萃；吴敬梓《儒林外史》为长篇讽刺小说，纪昀《阅微草堂笔记》为文言笔记小说，冯梦龙编纂"三言"。',
      difficulty: 1,
      source: '明清小说',
    },
    {
      id: 'lit-q12',
      type: 'judge',
      question: '"文质彬彬，然后君子"出自《论语》，强调的是文采与质朴的兼备。',
      answer: 'true',
      analysis:
        '正确。语出《论语·雍也》，后被用来概括内容与形式相统一的思想，与孔子"质胜文则野，文胜质则史"的论述呼应。',
      difficulty: 2,
      source: '文学原理',
    },
    {
      id: 'lit-q13',
      type: 'single',
      question: '意识流小说的代表作《达洛卫夫人》的作者是：',
      options: ['普鲁斯特', '伍尔夫', '乔伊斯', '卡夫卡'],
      answer: 'B',
      analysis:
        '弗吉尼亚·伍尔夫《达洛卫夫人》是意识流小说的代表作；普鲁斯特代表是《追忆似水年华》，乔伊斯是《尤利西斯》，卡夫卡是表现主义与现代主义先声。',
      difficulty: 2,
      source: '世界文学',
    },
    {
      id: 'lit-q14',
      type: 'multi',
      question: '下列关于"比兴"的说法正确的有：',
      options: [
        '"比"是以彼物比此物',
        '"兴"是先言他物以引起所咏之词',
        '比兴出自《毛诗序》',
        '比兴是元曲的专属修辞',
      ],
      answer: ['A', 'B', 'C'],
      analysis: '比兴是《诗经》的基本表现手法，源自《毛诗序》，并非某个朝代的专属修辞。',
      difficulty: 2,
      source: '文学原理',
    },
    {
      id: 'lit-q15',
      type: 'single',
      question: '"文章合为时而著，歌诗合为事而作"这一主张的提出者是：',
      options: ['白居易', '韩愈', '杜甫', '李商隐'],
      answer: 'A',
      analysis:
        '白居易在《与元九书》中提出这一主张，是其新乐府运动的核心纲领，强调文学应反映现实、关心民生。',
      difficulty: 2,
      source: '唐代文学',
    },
    {
      id: 'lit-q16',
      type: 'single',
      question: '在文学评论中，最能支撑判断的是：',
      options: [
        '作者生平与时代背景',
        '作品中的具体文本证据',
        '评论者的个人偏好',
        '既有的文学史结论',
      ],
      answer: 'B',
      analysis:
        '文学评论的落脚点是文本证据。脱离文本的议论、偏好或套用现成结论，都无法形成有效判断。',
      difficulty: 2,
      source: '文学批评方法',
    },
  ],
};
