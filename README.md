# claude-edit-motion

用 [Remotion](https://www.remotion.dev/) 复刻的 30 秒手绘风动效片段「小克剪辑 · 剪视频过程」（1280×720 / 30fps / 900 帧）。

整条片子是一个伪「小克剪辑」视频编辑器的连续长镜头：终端里敲下 `const 剪辑软件 = 小克.写代码()` → 编辑器窗口被「画」出来 → 小克跳上时间线 → 落素材、删掉发呆片段、加转场、加花字、Ctrl+Z 撤销、拉满饱和度、卡点、导出渲染 → 最后定格在「30 秒剪完，Opus 5.5」。

## 运行

```bash
npm install
npm run dev        # 打开 Remotion Studio 预览
npm run typecheck  # tsc --noEmit
```

## 渲染

```bash
npm run render
# 等价于
npx remotion render src/index.ts ClaudeEditMotion out/claude-edit-motion.mp4

# 无头服务器上指定浏览器
npx remotion render src/index.ts ClaudeEditMotion out/claude-edit-motion.mp4 \
  --browser-executable=/usr/bin/google-chrome --concurrency=6
```

## 目录

```
src/
  index.ts                 registerRoot
  Root.tsx                 <Composition id="ClaudeEditMotion" 1280x720@30 / 900f>
  ClaudeEditMotion.tsx     相机关键帧 + 世界/角色装配 + 终版卡片
  theme.ts                尺寸、字体、调色板
  utils.ts                时间轴缓动/弹簧工具
  state.ts                时间线剪辑模型、预览状态、调整参数、播放头/角色位置
  components/
    Editor.tsx            窗口、标题栏（时间码/导出→渲染中→完成）、素材·转场·文字面板、手机预览、调整面板
    Timeline.tsx          标尺、工具列、剪辑块、转场徽章、文字轨、音轨、节拍点、播放头
    Overlays.tsx          气泡、花字、印章、垃圾桶、Ctrl+Z 键、彩纸、终端开场
    Char.tsx              小克角色（表情/墨镜/睡姿）、长手臂、星星
    art.tsx               四个素材的横版缩略图（夜景/拉面/柴犬/小克蹦迪）
    artTall.tsx           四个素材的竖版 9:16 画面（手机预览用）
    FinalCard.tsx         定格便签 + 大手机 + 社交浮层 + 小克
public/
  fonts/ZCOOLKuaiLe-Regular.ttf   手写风中文字体（SIL OFL 1.1）
  reference-audio.m4a              参考片原声（仅作音轨同步）
```

## 说明

- 所有画面均由 React/SVG 绘制，没有任何位图素材；字体随仓库分发，离线可渲染。
- 音轨沿用参考视频的原声，用于与画面节奏对齐；如不需要可删除 `<Audio>` 一行。
- 关键时间点（秒）：终端 0–0.7 / 编辑器出现 0.9–1.4 / 落素材 2.0–3.4 / 对焦+发呆段 6.1–7.4 / 删除 7.47 / 转场 8.7–11.3 / 花字 11.6–13.5 / 撤销 14.0 / 已修正 15.1 / 调整面板 16.1–20.2 / 卡点 20.4 / 渲染 23.8–25.8 / 完成 25.86 / 定格 26.2–30。
