# XiaoYu-AI-Creater-Studio

把一人自媒体短视频从选题、脚本、口播、粗剪、精剪包装、封面、本地发布包到数据复盘串成一套可复现的工作流。你也可以只带一段口播、一份手剪成片或一张发布清单，从当前进度直接接入。

> **阅读导航**：本说明分为上下两部分——**上半部分（For Humans）**介绍项目定位、适配边界、动效与镜头预览、仓库目录、11 个 Skill 与开源许可；**下半部分（For Agents）**提供可直接复制的一键启动提示词与写给 Agent 的标准自动安装与配置手册。

---

## 上半部分：给人看（For Humans）

### 1. 适配边界声明（使用前先看）

> **请按实际运行环境选择用法，避免误解能力范围：**
>
> - **完整「八岗 AI 员工工作室」目前仅适配 Orca**：包含 8 个独立 Bot 岗位模板、私聊主入口与执行子聊隔离、跨岗唯一交接约束、L1–L5 模型分档路由示例，以及默认关闭的定时自动化提示模板；**暂未适配其他多 Agent 框架**。
> - **单一 Codex / Claude Code 等单 Agent**：无法实现多岗分工、自动跨岗交接与定时自动化，**仅能**在单会话内按阶段顺序复用本仓库的 11 个 Skill、本地 Python 脚本和可分发素材库。
> - **外部工具边界**：FFmpeg、ChatCut、图像生成工具与麦田发布工具均为可选外部依赖，**不随包分发**；未接入时，对应环节会降级交付本地文案稿、可执行剪点表、时间码方案或本地发布检查单，不自动登录、不自动投稿、不联网采数。

---

### 2. 素材与动效展示（精选动图直出）

仓库随附两套可离线浏览、逐项明确授权的原创 CC BY 4.0 素材包：

- **MG 解说动画**（58 个可编辑动画模板 + 1 张静态提示卡，另含 `T06` 的插画变体 `T06-R02`）：[完整预览与参数说明](assets/motion/README.md) · [机器索引](assets/motion/index.json) · [许可与署名](assets/motion/LICENSE.md)
- **B-roll 辅助镜头**（21 条 1080p / 30fps 无声视频 + 1 套 Canvas 交互演示，共 22 项）：[选片与重绘说明](assets/b-roll/README.md) · [机器索引](assets/b-roll/index.json) · [许可与署名](assets/b-roll/LICENSE.md)

#### 精选 MG 动画示例（4 个代表模板）

| 模板预览 | 模板预览 |
| :---: | :---: |
| ![T05 Agent分工与交付](docs/showcase/mg-t05-agent-workflow.gif)<br>**`T05` Agent分工与交付**<br>多 Agent 并行拆单、汇合与交付清单打勾，适合讲协作流程与分工结构 | ![T03 观点对比盖章](docs/showcase/mg-t03-contrast-stamp.gif)<br>**`T03` 观点对比盖章**<br>旧做法划线降灰 + 新方案弹出盖章，适合口播里的反差对比与核心结论 |
| ![T04 额度槽与双柱](docs/showcase/mg-t04-quota-bars.gif)<br>**`T04` 额度槽与双柱**<br>消耗槽回落、核心比例揭晓与双柱对照，适合讲成本、配额与前后量化差异 | ![M06 本地与云端协作](docs/showcase/mg-m06-local-cloud.gif)<br>**`M06` 本地与云端协作**<br>本地提交任务、云端 GPU 运转与结果回传，适合解释端云分工与执行原理 |

#### 精选 B-roll 镜头示例（2 个代表镜头）

| 镜头预览 | 镜头预览 |
| :---: | :---: |
| ![B17 芯片上电与数据传输](docs/showcase/broll-b17-ai-chip.gif)<br>**`B17` 芯片上电与数据传输**<br>硬件上电与电路光脉冲扩散，适合模型推理、算力与请求流转段落的节奏衔接 | ![B21 夜航](docs/showcase/broll-b21-nighttide.gif)<br>**`B21` 夜航**<br>星空鲸鱼与夜间电车并行过渡，适合氛围留白、章节转场或片尾收束 |

