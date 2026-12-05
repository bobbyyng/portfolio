---
title: Upgrading a School Admission System on AWS: A Staged Plan for 10,000 Students | 補習社入學系統升級 AWS：面向 10,000 名學生的分階段規劃
date: 2026-12-05
tags: AWS, ECS, Fargate, RDS, MySQL, Infrastructure, 基礎設施
---

This is a technical thinking note on upgrading the infrastructure of a school admission system. The question I want to answer: on a small budget, which changes buy the most reliability for the least money, and in what order should they be done? · 這是一篇關於入學系統基礎設施升級的技術思考筆記。我想回答的問題是：預算有限的情況下，哪些改動以最少的錢換到最大的穩定性？又應該按什麼次序去做？

The system is a Yii2 admission app and a Laravel student portal that talks to it through a REST API, with MySQL behind them, all running on EC2. I plan for about 10,000 students, with enrollment peaks and periodic report downloads. I keep Yii2, MySQL and the REST link as they are: no framework change, no database change. · 系統由 Yii2 入學系統、經 REST API 與它溝通的 Laravel 學生入口，以及 MySQL 組成，全部運行在 EC2 上。我以約 10,000 名學生為規劃目標，有報讀高峰和定期下載報表。Yii2、MySQL 和 REST API 都保持不變，不換框架也不換數據庫。

**In short:** move reports to async processing and move the database to RDS first. Both are cheap and fix the biggest pain. Then move the apps to Fargate behind a load balancer. At 10,000 students the realistic target is about 155 to 165 USD a month, roughly 2 to 4 times today's cost, in exchange for much less maintenance and no more report-induced freezes. · **簡單講：** 先把報表改為非同步，並把數據庫搬到 RDS，兩步成本低、能解決最大的痛點。然後把應用搬到 Fargate，放在負載均衡後面。以 10,000 名學生計，現實的目標約每月 155 至 165 美元，大約是現在成本的 2 至 4 倍，換來大幅減少的維護工作，以及不再因報表而死機。

## Starting point: where the current setup breaks · 起點：現有架構哪裡出問題

```mermaid
flowchart TB
    U[Students and staff<br/>學生與職員] --> E
    subgraph E["1 to 2 EC2 instances · 1 至 2 台 EC2"]
        Y[Yii2 admission system<br/>Yii2 入學系統]
        L[Laravel student portal<br/>Laravel 學生入口]
        M[(MySQL)]
        R[Report generation<br/>報表生成]
    end
    L -- REST API --> Y
    Y --> M
    Y --> R
```

Everything shares the same machines, and that causes four problems: · 所有東西共用同樣的機器，因此產生四個問題：

- **Single point of failure.** Yii2, Laravel and MySQL all depend on EC2, so one failure can stop enrollment. · **單點故障。** Yii2、Laravel 和 MySQL 都依賴 EC2，一台出事就可能令報讀停擺。
- **Reports compete with real users.** A large download runs on the same machine as everyone's requests, so it can overload the server and sometimes freeze it. · **報表搶佔用戶資源。** 大量下載和所有用戶請求跑在同一台機器上，可能打爆伺服器，有時會死機。
- **MySQL is self-managed.** Backups run from a daily script, but patching, failover and scaling are manual. · **MySQL 自行管理。** 備份靠每日腳本，補丁、故障轉移和擴展都要手動處理。
- **No way to scale.** There is no load balancer or auto scaling, so a traffic peak can only be handled by buying a bigger machine. · **無法擴展。** 沒有負載均衡和自動擴展，流量高峰只能靠升級機器。

None of these is a problem of the PHP language. They are architecture problems: a single point of failure, reports competing for resources, and no scaling mechanism. · 這些都不是 PHP 這門語言的問題，而是架構問題：單點故障、報表搶佔資源、沒有擴展機制。

## The core idea: get reports off the main road · 核心想法：報表離開主幹道

The biggest single improvement is also the simplest. When someone asks for a report, the web app no longer builds it. It puts a message in a queue, a separate worker builds the file and saves it to S3, and the user downloads it through a short-lived link. The live system never feels the load. · 最大的改善也是最簡單的：有人要報表時，網頁應用不再自己生成，而是把請求放進隊列，由獨立的 worker 生成檔案並存到 S3，用戶再經短效期連結下載。線上系統完全感覺不到負載。

