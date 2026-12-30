# 路线台账

**[在线测算](https://damocles1-study.github.io/career-ledger/)** · [切换学制](https://damocles1-study.github.io/career-ledger/#setup) · [看职业曲线](https://damocles1-study.github.io/career-ledger/#curve) · [参数和出处](https://damocles1-study.github.io/career-ledger/#src) · [下载源码](https://github.com/Damocles1-study/career-ledger/archive/refs/heads/main.zip)

如果多读一年书，少工作的一年要多久才能补回来？选两到四种工作路线，把入职、住房和家庭支出放到同一条时间轴上比较。

[![上海大厂本科与硕士、苏州公务员本科的三条净资产曲线](docs-preview/screen.jpg)](https://damocles1-study.github.io/career-ledger/#curve)

*把鼠标移到曲线上，或在手机上按住。竖线会把三条路线对齐到同一个年龄。图中金额全部来自假设测算。*

## 把同一个选择做两遍

[打开设置](https://damocles1-study.github.io/career-ledger/#setup)，点「要不要读研」。先把「读研年限」调到 2 年，记下「本科 vs 研究生」表中的入职年龄和追平年龄。只把学制改成 3 年，再看一遍。

[![选中读研方案，三条路线的岗位、城市和学历都可以单独改](docs-preview/setup.jpg)](https://damocles1-study.github.io/career-ledger/#setup)

*职业和城市都可以换。做这次对照时先别动其他条件，才能看出那一年造成了多大影响。*

[![表格列出入职年龄、到手收入和追平本科的时间](docs-preview/degree.jpg)](https://damocles1-study.github.io/career-ledger/#degree)

*这个预设中，上海大厂硕士的入职年龄从 24 岁变成 25 岁，第一次追平本科净资产的年龄从 34 岁变成 43 岁。换一组参数，结论也会变。*

如果某年的现金跌了一截，切换到[买房](https://damocles1-study.github.io/career-ledger/#house)，再看「净资产」和「现金 + 公积金」两种口径。前者还包含房子现值减去剩余房贷。想看工资以外的取舍，可以跳到[时间成本](https://damocles1-study.github.io/career-ledger/#time)和[钱以外](https://damocles1-study.github.io/career-ledger/#soft)。

## 哪些数可以改

模型包括六组地区、11 条职业路线与本科、硕士、博士三种学历。默认值沿用 2026 年 11 月的项目口径。岗位收入、录用概率和未来情景都包含假设，不能据此推断个人薪资、录用结果或政策待遇。

[数据表](data.js)列出城市、职业和情景参数。[计算脚本](app.js)中的 `income()` 与 `simulate()` 逐年计算收入、支出和资产。无需后端，解压源码后双击 `index.html` 即可使用。项目借助 AI 开发。

## 复核学制切换

用 `python3 -m http.server 8080 --bind 127.0.0.1` 启动页面。[浏览器测试](tests/browser.cjs)在两年和三年学制间来回切换，检查复原后数值一致，并核对两条资产曲线确实不同。

在有 Node.js 和 Chrome 的独立测试副本中，可安装 `playwright` 复查交互。下面两条命令需要保持本地服务运行。

```sh
npm install --no-save --package-lock=false playwright
node tests/browser.cjs
```
