/* T04　只剩完賽者的照片
   路跑協會的牆上只掛完賽者。沒跑完的人去了哪裡，照片不會說。

   科學依據：Rohaan MW 等人，腫瘤浸潤淋巴球治療對 ipilimumab 的第三期隨機試驗
   （N Engl J Med 2022;387:2113-2125，PMID 36477031）。全文已讀。每一個帶數字的
   結果都附上原文句子。何明森和那面照片牆是為教學而寫。

   這一關問的是「誰被算進去了」。兩個陷阱：把中位數看成有差別（總存活的區間跨過
   1），以及把「第三級以上」當成「嚴重」（在這個試驗裡，兩者的方向相反）。 */

export default {
  id: 't04', hall: 2, door: 3,
  title: '只剩完賽者的照片',
  subtitle: '沒跑完的人，算在哪裡？',
  client: {
    name: '何明森', is: '路跑協會的紀錄員，黑色素瘤治療中',
    asks: '我掛了二十年的完賽照。現在輪到我自己要選治療，人家給我一個成功率——我想知道那個數字裡，有沒有算進沒跑完的人。'
  },
  room: { shell: 'clinic', light: 'dusk', dress: 'archive' },
  budget: { credits: 24, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    s_itt:     { family: 'select',  text: '要從分配那一刻起算，因為走不到治療的人不是隨機掉的' },
    s_pp:      { family: 'select',  text: '只算真的接受到治療的人才公平' },
    s_same:    { family: 'select',  text: '兩種算法答案一樣，選哪個都沒差' },
    s_drop:    { family: 'select',  text: '掉的人太少，可以忽略不計' },

    c_pfs:     { family: 'compare', text: '腫瘤控制得比較久，反應率也高一倍以上' },
    c_os:      { family: 'compare', text: '活得比較久，總存活也明顯延長' },
    c_nodiff:  { family: 'compare', text: '兩組其實沒有差別' },
    c_qol:     { family: 'compare', text: '好處主要在生活品質，腫瘤本身沒有差' },

    t_all:     { family: 'cost',    text: '接受這個療法的人全部出現第三級以上事件，主因是前置化療的骨髓抑制' },
    t_mild:    { family: 'cost',    text: '副作用比對照組輕' },
    t_serious: { family: 'cost',    text: '被判定為「嚴重」的事件也比對照組多' },
    t_death:   { family: 'cost',    text: '這個療法直接造成了死亡' }
  },
  families: {
    select:  { truth: 's_itt',  ask: '一個治療的成功率，應該從哪一刻開始算人？' },
    compare: { truth: 'c_pfs',  ask: '這個療法到底比對照好在哪裡？' },
    cost:    { truth: 't_all',  ask: '代價是什麼？' }
  },

  samples: [
    { id: 's_random', name: '隨機分配名冊', what: 'records', cost: 1,
      note: '抽籤那一刻的 168 個人，兩組各半。' },
    { id: 's_til', name: '細胞治療組的治療紀錄', what: 'records', cost: 1,
      note: '分到細胞治療那一組的人後來怎麼了。' },
    { id: 's_ipi', name: '對照組的治療紀錄', what: 'records', cost: 1,
      note: '分到既有藥物那一組的人後來怎麼了。' },
    { id: 's_make', name: '細胞製造紀錄', what: 'records', cost: 1,
      note: '從切下腫瘤到養出細胞，中間每一步。' },
    { id: 's_follow', name: '追蹤與存活紀錄', what: 'records', cost: 1,
      note: '惡化、死亡、後續治療，逐月登錄。' },
    { id: 's_qol', name: '生活品質問卷', what: 'records', cost: 1,
      note: '病人自己填的，十五題。' }
  ],

  assays: [
    { id: 'a_count', name: '清點人數與去向', needs: ['records'], cost: 1,
      note: '誰進來、誰走掉、為什麼走。', blank: '這要有一份名冊。' },
    { id: 'a_pfs', name: '無惡化存活分析', needs: ['records'], cost: 2,
      note: '腫瘤控制了多久。', blank: '這要有追蹤紀錄。' },
    { id: 'a_os', name: '總存活分析', needs: ['records'], cost: 2,
      note: '活了多久。', blank: '這要有追蹤紀錄。' },
    { id: 'a_response', name: '客觀反應率', needs: ['records'], cost: 2,
      note: '腫瘤縮小的人有多少。', blank: '這要有影像追蹤紀錄。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有安全性紀錄。' },
    { id: 'a_neutro', name: '骨髓抑制專項', needs: ['records'], cost: 2,
      note: '白血球掉到什麼程度、掉多久。', blank: '這要有血液追蹤紀錄。' },
    { id: 'a_qol', name: '生活品質評分', needs: ['records'], cost: 2,
      note: '病人自己怎麼說。', blank: '這要有問卷資料。' },
    { id: 'a_logistics', name: '療程與住院統計', needs: ['records'], cost: 1,
      note: '打了多少、住了多久。', blank: '這要有治療紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_arm', name: '兩組相比', note: '細胞治療組對既有藥物組。' },
    { id: 'c_analysis', name: '意向治療對符合計畫', note: '換一種算人的方式，看同一件事。' },
    { id: 'c_serious', name: '依「嚴重」的定義分開', note: '第三級以上，和被判為嚴重，是兩回事。' },
    { id: 'c_cause', name: '依死因歸因分開', note: '誰判定的、判定成什麼。' }
  ],

  runs: [
    /* ── 從哪一刻開始算人 ── */
    { sample: 's_random', assay: 'a_count', arm: 'c_arm',
      shows: '168 人隨機分配，兩組各 84 人。細胞治療組 80 人真的接受了輸注，4 人沒有：1 人自己決定不打、1 人對先前治療出現延遲反應、1 人細胞沒有長出來、1 人病情急速惡化。對照組 82 人至少打了一劑。',
      rules: ['s_drop'], supports: ['s_itt'],
      quote: 'A total of 80 patients had received TILs and 82 patients had received at least one infusion of ipilimumab. The reasons for nonreceipt of TILs were patient decision (in 1 patient), late response to previous therapy (in 1 patient), insufficient TIL outgrowth (in 1 patient), and rapid clinical progression (in 1 patient).' },

    { sample: 's_ipi', assay: 'a_count', arm: 'c_none',
      shows: '對照組提前停藥的 42 人裡，26 人（62%）是因為不良事件才停的。',
      rules: ['s_drop'], supports: ['s_itt'],
      quote: 'Patients who received ipilimumab received a median of 3 infusions (range, 1 to 4), and 26 of the 42 patients (62%) who discontinued treatment prematurely did so because of adverse events.' },

    { sample: 's_random', assay: 'a_count', arm: 'c_analysis',
      shows: '試驗事先就寫好：療效分析納入所有被隨機分配的人；安全性分析才只算真的接受到治療的人。兩種名單，各自回答不同的問題。',
      rules: ['s_pp'], supports: ['s_itt'],
      quote: 'Efficacy analyses included all patients who underwent randomization (the intention-to-treat population), and safety analyses included all patients who had received chemotherapy and TIL or at least one dose of ipilimumab.' },

    { sample: 's_follow', assay: 'a_pfs', arm: 'c_analysis',
      shows: '另外有一個事先指定的符合計畫分析，用地標法：只納入真的接受到試驗治療、而且在隨機分配後五週內沒有急速惡化的人。換句話說，它是靠「排除掉某些人」才組成的那一群。',
      rules: ['s_same'], supports: ['s_itt'],
      quote: 'In addition, a prespecified per-protocol analysis of the primary end point with the use of a landmark approach was performed, including patients who received the trial treatment without rapid clinical progression within 5 weeks after randomization.' },

    /* ── 好在哪裡 ── */
    { sample: 's_follow', assay: 'a_pfs', arm: 'c_arm',
      shows: '意向治療分析：中位無惡化存活 7.2 個月對 3.1 個月，風險比 0.50（95% 信賴區間 0.35 到 0.72），P 小於 0.001。六個月時仍未惡化的比例是 52.7% 對 21.4%。',
      rules: ['c_nodiff', 'c_qol'], supports: ['c_pfs'],
      quote: 'In the intention-to-treat population, TILs were associated with a significant benefit with respect to progression-free survival assessed according to RECIST, version 1.1, with a median progression-free survival of 7.2 months (95% confidence interval [CI], 4.2 to 13.1), as compared with 3.1 months (95% CI, 3.0 to 4.3) with ipilimumab (hazard ratio for progression or death, 0.50; 95% CI, 0.35 to 0.72; P<0.001 by an unweighted stratified log-rank test).' },

    { sample: 's_follow', assay: 'a_response', arm: 'c_arm',
      shows: '客觀反應率 49% 對 21%；完全反應 20% 對 7%。',
      rules: ['c_nodiff', 'c_qol'], supports: ['c_pfs'],
      quote: 'The percentage of patients with an objective response according to RECIST, version 1.1, was 49% (95% CI, 38 to 60) in the TIL group and 21% (95% CI, 13 to 32) in the ipilimumab group. Complete responses were observed in 20% (95% CI, 12 to 30) of the patients in the TIL group and 7% (95% CI, 3 to 15) of those in the ipilimumab group.' },

    { sample: 's_follow', assay: 'a_os', arm: 'c_arm',
      shows: '中位總存活 25.8 個月對 18.9 個月，風險比 0.83，95% 信賴區間 0.54 到 1.27。兩年存活 54.3% 對 44.1%。',
      rules: ['c_os'], supports: [],
      quote: 'Median overall survival among patients in the TIL group was 25.8 months (95% CI, 18.2 to not reached), as compared with 18.9 months (95% CI, 13.8 to 32.6) among those in the ipilimumab group (hazard ratio for death, 0.83; 95% CI, 0.54 to 1.27). The 2-year overall survival was 54.3% (95% CI, 43.9 to 67.2) in the TIL group and 44.1% (95% CI, 33.6 to 57.8) in the ipilimumab group.' },

    /* ── 代價 ── */
    { sample: 's_til', assay: 'a_ae', arm: 'c_arm',
      shows: '第三級以上、與治療相關的不良事件：細胞治療組全部的人都有，對照組 57%。細胞治療組這些事件主要來自前置的清除淋巴球化療。',
      rules: ['t_mild'], supports: ['t_all'],
      quote: 'Treatment-related adverse events of grade 3 or higher occurred in all patients in the TIL group and in 57% of those in the ipilimumab group.' },

    { sample: 's_til', assay: 'a_neutro', arm: 'c_arm',
      shows: '細胞治療組所有人都出現第三或第四級的嗜中性白血球低下，中位持續 7 天（2 到 58 天）。另外 30% 出現與介白素-2 相關的血管滲漏症候群。',
      rules: ['t_mild'], supports: ['t_all'],
      quote: 'All patients in the TIL group had grade 3 or 4 neutropenia owing to preparative lymphodepleting chemotherapy, with a median duration of neutropenia of 7 days (range, 2 to 58 days). Capillary leak syndrome (of any grade) associated with interleukin-2 occurred in 30% of the patients who received TILs and interleukin-2.' },

    { sample: 's_til', assay: 'a_ae', arm: 'c_serious',
      shows: '換一個定義看：被判定為「嚴重」的治療相關事件，細胞治療組 15%，對照組 27%。方向和第三級以上那一欄相反。',
      rules: ['t_serious'], supports: [],
      quote: 'Treatment-related serious adverse events occurred in 15% of the patients in the TIL group and 27% of those in the ipilimumab group.' },

    { sample: 's_til', assay: 'a_ae', arm: 'c_cause',
      shows: '細胞治療組有 1 人在治療後第 22 天因動脈血栓栓塞死亡；研究者判定與治療無關。第三級以上的新事件 99% 發生在住院期間，8 人（10%）需要短期進加護病房穩定。',
      rules: ['t_death'], supports: [],
      quote: 'New TIL-related adverse events of grade 3 or higher occurred typically during hospital admission (in 99% of cases) and were handled according to protocol on the oncology ward; short-term stabilization in an intensive care unit was warranted in eight patients (10%). One patient in the TIL group died from an arterial thromboembolism on day 22 after treatment; this death was not considered by the investigators to be related to treatment.' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_random', assay: 'a_count', arm: 'c_none',
      shows: '一共 168 人被隨機分配。',
      rules: [], supports: [],
      why: '一個總人數不說掉了誰、為什麼掉，也不說兩組差在哪。',
      quote: 'Between September 2014 and March 2022, a total of 168 patients were randomly assigned to receive either TILs (84 patients) or ipilimumab (84 patients) (the intention-to-treat population).' },

    { sample: 's_follow', assay: 'a_pfs', arm: 'c_none',
      shows: '細胞治療組的中位無惡化存活是 7.2 個月。',
      rules: [], supports: [],
      why: '只有一組的數字，旁邊沒有另一組，這個數字自己站著什麼都不能證明。',
      quote: 'a median progression-free survival of 7.2 months (95% confidence interval [CI], 4.2 to 13.1)' },

    { sample: 's_follow', assay: 'a_os', arm: 'c_none',
      shows: '細胞治療組的中位總存活是 25.8 個月。',
      rules: [], supports: [],
      why: '同樣是一組的數字。要比較，第三欄就不能空著。',
      quote: 'Median overall survival among patients in the TIL group was 25.8 months (95% CI, 18.2 to not reached)' },

    { sample: 's_til', assay: 'a_logistics', arm: 'c_none',
      shows: '接受輸注的人中位打進 40.9×10⁹ 個細胞（4.9 到 110.4），高劑量介白素-2 中位 4 劑（0 到 10），住院中位 17 天（12 到 38）。',
      rules: [], supports: [],
      why: '這說的是「怎麼給」，不是「給了有沒有用」，也不是「代價是什麼」。',
      quote: 'Patients who received TILs received a median of 40.9×109 cells (range, 4.9 to 110.4) and a median of 4 doses of high-dose interleukin-2 (range, 0 to 10). The median duration of hospital admission was 17 days (range, 12 to 38).' },

    { sample: 's_random', assay: 'a_logistics', arm: 'c_none',
      shows: '168 人裡有 149 人（89%）是先前全身治療後惡化才進來的，其中 105 人（62%）用過第一線抗 PD-1。',
      rules: [], supports: [],
      why: '這描述的是收了什麼樣的人，不回答你要答的三件事。',
      quote: 'A total of 149 of 168 patients (89%) had disease progression after receiving previous systemic therapy — mostly adjuvant anti–PD-1 therapy (40 patients [24%]) or first-line anti–PD-1 therapy (105 patients [62%]).' },

    { sample: 's_qol', assay: 'a_qol', arm: 'c_arm',
      shows: '細胞治療組在整體生活品質、身體功能和情緒功能的平均分數高於對照組，疲倦、疼痛和失眠的症狀負擔較低；不過噁心嘔吐的負擔比對照組高。',
      rules: [], supports: [],
      why: '生活品質比較好，和「腫瘤有沒有被控制住」是兩件事。它不能用來撐任何一個關於療效的講法。' },

    { sample: 's_make', assay: 'a_count', arm: 'c_none',
      shows: '細胞是從切下來的轉移病灶養出來的，兩個中心用同一套標準作業流程。',
      rules: [], supports: [],
      why: '製造流程說明這個療法怎麼做出來，不說它有沒有效、代價多大。' },

    { sample: 's_ipi', assay: 'a_logistics', arm: 'c_none',
      shows: '對照組中位打了 3 劑（1 到 4 劑）。',
      rules: [], supports: [],
      why: '一組的給藥次數，分不開任何一種講法。',
      quote: 'Patients who received ipilimumab received a median of 3 infusions (range, 1 to 4)' }
  ],

  items: [
    { id: 'wall', name: '完賽照片牆', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '歷屆完賽', rows: [['二十年', '一面牆'], ['掛上去的', '都跑完了'], ['沒跑完的', '——']] },
      look: '一整面牆的完賽照，每張都在笑。何明森說他掛了二十年，從來沒人問過沒跑完的人去哪了。「他們也報了名啊。」',
      opens: { samples: ['s_random'], assays: ['a_count'] } },

    { id: 'entry', name: '歷年報名名冊', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '報名與完賽', rows: [['報名', '168'], ['起跑', '162'], ['上牆', '只有完賽']] },
      look: '報名人數比完賽人數多。中間那幾個人，名冊上只有一行退賽註記，沒有寫為什麼。何明森用紅筆在旁邊補了幾句：腳抽筋、心跳太快、前一天發燒。',
      opens: { samples: ['s_til', 's_ipi'], assays: ['a_logistics'] } },

    { id: 'board', name: '賽事成績板', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'curve', title: '完賽時間', axes: ['時間', '人數'] },
      look: '成績板上只有兩個數字：最快和中位。何明森說，有一年中位進步了二十分鐘，後來才發現那年天氣太熱，慢的人根本沒上場。',
      opens: { samples: ['s_follow'], assays: ['a_pfs', 'a_os', 'a_response'] } },

    { id: 'form', name: '退賽與送醫紀錄', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'rows', title: '賽事醫療', rows: [['送醫', '有'], ['嚴重', '另一欄'], ['判定', '誰寫的']] },
      look: '醫療組的紀錄分兩欄：一欄寫狀況多嚴重，一欄寫有沒有被判定為「嚴重事件」。何明森說這兩欄常常對不起來，他一直想問為什麼。',
      opens: { assays: ['a_ae', 'a_neutro'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'forest', dense: true, tag: 'HR', axes: ['風險比'] },
      look: '螢幕上停著一張森林圖，每一條線都帶著一段區間。鍵盤旁邊壓著一張空白申請單：資料、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_make', 's_qol'], assays: ['a_qol'] } }
  ],

  cast: [
    { id: 'client', name: '何明森', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '我管了二十年紀錄。現在輪到我自己要選，我才發現我從來沒問過那面牆漏了誰。',
        mid: '你慢慢查。我只要你告訴我，那個數字算的是哪一群人。',
        done: '懂了。我回去要把退賽那一欄也補上。'
      },
      asks: [
        { id: 'q_wall', cost: 0, q: '那面牆上為什麼只有完賽的人？',
          a: '因為照片是終點拍的。沒跑到終點的人，相機拍不到他們。' },
        { id: 'q_weather', cost: 0, q: '您說那年中位進步二十分鐘？',
          a: '太熱，慢的人乾脆不上場。那年成績好看得不得了，其實是人不見了。' },
        { id: 'q_two', cost: 1, q: '醫療組那兩欄為什麼對不起來？', needs: 'form',
          a: '一欄是現場判的輕重，一欄是事後照規定填的分類。同一件事，兩個欄位會寫出不同的話。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：從哪一刻算人、好在哪裡、代價多大。先想清楚你這一張要分開的是哪兩種講法。',
        mid: '中位數看起來有差，不一定真的有差。你要去看那一段區間。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_itt', cost: 1, q: '算人要從哪一刻開始？',
          a: '抽籤那一刻。抽完才掉的人，常常是因為病重或做不出來——那不是隨機掉的。',
          opens: { samples: ['s_random'], assays: ['a_count'] } },
        { id: 'q_ci', cost: 1, q: '兩個中位數差了快七個月，這樣夠嗎？',
          a: '不夠。你要看風險比旁邊那一段區間有沒有跨過 1。跨過去，就代表這份資料分不出方向。',
          opens: { assays: ['a_os', 'a_pfs'] } },
        { id: 'q_grade', cost: 1, q: '「第三級以上」和「嚴重」是同一件事嗎？',
          a: '不是。兩個欄位用不同規則填，在這個試驗裡它們的方向還相反。你自己兩邊都查一次。',
          opens: { assays: ['a_ae'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '柯雅文', role: '試驗資料管理師', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一組的中位數自己站著，證明不了任何事。' },
        { id: 'q_pp', cost: 1, q: '符合計畫分析是怎麼組成的？',
          a: '把沒接受到治療、或太早就惡化的人排除掉。排除的理由寫在計畫書裡——你要先看那一段，再看它的結果。',
          opens: { samples: ['s_follow'] } },
        { id: 'q_qol', cost: 1, q: '生活品質的資料能用來撐療效嗎？',
          a: '不能。那是另一個問題的答案。你可以引用它，但不要拿它來回答腫瘤有沒有被控制住。',
          opens: { samples: ['s_qol'], assays: ['a_qol'] } }
      ] }
  ],

  board: {
    title: '給何明森的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'select', family: 'select', label: '成功率要從哪一刻算人',
        options: [
          { id: 'A', text: '從抽籤那一刻算，因為走不到治療的人不是隨機掉的' },
          { id: 'B', text: '只算真的接受到治療的人才公平' },
          { id: 'C', text: '兩種算法一樣，選哪個都行' },
          { id: 'D', text: '掉的人太少，忽略就好' }
        ] },
      { id: 'compare', family: 'compare', label: '好在哪裡',
        options: [
          { id: 'A', text: '腫瘤控制得比較久，有反應的人也多了一倍以上' },
          { id: 'B', text: '活得比較久' },
          { id: 'C', text: '其實沒有差別' },
          { id: 'D', text: '好處主要在生活品質，腫瘤沒差' }
        ] },
      { id: 'cost', family: 'cost', label: '代價',
        options: [
          { id: 'A', text: '每個人都會出現重度事件，主要來自前置化療' },
          { id: 'B', text: '副作用比對照組輕' },
          { id: 'C', text: '被判為「嚴重」的事件也比對照組多' },
          { id: 'D', text: '這個療法直接造成了死亡' }
        ] }
    ],
    reply: {
      select: '從報名那一刻算。那我那面牆，確實少掛了幾個人。',
      compare: '所以是跑得比較遠，不是一定活得比較久。這兩句話我以前會混在一起講。',
      cost: '每個人都會重病一場，但那一場是算得出來、也守得住的。這我可以決定。'
    }
  },

  paper: {
    authors: 'Rohaan MW, Borch TH, van den Berg JH, et al.',
    title: 'Tumor-Infiltrating Lymphocyte Therapy or Ipilimumab in Advanced Melanoma',
    journal: 'N Engl J Med', year: 2022, vol: '387', pages: '2113-2125', pmid: '36477031',
    note: '這一關的每一個數字都出自這個第三期隨機試驗。何明森和那面照片牆是為教學寫的。'
  }
};