## The plan: three steps · 三步升級路線

<Table
  caption={{ en: "Three-step upgrade path", zh: "三步升級路線" }}
  columns={[
    { key: "stage", header: { en: "Stage", zh: "階段" } },
    { key: "action", header: { en: "What changes", zh: "做什麼" } },
    { key: "students", header: { en: "Students served (estimate)", zh: "可服務學生數（估算）" } },
    { key: "cost", header: { en: "Monthly cost (USD, rough)", zh: "每月成本（美元，粗略）" } },
    { key: "limit", header: { en: "Main bottleneck", zh: "主要瓶頸" } },
  ]}
  data={[
    { stage: { en: "Today", zh: "現在" }, action: { en: "1 to 2 EC2 instances run everything", zh: "1 至 2 台 EC2 跑所有服務" }, students: { en: "About 500 to 1,500", zh: "約 500 至 1,500 名" }, cost: { en: "About 40 to 70", zh: "約 40 至 70" }, limit: { en: "Report downloads freeze the server", zh: "報表下載令伺服器死機" } },
    { stage: { en: "Step 1", zh: "第一步" }, action: { en: "Async reports (SQS, worker, S3); database moved to RDS single-AZ", zh: "報表非同步（SQS、worker、S3）；數據庫搬到 RDS 單可用區" }, students: { en: "About 2,500 to 5,000", zh: "約 2,500 至 5,000 名" }, cost: { en: "About 50 to 90", zh: "約 50 至 90" }, limit: { en: "Single app instance", zh: "單一應用實例" } },
    { stage: { en: "Step 2", zh: "第二步" }, action: { en: "Containerize Yii2 and Laravel; Fargate behind an ALB, 2 tasks per service", zh: "容器化 Yii2 和 Laravel；放上 Fargate 與 ALB，每服務 2 個任務" }, students: { en: "About 5,000 to 10,000", zh: "約 5,000 至 10,000 名" }, cost: { en: "About 120 to 130", zh: "約 120 至 130" }, limit: { en: "Database: single-AZ, no read replica", zh: "數據庫：單可用區，沒有讀取副本" } },
    { stage: { en: "Step 3", zh: "第三步" }, action: { en: "RDS Multi-AZ, read replica, load-based auto scaling", zh: "RDS Multi-AZ、讀取副本，按負載自動擴展" }, students: { en: "About 15,000 to 25,000", zh: "約 15,000 至 25,000 名" }, cost: { en: "About 250 to 300", zh: "約 250 至 300" }, limit: { en: "Database write capacity, to be tuned", zh: "數據庫寫入能力，需再調校" } },
  ]}
/>

Step 1 already solves the biggest pain point, the server freezes, and it is the best value for money. If I could do only one step, it would be this one. · 第一步已經解決最大的痛點（死機），也是性價比最高的一步。如果只能做一步，我會選這一步。

But at 10,000 students it is not the finish line. Step 1 covers about 2,500 to 5,000 students, so I need Step 2. I would also bring Multi-AZ RDS forward from Step 3, because a single-AZ database is a bigger risk at that size. The **target** is therefore Step 2 plus Multi-AZ RDS, about 155 to 165 USD a month. The database may also need a larger instance than "small", and the stress test decides that. · 但在 10,000 名學生的規模下，它不是終點。第一步只能服務約 2,500 至 5,000 名學生，所以我需要第二步，並且會把 Multi-AZ RDS 由第三步提前，因為規模大了，單可用區數據庫的風險更高。因此**目標**是第二步加 Multi-AZ RDS，約每月 155 至 165 美元。數據庫也可能需要比「小型」更大的實例，這要由壓力測試決定。

These student numbers are rough planning estimates and must be validated by stress testing (see below). The real bottleneck is not how many students are registered, but how many are online **at the same time** during an enrollment peak. · 這些學生數量只是粗略的規劃估算，必須用壓力測試驗證（見下文）。真正的瓶頸不是註冊學生總數，而是報讀高峰時**同時上線**的人數。

