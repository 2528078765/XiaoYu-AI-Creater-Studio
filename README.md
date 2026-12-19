# XiaoYu-AI-Creater-Studio

把一个短视频从选题带到审片和复盘。你也可以只带一段口播、一份手剪或一张发布清单，从当前进度开始。11 个 Agent Skills 可由同一个 Agent 依次使用。需要分工时再装 Orca 八岗模板。

**先试一个可复现的判断。** 同一句录了两遍，第一遍听起来更自然。中间有一段等待，后面还有一句限定条件。离线练习会选第一遍、缩短静候、保留点击和结果，把限定条件单列给人审。它读取合成标注，不会自行识别真实语音。

## 三步跑通

在下载并解压后的仓库根目录执行。安装、演练和素材检索需要 Python 3.10 或更高版本。仅在重绘 B01–B16 且采用随附依赖表时，另用 Python 3.12 或更高版本的独立环境，原始渲染环境为 3.14。macOS 和 Linux 可将 `python` 换成 `python3`。下面使用相邻的全新工作区。

~~~sh
python -X utf8 studio.py install --target ../studio-demo
python -X utf8 studio.py verify --target ../studio-demo
python -X utf8 studio.py demo --target ../studio-demo --output ../studio-demo/episodes/demo-01
~~~

打开 `../studio-demo/episodes/demo-01/episode.md`。在同目录查看 `R1/timeline.json` 的源时码与目标时码、`R1/preview.srt` 的两条字幕、`R1/review.md` 的一项灰区，以及 `media.json` 的保护区交集。结果应为 **10 秒 → 7 秒，待本人审片**。重跑演练请换一个新输出目录。演练不需要模型、网络、ChatCut、Orca 或 FFmpeg。

### 首次配置

1. 单人使用保持默认即可。按需将工作区内 `.xiaoyu-studio/config/studio.example.json` 复制为工作区根的 `.xiaoyu-local.json`，调整受众、目标端、时区、当期目录和编辑工具。目标端清单仅供策划。文件只放别名与偏好，另在你的项目里将它及制作目录排除出版本管理。
2. 让 Agent 在目标工作区读取这份本地配置和相应技能。配置由 Agent 按需读取，安装器不自动应用账号、模型或发布权限。支持技能发现的客户端可重新打开工作区后按名称调用。没有自动发现能力时直接指定 `.agents/skills/xiaoyu-director/SKILL.md`。
3. 第一次使用时可从下面选一条指令。

> 用 $xiaoyu-director 读取 episodes/demo-01，告诉我哪一个剪点还需本人决定。只检查，不写工程，不派单，不发布。

> 用 $xiaoyu-script 给第一次做视频的人写一段“怎么确认字幕有没有漏掉否定词”的口播，再给一张现场实测卡。保留听不清的分支。

> 我已有手剪 MP4 和同版字幕。用 $xiaoyu-edit 从这里接手，先标出遮挡、点击和后期插入点。只交预览方案。

## 选择安装层级

命令均在仓库根运行。`--target` 是项目根，安装器只写入其中的 `.agents/skills/xiaoyu-*` 和 `.xiaoyu-studio/`。先加 `--dry-run` 可只做预检。只装一个技能时附带必要的相邻依赖。

| 用途 | 命令 |
| --- | --- |
| 只写稿或试念 | `python -X utf8 studio.py install --target ../my-project --skill script` |
| 任意组合 | `python -X utf8 studio.py install --target ../my-project --skill cut --skill cover` |
| 单 Agent 完整流程 | `python -X utf8 studio.py install --target ../my-project` |
| 全流程加八岗 | `python -X utf8 studio.py install --target ../my-project --orca` |
| 验证安装内容 | `python -X utf8 studio.py verify --target ../my-project` |
| 卸载前检查 | `python -X utf8 studio.py uninstall --target ../my-project --dry-run` |
| 卸载该项目所有已装层 | `python -X utf8 studio.py uninstall --target ../my-project` |

重复安装相同内容不会覆盖文件，可用同一份安装包追加层级。已有同名技能、异版、链接、丢失或被改动的托管文件会阻止操作。先保留手改并对照原包，或换全新目录。升级时在新工作区验证，再迁移本地配置和当期材料。卸载使用原版安装包和本地记录校验摘要，不递归删除工作区，保留用户另加的文件。请勿并发安装或卸载。安装器不装外部工具，不联网，不登录，不启动自动化，不调用模型。

## 可选素材库

默认只安装技能和文字练习。两组素材可以单独加装，也可重复指定 `--with-assets`。素材需要完整保留各自目录结构。随包检索、预览和授权文件位于目标工作区 `.xiaoyu-studio/assets/` 下。用浏览器打开对应目录的 `index.html`，页面可离线运行。

| 素材 | 内容 | 使用说明 |
| --- | --- | --- |
| B-roll | 21 条无声 1080p 视频和 1 套交互演示，共 22 项 | [选片与重绘](assets/b-roll/README.md) · [索引](assets/b-roll/index.json) · [署名](assets/b-roll/LICENSE.md) |
| MG | 58 个动画模板和 1 张静态卡，共 59 项。T06 另有插画变体 T06-R02 | [预览与参数](assets/motion/README.md) · [索引](assets/motion/index.json) · [署名](assets/motion/LICENSE.md) |

~~~sh
python -X utf8 studio.py install --target ../studio-demo --skill media --with-assets b-roll --with-assets motion
python -B -X utf8 ../studio-demo/.agents/skills/xiaoyu-media/scripts/example.py --assets ../studio-demo/.xiaoyu-studio/assets --output ../studio-demo/episodes/media-01
~~~

