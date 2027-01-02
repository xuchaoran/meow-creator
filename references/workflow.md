# 离线工作流

## 选择正式版 SDK

Meow 1.1.1（构建 3）和 1.1.0（构建 2）内置 SDK 7，支持全部模板，包括五个 [companion 原型](companion.md)。Meow 1.0.0（构建 1）内置 SDK 6，支持此前的模板。早期的 R3 版可能使用相同版本号。先运行 `list` 确认所需模板，使用 `new` 生成草稿，再用 `validate` 核对 `version`、`build` 与 `sdk` 的组合。各版均须返回 `petFormat="1.0"` 和 `importRoundTrip=true`。验证旧文件时仅在内存中转换。新文件和导出文件使用 [1.0 结构](pet-format.md)。

macOS 和 Windows 使用相同的角色定义。传递 `.meow` 文件前，请确认接收方的 SDK 支持相应模板。两边的个人角色库独立。验收报告只用于生成它的那套 App、SDK、文件和渲染环境。不要跨平台照搬报告或审批结论。预览网页含角色数据，请妥善保管。

### Windows

在可写的空白目录中运行 PowerShell。安装 Meow 与 Node.js 22。将 `$tool` 改为本机 Skill 脚本的绝对路径。如安装位置不同，再调整 `$exe`。此入口直接调用指定的 `Meow.exe`，不会搜索软件、读取环境变量选择 App、经过命令解释器执行角色内容或下载依赖。使用本机 SDK 和自检表无需额外的 Node 包。请逐条执行，任一命令失败就先检查原因。

```powershell
$tool = 'C:\Tools\meow-creator\scripts\meow.js'
$exe = Join-Path $env:LOCALAPPDATA 'Programs\Meow\App\Meow.exe'
node $tool --exe $exe list
node $tool --exe $exe new longhair --id willow --name Willow --out willow.json
node $tool --exe $exe validate willow.json
node $tool --exe $exe preview willow.json --out Look
```

打开自己生成的 `Look\index.html` 对比两只原生角色。先筛除有拼接感或明显不合格的造型。通过初筛后导出到全新路径，再对准确的候选文件开始验收。

```powershell
node $tool --exe $exe export willow.json --out Willow.meow --all-coats --report Review
node $tool --exe $exe checklist Review
```

图板命令另需本机已安装、来自可信来源且可由 Node 加载的 Playwright 和 Microsoft Edge。它离线打开与所选 SDK 资源、报告摘要和预览结构一致的页面，在独立浏览器上下文中绘图。只选择自己的可信预览。与 Mac 版 `scripts/board` 使用相同的配色编号、动作、方向和模式。每套配色分别看 `continuity 0`、`angles 2`、`angles 6`，均做平涂和光照两组。每次使用新文件名。

```powershell
node $tool --exe $exe board Review poses.png 1 continuity 0 flat
node $tool --exe $exe board Review left-lit.png 1 angles 2 lit
```

完成[静态门槛](self-check.md)、独立意见和全部配色记录后才运行下一条命令。它检查已有的 `Review\self-check.json`，只在尚无动作记录时原子添加空白逐帧表。中断后保留已有证据，不要重新初始化。

```powershell
node $tool --exe $exe begin-motion Review
```

逐一检查全部动作、连续转向及快速反向，填写同一份记录。另行完成独立的 `review.json`。最终命令会先调用该 SDK 的 `review` 并检查同一份文件及报告，再核对所有配色的完整自检记录。

```powershell
node $tool --exe $exe verify-delivery Willow.meow --report Review
```