## Where it ends up: the target architecture · 最終的樣子：目標架構

```mermaid
flowchart TB
    U[Students and staff<br/>學生與職員] --> ALB[Application Load Balancer]
    ALB --> P1[Laravel student portal<br/>Laravel 學生入口<br/>ECS Fargate, 2 tasks]
    ALB --> Y1[Yii2 admission system<br/>Yii2 入學系統<br/>ECS Fargate, 2 tasks]
    P1 -- REST API --> Y1
    Y1 --> RDS[(RDS MySQL Multi-AZ)]
    Y1 --> Q[SQS report queue<br/>SQS 報表隊列]
    Q --> W[Report worker<br/>報表 Worker<br/>Fargate task]
    W --> RDS
    W -. "later, Step 3 · 第三步" .-> RR[(Read replica<br/>讀取副本)]
    W --> S3[(S3 reports<br/>S3 報表)]
    U -. short-lived link 短效期下載連結 .-> S3
```

- Reports leave the request path. A user submits a request, the worker builds the report, and the file is downloaded from S3 through a short-lived presigned link. · 報表離開請求路徑：用戶提交請求，worker 生成報表，然後經短效期連結（presigned link）從 S3 下載。
- App containers are stateless behind the load balancer, so tasks can be added or replaced without downtime. · 應用容器無狀態並放在負載均衡後面，可以不停機地增加或替換任務。
- RDS Multi-AZ provides automatic failover and managed backups, replacing hand-run MySQL on EC2. · RDS Multi-AZ 提供自動故障轉移和託管備份，取代在 EC2 上手動運行 MySQL。
- Terraform keeps the environment as code, so it can be rebuilt and every change can be reviewed. · 用 Terraform 以代碼管理環境，可以重建，每次變更也能審核。

## Why Fargate, and not something else · 為什麼選 Fargate，而不是其他方案

The question I expect is: why not just add an Auto Scaling group of EC2 instances? Here is how I compare the options: · 我預期讀者會問：為什麼不乾脆用 EC2 加 Auto Scaling？以下是我對各個方案的比較：

<Table
  caption={{ en: "Compute options compared", zh: "運算方案比較" }}
  columns={[
    { key: "option", header: { en: "Option", zh: "方案" } },
    { key: "pro", header: { en: "Strength", zh: "優點" } },
    { key: "con", header: { en: "Weakness", zh: "缺點" } },
  ]}
  data={[
    { option: { en: "EC2 + Auto Scaling group", zh: "EC2 加 Auto Scaling" }, pro: { en: "Usually the cheapest for a 24/7 app", zh: "24 小時長開的應用，通常最平" }, con: { en: "I still patch and replace the hosts myself", zh: "主機的補丁和替換仍要自己處理" } },
    { option: { en: "Elastic Beanstalk", zh: "Elastic Beanstalk" }, pro: { en: "Managed platform, quick to start", zh: "託管平台，上手快" }, con: { en: "Less flexible for running web and worker as separate services", zh: "網頁和 worker 分開成獨立服務時較不靈活" } },
    { option: { en: "ECS on EC2", zh: "ECS on EC2" }, pro: { en: "Container workflow, lower cost than Fargate", zh: "容器工作流程，成本比 Fargate 低" }, con: { en: "Still own the hosts underneath", zh: "底層主機仍要自己管" } },
    { option: { en: "ECS on Fargate", zh: "ECS on Fargate" }, pro: { en: "No hosts to patch, fast to replace tasks", zh: "不用維護主機，任務替換快" }, con: { en: "Higher price for the same capacity", zh: "同等容量價錢較高" } },
  ]}
/>

I choose Fargate because the real cost here is operations time, not the compute bill. The price difference is small next to the time spent patching hosts and recovering from a bad night. Fargate's advantage is operations, not price. · 我選 Fargate，是因為這裡真正的成本是維運時間，而不是運算帳單。價錢差距相對於花在打補丁和處理夜間故障的時間，是小數目。Fargate 的優勢在維運，不在價錢。