> 下载对应素材包后，用浏览器直接打开本地 `assets/motion/index.html` 或 `assets/b-roll/index.html` 即可离线检索、试播并复制署名（无需联网）。

---

### 3. 仓库目录结构

```text
XiaoYu-AI-Creater-Studio/
├── skills/                     # 11 个短视频工作流 Skill（含 SKILL.md、参考规范、脚本与合成示例）
│   ├── xiaoyu-director/        # 总控、单期工作单与返修协调
│   ├── xiaoyu-research/        # 选题、可比样本与第一镜证据
│   ├── xiaoyu-script/          # 口播正文、实测操作卡与拍摄块
│   ├── xiaoyu-say/             # 中文口播试念与局部改写
│   ├── xiaoyu-cut/             # 粗剪、带声字幕预览与锁版接力脚本（cut.py / check_media.py / handoff.py）
│   ├── xiaoyu-edit/            # 精剪包装、小窗聚焦、字幕与声音质检
│   ├── xiaoyu-media/           # 本地素材语义检索与保护区检查脚本（search.py / example.py）
│   ├── xiaoyu-cover/           # 3:4 与 4:3 双比例封面方案及分端发布素材
│   ├── xiaoyu-publish/         # 本地发布清单、可选麦田填单与只读回查
│   ├── xiaoyu-review/          # 同口径数据追踪与创作返修复盘
│   └── xiaoyu-compliance/      # 分平台预审、隐私遮挡与分版审查
├── orca/                       # Orca 八岗手工装配资料（仅适配 Orca）
│   ├── roles/                  # 8 个岗位提示模板（director / research / script / cut / edit / cover / publish / review）
│   ├── assembly.md             # 八岗装配步骤、共用边界与模型路由说明
│   └── automations.json        # 默认全部关闭的定时提示模板（周一选题、日报）
├── assets/
│   ├── b-roll/                 # 21 条无声 1080p 视频 + 1 套交互演示 + 离线选片页、源码与 SHA256SUMS
│   └── motion/                 # 58 个 MG 模板 + 1 张静态卡 + T06-R02 变体 + 离线播放器与 SHA256SUMS
├── docs/
│   └── showcase/               # 本 README 直出展示用的 6 张轻量动图（4 个 MG + 2 个 B-roll）
├── config/
│   └── studio.example.json     # 本地配置模板（受众、平台、时区、岗位映射与 L1–L5 模型路由示例）
├── examples/
│   └── episode.md              # 一期完整合成演练案例（演示剪点保护、灰区审片与复盘口径）
├── tests/
│   ├── verify.py               # 离线安装、剪点、锁版拒绝与可选素材校验测试
│   └── preview_browser.py      # 可选 Playwright + Chromium 离线预览页 UI 自检
├── studio.py                   # 离线安装、校验、合成演练与安全卸载 CLI
├── LICENSE                     # MIT 开源许可全文（代码、技能与文档）
└── LICENSING.md                # 双轨许可范围、CC BY 4.0 素材署名示例与 showcase 动图来源清单
```

关键入口文件直达：
- 装配与配置：[Orca 八岗装配指南](orca/assembly.md) · [默认关闭的自动化模板](orca/automations.json) · [本地配置示例](config/studio.example.json)
- 演练与测试：[完整合成案例](examples/episode.md) · [安装脚本](studio.py) · [离线校验测试](tests/verify.py) · [预览页自检](tests/preview_browser.py)
- 许可文件：[MIT 许可](LICENSE) · [双轨许可与署名说明](LICENSING.md)

---

### 4. 11 个 Skill 逐一介绍

按短视频实际制作链路排列。每一期聚焦一个核心问题；你可以从头跑完，也可以从任意中间环节接入（详见[完整合成案例](examples/episode.md)）。

