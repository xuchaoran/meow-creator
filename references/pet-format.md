# Meow Pet Format 1.0

SDK 6 和 SDK 7 将角色保存为一个 UTF-8 JSON 文件，扩展名为 `.meow`，最大 131072 字节。所有模板共用 `"format":"meow.pet"` 和 `"version":"1.0"`，省略 `schema`、`revision`。版本号是字符串。角色与配色均使用简短英文名。以 [JSON Schema](meow.schema.json) 辅助编辑，最终以同一套 SDK 的 `validate`、导出结果和实际检查为准。

## SDK 7 新增模板

Meow 1.1.1（构建 3）和 1.1.0（构建 2）均通过 SDK 7 提供 [companion 模板](companion.md)。使用同版 SDK 生成和验收。文件仍为格式 1.0，旧版 Meow 1.0.0（构建 1） 缺少该模板，无法导入。每个模型只接受对应的配色键、色值、声音预设和有限的体型缩放。不允许向包内写入绘制脚本。

## 正式版模板与兼容

`new KEY` 的 KEY 表示起始设计。文件内的 `template` 决定结构和绘制方式。SDK 6 和 SDK 7 的 `new`、`new --from` 和 `export` 均生成 1.0。已有 R3、R4、R5 文件可直接打开，读取时只在内存中适配。文件格式与 App 版本独立，旧版 Meow 1.5.0 的 SDK 5 不能打开 1.0。请按[离线工作流](workflow.md)选择 Meow 1.1.1（构建 3，SDK 7）、1.1.0（构建 2，SDK 7）或 1.0.0（构建 1，SDK 6），确认 `validate` 输出的 `sdk` 与选择的版本匹配，`petFormat` 等于字符串 `1.0`。

| 旧文件 | 1.0 文件 | 必须保持 |
|---|---|---|
| R3，`schema=2`，`revision=3` | 保留 `native`、`tiger`、`canine`、`articulated`、`studio` 或 `longhair` | 原生骨架、模板参数、专用绘制、动作与声音引用 |
| R4，`schema=2`，`revision=4` | `template=portable`，省略 `plugins` | 原有骨架、造型、动作、特效、配色、光照和音频 |
| R5，`schema=2`，`revision=5` | 从 `template=hybrid` 转为 `template=portable`，保留原有 `plugins` | 上述全部数据，以及每个模块的源码、顺序、调用位置与 API 1 语义 |

所有输入均须按原格式严格校验。R2、未知版本、混合新旧文件头和未知字段不能使用。请勿手改文件头强行转换。保留角色身份时，直接把原文件 `export` 到全新路径，保持角色 ID、配色 ID、顺序和默认配色。另做新作品时才为 `new --from` 选择新 ID。原件与导出文件分别保存。旧版应用继续使用原文件。导出报告的 SHA-256 对应实际写出的字节，重新核对数据、音效和逐帧表现。详见[自检](self-check.md)。

## 起始设计

| 原型 | 定位 | 主要可编辑项 |
|---|---|---|
| [shiba、stoat、knitscarf、bandana、heroscarf](companion.md) | SDK 7 的伴侣原型 | 独立配色、顺序、体量和英文显示名 |
| [hybrid](hybrid.md) | `portable` 加上受限插件 | 绘制、动作和特效函数与局部画笔 |
| [portable](portable.md) | 随包携带的角色定义，使用纯数据 | [关节](portable-joints.md)、[造型](portable-geometry.md)、[动作](portable-motion.md)、特效、配色和叫声 |
| [penguin、elephant](articulated.md) | 独立骨架 | 自定义父子关节、分层色区、逐动作曲线与步态 |
| [studio](studio.md) | 独立猫科造型 | 独立体积、五官、动作、表面图案与物种验收 |
| [longhair](longhair.md) | 长毛家猫，沿用缅因猫骨架 | 缅因猫步态、脸颊、毛领、蓬尾、耳高、额纹与袜色 |
| cat、mainecoon、siamese | 猫 | 体量、走跑、被毛与眼部 |
| dog、pug、dachshund、golden | 犬 | 体量、走跑、毛色分区 |
| hamster、mouse、rabbit | 小宠 | 体量、走跑、耳缘和身体分色 |
| fox、redpanda | 野生动物 | 体量、走跑、脸部与四肢分色 |
| jumping、tarantula、widow | 蜘蛛 | 体量、步态起伏、各自色区 |
| crab | 螃蟹 | 体量、起伏、甲壳明暗色 |
| tiger | 带条纹的猫科动物 | 体积、关节、花纹、脸部、动作与现成音效引用 |
| schnauzer | 雪纳瑞犬 | 头部、耳朵、胡须、眉毛、尾部和动作 |

