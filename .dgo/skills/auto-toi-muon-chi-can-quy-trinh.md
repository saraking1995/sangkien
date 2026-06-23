---
name: auto-toi-muon-chi-can-quy-trinh
description: Auto-learned playbook — Tôi muốn chỉ cần quy trình chung thôi, tôi không cần các nội dung từng hiện trường cụ thể. Giúp tôi loại bỏ các nội dung đó
category: auto-learned
---

# Tôi muốn chỉ cần quy trình chung thôi, tôi không cần các nội dung từng hiện trường cụ thể. Giúp tôi loại bỏ các nội dung đó

> Auto-generated from a successful agent session. Review and edit freely — delete this file if it is not useful.

## Steps that worked

1. Read `src/data/modules.ts`
2. Read `src/lib/scene-meta.ts`
3. Read `src/components/app-sidebar.tsx`
4. Read `src/routes/index.tsx`
5. Read `src/data/types.ts`
6. Read `src/routes/checklist.$sceneType.tsx`
7. Read `src/data/modules.ts`
8. Search for `moduleBySceneType|export const`
9. Search for `moduleBySceneType`
10. Run `powershell -Command "(Get-Content 'src/data/modules.ts').Length"`
11. Run `powershell -Command "Get-Content 'src/data/modules.ts' -Tail 20"`
12. Run `powershell -Command "$lines = Get-Content 'src/data/modules.ts' -TotalCount 255; $lines -join \"`n\""`
13. Run `powershell -Command "[System.IO.File]::ReadAllLines((Resolve-Path 'src/data/modules.ts'), [System.Text.UTF8Encoding]::ne`
14. Read `temp_modules_top.txt`
15. Run `powershell -Command "$all = [System.IO.File]::ReadAllLines((Resolve-Path 'src/data/modules.ts'), [System.Text.UTF8Encodi`
16. Run `powershell -Command "$all = [System.IO.File]::ReadAllLines((Resolve-Path 'temp_modules_top.txt'), [System.Text.UTF8Encod`
17. Run `powershell -Command "$all = [System.IO.File]::ReadAllLines((Resolve-Path 'src/data/modules.ts'), [System.Text.UTF8Encodi`
18. Search for `module_death|module_property|module_traffic|module_fire`
19. Search for `module_general|moduleById|moduleBySceneType|generalPrinciples`
20. Run `powershell -Command "(Get-Content 'src/data/modules.ts').Length"`
21. Search for `module`
22. Edit `src/data/types.ts`
23. Edit `src/lib/scene-meta.ts`
24. Edit `src/components/app-sidebar.tsx`

## Files involved

- src/data/types.ts
- src/lib/scene-meta.ts
- src/components/app-sidebar.tsx

## Verification

```bash
powershell -Command "(Get-Content 'src/data/modules.ts').Length"
```
