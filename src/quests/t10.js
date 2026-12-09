/* T10　夜市旋轉木馬的紅鈕
   旋轉木馬的控制箱上有一顆紅色急停鈕。師傅說，裝了二十年，按過一次。

   科學依據：Del Bufalo F 等人，GD2-CART01 治療復發難治高風險神經母細胞瘤的
   第一／二期試驗（N Engl J Med 2023;388:1284-1295，PMID 37018492）。全文已讀。
   每一個帶數字的結果都附上原文句子。王進發師傅和那座旋轉木馬是為教學而寫。

   這一關的紅鈕就是自殺基因。學生要弄清楚三件事：按下去會發生什麼（清得掉，而且
   清掉之後長回來的細胞仍然聽話）、誰最可能得到好處（疾病負擔低的人，不是劑量最高
   的人）、以及失敗時發生了什麼（抗原還在，所以不是標靶掉了）。 */

export default {
  id: 't10', hall: 4, door: 4,
  title: '夜市旋轉木馬的紅鈕',
  subtitle: '裝了急停鈕，就能放心開快一點嗎？',
  client: {
    name: '王進發', is: '夜市旋轉木馬的機電師傅，孫女在治療中',
    asks: '我的機器有急停鈕，所以我敢讓它轉。醫生說這個療法也裝了一個「開關」。那我孫女能不能因為這樣就安心？'
  },
  room: { shell: 'ward', light: 'night', dress: 'fairground' },
  budget: { credits: 38, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    b_partial: { family: 'button', text: '按得動，清得掉大部分，而且長回來的細胞仍然聽這顆鈕' },
    b_none:    { family: 'button', text: '按了其實沒有作用' },
    b_all:     { family: 'button', text: '一按就全部清光，等於整個療效都放棄了' },
    b_resist:  { family: 'button', text: '後來長回來的那些細胞，已經不怕這顆鈕了' },

    w_low:     { family: 'who',    text: '疾病負擔低的人，差別大到壓過其他因素' },
    w_dose:    { family: 'who',    text: '劑量夠高就好，負擔多少沒關係' },
    w_prior:   { family: 'who',    text: '沒用過抗 GD2 抗體的人才有機會' },
    w_anyone:  { family: 'who',    text: '每個人的機會都差不多' },

    e_keeps:   { family: 'escape', text: '標靶還在，失敗的原因在細胞這一邊' },
    e_loss:    { family: 'escape', text: '癌細胞把 GD2 這個標靶丟掉了' },
    e_noexp:   { family: 'escape', text: '細胞根本沒有在體內擴增起來' },
    e_nosite:  { family: 'escape', text: '細胞到不了腫瘤所在的地方' }
  },
  families: {
    button: { truth: 'b_partial', ask: '那顆「開關」按下去，到底會發生什麼？' },
    who:    { truth: 'w_low',     ask: '什麼樣的孩子最可能從這個療法得到好處？' },
    escape: { truth: 'e_keeps',   ask: '治療失敗的時候，是哪一邊出了問題？' }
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
    { id: 'c_site', name: '依部位分開', note: '血裡、骨髓裡、腦脊髓液裡。' }
  ],

  runs: [
    /* ── 那顆鈕 ── */
    { sample: 's_switch', assay: 'a_ddpcr', arm: 'c_switch',
      shows: '給了二聚化藥物之後 4 小時，血中的 GD2-CART01 急速下降；第二次給藥後持續被壓著。',
      rules: ['b_none'], supports: ['b_partial'],
      quote: 'we evaluated the kinetics of GD2-CART01 over time in the patient who received rimiducid, and we observed a sharp decrease in the level of circulating GD2-CART01 4 hours after infusion of the dimerizing agent. This decrease was sustained after the second infusion.' },

    { sample: 's_switch', assay: 'a_ddpcr', arm: 'c_none',
      shows: '六週之後細胞又長回來，之後一直維持著，輸注後 30 個月仍然驗得到。那位病人持續維持完全緩解。',
      rules: ['b_all'], supports: ['b_partial'],
      quote: 'After 6 weeks, we detected a new expansion of GD2-CART01, with levels that remained elevated at subsequent follow-up and were still detectable 30 months after infusion. The patient continued to have a complete response.' },

    { sample: 's_switch', assay: 'a_invitro', arm: 'c_drug',
      shows: '把第八週長回來的細胞拿到體外，加藥 96 小時後 CAR 陽性細胞掉到 0.5%；同時間不加藥的那一管留在 9.2%。',
      rules: ['b_resist'], supports: ['b_partial'],
      quote: 'we observed that the percentage of CAR-positive T cells decreased to 0.5%, whereas in the absence of rimiducid the percentage remained at 9.2%. These findings indicate that GD2-CART01 cells persisting in vivo long term after rimiducid infusion were still responding to the dimerizing agent.' },

    { sample: 's_outcome', assay: 'a_ae', arm: 'c_switch',
      shows: '那位病人是因為出現意識改變才給藥的；後來查出原因是腦出血，與細胞無關。整個試驗裡沒有任何病人發生中樞神經毒性。',
      rules: ['b_none'], supports: [],
      quote: 'One patient received two infusions of rimiducid (a dimerizing agent intended to induce caspase 9 and destroy the adoptively transferred GD2-CART01) after an altered state of consciousness developed; however, the diagnostic workup revealed a brain hemorrhage as the causative event. Central neurotoxic effects did not develop in any of the patients.' },

    /* ── 誰得到好處 ── */
    { sample: 's_outcome', assay: 'a_survival', arm: 'c_burden',
      shows: '三年總存活：疾病負擔低的 67%，負擔高的 0%（P 小於 0.001）；無事件存活是 58% 對 0%。',
      rules: ['w_anyone'], supports: ['w_low'],
      quote: 'At 3 years, overall survival was 67% among the patients with low disease burden, as compared with 0% among those with high disease burden (P<0.001); event-free survival was 58% and 0%, respectively (P<0.001).' },

    { sample: 's_outcome', assay: 'a_cox', arm: 'c_burden',
      shows: '單變數分析裡，高疾病負擔是唯一與較差無事件存活相關的變項，風險比 5.7（95% 信賴區間 2.0 到 16.6，P 等於 0.001）。',
      rules: ['w_dose'], supports: ['w_low'],
      quote: 'Similarly, in the univariate analysis, high disease burden was the only variable associated with lower event-free survival (hazard ratio for the earliest of no response, disease relapse or progression, last contact, or death from any cause, 5.7; 95% confidence interval, 2.0 to 16.6; P=0.001).' },

    { sample: 's_outcome', assay: 'a_survival', arm: 'c_dose',
      shows: '全體三年總存活 40%、無事件存活 27%；在接受建議劑量那一組是 60% 和 36%。',
      rules: ['w_anyone'], supports: [],
      quote: 'In the whole cohort, 3-year overall survival was 40% (Figure 2B) and event-free survival was 27%; these percentages were 60% and 36%, respectively, among patients who received GD2-CART01 at the recommended dose (10×106 CAR-positive T cells per kilogram).' },

    { sample: 's_outcome', assay: 'a_survival', arm: 'c_prior',
      shows: '先前有沒有用過抗 GD2 單株抗體，不影響結果。27 人裡有 13 人從來沒用過，因為當時沒有核准的適應症。',
      rules: ['w_prior'], supports: [],
      quote: 'Previous treatment with the anti-GD2 monoclonal antibody did not affect the outcome (Fig. S9).' },

    /* ── 失敗的時候 ── */
    { sample: 's_relapse', assay: 'a_flow', arm: 'c_relapse',
      shows: '比較治療前的骨髓和失敗後、復發時的切片：復發的病人沒有一位失去 GD2，表現量也沒有下降。',
      rules: ['e_loss'], supports: ['e_keeps'],
      quote: 'We evaluated the possible treatment-induced alteration of GD2 antigen expression by means of flow cytometric analysis of bone marrow samples obtained before infusion and after treatment failure and of tumor-biopsy specimens obtained at relapse. None of the patients with disease that relapsed had an absence of GD2 expression, and we did not observe a decrease in its expression level.' },

    { sample: 's_blood', assay: 'a_ddpcr', arm: 'c_relapse',
      shows: '復發或惡化的病人，儘管抗原刺激應該更強了，體內的 CAR-T 並沒有跟著重新擴增。',
      rules: ['e_loss'], supports: ['e_keeps'],
      quote: 'None of the patients with disease that relapsed or progressed after treatment had a concomitant re-expansion of GD2-CART01 despite the increased antigen stimulation.' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_none',
      shows: '27 位病人裡有 26 位（96%）體內驗得到細胞擴增。擴增的高峰出現在輸注後第二週。',
      rules: ['e_noexp'], supports: [],
      quote: 'GD2-CART01 cells were detected in vivo by means of flow cytometry in 26 of 27 patients (96%). ... Overall, peak expansion was observed in the second week after infusion on flow cytometry and was anticipated by almost 1 week with a droplet digital PCR signal.' },

    { sample: 's_site', assay: 'a_flow', arm: 'c_site',
      shows: '細胞在骨髓裡最長到輸注後 2 年仍驗得到；5 位病人的腦脊髓液裡在 12 週內也驗得到，而這些人都沒有中樞神經侵犯病史。',
      rules: ['e_nosite'], supports: [],
      quote: 'GD2-CART01 cells were detected in bone marrow up to 2 years after infusion (Figure 1H), and they were detected in the cerebrospinal fluid in five patients up to 12 weeks after infusion.' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_outcome', assay: 'a_response', arm: 'c_none',
      shows: '27 位裡 17 位（63%）有客觀反應：9 位完全反應，8 位部分反應。',
      rules: [], supports: [],
      why: '一個總反應率不說誰會得到好處，也不說失敗的時候哪一邊出了問題。',
      quote: 'Seventeen children had a response to the treatment (overall response, 63%); 9 patients had a complete response, and 8 had a partial response.' },

    { sample: 's_product', assay: 'a_qc', arm: 'c_none',
      shows: '每一位病人的細胞都做得出來。產出的 CAR 陽性細胞中位數是每公斤 2×10⁹，存活率中位 90.5%，轉導效率中位 72.4%。',
      rules: [], supports: [],
      why: '製程做得好，和打進去有沒有用、對誰有用，是分開的三件事。',
      quote: 'GD2-CART01 was manufactured successfully in all the patients. The median (±SD) total number of CAR-positive T cells at the end of production was 2×109±1.4×109 cells per kilogram (range, 0.7 to 6.9×109), with a median viability of 90.5±3.7% (range, 82.2 to 96.1) and a median transduction efficiency of 72.4±9.9% (range, 50.8 to 87.3).' },

    { sample: 's_blood', assay: 'a_ddpcr', arm: 'c_none',
      shows: '可評估的病人裡，75% 的細胞至少存留 3 個月，2 位孩子超過 2 年（中位 3 個月，範圍 1 到 30 個月）。',
      rules: [], supports: [],
      why: '細胞留得久，不等於它還在工作，也不說它對誰有效。這一張分不開任何一種講法。',
      quote: 'GD2-CART01 persisted for at least 3 months in 75% of the evaluable patients and for more than 2 years in 2 children (median persistence, 3 months; range, 1 to 30).' },

    { sample: 's_screen', assay: 'a_qc', arm: 'c_none',
      shows: '30 人接受篩選，27 人收案並接受治療；3 人被排除，2 人因為疾病急速惡化、1 人因為精神科疾患。',
      rules: [], supports: [],
      why: '收案流程說明這群人是怎麼來的，不回答你要答的三件事。',
      quote: 'A total of 30 patients underwent screening and 27 were enrolled and received treatment between January 2018 and October 2021; 3 patients were excluded (2 because of rapidly progressing disease and 1 because of a psychiatric disorder).' },

    { sample: 's_outcome', assay: 'a_ae', arm: 'c_none',
      shows: '27 位裡 20 位（74%）在第一次輸注後出現細胞激素釋放症候群，其中 19 位（95%）是第一或第二級。只有 1 位是第三級，給了 tocilizumab 後很快緩解。',
      rules: [], supports: [],
      why: '這是安全性，不是你問的那三件事。要回答那顆鈕，得去看按過的那一位。',
      quote: 'Cytokine release syndrome was one of the most common drug-related adverse events, observed in 20 of 27 patients (74%) after the first infusion; these events were grade 1 or 2 (as defined by Lee et al.) in 19 of 20 patients (95%).' },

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
      quote: 'Thus, multiple doses of cells were generated for each patient. Eleven patients received multiple infusions, and each patient could receive up to four infusions.' }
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
      art: { kind: 'curve', dense: true, tag: 'CAR', axes: ['天', '血中訊號'] },
      look: '螢幕上停著一條曲線，中間有一段急降，後面又慢慢爬上來。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_blood', 's_screen', 's_product'], assays: ['a_response', 'a_qc'] } }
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
          a: '不要只看哪一組數字漂亮。把每個變項都放進去算一次，看哪一個真的站得住。',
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
      { id: 'escape', family: 'escape', label: '失敗的時候',
        options: [
          { id: 'A', text: '標靶還在，問題出在細胞這一邊' },
          { id: 'B', text: '癌細胞把標靶丟掉了' },
          { id: 'C', text: '細胞根本沒長起來' },
          { id: 'D', text: '細胞到不了腫瘤那裡' }
        ] }
    ],
    reply: {
      button: '按得下去，放開還能回來。那才叫急停鈕——跟我的機器一樣。',
      who: '所以要早。腫瘤少的時候那條線在上面，多了就下來了。我明天就去跟醫生講這件事。',
      escape: '東西沒壞，可是沒在動。我檢修單上最怕寫的就是這一行。'
    }
  },

  paper: {
    authors: 'Del Bufalo F, De Angelis B, Caruana I, et al.',
    title: 'GD2-CART01 for Relapsed or Refractory High-Risk Neuroblastoma',
    journal: 'N Engl J Med', year: 2023, vol: '388', pages: '1284-1295', pmid: '37018492',
    note: '這一關的每一個數字都出自這個第一／二期試驗。王師傅和那座旋轉木馬是為教學寫的。'
  }
};
