/* M02　每一把都改在同一根
   鎖匠彭樹德收到一批被撬過的鎖。奇怪的是每一把都改在同一根彈子上——不是隨便哪一根，
   就是那一根。他想知道三件事：為什麼偏偏是那一根、改了那一根是不是就一定開得了門、
   還有既然知道改在哪裡，把那根彈子卡住有沒有用。

   這個案子是從六篇論文拼起來的，每一篇都讀過全文：
     A　Davies 2002（Nature）　　　 第一次在人類癌症裡掃出這個基因的突變
     B　Wan 2004（Cell）　　　　　　22 個突變體的活性分類，加上激酶區的結晶結構
     C　Pollock 2003（Nat Genet）　 良性的痣裡也有同一個突變
     D　Michaloglou 2005（Nature）　痣為什麼停在那裡不長
     E　Flaherty 2010（NEJM）　　　 第一期試驗：擋住它，腫瘤會縮
     F　Chapman 2011（NEJM）　　　　第三期隨機試驗：存活變好，以及代價

   沒有任何一篇論文自己回答得了這三個問題。結構要看 B，痣要看 C 和 D，臨床要看 E 和 F，
   而「這個突變到底算不算致病」這一題，要把 A 的轉化實驗和 C 的痣擺在一起才看得出來。

   三個陷阱，都是學生會踩的：
     1 以為那個位置常出事是因為 DNA 容易在那裡出錯。B 的結構顯示那是兩塊會互相扣住的
       區域，而突變最密集的就是這兩塊。
     2 以為只有那一種胺基酸的替換會活化。B 測了四種，全都活化；那一種特別常見，是因為
       它只要換一個鹼基，其他幾種要換兩個。
     3 以為癌症裡找到的突變一定讓酵素活性變高。B 找到四個活性反而下降的，其中三個改走
       旁邊那條路。 */

