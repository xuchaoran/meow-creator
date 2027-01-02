# Meow Creator

Meow 1.1.1 (Build 3) and 1.1.0 (Build 2) support [five companion starters](references/companion.md) on macOS and Windows. Use the installed app to generate a starter. Meow 1.0.0 (Build 1, SDK 6) still supports the earlier starters.

[简体中文](README.zh-CN.md) · [Get Meow](https://meow.xuchaoran.com/) · [Creator guide](https://meow.xuchaoran.com/meow-creator)

Tell your local AI assistant what your desktop pet should look like. Review it moving, ask for changes, then import the finished `.meow` file in Meow on macOS or Windows.

## Get started

1. Install Meow and open a desktop session. Meow 1.1.1 (Build 3) includes Creator SDK 7. On macOS it also provides Quick Look thumbnails for new and existing `.meow` files.
2. Paste this message into an assistant that can install a Skill and run commands on this computer.

> Install the meow-creator Skill from https://github.com/xuchaoran/meow-creator and use it with my installed Meow app. Make a salt-and-pepper Schnauzer named Tobby with a silver-white beard. Keep Meow’s rounded style. Show me a walking and turning preview first. Check the artwork, movement and every frame before delivering the .meow file.

3. When you are happy with the preview and the checks pass, open Meow’s pet picker and choose **Add file**.

You can also attach a cat photo. Ask the assistant to describe the visible traits, identify uncertain details and preserve the face, markings and silhouette. A picture can suggest a breed, but cannot prove pedigree. The pet file contains the design. Photo handling depends on the assistant you use.

## What runs locally

The [Skill](SKILL.md) provides the [catalogue](assets/catalog.json), design guidance and review tools. The app provides the renderer, SDK and editable starters. Use `list` and `new` to generate the chosen starter on your computer. Full templates, installed pets and the Meow app stay out of this repository.

- **macOS 14 or later** uses the [Mac launcher](references/workflow.md#macos) with the installed app.
- **Windows** uses the [Node.js 22 launcher](references/workflow.md#windows). Automated image boards additionally require local Playwright and Microsoft Edge. Meow itself can preview and import pets without Node.

SDK 7 writes [Meow Pet Format 1.0](references/pet-format.md) and reads earlier R3, R4 and R5 files. Keep the original when migrating. A legacy application may display a higher version number. Confirm the SDK and format with `validate` before creating a pet. The [review procedure](references/self-check.md) includes coat consistency across poses and viewing angles, visible joins and motion.
