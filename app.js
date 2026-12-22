const brains=[
["/nv","NVIDIA NIM，主力快腦","約 40 次/分鐘；prompt 有記錄，敏感內容不用"],
["/hy","OpenCode 免費腦","依帳號可用模型；撞牆兩次換下一顆"],
["/oc","Gemini，重要／敏感任務","免費 prompt 可能用於改善產品，留意條款"],
["/ds","DeepSeek","限時免費時優先用，額度以公告為準"],
["/mimo","OpenCode 免費腦","依帳號可用模型"],
["/pickle","OpenCode 免費腦","依帳號可用模型"],
["/groq","Groq，快、短任務","額度以帳號頁為準；長任務不要派"],
["/or","OpenRouter 免費 router","約 50 次/天；開零保留，只走零保留端點"],
["/iceman","OpenCode 免費腦","排名未定，實測後定位"],
["/flint","OpenCode 免費腦","排名未定，實測後定位"]
];
document.getElementById("brainRows").innerHTML=brains.map((b,i)=>
`<tr><td>${i+1}</td><td><code>${b[0]}</code></td><td>${b[1]}</td><td>${b[2]}</td></tr>`).join("");

const FULL_PROMPT=`請照下面規格，幫我建立一套「AI 團隊」：團隊結構、額度儀表板、派工規則、失敗煞車與 RSI 錯誤輪。成員與數值換成我自己的實查結果，不要照抄範例值；查不到就標 unknown，不要編造。全部免費優先、免綁卡；一次性額度的工具不要。


- 隊長（你）：規劃、拆任務、派工、驗證 diff、合併、回報。盡量不自己燒執行額度；小事、即時問題、隊友做不了的才自己做。
- 雲端手（電腦不用開）：OpenCode 十腦主力，Groq CLI 備援（Gemini CLI 免費個人版已結束，不要建立在它上面）。主力試完才用備援。
- 顧問（只出意見）：ChatGPT 第一線，Gemini、Grok、Claude、Microsoft Copilot 交叉確認。需要瀏覽器或電腦開機；電腦關時用不同雲端腦代替，敏感任務走 /oc。
- 本地手（需要電腦開機，派工前先告知我）：Codex、Antigravity+Cua、Claude Code 等。只開放白名單資料夾，擴大要我同意。


/nv → /hy → /oc → /ds → /mimo → /pickle → /groq → /or → /iceman → /flint
- 每顆腦額度各自獨立、不共用。觸發詞只比對留言開頭；派工留言不可含其他腦的觸發名。
- /nv：NVIDIA NIM，約 40 次/分鐘，prompt 有記錄，敏感內容不用。
- /oc：Gemini，重要／敏感任務。
- /groq：快、短任務，額度以帳號頁為準。
- /or：OpenRouter 免費，約 50 次/天，開零保留、只走零保留端點。
- 每兩週依成功率、速度、額度重排一次。


1. Cloudflare Workers：純中介／relay，轉發 webhook。不能跑 OpenCode、不能開 PR。requests/day 不可與 CI 分鐘混算。
2. CircleCI：主要雲端執行。branch 觸發派工，任務檔第一行寫腦名、其餘寫任務；完成自動開 PR，失敗要紅燈。
3. GitHub Actions：備援執行。免費分鐘有限，派工前查剩餘與重置。
- Token 最小權限：只限單一 repo、只給 contents／pull requests／issues 寫入，設到期日。
- Key 不進聊天、不進記憶、不進 repo；存安全儲存，環境變數由我本人貼上。
- 連接新服務前先查 OAuth 權限；移除 AI 時問我要不要一起清帳號、App/OAuth、第三方關聯。絕不用第二帳號繞免費額度。


- 小改你直接寫；中型派 OpenCode 主力；大型／敏感派 /oc 或本地手（先告知）；架構不確定先問顧問。
- 你自動調配隊友與中介，不要讓我逐步決定；我說協作就真的派／問，並回報誰、為什麼。雲端優先。
- 長任務自動拆短任務；進度留在 Issue／PR，換腦接續不重來。
- 任務完成且 diff 乾淨（只有預期檔案）自動合 PR；有意外檔案或變更，停下問我。
- 派工後查進度，逾時切換，不要發呆等。
- 外部動作（發文、寄信、購物、下單、操作社群）先給確切內容／收件人／品項，經我當次允許才執行。
- 我只是詢問就先回答，要做等我明確說做，不要擅自生成成品或安裝。
- 交付前審核：查證來源原文；日期、數字、名稱對照原文；分清公告日／期間／轉貼日；查不到就說查不到；成品實際檢查畫格／檔案再送，未通過不交付。


- 有失敗或錯誤兩次就停下來。先看什麼問題、修正好，再換別的腦測試。測試比照正式派工。
- 429／限流兩次停該腦、換下一顆，不連打重試。先分清 429（限流）與 401（key 無效），不要亂換 key。
- 雙重觸發守衛：branch 建立當下沒有任務檔就直接結束、不呼叫任何腦。
- 工具內部重試無開關時用監控 wrapper：輸出兩行 429／rate-limit 就停止該腦。


- 深色介面、繁體中文。區塊順序：狀態總覽、工作分配、雲端手、顧問、中介平台、本地手、派工紀錄。
- 狀態總覽：可用／冷卻中／額度用完三張計數卡；有人冷卻顯示最早恢復者與倒數。
- 成員卡：名稱、角色、狀態藥丸、觸發詞、已用／上限計量條（未知顯示斜紋與 —%）、額度說明、重置倒數、備註；按鈕：標記冷卻、編輯額度、撞牆／額度用完、恢復可用。無彈窗，表單在卡內展開。
- OpenCode 特殊卡：內嵌十顆腦，每顆一條迷你計量條，額度各自獨立。
- 派工紀錄：派給誰、任務、時間、結果（成功／失敗／撞上限）；撞上限自動標冷卻並填倒數；可依成員篩選、可刪除。
- 維護規則寫進你的記憶：派工前先看儀表板，依剩餘與冷卻選人並說明；每次派工後自動更新紀錄與已用數；官方用量不明標 unknown；不明上限先計次，撞牆後推估更新；官方改額度就更新；用量超上限沒撞牆自動調高估計。


- 只記錯誤輪，順利的不記。我一糾正你就主動開輪，回報附輪號。
- 每輪欄位：輪號、類別、失敗碼（F1–F8）、錯誤、檢討、寫回規則、下輪驗證。
- 每次 RSI 更新同回合同步進你的長期記憶；頁面本身無效，規則進記憶才算數。


目標：
背景/現況：
限制（不能動的檔案、不能用的方法）：
完成標準（怎麼算做完）：
驗收方式（要貼回什麼證據：截圖/測試輸出/檔案路徑）：

先盤點我現有的帳號與工具，列出缺什麼、每一步要我做什麼，一步一步來，等我說「好了」再下一步。不要一次丟全部。`;
document.getElementById("fullPrompt").textContent=FULL_PROMPT;

