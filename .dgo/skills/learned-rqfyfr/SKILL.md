---
name: learned-rqfyfr
description: Learned DGOCoder workflow for "tôi muốn chỉnh sửa về phần tra cứu thiết bị chuẩn"
version: 1.0.0
metadata:
  dgo:
    kind: success
    generated: true
    source: learning-memory
    reason: "reusable complex intent"
---

# tôi muốn chỉnh sửa về phần tra cứu thiết bị chuẩn

## When to Use
tôi muốn chỉnh sửa về phần tra cứu thiết bị chuẩn

## Quick Reference
- Provider/model used when learned: deepseek/deepseek/deepseek-v4-pro
- Learned from session: session-mqq2wzg5-sgal4127
- Last updated: 2026-06-23T05:04:19.155Z

## Procedure
1. Start from the files and areas listed below instead of rediscovering the workspace from scratch.
2. Reuse the same tool sequence when it still matches the current request.
3. <think>
The user wants to edit the "tra cứu thiết bị chuẩn" (standard equipment lookup) section. From the project structure, I know there's:

1. `src/routes/equipment.tsx` - the equipment route/page
2. `src/data/equipment.ts` - the equipment data
3. `src/data/drones.ts` - the drones data (which we already added DJI Air 2S to)

Let me read both files to show the user what's there and where to edit.
</think>



:::tool read_file
{
  "path": "src/routes/equipment.tsx",
  "startLine": 1,
  "endLine": 60
}
:::



:::tool read_file
{
  "path": "src/data/equipment.ts",
  "startLine": 1,
  "endLine": 60
}
:::

<think>
Let me continue reading both files to see the full content.
</think>



:::tool read_file
{
  "endLine": 120,
  "path": "src/routes/equipment.tsx",
  "startLine": 60
}
:::



:::tool read_file
{
  "endLine": 90,
  "path": "src/data/equipment.ts",
  "startLine": 60
}
:::

<think>
Now I have a clear picture of the "tra cứu thiết bị chuẩn" section. The user wants to edit it. Let me present the structure clearly:

1. **Trang giao diện**: `src/routes/equipment.tsx` — hiển thị bảng drone + các nhóm thiết bị
2. **Dữ liệu drone**: `src/data/drones.ts` — danh sách dron
[truncated]
4. After code edits, run the same verification style recorded in this skill or the nearest project-level compile/test command.

## Files and Areas
- src/routes/equipment.tsx
- routes/equipment.tsx
- src/data/equipment.ts
- data/equipment.ts

## Useful Tools
- read_file

## Pitfalls
- None recorded

## Verification
- Run the closest project compile/test command after edits.