这会读取芯片镜头 B17 与插画变体 T06-R02，核文件摘要，输出 `insert.md` 和 `T06-R02-props.json`。参数文件可按 MG 说明传给宿主，离线播放器用于预览。插入建议不写入真实工程。

要剪出三秒视频，需要带 libx264 编码器的 FFmpeg。第一次就可选择以下命令，也可以做完上面的练习再运行。这里使用新目录 `media-02`，保留 `media-01`。缺依赖时不会创建输出目录，补齐后可以原样重试。成功后再运行请换目录。

~~~sh
python -B -X utf8 ../studio-demo/.agents/skills/xiaoyu-media/scripts/example.py --assets ../studio-demo/.xiaoyu-studio/assets --output ../studio-demo/episodes/media-02 --clip
~~~

### 按需下载

只需要工作流时，可用支持部分克隆的 Git 按目录获取。以下命令只在仓库已公开后使用。前两条先取技能与测试，第三条按需补 MG，第四条再取 B-roll。选用稀疏检出时，未取的素材链接需补取对应目录才可打开。

~~~sh
git clone --filter=blob:none --sparse https://github.com/2528078765/XiaoYu-AI-Creater-Studio.git
git -C XiaoYu-AI-Creater-Studio sparse-checkout set config skills examples tests orca
git -C XiaoYu-AI-Creater-Studio sparse-checkout add assets/motion
git -C XiaoYu-AI-Creater-Studio sparse-checkout add assets/b-roll
~~~

## 从哪个环节接单

| 输入 | 技能 | 交付与停止位置 |
| --- | --- | --- |
| 一句话、半成品或返修意见 | [XiaoYu-Director](skills/xiaoyu-director/SKILL.md) | [单期工作单](skills/xiaoyu-director/references/episode.md)，同一期查原回执 |
| 一个受众问题 | [XiaoYu-Research](skills/xiaoyu-research/SKILL.md) | 基线、第一镜、必拍证据，等选定 |
| 已选题或局部稿件 | [XiaoYu-Script](skills/xiaoyu-script/SKILL.md) · [XiaoYu-Say](skills/xiaoyu-say/SKILL.md) | 正文、实测卡、连续拍摄块，交本人拍摄 |
| 未剪原片、补录 | [XiaoYu-Cut](skills/xiaoyu-cut/SKILL.md) | 全长带声字幕候选、灰区，等本人锁版 |
| 已锁工程或本人手剪 | [XiaoYu-Edit](skills/xiaoyu-edit/SKILL.md) · [XiaoYu-Media](skills/xiaoyu-media/SKILL.md) | 保护操作、插入有来源的画面与动效、交预览，等正式导出决定 |
| 成片与授权图源 | [XiaoYu-Cover](skills/xiaoyu-cover/SKILL.md) | 竖横双版、标题与本地投稿素材 |
| 投稿包、授权或回执 | [XiaoYu-Publish](skills/xiaoyu-publish/SKILL.md) | 逐端检查，登录和最终点击交本人 |
| 数据、平台反馈或改稿 | [XiaoYu-Review](skills/xiaoyu-review/SKILL.md) | 同期对照、证据范围、反例与一次实验 |
| 任一内容决策 | [XiaoYu-Compliance](skills/xiaoyu-compliance/SKILL.md) | 逐端差异、隐私处理、来源与未决项 |

一期只处理一个核心问题，返修接回同一期的基准和手改。本人锁版、精剪导出、平台填单和最终投稿分别核准。上次的同意不跨期或跨版本生效。详见[完整合成案例](examples/episode.md)。

## 依赖与能力边界

- 直接阅读技能只需能加载 Markdown 的 Agent。安装、剪点表、SRT、素材检索和基础测试使用 Python 标准库。自然听感、镜头连贯、事实、授权和平台审核仍需实际核验。
- [粗剪工具](skills/xiaoyu-cut/references/tools.md)可把完成标注的单轨素材渲染成带声预览。另需自行准备含 libx264、AAC、subtitles 滤镜的 FFmpeg、ffprobe 与可显示目标语言的字体。复杂多轨、真实转录、跟随遮挡和精剪要接可编辑工程。ChatCut 可选，不随包分发。
- [素材检索](skills/xiaoyu-media/SKILL.md)提供本地索引、标签查询和保护区检查。内置合成索引只用于演练，不把文字样例当成实际镜头。图像生成、联网调研和外部服务需另有可用工具与相应许可。
- [Orca 八岗装配](orca/assembly.md)包含岗位提示、模型档位示例和[默认关闭的自动化模板](orca/automations.json)。八岗层安装在 `.xiaoyu-studio/orca/`。模板不负责创建 Bot。麦田及其助手为可选外部工具，未安装时仅制作本地检查单。
- 本项目没有自动投稿、真实账号采数或后台监听。所有案例数据均为合成，不能用来推断服务效果。

## 验收

~~~sh
python -B -X utf8 tests/verify.py
python -B -X utf8 tests/verify.py --video
python -B -X utf8 tests/verify.py --assets
~~~

第二条额外用 FFmpeg 生成测试画面与测试音，渲染、解码并模拟锁版、暂停与错版拒绝。第三条要求已取两组素材，校验内容、授权字段、变体并从临时安装目录试跑真实素材示例。两项可合用。测试在临时工作区执行，不读取你的拍摄材料。无法创建目录链接时该项会显示跳过。实际听审、客户端自动发现、跨岗执行和在线投稿不属于离线验收。

若已有本地 Playwright 和 Chromium，可另运行 `python -B -X utf8 tests/preview_browser.py`，离线核对插画版检索、独立署名、P-A03 长短场景切换及属性导出。

## 许可

原创代码、技能与配套文档采用 [MIT](LICENSE)。逐项明确授权的原创 B-roll 与 MG 采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。使用前查阅[路径范围、署名与修改示例](LICENSING.md)。
