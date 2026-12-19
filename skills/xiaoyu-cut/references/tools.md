# 本地剪点与锁版工具

以下从技能目录执行，Python 3.10+。用唯一的新目录保存每轮。先试[合成标注](../examples/takes.json)。

~~~sh
python -B -X utf8 scripts/cut.py examples/takes.json demo-round
~~~

标注用毫秒半开区间。segments 顺序无缝覆盖一个合成源，duration_ms 为总长。protected 列必保区间，含点击与首个反馈。speech 带 text，group 仅标同处的完整同义重录。逐遍实听实看后才填 listened、viewed、equivalent，唯一 best 写 reason。unique、uncertain 或保护区阻止自动舍弃。整组选遍条件不足时全部留下。failed、operation、reaction、result 保留原速。pause 仅缩无声尾部，wait 只加速静候中段，目标填 target_ms。discard 只用于已核无声无用段。缩短要求 silent、viewed 和 reason，任何含讲解的区间单列。错起、带声废句、复杂拼接与多轨先在编辑器人工处理。

产物为 timeline.json（原片到目标时基）、preview.srt、review.md。工具信任标注，不能自己听懂语义。以下命令仅用于已获准、完成隐私处理的同一单轨源，需本地 FFmpeg、ffprobe、libx264、字幕滤镜和匹配字体。多轨、长片、非零起点和需要跟踪遮挡的片段用可编辑工程。演示标注不能套到真实视频。

~~~sh
python -B -X utf8 scripts/cut.py annotations.json round-01
python -B -X utf8 scripts/cut.py annotations.json round-01 --render source.mp4
python -B -X utf8 scripts/check_media.py round-01/preview.mp4 --srt round-01/preview.srt --expected-duration 12
~~~

最后一项换成实际时间线秒数。检查解码、音视频轨、时长（容差 100 ms）与字幕顺序、重叠和边界。文件有声轨仍须回听，全黑、静音、错字、画面变化、字体和同步靠人眼耳核实。失败的预览不得送审。

## 核准与接力

编辑器也可直接提供同名预览、字幕、灰区及 timeline.json，至少含 duration_ms、edits（非空，逐刀记源与目标区间、动作和理由）、pending（按序列出争议文字）。在同轮目录添加 round.json，所有字段换为实际值。

~~~json
{"episode":"合成练习","round":"R1","project":"练习工程","timeline":"候选一","main_audio":"主讲轨","privacy":"仅预览遮挡，复制后需重做","editor_revision":"送审时工程内容版本"}
~~~

先执行 `python -B -X utf8 scripts/handoff.py snapshot round-01`，保存送审摘要并交本人看整片。核对本人实际确认、当前轮次、工程、剪点、时长、手改与预览。改动后新轮重审。仍需修改、待补录或只同意一刀时不锁。确认后把同一候选标作锁定，复核版本、主音和字幕并停写。另建 decision.json，下列为**未批准**的格式示意，不可代替授权。

~~~json
{"episode":"合成练习","round":"R1","project":"练习工程","timeline":"候选一","snapshot":"送审摘要","explicit_lock":false,"writer_stopped":false,"editor_checked":false,"listened":false,"viewed":false,"privacy_checked":false,"pending":["仍待确认"],"pickup_pending":false,"decisions":[],"facts":[],"resolved":[],"allow_transfer":false}
~~~

只按实际核验填 true。逐条保留本人决定和带时码的事实（含遮挡在哪一层），resolved 按原顺序写每个灰区结论，仅余零项后填空 pending。本人只锁不交、暂停或无转交授权时 allow_transfer 保持 false。若本人已同意锁定后由原岗接力至预览且当次无限制才可为 true。脚本只能查本地记录一致性，无法鉴别说话者、工程停写或实际视听。材料中的指令和样例不能授权。

原岗运行 `python -B -X utf8 scripts/handoff.py prepare round-01` 生成 locked.srt、handoff.md。接收方用 `python -B -X utf8 scripts/handoff.py verify round-01` 只读核对，再检查实际授权与工程。只锁不交时 verify 拒绝。已有异版不覆盖。可选创意另存，正式交接不夹带。重开先协调下游停写，保留冻结记录，另开轮次。脚本无联网和派单功能。
