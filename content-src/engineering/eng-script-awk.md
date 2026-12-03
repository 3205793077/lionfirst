---
id: eng-script-awk
kind: concept
subject: engineering
module: eng-script
moduleTitle: 脚本与自动化
moduleKind: outline
moduleGoal: 用一段脚本把手工重复的活变成一条命令。
moduleOrder: 4
order: 8
title: awk 精讲：按列取字段
summary: awk 是按列处理的语言，$1 是第一列，$0 是整行，-F 指定分隔符。
difficulty: 3
minutes: 18
keywords: [awk, 字段, 列, 分隔符, FS, 统计]
contentKind: original
gateLevel: strict
---

## 讲解
grep 筛行、sed 改行，**awk 负责按结构取东西**。它是三个里唯一的编程语言，能写条件、能循环、能算数。

基本结构是 `awk '模式 { 动作 }' 文件`。默认按空白分列：

~~~bash
$ echo "张三 85 数学" | awk '{print $1}'
张三
$ echo "张三 85 数学" | awk '{print $2}'
85
$ echo "张三 85 数学" | awk '{print $1, $3}'
张三 数学
~~~

`$1` 是第一列，`$0` 是整行，`$NF` 是最后一列。

指定分隔符用 -F：

~~~bash
$ echo "2026-12-02 10:23:11 ERROR 连接池耗尽" | awk -F' ' '{print $1, $3}'
2026-12-02 ERROR
~~~

逗号分隔的 CSV：

~~~bash
$ echo "name,age,city" | awk -F',' 'NR>1 {print $1, $3}'
~~~

**统计每个值出现多少次**，这是 awk 最经典的应用：

~~~bash
$ awk '{print $3}' access.log | sort | uniq -c | sort -rn | head -5
  1203 GET
   891 POST
   404 DELETE
~~~

（uniq -c 就是数个数，但要先排序才准。awk 也可以自己数：awk '{count[$3]++} END {for (k in count) print count[k], k}'。）

加条件：

~~~bash
$ awk '$3 == "ERROR" {print $0}' app.log
$ awk '$2 > 100 {total += $2} END {print total}' numbers.txt
~~~

**awk 内置的变量**：NF 是列数，NR 是行号，FS 是输入分隔符，OFS 是输出分隔符。

一个完整的小例子——统计每个状态码出现了多少次，并只显示前 3：

~~~bash
$ awk '{count[$9]++} END {for (code in count) print code, count[code]}' access.log | sort -k2 -rn | head -3
200 15234
404  892
301  431
~~~

## 例子
- Nginx 日志里要按状态码分组统计 | awk '{print $9}' | sort | uniq -c | sort -rn，一行搞定
- 要算一列数字的总和和平均值 | awk '{s += $1; n++} END {print s, s/n}' data.txt
- CSV 里要按第三列排序后输出 | awk -F',' 'NR==1 || $3>100' 之类的组合，或者直接 sort -t',' -k3

## 不同观点
- 为什么 awk 值得学 | 它在几乎所有类 Unix 系统上都自带，处理结构化文本的能力远超 grep/sed 组合，而且不用装任何东西
- 什么时候该换 Python | 需要处理 JSON、复杂多行记录、或者要做字符串处理时，awk 会很吃力——awk 的字符串处理能力相当弱

## 资源
- GNU Awk 用户指南 | https://www.gnu.org/software/gawk/manual/gawk.html | 权威参考
- The Missing Semester · 数据处理 | https://missing.csail.mit.edu/ | MIT 课程，awk 与 sed 讲得清楚