| 顺序 | Skill | 做什么 | 输入什么 | 产出什么 | 在哪一步停下等本人拍板 |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | [xiaoyu-director](skills/xiaoyu-director/SKILL.md) | 确定当期阶段与唯一接手人，维护单期工作单、手工插入接入、返修定位与跨岗协调 | 一句话想法、半成品目录、手改版本或返修批注 | [单期工作单](skills/xiaoyu-director/references/episode.md)、当期版本定位、证据缺口与下一步路由 | 每到阶段交接、授权扩界、版本冲突或需要外部动作前即停下请本人决定 |
| 2 | [xiaoyu-research](skills/xiaoyu-research/SKILL.md) | 做周选或单题调研，筛查可比样本、拆分观察与推断、设计第一镜与必拍实证 | 受众问题、方向候选、获准引用的样本与既有结论 | 候选选题卡（问题、证据与反证、第一镜、必拍操作、缺口与推荐理由） | 交出候选卡后停下，等本人选定方向并批准继续后才交接给脚本 |
| 3 | [xiaoyu-script](skills/xiaoyu-script/SKILL.md) | 把已选方向转为可开拍的讲述结构、实测操作流程与连续录制安排 | 确认的选题、草稿、产品一手事实或实测意图 | 提词正文、自由操作卡（含成功证据与失败分支）、连续拍摄块与备料清单 | 交付稿件与实测卡后停下，交给本人实拍；摄制、付费素材与工程另行授权 |
| 4 | [xiaoyu-say](skills/xiaoyu-say/SKILL.md) | 对中文口播做独立试念与局部改写，顺气口、拆长句，严守原句、数字、否定词与限定条件 | 指定口播片段、须保留原句及说话者真实边界 | 可直接开口念的自然段、发音与断句备忘（按需附修前修后对照） | 仅交付局部改写稿，不替代真人听审、不重写整期，也不自动固化为长期风格 |
| 5 | [xiaoyu-cut](skills/xiaoyu-cut/SKILL.md) | 处理真人口播、实操录屏、双轨与补录粗剪，按真实音画择优、保住操作过程并输出灰区 | 未剪原片、双轨/补录素材或标注文件（配合[本地工具](skills/xiaoyu-cut/references/tools.md)） | 全长带声基础字幕候选预览、剪辑事实、灰区列表与锁版交接单 | 交带声候选与灰区后停下（即使零争议），必须等本人明确锁版并核准交接范围 |
| 6 | [xiaoyu-edit](skills/xiaoyu-edit/SKILL.md) | 从粗剪锁定副本或本人手剪接入，完成口播精剪、小窗聚焦、字幕校对、动效、声音与分版 | 已核验的 02 锁定工程副本，或本人手剪 MP4 + 同版字幕 / 独立双轨 | 全长带声精剪预览、可编辑工程定位、同版精剪 SRT、差异区间与未验清单 | 交带声预览与审片记录后停下，必须等本人明确同意该预览才导出正式成片 |
| 7 | [xiaoyu-media](skills/xiaoyu-media/SKILL.md) | 在本地授权 B-roll / MG 索引中按语义检索，结合实操保护区给出入出点、避让与署名方案 | 口播原句与意图、目标时间段、实操保护区毫秒区间及本地 `index.json` | 含来源、许可、入出点、摆放区、回切点与署名的插入建议及参数 JSON | 只交付插入建议、参数与署名清单，不自动写入时间线，缺现场实证时列补拍等本人决定 |
| 8 | [xiaoyu-cover](skills/xiaoyu-cover/SKILL.md) | 依据正式成片提炼可查证的视觉主张，输出 3:4 与 4:3 双比例封面方案及分端发布文案 | 当期正式成片、真实结果、授权图源及本人指定原句 | 选定双比例 PNG（`发布/封面/cover-3x4.png` 与 `cover-4x3.png`）及 `发布/发布素材.md` | 选定构图方案或涉及付费生图前停下；成图后仅完成本地交接，不上传 |
| 9 | [xiaoyu-publish](skills/xiaoyu-publish/SKILL.md) | 组装本地唯一暂存发布包并逐端核对版本、封面、文案与技术指标；可选指导麦田填单与只读回查 | 正式成片目录、封面与发布素材、当期平台授权清单或本人已点后的回执 | 分端核对表、本地暂存包检查结果，以及按授权回查后的平台状态报告 | 登录、上传、填单、改旧稿、换片、定时与最终点击逐项分别确认，登录与最终点击始终交本人 |
| 10 | [xiaoyu-review](skills/xiaoyu-review/SKILL.md) | 对平台表现与创作返修做同平台、同口径追溯，区分偶发反馈、本人偏好、可复用方法与反例 | 授权范围内的平台数据快照、状态通知、本人审片反馈或改稿记录 | 可核事实表、证据缺口与未知项、反例说明，以及下期一项可验证实验 | 只给复盘与实验建议；是否把某条经验写入长期偏好或调整规则，必须由本人明确同意 |
| 11 | [xiaoyu-compliance](skills/xiaoyu-compliance/SKILL.md) | 贯穿选题、脚本、画面、字幕与发布包，按[七端问题单](skills/xiaoyu-compliance/references/platforms.md)逐端预审打码、版权与分版 | 目标平台列表、当期稿件/时码、敏感界面位置、素材权限或审核反馈 | 逐端处理表（保留/调整/暂缓）、共同母版与分叉策略、遮挡层级与未决项 | 给出风险分类、替代方案与未核项后停下，涉及暂缓某端、删改承诺或换素材交本人拍板 |

