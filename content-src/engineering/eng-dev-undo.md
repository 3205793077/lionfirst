---
id: eng-dev-undo
kind: concept
subject: engineering
module: eng-dev
moduleTitle: 开发流程与版本控制
moduleKind: outline
moduleGoal: 建立一条从本地写代码到团队协作的完整工作流。
moduleOrder: 1
order: 10
title: 后悔药：restore、reset、revert、reflog
summary: 四个命令管四种后悔，选错一个可能丢工作，选对一个能救命。
difficulty: 3
minutes: 20
keywords: [git restore, git reset, git revert, git reflog, 撤销, 回退]
contentKind: original
gateLevel: strict
---

## 讲解
**先分类**：改错了还没提交 → restore；提交错了还没推 → reset；提交错了已经推 → revert。

第一种：改错了还没提交，只想把文件恢复成上次提交的样子。

~~~bash
$ echo "乱七八糟" > hello.js
$ git restore hello.js
~~~

文件立刻恢复成 HEAD 里的内容，改动没了。**注意这是不可逆的**，没有后悔药。所以养成习惯：改之前先 git diff 看一眼。

如果改动已经 add 过（进了暂存区），git restore 默认不动它，要用 --staged 先撤出暂存区：

~~~bash
$ git restore --staged hello.js
$ git restore hello.js
~~~

第二种：提交错了但还没 push。想彻底扔掉这次提交，回到之前的状态：

~~~bash
$ git reset --soft HEAD~1
~~~

三个模式区别很大：

| 模式 | 提交 | 暂存区 | 工作目录 | 用途 |
| --- | --- | --- | --- | --- |
| --soft | 撤销 | 保留 | 保留 | 想重新组织提交信息或拆分提交 |
| --mixed（默认） | 撤销 | 撤销 | 保留 | 想重新挑选要提交的内容 |
| --hard | 撤销 | 撤销 | 也撤销 | 彻底回到某个提交，工作目录里的改动全丢 |

--hard 最危险，手滑一下就没了。用之前先 git stash 存一份。

第三种：提交错了**而且已经 push 了**。这时不能用 reset（会改写公共历史），要用 revert：它创建一个**新的提交**，把改动反向撤销。

~~~bash
$ git revert 3f2a1b7
[master 8e4c2d1] Revert "初始化项目：添加 hello.js"
 1 file changed, 1 deletion(-)
~~~

最后：**reflog 是你的救命稻草**。Git 记录了 HEAD 的每一次移动，包括那些被 reset 丢掉的提交。

~~~bash
$ git reflog
8e4c2d1 HEAD@{0}: reset: moving to HEAD~1
3f2a1b7 HEAD@{1}: commit: 初始化项目：添加 hello.js
1a2b3c4 HEAD@{2}: commit: 初始提交
~~~

看到 3f2a1b7 还在，说明提交没真丢，可以救回来：

~~~bash
$ git reset --hard 3f2a1b7
~~~

## 例子
- 你 git reset --hard 之后发现工作目录里有还没提交的重要改动 | 那些改动 Git 不知道，确实找不回来。但**已提交的**内容一定能用 reflog 救回来
- 想撤销一个 merge 提交 | git revert -m 1 <merge提交>，-m 1 表示保留第一个父分支的内容

## 不同观点
- 业界共识 | 已推送的提交一律不用 reset 改写，用 revert 追加。这样历史是只增不减的，任何人都能复现
- 救命稻草的价值 | reflog 默认保留 90 天。知道怎么用它，等于给整个项目加了一层保险

## 资源
- Pro Git 第 2.6 节 | https://git-scm.com/book/zh/v2 | 撤销与恢复
- Oh Shit, Git!?! | https://ohshitgit.com/ | 各种事故的急救手册