document.querySelectorAll("[data-copy]").forEach(btn=>{
btn.addEventListener("click",async()=>{
const el=document.getElementById(btn.dataset.copy);
const text=el.textContent;
try{await navigator.clipboard.writeText(text);}
catch(e){
const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
ta.select();document.execCommand("copy");ta.remove();
}
const s=document.querySelector(".copy-status");
if(s)s.textContent="已複製，貼給你的 Muse 即可。";
btn.textContent="已複製 ✓";
});
});
// restore button labels without reload
document.querySelectorAll("[data-copy]").forEach(btn=>{
const label=btn.textContent;
btn.addEventListener("click",()=>setTimeout(()=>btn.textContent=label,2000));
});

const checks=[
"盤點現有帳號：GitHub、Cloudflare、CircleCI、OpenCode 各腦 key",
"建 private repo，設最小權限 token（單一 repo、設到期日）",
"設定中介：Cloudflare relay → CircleCI 派工 → GitHub Actions 備援",
"寫派工 config：branch 觸發、任務檔格式、自動開 PR、失敗紅燈",
"加失敗煞車：兩次停、429 監控、雙重觸發守衛",
"建額度儀表板，填入自己的實查額度",
"建 RSI 錯誤輪空間，規則同步進長期記憶",
"冒煙測試一顆腦（不要全測燒額度），驗證單跑與自動 PR",
"把派工／煞車／儀表板規則寫進長期記憶"
];
const box=document.getElementById("checkItems");
const saved=JSON.parse(localStorage.getItem("ai-team-checks")||"[]");
function render(){
box.innerHTML=checks.map((c,i)=>
`<label class="check ${saved.includes(i)?"done":""}"><input type="checkbox" data-i="${i}" ${saved.includes(i)?"checked":""}><span>${c}</span></label>`).join("");
box.querySelectorAll("input").forEach(inp=>inp.addEventListener("change",()=>{
const i=+inp.dataset.i;
const idx=saved.indexOf(i);
if(inp.checked&&idx<0)saved.push(i);
if(!inp.checked&&idx>=0)saved.splice(idx,1);
localStorage.setItem("ai-team-checks",JSON.stringify(saved));
render();
}));
}
render();
document.getElementById("resetCheck").addEventListener("click",()=>{
saved.length=0;localStorage.removeItem("ai-team-checks");render();
});

let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{
e.preventDefault();deferredPrompt=e;
const b=document.getElementById("installBtn");b.hidden=false;
b.addEventListener("click",async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;b.hidden=true;});
});
if("serviceWorker" in navigator){
window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
}
