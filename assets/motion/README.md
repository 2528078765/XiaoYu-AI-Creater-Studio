# MG 解说动画

[打开本地选片页](index.html) · [机器索引](index.json) · [许可和署名](LICENSE.md)

58 个可编辑动画和 1 张 HTML 图卡。用浏览器打开 index.html，按场景或关键词检索，点封面播放、拖动或修改参数。预览不需要联网。暖灰底帮助查看透明图层，画面中日期、费用、额度、角色与产品均为示例。交互预览用自有播放器模拟帧、弹簧和画布，实际排版、字体、透明度和节拍以最终宿主为准。

| 条目 | 用途 | 例子 |
| --- | --- | --- |
| M01–M08 | 权益揭示、选档、额度、云端与价值复盘 | [五项权益](templates/M01/preview.html) |
| M09–M18 | 角色、交接、进度与验收 | [角色接棒](templates/M09/preview.html) |
| T01–T06 | 章节、观点对比、用量图、分工总表 | [分工与交付](templates/T05/preview.html) |
| P-A、P-B、P-C | 往期自制叠加层、聚焦、操作、提醒、回顾和片尾 | [单按钮描边](templates/P-C13/preview.html) |
| K01 | 安装前提示词静态卡 | [编辑页面](templates/K01/index.html)，改文案后以 1920×880 截图 |

## 怎么改

每个动画目录有 Main.jsx 源文件、params.json 和 preview.html。preview/ 的 JPG 供快速选片。preview.html 是打包时生成的快照，依赖包内 player.js，不会同步读取后续修改的 JSX。请保留相对目录。30 个动画提供属性控件，页面可保存本次属性 JSON，余下 28 个直接改源码。[T06 插画分栏版](templates/T06-R02/preview.html)作为额外可调参变体收在 T06 的 alternates 中，不重复计数。artA、artB、artC 分别指定各栏插图，1 为需求文档，2 为表单，3 为网页。K01 独立编辑。

- properties 的 key 对应属性名，defaultValue 为默认值，颜色用十六进制。beat、enter、focus 等时间参数用秒，顺序递增并留出收尾。修改时长需同步调整宿主 frames 和 fps。index.json 的 tags 和 usage 可帮助选择编辑位置。
- [M01 参数](templates/M01/params.json) 的 title 改标题，one 至 five 改卡片，select 改焦点。M09 用 text1 等改角色，用 beat1 等改时刻。P-A03 的 scene 可取 usage 或 settings。P-C13 改 target 坐标和尺寸，P-C31 改 binds。部分 P 系列的 photos 留空时使用自绘图形。如自行换图，需在渲染宿主中绑定有权使用的图像。
- 搜索 `T06-R02` 或「插画」可定位到 T06 母卡。插画版有独立的预览、源码、参数和署名。使用时选择对应一版的署名与改动说明。
- [P-A03](templates/P-A03/preview.html) 的 usage 为 30 fps、459 帧、15.3 秒，settings 为 30 fps、102 帧、3.4 秒。切换会暂停并跳到当前场景可见的帧。导出的 JSON 仅含属性，宿主总帧数应按 [scene 对应选项的 frames](templates/P-A03/params.json) 单独设置。
- JSX 以 React 与 Remotion 为运行环境。请在自己的工程中按 [Remotion 官方许可](https://www.remotion.dev/docs/license) 使用。包内未附框架、插件或字体。可另行选用 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) 或本机中文字体。离线播放器只预览默认自绘内容。
- 在支持 Remotion 的工程中，将下面的组件用作 Composition 的 component，width、height、fps、durationInFrames 分别取参数文件的 width、height、fps、frames。程序会在完整默认值上合并覆盖字段。若用了预览导出的 JSON，可用其中 item.props 替换 override。

```jsx
import React from 'react'
import Main from './templates/M01/Main.jsx'
import config from './templates/M01/params.json'

const defaults = Object.fromEntries(config.properties.map(p => [p.key, p.defaultValue]))
const override = {title: '项目能做什么？', select: 2}
export default function Example() {
  return <Main item={{props: {...defaults, ...override}}} />
}
```

ChatCut 类宿主可按项目要求注册 Main.jsx，将 properties 单独映射，若要求微秒则取 Math.round(frames / fps * 1000000)。本包没有旧项目绑定、音轨或平台资源。尚未验证此版本的 ChatCut 导入、上轨与正式渲染。

## 检索和校验

索引为 UTF-8 JSON，items 中的路径相对本目录。path 指主文件，editable_source 指编辑入口，preview 是静态预览，files 列出本项文件及 SHA-256。公开画面采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，程序实现与文档采用 [MIT](LICENSE-MIT.txt)。请复制 attribution 并附 changes 和自己的改动，详见[许可边界](LICENSE.md)。

```python
from pathlib import Path
import hashlib, json

data = json.loads(Path("index.json").read_text(encoding="utf-8"))
for item in data["items"]:
    if "分工" in " ".join(item["tags"]):
        print(item["id"], item["path"], item["example"], item["attribution"], item["changes"])
for line in Path("SHA256SUMS").read_text(encoding="utf-8").splitlines():
    digest, name = line.split("  ", 1)
    if hashlib.sha256(Path(name).read_bytes()).hexdigest() != digest:
        raise ValueError(name)
```