---

### 5. 开源许可与素材署名速览

- **原创代码、技能、岗位模板、合成案例与配套文档**：采用 [MIT 许可](LICENSE)。
- **逐项明确授权的原创 B-roll、MG 及 `docs/showcase/` 展示动图**：采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)；素材包内的程序实现与参数结构另按各包 `LICENSE-MIT.txt` 许可。
- 使用或再分发素材前，请阅读 [LICENSING.md](LICENSING.md) 中的路径范围、署名格式、改写示例与第三方资源边界。

---

## 下半部分：给 Agent 看（For Agents：自动安装与配置手册）

### 给人类读者的一句一键启动提示词

把下面这句话直接复制发给 **Orca 中的 Agent**，它就会按本手册完成环境预检、确认关键选项、本地安装、离线验证与装配准备（不会擅自创建 Bot、开启自动化或登录外站）：

```text
请先读取 https://github.com/2528078765/XiaoYu-AI-Creater-Studio 的 README.md 下半部分《For Agents：自动安装与配置手册》，严格按其中的 5 个步骤为我完成环境预检、确认关键配置、本地安装与离线验证，并在任何需要我拍板的步骤（目标目录、素材选择、创建或修改 Bot、开启定时任务）前先停下来向我确认。
```

---

### 给 Agent 的标准执行手册（Runbook）

> **适配范围声明（Agent 必读）**：
>
> - **本完整配置手册仅适配 Orca Agent**。
> - 如果当前接单的是**单一 Codex、Claude Code 或其他非 Orca Agent**：你**只能**执行单 Agent 范围的 Skill、脚本、可选素材安装与 `.xiaoyu-local.json` 配置（`mode` 保持 `"single"`），**必须跳过**第 4 步中的 Orca 八岗 Bot 与自动化装配，并在汇报中如实告知用户——当前单 Agent 环境无法搭建八岗独立分工、自动跨岗交接与定时自动化。
> - 仓库里的 `studio.py` **只负责复制和校验本地文件**，不会创建 Bot、不会联网、不会登录账号、不会开启自动化，也**不存在**任何自动建 Bot 脚本。严禁虚构不存在的 CLI 参数或能力。

#### 第 1 步：只读环境预检（先查再报，不写文件）

在执行任何克隆或写入之前，先只读检查本机环境，并把实际结果和缺口汇报给用户：

