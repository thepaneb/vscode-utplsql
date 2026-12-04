---
tipo: readme
status: ativo
locale: th
titulo: "README (th)"
publicar: README.th.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · **ไทย** · [[README.en-GB|English (UK)]]

</div>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Marketplace" src="https://vsmarketplacebadges.dev/version-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Installs" src="https://vsmarketplacebadges.dev/installs-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Downloads" src="https://vsmarketplacebadges.dev/downloads-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://codecov.io/gh/thepaneb/vscode-utplsql"><img alt="Coverage" src="https://codecov.io/gh/thepaneb/vscode-utplsql/branch/main/graph/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.125%2B-007ACC">
  <img alt="Node" src="https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Oracle" src="https://img.shields.io/badge/Oracle-12.1%2B-F80000?logo=oracle&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <a href="https://thepaneb.github.io/vscode-utplsql/"><img alt="Website" src="https://img.shields.io/badge/Website-vscode--utplsql-007ACC"></a>
</p>

# utPLSQL Test Runner

รันและดีบักเทสต์ **utPLSQL** (Oracle PL/SQL) ได้ใน VS Code — **Test Explorer** แบบเนทีฟ, coverage แบบเห็นภาพ, ดีบักเกอร์ PL/SQL และการรัน **Oracle โดยตรง** ผ่าน `node-oracledb` รองรับ **26 ภาษา** ต้องใช้ **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer และการรัน

- 🧪 **Test Explorer เนทีฟ** — suites และ tests จะปรากฏในมุมมองการทดสอบ; เรียกใช้ตาม test, suite, ไฟล์ หรือโฟลเดอร์
- 🔍 **CodeLens** — ปุ่ม Run/Run with Coverage เหนือ `%suite` และ `%test` ในตัวแก้ไข โดยไม่ต้องออกจากโค้ด
- 🧬 **อัตลักษณ์ภาษา PL/SQL** — การค้นหา CodeLens และการตกแต่งเป็นไปตาม `utplsql.discovery.languageIds` (ค่าเริ่มต้น `plsql`, `sql`, `oracle-sql`) และ `files.associations`; รองรับ `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` และนามสกุลที่กำหนดเอง
- ✂️ **Snippets** — snippet `ut-` สำหรับ annotation ของ utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) และ matcher หลักของ `ut.expect` ใช้ได้ใน `sql` และ `plsql`
- ⌨️ **ปุ่มลัดคีย์บอร์ด** — คำนำหน้า `Ctrl+Shift+U` + คีย์สำหรับคำสั่งหลัก (R = Run All, T = Run File, L = Rerun Last, ฯลฯ)
- 🖱️ **เมนูบริบท** — คลิกขวาที่ **โฟลเดอร์** หรือไฟล์ **`.pks`/`.pkb`** (ใน Explorer หรือในตัวแก้ไข) เพื่อรันการทดสอบ
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only ด้วยปุ่มลัดเพียงปุ่มเดียว
- 🧩 **แผนผังที่รับรู้ schema** — จัดระเบียบการทดสอบตาม Schema > Package > Suite > Test ใน Test Explorer
- 🏷️ **แท็กและลำดับแบบสุ่ม** — กรองเทสต์ด้วย `utplsql.tags` (เช่น `fast & !integration`) หรือคำสั่ง `utPLSQL: Run Tests by Tag...` (QuickPick แบบเลือกหลายรายการ; `!tag` เพื่อยกเว้น) และรันแบบสุ่มด้วย seed ที่ทำซ้ำได้ (`utplsql.run.randomOrder`)
- 🧭 **ทรีตามแท็ก** — จัดระเบียบ Test Explorer เป็น **Tag > Suite > Test** ด้วย `utplsql.organization = tag` (suite ที่มีหลายแท็กจะปรากฏใต้แต่ละแท็ก) และแสดง `[tag1, tag2]` บนป้ายด้วย `utplsql.showTagsInTree`
- 🏗️ **โครงชุดทดสอบ** — สร้าง `ut_<แพ็กเกจ>.pks` โดยมี `%test` หนึ่งรายการต่อรูทีน จาก `.pks`/`.pkb` หรือออบเจ็กต์ฐานข้อมูล พร้อมตัวเลือก `utplsql.generate.*`
- ⏱️ **ระยะเวลาและความคงอยู่** — ผลการรันล่าสุด (สถานะ ข้อความ และระยะเวลาต่อการทดสอบ) ยังอยู่หลังเปิดเวิร์กสเปซใหม่ และเลือกแสดง `(1.2s)` บนป้ายชื่อการทดสอบได้ (`utplsql.showTestDuration`)
- 🔗 **การทดสอบที่เกี่ยวข้อง** — ใน `.pks`/`.pkb`/`.sql` โปรดักชัน รันชุดทดสอบตามธรรมเนียม `ut_<ออบเจ็กต์>` (`Ctrl+Shift+U Shift+R`)
- ♻️ **รันอัตโนมัติเมื่อบันทึก** — รัน suite ของ `.pks` ที่บันทึกอีกครั้งด้วย `utplsql.autoRun = onSave` พร้อม debounce ต่อไฟล์ (`utplsql.autoRunDelayMs`) และนโยบายคิวเมื่อมีการรันอยู่แล้ว (`utplsql.autoRunQueue`: `skip`/`replace`)
- 🗄️ **การค้นหาแบบ DB-first** — สร้างทรีจาก `ut_runner.get_suites_info` และสร้างแคชคำอธิบายประกอบใหม่จากพาเลตต์
- 🌳 **ทรีเทสต์แบบ lazy** — ในโหมด `schema` แพ็กเกจ/ชุดเทสต์/เทสต์จะถูกโหลดเมื่อขยาย จึงเปิดสคีมาขนาดใหญ่ได้ทันที
- 📁 **เวิร์กสเปซแบบ multi-root** — แต่ละโฟลเดอร์ของเวิร์กสเปซมีชุดเทสต์ของตัวเอง โดยค้นหา รัน และ coverage แยกกัน
- 🚀 **Oracle แบบตรง (ผ่าน node-oracledb)** — สตรีมมิงแบบเรียลไทม์ โดยไม่ต้องรอให้ batch เสร็จสิ้น
- 📜 **สคริปต์ SQL** — รันสคริปต์ปัจจุบัน ไฟล์จาก Explorer หรือทั้งโฟลเดอร์บนโปรไฟล์การเชื่อมต่อที่ใช้งานอยู่ (รองรับ charset พร้อม `DBMS_OUTPUT` และ `stopOnError`).

### ความครอบคลุม

