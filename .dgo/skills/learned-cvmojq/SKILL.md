---
name: learned-cvmojq
description: Learned DGOCoder workflow for "[Mọi số hiệu văn bản, điều khoản được đánh dấu “[cần xác minh]” phải đối chiếu văn bản hiện hành trước k\n[truncated]"
version: 1.0.0
metadata:
  dgo:
    kind: success
    generated: true
    source: learning-memory
    reason: "reusable complex intent"
---

# [Mọi số hiệu văn bản, điều khoản được đánh dấu “[cần xác minh]” phải đối chiếu văn bản hiện hành trước k
[truncated]

## When to Use
[Mọi số hiệu văn bản, điều khoản được đánh dấu “[cần xác minh]” phải đối chiếu văn bản hiện hành trước khi áp dụng thực tế.].  [Tài liệu THAM KHẢO nghiệp vụ KTHS · Không thay thế văn bản quy phạm pháp luật · Miễn trừ trách nhiệm] Tôi muốn sửa 2 dòng này thì tìm ở đâu

## Quick Reference
- Provider/model used when learned: deepseek/deepseek/deepseek-v4-pro
- Learned from session: session-mqq2wzg5-sgal4127
- Last updated: 2026-06-23T05:17:37.331Z

## Procedure
1. Start from the files and areas listed below instead of rediscovering the workspace from scratch.
2. Reuse the same tool sequence when it still matches the current request.
3. <think>
The user is asking about two specific text strings that appear as legal disclaimers/warnings in the app:

1. "[Mọi số hiệu văn bản, điều khoản được đánh dấu "[cần xác minh]" phải đối chiếu văn bản hiện hành trước khi áp dụng thực tế.]" — This is a legal disclaimer about verifying document numbers/clauses marked "[cần xác minh]" against current regulations.

2. "[Tài liệu THAM KHẢO nghiệp vụ KTHS · Không thay thế văn bản quy phạm pháp luật · Miễn trừ trách nhiệm]" — This is a disclaimer that this is a REFERENCE document for KTHS (Kỹ thuật Hình sự) operations, does not replace legal documents, and disclaims liability.

From the auto-context, `src/data/legal.ts` was flagged as recently edited. These disclaimers are likely in that file, or possibly in the page header/footer components.

Let me search for these strings in the source files.

The first string ("Mọi số hiệu văn bản") and the second string ("Tài liệu THAM KHẢO") would be distinctive enough to find with grep.

Let me search for both.
</think>



:::tool grep
{
  "pattern": "Mọi số hiệu văn bản",
  "include": "src/**"
}
:::



:::tool grep
{
  "pattern": "Tài liệu THAM KHẢO",
  "include": "src/**"
}
::
[truncated]
4. After code edits, run the same verification style recorded in this skill or the nearest project-level compile/test command.

## Files and Areas
- routes/legal.tsx
- components/app-layout.tsx
- src/routes/legal.tsx
- src/components/app-layout.tsx

## Useful Tools
- grep
- read_file

## Pitfalls
- None recorded

## Verification
- Run the closest project compile/test command after edits.
