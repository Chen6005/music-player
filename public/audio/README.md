# 音频资源部署目录 (Audio Assets Deployment Directory)

请将您使用 **Minimax** 录制的旁白音频与 **Suno** 生成的音乐歌曲 MP3 文件放置在此目录下。

为了让播放器能正确加载音频，请严格按照以下命名规则：

## 1. 旁白音频 (Minimax Narrations)
每首歌曲的衔接旁白，命名格式为 `track[编号]_narration.mp3`（编号需为两位数）：
- `track01_narration.mp3` (无声的回音 旁白)
- `track02_narration.mp3` (玻璃玩偶 旁白)
- ...
- `track20_narration.mp3` (独处之歌 旁白)

## 2. 音乐歌曲 (Suno Songs)
每首歌曲的完整音乐，命名格式为 `track[编号]_song.mp3`（编号需为两位数）：
- `track01_song.mp3` (无声的回音 歌曲)
- `track02_song.mp3` (玻璃玩偶 歌曲)
- ...
- `track20_song.mp3` (独处之歌 歌曲)

---

> [!TIP]
> **演示模式 (Demo Simulation)**
> 当此目录下没有音频文件时，播放器界面将自动转为“演示模式”。
> 演示模式下，歌词字幕和旁白时间将模拟流逝，您可以直接点击播放/暂停/切歌，体验炫酷的磨砂玻璃 UI、动效与 20 首曲目的叙事轮播。