The choice is also reversible. The container images are the same, so if the compute bill starts to matter, I can move the same images to ECS on EC2 later without redesigning anything. · 這個選擇也可以回頭。容器映像是一樣的，如果日後運算費用變得重要，可以把同樣的映像搬到 ECS on EC2，不用重新設計。

## What has to change to run in containers · 上容器之前要先處理的事

"Stateless" is easy to say. In practice, a container can disappear at any time, so anything stored on the local disk will be lost. These are the places where the migration usually bites: · 「無狀態」說起來容易。實際上，容器隨時可能消失，存在本地磁碟的東西都會不見。遷移最容易出事的地方有這些：

- **Sessions.** Move Yii2 and Laravel sessions out of local files into the database, or into Redis later. Otherwise users get logged out when a task is replaced, and requests that land on a different task lose their session. · **Session。** 把 Yii2 和 Laravel 的 session 由本地檔案搬到數據庫，日後再考慮 Redis。否則任務被替換時用戶會被登出，請求落到另一個任務時也會失去 session。
- **Uploaded files.** Store uploads in S3, not on the local disk. · **上傳檔案。** 上傳的檔案存到 S3，不要放在本地磁碟。
- **Scheduled jobs.** Cron on the old server does not follow you into containers. Run them as scheduled tasks (for example through EventBridge Scheduler launching a one-off ECS task), so they do not run twice when there are two app tasks. · **排程任務。** 舊伺服器上的 cron 不會跟著搬進容器。改用排程任務（例如 EventBridge Scheduler 啟動一次性的 ECS 任務），避免兩個應用任務各自執行一次。
- **Logs.** Write logs to standard output and let CloudWatch collect them, since a task's disk disappears with it. · **日誌。** 日誌輸出到標準輸出，由 CloudWatch 收集，因為任務的磁碟會隨任務消失。
- **Configuration and secrets.** Keep them out of the image. Inject them at runtime from Secrets Manager. · **設定與密鑰。** 不要放進映像，改為執行時從 Secrets Manager 注入。
- **The report worker.** It can reuse the same image as the app, started with a different command, so there is one build and one set of dependencies. · **報表 worker。** 可以和應用共用同一個映像，只是啟動指令不同，這樣只需要一套構建和依賴。

## Migration and rollback · 遷移與回滾

The two risky moments are the database move and the switch to containers. They have different rollback stories, so I treat them separately. · 最有風險的兩個時刻，是搬數據庫和切換到容器。它們的回滾方式不同，所以我分開處理。

<Table
  caption={{ en: "Migration approach and rollback", zh: "遷移方式與回滾" }}
  columns={[
    { key: "move", header: { en: "Move", zh: "動作" } },
    { key: "how", header: { en: "How", zh: "做法" } },
    { key: "rollback", header: { en: "Rollback", zh: "回滾" } },
  ]}
  data={[
    { move: { en: "MySQL to RDS (Step 1)", zh: "MySQL 搬到 RDS（第一步）" }, how: { en: "Rehearse the restore first. Then either dump and restore in a short maintenance window, or replicate continuously to keep the window shorter. At cutover, stop writes, do a final sync, point the app at the RDS endpoint, and verify.", zh: "先演練還原。然後在短維護時段內匯出再匯入，或用持續複製縮短停機時間。切換時停止寫入、做最後一次同步、把應用指向 RDS 端點，再驗證。" }, rollback: { en: "Point the app back at the old MySQL, which stays read-only and untouched for a set period. This is easy only until new writes land on RDS, so decide go or no-go soon after cutover.", zh: "把應用指回舊 MySQL，舊的在一段時間內保持唯讀、不動。這只在 RDS 出現新寫入之前容易做到，所以切換後要盡早決定繼續還是回退。" } },
    { move: { en: "Apps to Fargate (Step 2)", zh: "應用搬到 Fargate（第二步）" }, how: { en: "Run the containers next to the existing EC2 apps, both against the same RDS database. Shift traffic gradually with weighted DNS, starting with a small share.", zh: "讓容器和現有 EC2 應用並行運行，兩邊都連同一個 RDS。用加權 DNS 逐步轉移流量，先由一小部分開始。" }, rollback: { en: "Set the weight back to zero. Since both sides share one database, no data diverges, so this rollback is cheap.", zh: "把權重調回零。兩邊共用同一個數據庫，資料不會分歧，所以這個回滾成本很低。" } },
  ]}
