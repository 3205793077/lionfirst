# 内容单元写作规范

> 本文件是 content-src/ 下所有 .md 单元的写作契约。构建脚本 scripts/build-content.mjs
> 会按这里的规则逐条校验，不符合的直接拒收并指出文件与原因。

## 一、文件与命名

- 路径：`content-src/<subjectId>/<unitId>.md`
- **文件名 = 单元 id**（去掉 .md）
- id 全局唯一，一经发布不要改（改了会丢用户进度）
- id 命名：`<学科前缀>-<语义>`，全小写连字符，例如 `phi-lonely-two-faces`、`law-labor-contract-term`

## 二、front-matter（字段顺序固定）

```
---
id: phi-lonely-two-faces
kind: case
subject: philosophy
module: phi-cases
moduleTitle: 生活决策场景库
moduleKind: cases
moduleGoal: 把哲学落成可执行的动作：情境 → 诊断 → 建议，覆盖自我、情绪、关系、金钱工作、伦理抉择与终极关怀。
moduleOrder: 4
order: 30
title: 孤独的两副面孔
summary: 孤独分可怕与必要两种，前者困住人，后者让人专注。
difficulty: 2
minutes: 12
keywords: [孤独, 情绪, 自我]
contentKind: original
gateLevel: strict
---

```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| id | 是 | 全局唯一，= 文件名 |
| kind | 是 | concept / essay / case / book / term / sentence / script / formula / resource |
| subject | 是 | 必须等于所在目录名 |
| module | 是 | 所属模块 id，必须在 content-src/manifest.json 的 modules 里声明过 |
| moduleTitle | 是 | 必须与 manifest 中该模块的 title 完全一致 |
| moduleKind | 是 | 必须与 manifest 中该模块的 kind 完全一致 |
| moduleGoal | 是 | 必须与 manifest 中该模块的 goal 完全一致 |
| moduleOrder | 是 | 必须与 manifest 中该模块的 order 完全一致 |
| order | 是 | 模块内排序，步长 10 |
| title | 是 | 单元标题 |
| summary | 是 | 一句话核心，**至少 8 个字** |
| difficulty | 是 | 1 / 2 / 3 |
| minutes | 是 | 预计学习分钟 |
| keywords | 选填 | 数组，逗号分隔 |
| contentKind | 是 | original / digest / course-note / quote-source / exam |
| gateLevel | 是 | core（存量迁移）/ strict（新内容都用这个） |
| attribution | 条件必填 | contentKind 为 course-note 时必填：讲者 + 课程 + 出处 |
| examMeta | 条件必填 | contentKind 为 exam 时必填：要含年份（20xx）与批次字样 |

## 三、正文小节

只认这六个小节，顺序随意但建议按此：

| 小节名 | 落到字段 | 每行格式 |
| --- | --- | --- |
| `## 讲解` | body | 纯段落，空行分段 |
| `## 例子` | examples | `- 场景 || 说明` |
| `## 名句` | quotes | `- 文本 || 出处`（出处**必填**） |
| `## 术语` | terms | `- 词条 || k=v; k2=v2` |
| `## 资源` | resources | `- 标题 || 链接 || 备注` |
| `## 不同观点` | viewpoints | `- 立场 || 主张` |

### 分隔符的坑（务必读）

**分隔符是「空格 + 竖线 + 空格」**（` | ` 或 ` || ` 均可），解析时**只取前 N-1 个分隔符**，
所以右半边出现竖线也没关系。

反例：下面这行右半边是 shell 管道，**必须用分隔符把它和场景隔开**：

```
- Nginx 日志里要按状态码分组统计 | awk '{print $9}' | sort | uniq -c | sort -rn
```

解析结果：场景 = 「Nginx 日志里要按状态码分组统计」，说明 = 「awk '{print $9}' | sort | uniq -c | sort -rn」。✓

### 代码块

正文里的终端会话用 `~~~bash` 围栏（避免和内联反引号打架），也支持 ``` 围栏。
代码块会被单独切成一个 body 元素，渲染时按等宽块显示。

## 四、strict 级门禁（按 kind）

| kind | 必须满足 |
| --- | --- |
| concept | body ≥ 3 段、examples ≥ 1、viewpoints ≥ 1、resources ≥ 1 |
| essay | body ≥ 5 段（**至少一段以 **小标题** 开头**）、examples ≥ 1、resources ≥ 1 |
| case | body ≥ 2 段、examples ≥ 1、viewpoints ≥ 1 |
| book | body ≥ 3 段、quotes ≥ 1、resources ≥ 1 |
| term | body ≥ 1 段、terms ≥ 1 |
| sentence | body ≥ 2 段、terms ≥ 1 |
| script | body ≥ 3 段、examples ≥ 1 |
| formula | body ≥ 3 段、examples ≥ 1 |
| resource | body ≥ 1 段、resources ≥ 1 |

**所有 kind 通用**：

- summary ≥ 8 字
- 例子必须既有场景也有说明
- **引文必须有出处**，且**连续引号不超过 2 句**（多于 2 句必须拆条或改写）
- course-note 必须署名
- exam 必须标年份批次
- id 全局唯一

## 五、写作风格

- **中文为主**，术语首次出现给英文原文
- **每个概念配一个具体的中国式日常例子**，不要"假设有个人 A"这种空对空
- 抽象结论后面必须跟可操作的动作
- 不写正确但无用的话。写完自问：这条读完能改变什么行为？
- 引用他人课程要点要注明来源（contentKind 用 course-note + attribution）
- 引他人原文不超过 2 句，且必须有出处

## 六、自检

写完在项目根目录跑：

```bash
node scripts/build-content.mjs --check
```

输出「✅ 门禁全部通过」才算完成。报错会精确指出是哪个文件、哪条规则不过。

## 七、参考样例

- `content-src/engineering/eng-dev-undo.md` —— strict 级 concept 的标准写法
- `content-src/engineering/eng-script-awk.md` —— 含 shell 管道与代码块的标准写法
