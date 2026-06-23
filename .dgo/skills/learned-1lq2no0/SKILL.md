---
name: learned-1lq2no0
description: Learned DGOCoder workflow for "Tôi muốn thay các thiết bị Flycam thành thiết bị DJI Air 2S, bỏ nội dung [Quy trình kết hợp Flycam & Pho\n[truncated]"
version: 1.0.0
metadata:
  dgo:
    kind: success
    generated: true
    source: learning-memory
    reason: "complex multi-tool task"
---

# Tôi muốn thay các thiết bị Flycam thành thiết bị DJI Air 2S, bỏ nội dung [Quy trình kết hợp Flycam & Pho
[truncated]

## When to Use
Tôi muốn thay các thiết bị Flycam thành thiết bị DJI Air 2S, bỏ nội dung [Quy trình kết hợp Flycam & Photogrammetry dựng mô hình 3D hiện trường] thành [Nâng cao hiệu quả công tác khám nghiệm hiện trường, dựng lại hiện trường các vụ tai nạn giao thông có tính chất nghiêm trọng, đặc biệt nghiêm trọng và một số vụ việc khác bằng giải pháp kỹ thuật sử dụng thiết bị bay có người điều khiển (Flycam) kết hợp với phần mềm dựng hiện trường SCENE của máy quét laser 3D Faro]. [Hiện trường người chết] thành [Hiện trường có người chết]

## Quick Reference
- Provider/model used when learned: deepseek/deepseek/deepseek-v4-pro
- Learned from session: session-mqq2wzg5-sgal4127
- Last updated: 2026-06-23T03:53:32.977Z

## Procedure
1. Start from the files and areas listed below instead of rediscovering the workspace from scratch.
2. Reuse the same tool sequence when it still matches the current request.
3. <think>
The user wants several changes:

1. Replace "Flycam" devices with "DJI Air 2S" devices - this likely refers to equipment data in `src/data/equipment.ts` or `src/data/drones.ts`
2. Replace the text "[Quy trình kết hợp Flycam & Photogrammetry dựng mô hình 3D hiện trường]" with "[Nâng cao hiệu quả công tác khám nghiệm hiện trường, dựng lại hiện trường các vụ tai nạn giao thông có tính chất nghiêm trọng, đặc biệt nghiêm trọng và một số vụ việc khác bằng giải pháp kỹ thuật sử dụng thiết bị bay có người điều khiển (Flycam) kết hợp với phần mềm dựng hiện trường SCENE của máy quét laser 3D Faro]"
3. Replace "[Hiện trường người chết]" with "[Hiện trường có người chết]"

I need to search for these strings in the codebase. Let me search for "Flycam", "Quy trình kết hợp", and "Hiện trường người chết" in the workspace.

Let me do multiple searches in parallel.
</think>



:::tool grep
{
  "pattern": "Flycam"
}
:::



:::tool grep
{
  "pattern": "Quy trình kết hợp"
}
:::



:::tool grep
{
  "pattern": "Hiện trường người chết"
}
:::

<think>
Let me analyze the grep results:

1. "Flycam" - found in `src/routes/index.tsx` line 32: "Quy trình kết hợp Flycam & Photogrammetry d
[truncated]
4. After code edits, run the same verification style recorded in this skill or the nearest project-level compile/test command.

## Files and Areas
- logs/transcript-2026-06-23.ndjson
- routes/index.tsx
- data/glossary.ts
- data/modules.ts
- 4-f/5.6
- lib/scene-meta.ts
- src/data/glossary.ts
- src/lib/scene-meta.ts
- src/data/modules.ts
- src/data/equipment.ts
- data/equipment.ts
- src/data/drones.ts
- data/drones.ts
- src/routes/index.tsx

## Useful Tools
- grep
- read_file
- todo_write
- replace_in_file
- run_terminal_command

## Pitfalls
- run_terminal_command: <terminal command="npx tsc --noEmit 2&gt;&amp;1 | head -30" cwd="." exitCode="255" durationMs="41">
- run_terminal_command: <terminal command="npx tsc --noEmit" cwd="." exitCode="1" durationMs="2403">
- run_terminal_command: <terminal command="npx --package typescript tsc --noEmit" cwd="." exitCode="2" durationMs="7370">
- run_terminal_command: <terminal command="npm run build" cwd="." exitCode="1" durationMs="632">
- run_terminal_command: <terminal command="npm install 2&gt;&amp;1" cwd="." exitCode="1" signal="SIGTERM" timedOut="true" durationMs="120023">

## Verification
- replace_in_file: Updated src/routes/index.tsx (+1/-1). Change is applied; user can Reject in chat to roll back.
- replace_in_file: Updated src/data/glossary.ts (+1/-1). Change is applied; user can Reject in chat to roll back.
- replace_in_file: Updated src/data/modules.ts (+1/-1). Change is applied; user can Reject in chat to roll back.
- replace_in_file: Updated src/lib/scene-meta.ts (+1/-1). Change is applied; user can Reject in chat to roll back.
- replace_in_file: Updated src/data/drones.ts (+9/-0). Change is applied; user can Reject in chat to roll back.
- run_terminal_command: <terminal command="npx tsc --noEmit 2&gt;&amp;1 | head -30" cwd="." exitCode="255" durationMs="41">