/>

A few habits apply to both: lower the DNS TTL beforehand, schedule the cutover outside enrollment season and outside office hours, and write the rollback steps down before starting. · 兩者共通的做法：事前調低 DNS TTL、把切換安排在報讀旺季和辦公時間之外，並在開始前先寫好回滾步驟。

## What it costs · 成本

<Table
  caption={{ en: "Where the money goes (USD per month, rough)", zh: "錢花在哪裡（每月美元，粗略）" }}
  columns={[
    { key: "item", header: { en: "Item", zh: "項目" } },
    { key: "lean", header: { en: "Lean variant: 1 task per service, single-AZ RDS", zh: "精簡版：每服務 1 個任務，RDS 單可用區" } },
    { key: "target", header: { en: "Target: 2 tasks per service, Multi-AZ RDS", zh: "目標：每服務 2 個任務，RDS Multi-AZ" } },
  ]}
  data={[
    { item: { en: "Yii2 Fargate task (0.5 vCPU, 1 GB)", zh: "Yii2 Fargate 任務（0.5 vCPU，1 GB）" }, lean: { en: "About 18", zh: "約 18" }, target: { en: "About 36", zh: "約 36" } },
    { item: { en: "Laravel Fargate task (0.25 vCPU, 0.5 GB)", zh: "Laravel Fargate 任務（0.25 vCPU，0.5 GB）" }, lean: { en: "About 9", zh: "約 9" }, target: { en: "About 18", zh: "約 18" } },
    { item: { en: "Report worker, on-demand", zh: "報表 Worker，按需運行" }, lean: { en: "About 3", zh: "約 3" }, target: { en: "About 3", zh: "約 3" } },
    { item: { en: "ALB load balancer", zh: "ALB 負載均衡" }, lean: { en: "About 22", zh: "約 22" }, target: { en: "About 22", zh: "約 22" } },
    { item: { en: "RDS MySQL, small, automated backups", zh: "RDS MySQL 小型、自動備份" }, lean: { en: "About 35", zh: "約 35" }, target: { en: "About 70", zh: "約 70" } },
    { item: { en: "SQS, S3, CloudWatch logs", zh: "SQS、S3、CloudWatch 日誌" }, lean: { en: "About 5", zh: "約 5" }, target: { en: "About 5", zh: "約 5" } },
    { item: { en: "Total", zh: "合計" }, lean: { en: "About 92", zh: "約 92" }, target: { en: "About 155 or more", zh: "約 155 或以上" } },
  ]}
/>

Prices are based on the AWS Hong Kong region. The "or more" in the target column is for a larger database instance, which I expect to need at this size. · 價格參考 AWS 香港區。目標欄的「或以上」，是預留給更大的數據庫實例，我預期這個規模會需要。

A few things stand out: · 有幾點值得留意：

- **The lean variant is only a stopgap.** One task and one AZ mean deployments or failures cause downtime (availability about 99.5%), and it only serves about 1,500 to 2,500 students. The target, with Multi-AZ, has a realistic availability of about 99.9% to 99.95%. · **精簡版只是權宜之計。** 單任務、單可用區，部署或故障時會停機（可用性約 99.5%），也只能服務約 1,500 至 2,500 名學生。有 Multi-AZ 的目標方案，現實可用性約 99.9% 至 99.95%。
- **The database and the ALB are fixed costs.** Together they are more than half of the bill, and scaling cannot reduce them. · **數據庫和 ALB 是固定成本。** 兩者加起來超過一半的帳單，而縮放並不能減少它們。
- **Scaling saves little.** Keep at least 2 tasks at all times, add tasks when CPU is above 60%, remove them when CPU stays below 30%, and raise the minimum before enrollment season with a scheduled rule. The report worker scales to 0 when idle. This saves only about 5 to 10 USD a month. Its value is headroom at peak times without paying more in quiet times. · **縮放慳得很少。** 最少保持 2 個任務，CPU 超過 60% 就加、低於 30% 並持續一段時間就縮回，旺季前用定時規則預先調高最低任務數，報表 worker 閒時縮到 0。這樣每月只慳約 5 至 10 美元，價值在於高峰時有餘裕，平時又不用多付錢。

