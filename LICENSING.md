# 使用与署名

- 原创代码、技能、岗位模板、合成文字案例和配套文档适用 [MIT](LICENSE)。分发时保留完整版权及许可文字。详见 [MIT 许可](https://opensource.org/license/mit)。
- 只有在 `assets/b-roll/` 或 `assets/motion/` 下且在随附清单中逐项明确标为原创、可再许可的 B-roll 和 MG 作品，适用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（[法律文本](https://creativecommons.org/licenses/by/4.0/legalcode)）。这包括预览图、视频、交互演示和模板中原创的美术与动作。渲染脚本、HTML、JS、着色器、JSX 中的程序实现和参数结构按各包 LICENSE-MIT.txt 许可。同一模板转发时请同时保留两类许可。素材随安装迁移后仍按原清单识别。未登记的文件、用户导入的素材或外部链接不享有这项授权。
- 署名时沿用清单给出的作者、作品名、版权和来源，保留许可链接、提供的声明与既有改动说明，标明本次修改，勿暗示作者代言。下面的示例请替换括号内的信息。

> 《会员抽屉开合》 B01 © [XiaoYu-AI-Creater-Studio](https://github.com/2528078765/XiaoYu-AI-Creater-Studio)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。原版移除音轨和容器中的附加信息，渲染改为外部依赖和本机字体名。本次另改为竖屏并裁去前两秒。

以对应素材目录中 index.json 的 attribution、changes 和 LICENSE.md 为准。集成时统一文本末尾换行、清理行尾空格并重算索引与 SHA256SUMS。视频未改。B17–B21、D01 和全部 60 张 MG 预览图仅移除完整的嵌入色彩配置段，保留其余 JPEG 字节，未重新编码。再打包前运行 `python -B -X utf8 tests/verify.py --assets`，核对预览图容器、条目和变体的摘要及大小。

外部工具、商标、插件、音乐、音效、字体、截图和其他第三方资源各守原条款。入包前逐项核对来源与再授权范围，包括容器中嵌入的资源。不能确认的素材排除。仓库不分发第三方编辑器、插件、技能快照、模型、平台页面或个人原片。