没有 Node 时仍能用 `& $exe creator` 调用原生 `list`、`new`、`validate`、`preview`、`audit`、`export` 和 `review`。没有图板依赖时可在浏览器打开本机可信的 `index.html` 逐帧查看。缺少必要的角度、动作、音效或其他证据时，继续保留待验收状态。WebView2 桌面显示和实际声音另行检查。完整验收的通用规则见[交付条件](#交付条件)。

### macOS

使用 macOS 14 或以上版本并登录图形桌面。默认优先选择 Meow 1.1.1（构建 3）。如果安装在其他位置，可先执行 `export MEOW_APP="/path/to/Meow.app"`，替换为可信 App 的完整路径。也可以在每次调用中显式使用 `--app`。自动选择只接受正式版应用标识。相同的构建 19 优先选择 SDK 6。独立测试版必须手动指定。

使用旧版时，Meow 1.5.0（构建 19）或 1.3.0（构建 18）内置 SDK 5，支持 R3、R4 和 R5。Meow 1.2.0（构建 16，SDK 4）支持 R3 和 R4。旧版 1.1.x（构建 9–14）仅支持 R3。请从目标 App 自带的 `new` 开始，保留生成的文件头。新角色请先看[独立造型](studio.md)、[骨架与动作](articulated.md)和[物种辨识](identity.md)。

App 内置渲染器、校验器和模板。[模板目录](../assets/catalog.json)列出模板名称、编号、分组、类型与配色数量。先用 `list` 核对实际可用的模板，再用 `new` 从本机 Meow 生成所选角色的完整 JSON。取得 App 和 Skill 后，无需访问开发仓库或安装额外的运行环境。

Skill 在 `/Applications`、`~/Applications` 和 Skill 文件夹旁查找应用，优先选择使用 SDK 7 的构建 3、2，然后选择使用 SDK 6 的构建 1，再按 19、18、16、14、13、12、11、9 的顺序选择。构建 10、17 以及独立的 SDK 6 测试版需显式指定。构建 9 不支持[长毛家猫](longhair.md)。构建 10 和 11 可预览长毛猫，但趴下时可能丢失白色区域。长毛猫接受 SDK 7、SDK 6 正式版及旧构建 12、13、14、16、17、18、19 的交付报告。建议用 SDK 7 正式版检查侧身转到背面时的胸毛、肩膀、体侧与袜色，同时检查快速反向时耳根和头顶的亮度。命令前的 `--app` 优先于环境变量 `MEOW_APP`，两者均可指定可信 App 的完整路径。制作、预览、验收和导入请使用同一版本。更换构建后请重新生成报告。

以下示例从包含 `SKILL.md` 的目录开始，在单独的临时目录里生成项目。完成后将作品保存到自己的项目文件夹。每次尝试使用新的输出路径。

```sh
M="$PWD/scripts/meow"
work="$(mktemp -d)" && cd "$work" || exit 1
"$M" list
"$M" new schnauzer --id pebble --name Pebble --out pebble.json
"$M" validate pebble.json
"$M" preview pebble.json --out first-look
# 先看全部配色的预览静帧，淘汰有拼接感或无法判断的方案。
"$M" export pebble.json --out Pebble.meow --all-coats --report Review
"$M" checklist Review
# 从第 1 套配色开始。每换一套配色，改用对应序号和新文件名。
B="$(dirname "$M")/board"
"$B" Review poses.png 1 continuity 0 flat
"$B" Review poses-lit.png 1 continuity 0 lit
for mode in flat lit; do
  for side in 2 6; do
    "$B" Review "angles-1-$side-$mode.png" 1 angles "$side" "$mode"
  done
done
# 完成四项静态判断、跨动作和跨角度毛色对照、拼接检查及独立意见，全部合格后再运行下一行。
"$M" begin-motion Review
```

把编辑步骤放在 new 之后。首次使用可保持默认，确认与模板一致。可直接编辑 UTF-8 JSON，也可让 Skill 根据描述修改。App 重复执行 export 时不会复用之前的报告。默认报告目录为同名的 `.qa` 目录，可用 `--report` 另行指定。所有命令都以退出码 0 表示成功，正常结果输出 JSON，错误出现时看标准错误和保留的检查记录。

## 交付条件

带插件的角色请用 `new hybrid` 或从相应源文件用 `new --from` 创建草稿。SDK 6 和 SDK 7 使用 `template=portable` 并保留 `plugins`。报告中的起始设计名称仍为 `hybrid`。全套形体、运动、逐帧和 5 项独立检查均适用，还需按[插件验收](hybrid.md#verify-active-modules)核对每个模块的触发与可见结果，并在 `pluginReview` 逐条记录。正式版 v1.2.0 无法导入 R5。

纯数据独立角色请先按[独立角色工作流](portable.md)选择目标 SDK，用 `new portable` 或 `new --from` 创建草稿，并在最终验收前补齐 [5 项独立检查](portable.md#document-portable-checks)。

以上命令只生成内部候选文件和待检查的记录。创作助手必须自行完成[美术、动作和逐帧自检](self-check.md)，按配色记录在 `Review/self-check.json`，另按[视觉验收](identity.md)完成独立盲评。每套配色在光照和平涂下分别检查 3,312 帧动作、96 帧连续转向、96 帧快速反向，共 7,008 帧次。生成图板和运行 SDK 不能代替逐帧查看。

每套配色都要完成[跨角度颜色检查](self-check.md#compare-colours-across-angles)和[跨动作颜色检查](self-check.md#compare-colours-across-poses)，单色动物和非哺乳动物同样适用。

先在平涂和光照下分别查看 `angles 2` 与 `angles 6`。每一行锁定一个姿态，从正面经一侧转到背面，间隔 15°。对着身体上的同一位置核对颜色，尤其是从侧面转到斜后方的过程。分清哪些表面仍可见、哪些被遮挡。每套配色共 312 个静态格，另计于逐帧动作检查之外。逐格在 `angleContinuity` 中标记结果，按模式记录两侧的 `surface` 和遮挡依据 `occlusion`，全部通过后才能把该项 `decision` 改为 `pass`。进入动作检查后，在 `turn` 和 `reverse` 下分别填写 `angleObservation.flat` 和 `angleObservation.lit`。只凭颜色占比或正面与背面的两张截图不能判定合格。

1. `continuity` 后的 `0` 固定不变，一张图包含八个朝向。先看无描边平涂，再对照光照。以同向的 `idle` 为基准，确认主副色区、脸部花纹、胸腹、尾巴及四肢或其他附肢的颜色。逐一比较 `lieDown`、`sleep` 和 `wake`，另看 `spinFall` 与 `roll` 的重叠姿态。
2. 运行 `begin-motion` 前，在 `self-check.json` 每套配色独立的 `colourContinuity` 中填写 `reference` 和 `resting`，注明方向、帧号、具体部位及变化。`staticReview.colourContinuity` 仍需单独判定。独立评审也要查看对照图。未能确认的项目保持待定。
3. 逐帧查看 15 个动作各 8 向及连续转向、快速反向，在每个 `sequences[name].colourObservation` 里分别描述 `flat` 和 `lit` 下的表现。追踪同一部位遮挡前后是否恢复原色，检查各动作首尾。身体仍露在外面却突然变色、斑纹移位或左右互换，哪怕只有一帧也要退回。
4. 在 `colourContinuity.occlusion` 记录遮挡和重新露出的过程，在 `transitions` 记录动作衔接、转向和折返的证据。四项观察必须各有依据。仅在全部通过后将 `colourContinuity.decision` 从 `pending` 改为 `pass`。

最后运行 `"$M" verify-delivery Pebble.meow --report Review`。只有实际自检、独立验收和命令校验全部通过，才交付本次核验的文件。任何漏帧、未解决的异常、缺失证据或失败都会阻止交付。修改后使用新目录全量重检。若受阻，告知未完成项，保留内部候选文件，不让用户代检。checklist、begin-motion 和 verify-delivery 由 Skill 提供。macOS 可使用 `scripts/meow`。Windows 和 macOS 上的 SDK 6 和 SDK 7 也可使用 `node scripts/meow.js --exe <绝对路径>`。macOS 的可执行文件路径以 `/Contents/MacOS/Meow` 结尾。

## 分级检查

| 命令 | 产生的证据 |
|---|---|
| validate | 原生解析、临时导入、重读、重复导入与移除、输入 SHA-256 |
| preview | 交互预览、缩略图、控制器模拟、首配色的 480 组抽样对照 |
| audit | 以上项目和首配色 3312 帧、所有预设的抽样对照、连续转向与折返 |
| audit --all-coats | 每套配色完整检查 3312 帧，保留全套抽检 |
| export | 对即将写出的字节执行审查，通过后写入新文件。SDK 6 和 SDK 7 将旧包转为 1.0 后再校验和计算摘要。支持 --all-coats |
| review | 按[视觉验收说明](identity.md)检查全量报告对应的独立验收记录。仍待确认的测试稿不能通过 |
| begin-motion | 只在所有配色静态验收通过后创建空白逐帧表，拒绝重置 |
| checklist | 创建待填写的自检表，已有记录不会被覆盖 |
| verify-delivery | 先执行 SDK review，再核对同一份角色和报告的三项自检结论、观察记录和逐帧覆盖 |

逐帧指 15 种动作合计 414 帧，乘 8 个朝向，以光照、关闭贴纸描边为基准。抽检固定每个动作约三分之一处的帧，覆盖全部 8 向、明暗两种绘制和描边开关。转向及折返每套配色分别跑平涂、光照，各 96 帧。转向按 3.75° 步进，折返由控制器输入驱动。两者均为离线模拟。

## 如何读报告

打开 `index.html`。空格播放、左右键逐帧，C 切换对照。可打开同一页的 `#action=walk&dir=7&frame=4&compare=1&style=flat&bg=dark&coat=2&size=desktop&outline=0` 位置。方向按 0–7 排列，0 为正面。帧号和配色号从 1 开始。两个预览窗共用动作和相位。首轮自动匹配源色板，需要时再手动切换原型配色。

查看 `report.md` 和 `report.json`。查看常规动作指标时，帧和配色下标从 0 起，跳到预览页时各加 1，方向值保持不变。`colourContinuity` 中的 `frame` 及对应提示里的帧号已从 1 起，直接使用。

- coverage 列出实际覆盖量。unchangedStarter 表示除角色 ID 和名称外，结构与默认模板相同。此时被抽样的全部 RGBA 应一致。不同设计用 comparisons 中的 minIoU、面积比例和 RGB 差异定位需要回看的动作。阈值提示用于筛查，不代表风格评分。
- metrics 中每个动作的 peak.shape 为相邻帧轮廓的 1−IoU，travel 为质心移动像素，luma 为重合像素的平均亮度变化。峰值后跟方向和帧序号。循环记录依次给出方向、末帧到首帧的三个差值、t=0 到 t=1 的三个差值。baselineLoops 对含差值的端点追加同一原型检查，区分原有变化和新增变化。
- SDK 7、SDK 6 及旧版构建 12、13、14、16、17、18 和 19 的 `audit` 和 `export` 在 `report.json` 中提供 `colourContinuity`，快速预览不做此项测量。每套配色在无描边平涂下记录 15 个动作的代表帧，另查 `lieDown` 第 18 帧、`sleep` 第 1 帧、`wake` 第 8 帧和 `spinFall` 第 43 帧。每帧保留八向数据，合并各方向的不透明像素后计算占比。站立时占比至少 5% 的颜色，若最低占比降至站立时的四分之一或以下，会提示复核最低点。没有达到 5% 的颜色时也会提示。独立评审须逐帧查看前后变化，在 `review.json` 中按原顺序逐条记录原因。正常遮挡也可能让占比下降，斑纹换位置却可能不改变占比。没有提示也要目视复核。较旧构建支持的非长毛猫模板须手动完成全部检查。
- motion 项标出转向和反向时全身变化最明显的帧，不能排除局部脚尖闪动。复核暗色脚部、耳背、胡须和交叉遮挡。若需实机测试，在用户同意后从 Meow 内的 Add file 导入副本。
- 非有限姿态、空帧、逐帧画面触边、未改模板抽样不一致、全部色区同色、控制器状态异常或覆盖不足会阻止导出。未通过时保留已有记录，调整后用新的路径重试。artReview 默认 pending，人工观察另行记录。