export default {
  id: 'm02', hall: 1, door: 1,
  title: '每一把都改在同一根',
  subtitle: '同一根彈子，四種改法——而最常見的那一種，不是最厲害的那一種',
  client: {
    name: '彭樹德', is: '開了四十年鎖店的師傅，最近替一批被撬過的鎖換芯',
    asks: '這批鎖我拆了三十幾把。每一把都改在同一根彈子上，不是隨便哪一根。我想弄清楚為什麼是那一根、改了是不是就一定開得了門、還有把那根卡住有沒有用。'
  },
  room: { shell: 'lab', light: 'dusk', dress: 'plain' },
  budget: { credits: 62, label: '分子病理與臨床資料額度', topup: 9 },

  hypotheses: {
    s_conf: { family: 'spot', text: '因為那個位置正把「活化段」扣在關閉的姿勢上：結構顯示活化段和 P 環之間靠一撮疏水接觸互相扣住，而突變最密集的兩個區域就是這兩處。把中等大小的疏水側鏈換成又大又帶電的，扣子就鬆了' },
    s_hot:  { family: 'spot', text: '那個位置只是 DNA 複製時特別容易出錯的熱點，和蛋白質的立體結構無關' },
    s_only: { family: 'spot', text: '只有換成那一種胺基酸才會活化，其他換法都不會' },
    s_up:   { family: 'spot', text: '癌症裡找到的這些突變，每一個都讓這個酵素的活性變高' },

    e_no:   { family: 'enough', text: '不會。良性的痣裡有八成以上帶著同一個突變，而且是體細胞突變。痣不長大，是因為這個致癌訊號本身啟動了一種保護性的停滯——細胞停止分裂、出現衰老標記' },
    e_yes:  { family: 'enough', text: '會。帶了這個突變就會變成癌症，良性的痣裡不會有' },
    e_tel:  { family: 'enough', text: '痣停下來是因為分裂次數用完了，端粒磨短了' },
    e_p16:  { family: 'enough', text: '痣停下來完全靠那一個抑制蛋白，少了它就停不住' },

    u_yes:  { family: 'use', text: '有用，而且只對帶著這個突變的腫瘤有用。第一期試驗裡八成以上的腫瘤縮小，配對切片顯示下游訊號和增生標記都下降；隨機分配的第三期證實存活變好。代價是有人長出皮膚的鱗狀細胞癌' },
    u_no:   { family: 'use', text: '沒有用' },
    u_all:  { family: 'use', text: '對所有黑色素瘤都有用，不必先驗有沒有突變' },
    u_safe: { family: 'use', text: '這個藥沒有需要擔心的副作用' }
  },
  families: {
    spot:   { truth: 's_conf', ask: '為什麼幾乎每一把都改在同一根？' },
    enough: { truth: 'e_no',   ask: '改了那一根，就一定開得了門嗎？' },
    use:    { truth: 'u_yes',  ask: '把那根彈子卡住，有沒有用？' }
  },

  samples: [
    { id: 's_mets', name: '轉移病灶的檢體', what: 'banked', cost: 3,
      note: '顯微切割下來的腫瘤組織，可以定序。' },
    { id: 's_nevus', name: '良性的痣', what: 'banked', cost: 3,
      note: '切下來的痣，從出生就有的那種。旁邊通常連著正常皮膚。' },
    { id: 's_skin', name: '同一個人痣旁邊的正常皮膚', what: 'banked', cost: 2,
      note: '用來問突變是天生帶的還是後來才出現的。' },
    { id: 's_panel', name: '一整排人工做出來的突變體', what: 'cells', cost: 4,
      note: '把癌症裡看到的每一種替換各做一個，連同野生型一起表現在細胞裡。' },
    { id: 's_mel', name: '正常人的黑色素細胞', what: 'cells', cost: 3,
      note: '新鮮分離的，可以用病毒把突變送進去，再看它長不長。' },
    { id: 's_lines', name: '帶不同突變的腫瘤細胞株', what: 'cells', cost: 3,
      note: '一株帶高活性的突變，一株帶活性反而下降的那種。' },
    { id: 's_prot', name: '純化出來的激酶區蛋白', what: 'cells', cost: 4,
      note: '去磷酸化過的，可以長晶體，也可以直接測活性。' },
    { id: 's_ph1', name: '第一期試驗的病人紀錄', what: 'records', cost: 3,
      note: '劑量爬升加上擴充期，附治療前後配對的切片。' },
    { id: 's_ph3', name: '第三期隨機試驗的紀錄', what: 'records', cost: 4,
      note: '兩組隨機分配，有存活曲線，也有篩選失敗的人數。' }
  ],

  assays: [
    { id: 'a_seq', name: '定序與等位基因專一 PCR', needs: ['banked'], cost: 3,
      note: '把那一段放大、定序，看換了哪一個鹼基。', blank: '這個方法要組織檢體。' },
    { id: 'a_kin', name: '體外激酶活性測定', needs: ['cells'], cost: 3,
      note: '把蛋白拉下來，在生理濃度的 ATP 下量它磷酸化下游的能力。', blank: '這個方法要表現出來的蛋白。' },
    { id: 'a_erk', name: '細胞內下游訊號', needs: ['cells'], cost: 3,
      note: '量細胞裡最下游那個激酶被活化了多少。', blank: '這個方法要活細胞。' },
    { id: 'a_xray', name: '結晶與結構解析', needs: ['cells'], cost: 5,
      note: '長晶體、收繞射，看活化段和 P 環各自擺在哪裡。', blank: '這個方法要純化到夠乾淨的蛋白。' },
    { id: 'a_si', name: '基因沉默與依賴性測試', needs: ['cells'], cost: 4,
      note: '把這個蛋白或它的同源蛋白分別打掉，看下游還動不動。', blank: '這個方法要活細胞。' },
    { id: 'a_sen', name: '衰老標記與增生標記染色', needs: ['banked', 'cells'], cost: 3,
      note: '同一張切片上看細胞還分不分裂，以及有沒有衰老的痕跡。', blank: '這個方法要細胞或切片。' },
    { id: 'a_fish', name: '端粒長度原位雜交', needs: ['banked'], cost: 4,
      note: '直接在切片上量端粒訊號，和旁邊的間質細胞比。', blank: '這個方法要冷凍切片。' },
    { id: 'a_resp', name: '腫瘤反應評估', needs: ['records'], cost: 3,
      note: '依固體腫瘤反應標準判讀影像，算有多少人縮小。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_surv', name: '存活分析', needs: ['records'], cost: 4,
      note: '畫存活曲線、算風險比。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 3,
      note: '把副作用依等級分類統計，也看有多少人得減量。', blank: '這個方法要臨床紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_wt', name: '跟野生型比', note: '同樣的表現系統，一邊放沒有突變的。' },
    { id: 'c_ras', name: '跟被上游活化的野生型比', note: '這才知道突變把活性推到比「正常被打開」還高多少。' },
    { id: 'c_panel', name: '依突變體一個一個比', note: '每一種替換各跑一次同樣的測定。' },
    { id: 'c_stage', name: '依病程階段分開', note: '痣、原發、轉移各算一次頻率。' },
    { id: 'c_adj', name: '跟同一個人旁邊的正常組織比', note: '分得開體細胞突變和天生帶的。' },
    { id: 'c_time', name: '短期對長期', note: '同一批細胞，送進去幾天後看一次，幾週後再看一次。' },
    { id: 'c_p16', name: '把那個抑制蛋白打掉再做一次', note: '問停滯到底靠不靠它。' },
    { id: 'c_pair', name: '治療前後配對', note: '同一個病灶，吃藥前後各取一次。' },
    { id: 'c_rand', name: '隨機分配的兩組', note: '和舊藥比，這是唯一能講存活的設計。' },
    { id: 'c_mut', name: '依有沒有那個突變分開', note: '把帶突變和不帶突變的分別統計。' }
  ],

  runs: [
    /* ── 為什麼是那一根 ── */
    { sample: 's_prot', assay: 'a_xray', arm: 'c_wt',
      shows: '把激酶區純化出來長晶體，野生型和帶突變的各解一個結構。看到的東西解釋了一切：活化段被 P 環扣住，擺在一個「關不起來也動不了」的姿勢——活化段上那兩個側鏈，正好卡進 P 環那幾個殘基形成的疏水窩裡。而癌症裡的突變，超過八成就落在這兩塊互相扣住的區域上。把那個中等大小的疏水側鏈換成又大又帶電的，扣子就鬆了。',
      rules: ['s_hot'], supports: ['s_conf'],
      src: 'B', where: 'Results and Discussion — 結構與致癌突變位置那兩節；Figure 4, Figure 6A' },

    { sample: 's_panel', assay: 'a_kin', arm: 'c_panel',
      shows: '二十二個突變體一個一個測。七個的基礎活性比「被上游活化過的野生型」還高，從一百三十倍到七百倍不等；另外十一個介於中間，一點三倍到六十四倍。重點在同一個位置的四種替換——換成酸性的那兩種，只比換成鹼性的那兩種活躍兩到四倍。四種都會活化。',
      rules: ['s_only'], supports: ['s_conf'],
      src: 'B', where: 'Results and Discussion — 活性分類那一節；Figure 1A, 1B' },

    { sample: 's_panel', assay: 'a_kin', arm: 'c_wt',
      shows: '還有四個突變體，活性反而掉到野生型的三到八成。這在癌症基因裡很反直覺——它們是在腫瘤裡找到的，活性卻更低。其中三個照樣在細胞裡把下游打開，一個完全不會。',
      rules: ['s_up'], supports: ['s_conf'],
      src: 'B', where: 'Results and Discussion — 受損活性那一節；Figure 2A-2C' },

    { sample: 's_lines', assay: 'a_si', arm: 'c_panel',
      shows: '把兩種細胞株分別做基因沉默：帶高活性突變的那一株，打掉旁邊的同源蛋白完全不影響下游，打掉這個蛋白本身就停了；帶低活性突變的那一株，兩個都得在，下游才動得起來。所以活性下降的那幾個突變，是改走旁邊那條路。',
      rules: ['s_up'], supports: ['s_conf'],
      src: 'B', where: 'Results and Discussion — 受損活性突變體活化同源蛋白那一節；Figure 3D-3F' },

    { sample: 's_mets', assay: 'a_seq', arm: 'c_stage',
      shows: '定序轉移病灶：同一個密碼子上找到四種不同的替換——最常見的那一種之外，還有換成鹼性的兩種和另一種酸性的。一個只是「DNA 容易出錯」的熱點，不會剛好挑出四種都讓蛋白活化的換法。而最常見的那一種之所以壓倒性地多，是因為它只需要換一個鹼基，其他幾種要換兩個。',
      rules: ['s_hot', 's_only'], supports: ['s_conf'],
      src: 'C', where: 'Main — 轉移病灶定序那一段；Table 1' },

    /* ── 改了就一定開得了門嗎 ── */
    { sample: 's_nevus', assay: 'a_seq', arm: 'c_stage',
      shows: '這一欄是整個案子的轉折。把良性的痣拿來定序：七十七顆裡有六十三顆帶著同一個突變，八成二。良性的痣。單看腫瘤會以為這個突變就是癌症，把痣放進來才看得出它有多普通。另一間實驗室用另一批檢體重做，也看到同樣的高比例。',
      rules: ['e_yes'], supports: ['e_no'],
      src: 'C', where: 'Main — 痣的定序與另一間實驗室的重複；Table 1' },

    { sample: 's_skin', assay: 'a_seq', arm: 'c_adj',
      shows: '拿同一個人痣旁邊的正常皮膚一起定序：正常皮膚沒有這個突變。所以那是後天在細胞裡發生的，不是天生帶來的——這一步不做，前一欄會被解釋成「這些人本來就帶著易感基因」。',
      rules: ['e_yes'], supports: ['e_no'],
      src: 'C', where: 'Main — 鄰近正常皮膚的對照那一段' },

    { sample: 's_nevus', assay: 'a_sen', arm: 'c_none',
      shows: '同一張切片上看兩件事：痣裡的細胞幾乎沒有一個帶增生標記，而同一張切片上的表皮細胞很多都在分裂。再染衰老標記，二十三顆痣全部是陽性，而同一個樣本裡的正常黑色素細胞、表皮細胞、汗腺和間質細胞全都是陰性。痣是一塊停住的腫瘤。',
      rules: ['e_yes'], supports: ['e_no'],
      src: 'D', where: 'Results — 痣的衰老標記那兩段；Figure 3a-3c' },

    { sample: 's_nevus', assay: 'a_fish', arm: 'c_adj',
      shows: '直接量端粒：六顆痣和三個黑色素瘤，各自跟旁邊的間質細胞比。黑色素瘤的腫瘤細胞訊號明顯比間質弱——這證明方法測得出差別。而痣和旁邊的組織沒有差別。所以痣停下來不是因為分裂次數用完了，是這個致癌訊號自己踩的煞車。',
      rules: ['e_tel'], supports: ['e_no'],
      src: 'D', where: 'Results — 端粒那一節；Figure 4a, 4b' },

    { sample: 's_mel', assay: 'a_sen', arm: 'c_p16',
      shows: '把那個抑制蛋白用短髮夾 RNA 打掉，再把突變送進細胞：還是停。同樣的做法對「直接過量表現那個抑制蛋白造成的停滯」是解得開的，對這個停滯解不開。換成帶缺陷的病人細胞、換成不受它管的下游突變體、換另一株細胞，結論一樣。而且在停住的細胞裡，有兩成五到三成五根本量不到那個抑制蛋白，卻有超過九成五的細胞停著。',
      rules: ['e_p16'], supports: ['e_no'],
      src: 'D', where: 'Results — 抑制蛋白並非必要那兩節；Figure 2a-2c' },

    { sample: 's_nevus', assay: 'a_sen', arm: 'c_p16',
      shows: '回到切片上看同一件事：痣裡那個抑制蛋白的染色是斑駁的，有的細胞有、有的沒有。可是不管有沒有，每一個細胞都停著。先天缺乏那個蛋白的病人，痣還是停住的——只是數目更多、更大。',
      rules: ['e_p16'], supports: ['e_no'],
      src: 'D', where: 'Results — 斑駁表現那一節；Figure 3a' },

    /* ── 卡住那根彈子有沒有用 ── */
    { sample: 's_ph1', assay: 'a_resp', arm: 'c_mut',
      shows: '第一期試驗，只看帶這個突變的黑色素瘤：劑量爬升那一段，十六個人裡十個部分緩解、一個完全緩解；擴充期三十二個人裡二十四個部分、兩個完全。作者自己把它寫成八成一的腫瘤縮小。整體無惡化存活超過七個月。',
      rules: ['u_no'], supports: ['u_yes'],
      src: 'E', where: 'Results — Tumor Response 與 Discussion 第一段' },

    { sample: 's_ph1', assay: 'a_resp', arm: 'c_pair',
      shows: '七個人在吃藥前和第十五天各取一次切片：下游訊號、細胞週期蛋白和增生標記全都明顯下降，影像上的代謝活性也掉下來。這一欄回答的不是「有沒有效」，是「是不是真的打中了那根彈子」。',
      rules: ['u_no'], supports: ['u_yes'],
      src: 'E', where: 'Results — Pharmacodynamics；Figure 2A, 2B' },

    { sample: 's_ph3', assay: 'a_surv', arm: 'c_rand',
      shows: '第三期隨機分配，六百七十五個人，和舊的化療比：死亡風險比零點三七，六個月存活八成四比六成四，惡化風險比零點二六，反應率四成八比百分之五。期中分析就達標，委員會建議讓對照組換藥。',
      rules: ['u_no'], supports: ['u_yes'],
      src: 'F', where: 'Results — Efficacy；Figure 1A, 2A, 3A' },

    { sample: 's_ph3', assay: 'a_resp', arm: 'c_mut',
      shows: '看這個試驗怎麼挑人，就知道「不必驗突變」站不站得住：兩千一百零七個人接受篩選，才隨機分配到六百七十五個。最常見的篩選失敗原因就是突變檢驗陰性。整個試驗的設計前提，就是先驗再給。',
      rules: ['u_all'], supports: ['u_yes'],
      src: 'F', where: 'Methods — Study Design and Treatment 第一段' },

    { sample: 's_ph1', assay: 'a_ae', arm: 'c_none',
      shows: '副作用那一欄不能跳過：劑量爬升期有一成五、擴充期有三成一的人長出皮膚的鱗狀細胞癌，總共三十五顆，中位數在第八週出現。作者把原因寫得很清楚——同樣這個藥，在「沒有」這個突變的細胞裡反而會把下游訊號打開。治療的專一性和副作用的來源，是同一件事的兩面。',
      rules: ['u_safe', 'u_all'], supports: ['u_yes'],
      src: 'E', where: 'Results — Adverse Events 與 Discussion 第三段' },

    { sample: 's_ph3', assay: 'a_ae', arm: 'c_rand',
      shows: '隨機試驗裡同一件事再出現一次：六十一個人長出皮膚的鱗狀細胞癌或角化棘皮瘤，佔一成八，全部手術切除；三成八的人因為副作用得減量或暫停。作者也寫明這個藥有可能讓不帶突變的腫瘤長得更快。',
      rules: ['u_safe'], supports: ['u_yes'],
      src: 'F', where: 'Results — Adverse Events 與 Discussion 第六段' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_panel', assay: 'a_erk', arm: 'c_ras',
      shows: '量細胞裡最下游那個激酶：不管突變體在試管裡的活性差了幾百倍，在細胞裡把下游推上去的幅度都差不多，和上游被活化的野生型是同一個量級。',
      rules: [], supports: ['s_conf'],
      why: '這一欄很重要，它說明「試管裡的活性」和「細胞裡的效果」不是同一回事。可是正因為每一組看起來都差不多，它分不開你手上任何一種講法——要分開，得看活性下降的那幾個是怎麼辦到的。',
      src: 'B', where: 'Results and Discussion — ERK 活化那一段；Figure 1D' },

    { sample: 's_prot', assay: 'a_kin', arm: 'c_wt',
      shows: '純化出來的激酶區，帶突變的比野生型活躍約五百倍。而且這批蛋白是去磷酸化過的——所以突變的活性不需要先被磷酸化才出得來。',
      rules: [], supports: ['s_conf'],
      why: '這一欄把「突變取代了磷酸化」這件事講清楚了，是結構那一節的前提。可是它只測了一種突變，分不開「只有那一種胺基酸才行」或「每一個突變都讓活性變高」。',
      src: 'B', where: 'Results and Discussion — 激酶區表現與活性那一節' },

    { sample: 's_mel', assay: 'a_sen', arm: 'c_time',
      shows: '把突變送進正常的黑色素細胞，短期和長期各看一次：頭三到七天，細胞分裂反而變多一點，量得到而且重複得出來。再養下去就整個停住，第二十一天幾乎沒有細胞還在分裂。',
      rules: [], supports: ['e_no'],
      why: '這一欄解釋了痣為什麼會先長出來再停住，是整個故事的轉軸。可是它只說明「會先長再停」，分不開停住的原因是端粒、是那個抑制蛋白、還是別的。',
      src: 'D', where: 'Results — 第一、二段；Figure 1b, 1c' },

    { sample: 's_mets', assay: 'a_seq', arm: 'c_none',
      shows: '轉移病灶裡這個基因的突變率很高，和文獻一致。',
      rules: [], supports: [],
      why: '這是基準，不是結果。只看腫瘤，你永遠不會知道良性的痣裡也有同一個突變——第三欄要填「依病程階段分開」。',
      src: 'A', where: 'Results — 突變頻率那一段' },

    { sample: 's_lines', assay: 'a_erk', arm: 'c_none',
      shows: '兩株細胞的下游訊號都是開著的。',
      rules: [], supports: [],
      why: '兩株都開著，看不出差別在哪裡。要分開「活性變高」和「改走旁邊那條路」，得把兩個蛋白分別打掉。第二欄要填基因沉默。' },

    { sample: 's_ph1', assay: 'a_surv', arm: 'c_none',
      shows: '第一期試驗沒有對照組，畫得出存活曲線，可是沒有東西可以跟它比。',
      rules: [], supports: [],
      why: '要講存活變好，只有隨機分配的設計做得到。第一期回答的是「縮不縮」和「打不打得中」。',
      src: 'E', where: 'Methods — Statistical Analysis' },

    { sample: 's_skin', assay: 'a_sen', arm: 'c_none',
      shows: '正常皮膚裡的黑色素細胞既不分裂，也不帶衰老標記。',
      rules: [], supports: [],
      why: '這是陰性對照，說明衰老標記不是隨便什麼細胞都會染上。它本身說不出痣的事——要說痣，得染痣。',
      src: 'D', where: 'Results — 第六段' },

    { sample: 's_prot', assay: 'a_sen', arm: 'c_none',
      shows: '純化出來的蛋白沒有細胞，染不了衰老標記。',
      rules: [], supports: [],
      why: '衰老是細胞的狀態，不是蛋白的性質。這批蛋白的用處是長晶體和測活性。' }
  ],

  items: [
    { id: 'pins', name: '攤開的三十幾個鎖芯', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '改在哪一根', rows: [['第五根', '三十一把'], ['其他根', '兩把'], ['沒動過', '四把']] },
      look: '工作檯上攤著一排拆開的鎖芯，彈子按位置排好。彭樹德用鑷子點第五根：「幾乎每一把都動這一根。我幹四十年沒見過這麼齊的。」',
      opens: { samples: ['s_mets', 's_nevus', 's_skin'], assays: ['a_seq'], arms: ['c_stage', 'c_adj'] } },

    { id: 'four', name: '同一根彈子的四種改法', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'funnel',
             steps: [['換成第一種', 1], ['第二種', 0.92], ['第三種', 0.38], ['第四種', 0.31]],
             mid: [['四種都開得了', '鎖'], ['最常見的那種', '只是最好改']], hidden: false },
      look: '一張手繪的對照表：同一根彈子，四種不同的改法，旁邊標著各自撬開的難易。「四種都行，」彭樹德說，「可是送來的幾乎都是第一種。不是因為它最好用——是因為它最好改。」',
      opens: { samples: ['s_panel', 's_prot'], assays: ['a_kin', 'a_xray'], arms: ['c_wt', 'c_ras', 'c_panel'] } },

    { id: 'stuck', name: '卡住卻還是開得了的那兩把', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'bracket', cap: '這一根反而更緊', fine: '可是門還是開了——它去拉了旁邊那根' },
      look: '兩把鎖被單獨放在一塊絨布上。彭樹德轉了轉：「怪就怪在這裡。這兩把的第五根反而更緊、更難動。可是門照樣開——它改的是去帶動旁邊那一根。」',
      opens: { samples: ['s_lines'], assays: ['a_si', 'a_erk'] } },

    { id: 'moles', name: '一整櫃沒出事的舊鎖', at: [-6.8, 1.0], is: 'screen',
      art: { kind: 'curve', title: '改過卻沒被撬開', pts: [[0, 0.82], [1, 0.80], [2, 0.81], [3, 0.80], [4, 0.82]], open: false, xlab: '放了幾年' },
      look: '牆邊一整櫃舊鎖，標籤寫著「已改，未失竊」。彭樹德敲了敲櫃門：「這些的第五根也被改過，放了十幾二十年，一把都沒出事。所以改了不等於開得了門——這件事我想了很久。」',
      opens: { assays: ['a_sen', 'a_fish'], arms: ['c_time', 'c_p16'], samples: ['s_mel'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'badge', ring: '先驗再給', gone: false },
      look: '螢幕上停著兩條存活曲線，旁邊一行小字記著篩選了多少人才隨機分配得出來。鍵盤旁壓著空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_ph1', 's_ph3'], assays: ['a_resp', 'a_surv', 'a_ae'], arms: ['c_pair', 'c_rand', 'c_mut'] } }
  ],

  cast: [
    { id: 'client', name: '彭樹德', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '三件事。為什麼偏偏是那一根、改了是不是就開得了門、還有把那根卡住有沒有用。',
        mid: '你查。別跟我說「因為那一根比較脆」——我拆過，它不比別的脆。',
        done: '改了不等於開得了門。這句話我要寫在店裡。'
      },
      asks: [
        { id: 'q_same', cost: 0, q: '您怎麼確定每一把都改在同一根？',
          a: '我拆了三十幾把，一根一根比。三十一把動的是第五根。這種事不能看兩把就下結論。' },
        { id: 'q_old', cost: 1, q: '櫃子裡那些改過卻沒出事的舊鎖是怎麼回事？', needs: 'moles',
          a: '那才是我真正想不通的。改是改了，放二十年也沒人撬得開。所以光是改那一根，還不夠。' },
        { id: 'q_stuck', cost: 1, q: '有兩把的第五根反而更緊，為什麼還是開了？', needs: 'stuck',
          a: '它不走自己那一根了，它去帶動旁邊那一根。你要是只盯著第五根量緊不緊，會得到完全相反的結論。' }
      ] },

    { id: 'mentor', name: '韓繼之', role: '分子病理研究員', at: [2.6, -4.0], body: 'scientist-man',
      says: {
        open: '三題：為什麼集中在那個位置、帶著它是不是就會得癌症、還有擋住它有沒有用。',
        mid: '第二題是這個案子的轉折。你要是只看腫瘤，會得到一個很漂亮但是錯的答案。',
        done: '三行都站得住。而且第二行你把痣放進來了——很多人不會。'
      },
      asks: [
        { id: 'q_why', cost: 1, q: '為什麼突變會集中在那幾個位置？',
          a: '去看結構。那個位置不是隨便一個胺基酸，它正把活化段扣在關閉的姿勢上。突變最密集的兩塊區域，在立體結構上是互相貼著的。',
          opens: { samples: ['s_prot'], assays: ['a_xray'] } },
        { id: 'q_hot', cost: 1, q: '會不會只是 DNA 在那裡容易出錯？',
          a: '那就去看同一個密碼子有幾種換法。如果只是複製出錯，不會剛好挑出好幾種都讓蛋白活化的換法。',
          opens: { arms: ['c_panel'] } },
        { id: 'q_rare', cost: 1, q: '為什麼最常見的那一種特別多？是因為它最厲害嗎？',
          a: '不是。測起來它只比別種活躍兩到四倍。它多，是因為它只要換一個鹼基，其他幾種要換兩個。這是遺傳密碼的可及性，不是蛋白功能的優劣。' },
        { id: 'q_nevus', cost: 1, q: '良性的痣裡會不會也有同一個突變？',
          a: '這一題你一定要自己做。答案會改變你對整個案子的看法——而且記得順便驗旁邊的正常皮膚。',
          opens: { samples: ['s_nevus', 's_skin'], arms: ['c_adj'] } },
        { id: 'q_stop', cost: 1, q: '痣為什麼停著不長？',
          a: '有三種講法：分裂次數用完了、靠某一個抑制蛋白、或者是這個致癌訊號自己踩的煞車。三種都測得出來，而且要分別測。',
          opens: { assays: ['a_sen', 'a_fish'], arms: ['c_p16'] } },
        { id: 'q_clin', cost: 1, q: '臨床那一段要看什麼？',
          a: '縮不縮看第一期，存活看隨機分配的第三期。另外看它怎麼挑人——那會告訴你「要不要先驗突變」。副作用也要看，那和療效是同一個機轉的兩面。',
          opens: { samples: ['s_ph1', 's_ph3'], arms: ['c_mut', 'c_rand'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'path', name: '湛曉蕓', role: '皮膚病理技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '切片我可以幫你染。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要染什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一片切片自己放著，什麼都說不出來。' },
        { id: 'q_adj', cost: 1, q: '為什麼一定要驗旁邊的正常皮膚？',
          a: '不驗，你分不開這是後天在細胞裡發生的，還是這個人天生就帶著。兩種的意思差很多。',
          opens: { samples: ['s_skin'], arms: ['c_adj'] } },
        { id: 'q_tel', cost: 1, q: '端粒要怎麼在切片上量？',
          a: '原位雜交，然後跟同一張切片裡的間質細胞比。記得順便放一個真的會變短的對照進去，否則你不知道方法測不測得出差別。',
          opens: { assays: ['a_fish'] } },
        { id: 'q_mosaic', cost: 1, q: '染出來斑駁的話算什麼？',
          a: '算一個很重要的結果。有的細胞有、有的沒有，可是全部都停著——那就表示停滯不是靠它。',
          opens: { arms: ['c_p16'] } }
      ] }
  ],

  board: {
    title: '給彭樹德的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'spot', family: 'spot', label: '為什麼都改在同一根',
        options: [
          { id: 'A', text: '那個位置正把活化段扣在關閉的姿勢上；突變最密集的兩塊區域在結構上互相貼著，換成又大又帶電的側鏈就把扣子鬆開' },
          { id: 'B', text: '那裡只是 DNA 容易出錯的熱點，和立體結構無關' },
          { id: 'C', text: '只有換成那一種胺基酸才會活化' },
          { id: 'D', text: '癌症裡找到的這些突變，每一個都讓活性變高' }
        ] },
      { id: 'enough', family: 'enough', label: '改了就一定開得了門嗎',
        options: [
          { id: 'A', text: '不一定。八成以上的良性痣帶著同一個突變；痣停住是這個訊號自己啟動的保護性停滯' },
          { id: 'B', text: '會。帶了就會變成癌症，良性的痣裡不會有' },
          { id: 'C', text: '痣停下來是因為分裂次數用完了' },
          { id: 'D', text: '痣停下來完全靠那一個抑制蛋白' }
        ] },
      { id: 'use', family: 'use', label: '卡住那根彈子有沒有用',
        options: [
          { id: 'A', text: '有用，且只對帶這個突變的腫瘤有用；隨機試驗證實存活變好，代價是有人長出皮膚的鱗狀細胞癌' },
          { id: 'B', text: '沒有用' },
          { id: 'C', text: '對所有黑色素瘤都有用，不必先驗突變' },
          { id: 'D', text: '這個藥沒有需要擔心的副作用' }
        ] }
    ],
    reply: {
      spot: '不是那根比較脆，是它正扣著別的東西。這我懂——鎖就是這樣。',
      enough: '櫃子裡那些鎖二十年沒出事，原來是這個道理。改了不等於開得了門。',
      use: '好處跟代價一起講。你要是只跟我講好處，我反而不敢用。'
    }
  },

  note: '這個案子是從六篇論文拼起來的，每一篇都讀過全文。彭樹德和他的鎖店是為教學而寫；每一個數字都出自下面註明的論文。',
  papers: [
    { key: 'A', short: 'Davies 2002', role: '第一次在人類癌症裡掃出這個基因的突變',
      authors: 'Davies H, Bignell GR, Cox C, et al.',
      title: 'Mutations of the BRAF gene in human cancer',
      journal: 'Nature', year: 2002, vol: '417', pages: '949-954', pmid: '12068308' },
    { key: 'B', short: 'Wan 2004', role: '二十二個突變體的活性分類，加上激酶區的結晶結構——這個案子的結構答案',
      authors: 'Wan PTC, Garnett MJ, Roe SM, et al.',
      title: 'Mechanism of activation of the RAF-ERK signaling pathway by oncogenic mutations of B-RAF',
      journal: 'Cell', year: 2004, vol: '116', pages: '855-867', pmid: '15035987' },
    { key: 'C', short: 'Pollock 2003', role: '良性的痣裡也有同一個突變——整個案子的轉折',
      authors: 'Pollock PM, Harper UL, Hansen KS, et al.',
      title: 'High frequency of BRAF mutations in nevi',
      journal: 'Nat Genet', year: 2003, vol: '33', pages: '19-20', pmid: '12447372' },
    { key: 'D', short: 'Michaloglou 2005', role: '痣為什麼停在那裡不長：致癌訊號自己踩的煞車',
      authors: 'Michaloglou C, Vredeveld LCW, Soengas MS, et al.',
      title: 'BRAFE600-associated senescence-like cell cycle arrest of human naevi',
      journal: 'Nature', year: 2005, vol: '436', pages: '720-724', pmid: '16079850' },
    { key: 'E', short: 'Flaherty 2010', role: '第一期試驗：腫瘤會縮，而且切片證明真的打中了',
      authors: 'Flaherty KT, Puzanov I, Kim KB, et al.',
      title: 'Inhibition of mutated, activated BRAF in metastatic melanoma',
      journal: 'N Engl J Med', year: 2010, vol: '363', pages: '809-819', pmid: '20818844' },
    { key: 'F', short: 'Chapman 2011', role: '第三期隨機試驗：存活變好，以及要先驗突變才給藥',
      authors: 'Chapman PB, Hauschild A, Robert C, et al.',
      title: 'Improved survival with vemurafenib in melanoma with BRAF V600E mutation',
      journal: 'N Engl J Med', year: 2011, vol: '364', pages: '2507-2516', pmid: '21639808' }
  ]
};
