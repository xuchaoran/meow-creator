# Meow Creator

Meow 1.1.1（构建 3）和 1.1.0（构建 2）在 macOS 和 Windows 上均支持[五个新模板](references/companion.md)。请用本机安装的 Meow 生成模板。Meow 1.0.0（构建 1，SDK 6）仍可使用此前的模板。

[English](README.md) · [下载 Meow](https://meow.xuchaoran.com/) · [创作指南](https://meow.xuchaoran.com/meow-creator)

和能操作本机的 AI 助手聊聊你想要的桌宠。先看动画，再调整细节。完成质检后，把生成的 `.meow` 文件导入 macOS 或 Windows 版 Meow。

## 第一次制作

1. 安装 Meow 并登录桌面。Meow 1.1.1（构建 3）内置 Creator SDK 7。在 macOS 上，Quick Look 会为新旧 `.meow` 文件显示猫头缩略图。
2. 把下面这段话发给能在本机安装 Skill、运行命令的 AI 助手。

> 请从 https://github.com/xuchaoran/meow-creator 安装 meow-creator Skill，调用本机的 Meow。做一只叫 Tobby 的椒盐色雪纳瑞，胡须是银白色。保持 Meow 的圆润风格。先给我看走路和转身的动态预览。交付前检查美术、动作和每一帧，全部通过后再给我 .meow 文件。

3. 确认喜欢预览效果且全部质检通过后，打开 Meow 的角色选择面板，点 **Add file** 导入。

也可以附上一张猫的照片，让助手分辨看得清的特点和无法确定的细节，保留脸型、花纹和轮廓。照片只能帮助推测品种。角色文件里只保存造型数据，照片如何处理取决于所用助手的隐私设置。

## 本机需要什么

[Skill](SKILL.md) 提供[模板目录](assets/catalog.json)、设计规范和验收工具。应用提供绘制器、SDK 和模板。助手通过 `list` 查看选项，用 `new` 在本机生成可编辑的角色。公开仓库不包含完整角色模板、个人角色库或 Meow 主程序。

- **macOS 14 及以上**可直接用 [Mac 启动脚本](references/workflow.md#macos) 调用本机 Meow。
- **Windows** 的[自动验收脚本](references/workflow.md#windows)需要 Node.js 22。自动生成逐帧图板另需本机的 Playwright 与 Microsoft Edge。只在 Meow 里预览、导入角色无需安装 Node。

SDK 7 支持创建[格式 1.0](references/pet-format.md) 的角色，也可读取旧版 R3、R4 和 R5 文件。转换时请保留原件。旧版程序可能显示更大的版本号，创作前请先用 `validate` 确认 SDK 和文件格式。[验收流程](references/self-check.md)覆盖造型拼接感、不同角度与动作下的毛色连续性和逐帧动作。