- 📊 **ความครอบคลุมแบบภาพ** — gutter สีตามบรรทัด (ครอบคลุม/ไม่ครอบคลุม) และเปอร์เซ็นต์ต่อไฟล์ในแท็บ **Coverage**
- 📈 **ความครอบคลุมของ statement และ view** — แท็บ Coverage แสดง `% ของ statements` (PROCEDURE/FUNCTION) ต่อไฟล์และติดตาม views ที่ถูกเรียกใช้ผ่าน `V$SQL`
- 🎯 **ขอบเขตความครอบคลุม** — รวม/ยกเว้นอ็อบเจกต์และ regex ของ schema/อ็อบเจกต์ (`utplsql.coverage.*`) เพื่อตัดสัญญาณรบกวนของ framework และเพิ่มอ็อบเจกต์ที่เข้าถึงแบบไดนามิก
- 🗂️ **แหล่งข้อมูลเสมือนจากฐานข้อมูล** — เมื่อไม่มีไฟล์ในเครื่อง *jump to failure* และ coverage จะเปิดเอกสารแบบอ่านอย่างเดียวจาก `ALL_SOURCE` (`utplsql-source:/…`)
- 🧾 **รายงาน HTML ความครอบคลุม** — ด้วย `utplsql.coverage.htmlReport` การรันจะเขียน `test-results/coverage.html` และเสนอ **เปิดในเบราว์เซอร์** / **บันทึกเป็นไฟล์…** โดยไม่บล็อก Test Explorer

### ดีบักเกอร์