## Testing and measuring · 如何驗證

I should be able to say whether the upgrade worked, with numbers. These are the measurements I would take before and after each step: · 我需要能用數字說明升級有沒有效。每一步的前後，我會量度這些指標：

<Table
  caption={{ en: "Success metrics", zh: "成功指標" }}
  columns={[
    { key: "metric", header: { en: "Metric", zh: "指標" } },
    { key: "how", header: { en: "How to measure", zh: "如何量度" } },
    { key: "why", header: { en: "Why it matters", zh: "為什麼重要" } },
  ]}
  data={[
    { metric: { en: "Page response time while reports run", zh: "報表運行期間的頁面回應時間" }, how: { en: "Trigger several large reports and watch p95 response time", zh: "同時觸發多份大型報表，觀察 p95 回應時間" }, why: { en: "This is the original pain point", zh: "這是最初的痛點" } },
    { metric: { en: "Error rate at enrollment peak", zh: "報讀高峰的錯誤率" }, how: { en: "ALB 5xx count during the stress test", zh: "壓力測試期間 ALB 的 5xx 數量" }, why: { en: "Shows whether families get blocked", zh: "反映家長有沒有被擋在門外" } },
    { metric: { en: "Report queue wait time", zh: "報表排隊等候時間" }, how: { en: "Age of the oldest message in SQS", zh: "SQS 中最舊訊息的存放時間" }, why: { en: "Async must not become \"never arrives\"", zh: "非同步不可以變成「永遠不到」" } },
    { metric: { en: "Time to restore from backup", zh: "從備份還原所需時間" }, how: { en: "Run an actual restore and time it", zh: "實際做一次還原並計時" }, why: { en: "Single-AZ plus backups can take hours", zh: "單可用區加備份可能要幾個小時" } },
    { metric: { en: "Deployment downtime", zh: "部署時的停機時間" }, how: { en: "Deploy during the stress test and count failed requests", zh: "在壓力測試時部署，數失敗的請求" }, why: { en: "Tests the rolling replacement of tasks", zh: "驗證任務的滾動替換" } },
  ]}
/>

For the stress test, k6 or Locust both work. I would run three scenarios: · 壓力測試可以用 k6 或 Locust，我會跑三個場景：

- **Enrollment peak.** Many users browsing and submitting forms at once. · **報讀高峰。** 大量用戶同時瀏覽和提交表單。
- **Report storm.** Several staff request large reports while the enrollment traffic is still running. · **報表風暴。** 報讀流量持續的同時，幾位職員一起要求大型報表。
- **Failure drill.** Stop an app task, and force an RDS failover, during load. · **故障演練。** 在有負載的時候停掉一個應用任務，並強制 RDS 故障轉移。

The target for concurrent users should come from last year's real peak plus headroom. If there is no data, I would start from an assumption, for example 5% to 10% of students online at once, and adjust. Pass criteria (p95 response time, error rate, queue drained within a set time) should be written down before the test, not after. · 同時在線人數的目標，應該來自去年的真實高峰再加餘裕。沒有數據的話，可以先假設例如 5% 至 10% 的學生同時在線，再調整。通過標準（p95 回應時間、錯誤率、隊列在指定時間內清空）要在測試之前寫好，而不是測完才定。

## Security and monitoring · 安全與監控

Student data is personal data. These measures cost very little but matter a lot: · 學生資料屬個人資料，以下措施成本極低，但很重要：

