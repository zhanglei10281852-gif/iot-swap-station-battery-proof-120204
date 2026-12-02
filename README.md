# 换电柜的候温电池分配与交还实物闭环

用于核对换电柜触点、BMS 绑定以及共享温控舱的当班设备记录。 设备、标识和数值均为本地联调用的合成资料。

## 环境与联调

需要 Node.js 22.23.4 至 24.x 及自带的 npm，仅使用 Node.js 标准库。运行 `npm ci --offline --ignore-scripts --no-audit --no-fund` 准备环境，运行 `npm test` 核对资料的关联、时序和本机设备传输。

`tools/device-link.mjs` 提供一个可独立启动和退出的设备连接。它接受一个本机监听端口作为唯一参数，从标准输入发送 UTF-8 数据，接收到的数据写到标准输出。联调帧每行一个 JSON 对象，设备 ID、时间或代次由各类观测记录带入。同一设备换次连接后可用新的进程送报文。设备连接只面向回环地址。

## 资料

`fixtures/cabinet.json`、`fixtures/counter.json`、`fixtures/transfer-chain.json`。

柜位 n1、s1 走触点协议，n2、n3 走 BMS 绑定协议。柜控序号按柜位产生；触点流里 opened 不带包号，closed 含该次读到的铭牌。thermometers 里的时间为站钟相对秒，同一序列按采集时间排列。watch 里 seenAt 是站控收到人工复核记录的时间，effectiveAt 是实际发生的时间，isolate-cell 的 reducedDuctSlots 指风道降至的可并行舱数。资料里的还入票号只用于把一次实物观测关联到当班业务。

transfer-chain.json 记录三站、车格和包的交割。探头 pack 可归到具体包芯，case 只观测运输格。seal、box、pack 是不同读头的标识。seenAt 指接收时刻，实际发生时间用 eventAt。