- 🐛 **การดีบัก PL/SQL** — breakpoints และการดีบักแบบทีละขั้นของเทสต์ utPLSQL ผ่าน `DBMS_DEBUG` (Debug Adapter เนทีฟ); ดีบัก **ที่เคอร์เซอร์** เทสต์ที่ **ล้มเหลว** หรือ **การรันครั้งล่าสุด** จากพาเลตต์ (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`)

### การเชื่อมต่อและความปลอดภัย

- 🔌 **โปรไฟล์การเชื่อมต่อ** — บันทึกและสลับระหว่างหลายสภาพแวดล้อม (DEV/TEST/PROD) พร้อมการตั้งค่าต่อโปรไฟล์ ผ่านแถบสถานะหรือ command palette
- 🔐 **TNS ใน thin + wallet** — `utplsql.connections.tnsAdminPath` แปลง alias ของ `tnsnames.ora` ในไดรเวอร์ thin (fallback ไป SQL Developer/`TNS_ADMIN`); `walletLocation` ของโปรไฟล์และ `utPLSQL: Set wallet password` เก็บรหัส wallet ไว้ใน SecretStorage; ความลับของ wallet ผูกกับ `connection` ของโปรไฟล์ การเปลี่ยนจะทิ้งรหัสผ่านที่บันทึกไว้ (ความลับแบบเก่าจะถูกย้ายเมื่ออ่านครั้งแรก)
- ⚡ **การจัดทำดัชนีใหม่แบบเพิ่มขึ้น** — ในโหมด file watcher จะ debounce ตาม URI และจัดทำดัชนีเฉพาะ suite ที่เปลี่ยน; tag/schema และการเปลี่ยนแปลงจำนวนมากจะ fallback เป็น full refresh (PRD-103)
- 🧹 **ล้าง pool ที่ไม่ได้ใช้งาน** — `utplsql.oraclePoolCloseAfterRun` ปิดการเชื่อมต่อ Oracle pool ที่ว่างหลัง run/coverage/export/discovery ครั้งล่าสุด; ปิดการตั้งค่านี้เพื่อให้ pool อุ่นอยู่เสมอ
- 🪶 **การเปิดใช้งานแบบเบา** — ส่วนขยายเปิดใช้งานเฉพาะ workspace PL/SQL; การตรวจสอบ setup เป็นแบบ lazy, memoized และไม่เปิด Oracle ระหว่างการเปิดใช้งาน
- 🔎 **Trace และประสิทธิภาพ** — `utplsql.trace` และ `utplsql.perf.enabled`/`perf.reportFile` (opt-in) วัด discovery, tree build, run, polling และ XML parsing; ปิดโดยค่าเริ่มต้นและไม่บันทึกข้อมูลรับรอง
- 🔒 **เสริมความปลอดภัยของการเชื่อมต่อ** — การตั้งค่าการเชื่อมต่อเป็น `machine`-scoped ส่วนขยายถูกปิดในเวิร์กสเปซที่ไม่น่าเชื่อถือ และรหัสของโปรไฟล์ผูกกับการเชื่อมต่อ
- 🔧 **การวินิจฉัยการตั้งค่า (Setup diagnostics)** — ตรวจสอบการเชื่อมต่อ, grants และเวอร์ชันเชิงรุกพร้อม quick-fix

### รายงาน

- 🧾 **Run with Reporter (Export)** — รันส่วนที่เลือกด้วย reporter ใดก็ได้ของฐานข้อมูล และเขียนผลลัพธ์ลง Output หรือไฟล์ (`utplsql.reporter.*`) โดยไม่เปลี่ยนผลใน Test Explorer

### UX และการวินิจฉัย

- ✅ **การตกแต่งแบบอินไลน์** — ไอคอน ✓/✗/⚠ ในตัวแก้ไขหลังการรัน พร้อม tooltip ของความล้มเหลวและ overview ruler
- 🔬 **diff แบบอินไลน์ ค่าคาดหวัง × ค่าจริง** — เมื่อ assertion ล้มเหลว Test Explorer จะแสดง **diff เนทีฟ** ของ VS Code พร้อมค่า *Expected*/*Actual* ที่ดึงจากข้อความของ reporter
- 📌 **แถบสถานะ (Status Bar)** — ตัวบ่งชี้พร้อมจำนวนผ่าน/ล้มเหลว ระยะเวลา และความคืบหน้าแบบเรียลไทม์; คลิก **ปุ่มสลับ coverage** เพื่อสลับโหมด coverage ของเซสชัน (`utPLSQL: Toggle Coverage`)
- 🎯 **Jump to failure** — นำทางตรงไปยังบรรทัดของ assertion ที่ล้มเหลว (ผ่าน "Go to Error" เนทีฟ)
- 🧱 **การวินิจฉัยการคอมไพล์** — หลังการรันแต่ละครั้ง ข้อผิดพลาดการคอมไพล์ PL/SQL (`ALL_ERRORS`) จะแสดงใน Problems Panel ภายใต้ source `utPLSQL Compilation` (การตั้งค่า `utplsql.compilationDiagnostics.enabled`)
- ⏳ **ความคืบหน้าและการยกเลิก** — การรันที่ยาวนานจะแสดงการแจ้งเตือนความคืบหน้าพร้อมจำนวนและปุ่ม *Cancel* (พร้อม `utplsql.timeoutMinutes` แบบเลือกได้)
- 🌍 **i18n — 26 ภาษา** — `utplsql.language` เป็นไปตาม VSCode (26 ภาษาท้องถิ่น: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he)


## การติดตั้ง

ส่วนขยายสามารถติดตั้งได้สองวิธี:

1. **จาก Marketplace:** ค้นหา **utPLSQL Test Runner** ในแผงส่วนขยายของ VSCode (`Ctrl+Shift+X`) แล้วคลิก **Install**
2. **ด้วยตนเอง (.vsix):** ดาวน์โหลดไฟล์ `.vsix` ของเวอร์ชันที่ต้องการแล้วติดตั้งใน VSCode:
   * **ผ่านบรรทัดคำสั่ง:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **ผ่านอินเทอร์เฟซ:** เปิดแผงส่วนขยาย (`Ctrl+Shift+X`), คลิกจุดสามจุด `...` (มุมขวาบน) แล้วเลือก **Install from VSIX...**

## ข้อกำหนด

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** ติดตั้งในฐานข้อมูล Oracle
- **VSCode 1.125+** (Node 24).

ส่วนขยายเป็นเพียง "ไคลเอนต์กราฟิก" — สิ่งที่รันการทดสอบคือฐานข้อมูลโดยตรง (node-oracledb)

## การเชื่อมต่อ

ส่วนขยายจำเป็นต้องมี connection string ของ Oracle เพื่อรันการทดสอบ ลำดับการแก้ไขเป็นดังนี้:

1. **โปรไฟล์การเชื่อมต่อที่ใช้งานอยู่** — `utplsql.activeProfile` ชี้ไปที่โปรไฟล์ใน `utplsql.profiles` (แทนที่ทุกอย่างด้านล่าง)
2. **การตั้งค่า `utplsql.connection`** — อ่านจาก `settings.json` ของโปรเจกต์/ผู้ใช้
3. **ตัวแปรสภาพแวดล้อม `UTPLSQL_CONN`** — ตั้งก่อนเปิด VSCode
4. **แคชเซสชัน** — หากผู้ใช้พิมพ์การเชื่อมต่อผ่าน prompt แล้ว
5. **สอบถามผู้ใช้** — ถามและเก็บไว้เฉพาะในเซสชันปัจจุบันเท่านั้น

โปรไฟล์การเชื่อมต่อ (`utplsql.profiles`) ยังสามารถแทนที่ `sourcePath`, `coverageOwner` ฯลฯ ตามสภาพแวดล้อมได้ — ดู `utplsql.activeProfile` ในตารางการกำหนดค่า

⚠️ **คำแนะนำด้านความปลอดภัย:** connection string มีรหัสผ่าน **อย่า**ใช้
การตั้งค่า `utplsql.connection` ในสภาพแวดล้อมที่ใช้ร่วมกัน (settings.json อาจถูกจัดเวอร์ชัน
หรือมองเห็นได้โดยผู้อื่น) ให้ **ใช้ตัวแปรสภาพแวดล้อม `UTPLSQL_CONN` แทน**:

```powershell
# PowerShell
$env:UTPLSQL_CONN = "user/password@//host:1521/service"
code .
```

```bash
# Bash
export UTPLSQL_CONN="user/password@//host:1521/service"
code .
```

หากไม่ได้กำหนดทั้งการตั้งค่าและตัวแปรสภาพแวดล้อม ส่วนขยายจะถามหาการเชื่อมต่อและ
เก็บไว้ในหน่วยความจำเฉพาะระหว่างเซสชัน — ใช้คำสั่ง
**utPLSQL: Clear session connection** (command palette) เพื่อล้าง

**รูปแบบที่ยอมรับ:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **การตั้งค่าที่เสริมความปลอดภัย:** การตั้งค่าการเชื่อมต่อเป็น **`machine`-scoped**; ส่วนขยายถูก**ปิดใช้งานในเวิร์กสเปซที่ไม่น่าเชื่อถือ**; และรหัสผ่านโปรไฟล์**ผูกกับการเชื่อมต่อ** (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## วิธีการทำงาน

### โหมด Oracle แบบตรง (v0.9.0)

ไม่มีไฟล์ชั่วคราว ไม่ต้องรอ batch ผลลัพธ์จะปรากฏใน
Test Explorer **เมื่อแต่ละเทสต์เสร็จสิ้น** VSIX มีไดรเวอร์ `oracledb` แบบ thin ในตัวแล้ว (ไม่ต้องใช้ Instant Client)

**ความเข้ากันได้ Oracle / utPLSQL:**

| Oracle | utPLSQL | หมายเหตุ |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | แนะนำ; charset `AL32UTF8` |
| 12.2 | เฉพาะ v3.1.x | v3.2.x คอมไพล์ไม่ได้ (`PLS-00222`) `WE8DEC` ของอิมเมจจะสูญเสียอักขระที่ไม่สามารถแทนได้ (เช่น `€`); ไดรเวอร์ thin ไม่สนใจ `NLS_LANG` |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## การกำหนดค่า

| Setting | Default | Description |
|---|---|---|
| `utplsql.connection` | `""` | การเชื่อมต่อ Oracle **ปล่อยว่างไว้**และใช้ตัวแปรสภาพแวดล้อม `UTPLSQL_CONN` เพื่อหลีกเลี่ยงการเก็บรหัสผ่าน หากทั้งคู่ว่าง ส่วนขยายจะถาม (เก็บไว้เฉพาะในเซสชัน) |
| `utplsql.sourcePath` | `install` | โฟลเดอร์ของโค้ด production (เพื่อจับคู่ความครอบคลุมกับไฟล์) |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs สำหรับค้นหา specs ที่มี `%suite`/`%test` หากเทสต์ของคุณอยู่ในไฟล์ `.sql` ให้ใช้ `["**/*.sql"]` |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language ID ที่ถือเป็น PL/SQL ในการค้นหา CodeLens และการตกแต่ง ส่วนขยายถูกเลือกจากส่วนขยายที่ติดตั้งและ `files.associations`; ใช้ `["plsql"]` เพื่อหลีกเลี่ยงการสแกน `.sql` |
| `utplsql.discovery.retryAttempts` | `2` | จำนวนครั้งเพิ่มเติมสำหรับความล้มเหลวชั่วคราวในการค้นหาฐานข้อมูล (เครือข่าย/หมดเวลา) 0 ปิดใช้งาน；ข้อผิดพลาดการรับรองความถูกต้อง/สิทธิ์จะไม่ลองใหม่ |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL เป็นวินาทีสำหรับแคชหน่วยความจำของข้อมูลเมตา Oracle (`get_suites_info`, รายงาน และคำนำหน้าสคีมา utPLSQL) 0 ปิดแคช |
| `utplsql.generate.testPackagePrefix` | `ut_` | คำนำหน้าของชื่อแพ็กเกจทดสอบที่สร้างขึ้น |
| `utplsql.generate.testPackageSuffix` | `""` | คำต่อท้ายของชื่อแพ็กเกจทดสอบที่สร้างขึ้น |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | จำนวน `%test` ที่สร้างต่อรูทีนของแพ็กเกจโปรดักชัน |
| `utplsql.generate.generateComments` | `true` | เพิ่ม `-- TODO` ในทุก `%test` ที่สร้างขึ้น |
| `utplsql.showTestDuration` | `false` | ต่อท้ายระยะเวลาของการรันล่าสุดบนป้ายชื่อการทดสอบ (เช่น `(1.2s)`) |
| `utplsql.coverageOwner` | `""` | เจ้าของ schema ของอ็อบเจกต์ที่ครอบคลุม ว่าง = ใช้ผู้ใช้จากการเชื่อมต่อ (ตัวพิมพ์ใหญ่) |
| `utplsql.coverage.schemes` | `[]` | schema ที่ครอบคลุม (`a_coverage_schemes`) ว่าง = ผู้ใช้จากการเชื่อมต่อ (หรือ `utplsql.coverageOwner`) |
| `utplsql.coverage.includeObjects` | `[]` | อ็อบเจกต์ที่จะรวมในการครอบคลุม ในรูปแบบ `OWNER.NAME` (เช่น `["APP.MY_PKG"]`) มีประโยชน์กับอ็อบเจกต์ที่เข้าถึงแบบไดนามิกเท่านั้น |
| `utplsql.coverage.excludeObjects` | `[]` | อ็อบเจกต์ที่จะยกเว้นจากการครอบคลุม ในรูปแบบ `OWNER.NAME` (เช่น `["UT3.UT_COVERAGE"]`) |
| `utplsql.coverage.includeSchemaExpr` | `""` | regex ของ schema ที่จะรวมในการครอบคลุม (เช่น `^APP$`) |
| `utplsql.coverage.includeObjectExpr` | `""` | regex ของอ็อบเจกต์ที่จะรวมในการครอบคลุม |
| `utplsql.coverage.excludeSchemaExpr` | `""` | regex ของ schema ที่จะยกเว้นจากการครอบคลุม |
| `utplsql.coverage.excludeObjectExpr` | `""` | regex ของอ็อบเจกต์ที่จะยกเว้นจากการครอบคลุม (เช่น `^UT_` สำหรับ framework utPLSQL) |
| `utplsql.coverage.htmlReport` | `false` | เขียนรายงาน HTML ความครอบคลุมไปที่ `test-results/coverage.html` และเสนอ **เปิดในเบราว์เซอร์** / **บันทึกเป็นไฟล์…** หลังการรัน (fire-and-forget) |
| `utplsql.timeoutMinutes` | `60` | Timeout เป็นนาที |
| `utplsql.dbmsOutput` | `false` | เปิดใช้งาน `DBMS_OUTPUT` ในเซสชันการทดสอบ |
| `utplsql.additionalReporters` | `[]` | Reporters เพิ่มเติมที่จะรวมในทุกรัน (เช่น `["ut_coverage_html_reporter"]`) ค่าเริ่มต้น (documentation, junit) จะถูกรวมเสมอและไม่จำเป็นต้องระบุ |
| `utplsql.reporter.clientCharacterSet` | `""` | charset ไคลเอนต์ (`a_client_character_set`) สำหรับ **Run with Reporter (Export)** เว้นว่าง = ค่าเริ่มต้นของ reporter |
| `utplsql.reporter.colorConsole` | `false` | เปิดใช้สี ANSI (`a_color_console`) สำหรับ reporter คอนโซลแบบข้อความตอนส่งออก |
| `utplsql.tags` | `""` | นิพจน์แท็กของ utPLSQL เพื่อกรองว่าจะรันเทสต์ใด (เช่น `fast & !integration`) ว่างเปล่าคือรันทั้งหมด |
| `utplsql.run.randomOrder` | `false` | รันเทสต์ในลำดับแบบสุ่มเพื่อเปิดเผยการพึ่งพาลำดับระหว่างกัน |
| `utplsql.run.randomOrderSeed` | `0` | seed ของลำดับแบบสุ่ม `0` = ฐานข้อมูลเลือก (ทำซ้ำไม่ได้); มากกว่า 0 จะทำซ้ำลำดับเดิม |
| `utplsql.codeLens.enabled` | `true` | แสดงปุ่ม CodeLens Run/Run with Coverage เหนือ `%suite` และ `%test` |
| `utplsql.statusBar.enabled` | `true` | แสดงตัวบ่งชี้สถานะการทดสอบในแถบสถานะ |
| `utplsql.decorations.enabled` | `true` | แสดงการตกแต่งผ่าน/ล้มเหลวบนบรรทัด `%suite` และ `%test` หลังการรัน |
| `utplsql.oraclePoolMin` | `2` | จำนวนการเชื่อมต่อขั้นต่ำที่เก็บไว้ในพูลของ Oracle runner (node-oracledb) |
| `utplsql.oraclePoolMax` | `10` | จำนวนการเชื่อมต่อสูงสุดในพูลของ Oracle runner (node-oracledb) |
| `utplsql.oraclePoolIncrement` | `1` | จำนวนที่เพิ่มเมื่อขยายพูลของ Oracle runner (node-oracledb) |
| `utplsql.oraclePoolPingInterval` | `60` | วินาทีระหว่างการตรวจสอบความสมบูรณ์ของการเชื่อมต่อที่ว่างในพูล (node-oracledb) `0` = ping ทุกครั้งที่ยืมการเชื่อมต่อ |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | โหมดไดรเวอร์: `thin` (JavaScript ล้วน ไม่ต้องมีไคลเอนต์เนทีฟ) หรือ `thick` (ใช้ Oracle Instant Client) ใช้ `thick` เฉพาะฐานข้อมูลที่ต้องการ NNE (Native Network Encryption) ต้องตั้ง `utplsql.oracleClientLibDir` และโหลดหน้าต่างใหม่ |
| `utplsql.oracleClientLibDir` | `""` | ไดเรกทอรี Oracle Instant Client จำเป็นเมื่อ `utplsql.oracleClientMode` เป็น `thick` (เช่น `C:\oracle\instantclient_23_5`) Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| ดีบักไม่หยุดที่เบรกพอยต์ | แพ็กเกจไม่มีข้อมูลดีบัก หรือขาดสิทธิ์ดีบัก | คอมไพล์ด้วย `PLSQL_OPTIMIZE_LEVEL <= 1` (หรือ `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) และให้สิทธิ์ `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. เบรกพอยต์ใน `test_*.pkb` อาจไม่หยุด (utPLSQL รันเทสต์ผ่าน SQL แบบไดนามิก) ให้ตั้งในโค้ดที่ทดสอบ |
| `utplsql.oracleClientConfigDir` | `""` | ไดเรกทอรีการกำหนดค่า Oracle (TNS_ADMIN) ที่มี `sqlnet.ora`/`tnsnames.ora` ไม่บังคับ ใช้เฉพาะโหมด thick |
| `utplsql.connections.tnsAdminPath` | `""` | ไดเรกทอรีที่มี `tnsnames.ora` เพื่อ **แปลง alias TNS ในไดรเวอร์ thin** ลำดับ: การตั้งนี้ → ค่า user/machine ของ `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN` |
| `utplsql.organization` | `file` | การจัดระเบียบแผนผัง: `file` (ตามพาธ), `schema` (Schema > Package > Suite > Test) หรือ `tag` (Tag > Suite > Test) ในโหมด `schema` suites จะถูกค้นพบจากฐานข้อมูล (`ut_runner.get_suites_info` พร้อม fallback ไปยัง `ALL_OBJECTS`/`ALL_SOURCE`) ด้วยเมื่อไม่มีไฟล์ `.pks` ในเวิร์กสเปซ — ด้วย URI เสมือน `utplsql-db:/` (รันและกระโดดไปยังจุดล้มเหลวได้; ไม่มี CodeLens/การตกแต่ง) · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | รูปแบบ Glob เพื่อแยก schema จากพาธ ใช้ `{schema}` เป็นตัวยึดตำแหน่ง ในโหมด `schema` ไดเรกทอรีใต้ฐานของรูปแบบ (เช่น `db/*`) กำหนด schemas ที่จะสอบถามในฐานข้อมูล |
| `utplsql.discovery.source` | `auto` | แหล่งของทรีในโหมด `schema`: `auto` ใช้ API ของฐานข้อมูล (`ut_runner.get_suites_info`) และถอยไปใช้ `ALL_SOURCE`/ไฟล์เมื่อไม่พร้อมใช้งาน; `database` บังคับใช้ API; `file` ปิดการค้นหาผ่านฐานข้อมูล |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) เพื่อรวมเหตุการณ์ของตัวเฝ้าดูไฟล์ `.pks`/`.pkb` ก่อนรีเฟรช Test Explorer |
| `utplsql.compilationDiagnostics.enabled` | `true` | แสดงข้อผิดพลาดการคอมไพล์ PL/SQL จากฐานข้อมูล (`ALL_ERRORS`) เป็นขีดเส้นใต้ในเอดิเตอร์และใน Problems Panel (source "utPLSQL Compilation") |
| `utplsql.setupDiagnostics.enabled` | `true` | แสดงการวินิจฉัยการกำหนดค่า (การเชื่อมต่อ, grants, เวอร์ชัน) และ **ความสมบูรณ์ของการติดตั้ง utPLSQL** (อ็อบเจกต์ที่ไม่ถูกต้องใน schema UT3, พร้อม quick-fix "Recompile UT3") พร้อมการทำงาน quick-fix |
| `utplsql.showTagsInTree` | `false` | ต่อท้าย `%tags` ของแต่ละ suite/เทสต์เป็น `[tag1, tag2]` บนป้ายชื่อใน Test Explorer |
| `utplsql.autoRun` | `off` | รันอัตโนมัติเมื่อบันทึก (โหมด watch): `off` หรือ `onSave` (รัน suites ของ `.pks` ที่บันทึกอีกครั้ง) |
| `utplsql.autoRunDelayMs` | `500` | ดีเลย์ (ms) ต่อไฟล์สำหรับการรันอัตโนมัติ การบันทึกไฟล์เดิมถี่ ๆ จะรวมเป็นการรันครั้งเดียว |
| `utplsql.autoRunQueue` | `skip` | จะทำอย่างไรเมื่อการรันอัตโนมัติเกิดระหว่างการรัน: `skip` เพิกเฉย, `replace` ตั้งเวลาใหม่ |
| `utplsql.profiles` | `[]` | โปรไฟล์การเชื่อมต่อ Oracle ที่บันทึกไว้ (ชื่อ, การเชื่อมต่อ, และการแทนที่ `sourcePath`/`coverageOwner`/ฯลฯ) เพื่อสลับระหว่างสภาพแวดล้อม **รหัสผ่านถูกเก็บไว้ใน keychain ของระบบปฏิบัติการ (VS Code SecretStorage) ไม่ใช่ใน settings** — ฟิลด์ `connection` เก็บเฉพาะ `user@//host:port/service` โปรไฟล์แบบเก่าที่มีรหัสผ่านฝังอยู่จะถูกย้ายโดยอัตโนมัติเมื่อใช้งานครั้งแรก (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID ของโปรไฟล์ที่ใช้งานอยู่ (`utplsql.profiles`) เมื่อตั้งค่า จะแทนที่ `utplsql.connection` |
| `utplsql.sqlCoverageEnabled` | `false` | ติดตาม views ที่ถูกเรียกใช้ผ่าน `V$SQL` (boolean coverage) ต้องใช้ `GRANT SELECT ON V$SQL` |
| `utplsql.debugger.enabled` | `true` | เปิดใช้งานการดีบักเทสต์ PL/SQL (`DBMS_DEBUG`) ต้องใช้ `node-oracledb` + grants คอมไพล์แพ็กเกจเป้าหมายพร้อมข้อมูลดีบัก (`PLSQL_OPTIMIZE_LEVEL <= 1`) และให้สิทธิ์ `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` |
| `utplsql.debugger.stopOnException` | `true` | หยุดชั่วคราวเมื่อเกิด PL/SQL exceptions ระหว่างการดีบัก |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (วินาที) ของเซสชันการดีบัก |
| `utplsql.debugger.compileOnDebug` | `false` | คอมไพล์ออบเจ็กต์พร้อมข้อมูลดีบัก (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) ก่อนเริ่มเซสชันดีบัก |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | ภาษาของข้อความรันไทม์ `auto` เป็นไปตาม VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; นอกนั้น en) ครอบคลุม **26 ภาษาท้องถิ่น** |

ตัวอย่าง (`.vscode/settings.json` ของโปรเจกต์):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

และก่อนเปิด VSCode (หรือในโปรไฟล์ PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### สำหรับผู้มีส่วนร่วม

สร้างไฟล์ `.env` ที่รากของโปรเจกต์ (ถูก gitignore) พร้อมตัวแปร
สภาพแวดล้อมที่ใช้โดยเทสต์การผสานรวม:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## การใช้งาน

1. เปิดโปรเจกต์ PL/SQL (พร้อมแพ็กเกจโค้ดและเทสต์)
2. คอมไพล์โค้ดและเทสต์ในฐานข้อมูล (Oracle extension / SQLcl)
3. เปิดมุมมอง **Testing** → suites จะปรากฏ
4. รัน:
   - ผ่าน **CodeLens** — ปุ่ม ▶ Run/Run with Coverage เหนือแต่ละ `%suite` และ `%test` ในตัวแก้ไข
   - ผ่าน **gutter** ข้างแต่ละเทสต์/suite หรือ
   - ผ่าน **ปุ่มลัดคีย์บอร์ด** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, ฯลฯ) หรือ
   - ปุ่ม **Run Tests** ของมุมมอง Test Explorer หรือ
   - **คลิกขวา**โฟลเดอร์/ไฟล์ → *utPLSQL: Run tests…* (มีหรือไม่มีความครอบคลุม)
5. หลังการรัน ดู:
   - **การตกแต่งแบบอินไลน์** (✓/✗/⚠) ในตัวแก้ไขข้างหมายเหตุเทสต์
   - **แถบสถานะ (Status Bar)** พร้อมจำนวนผ่าน/ล้มเหลวและระยะเวลารวม
   - **Test Explorer** พร้อมผลลัพธ์โดยละเอียด
6. สำหรับความครอบคลุม ใช้โปรไฟล์ **Run with Coverage** (หรือรายการเมนู "with coverage")
7. เพื่อทำซ้ำการรันอย่างรวดเร็ว:
   - `Ctrl+Shift+U L` — **Rerun Last** (ทำซ้ำการรันครั้งล่าสุด มีหรือไม่มีความครอบคลุม)
   - `Ctrl+Shift+U U` — **Run at Cursor** (รัน `%test`/`%suite` ใต้เคอร์เซอร์)
   - `Ctrl+Shift+U X` — **Run Failed Only** (รันเฉพาะเทสต์ที่ล้มเหลว)
8. **สำหรับ Oracle แบบตรง (สตรีมมิง):** ไม่ต้องติดตั้งอะไร — VSIX มีไดรเวอร์ `oracledb` แบบ thin ในตัวแล้ว
9. สำหรับการวินิจฉัย ใช้ `utPLSQL: Show information` ใน palette — แสดงเวอร์ชัน API/DB พร้อมตัวเลือกคัดลอก
10. **utPLSQL: Select additional reporter...** — QuickPick พร้อม reporters ที่มีอยู่ในฐานข้อมูล
11. **utPLSQL: Cancel run** — หยุดการรันที่กำลังทำงาน (`Escape` ระหว่างการรัน)
12. **utPLSQL: Refresh tests** — บังคับให้ค้นพบ `.pks` อีกครั้ง

> 💡 **เมื่อเขียนเทสต์:** ตัวแยกวิเคราะห์ (parser) ขับเคลื่อนด้วย token — เพียงมี `%suite`
> และคำประกาศ `create package` ในไฟล์ และแต่ละ `%test` ตามด้วย
> `PROCEDURE` ไม่จำเป็นต้องมีบรรทัดว่าง

### Annotation ที่รองรับ (v0.10.0+)

นอกเหนือจาก `%suite` และ `%test` แล้วการค้นพบยังเข้าใจ:

| Annotation | ผลกระทบต่อ Test Explorer |
|---|---|
| `-- %disabled` | Suite หรือเทสต์ **ไม่ปรากฏ** ในแผนผัง (ข้ามในการค้นพบ) |
| `-- %throws(-20001)` | ระบุว่าเทสต์คาดหวัง exception 20001 (metadata `expectedError`) |
| `-- %tags(fast, critical)` | แท็กของเทสต์ กรองการรันด้วยการตั้งค่า `utplsql.tags` (เช่น `fast & !integration`) |
| `-- %displayname(Name)` | ชื่อที่กำหนดเองที่แสดงแทนคำอธิบายของ `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | ระบุ suite ด้วย lifecycle hooks (metadata) |

Annotation ไม่คำนึงถึงตัวพิมพ์เล็กใหญ่ ในส่วนหัวของ suite (ระหว่าง `%suite` และ
`%test` แรก) จะใช้กับ suite; หลังจาก `%test` จะใช้กับเทสต์

## คำสั่ง

คำสั่งทั้งหมดของส่วนขยาย (palette `Ctrl+Shift+P` คำนำหน้า `utPLSQL:`):

| Command | คำอธิบาย | ปุ่มลัด UI |
|---|---|---|
| `utPLSQL: Run all tests` | รัน suites ทั้งหมดในเวิร์กสเปซ | ปุ่ม ▶ ในมุมมอง Testing |
| `utPLSQL: Run tests in this file` | รัน suites ของไฟล์ `.pks`/`.pkb` ที่ใช้งานอยู่ | คลิกขวา → ไฟล์ |
| `utPLSQL: Run tests in this file with coverage` | เหมือนเดิม พร้อมโปรไฟล์ความครอบคลุม | คลิกขวา → ไฟล์ |
| `utPLSQL: Run tests in this folder` | รัน suites ของโฟลเดอร์ที่เลือก | คลิกขวา → โฟลเดอร์ |
| `utPLSQL: Run tests in this folder with coverage` | เหมือนเดิม พร้อมโปรไฟล์ความครอบคลุม | คลิกขวา → โฟลเดอร์ |
| `utPLSQL: Refresh tests` | บังคับให้ค้นพบ `.pks` อีกครั้ง | — |
| `utPLSQL: Cancel run` | หยุดการรันที่กำลังทำงาน | — |
| `utPLSQL: Show utPLSQL info` | เวอร์ชัน API/DB พร้อมตัวเลือกคัดลอก | — |
| `utPLSQL: Select additional reporter...` | QuickPick พร้อม reporters จากฐานข้อมูล | — |
| `utPLSQL: Clear session connection` | ลบการเชื่อมต่อออกจากแคชเซสชัน | — |
| `utPLSQL: Rerun Last` | ทำซ้ำการรันครั้งล่าสุด | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | รันเทสต์ใต้เคอร์เซอร์ | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | รันเฉพาะเทสต์ที่ล้มเหลวซ้ำ | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | รันการตรวจสอบการตั้งค่าทั้งหมด (การเชื่อมต่อ, การติดตั้ง UT3) และแสดงผลลัพธ์ | — |
| `utPLSQL: Configure connection` | เปิดการตั้งค่าที่ `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | คัดลอก SQL ของ grants ไปยังคลิปบอร์ด | — |
| `utPLSQL: Show Test Explorer` | โฟกัสมุมมอง Testing | — |
| `utPLSQL: Switch connection profile...` | สลับโปรไฟล์การเชื่อมต่อที่ใช้งานอยู่ (QuickPick) | คลิกที่แถบสถานะ (เมื่อมีโปรไฟล์ที่ใช้งานอยู่) |
| `utPLSQL: New connection profile...` | วิซาร์ดสำหรับสร้างและเปิดใช้งานโปรไฟล์ | — |
| `utPLSQL: Manage connection profiles` | เปิดการตั้งค่าที่ `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | นำเข้าการเชื่อมต่อจาก SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | เริ่มเซสชันการดีบักของเทสต์ภายใต้ไฟล์ที่ใช้งานอยู่ | — |
| `utPLSQL: สร้างแคชคำอธิบายประกอบใหม่` | สร้างแคชคำอธิบายประกอบของ utPLSQL ในฐานข้อมูลใหม่และรีเฟรชทรี | — |
| `utPLSQL: ดีบักการทดสอบที่เคอร์เซอร์` | เริ่มเซสชันดีบักของ `%test`/`%suite` ณ ตำแหน่งเคอร์เซอร์ | — |
| `utPLSQL: ดีบักการทดสอบที่ล้มเหลว` | เริ่มเซสชันดีบักของการทดสอบที่ล้มเหลวในการรันล่าสุด (QuickPick เมื่อมีหลายรายการ) | — |
| `utPLSQL: ดีบักการรันครั้งล่าสุด` | เริ่มเซสชันดีบักของการรันล่าสุด | — |
| `utPLSQL: คอมไพล์สำหรับดีบัก` | คอมไพล์ออบเจ็กต์ของไฟล์/โฟลเดอร์ที่เลือกพร้อมข้อมูลดีบัก | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: ตั้งรหัสผ่านวอลเล็ต` | ตั้ง/ล้างรหัสผ่านวอลเล็ตของโปรไฟล์ที่ใช้งาน (SecretStorage) | — |
| `utPLSQL: เรียกใช้ด้วย reporter (ส่งออก)` | เรียกใช้ส่วนที่เลือกด้วย reporter ที่เลือกและเขียนเอาต์พุตไปที่ Output/ไฟล์ (ไม่เปลี่ยนผลลัพธ์) | Test Explorer → menu do item |
| `utPLSQL: สร้างชุดทดสอบ…` | สร้าง `ut_<แพ็กเกจ>.pks` โดยมี `%test` หนึ่งรายการต่อรูทีน จาก `.pks`/`.pkb` หรือออบเจ็กต์ฐานข้อมูล พร้อมตัวเลือก `utplsql.generate.*` | — |
| `utPLSQL: รันการทดสอบที่เกี่ยวข้อง` | ใน `.pks`/`.pkb`/`.sql` โปรดักชัน รันชุดทดสอบตามธรรมเนียม `ut_<ออบเจ็กต์>` | — |
| `utPLSQL: สลับความครอบคลุม` | สลับโหมดความครอบคลุมของเซสชัน (คลิกที่แถบสถานะ) | — |
| `utPLSQL: เรียกใช้การทดสอบตามแท็ก...` | เรียกใช้ suite/การทดสอบที่ตรงกับแท็กที่เลือก (`!tag` ยกเว้น) | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **ไม่ใช่**คำสั่งใน palette — เป็น
> quick-fix ภายในของการวินิจฉัย "utPLSQL Setup" (อ็อบเจกต์ที่ไม่ถูกต้องใน
> schema ของ utPLSQL)

## ปุ่มลัด

ปุ่มลัดทั้งหมดใช้คำนำหน้า `Ctrl+Shift+U` (`Cmd+Shift+U` บน Mac):

| ปุ่มลัด | คำสั่ง |
|---|---|
| `Ctrl+Shift+U R` | รันเทสต์ทั้งหมด |
| `Ctrl+Shift+U T` | รันเทสต์ในไฟล์ |
| `Ctrl+Shift+U Shift+T` | รันเทสต์ในไฟล์พร้อมความครอบคลุม |
| `Ctrl+Shift+U F` | รีเฟรชเทสต์ |
| `Ctrl+Shift+U I` | แสดงข้อมูล utPLSQL |
| `Ctrl+Shift+U C` | ล้างการเชื่อมต่อเซสชัน |
| `Ctrl+Shift+U L` | รันครั้งล่าสุดอีกครั้ง |
| `Ctrl+Shift+U U` | รันที่เคอร์เซอร์ |
| `Ctrl+Shift+U X` | รันเฉพาะที่ล้มเหลว |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | รันการทดสอบที่เกี่ยวข้อง |
| `Ctrl+Shift+U D` | ดีบักการทดสอบที่เคอร์เซอร์ |
| `Ctrl+Shift+U Shift+D` | ดีบักการทดสอบที่ล้มเหลว |
| `Escape` | ยกเลิกการรัน |

## ความครอบคลุม

- บรรทัดที่ **ถูกเรียกใช้** จะเป็นสีเขียวใน gutter; บรรทัดที่ **ไม่ถูกเรียกใช้** จะเป็นสีแดง
- แท็บ **Test Coverage** แสดง **เปอร์เซ็นต์ต่อไฟล์/โฟลเดอร์**



## Reporters

ส่วนขยายรวม reporters เริ่มต้น **สอง** ตัวเสมอ:
`ut_documentation_reporter` (stdout) และ
`ut_junit_reporter` (ผลลัพธ์ → Test Explorer) โดย
`ut_coverage_cobertura_reporter` จะถูกเพิ่ม **เฉพาะเมื่อรันพร้อมความครอบคลุม**

**การตรวจสอบแบบไดนามิก** — ก่อนรันพร้อมความครอบคลุม ส่วนขยายจะสอบถาม
ฐานข้อมูลผ่าน `TABLE(ut_runner.get_reporters_list())` หาก
`UT_COVERAGE_COBERTURA_REPORTER` ไม่มีอยู่ในฐานข้อมูล (เช่น utPLSQL
ที่เก่าเกินไป) ความครอบคลุมจะถูกข้ามพร้อมคำเตือนในเอาต์พุต การรันเทสต์
จะไม่ถูกบล็อก

**Reporters เพิ่มเติมแบบคงที่** — การตั้งค่า `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
reporters เริ่มต้นจะถูกตัดรายการซ้ำโดยอัตโนมัติ แม้จะ
ระบุไว้ที่นี่

**reporter ชั่วคราวต่อเซสชัน** — คำสั่ง **เลือก reporter เพิ่มเติม...** เปิด QuickPick ด้วยรายการจากฐานข้อมูล reporter ที่เลือกจะถูกเก็บในเซสชันและ **นำไปใช้ในการรันครั้งถัดไป**

## ข้อกำหนดฐานข้อมูล

**ความครอบคลุม** (เสมอ) — เปิดใช้งาน profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
หากไม่มีสิ่งนี้ เทสต์ยังรันได้แต่ความครอบคลุมจะออกมา **ว่างเปล่า**

**การค้นพบเทสต์ใน schemas อื่น** (การติดตั้ง utPLSQL แบบ **shared** เช่น เจ้าของ `UT3`):
เพื่อให้เฟรมเวิร์กเห็นและแยกวิเคราะห์เทสต์ของ schemas ของแอปพลิเคชัน เจ้าของ utPLSQL ต้อง
**อ่านพจนานุกรม** ของ schemas เหล่านั้น:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` เพียงอย่างเดียวไม่เพียงพอ** — ต้องมี grants **แบบตรง** บน views เหล่านั้น
  (เนื่องจาก `dbms_assert.sql_object_name` ในบริบท definer)
- ต้องติดตั้ง **DDL trigger** ของ utPLSQL ด้วย (เพื่อให้แคช annotation เป็นปัจจุบัน)
- การตรวจสอบ (ในฐานะเจ้าของ): `SELECT ut_metadata.get_source_view_name FROM dual;` ควรคืนค่า `dba_source`

> ในการติดตั้งแบบ **per-schema** (utPLSQL ใน schema เดียวกับเทสต์) grants ข้าม schema เหล่านี้ **ไม่**
> จำเป็น — เฟรมเวิร์กอ่านซอร์สของตัวเอง

## ข้อจำกัดที่ทราบ

- การจับคู่ผลลัพธ์→เทสต์ทำโดยชื่อแพ็กเกจ + ชื่อ/คำอธิบายเทสต์;
  คำอธิบายที่เหมือนกันในแพ็กเกจที่ต่างกันอาจทำให้เกิดความคลุมเครือได้ (ดัชนี
  จำกัดขอบเขตตามแพ็กเกจเพื่อลดปัญหานี้)
- การค้นพบอ่าน `.pks` (specs); เก็บ annotation `%suite`/`%test` ไว้ใน spec

## การแก้ไขปัญหา

| อาการ | สาเหตุที่เป็นไปได้ | วิธีแก้ |
|---|---|---|
| Suites ไม่ปรากฏ | ไม่มีไฟล์ `.pks` ที่ค้นพบ | รัน `utPLSQL: Validate setup` เพื่อการวินิจฉัย |
| ความครอบคลุมว่างเปล่า | ขาด `GRANT EXECUTE ON DBMS_PROFILER` | รัน grants ใน [ข้อกำหนด](#ข้อกำหนดฐานข้อมูล) หรือใช้ `utPLSQL: Copy coverage grants to clipboard` |
| ความครอบคลุมว่างเปล่า | Oracle 12.2+ ต้องใช้ grants เพิ่มเติม | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| ข้อผิดพลาดการคอมไพล์โดยไม่มีข้อบ่งชี้ | โค้ดที่มีข้อผิดพลาดไวยากรณ์ PL/SQL | เปิดใช้งาน `utplsql.compilationDiagnostics.enabled` ไว้ (ค่าเริ่มต้น); ข้อผิดพลาดจาก `ALL_ERRORS` จะปรากฏใน Problems Panel หลังจากการรัน |
| ข้อผิดพลาดการเชื่อมต่อ | สตริงไม่ถูกต้องหรือฐานข้อมูลเข้าไม่ถึง | ใช้ `utPLSQL: Validate setup` |
| Timeout ระหว่างรัน | เทสต์ใช้เวลานานกว่า `timeoutMinutes` | เพิ่ม `utplsql.timeoutMinutes` |
| `%suite` ไม่ได้รับการรู้จัก | ขาด `%suite`/`create package` ในไฟล์ หรือ `%test` ไม่มี `PROCEDURE` | ตรวจสอบ spec; รัน `utPLSQL: Refresh tests` |
| CodeLens ไม่ปรากฏ | `editor.codeLens` ถูกปิดหรือขัดแย้ง | เปิดใช้งาน `"editor.codeLens": true`; ตรวจสอบ `utplsql.codeLens.enabled` |
| ปุ่มลัดไม่ทำงาน | ขัดแย้งกับส่วนขยายอื่นหรือปุ่มลัดของ VSCode | ไปที่ File → Preferences → Keyboard Shortcuts และค้นหา `utplsql` เพื่อกำหนดใหม่ |
| ต้องการการวินิจฉัย | ไม่ชัดเจนว่าส่วนขยายกำลังทำอะไรอยู่ภายใน | ตั้งค่า `UTPLSQL_DEBUG=1` ก่อนเปิด VSCode เพื่อเปิดใช้บันทึกการวินิจฉัย (บริบทของความล้มเหลวในการเชื่อมต่อ/การค้นพบ/ความครอบคลุม) ในคอนโซล Extension Host |

## ข้อจำกัดความรับผิดชอบ

นี่คือโครงการชุมชนอิสระ ไม่มีความเกี่ยวข้อง ไม่ได้รับการรับรอง หรือสนับสนุนโดยทีมเฟรมเวิร์ก utPLSQL หรือ Oracle Corporation utPLSQL และ Oracle เป็นเครื่องหมายการค้าของเจ้าของที่เกี่ยวข้อง

## สนับสนุน

หากส่วนขยายนี้ช่วยคุณได้ คุณสามารถสนับสนุนการดูแลรักษาด้วยกาแฟสักแก้ว — ไม่บังคับเลย ☕

[☕ เลี้ยงกาแฟฉันสักแก้ว](https://buymeacoffee.com/gilclebera)

## สัญญาอนุญาต

MIT © Gil Cleber Barboza
