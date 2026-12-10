/* T10　夜市旋轉木馬的紅鈕
   旋轉木馬的控制箱上有一顆紅色急停鈕。師傅說，裝了二十年，按過一次。

   科學依據：Del Bufalo F 等人，GD2-CART01 治療復發難治高風險神經母細胞瘤的
   第一／二期試驗（N Engl J Med 2023;388:1284-1295，PMID 37018492）。全文已讀。
   每一個帶數字的結果都附上原文句子。王進發師傅和那座旋轉木馬是為教學而寫。

   這一關的紅鈕就是自殺基因。學生要弄清楚三件事：按下去會發生什麼（清得掉，而且
   清掉之後長回來的細胞仍然聽話）、誰最可能得到好處（疾病負擔低的人，不是劑量最高
   的人）、以及失敗時發生了什麼（抗原還在，所以不是標靶掉了）。

   作者自己把最後一點拿來和 CD19 對照：在 CD19、CD22、GPC2 身上會看到抗原流失，在
   這裡沒有，加上復發時細胞也沒有重新擴增，所以他們認為抗藥性來自別的機制。T01 的
   答案正好是另一邊，兩關放在一起才是完整的一課。 */

export default {
  id: 't10', hall: 4, door: 4,
  title: '夜市旋轉木馬的紅鈕',
  subtitle: '裝了急停鈕，就能放心開快一點嗎？',
  client: {
    name: '王進發', is: '夜市旋轉木馬的機電師傅，孫女在治療中',
    asks: '我的機器有急停鈕，所以我敢讓它轉。醫生說這個療法也裝了一個「開關」。那我孫女能不能因為這樣就安心？'
  },
  room: { shell: 'ward', light: 'night', dress: 'fairground' },
  budget: { credits: 90, label: '調閱與檢驗額度', topup: 12 },

  hypotheses: {
    b_partial: { family: 'button', text: '按得動，清得掉大部分，而且長回來的細胞仍然聽這顆鈕' },
    b_none:    { family: 'button', text: '按了其實沒有作用' },
    b_all:     { family: 'button', text: '一按就全部清光，等於整個療效都放棄了' },
    b_resist:  { family: 'button', text: '後來長回來的那些細胞，已經不怕這顆鈕了' },

    w_low:     { family: 'who',    text: '疾病負擔低的人，差別大到壓過其他因素' },
    w_dose:    { family: 'who',    text: '劑量夠高就好，負擔多少沒關係' },
    w_prior:   { family: 'who',    text: '沒用過抗 GD2 抗體的人才有機會' },
    w_anyone:  { family: 'who',    text: '每個人的機會都差不多' },

    e_keeps:   { family: 'escape', text: '標靶還在，所以失敗不是因為癌細胞把它丟掉' },
    e_loss:    { family: 'escape', text: '癌細胞把 GD2 這個標靶丟掉了' },
    e_noexp:   { family: 'escape', text: '細胞根本沒有在體內擴增起來' },
    e_nosite:  { family: 'escape', text: '細胞到不了腫瘤所在的地方' },

    p_product: { family: 'persist', text: '是輸進去那一袋細胞本身的組成：輔助型細胞的比例和中央記憶細胞的比例，兩者和留存時間都高度一致。而前六週明顯領先的那一型並沒有留得比較久——長期反而是另一型留得更久，而且兩型在六週之後驗得到的人數差不多' },
    p_virus:   { family: 'persist', text: '是帶病毒專一性那一型留得比較久，因為它的原生受體會一直受到刺激' },
    p_dose:    { family: 'persist', text: '是輸注的劑量決定的' },
    p_trans:   { family: 'persist', text: '是轉染效率決定的' },
    p_gone:    { family: 'persist', text: '這些細胞六週之後就都消失了' },

    d_costim:  { family: 'design',  text: '共刺激區的選擇。兩個第三代受體用同一個抗體片段、同一個訊號區，只差第二個共刺激區：體外殺傷完全一樣，體內卻只有其中一個有持久的抗腫瘤效果。差別的來源看得見——另一個在膜上聚成大團、靜置時基底增殖和訊號磷酸化都較高、連碰到不帶標靶的腫瘤也會上調抑制受體。培養時用的細胞激素可以把這個差距補回一部分，但補不平' },
    d_vitro:   { family: 'design',  text: '體外殺傷測得出來就夠了，體內不會跑出別的結果' },
    d_scfv:    { family: 'design',  text: '關鍵是抗體片段認抗原的強度' },
    d_more:    { family: 'design',  text: '共刺激區加得越多越好' },
    d_cyto:    { family: 'design',  text: '關鍵只在培養時用哪些細胞激素，共刺激區沒有差' }
  },
  families: {
    button: { truth: 'b_partial', ask: '那顆「開關」按下去，到底會發生什麼？',
              sole: '整個試驗裡只有一位病人按過那顆鈕，所以這一條本來就是單一個案的證據鏈：按鈕前後的血、六週後的重新擴增、第八週細胞的體外加藥，各擋一種講法。多出來的路會是硬湊的。' },
    who:    { truth: 'w_low',     ask: '什麼樣的孩子最可能從這個療法得到好處？' },
    persist: { truth: 'p_product', ask: '什麼決定這些細胞在體內留多久？' },
    design:  { truth: 'd_costim',  ask: '做這個受體的時候，哪一個選擇真的有差？' },
    escape: { truth: 'e_keeps',   ask: '治療失敗的時候，是哪一邊出了問題？',
              sole: '復發時的標靶染色擋「標靶掉了」，體內擴增比例擋「細胞沒長起來」，骨髓與腦脊髓液擋「細胞到不了」。論文每一個講法只做了一次量測。' }
  },

  samples: [
    { id: 's_screen', name: '篩選與收案紀錄', what: 'records', cost: 1,
      note: '誰被篩選、誰進來、誰沒進來。' },
    { id: 's_product', name: '細胞製品的品管紀錄', what: 'records', cost: 1,
      note: '每一批做出來多少、活性多少、轉導效率多少。' },
    { id: 's_blood', name: '輸注後的周邊血', what: 'cells', cost: 2,
      note: '逐次追蹤血裡的 CAR 陽性細胞。' },
    { id: 's_site', name: '骨髓與腦脊髓液檢體', what: 'cells', cost: 2,
      note: '看細胞跑到哪裡去了。' },
    { id: 's_relapse', name: '復發時的腫瘤切片與骨髓', what: 'cells', cost: 2,
      note: '病再起來的時候重新取的那一份。' },
    { id: 's_outcome', name: '追蹤與存活紀錄', what: 'records', cost: 1,
      note: '反應、復發、存活，逐月登錄。' },
    { id: 's_two', name: '同一個人身上兩種來源的細胞', what: 'cells', cost: 2,
      note: '同一位病人同時收到等量的兩種細胞，兩種載體帶不同的標記序列，分得開。' },
    { id: 's_mem', name: '四十四袋細胞製品的分型紀錄', what: 'records', cost: 1,
      note: '每一袋輸注前都做過分型：輔助型、毒殺型、記憶亞群的比例都有。' },
    { id: 's_long', name: '四年的長期追蹤紀錄', what: 'records', cost: 1,
      note: '十九位病人，最長追到一千七百四十天。' },
    { id: 's_pair', name: '只差一個共刺激區的兩種受體', what: 'cells', cost: 2,
      note: '同一個抗體片段、同一個訊號區，第二個共刺激區一個用這個、一個用那個。' },
    { id: 's_neg', name: '不帶標靶的腫瘤亞株', what: 'cells', cost: 2,
      note: '從同一株腫瘤篩出來的、不表現那個標靶的亞株。' },
    { id: 's_mouse', name: '帶腫瘤的小鼠', what: 'cells', cost: 2,
      note: '腹腔植入會發光的腫瘤，可以連續追蹤。' },
    { id: 's_brain', name: '另一種帶同樣標靶的腦瘤檢體', what: 'cells', cost: 2,
      note: '另一個團隊、另一種病，同樣以這個標靶為目標，含一位病人的解剖組織。' },
    { id: 's_switch', name: '那位按過開關的病人的檢體', what: 'cells', cost: 2,
      note: '用藥前、用藥後、以及第八週細胞長回來時各留了一管。' }
  ],

  assays: [
    { id: 'a_flow', name: '流式細胞分析（CAR 與 GD2）', needs: ['cells'], cost: 3,
      note: '細胞在不在、標靶在不在。', blank: '這個方法要細胞檢體。' },
    { id: 'a_ddpcr', name: '數位 PCR 測 CAR 訊號', needs: ['cells'], cost: 3,
      note: '很低的量也驗得到。', blank: '這個方法要細胞檢體。' },
    { id: 'a_invitro', name: '體外加藥試驗', needs: ['cells'], cost: 3,
      note: '把細胞拿出來，自己試一次那顆鈕。', blank: '這個方法要活的細胞。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有安全性紀錄。' },
    { id: 'a_response', name: '反應評估', needs: ['records'], cost: 2,
      note: '影像和骨髓判讀出來的反應。', blank: '這要有追蹤紀錄。' },
    { id: 'a_survival', name: '存活分析', needs: ['records'], cost: 2,
      note: '活多久、多久沒事。', blank: '這要有追蹤紀錄。' },
    { id: 'a_cox', name: '單變數風險分析', needs: ['records'], cost: 2,
      note: '哪一個變項真的和結果有關。', blank: '這要有完整的分組資料。' },
    { id: 'a_pheno', name: '製品分型與記憶亞群分析', needs: ['records'], cost: 2,
      note: '每一袋細胞的組成拆開來看。', blank: '這個方法要紀錄類的資料。' },
    { id: 'a_reg', name: '回歸分析', needs: ['records'], cost: 2,
      note: '把製品的組成和後來的留存時間放進同一個模型。', blank: '這個方法要紀錄類的資料。' },
    { id: 'a_confocal', name: '共軛焦顯影與聚集量化', needs: ['cells'], cost: 3,
      note: '受體在膜上是散開的還是聚成團的，連團有多大都量得出來。', blank: '這個方法要細胞檢體。' },
    { id: 'a_phos', name: '磷酸化蛋白體分析', needs: ['cells'], cost: 3,
      note: '靜置狀態下訊號到底有沒有在跑。', blank: '這個方法要細胞檢體。' },
    { id: 'a_mouse', name: '小鼠腫瘤影像與無病存活', needs: ['cells'], cost: 3,
      note: '體外看不出來的差別，往往要等到這一步。', blank: '這個方法要細胞檢體。' },
    { id: 'a_qc', name: '製程品管統計', needs: ['records'], cost: 1,
      note: '做出來的細胞品質如何。', blank: '這要有製程紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_switch', name: '按鈕前對按鈕後', note: '同一位病人，兩個時間點。' },
    { id: 'c_drug', name: '體外加藥對不加藥', note: '自己做一組對照出來。' },
    { id: 'c_burden', name: '依疾病負擔分組', note: '腫瘤多的和腫瘤少的分開看。' },
    { id: 'c_dose', name: '依劑量分組', note: '三個劑量分開。' },
    { id: 'c_prior', name: '依先前是否用過抗體', note: '用過的和沒用過的分開。' },
    { id: 'c_relapse', name: '治療前對復發時', note: '同一批病人，兩個時間點。' },
    { id: 'c_response', name: '有反應對沒反應', note: '把結果不同的兩群分開看。' },
    { id: 'c_site', name: '依部位分開', note: '血裡、骨髓裡、腦脊髓液裡。' },
    { id: 'c_source', name: '兩種來源的細胞同一個人比', note: '同一位病人體內，兩種細胞各自的訊號分開追。' },
    { id: 'c_costim', name: '只差共刺激區的兩種受體比', note: '其他全部一樣，只換那一段。' },
    { id: 'c_cytokine', name: '依培養用的細胞激素分組', note: '同一種受體，兩種培養配方各做一批。' },
    { id: 'c_persist', name: '六週後還驗得到對驗不到', note: '把病人依這一條分成兩群，再看後來的病程。' },
    { id: 'c_normal', name: '腫瘤組織對未受侵犯的組織', note: '同一個人身上兩處組織一起染。' }
  ],

  runs: [
    /* ── 那顆鈕 ── */
    { sample: 's_switch', assay: 'a_ddpcr', arm: 'c_switch',
      shows: '給了二聚化藥物之後 4 小時，血中的 GD2-CART01 急速下降；第二次給藥後持續被壓著。',
      rules: ['b_none'], supports: ['b_partial'],
      src: 'A', where: 'Results — Expansion and Persistence（自殺基因啟動）' },

    { sample: 's_switch', assay: 'a_ddpcr', arm: 'c_none',
      shows: '六週之後細胞又長回來，之後一直維持著，輸注後 30 個月仍然驗得到。那位病人持續維持完全緩解。',
      rules: ['b_all'], supports: ['b_partial'],
      src: 'A', where: 'Results — Expansion and Persistence（重新擴增）' },

    { sample: 's_switch', assay: 'a_invitro', arm: 'c_drug',
      shows: '把第八週長回來的細胞拿到體外，加藥 96 小時後 CAR 陽性細胞掉到 0.5%；同時間不加藥的那一管留在 9.2%。',
      rules: ['b_resist'], supports: ['b_partial'],
      src: 'A', where: 'Results — Expansion and Persistence（體外加藥）' },

    { sample: 's_outcome', assay: 'a_ae', arm: 'c_switch',
      shows: '那位病人是因為出現意識改變才給藥的；後來查出原因是腦出血，與細胞無關。整個試驗裡沒有任何病人發生中樞神經毒性。',
      rules: [], supports: [],
      why: '這說明那顆鈕被按過，不說它有沒有把細胞清掉。要回答那件事，得看按鈕前後血裡的量。',
      src: 'A', where: 'Results — Safety of Infusion' },

    /* ── 誰得到好處 ── */
    { sample: 's_outcome', assay: 'a_survival', arm: 'c_burden',
      shows: '三年總存活：疾病負擔低的 67%，負擔高的 0%（P 小於 0.001）；無事件存活是 58% 對 0%。論文自己註明，這個試驗的規模本來就不是為了比較次群而設計的。',
      rules: ['w_anyone'], supports: ['w_low'],
      src: 'A', where: 'Results — Clinical Responses and Outcomes（疾病負擔）' },

    { sample: 's_outcome', assay: 'a_cox', arm: 'c_burden',
      shows: '單變數分析裡，高疾病負擔是唯一與較差無事件存活相關的變項，風險比 5.7（95% 信賴區間 2.0 到 16.6，P 等於 0.001）。',
      rules: ['w_dose'], supports: ['w_low'],
      src: 'A', where: 'Results — Clinical Responses and Outcomes（單變數分析）' },

    { sample: 's_outcome', assay: 'a_survival', arm: 'c_dose',
      shows: '全體三年總存活 40%、無事件存活 27%；在接受建議劑量那一組是 60% 和 36%。',
      rules: ['w_anyone'], supports: [],
      src: 'A', where: 'Results — Clinical Responses and Outcomes（依劑量）' },

    { sample: 's_outcome', assay: 'a_survival', arm: 'c_prior',
      shows: '先前有沒有用過抗 GD2 單株抗體，不影響結果。27 人裡有 13 人從來沒用過，因為當時沒有核准的適應症。',
      rules: ['w_prior'], supports: [],
      src: 'A', where: 'Results — Clinical Responses and Outcomes（先前抗體治療）' },

    /* ── 失敗的時候 ── */
    { sample: 's_relapse', assay: 'a_flow', arm: 'c_relapse',
      shows: '比較治療前的骨髓和失敗後、復發時的切片：復發的病人沒有一位失去 GD2，表現量也沒有下降。',
      rules: ['e_loss'], supports: ['e_keeps'],
      src: 'A', where: 'Results — GD2 Expression' },

    { sample: 's_blood', assay: 'a_ddpcr', arm: 'c_relapse',
      shows: '復發或惡化的病人，體內的 CAR-T 並沒有跟著重新擴增。',
      rules: [], supports: [],
      why: '細胞沒有重新擴增，標靶不見了會這樣，細胞自己失能也會這樣。這一張分不開這兩種。要分開，得直接去看復發時標靶還在不在。',
      src: 'A', where: 'Results — Clinical Responses（復發時無重新擴增）' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_none',
      shows: '27 位病人裡有 26 位（96%）體內驗得到細胞擴增。擴增的高峰出現在輸注後第二週。',
      rules: ['e_noexp'], supports: [],
      src: 'A', where: 'Results — Expansion and Persistence' },

    { sample: 's_site', assay: 'a_flow', arm: 'c_site',
      shows: '細胞在骨髓裡最長到輸注後 2 年仍驗得到；5 位病人的腦脊髓液裡在 12 週內也驗得到，而這些人都沒有中樞神經侵犯病史。',
      rules: ['e_nosite'], supports: [],
      src: 'A', where: 'Results — Expansion and Persistence（生物分布）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_outcome', assay: 'a_response', arm: 'c_none',
      shows: '27 位裡 17 位（63%）有客觀反應：9 位完全反應，8 位部分反應。',
      rules: [], supports: [],
      why: '一個總反應率不說誰會得到好處，也不說失敗的時候哪一邊出了問題。',
      src: 'A', where: 'Results — Clinical Responses and Outcomes' },

    { sample: 's_product', assay: 'a_qc', arm: 'c_none',
      shows: '每一位病人的細胞都做得出來。產出的 CAR 陽性細胞中位數是每公斤 2×10⁹，存活率中位 90.5%，轉導效率中位 72.4%。',
      rules: [], supports: [],
      why: '製程做得好，和打進去有沒有用、對誰有用，是分開的三件事。',
      src: 'A', where: 'Results — Manufacturing' },

    { sample: 's_blood', assay: 'a_ddpcr', arm: 'c_none',
      shows: '可評估的病人裡，75% 的細胞至少存留 3 個月，2 位孩子超過 2 年（中位 3 個月，範圍 1 到 30 個月）。',
      rules: [], supports: [],
      why: '細胞留得久，不等於它還在工作，也不說它對誰有效。這一張分不開任何一種講法。',
      src: 'A', where: 'Results — Expansion and Persistence（持續時間）' },

    { sample: 's_screen', assay: 'a_qc', arm: 'c_none',
      shows: '30 人接受篩選，27 人收案並接受治療；3 人被排除，2 人因為疾病急速惡化、1 人因為精神科疾患。',
      rules: [], supports: [],
      why: '收案流程說明這群人是怎麼來的，不回答你要答的三件事。',
      src: 'A', where: 'Results — Patient Characteristics' },

    { sample: 's_outcome', assay: 'a_ae', arm: 'c_none',
      shows: '27 位裡 20 位（74%）在第一次輸注後出現細胞激素釋放症候群，其中 19 位（95%）是第一或第二級。只有 1 位是第三級，給了 tocilizumab 後很快緩解。',
      rules: [], supports: [],
      why: '這是安全性，不是你問的那三件事。要回答那顆鈕，得去看按過的那一位。',
      src: 'A', where: 'Results — Safety of Infusion（細胞激素釋放症候群）' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_none',
      shows: '復發時的切片上驗得到 GD2。',
      rules: [], supports: [],
      why: '只有復發這一個時間點，看不出標靶是本來就在、還是曾經掉過又回來。要把治療前那一份一起調出來。' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_response',
      shows: '有反應和沒有反應的病人，體內擴增的曲線都畫得出來。',
      rules: [], supports: [],
      why: '圖畫得出來，不代表兩組分得開。這一張沒有帶來可以排除任何講法的東西。' },

    { sample: 's_product', assay: 'a_qc', arm: 'c_dose',
      shows: '因為每位病人都做出了多個劑量份，11 位病人接受了不只一次輸注，最多四次。',
      rules: [], supports: [],
      why: '這說的是能給幾次，不是給了有沒有用。',
      src: 'A', where: 'Results — Manufacturing（多次輸注）' },

    /* ── 什麼決定細胞在體內留多久 ── */
    { sample: 's_two', assay: 'a_ddpcr', arm: 'c_source',
      shows: '前一份報告的結論是：帶病毒專一性那一型留得比較久，因為它的原生受體在體內一直被刺激。這一份追到四年，結果翻過來了。六週以後還驗得到訊號的十九位病人裡有十一位；這十一位當中，只驗到病毒專一性那一型的有三位，只驗到另一型的有六位，兩型都驗到的有兩位。而最長的紀錄是：病毒專一性那一型九十六週，另一型一百九十二週。也就是說，前六週那個明顯的領先，在六週之後完全沒有延續下來。',
      rules: ['p_virus'], supports: ['p_product'],
      src: 'C', where: 'Results — Persistence data；Abstract' },

    { sample: 's_two', assay: 'a_ddpcr', arm: 'c_persist',
      shows: '「六週之後就都沒了」這個講法，是因為前一份報告只追到六週，而那時候兩型都已經低到測不出或接近測不出。這一次把靈敏度交代清楚再重新找：定量 PCR 的偵測極限是一個轉染細胞混在一千到六千個未轉染細胞裡，相當於萬分之一到五萬分之一的比例，而且八成五以上的檢測都跑三重複、每一批都帶未轉染細胞當陰性對照。用這個靈敏度去找，十九位裡有十一位在六週或六週之後還驗得到，最長四年。細胞沒有消失，只是低到前一次的追蹤期沒看見。',
      rules: ['p_gone'], supports: ['p_product'],
      src: 'C', where: 'Methods — Follow-up testing；Results — Persistence data' },

    { sample: 's_long', assay: 'a_cox', arm: 'c_dose',
      shows: '三個劑量都收了病人，而且沒有出現劑量限制毒性，所以劑量這條線查得起來。查出來的是：輸注的細胞數和之後周邊血裡的細胞數沒有相關，而這兩個數字和腫瘤反應也都沒有相關。',
      rules: ['p_dose'],
      src: 'B', where: 'DISCUSSION — We found no correlation between the dose of the genetically modified cells infused and their subsequent numbers in peripheral blood' },

    { sample: 's_blood', assay: 'a_ddpcr', arm: 'c_dose',
      shows: '劑量這條線他們還從另一個方向查過。第一，輸注更多細胞並不會讓周邊血裡基因修飾細胞的比例變高——這一點在先前的研究裡就看到過。第二，這次用抗 CD45 單株抗體做了部分淋巴細胞清除，比例也沒有因此上升。兩個方向都指向同一件事：留存不是由輸進去多少決定的。',
      rules: ['p_dose'],
      src: 'B', where: 'RESULTS — the percentages of gene-modified ATCs and CTLs in peripheral blood do not change if larger numbers of cells are infused' },

    { sample: 's_mem', assay: 'a_pheno', arm: 'c_source',
      shows: '轉染效率這條線被兩件事擋掉。第一，兩種細胞的轉染效率都穩定在三成五以上，而且平均值是另一型高於病毒專一性那一型（兩個比較都 p 等於零點零二）——換句話說，前六週留得比較好的那一型，轉染效率反而比較低。第二，他們在連續收案的病人之間把兩個載體輪調，讓兩種細胞輪流用到同一個載體，就是為了讓「差別來自載體的轉染效率或功能」這個解釋站不住。',
      rules: ['p_trans'],
      src: 'B', where: 'RESULTS — We rotated the transducing vector between ATCs and CTLs in consecutive subjects' },

    { sample: 's_mem', assay: 'a_reg', arm: 'c_source',
      shows: '把每一袋細胞輸注前的組成和它後來留了多久放進同一個回歸模型，相關強得很乾淨。輸注製品裡輔助型細胞每增加一個單位，病毒專一性那一型的留存時間（取對數）增加二點二八（p 等於零點零零零五），另一型增加九點八三（p 小於零點零零零一）。中央記憶細胞的比例每增加一個單位，兩型分別增加六點一（p 等於零點零五五）和六點六三（p 小於零點零零零一）。因為同一位病人身上兩種細胞的數據是相關的，模型用廣義估計方程式處理。',
      rules: [], supports: ['p_product'],
      src: 'C', where: 'Results — Persistence data；Figure 3' },

    /* ── 做這個受體的時候哪一個選擇真的有差 ── */
    { sample: 's_pair', assay: 'a_mouse', arm: 'c_costim',
      shows: '這一組是整關最重要的一張。兩個第三代受體，同一個抗體片段、同一個訊號區，只差第二個共刺激區。體外的鉻釋放試驗：兩者殺兩株帶標靶的腫瘤效率完全一樣，而且都不殺不帶標靶的亞株、也不殺那株白血病細胞。把同樣兩種細胞打進帶腫瘤的小鼠，結果分開了——只有其中一個有持久的抗腫瘤效果。六十天無病存活：那一個七成七，另一個一成七（p 等於零點零一三），未轉染的零（p 等於零點零零二）。',
      rules: ['d_vitro'], supports: ['d_costim'],
      src: 'D', where: 'Results — The costimulatory domain significantly modulates in vivo, but not in vitro activity；Fig. 2' },

    { sample: 's_two', assay: 'a_invitro', arm: 'c_source',
      shows: '「體外測得出來就夠了」這件事，在病人身上也破過一次。輸注前的鉻釋放試驗顯示兩種細胞都能有效殺死那株帶標靶、而且幾乎不表現第一型主要組織相容性分子的腫瘤株；病毒專一性那一型還能殺自體的病毒感染 B 細胞，另一型兩種都殺不了。可是進到病人體內，兩型的留存完全不同，而腫瘤反應和腫瘤大小、範圍、基因標記、輸注劑量都對不上。更徹底的是：三位出現腫瘤壞死的病人的壞死組織穿刺切片裡有 T 細胞浸潤，卻驗不到任何一型的訊號——作者因此推測這些反應可能來自間接的毒殺機制。',
      rules: ['d_vitro'],
      src: 'B', where: 'RESULTS — Tumor responses after infusion of modified T cells' },

    { sample: 's_pair', assay: 'a_confocal', arm: 'c_costim',
      shows: '兩個受體用的是同一個抗體片段，所以差別不可能來自認抗原的強度。真正的差別用顯微鏡直接看得到：其中一個在細胞表面強烈寡聚化、極化成大團，而另一個比較均勻地鋪在整片膜上。用軟體做三維重建量化，兩組的受體區域與細胞體積比有顯著差異；小團的數量在均勻分布那一組比較多，而大於十立方微米的大團幾乎只出現在聚成團那一組。再用螢光探針做活細胞縮時攝影看免疫突觸：聚成團那一組只在一個或少數幾個點和腫瘤接上，均勻分布那一組有好幾個接點，幾乎把腫瘤細胞整個包住。',
      rules: ['d_scfv'], supports: ['d_costim'],
      src: 'D', where: 'Results — Different costimulatory domains influence CAR.GD2 clustering on T cells；Fig. 3J-L' },

    { sample: 's_pair', assay: 'a_mouse', arm: 'c_none',
      shows: '「加越多越好」這個直覺，同一篇論文的前半段就測過了。第二代受體（只帶一個共刺激區，三種各試）和第三代受體（帶兩個）在體外和體內的毒殺與抗腫瘤活性都沒有顯著差異；第三代唯一的優勢是體內留存比較好。而真正決定成敗的是第三代裡挑哪一個當第二個共刺激區——兩個都是第三代，一個六十天無病存活七成七，另一個一成七。數量不是答案，搭配才是。',
      rules: ['d_more'],
      src: 'D', where: 'Results — The choice of costimulatory domain influences the proliferation rate；supplementary Fig. 1A-B' },

    { sample: 's_pair', assay: 'a_flow', arm: 'c_cytokine',
      shows: '培養時用哪些細胞激素確實有差，而且差得不小——可是補不平。用舊配方時，只有其中一個受體能顯著控制腫瘤生長；換成另外兩種細胞激素的配方之後，兩個受體都達到長期控制，聚成團那一個的無病存活顯著改善，而且只有用新配方的細胞能讓六十天無病存活達到十成。基礎的抑制受體表現也明顯下降，兩個受體之間原本的差距在舊配方下看得到、在新配方下消失了。但三件事說明共刺激區還是有差：體內帶受體細胞比例最高的仍然是均勻分布那一個；輔助型細胞裡的兩個抑制受體在新配方下仍然顯著較高；而兩個受體的細胞激素分泌差異，不管用哪一種配方都存在。',
      rules: ['d_cyto'], supports: ['d_costim'],
      src: 'D', where: 'Results — Fine-tuning of cytokines and choice of costimulatory domains influence in vivo activity；Fig. 7C-D, Fig. 9' },

    { sample: 's_pair', assay: 'a_phos', arm: 'c_costim',
      shows: '聚成團的那一個受體在靜置狀態下就在發訊號，這件事量得出來。磷酸化蛋白體分析找到兩萬零兩百四十六個磷酸化位點、對應四千五百三十三個蛋白；兩種細胞的分布明顯不同，而且不論輔助型還是毒殺型，聚成團那一組的磷酸化位點數目都顯著較多。墨點驗證也一致：那一組的訊號區磷酸化程度較高。功能上對得起來——第十五天的細胞分裂染劑分析顯示那一組的基底增殖顯著較高，而這個差別在用抗獨特型抗體活化之後、或者給了細胞激素之後就消失了。',
      rules: [], supports: ['d_costim'],
      src: 'D', where: 'Results — Identification of a peculiar basal phospho-proteomic profile；Fig. 1D-E' },

    /* ── 支持答案，但分不開對手 ── */
    { sample: 's_neg', assay: 'a_flow', arm: 'c_costim',
      shows: '把兩種受體和不帶標靶的腫瘤亞株養在一起七天。殺傷：兩者都不殺，專一性沒問題。可是抑制受體不一樣——只有聚成大團那一個受體的細胞上調了其中兩個抑制受體。沒有標靶卻走向耗竭，這只能是受體自己的訊號。',
      rules: [], supports: ['d_costim'],
      src: 'D', where: 'Results — in the co-culture with the GD2(neg) subclone only the CARGD2.28.OX40ζ T cells showed a significant up-regulation；Fig. 8C' },

    { sample: 's_mouse', assay: 'a_invitro', arm: 'c_drug',
      shows: '那顆鈕在進人體之前就測過了。加入二聚化藥物二十四小時，兩種第三代受體的細胞都被清除，而且清除效果不受共刺激區的選擇影響，也不受製程中用哪些細胞激素影響。在帶腫瘤的小鼠身上給同一種藥，兩種受體的循環中細胞也都被清掉——儘管這兩種細胞在小鼠體內的行為差異很大。',
      rules: [], supports: ['b_partial'],
      src: 'D', where: 'Results — The ability of the suicide gene iC9 to eliminate iC9/CAR T cells upon exposure to the dimerizing agent AP1903；Supplementary Fig. 9' },

    { sample: 's_brain', assay: 'a_flow', arm: 'c_normal',
      shows: '這個標靶也存在於正常的神經組織，而已核准的同標靶抗體藥物會造成疼痛性神經病變——所以「標靶還在」這件事，在另一種病上有人用更直接的方式驗過。另一個團隊治療帶同一個標靶的腦與脊髓腫瘤，其中一位病人的解剖組織顯示：腫瘤和未受侵犯的腦組織之間，標靶的量和 T 細胞的浸潤都有明顯差別。而且儘管標靶在正常神經組織上有，臨床上沒有出現標靶在正常組織上造成的毒性。作者的解釋是這和細胞需要足夠高的標靶密度才會作用一致。',
      rules: [], supports: ['e_keeps'],
      src: 'E', where: 'Discussion — autopsy tissue from patient 1 confirmed robustly differential GD2 and T cell infiltration between tumor and uninvolved brain' },

    { sample: 's_long', assay: 'a_survival', arm: 'c_persist',
      shows: '把十九位病人依「六週或六週之後還驗不驗得到細胞」分成兩群，再看後面的病程。輸注時沒有活動性疾病的病人總存活比有活動性疾病的長（p 等於零點零四）。而在有活動性疾病的那一群裡，就算只驗到很低的量，六週或六週之後還驗得到的人，疾病惡化時間顯著較長（p 等於零點零二）。作者把「追蹤期長度不同」這個混淆直接排掉了：驗得到那一群的追蹤期中位數三百二十九天，驗不到那一群兩百一十九天，驗得到那群並沒有被追得比較短。十一位有活動性疾病的病人裡三位達到完全反應，而這三位的細胞都留存超過六週。',
      rules: [], supports: ['w_low'],
      src: 'C', where: 'Results — Clinical response；Figure 4C' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_mem', assay: 'a_pheno', arm: 'c_none',
      shows: '四十四袋製品的組成攤開來看：兩種細胞都是多株的，輔助型與毒殺型的比例中位數分別是一五點八比七五點六和一六點九比五三點四，每一袋裡還有少量自然殺手細胞。記憶亞群差得很明顯——病毒專一性那一型有八成以上是效應記憶細胞，另一型則是效應記憶五九點四、中央記憶一二點九、未活化一三點九。',
      rules: [], supports: [],
      why: '這張表把每一袋細胞的組成記得很清楚，而且它正好是真正答案所需要的原料。可是光有組成、沒有把組成和後來的留存時間放在一起，它分不開任何一個講法——第二欄得換成回歸分析。',
      src: 'C', where: 'Results — Analysis of GD2-specific T-cell lines；Figure 1' },

    { sample: 's_two', assay: 'a_flow', arm: 'c_source',
      shows: '前六週那個差別還有一個可能的解釋：留得少的那一型其實沒有消失，只是跑到骨髓或腫瘤裡去了。他們查了。那一型確實有一個與骨髓歸巢有關的趨化因子受體表現較高（p 等於零點零二），可是只有平均四成三的細胞表現它；其餘測過的趨化因子受體和黏附分子，兩型都差不多，意思是兩型的遷移特性應該相近。而骨髓抽取物和腫瘤切片裡，也沒有那一型浸潤增加的跡象。',
      rules: [], supports: [],
      why: '這是一個被排除掉的替代解釋，而且排得很乾淨。可是它處理的是前六週那個差別為什麼存在，而這張表問的是六週之後誰留得久——那個領先後來根本沒有延續，所以這一張擋不掉表上任何一個講法。',
      src: 'B', where: 'RESULTS — marrow aspirates and tumor biopsies lacked evidence of increased CAR-ATC infiltration' },

    { sample: 's_brain', assay: 'a_flow', arm: 'c_none',
      shows: '另一個團隊的四位病人先從靜脈給，再從腦室給。四位中有三位在靜脈給藥後有影像和臨床上的好轉；接著接受腦室給藥的三位，三位都得到額外的影像或臨床好處，而且全身性的毒性比較低、腦脊髓液裡的促發炎細胞激素比較高、具抑制性的細胞族群比較少。毒性可控而且可逆，但他們描述了一類新的神經毒性，有兩種形式：發炎造成的腦水腫或腦脊髓液阻塞導致顱內壓升高，以及受影響的腦或脊髓結構本身的功能障礙。',
      rules: [], supports: [],
      why: '給法換一個地方，結果就不一樣——這對任何要把細胞打進神經系統的人都很要緊。可是這張表問的是那顆鈕、誰得到好處、失敗時哪一邊出問題、留多久、以及受體怎麼設計，五個問題沒有一個是在問從哪裡給。',
      src: 'E', where: 'Discussion — i.c.v. administration provided additional radiographic and/or clinical benefit' },

    { sample: 's_neg', assay: 'a_flow', arm: 'c_none',
      shows: '那株不帶標靶的亞株確認過了：標靶驗不到，而兩種受體的細胞都不殺它，也不殺另一株當對照的白血病細胞。',
      rules: [], supports: [],
      why: '這是必須做的專一性對照，少了它上面每一張殺傷結果都不能信。可是它本身不比較任何兩個東西——要用這株亞株分開講法，第三欄得填「只差共刺激區的兩種受體比」。',
      src: 'D', where: 'Results — Fig. 2C' },

    { sample: 's_pair', assay: 'a_flow', arm: 'c_none',
      shows: '製程的基本檢查都過了：兩個受體的轉染效率沒有差異，前兩週的擴增曲線幾乎重疊（之後均勻分布那一個跟上未轉染細胞，聚成團那一個到了高原），而不論換共刺激區還是換培養的細胞激素，細胞的受體譜系都維持多株性。',
      rules: [], supports: [],
      why: '製程沒有偷跑，這是看任何比較之前要先確認的事。可是兩個受體在這些指標上本來就一樣，所以它正好什麼都分不開——真正的差別要等到進了動物體內才看得見。',
      src: 'D', where: 'Results — No difference in transduction efficiency of primary T cells was observed；Fig. 1A-C' }
  ],

  items: [
    { id: 'panel', name: '旋轉木馬的控制箱', at: [-5.6, -6.0], is: 'screen',
      art: { kind: 'big', eyebrow: '控制箱', big: '●', cap: '緊急停止', fine: '裝了二十年，按過一次' },
      look: '鐵箱上一顆紅鈕，漆被摸掉了一圈。王師傅說裝了二十年只按過一次，那次按完機器停了，可是沒有壞——隔天照常開。「能按、按完還能用，這才算有鈕。」',
      opens: { samples: ['s_switch'], assays: ['a_ddpcr', 'a_invitro'] } },

    { id: 'logbook', name: '保養紀錄簿', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '保養紀錄', rows: [['急停測試', '每月'], ['測完', '要能復歸'], ['不能復歸', '算故障']] },
      look: '每個月都要測一次急停。王師傅在欄位旁邊寫：「按得下去只是一半，放開以後能不能回來，才是另一半。」',
      opens: { assays: ['a_ae'] } },

    { id: 'photo', name: '孫女坐木馬的照片', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'badge', ring: '#c0504d', gone: false },
      look: '照片裡小女孩坐在第三匹木馬上。王師傅說那時候她還跑得動。現在醫生拿一張表給他看，上面把孩子分成兩群，他看不懂那條線畫在哪裡。',
      opens: { samples: ['s_outcome'], assays: ['a_survival', 'a_cox'] } },

    { id: 'parts', name: '零件箱與檢修單', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'rows', title: '檢修', rows: [['馬達', '正常'], ['皮帶', '正常'], ['那為什麼', '會停']] },
      look: '檢修單上每一項都打勾，機器還是停了。王師傅說遇到這種的，他會把「東西壞了」和「東西沒壞但沒在動」分開寫——不然下次還是找不到。',
      opens: { samples: ['s_relapse', 's_site'], assays: ['a_flow'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '血中訊號', pts: [[0, 0.1], [14, 0.95], [21, 0.08], [42, 0.4], [90, 0.5]], open: true, xlab: '天' },
      look: '螢幕上停著一條曲線，中間有一段急降，後面又慢慢爬上來。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_blood', 's_screen', 's_product'], assays: ['a_response', 'a_qc'] } },

    { id: 'twobags', name: '兩袋一起掛上去的輸注紀錄', at: [2.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '同一個人，兩袋',
             rows: [['前六週', '一型明顯領先'], ['六週以後', '另一型留更久'], ['最長紀錄', '九十六週對一百九十二週'] ] },
      look: '一疊輸注紀錄，每一張上面掛著兩袋。江宥庭指著日期欄：「同一個人，同一天，等量的兩種細胞，兩個載體帶不一樣的標記序列，所以分得開。前一份報告只追到六週就下了結論——這批紀錄追了四年。」',
      opens: { samples: ['s_two', 's_mem', 's_long'], assays: ['a_pheno', 'a_reg'], arms: ['c_source', 'c_persist'] } },

    { id: 'twoparts', name: '兩種只差一個零件的控制板', at: [2.6, -2.6], is: 'chart',
      art: { kind: 'forest',
             rows: [['體外殺傷', 0.5, 0.45, 0.55], ['體內：換一種零件', 0.77, 0.6, 0.9], ['體內：換另一種', 0.17, 0.05, 0.32] ] },
      look: '兩塊控制板並排放著，看起來一模一樣。王進發翻過來比：「只有這一顆不同。」江宥庭補了一句：「在工作檯上測，兩塊都過。裝到機器上跑一整季，才看得出來哪一塊會停。」',
      opens: { samples: ['s_pair', 's_neg', 's_mouse'], assays: ['a_confocal', 'a_phos', 'a_mouse'], arms: ['c_costim', 'c_cytokine'] } },

    { id: 'otherride', name: '另一座遊具的檢修報告', at: [-2.6, -2.6], is: 'paper',
      art: { kind: 'bracket', cap: '同樣的零件，不同的機器', fine: '零件在正常的地方也有——可是量不夠就不會動' },
      look: '一份別家樂園送來的報告。江宥庭讀了一段給你聽：「同一個標靶，另一種病，另一個團隊。他們拿到一位病人的解剖組織——腫瘤和沒被侵犯的腦組織，標靶的量差很多。這件事很要緊，因為這個標靶在正常神經組織上本來就有。」',
      opens: { samples: ['s_brain'], arms: ['c_normal'] } }
  ],

  cast: [
    { id: 'client', name: '王進發', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '我信我的急停鈕，因為我每個月測。醫生說這個療法也有一個——那你們多久測一次？',
        mid: '你查。我只要知道那顆鈕是真的，還是貼上去好看的。',
        done: '按得下去，放開還能回來。這我懂，這跟我的機器一樣。'
      },
      asks: [
        { id: 'q_once', cost: 0, q: '您那次按急停，發生了什麼事？',
          a: '有個孩子的衣角卡住。按下去機器停了，衣角拉出來，隔天照常開。沒壞。' },
        { id: 'q_test', cost: 0, q: '您為什麼每個月都要測？',
          a: '因為沒測過的鈕，跟沒有鈕一樣。你不能等到要用的時候才知道它壞了。' },
        { id: 'q_line', cost: 1, q: '醫生那張表上的線，畫在哪裡？', needs: 'photo',
          a: '他說分成兩群，一群好很多，一群……他講到一半就停了。我想知道我孫女在哪一邊，還有那條線是怎麼畫的。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：那顆鈕按下去會怎樣、誰最可能得到好處、失敗時是哪一邊出問題。',
        mid: '想清楚你這一張要分開的是哪兩種講法。分不開的就先不要送。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_switch', cost: 1, q: '那顆開關該怎麼驗？',
          a: '兩件事要分開：按下去有沒有效，以及後來長回來的細胞還聽不聽話。第二件只有把細胞拿出來自己加一次藥才知道。',
          opens: { samples: ['s_switch'], assays: ['a_invitro'] } },
        { id: 'q_who', cost: 1, q: '怎麼知道誰會得到好處？',
          a: '不要只看哪一組數字漂亮。把每個變項都放進去算一次，看哪一個真的站得住。這個試驗只有二十七個人，次群的差別要照這個規模去讀。',
          opens: { assays: ['a_cox'], samples: ['s_outcome'] } },
        { id: 'q_fail', cost: 1, q: '失敗的時候要先查什麼？',
          a: '先分兩邊：標靶還在不在，細胞還在不在。兩邊都在，問題就在功能——那是第三種答案。',
          opens: { samples: ['s_relapse'], assays: ['a_flow'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '藍郁婷', role: '細胞製備技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照做，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。只有一個時間點的檢體，說不出東西是本來就在還是後來變的。' },
        { id: 'q_invitro', cost: 1, q: '體外試驗要怎麼設對照？',
          a: '同一管細胞分兩份，一份加藥一份不加，同時間讀。沒有那份不加的，你讀到的數字沒有意義。',
          opens: { assays: ['a_invitro'] } },
        { id: 'q_site', cost: 1, q: '細胞跑到哪裡去了，驗得出來嗎？',
          a: '驗得出來。血、骨髓、腦脊髓液我們都留了。這跟「它有沒有在工作」還是兩回事。',
          opens: { samples: ['s_site', 's_blood'] } }
      ] }
  ],

  board: {
    title: '給王師傅的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'button', family: 'button', label: '那顆開關',
        options: [
          { id: 'A', text: '按得動，清得掉大部分，而且長回來的細胞仍然聽它的' },
          { id: 'B', text: '按了其實沒有作用' },
          { id: 'C', text: '一按就全部清光，療效也跟著沒了' },
          { id: 'D', text: '長回來的那些已經不怕它了' }
        ] },
      { id: 'who', family: 'who', label: '誰最可能得到好處',
        options: [
          { id: 'A', text: '腫瘤負擔低的孩子，差別大到壓過其他因素' },
          { id: 'B', text: '劑量夠高就好' },
          { id: 'C', text: '沒用過抗體的孩子' },
          { id: 'D', text: '每個人機會差不多' }
        ] },
      { id: 'persist', family: 'persist', label: '留多久由什麼決定',
        options: [
          { id: 'A', text: '輸進去那一袋細胞的組成：輔助型與中央記憶細胞的比例。前六週領先的那一型，六週之後並沒有留得比較久' },
          { id: 'B', text: '帶病毒專一性那一型留得久，因為原生受體一直受到刺激' },
          { id: 'C', text: '由輸注劑量決定' },
          { id: 'D', text: '由轉染效率決定' },
          { id: 'E', text: '六週之後細胞就都消失了' }
        ] },
      { id: 'design', family: 'design', label: '受體設計哪個選擇有差',
        options: [
          { id: 'A', text: '共刺激區的選擇：體外殺傷一樣，體內只有一個有效；差的那個在膜上聚成大團、靜置就在發訊號、沒有標靶也走向耗竭' },
          { id: 'B', text: '體外殺傷測得出來就夠了，體內不會跑出別的結果' },
          { id: 'C', text: '關鍵是抗體片段認抗原的強度' },
          { id: 'D', text: '共刺激區加得越多越好' },
          { id: 'E', text: '關鍵只在培養時用哪些細胞激素，共刺激區沒有差' }
        ] },
      { id: 'escape', family: 'escape', label: '失敗的時候',
        options: [
          { id: 'A', text: '標靶還在，所以失敗不是癌細胞把它丟掉' },
          { id: 'B', text: '癌細胞把標靶丟掉了' },
          { id: 'C', text: '細胞根本沒長起來' },
          { id: 'D', text: '細胞到不了腫瘤那裡' }
        ] }
    ],
    reply: {
      button: '按得下去，放開還能回來。那才叫急停鈕——跟我的機器一樣。',
      who: '所以要早。腫瘤少的時候那條線在上面，多了就下來了。我明天就去跟醫生講這件事。',
      escape: '標靶還在。那就不是零件被拔掉，是裝著卻沒在動——我檢修單上最怕寫的就是這一行。',
      persist: '不是看你灌多少油，是看那批零件本來是什麼料。我修了三十年才懂這件事。',
      design: '工作檯上兩塊都過，裝上去跑一季才分得出來。你們那行也是這樣啊。'
    }
  },

  papers: [
    { key: 'A', short: 'Del Bufalo 2023', role: '主軸：帶安全開關的第三代受體進入第一／二期試驗，那顆鈕按過一次',
      authors: 'Del Bufalo F, De Angelis B, Caruana I, et al.',
      title: 'GD2-CART01 for Relapsed or Refractory High-Risk Neuroblastoma',
      journal: 'N Engl J Med', year: 2023, vol: '388', pages: '1284-1295', pmid: '37018492' },
    { key: 'B', short: 'Pule 2008', role: '同一個標靶的第一次人體試驗：兩種來源的細胞同一個人比，而劑量與轉染效率都查過了',
      authors: 'Pule MA, Savoldo B, Myers GD, et al.',
      title: 'Virus-specific T cells engineered to coexpress tumor-specific receptors: persistence and antitumor activity in individuals with neuroblastoma',
      journal: 'Nature Medicine', year: 2008, vol: '14', pages: '1264-1270', pmid: '18978797' },
    { key: 'C', short: 'Louis 2011', role: '同一批病人追到四年，把六週的結論翻過來，並指出留存由製品組成決定',
      authors: 'Louis CU, Savoldo B, Dotti G, et al.',
      title: 'Antitumor activity and long-term fate of chimeric antigen receptor-positive T cells in patients with neuroblastoma',
      journal: 'Blood', year: 2011, vol: '118', pages: '6050-6056', pmid: '21984804' },
    { key: 'D', short: 'Quintarelli 2018', role: '主軸那個受體的臨床前設計工作：共刺激區怎麼選，以及那顆鈕在動物身上的測試',
      authors: 'Quintarelli C, Orlando D, Boffa I, et al.',
      title: 'Choice of costimulatory domains and of cytokines determines CAR T-cell activity in neuroblastoma',
      journal: 'Oncoimmunology', year: 2018, vol: '7', pages: 'e1433518', pmid: '29872565' },
    { key: 'E', short: 'Majzner 2022', role: '同一個標靶、另一種病：解剖組織證實腫瘤與正常腦組織的標靶量有別，而給法換地方結果就不同',
      authors: 'Majzner RG, Ramakrishna S, Yeom KW, et al.',
      title: 'GD2-CAR T cell therapy for H3K27M-mutated diffuse midline gliomas',
      journal: 'Nature', year: 2022, vol: '603', pages: '934-941', pmid: '35130560' }
  ],
  note: '這一關是從五篇論文拼起來的。每一張結果單都註明它出自哪一篇的哪一段。王師傅和那座旋轉木馬是為教學寫的。'
};