- Enable encryption for RDS and S3. · RDS 和 S3 開啟加密。
- Keep the S3 bucket private. Provide reports only through short-lived links (5 to 15 minutes), and delete old reports automatically. · S3 bucket 不公開，報表只經短效期（5 至 15 分鐘）連結提供，舊報表自動刪除。
- Keep backups for at least 7 days, and actually test a restore at least once. · 備份保留最少 7 日，並實際測試還原一次。
- Keep database passwords and API keys in Secrets Manager, and use least-privilege IAM roles. · 數據庫密碼和 API 密鑰放在 Secrets Manager，並使用最小權限的 IAM 角色。

For monitoring, I would set CloudWatch alarms that go to email or instant messaging: app task CPU and memory, RDS CPU, free storage and connection count, ALB 5xx errors, and the SQS queue backlog, which is the earliest sign that reports are stalling. I would also set a budget alert in AWS Billing, and keep an eye on gp3 and backup storage costs on RDS. · 監控方面，我會設置 CloudWatch 警報並接到電郵或即時通訊：應用任務的 CPU 與記憶體、RDS 的 CPU、可用儲存空間與連線數、ALB 的 5xx 錯誤，以及 SQS 隊列積壓（報表停滯的最早訊號）。另外會在 AWS Billing 設預算警報，並留意 RDS 的 gp3 儲存和備份儲存費用。

## Extension: should the system be rewritten? · 延伸話題：要不要改寫？

Not now. The pain points above are solved by the architecture upgrade, regardless of language. If I later want one unified stack, a rewrite could use TypeScript or Python on AWS Lambda, with a React or Next.js frontend served from S3 and CloudFront, and no Fargate or ALB. · 現階段不要。上面的痛點靠架構升級就能解決，與語言無關。如果日後想統一技術棧，改寫可以用 TypeScript 或 Python 部署到 AWS Lambda，前端用 React 或 Next.js，由 S3 和 CloudFront 提供，不再需要 Fargate 和 ALB。

For about 10,000 students and about 1 million requests a month, a Lambda setup with RDS and RDS Proxy would cost roughly 62 to 68 USD a month with single-AZ RDS, or 97 to 103 USD with Multi-AZ. RDS Proxy is almost essential for MySQL, because Lambda opens many database connections. A NAT Gateway, if Lambda needs outbound internet access, adds about 40 USD or more. That is about 55 to 65 USD less than Step 2, but a rewrite carries migration and regression risk, and the engineering time would likely cost far more than the cloud bill saved. I would finish the three steps first and revisit this when the system and the business are stable. · 以約 10,000 名學生、每月約 100 萬次請求計，Lambda 加 RDS 和 RDS Proxy 的成本，RDS 單可用區約每月 62 至 68 美元，Multi-AZ 約 97 至 103 美元。RDS Proxy 對 MySQL 幾乎是必需的，因為 Lambda 會開啟大量數據庫連線。如果 Lambda 需要連到外網而要加 NAT Gateway，會再多約 40 美元或以上。這比第二步便宜約 55 至 65 美元，但改寫有遷移和回歸風險，所花的工程時間很可能遠高於省下的雲端費用。我會先完成三個階段，等系統和業務穩定後再重新評估。

## Summary · 總結

- Start with async reports and RDS. It is the cheapest step with the biggest effect. · 先做報表非同步和 RDS，成本最低、效果最大。
- At about 10,000 students, plan for Fargate with 2 tasks per service and Multi-AZ RDS, about 155 to 165 USD a month, roughly 2 to 4 times today. In return, servers, patching and failover move to managed services, and reports stop freezing the system. · 以約 10,000 名學生計，規劃 Fargate 每服務 2 個任務加 RDS Multi-AZ，約每月 155 至 165 美元，大約是現在的 2 至 4 倍。換來的是伺服器、補丁和故障轉移交給託管服務，報表也不再令系統死機。
- Sessions, uploads, cron jobs and logs are the usual places where the container migration breaks. Deal with them before the move. · Session、上傳檔案、cron 任務和日誌，是容器遷移最容易出事的地方，要在搬遷前先處理好。
- Migrate in two separate moves, each with its own rollback plan, and measure each step against the same metrics. · 分兩次搬遷，每次都有獨立的回滾計劃，並用同樣的指標量度每一步。
- A rewrite is a long-term option, not a requirement at this stage. · 改寫是長遠選項，現階段並非必要。
