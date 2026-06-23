---
name: learned-1jv3wzn
description: Learned DGOCoder workflow for "Tôi muốn sửa nội dung ở Quy trình chung thì làm như thế nào"
version: 1.0.0
metadata:
  dgo:
    kind: success
    generated: true
    source: learning-memory
    reason: "reusable complex intent"
---

# Tôi muốn sửa nội dung ở Quy trình chung thì làm như thế nào

## When to Use
Tôi muốn sửa nội dung ở Quy trình chung thì làm như thế nào

## Quick Reference
- Provider/model used when learned: deepseek/deepseek/deepseek-v4-pro
- Learned from session: session-mqq2wzg5-sgal4127
- Last updated: 2026-06-23T03:58:29.340Z

## Procedure
1. Start from the files and areas listed below instead of rediscovering the workspace from scratch.
2. Reuse the same tool sequence when it still matches the current request.
3. <think>
The user wants to know how to edit the content of "Quy trình chung" (General Procedure). From earlier work, I know this is a module in `src/data/modules.ts`. Let me read the relevant section of that file to show the user where "Quy trình chung" is defined and how to edit it.

Let me read the modules.ts file around the "general" module section.
</think>



:::tool grep
{
  "pattern": "Quy trình chung",
  "include": "src/**"
}
:::

<think>
"Quy trình chung" appears in `src/lib/scene-meta.ts` line 16 and `src/components/app-sidebar.tsx` line 41. But the actual content of the "Quy trình chung" module (the sections, steps, checklist items) is in `src/data/modules.ts`. Let me find the "general" module in modules.ts.

Let me search for module_general or the general module content.
</think>



:::tool grep
{
  "include": "src/data/modules.ts",
  "pattern": "module_general"
}
:::

<think>
Let me read the general module section from modules.ts to show the user.
</think>



:::tool read_file
{
  "path": "src/data/modules.ts",
  "startLine": 7,
  "endLine": 120
}
:::

<think>
Now I can clearly see the structure. The "Quy trình chung" content is in `src/data/modules.ts`
[truncated]
4. After code edits, run the same verification style recorded in this skill or the nearest project-level compile/test command.

## Files and Areas
- lib/scene-meta.ts
- components/app-sidebar.tsx
- data/modules.ts
- src/data/modules.ts

## Useful Tools
- grep
- read_file

## Pitfalls
- None recorded

## Verification
- Run the closest project compile/test command after edits.