## 通用规则

- `id` 以小写英文字母开头，只用小写英文字母、数字和连字符，共 1–24 个字符。新作品使用未占用的 ID。修改现有角色时同 ID 代表一次替换。
- `portable` 的角色名及配色名限 1–40 个 ASCII 字母、数字、空格、英文句点和连字符，以字母或数字开头。每个角色有 1–8 套配色，首套为默认。详情见 [Portable](portable.md)。
- 原生和专用模板的 `name` 为去除两端空白的 1–32 个字符，最多 128 字节。避免控制字符、单双引号、尖括号和 &。每个角色的 `coats` 有 1–16 个不同 ID 的配色，首项为默认配色。雪纳瑞的配色名支持 &。
- 颜色采用 `#RRGGBB`。不允许重复键、尾随逗号、额外字段、非有限数值、路径或任意脚本。仅 `portable` 可在 `plugins.modules` 声明[受限函数](hybrid.md#supported-javascript-subset)。禁止把包内源码交给其他脚本引擎运行。App 统一处理相机、投影、遮挡、输入和播放。独立角色文件可定义骨架、造型、光照参数、动作、特效与叫声。编辑时可读性优先，导出前将独立角色压为单行 JSON 并检查 131072 字节限制。
- 分发时标明目标版本与所需 SDK。以下兼容性仅适用于旧格式文件。Meow 1.5.0（Build 19）和 1.3.0（Build 18）均使用 SDK 5，支持 R5，也兼容 R3 和 R4。Meow 1.2.0（Build 16、SDK 4）可导入 R4 和 R3。早期 1.1.x（构建 9 至 14）无法导入 R4。Meow 1.1.4（Build 14）、1.1.3（Build 13）和 1.1.2（Build 12）均支持全部 22 个 R3 模板，包括 `longhair`。Build 9 只支持原有 21 个模板。Build 11 和手动指定的 Longhair Test Build 10 可预览长毛猫，但趴下时可能丢失白色区域。若用这两个构建制作了长毛猫，须在 SDK 7、SDK 6 正式版或旧版 Build 19、18、16、14、13 或 12 重新导出和验收。推荐用 Build 2，检查耳根和头顶光照及侧身转向背面时胸口、肩膀和身体两侧的毛色。制作、预览、验收和导入请使用同一构建。1.0.2 不支持 native、studio、articulated 或 longhair 模板。

## 长毛家猫

使用 `new longhair` 生成 模板，参阅[字段说明](longhair.md)。`template` 固定为 `longhair`，省略 `base`，每项配色直接写入九个颜色字段。沿用缅因猫的长毛绘制和动作机制。禁止堆叠几何体或用多个色块拼出身体、脸颊、毛领、四肢和尾巴。遇到现有字段无法表达的特征，应明确说明限制。

逐款配色先检查轮廓完整性、体积融合度、色块连续性和原生风格一致性。创作者和独立评审均确认没有拼接感后，才能开始动作与逐帧[自检](self-check.md)。有缺陷或无法判断时停止交付。

## 原生基底

`template` 固定为 `native`，`base` 为从 cat 到 crab 的 16 个原生键之一。`scale` 为原型的 0.88–1.12 倍。步行与奔跑的 `motion.bounce` 和 `motion.tilt` 均为 0.85–1.15 倍。默认全为 1。小幅改动后观察支撑脚、重心和侧脸。步频与落脚时刻由原型控制。

复制同一原型的一项 `coats[]`，修改其 ID、名称和 `colors` 部位颜色。保留 `source` 与完整的颜色键集合。不同源色板的部位可能不同。切换源色时整项替换，再调整各部位。不允许从别的物种移植色键。明暗材质会按源色和新色的关系重新计算，部分衍生颜色随主色联动。

## 两个专用结构

雪纳瑞固定 `template=canine` 和 `breed=schnauzer`。体量 0.8–1.15，头部 0.8–1，耳长 12–23，胡须长 6–16，眉毛系数 0.65–1.25，尾长 19–39。`wag` 为 0.5–1.35，`tilt` 为 0–20，`bounce` 为 0.5–1.25。配色各部位直接位于每项内。

虎型固定 `template=tiger`。保留分段数量、成对点位和动作字段，按 `new tiger` 生成的 JSON 对照修改。各向量长度、半径、旋转单位、条纹范围与声音枚举参见 Schema。每次只改一组形体或花纹，复核全朝向遮挡。不要将犬型的 motion 倍率直接套用。
