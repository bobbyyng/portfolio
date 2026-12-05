---

title: School Admission System | 補習社入學系統
description: "Maintained and extended a tutorial school's admission system, a Yii2 back office with a Laravel student portal connected through REST APIs. I joined an existing system and built new features: make-up and transfer rules, prepaid credits, and notes reservation. · 維護並擴展補習社入學系統：以 Yii2 作後台，Laravel 學生入口經 REST API 溝通。我加入時系統已經存在，負責開發新功能：補堂轉堂規則、預付點數和筆記預訂。"
tags: PHP, Yii2, Laravel, MySQL, REST API
startDate: 2021
endDate: 2022
sorting: 100
cover: /projects/covers/project_1_cover.webp
---

## Project Overview · 項目概覽

The client is a tutorial school that offers a variety of courses. The system helps staff manage course scheduling, student and teacher information, enrolment, invoices, and notes. Students use a separate portal to view their schedules and manage enrolment actions such as buying courses, making up classes, or changing classes. · 客戶是一間提供多種課程的補習社。系統讓職員處理排程、學生和導師資料、報讀、發票和筆記。學生則用另一個入口看時間表，並處理買課程、補堂或轉班等報讀操作。

The system was already running, and its architecture was built by my colleagues at the company. I joined to maintain it and to add new features. · 系統在我加入時已經運作，架構由公司同事建立。我負責維護，以及開發新功能。

What I did day to day: · 我的日常工作：

- Served as the technical contact for the client, handling routine requests and change requests. · 擔任客戶的技術窗口，處理日常要求和改動。
- Investigated and fixed production bugs reported by staff, so enrolment and scheduling kept running. · 跟進並修復職員報上來的線上問題，確保報讀和排程運作不受影響。
- Turned client requirements into new features, working with colleagues on the Yii2 and Laravel sides when a feature needed both. · 把客戶需求轉化為新功能，當功能需要同時改動 Yii2 和 Laravel 時，與同事配合完成。

## System Overview · 系統概覽

This is the setup I inherited. The portal never touches the database directly, so students only reach the core system through the API. · 這是我接手的架構。入口不會直接接觸數據庫，學生只能經 API 進入核心系統。

```mermaid
flowchart LR
    U[Students & Staff<br/>學生與職員] --> P[Laravel Student Portal<br/>Laravel 學生入口<br/>EC2]
    U --> Y[Yii2 Admission System<br/>Yii2 入學系統<br/>EC2]
    P -- REST API --> Y
    Y --> DB[(MySQL<br/>EC2)]
```

- The core admission system runs **Yii2** on **EC2**, backed by a **MySQL** database also hosted on EC2. · 核心入學系統用 **Yii2** 跑在 **EC2**，數據庫是同樣放在 EC2 上的 **MySQL**。
- The **Laravel** student portal is also on EC2 and talks to the Yii2 system through its API. · **Laravel** 學生入口同樣在 EC2 上，經 API 跟 Yii2 溝通。

## Key Contributions · 主要貢獻

### Make-up and Class Transfer Logic · 補堂轉堂邏輯

Each course type has its own make-up and transfer logic, and its own way of counting revenue. For example, an exam lesson in Course A can be transferred and still allows a make-up, while Course B only allows transfers to the same lesson type in the same time slot. · 不同課程類型有自己一套補堂轉堂邏輯，也有自己計算收入的方法。例如課程 A 的考試堂可以調堂但仍可補堂，課程 B 則只可調去同類型、同一時段的堂。

To make this work, I used SQL and data structures designed around these rules, so that make-up deadlines, per-term limits, price differences, and late transfers all end up with the correct charged amount and revenue in the reports. · 為了令這些規則運作，我用 SQL 和圍繞這些規則設計的數據結構，讓補堂期限、每期上限、差價和延後調堂，最後都能得出正確的收費金額和報表收入。

### Prepaid Credits System · 預付點數系統

Users can buy points in advance and spend them like currency on courses or other items, but the points expire. I built the whole flow: buying points, handling expiry, and a new payment method that decides which batch of points to deduct and when, while keeping balances accurate. I also wrote custom SQL reports so the business could analyse how credits are used. · 用戶可以預先買點，並像貨幣一樣用來買課程或其他項目，但點數會到期。我做了整條流程：購買點數、處理到期，以及一種新的付款方式，決定扣哪一批點數、何時扣，並確保餘額準確。我也用 SQL 做了自訂報表，給業務分析點數的使用情況。

### Notes Reservation · 筆記預訂

Students can reserve notes for the courses they are enrolled in. In the admission system, I built a listing that shows who reserved which notes, where staff can track reservations, ship orders, update statuses, reject requests, or enter a waybill number to send a notification email to the student automatically. For the portal, I added the APIs that fetch the right notes for each enrolled course and run the whole reservation workflow. · 學生可以為已報讀的課程預訂筆記。在入學系統中，我做了一張清單，顯示誰預訂了哪本筆記，職員可以跟進預訂、出貨、改狀態、拒絕申請，或輸入運單號碼，系統便會自動發電郵通知學生。至於學生入口，我加了 API，按已報讀課程取出相關筆記，並走完整個預訂流程。

## Technical Skills Demonstrated · 用到的技術

- Business logic in **Yii2**, and **REST API** endpoints that keep the **Laravel** portal and the Yii2 system on the same enrolment rules. · 用 **Yii2** 寫業務邏輯，並擴展 **REST API**，讓 **Laravel** 入口與 Yii2 系統保持同一套報讀規則。
- **MySQL** queries, data structures and custom SQL reports for pricing, points balance and expiry. · 用 **MySQL** 查詢、數據結構和自訂 SQL 報表處理價錢、點數餘額和到期。
- Debugging across Yii2, Laravel and the database in a rule-heavy system. · 在規則繁多的系統中，跨 Yii2、Laravel 和數據庫排查問題。
- Refactoring legacy **Yii2** code while adding features, without breaking existing workflows. · 在加功能時重構舊的 **Yii2** 程式，同時不影響現有流程。

## Related Reading · 相關文章

While maintaining the system, I noticed the limits of an EC2-only setup: large report downloads could saturate the instance, and the portal, core system and database all depend on EC2. These were architecture choices I inherited, and I later wrote up how I would upgrade them in stages. · 維護期間，我留意到純 EC2 架構的限制：大量下載報表可能打爆實例，而入口、核心和數據庫都依賴 EC2。這些是我接手的架構選擇，後來我寫了一份分階段升級的思路。

<LinkButton path="/blog/school-admission-infrastructure-upgrade" label="Read the infrastructure upgrade plan · 閱讀基礎設施改進方案" />