```sh
python --version
git --version
ffmpeg -version
ffmpeg -encoders
orca --version
orca bot list
```

> 说明：macOS / Linux 可将 `python` 替换为 `python3`。检查要点：
> 1. **Python ≥ 3.10**（安装、演练与素材检索必需；仅重绘 `B01–B16` 且采用 `assets/b-roll/source/requirements.txt` 时才另需 Python ≥ 3.12）。
> 2. **Git**（拉取或稀疏检出仓库用）。
> 3. **FFmpeg 与 `libx264`**（可选；用于粗剪带声渲染与 `example.py --clip` 导 3 秒样片，缺失不阻断核心安装与纯文本演练）。
> 4. **`orca --version` 与 `orca bot list`**（仅在用户打算启用 Orca 八岗时需要；若无 `orca` 命令，则按单 Agent 路径处理并如实告知）。

#### 第 2 步：动手前必须向用户确认的 4 件事

向用户汇报预检结果的同时，**一次性问清以下 4 项**，未得到明确答复前不要写入目标工作区：

1. **安装目标工作区路径（`--target`）**：全新目录还是已有项目根目录？（必须为真实本地路径，不能是本仓库根目录，也不能是符号链接或 Windows 重解析点/Junction。）
2. **是否安装可选素材库**：仅安装工作流 / 加装 MG（`--with-assets motion`）/ 加装 B-roll（`--with-assets b-roll`）/ 两组全部加装？
3. **创作偏好**：目标受众、目标发布平台、本地时区（默认 `Asia/Shanghai`），以及主要剪辑工具偏好（`manual`、ChatCut 等）。
4. **安装层级**：安装完整 Orca 八岗模板（`--orca`，自动包含全部 11 个 Skill），还是单 Agent 完整 11 个 Skill（默认不加 `--orca`），或按需仅装指定 Skill（`--skill <name>`）？

#### 第 3 步：标准获取、安装与离线验证

##### 3.1 获取仓库（完整克隆或稀疏检出）

完整克隆（包含全部代码、技能、测试、展示动图与两套素材包）：

```sh
git clone https://github.com/2528078765/XiaoYu-AI-Creater-Studio.git
```

如果用户暂时只需要工作流、测试与文档（按需再补大体积素材包），可用稀疏检出：

```sh
git clone --filter=blob:none --sparse https://github.com/2528078765/XiaoYu-AI-Creater-Studio.git
git -C XiaoYu-AI-Creater-Studio sparse-checkout set config skills examples tests orca docs
# 按用户确认结果，按需追加素材包：
git -C XiaoYu-AI-Creater-Studio sparse-checkout add assets/motion
git -C XiaoYu-AI-Creater-Studio sparse-checkout add assets/b-roll
```

##### 3.2 安装到目标工作区（先 `--dry-run` 预检）

所有 `studio.py` 命令均在**本仓库根目录**运行；安装器只写入目标工作区内的 `.agents/skills/xiaoyu-*` 和 `.xiaoyu-studio/`。注意：`--skill` 与 `--orca` 在 `studio.py` 中互斥，不可同时传入。

```sh
# 预检（不写任何文件）
python -X utf8 studio.py install --target <target-dir> --orca --dry-run

# 选项 A：Orca 完整八岗模板（含全部 11 个 Skill + .xiaoyu-studio/orca/）
python -X utf8 studio.py install --target <target-dir> --orca

# 选项 B：单 Agent 完整 11 个 Skill（不含 Orca 模板）
python -X utf8 studio.py install --target <target-dir>

# 选项 C：按需仅装指定 Skill（可重复传 --skill，自动补齐相邻依赖）
python -X utf8 studio.py install --target <target-dir> --skill script
python -X utf8 studio.py install --target <target-dir> --skill cut --skill cover

# 附带素材包（可与上述任一安装命令组合，或用同一安装包追加执行；自动补装 xiaoyu-media）
python -X utf8 studio.py install --target <target-dir> --orca --with-assets motion --with-assets b-roll
```

