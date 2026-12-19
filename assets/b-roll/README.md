# B-roll 辅助镜头

[打开本地选片页](index.html) · [机器索引](index.json) · [许可和署名](LICENSE.md)

解压并保留目录结构，用浏览器打开 index.html。点击封面查看无声视频或交互演示，展开卡片底部可复制署名。共 21 条 1920×1080、30 fps、H.264 视频和 1 套 Canvas 演示。视频在 clips/，缩略图在 preview/，源文件在 source/。只剪辑视频无需安装渲染环境。虚构产品、界面、日期、价格和用量只用于说明概念。

| 条目 | 适合场景 | 编辑入口 |
| --- | --- | --- |
| B01–B08 | 会员、日历、音视频、计算、云存储、接口和账单 | [模型与动作](source/objects/studio.py) 中的同名函数，cam 调机位，smooth 调起止时间 |
| B09–B16 | 从产品图到文档、分镜、网页和验收 | [美术与文字](source/product/design.py) · [时序](source/product/layouts.py) · [材质](source/product/speaker.frag) · [镜头](source/product/studio.py) |
| B17 | 芯片上电 | [WebGL 交互预览](source/chip/chip-pulse-b3d8.html) |
| B18–B20 | 输入、旅程、结果揭晓 | [纸飞机三镜](source/flight/paperflight-25d.html)，依次为 0–5、5–10、10–15 秒。B20 在第 0.73 秒有一次快门闪光 |
| B21 | 夜景、留白、片尾 | [夜航](source/night/nighttide-studio.html)，6.5–8.5 秒鲸和电车并行 |
| D01 | 选题分工的三种讲法 | [浏览器演示](source/demo/index.html)，A/B/C 切换三种各 12 秒的模式。改 jobs、finds、result 和 captions |

## 剪辑和重绘

从本目录运行。第一行仅需带 libx264 的 FFmpeg，后续命令按需要单独选择，每次指定新的输出目录。按随附依赖表重绘 B01–B16 需 Python 3.12 或更高版本（[NumPy 2.5.1 的版本要求](https://pypi.org/project/numpy/2.5.1/)），原环境为 Python 3.14。直接播放、取片与工作流演练不需要这些重绘依赖。B09–B16 生成静帧到输出目录的 plates/，B16 会先准备 B13。

```sh
ffmpeg -n -i clips/B17.mp4 -ss 0.5 -t 3 -an -c:v libx264 B17-cut.mp4
python source/objects/render.py take-objects 2 --test
python source/product/encode.py take-product 9
python source/chip/render-pulse-b3d8.py chip.mp4 --frames 1.5 --height 540
python source/flight/paperflight-render.py --out take-flight
python source/night/nighttide-render.py take-night
```

- B01–B16 的原始渲染环境为 Python 3.14、OpenGL 4.3、NumPy、Pillow、ModernGL、glcontext。版本见 [requirements.txt](source/requirements.txt)，可在独立环境运行 `python -m pip install -r source/requirements.txt`。B02 使用 Arial Bold，产品组使用微软雅黑、Arial 的常规和粗体。若本机无这些字体，请在 studio.py 或 design.py 中改用自己有权使用的字体文件名，再核对字宽。去掉 B02 的 --test 可输出视频。
- B17–B21 的 HTML 可在现代浏览器独立运行。离线重新编码另需 Python、Playwright、Chromium 和 FFmpeg。准备时可运行 `python -m pip install playwright` 和 `python -m playwright install chromium`。B17 需 WebGL 2，去掉 --frames 和 --height 可渲染完整片段。B18–B20 共用源文件，脚本生成整组及三个分段。
- [Windows 字体使用说明](https://learn.microsoft.com/en-us/typography/fonts/font-faq)区分像素化画面与字体文件分发。包中只提供画面与字体名称。运行环境与第三方库请按各自许可获取。

## 检索和校验

索引为 UTF-8 JSON，items 中的路径相对本目录。path 指主文件，editable_source 指编辑入口，preview 是静态预览，files 列出本项文件及 SHA-256。公开画面采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，程序实现与文档采用 [MIT](LICENSE-MIT.txt)。请复制 attribution 并附 changes 和自己的改动，详见[许可边界](LICENSE.md)。

```python
from pathlib import Path
import hashlib, json

data = json.loads(Path("index.json").read_text(encoding="utf-8"))
for item in data["items"]:
    if "芯片" in " ".join(item["tags"]):
        print(item["id"], item["path"], item["example"], item["attribution"], item["changes"])
for line in Path("SHA256SUMS").read_text(encoding="utf-8").splitlines():
    digest, name = line.split("  ", 1)
    if hashlib.sha256(Path(name).read_bytes()).hexdigest() != digest:
        raise ValueError(name)
```
