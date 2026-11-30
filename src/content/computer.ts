import type { Subject } from './types';

/**
 * 计算机 —— 体系结构 + 算法 + 系统 + 网络 + 数据库/工程
 * 参考实现：结构与信息密度与 economics.ts 保持一致。
 */
export const computer: Subject = {
  id: 'computer',
  name: '计算机',
  shortName: '计算机',
  emoji: '💻',
  category: 'general',
  color: '#7B5CFF',
  tagline: '从硬件到网络，把计算机常识补成一套能用的心智模型',
  description:
    '面向非科班学习者的计算机通识课：先看懂一台机器如何工作，再用复杂度思维选算法，然后理解操作系统与网络的运转规则，最后落到数据库与工程实践。软考与校招常考的原理题都包含在内，但每一节都尽量用"为什么这样设计"串起来。',

  chapters: [
    {
      id: 'cs-arch',
      title: '计算机体系结构',
      goal: '看懂一台计算机从取指令到出结果的完整链路，并能解释性能差异来自哪里。',
      points: [
        {
          id: 'cs-arch-von-neumann',
          title: '冯·诺依曼结构',
          summary: '程序与数据共用同一存储器，CPU 按取指、译码、执行循环工作。',
          detail:
            '程序与数据共用同一存储器，CPU 按取指、译码、执行循环工作。\nPC 存下一条指令地址，IR 存当前指令，ALU 做算术逻辑运算。\n“存储程序”让同一套硬件跑不同程序，是通用计算机的根基。\n易错点：现代 CPU 一级缓存用改良哈佛结构，并非纯冯·诺依曼。',
          keywords: ['冯·诺依曼', '存储程序', '取指-译码-执行', 'PC/IR'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-arch-cpu',
          title: 'CPU 与指令集',
          summary: 'CPU 由运算器、控制器和寄存器组组成，ISA 是软硬件之间的契约。',
          detail:
            'CPU 由运算器、控制器和寄存器组组成，按时钟节拍执行取指、译码、执行。\nCISC（x86）指令长度不定、靠微码兼容；RISC（ARM、RISC-V）指令精简定长。\n易错点：ISA 是软硬件之间的契约，不等于芯片的具体实现，同一 ISA 可有多种实现。',
          keywords: ['ISA', 'CISC', 'RISC', '寄存器', '流水线'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-arch-storage',
          title: '存储层次',
          summary: '从寄存器到硬盘，越靠近 CPU 越快越小越贵，靠局部性串联成金字塔。',
          detail:
            '金字塔自上而下是寄存器、缓存、主存、硬盘/SSD，速度递减、容量递增。\n局部性原理是它成立的前提：时间局部性是刚访问过还会再访问，空间局部性是相邻地址会被连续访问。\n易错点：内存条断电即失，SSD 属于外存而非内存。',
          keywords: ['存储层次', '局部性原理', '主存', '外存'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-arch-cache',
          title: '缓存与缓存一致性',
          summary: 'Cache 用空间换时间，靠命中率把对慢速内存的访问挡在门外。',
          detail:
            'Cache 是位于 CPU 与主存之间的小容量高速存储器，用空间换时间。\n常见映射方式有全相联、直接映射和组相联；写策略分写直达与写回，写回性能更好但一致性更难保证。\n易错点：Cache 命中仍需若干个时钟周期，不是零成本；顺序扫描大数组会让缓存全部失效。',
          keywords: ['Cache', '命中率', '组相联', '写直达', '写回'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-arch-number',
          title: '进制与编码',
          summary: '二进制只是存储形式，十六进制是它的四位压缩，补码让减法变成加法。',
          detail:
            '二进制、八进制、十六进制是同一位串的不同写法，十六进制一位恰好对应四位二进制。\n原码、反码、补码表示有符号整数，补码把减法变成加法，负数补码等于反码加一。\n易错点：补码的最小负数没有对应正数，取反会溢出。',
          keywords: ['二进制', '十六进制', '原码/反码/补码', '溢出'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-arch-float',
          title: '浮点数与精度',
          summary: 'IEEE 754 用尾数×2^指数表示实数，0.1 因此无法被精确存储。',
          detail:
            'IEEE 754 单精度用 1 位符号、8 位指数、23 位尾数，双精度是 1+11+52。\n尾数位数有限，0.1 在二进制里是无限循环小数，存储时按就近舍入截断，累加后出现 0.1+0.2≠0.3。\n易错点：比较浮点数应设容差而不是直接用等号。',
          keywords: ['IEEE 754', '尾数', '指数', '精度', '舍入'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-arch-io',
          title: 'I/O 与中断',
          summary: '中断让 CPU 不必空等设备，DMA 把成块搬运交给硬件。',
          detail:
            '程序查询方式让 CPU 一直等设备，中断方式让设备就绪后主动发信号，CPU 才去处理数据。\nDMA 控制器直接在外设与内存之间搬运成块数据，只在开始和结束时打断 CPU，适合磁盘与网卡。\n易错点：中断处理要保存现场，开销虽小但频繁中断反而拖慢系统。',
          keywords: ['中断', 'DMA', 'I/O 方式', '设备驱动'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'cs-dsa',
      title: '数据结构与算法',
      goal: '能为常见问题选择合适的数据结构，并用复杂度说明选择理由。',
      points: [
        {
          id: 'cs-dsa-complexity',
          title: '时间与空间复杂度',
          summary: '大 O 描述规模增大时开销如何增长，O(1) 最好，O(n²) 起步就慢。',
          detail:
            '大 O 描述最坏情况下增长趋势的上界，只保留最高阶项、去掉系数。\n常见量级从优到劣：O(1)、O(log n)、O(n)、O(n log n)、O(n²)、O(2ⁿ)。\n易错点：嵌套循环的复杂度不一定相乘，break 和提前 return 都会改变实际执行次数。',
          keywords: ['大 O', '渐进复杂度', '时间复杂度', '空间复杂度'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-dsa-linear',
          title: '线性表：数组与链表',
          summary: '数组按下标 O(1) 随机访问，链表插入删除方便但查找要遍历。',
          detail:
            '顺序表元素连续存放，下标访问 O(1)，中间插入删除要搬移元素，O(n)。\n链表用指针串联节点，插入删除 O(1)，但按下标访问要遍历，O(n)。\n易错点：链表插入 O(1) 的前提是已知前驱节点，找位置本身仍是 O(n)。',
          keywords: ['数组', '链表', '顺序表', '随机访问'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-dsa-stack-queue',
          title: '栈与队列',
          summary: '栈后进先出、队列先进先出，都是限制访问顺序的线性结构。',
          detail:
            '栈只允许在一端压入弹出，数组可实现顺序栈，链表可实现链式栈。\n队列在一端入队、另一端出队，数组实现若只移动队头会浪费空间，通常改用循环队列。\n易错点：函数调用和递归靠栈保存返回地址与局部变量，递归过深会栈溢出。',
          keywords: ['栈', '队列', '循环队列', '调用栈'],
          difficulty: 1,
          minutes: 20,
        },
        {
          id: 'cs-dsa-tree-graph',
          title: '树与图',
          summary: '树是无环层级结构，二叉搜索树有序，平衡后查找稳定在 O(log n)。',
          detail:
            '二叉搜索树满足左小右大，中序遍历有序，退化成链时查找退化为 O(n)。\n平衡树（AVL、红黑树）用旋转维持高度，增删查稳定在 O(log n)，索引与集合类都靠它。\nBFS 找无权最短路是 O(V+E)，Dijkstra 求非负权最短路，Prim/Kruskal 求最小生成树。',
          keywords: ['二叉搜索树', '红黑树', 'BFS', 'Dijkstra', '最小生成树'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cs-dsa-sort',
          title: '排序算法',
          summary: '快排平均最快，归并最稳，堆排序最坏情况也有复杂度保证。',
          detail:
            '冒泡、插入、选择排序平均 O(n²)，适合小数组或基本有序的数据。\n快速排序平均 O(n log n)、原地但最坏 O(n²) 且不稳定，归并排序稳定但要额外空间。\n堆排序最坏也有 O(n log n) 保证，适合求 top-K；海量数据常用外部归并排序。',
          keywords: ['快速排序', '归并排序', '堆排序', '稳定性'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-dsa-hash',
          title: '查找与哈希表',
          summary: '哈希表平均 O(1) 查找，但依赖好的散列函数，且不保证遍历顺序。',
          detail:
            '哈希表用散列函数把键映射到桶地址，平均增删查都是 O(1)。\n冲突解决分链地址法和开放地址法，Java 的 HashMap 用链表加红黑树。\n易错点：容量太小或负载因子过高会退化，哈希表也不保证遍历顺序，要有序得用平衡树或跳表。',
          keywords: ['哈希表', '散列函数', '冲突解决', '负载因子'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-dsa-paradigm',
          title: '贪心、分治与动态规划',
          summary: '贪心每步取当前最优，分治拆独立子问题，动态规划复用重叠子问题结果。',
          detail:
            '贪心每步取当前最优，可用范围有严格前提，如活动选择、霍夫曼编码。\n分治把问题拆成独立子问题再合并，如归并排序、快速排序。\n动态规划用于子问题重叠的情况，靠状态转移方程复用结果，典型是背包和最长公共子序列。',
          keywords: ['贪心', '分治', '动态规划', '状态转移方程'],
          difficulty: 3,
          minutes: 35,
        },
      ],
    },
    {
      id: 'cs-os',
      title: '操作系统',
      goal: '理解进程、内存、文件与并发背后的机制，能解释系统为什么慢、为什么会挂。',
      points: [
        {
          id: 'cs-os-process',
          title: '进程与线程',
          summary: '进程是资源分配的单位，线程是 CPU 调度的单位。',
          detail:
            '进程拥有独立的地址空间、文件描述符等资源，是资源分配的基本单位；线程共享所属进程的地址空间和打开的文件。\n线程切换比进程切换轻，因为不用切换页表和地址空间。\n易错点：线程共享内存意味着一个线程的严重错误可能拖垮整个进程，多线程写共享数据必须加锁。',
          keywords: ['进程', '线程', '地址空间', '上下文切换'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-os-schedule',
          title: 'CPU 调度算法',
          summary: '调度要在响应时间、吞吐量和公平性之间取舍。',
          detail:
            '先来先服务简单但对短作业不利；时间片轮转响应快，但切换本身有开销。\n优先级调度按优先级分配 CPU，需要防止低优先级任务饿死，可引入老化机制。\n多级反馈队列按交互型、批处理型分类调度，是通用操作系统常用的折中方案。',
          keywords: ['时间片', '优先级调度', '多级反馈队列', '饥饿'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-os-memory',
          title: '内存管理',
          summary: '虚拟内存靠分页把虚拟地址翻译成物理地址，缺页时才从磁盘换入。',
          detail:
            '虚拟内存给每个进程一整块连续地址空间，页表把虚拟页号映射到物理页框。\n分页按固定大小切分，外部碎片基本消除但有内部碎片；分段按逻辑模块切分，长度可变。\n访问不在内存的页会触发缺页中断，由操作系统从磁盘换入，所以程序可以大于物理内存。',
          keywords: ['虚拟内存', '页表', '缺页中断', '分页', '分段'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-os-file',
          title: '文件系统',
          summary: '文件系统的核心是把文件名映射到磁盘数据块，inode 是关键结构。',
          detail:
            '文件是带名字的一组数据，目录是树形的命名空间，用来组织文件并支持按名查找。\n磁盘按块分配文件，常见结构有 FAT 位图和 inode，inode 记录文件属性与数据块位置。\n易错点：删除文件通常只是删除目录项或标记 inode 空闲，数据块仍留在磁盘上，所以数据往往还能恢复。',
          keywords: ['文件系统', 'inode', '目录树', '数据块'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-os-concurrency',
          title: '并发与死锁',
          summary: '死锁需要互斥、请求并保持、不可剥夺、循环等待四个条件同时成立。',
          detail:
            '死锁四个必要条件：互斥、请求并保持、不可剥夺、循环等待，破坏任意一个即可预防。\n解决思路分预防、避免、检测与恢复四类；银行家算法属于避免，用安全序列判断能否分配。\n实际系统更多依赖超时、信号量和加锁顺序约定来规避死锁。',
          keywords: ['死锁', '四条件', '银行家算法', '信号量', '互斥锁'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'cs-os-virtual',
          title: '虚拟化与容器',
          summary: '虚拟机虚拟的是硬件，容器共享内核，靠命名空间与 cgroup 做隔离。',
          detail:
            '虚拟机通过 Hypervisor 把物理硬件抽象成多台虚拟机，隔离强但开销大、启动慢。\n容器共享宿主机内核，用命名空间做视图隔离、用 cgroup 做资源限制，打包快、开销小但隔离弱于虚拟机。\n易错点：Docker 不是虚拟机，它不含完整操作系统内核，内核仍由宿主机提供。',
          keywords: ['虚拟化', 'Hypervisor', '容器', '命名空间', 'cgroup'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-os-syscall',
          title: '系统调用与用户态',
          summary: '用户程序不能直接操作硬件，必须通过系统调用请求内核服务。',
          detail:
            '系统调用是用户态进入内核态的入口，由陷入指令触发，切换时保存恢复现场并做权限检查。\nread、write 是系统调用的包装，而 sprintf 这类纯计算库函数不需要进内核。\n易错点：函数调用不切换特权级，系统调用一定会切换，两者是不同的概念。',
          keywords: ['系统调用', '用户态/内核态', '陷入指令', '库函数'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'cs-net',
      title: '计算机网络',
      goal: '能从分层视角解释一次请求的完整过程，并独立定位常见网络故障。',
      points: [
        {
          id: 'cs-net-layer',
          title: '分层模型与封装',
          summary: 'OSI 七层与 TCP/IP 四层，封装与分用让每层只操心自己的协议。',
          detail:
            'OSI 七层是物理、数据链路、网络、传输、会话、表示、应用，TCP/IP 通常折成四层。\n发送方自上而下封装加首部，接收方自下而上分用逐层拆解。\n易错点：分层是职责划分而非实现方式，TCP、IP、HTTP 可以写在一台机器上，但逻辑职责依然分明。',
          keywords: ['OSI', 'TCP/IP', '封装', '分用'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-net-ip',
          title: 'IP 地址与子网',
          summary: 'IPv4 是 32 位地址，子网掩码区分网络号与主机号。',
          detail:
            'IPv4 是 32 位地址，写成点分十进制，子网掩码区分网络号和主机号。\n路由核心是最长前缀匹配：路由器把掩码从长到短比对，选最精确的一条。\n易错点：私网地址段是 10.x、172.16-31.x、192.168.x，NAT 靠转换地址复用公网 IP。',
          keywords: ['IPv4', '子网掩码', 'CIDR', '最长前缀匹配', 'NAT'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-net-tcp',
          title: 'TCP 与 UDP',
          summary: 'TCP 面向连接、可靠、按序，三次握手建立连接，四次挥手关闭。',
          detail:
            '三次握手：客户端发 SYN，服务器回 SYN+ACK，客户端再发 ACK，确认双方收发能力正常。\n四次挥手源于全双工，两方向分别关闭；主动关闭方要等 TIME_WAIT 结束才释放端口。\nUDP 不保证送达，适合 DNS 与实时音视频；TCP 用滑动窗口和重传保证可靠有序。',
          keywords: ['三次握手', '四次挥手', 'TIME_WAIT', '滑动窗口', '拥塞控制'],
          difficulty: 2,
          minutes: 35,
        },
        {
          id: 'cs-net-http',
          title: 'HTTP 与 HTTPS',
          summary: 'HTTP 是应用层无状态协议，HTTPS 是 HTTP 跑在 TLS 之上。',
          detail:
            'HTTP 是应用层无状态协议，每个请求独立，靠 Cookie、Session 或 Token 维持会话状态。\nHTTPS 即 HTTP 跑在 TLS 上：非对称加密交换密钥，再用对称加密传输数据。\n易错点：HTTP/2 在一个 TCP 连接上多路复用请求，但仍是明文，需配 HTTPS 才安全。',
          keywords: ['HTTP', 'HTTPS', 'TLS', '状态码', 'Cookie'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-net-dns',
          title: 'DNS 解析',
          summary: 'DNS 把域名翻译成 IP，递归解析器缓存结果，TTL 决定缓存时长。',
          detail:
            'DNS 是把域名翻译成 IP 的分布式数据库，客户端一般先问本地递归解析器，由它代查并缓存。\n记录类型里 A 记录给 IPv4、AAAA 给 IPv6、CNAME 做别名、MX 指向邮件服务器。\n易错点：DNS 默认走 UDP 53 端口，响应过大时改用 TCP，且 DNS 本身不加密。',
          keywords: ['DNS', 'A/AAAA 记录', 'CNAME', '递归解析器', 'TTL'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-net-load',
          title: '负载均衡',
          summary: '负载均衡把流量分摊到多台后端，四层看端口、七层看 URL。',
          detail:
            '负载均衡解决单点故障与横向扩展：四层只解析到传输层按 IP+端口分流，七层解析到应用层可按域名、URL 路由。\n算法有轮询、加权轮询、最少连接和一致性哈希，会话需要粘性时用后者。\n易错点：健康检查与故障摘除是容错关键，节点挂掉必须尽快移出转发列表。',
          keywords: ['四层/七层', '轮询', '一致性哈希', '健康检查'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-net-debug',
          title: '网络排障与抓包',
          summary: '先 ping 判断可达，再用 traceroute 看路径，最后抓包定位协议层问题。',
          detail:
            '分层排障：ping 测可达性，traceroute 看丢包在哪一跳，nc 测端口，curl 看应用层响应。\n抓包是最可靠的一步，能看到真实的 TCP 三次握手、重传和异常状态码。\n易错点：ping 通只说明网络层可达，服务只监听 127.0.0.1 时外网依然连不上。',
          keywords: ['ping', 'traceroute', 'tcpdump', 'Wireshark', '排障'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
    {
      id: 'cs-dbse',
      title: '数据库与软件工程',
      goal: '能设计一张规范的业务表，写出带索引的查询，并按工程规范协作交付。',
      points: [
        {
          id: 'cs-db-relation',
          title: '关系模型与范式',
          summary: '关系模型用表表示实体、主外键表示联系，范式用来消除冗余与更新异常。',
          detail:
            '关系模型用表、行、列组织数据，主键唯一标识一行，外键引用另一张表的主键。\n第一范式要求属性不可再分，第二、三范式逐步消除非主属性对码的部分依赖和传递依赖。\n易错点：范式越高查询越容易但表越碎，工程上常适度反范式，用冗余换读性能。',
          keywords: ['关系模型', '主键/外键', '第一/第二/第三范式', '冗余'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-db-sql',
          title: 'SQL 与查询优化',
          summary: 'SQL 声明式描述要什么，优化器决定怎么执行，执行计划决定快慢。',
          detail:
            'SQL 是声明式语言：你说“要什么”，优化器决定“怎么取”，执行计划体现实际代价。\n先用 EXPLAIN 看执行计划，重点看是否全表扫描、索引有没有命中、估算行数与真实行数差距。\n易错点：SELECT * 让优化器难以选索引，也让网络传输变大，列表页只查需要的列。',
          keywords: ['SQL', 'EXPLAIN', '执行计划', '全表扫描', '优化器'],
          difficulty: 2,
          minutes: 30,
        },
        {
          id: 'cs-db-index',
          title: '索引与 B+ 树',
          summary: 'B+ 树多路平衡、叶子串成链表，天生适合范围查询。',
          detail:
            'B+ 树是非叶节点只存键的多路平衡树，扇出大所以树矮，叶子串成有序链表，范围查询只需顺序扫叶子。\n聚簇索引决定数据行的物理顺序，二级索引叶子存主键值，回表要多查一次。\n易错点：索引加速查询却拖慢写入；区分度低的列建索引效果差。',
          keywords: ['B+ 树', '聚簇索引', '回表', '最左前缀', '写入代价'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'cs-db-tx',
          title: '事务与 ACID',
          summary: '事务把多条操作绑成整体，靠日志与并发控制保证原子、隔离、持久。',
          detail:
            'ACID 指原子性、一致性、隔离性、持久性：全成或全败、满足约束、并发互不干扰、提交不丢。\n实现靠 WAL 预写日志，先写日志再改数据，崩溃后可重做或回滚；MVCC 用多版本让读不阻塞写。\n易错点：隔离级别越高并发越低，MySQL 默认 RR 仍可能幻读。',
          keywords: ['ACID', 'WAL', 'MVCC', '隔离级别', '回滚'],
          difficulty: 3,
          minutes: 30,
        },
        {
          id: 'cs-se-vcs',
          title: '版本控制与 Git',
          summary: 'Git 存的是快照而非差异，提交、分支、合并构成协作主线。',
          detail:
            'Git 是分布式版本控制，每个克隆都有完整历史，提交记录的是文件快照而非差异。\n分支只是指向某个提交的轻量指针，切分支几乎零成本，合并通过三方合并完成。\n易错点：提交历史应小而聚焦，别把“改格式”和“改逻辑”混在同一次提交里。',
          keywords: ['Git', '提交', '分支', '合并冲突', '快照'],
          difficulty: 1,
          minutes: 25,
        },
        {
          id: 'cs-se-test',
          title: '测试策略',
          summary: '测试按粒度分单元、集成、端到端，越靠下反馈越快、定位越准。',
          detail:
            '单元测试针对最小可测单元，运行快、定位准；集成测试验证模块间接口；端到端测试贴近真实用户但慢且脆。\n测试金字塔建议单元测试数量最多、端到端最少，比例比“冰淇淋锥”更健康。\n易错点：测试无法替代设计，代码结构差时再多测试也难以维护。',
          keywords: ['单元测试', '集成测试', '端到端测试', '测试金字塔', '覆盖率'],
          difficulty: 2,
          minutes: 25,
        },
        {
          id: 'cs-se-pattern',
          title: '设计模式与架构',
          summary: '设计模式是可复用的解法模板，单例、工厂、观察者最常被问到。',
          detail:
            'GoF 的 23 个设计模式分创建型、结构型、行为型三类，是面向对象设计的解法模板。\n单例保证类只有一个实例，工厂模式把创建过程交给子类，观察者定义一对多的通知机制。\n易错点：模式是沟通词汇表而非必须照搬的类图，简单问题套模式反而更复杂。',
          keywords: ['设计模式', '单例', '工厂模式', '观察者', '分层架构'],
          difficulty: 2,
          minutes: 25,
        },
      ],
    },
  ],

  path: [
    {
      id: 'cs-p1',
      title: '第 1 阶段 · 看懂一台计算机',
      durationWeeks: 1,
      focus: ['冯·诺依曼结构', 'CPU 与指令集', '存储层次与缓存'],
      chapterIds: ['cs-arch'],
      milestone:
        '能画出"按下键盘到屏幕出字"的完整链路图，并说清 CPU、内存、硬盘各自负责什么、数据在哪一层被搬运。',
      tasks: [
        '通读体系结构章节全部知识点，整理一页"存储金字塔 + 指令周期"手绘图',
        '查一次 CPU 的主频、缓存容量与指令集，把数据填进上面的金字塔图',
        '读完《深入理解计算机系统》第 1、2 章的要点，记录三个此前没想通的问题',
      ],
    },
    {
      id: 'cs-p2',
      title: '第 2 阶段 · 算法思维落地',
      durationWeeks: 1,
      focus: ['复杂度分析', '线性结构与树', '排序查找与算法范式'],
      chapterIds: ['cs-dsa'],
      milestone:
        '拿到"处理 100 万条记录并找出 Top 10 高频项"的需求，能在数组、哈希表、堆三种方案里说出选择理由与复杂度。',
      tasks: [
        '手写二分查找、快速排序、堆排序三种代码，并标注各自最坏复杂度',
        '为"统计词频并输出 Top 10"设计两种方案，写出时间与空间复杂度对比',
        '完成数据结构章节全部题目，把错题按"复杂度算错/概念混淆"分类整理',
      ],
    },
    {
      id: 'cs-p3',
      title: '第 3 阶段 · 系统与网络直觉',
      durationWeeks: 1,
      focus: ['进程线程与调度', '内存与文件系统', 'TCP/IP 与 HTTP'],
      chapterIds: ['cs-os', 'cs-net'],
      milestone:
        '能完整讲清一次 HTTPS 请求从输入网址到页面出图的每一步，并指明每一步发生在哪台机器的哪个组件里。',
      tasks: [
        '在本地用 curl、ping、traceroute 观察一次真实请求，把输出对照知识点逐条解释',
        '抓一次 TCP 三次握手与四次挥手的数据包，在图上标出 SYN、ACK、FIN',
        '画出从进程创建、线程调度到缺页换入磁盘的完整链路，并解释各步骤的触发条件',
      ],
    },
    {
      id: 'cs-p4',
      title: '第 4 阶段 · 数据与工程闭环',
      durationWeeks: 1,
      focus: ['关系模型与范式', '索引与事务', '版本控制与测试'],
      chapterIds: ['cs-dbse'],
      milestone:
        '能为一个"用户下单"业务设计满足第三范式的三张表，写出带索引的查询 SQL，并说明事务隔离级别该选哪一档。',
      tasks: [
        '用第三范式设计用户、商品、订单三张表，并指出主外键与索引选择',
        '在本地数据库建表写入数据，用 EXPLAIN 对比加索引前后的执行计划',
        '给一次转账操作写出事务边界，解释在 RR 隔离级别下可能出现哪些并发问题',
      ],
    },
  ],

  plan: [
    {
      week: 1,
      theme: '硬件打底：从冯·诺依曼到缓存',
      days: [
        [
          {
            title: '冯·诺依曼结构与取指执行周期',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 30,
            kind: 'read',
          },
          {
            title: 'CPU 组成与 CISC/RISC 对比',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '存储层次与局部性原理',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 30,
            kind: 'read',
          },
          {
            title: 'Cache 映射方式与写策略',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '进制转换与补码运算',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 25,
            kind: 'read',
          },
          {
            title: 'IEEE 754 与浮点精度陷阱',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '中断方式与 DMA',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '体系结构题目 8 道',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 25,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '手绘"按键到屏幕"工作流程图',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '读《深入理解计算机系统》第 1、2 章要点',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '周测：体系结构全章 10 题',
            subjectId: 'computer',
            chapterId: 'cs-arch',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 2,
      theme: '算法与数据结构：把复杂度算清楚',
      days: [
        [
          {
            title: '大 O 记法与常见量级',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '数组与链表的取舍',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '栈、队列与循环队列',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 20,
            kind: 'read',
          },
          {
            title: '二叉搜索树与图遍历',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '排序算法对比与稳定性',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '哈希表与冲突解决',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '贪心、分治与动态规划',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 30,
            kind: 'read',
          },
        ],
        [
          {
            title: '数据结构章节题目 10 道',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '手写二分查找与堆排序并标注复杂度',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '周测：数据结构全章 12 题',
            subjectId: 'computer',
            chapterId: 'cs-dsa',
            minutes: 35,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 3,
      theme: '系统与网络：从进程到一次 HTTPS 请求',
      days: [
        [
          {
            title: '进程与线程的差别',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 25,
            kind: 'read',
          },
          {
            title: 'CPU 调度算法',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '虚拟内存与缺页中断',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '文件系统与 inode',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '死锁四条件与避免策略',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '虚拟机、容器与系统调用',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 20,
            kind: 'read',
          },
        ],
        [
          {
            title: '网络分层模型与 IP 子网',
            subjectId: 'computer',
            chapterId: 'cs-net',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: 'TCP 三次握手与拥塞控制',
            subjectId: 'computer',
            chapterId: 'cs-net',
            minutes: 30,
            kind: 'read',
          },
          {
            title: 'HTTP、HTTPS 与 TLS',
            subjectId: 'computer',
            chapterId: 'cs-net',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: 'DNS 解析与负载均衡',
            subjectId: 'computer',
            chapterId: 'cs-net',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '系统与网络题目 10 道',
            subjectId: 'computer',
            chapterId: 'cs-os',
            minutes: 30,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '周测：操作系统 + 网络 12 题',
            subjectId: 'computer',
            minutes: 40,
            kind: 'exam',
          },
        ],
      ],
    },
    {
      week: 4,
      theme: '数据库与工程：把系统真正落地',
      days: [
        [
          {
            title: '关系模型与三大范式',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 25,
            kind: 'read',
          },
          {
            title: 'SQL 写法与 EXPLAIN 执行计划',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: 'B+ 树索引与回表',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 30,
            kind: 'read',
          },
          {
            title: '事务 ACID 与隔离级别',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: 'Git 分支模型与冲突处理',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 25,
            kind: 'read',
          },
          {
            title: '测试金字塔与设计模式',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 25,
            kind: 'read',
          },
        ],
        [
          {
            title: '设计一个订单库：表结构 + 索引',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '计算机全站题目 15 道',
            subjectId: 'computer',
            chapterId: 'cs-dbse',
            minutes: 35,
            kind: 'quiz',
          },
        ],
        [
          {
            title: '手绘一次 HTTPS 请求的完整时序',
            subjectId: 'computer',
            chapterId: 'cs-net',
            minutes: 40,
            kind: 'review',
          },
        ],
        [
          {
            title: '结营测试：计算机全站 20 题',
            subjectId: 'computer',
            minutes: 45,
            kind: 'exam',
          },
        ],
      ],
    },
  ],

  questions: [
    {
      id: 'cs-q1',
      type: 'single',
      question: '冯·诺依曼体系中，程序指令和数据在内存中的存放方式是：',
      options: [
        '分别存放在两个互相独立的存储器中',
        '存放在同一个存储器中，按地址访问',
        '全部缓存在 CPU 内部寄存器中',
        '存放在外存中，由 CPU 直接读写',
      ],
      answer: 'B',
      analysis:
        '冯·诺依曼结构的核心是"存储程序"：指令和数据以同等地位存放在同一存储器里，共享一套地址空间，由 PC 依次取出执行。分成两个存储器是哈佛结构；外存不能被 CPU 直接寻址，必须先调入内存。',
      difficulty: 1,
      source: '体系结构基础题',
    },
    {
      id: 'cs-q2',
      type: 'single',
      question: '下列存储器中，断电后数据会立即丢失的是：',
      options: ['机械硬盘', 'SSD 固态硬盘', 'DRAM 内存条', 'U 盘'],
      answer: 'C',
      analysis:
        'DRAM 内存靠电容存储电荷，需要持续供电刷新，因此属于易失性存储器，断电即丢。硬盘、SSD、U 盘都是非易失性存储器，断电后数据仍在。',
      difficulty: 1,
      source: '存储层次题',
    },
    {
      id: 'cs-q3',
      type: 'multi',
      question: '关于 Cache（高速缓存），下列说法正确的有：',
      options: [
        'Cache 本质是用空间换时间',
        '直接映射比组相联的冲突失效概率更高',
        '写回策略需要写缓冲区配合才能保证一致性',
        'Cache 命中时不消耗任何时钟周期',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        'Cache 用容量换速度减少对慢速内存的访问；直接映射中不同地址只能映射到同一行，冲突失效明显多于组相联；写回策略先写缓存、由硬件择机写回内存，必须有写缓冲区（写缓冲）配合处理突发写入。Cache 命中仍有命中检测与访存的时钟开销，并非零成本。',
      difficulty: 2,
      source: '缓存机制辨析',
    },
    {
      id: 'cs-q4',
      type: 'judge',
      question: '十进制小数 0.1 在计算机中可以被精确表示和存储。',
      answer: 'false',
      analysis:
        '错误。0.1 在二进制中是无限循环小数，而浮点数的尾数位数有限，只能按就近舍入截断存储，因此累加后会出现 0.1 + 0.2 ≠ 0.3 这类现象。',
      difficulty: 1,
      source: '浮点数概念辨析',
    },
    {
      id: 'cs-q5',
      type: 'single',
      question: '下列排序算法中，平均复杂度与最坏复杂度都是 O(n log n)，且是稳定排序的是：',
      options: ['冒泡排序', '快速排序', '归并排序', '堆排序'],
      answer: 'C',
      analysis:
        '归并排序无论最好、最坏还是平均都是 O(n log n)，且相等元素相对次序不变，因此稳定。快速排序平均 O(n log n) 但最坏退化为 O(n²) 且不稳定；堆排序最坏有 O(n log n) 保证但不稳定；冒泡排序平均 O(n²)。',
      difficulty: 2,
      source: '排序算法题',
    },
    {
      id: 'cs-q6',
      type: 'multi',
      question: '关于算法复杂度分析，下列说法正确的有：',
      options: [
        'O(n log n) 的算法在数据规模大时优于 O(n²)',
        '大 O 记号只保留最高阶项并去掉系数',
        '递归深度会影响算法的空间复杂度',
        '哈希表查找的最坏情况复杂度是 O(1)',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '大 O 描述增长趋势的上界，保留最高阶项即可；递归每层都要占用栈帧空间，深度即影响空间复杂度；哈希表平均是 O(1)，但当大量键冲突到同一桶时最坏会退化为 O(n)，所以"最坏是 O(1)"不成立。',
      difficulty: 2,
      source: '复杂度分析题',
    },
    {
      id: 'cs-q7',
      type: 'single',
      question: '关于进程与线程，下列表述正确的是：',
      options: [
        '线程拥有完全独立的地址空间',
        '线程是操作系统进行资源分配的基本单位',
        '进程是资源分配的基本单位，线程是 CPU 调度的基本单位',
        '同一进程内的线程必须串行执行',
      ],
      answer: 'C',
      analysis:
        '进程拥有独立的地址空间、文件描述符等资源，是资源分配单位；线程共享所属进程的地址空间，是 CPU 调度的基本单位。同一进程内的多个线程可以并发（并行）执行，这正是多线程编程的基础。',
      difficulty: 1,
      source: '进程线程辨析',
    },
    {
      id: 'cs-q8',
      type: 'multi',
      question: '下列属于死锁产生的必要条件的有：',
      options: ['互斥条件', '请求并保持条件', '不可剥夺条件', '循环等待条件', '系统资源充足'],
      answer: ['A', 'B', 'C', 'D'],
      analysis:
        '死锁四个必要条件必须同时成立：互斥、请求并保持、不可剥夺、循环等待，破坏任意一个即可预防。资源充足恰恰是死锁不发生的原因，不属于必要条件。',
      difficulty: 2,
      source: '死锁机制题',
    },
    {
      id: 'cs-q9',
      type: 'judge',
      question: '虚拟内存允许程序使用的地址空间大于物理内存，缺失的页面在需要时才从磁盘换入内存。',
      answer: 'true',
      analysis:
        '正确。操作系统用页表把虚拟地址映射到物理页框，访问不在内存中的页会触发缺页中断，由系统从外存调入相应页面，这正是"程序比内存大也能运行"的原因。',
      difficulty: 1,
      source: '内存管理题',
    },
    {
      id: 'cs-q10',
      type: 'judge',
      question: 'TCP 建立连接时第三次握手可以省略，因为前两个报文已经确认了双方的收发能力。',
      answer: 'false',
      analysis:
        '错误。第三个 ACK 让服务器确认自己的 SYN+ACK 已被客户端收到，并避免失效的历史连接请求让服务器白白分配资源、进入半连接队列等待。省略第三次握手无法保证连接双方状态一致。',
      difficulty: 2,
      source: 'TCP 握手辨析',
    },
    {
      id: 'cs-q11',
      type: 'single',
      question: 'HTTPS 相比 HTTP 的关键区别在于：',
      options: [
        'HTTP/2 必须搭配 HTTPS 才能使用',
        '在 HTTP 之下加入 TLS，提供加密传输与服务器身份认证',
        '使用 HTTPS 后页面加载速度一定更快',
        'HTTPS 无法配合 CDN 加速',
      ],
      answer: 'B',
      analysis:
        'HTTPS = HTTP + TLS，通过非对称加密协商会话密钥，再用对称加密传输数据，同时验证服务器身份，防止窃听与篡改。HTTP/2 可以配合明文 HTTP 使用（h2c），CDN 同样支持 HTTPS，加密本身还会带来少量额外开销。',
      difficulty: 1,
      source: 'HTTP 与 HTTPS',
    },
    {
      id: 'cs-q12',
      type: 'multi',
      question: '关于 DNS 解析，下列说法正确的有：',
      options: [
        'DNS 查询默认使用 UDP 的 53 端口',
        'A 记录把域名指向 IPv4 地址',
        'CNAME 记录用于给域名设置别名',
        'DNS 协议自身对传输内容做了加密',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        'DNS 默认走 UDP 53，响应报文超过限制时会改用 TCP；A 记录对应 IPv4，AAAA 对应 IPv6，CNAME 用于别名，MX 指向邮件服务器。DNS 本身是明文传输，历史上存在 DNS 劫持与投毒风险，加密要靠 DoH/DoT 等扩展方案。',
      difficulty: 2,
      source: 'DNS 原理题',
    },
    {
      id: 'cs-q13',
      type: 'single',
      question: '需要把不同域名转发到不同后端集群，按域名做路由，这属于：',
      options: ['四层负载均衡', '七层负载均衡', 'DNS 轮询', 'NAT 转换'],
      answer: 'B',
      analysis:
        '四层（L4）负载均衡只解析到传输层，按 IP 加端口转发，不理解应用内容；七层（L7）能解析 HTTP 层，可按域名、URL 路径、Header 字段做精细路由。DNS 轮询在 DNS 层面分流，粒度粗且不感知后端健康状态。',
      difficulty: 2,
      source: '负载均衡题',
    },
    {
      id: 'cs-q14',
      type: 'single',
      question: '两个并发事务同时修改同一行数据，彼此看不到对方修改的中间结果，这体现了 ACID 中的：',
      options: ['原子性', '一致性', '隔离性', '持久性'],
      answer: 'C',
      analysis:
        '事务之间互不可见对方的中间状态，这是隔离性（Isolation）的含义。原子性指操作不可分割地全成或全败，一致性指事务前后都满足完整性约束，持久性指提交后结果不会因为故障丢失。',
      difficulty: 2,
      source: '事务 ACID 题',
    },
    {
      id: 'cs-q15',
      type: 'multi',
      question: '关于数据库索引，下列说法正确的有：',
      options: [
        '索引能加速查询，但会增加插入、更新、删除的维护开销',
        'B+ 树是数据库中最常用的索引结构',
        '聚簇索引决定数据行的物理存储顺序',
        '索引越多，数据库整体性能一定越好',
      ],
      answer: ['A', 'B', 'C'],
      analysis:
        '每次增删改都要同步维护索引，索引越多写放大越明显，因此索引不是越多越好，要结合区分度与查询场景取舍。B+ 树扇出大、树高低、叶子串成链表，兼顾等值与范围查询，是主流索引结构；聚簇索引中数据行本身就按索引顺序存放。',
      difficulty: 3,
      source: '索引原理题',
    },
    {
      id: 'cs-q16',
      type: 'judge',
      question: 'Git 是分布式版本控制系统，任何一个克隆下来的仓库都包含完整的提交历史。',
      answer: 'true',
      analysis:
        '正确。Git 每次克隆都会把整个仓库的历史对象复制到本地，因此本地可以独立完成提交、分支、合并等操作，不依赖中心服务器；这与只存差异的集中式系统有本质区别。',
      difficulty: 1,
      source: '版本控制题',
    },
    {
      id: 'cs-q17',
      type: 'single',
      question: '一个项目既要保证质量又想维持迭代速度，最合理的测试策略是：',
      options: [
        '大量编写端到端测试，尽量少写单元测试',
        '以单元测试为主，配合少量集成与端到端测试兜底',
        '完全依赖人工测试，不写自动化测试',
        '只写集成测试，单元测试没有价值',
      ],
      answer: 'B',
      analysis:
        '单元测试运行快、定位准，应当占主体；集成测试验证模块间接口；端到端测试贴近真实场景但慢且容易因外部依赖波动而失败，应只覆盖关键主流程。整体呈上窄下宽的测试金字塔，比"冰淇淋锥"更健康。',
      difficulty: 2,
      source: '测试策略题',
    },
    {
      id: 'cs-q18',
      type: 'single',
      question: '下列属于创建型设计模式的是：',
      options: ['观察者模式', '工厂方法模式', '策略模式', '迭代器模式'],
      answer: 'B',
      analysis:
        'GoF 的 23 个设计模式分三类：创建型（工厂方法、抽象工厂、建造者、原型、单例）、结构型（适配器、装饰器、代理、组合等）、行为型（观察者、策略、迭代器、状态等）。本题四个选项中只有工厂方法属于创建型。',
      difficulty: 1,
      source: '设计模式题',
    },
  ],
};
