# SDK 3 · Studio 猫科造型与体表绘制

在[已选定的 App](workflow.md) 中运行 `scripts/meow new studio --id example --name Example --out draft.json`。用生成的草稿开始设计。SDK 6 和 SDK 7 的结构以刚生成的 `draft.json` 为准。默认不含任何图案。使用现有猫科动作求解器和相机，独立定义新体积、花纹、表情、步幅起伏、声音选择。无需先安装其他角色。Studio 使用猫科骨架。需要另一类关节结构时，按[文件规范](pet-format.md)选择对应模板。Studio 角色文件只包含数据，不能执行脚本或载入外部贴图、音频。强制字段和上下限以 [JSON Schema](meow.schema.json) 和 `validate` 为准。

## 体积和表情

- `species` 填英文小写物种标识，单词间用连字符。角色 id 另设，和物种分开。组为 Wild，叫声字样 MEOW。voice 可选 cat 或 soft，后者使用内置柔和猫声。不要描述成野外录音。
- 体量 scale 独立于头部 head。dim 控制颅骨 xyz 半轴、眼睛偏转和半径、四肢关节长度、尾巴长度及两端半径。body 包含髋胸、前后腿和脚掌体积。用站、坐、奔跑和蜷睡检查穿插。baseMuzzle 是口鼻椭球列表，cheekFluff 定义脸颊，mask 是两组浅色毛区，均随头部旋转。
- shape 的 earX、earY、earZ 定位两侧耳根，earRadius 为顶层字段，earAspect 控制耳高宽比，earDepth 控制厚度，earPatch 为浅耳背斑的大小，0 关闭。ruff 控制胸前毛量。noseWidth 是鼻半宽，noseHeight 为鼻高，noseZ 决定前伸量，muzzleWidth 为嘴线半宽。口鼻要与浅色嘴垫相交。
- bodyStretch 控制平站时前后伸展，tailLift 调尾部角度，tailCurl 调向上弯曲程度。tailBias 以度数设定站立和行走时尾巴侧偏量（−45 到 45），避免长尾在正面一直挡在头顶。它不改变蜷睡时的缠绕位置。tailRings 可空，数值为 11 段尾巴上的位置，tailTipSegments 是深色尾尖长度，ringWidth 为等宽尾环的半宽。以背面和侧面检查环纹是否重合。
- 每套配色独立填写 fur、rim、light、band、accent、nose、eye、lid、pupil、mouth 以及两种 RGB 三元组组成的 spin。outline 可选。先看平涂，再开光照。不要把投影画进毛色。

## 可组合的耳、口鼻和尾环

在已有的 `shape` 对象中按需添加下列选项。每项独立，省略时沿用原画法。不要用 `false` 代替这三项字符串。

| 可选字段 | 可用值 | 设计用途 |
|---|---|---|
| `earForm` | `"pinna"` | 用九层横截面形成宽根、圆尖、内凹的短耳。耳背浅斑大小由 earPatch 控制。earLining 从 0 到 0.5 逐渐显出内侧浅毛，0.5 到 1 保持完整形状。 |
| `muzzleForm` | `"broad"` | 使用弧形宽鼻，降低闭口嘴线的起伏，闭口时在鼻下增添短线。保留 noseWidth、noseHeight、noseZ 和 muzzleWidth 控制。 |
| `ringForm` | `"natural"` | 让尾环边缘随尾巴曲面起伏，越接近尾尖越宽。此预设接管尾环宽度，仍需填写 ringWidth。需要指定等宽尾环时省略 ringForm。 |

从正面看，耳根要自然连入头部，避免在耳朵中心放置同心圆。侧面检查耳厚和口鼻凸出量。转到背面检查耳斑，抬爪和侧卧时检查遮挡。再以桌面尺寸确认眼周斑、口鼻与身上大环斑仍可辨认。

## patterns 表面坐标

最多 160 条，从前到后依次绘制。每条含 11 个必填字段和一个可选字段 `rosetteEdge`。表面位置会随姿态和视角变化。先画几处大形，在侧面能读清后再补小斑。

| zone | u | v |
|---|---|---|
| head | 鼻梁 0，侧面 π/2，后脑 π | 眼平为 0，额头为正，脸颊下侧为负 |
| body | 髋 0，胸 1 | 背脊为 0，侧面约 π/2 |
| front 或 back | 腿根 0，脚掌 1 | 外侧为 0，转向腿前侧为正 |
| tail | 尾根 0，尾尖 1 | 从尾背沿截面旋转的弧度 |

- `side` 为 both 镜像、left 或 right 单侧。center 用于额心和脊背等单个斑点，在腿上会画到两侧。正面观察时角色左侧在画面右方。
- `kind` 为 spot 实斑、rosette 不规则环斑、stripe 弧形线纹或 patch 不规则色块。`rx` 和 `ry` 分别为沿 u、v 的局部半径，用模型长度单位。angle 为图案自身旋转角。所有角度均用弧度。
- `gap` 控制环斑缺口，0 为闭合，上限 3。width 为环壁宽度。实斑、线纹和色块也要填这两个数，可用 0 和 1。`ink` 从各配色的 band、accent、light、rim 中取色。同一斑纹的颜色可随配色变换。

- `rosetteEdge` 使用 JSON 布尔值。对 rosette 设为 true 时，外轮廓较柔和，环壁有粗细变化，仍可调整 gap 和 angle。其他类别不受影响。省略或填 false 沿用原画法。

```json
{"zone":"body","kind":"rosette","side":"both","u":0.34,"v":1.08,"rx":4.9,"ry":4.2,"angle":0.83,"gap":1.03,"width":1.72,"ink":"band","rosetteEdge":true}
```

## 物种验收

先查可信照片和物种资料，记下两个近似种及容易混淆的部位。先独立设计，再按[盲看方法](identity.md)核实。雪豹使用专属结构检查。任何物种都需在原生参照、相似物种和桌面小图之间进行人工对照，保留待确认项。只有新模型明确需要独立结构时才用 studio。沿用现成犬型或昆虫体态时优先检查对应模板的能力边界。

## 眼睛和面部细节

在 `shape` 里选填 eyeTilt（−0.32 到 0.32，眼角抬起量）、eyeHeight（0.65 到 1.2，虹膜相对高度）、earLining（0 到 1，内耳浅毛）、whiskerSpots（0 到 1，胡须毛囊大小）和 noseEdge（0 到 1.6，鼻头描边）。不要用眼周深纹盖住原生眼睛的高光。

角色名、配色名、预览标题一律用简洁的英文。创作记录使用用户的语言。