##### 3.3 校验安装并运行离线合成演练

```sh
# 1. 校验托管文件与 SHA-256 摘要
python -X utf8 studio.py verify --target <target-dir>

# 2. 运行全流程离线合成演练（需已安装含 director 的全套技能；输出目录必须尚不存在）
python -X utf8 studio.py demo --target <target-dir> --output <target-dir>/episodes/demo-01
```

核对 `<target-dir>/episodes/demo-01/` 产出：
- `episode.md`、`R1/timeline.json`、`R1/preview.srt`、`R1/review.md`、`media.json` 均已生成；
- `R1/timeline.json` 中 `duration_ms` 为 `7000`、`pending` 长度为 `1`，整体结果应为 **`10 秒 → 7 秒，待本人审片`**；
- 演练不依赖模型、网络、ChatCut、Orca 或 FFmpeg；若需重跑，必须更换新的 `--output` 目录。

##### 3.4 可选素材包离线演练（仅当安装了 `b-roll` 与 `motion`）

```sh
# 校验 B17 与 T06-R02 摘要，输出 insert.md 与 T06-R02-props.json（不写真实工程）
python -B -X utf8 <target-dir>/.agents/skills/xiaoyu-media/scripts/example.py --assets <target-dir>/.xiaoyu-studio/assets --output <target-dir>/episodes/media-01

# 可选：若本机 FFmpeg 带 libx264，另选全新目录导出 B17 的 3 秒无声样片
python -B -X utf8 <target-dir>/.agents/skills/xiaoyu-media/scripts/example.py --assets <target-dir>/.xiaoyu-studio/assets --output <target-dir>/episodes/media-02 --clip
```

##### 3.5 安装冲突与安全卸载规则

- 同一版本安装包重复运行不会覆盖未改文件，可安全追加 `--orca` 或 `--with-assets`；
- 目标路径若存在同名手工技能目录、被修改或缺失的托管文件、异版记录或目录链接，安装器会直接报错并停止，绝不覆盖用户手改；
- 卸载前先用 `--dry-run` 预检，卸载时仅依据原始安装包与 `.xiaoyu-studio/installed.json` 校验并移除托管文件，**不删除用户自建文件或作品目录**：

```sh
python -X utf8 studio.py uninstall --target <target-dir> --dry-run
python -X utf8 studio.py uninstall --target <target-dir>
```

#### 第 4 步：本地配置与 Orca 八岗装配

##### 4.1 生成工作区本地配置 `.xiaoyu-local.json`

1. 将 `<target-dir>/.xiaoyu-studio/config/studio.example.json` 复制为 `<target-dir>/.xiaoyu-local.json`。
2. 按第 2 步用户确认的结果填写：
   - `mode`：单 Agent 填 `"single"`，Orca 八岗填 `"orca"`；
   - `audience`、`platforms`、`timezone`、`episode_root`、`preferred_editor`、`roles`、`models`；
   - **`platforms_authorized` 默认保持空数组 `[]`**（平台发布权限按期单独授权，禁止预填）。
3. **提醒用户将其排除出 Git**：在目标工作区的 `.gitignore` 中排除 `.xiaoyu-local.json` 与制作目录（如 `episodes/`），避免本地偏好、别名或私人素材被误提交。

##### 4.2 Orca 八岗装配准备（仅 Orca Agent 且用户确认使用 `--orca` 时执行）

1. 读取目标工作区内的 `<target-dir>/.xiaoyu-studio/orca/assembly.md`、`roles/*.md`（共 8 份）以及 `automations.json`。
2. 只读核查当前 Orca 状态与可用模型（按实际引擎替换名称）：
   ```sh
   orca bot list
   orca bot work list
   orca agent models --agent 'codex' --json
   orca orchestration send --help
   ```
3. 为用户整理一份**可直接审核的八岗装配清单**（只整理方案，不擅自落库）：
   - 每个岗位的组合提示词（`assembly.md` 中的「共用边界」+ 对应 `roles/<role>.md` + 工作区路径与 `.agents/skills/` 位置）；
   - 按岗隔离的工具挂载清单（制作工具、只读数据入口、发布工具分开，未装工具明确留空并降级交付）；
   - 按 `studio.example.json` 与 `orca agent models` 实际探测结果整理的模型路由建议（区分目标档位与实际可用型号，Astra 路线优先核查 6.3、不可用再回退 6.2）；
   - 自动化说明：`automations.json` 中的 `周一选题` 与 `日报` 只是默认关闭的提示模板，不是自动导入文件，应先手工演练后再由用户另行决定是否启用。

##### 4.3 硬红线（任何情况下不得越界）

- **严禁**未经用户逐项明确确认擅自创建、修改或覆盖任何已有 Orca Bot；
- **严禁**未经用户逐项明确确认开启 `周一选题`、`日报` 或任何其他定时自动化；
- **严禁**擅自登录外部平台账号、读取/保存密码/Token/Cookie、执行填单/发布动作，或执行 `git push` 推送远程仓库；
- **严禁**把模拟演练结果、未安装的外部工具或目标模型档位汇报成已验证的实机能力；
- 每涉及一项外部或账号级变更，必须先停下来列出具体对象与影响，等待本人明确授权。

#### 第 5 步：交付回执模板与首条试跑指令

##### 5.1 安装完成后必须回传的 5 项可核信息

Agent 完成上述步骤后，必须按以下 5 项逐条回报，不省略、不模糊：

1. **安装路径与校验回执**：目标工作区绝对路径、已装层级（Skill 清单、是否含 `--orca`、是否含 `motion` / `b-roll`）以及 `studio.py verify` 的实际输出。
2. **本地配置摘要**：`.xiaoyu-local.json` 路径及已写入的关键字段（`mode`、受众、平台、时区、编辑工具），明确确认 `platforms_authorized` 为 `[]` 且已提示排除出 Git。
3. **离线演练结果**：`episodes/demo-01` 路径及实际核验结果（确认为 `10 秒 → 7 秒，待本人审片`）；若安装了素材包，一并汇报 `episodes/media-01`（及可选 `media-02`）结果。
4. **环境缺口与未自动执行项**：列出缺失的可选外部工具（如 FFmpeg / `libx264`、ChatCut、图像工具、麦田等），以及尚未创建的 Bot、未开启的自动化模板等全部未执行项。
5. **待本人确认的下一项决定**：给出下一步需要用户拍板的唯一问题（例如是否按清单逐个创建或绑定 Orca Bot，或直接用下方首条指令试跑一期）。

##### 5.2 立即可试的 3 条首条指令

支持自动发现 Skill 的客户端重启或打开目标工作区后即可调用；无自动发现能力时直接指定对应 `.agents/skills/xiaoyu-*/SKILL.md`：

> 用 `$xiaoyu-director` 读取 `episodes/demo-01`，告诉我哪一个剪点还需本人决定。只检查，不写工程，不派单，不发布。

> 用 `$xiaoyu-script` 给第一次做视频的人写一段“怎么确认字幕有没有漏掉否定词”的口播，再给一张现场实测卡。保留听不清的分支。

> 我已有手剪 MP4 和同版字幕。用 `$xiaoyu-edit` 从这里接手，先标出遮挡、点击和后期插入点。只交预览方案。

##### 5.3 仓库离线自测命令（在本仓库根目录执行）

```sh
# 基础离线校验（安装、卸载、依赖闭包、链接完整性、剪点逻辑与配置校验）
python -B -X utf8 tests/verify.py

# 全量离线校验（额外验证 FFmpeg 合成渲染/锁版拒绝 + 两套真实素材包的摘要、授权与样片导剪）
python -B -X utf8 tests/verify.py --video --assets

# 浏览器预览页离线自检（需本机已装 Playwright 与 Chromium）
python -B -X utf8 tests/preview_browser.py
```
