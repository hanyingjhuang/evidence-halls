/* T01　消失的藍色隊徽
   鄭宇翔的爸爸讀到「十個有八個會好」，要你替他把事情弄清楚，並且告訴他該怎麼辦。

   科學依據：Maude SL 等人，tisagenlecleucel 兒童與青年 B 細胞急性淋巴性白血病第二期
   全球試驗（N Engl J Med 2018;378:439-448，PMID 29385370）。全文已讀。每一個帶數字的
   結果都附上原文句子（`quote`）。宇翔、鄭先生、佩珊、育豪與那枚隊徽是為教學而寫。

   這一關不是找東西。學生要自己決定調閱什麼、檢驗什麼、跟什麼比，大多數組合做出來是
   真的、卻分不開任何一種可能；能把對手排除掉的設計只有幾個。 */

export default {
  id: 't01', hall: 2, door: 0,
  title: '消失的藍色隊徽',
  subtitle: '十個有八個會好，是我兒子的機會嗎？',
  client: {
    name: '鄭先生', is: '國小操場旁修車行的師傅，鄭宇翔的爸爸',
    asks: '報紙寫十個有八個會好。我兒子現在排在名單上，那是不是他的機會？我又該準備什麼？'
  },
  room: { shell: 'ward', light: 'afternoon', dress: 'school' },

  /* 額度。問一句話、調一份資料、做一次檢驗，都從這裡扣。
     用完不會把人擋在外面——去找主任再要，但那會寫進紀錄。 */
  budget: { credits: 30, label: '調閱與檢驗額度', topup: 8 },

  /* ── 可能的答案。每一組裡只有一個站得住，其他的要被結果排除掉。 ── */
  hypotheses: {
    a_infused:  { family: 'denom',   text: '那個八成算的是已經接受輸注的人' },
    a_enrolled: { family: 'denom',   text: '那個八成算的是所有報名的人' },
    a_sub:      { family: 'denom',   text: '那個八成來自一個特別有利的次族群' },

    b_antigen:  { family: 'relapse', text: '癌細胞把 CAR-T 要認的那個記號換掉了' },
    b_expand:   { family: 'relapse', text: '輸進去的細胞擴增得不夠多' },
    b_persist:  { family: 'relapse', text: '細胞沒有在體內留下來' },
    b_quality:  { family: 'relapse', text: '病人自己的 T 細胞品質太差，做不出有效的產品' },

    c_crs:      { family: 'prepare', text: '輸注後頭幾週的高燒與循環不穩，可能要住加護病房' },
    c_neuro:    { family: 'prepare', text: '留下來的長期神經損傷' },
    c_infect:   { family: 'prepare', text: '緊接著就會來的嚴重感染' },
    c_mild:     { family: 'prepare', text: '大多很輕微，不必特別準備' }
  },
  families: {
    denom:   { truth: 'a_infused', ask: '報紙上那個八成，在回答誰？' },
    relapse: { truth: 'b_antigen', ask: '如果宇翔打了以後又復發，最可能是什麼？' },
    prepare: { truth: 'c_crs',     ask: '輸注後頭幾週，鄭先生最該準備什麼？' }
  },

  /* ── 可以調到手上的檢體與資料 ── */
  samples: [
    { id: 's_yu_marrow', name: '宇翔初診的骨髓抽吸', what: 'cells', cost: 1,
      note: '確診那天留下來的，細胞還是活的。' },
    { id: 's_yu_blood', name: '宇翔現在的周邊血', what: 'cells', cost: 1,
      note: '這個星期抽的。' },
    { id: 's_enrolled', name: '試驗全部報名者的紀錄', what: 'records', cost: 1,
      note: '從簽同意書那一刻算起的每一個人。' },
    { id: 's_infused', name: '試驗已輸注者的紀錄', what: 'records', cost: 1,
      note: '真的把細胞打進去的那一群。' },
    { id: 's_relapse', name: '試驗復發者的檢體庫', what: 'banked', cost: 2,
      note: '復發當時留下來的檢體，有些病人連初診那一管也還在。' },
    { id: 's_kinetics', name: '試驗的細胞動力學資料', what: 'records', cost: 1,
      note: '輸注後細胞在血裡的量，逐日記錄。' }
  ],

  /* ── 可以做的事 ── */
  assays: [
    { id: 'a_flow', name: '流式細胞分析（CD19）', needs: ['cells', 'banked'], cost: 3,
      note: '看細胞表面還有沒有那個記號。', blank: '這個方法要活的或凍存的細胞。' },
    { id: 'a_rate', name: '算緩解率', needs: ['records'], cost: 2,
      note: '分子是誰、分母是誰，由你決定。', blank: '這要有一份名單才算得出來。' },
    { id: 'a_ci', name: '算信賴區間', needs: ['records'], cost: 1,
      note: '一個比例有多穩。', blank: '這要有一份名單才算得出來。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級、什麼時候。', blank: '這要有追蹤紀錄。' },
    { id: 'a_kinetics', name: '擴增量與時間', needs: ['records'], cost: 2,
      note: '細胞在血裡長到多少、花多久。', blank: '這要有逐日的血中數據。' },
    { id: 'a_persist', name: '細胞存留時間', needs: ['records'], cost: 2,
      note: '打進去的細胞留了多久。', blank: '這要有逐日的血中數據。' },
    { id: 'a_bcell', name: 'B 細胞與免疫球蛋白', needs: ['records'], cost: 2,
      note: '正常 B 細胞還在不在，怎麼處理。', blank: '這要有追蹤紀錄。' },
    { id: 'a_dose', name: '劑量與反應的關係', needs: ['records'], cost: 2,
      note: '打多一點，結果會不會好一點。', blank: '這要有每個人的劑量紀錄。' },
    { id: 'a_karyo', name: '染色體與高風險基因', needs: ['cells'], cost: 3,
      note: '這個病人屬於哪一類。', blank: '這個方法要活的細胞。' }
  ],

  /* ── 跟什麼比 ── */
  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_timepoint', name: '初診對復發', note: '同一批病人，兩個時間點。' },
    { id: 'c_response', name: '有反應對無反應', note: '把結果不同的兩群分開看。' },
    { id: 'c_denom', name: '已輸注對全部報名', note: '換一個分母，看同一件事。' },
    { id: 'c_sub', name: '次族群之間', note: '有無移植、基因風險、唐氏症。' },
    { id: 'c_window', name: '八週內對八週後', note: '把時間切開看。' },
    { id: 'c_grade', name: '依嚴重度分級', note: '同一類事件，分級看。' }
  ],

  /* ── 做得出來的結果。沒有列在這裡的組合，引擎會回一個誠實的非結果。
        `rules` 是這個結果排除掉的可能；空的就是做了也分不開任何東西。
        `quote` 是支持那些數字的原文句子。 ── */
  runs: [
    { sample: 's_infused', assay: 'a_rate', arm: 'c_none',
      shows: '75 位接受輸注的病人裡，三個月內有 61 位達到緩解，也就是 81%。',
      rules: ['a_enrolled'], supports: ['a_infused'],
      quote: 'For this planned analysis, 75 patients received an infusion of tisagenlecleucel and could be evaluated for efficacy. The overall remission rate within 3 months was 81%.' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_denom',
      shows: '同一批人，分母換成全部 92 位報名者：緩解率 66%。',
      rules: ['a_enrolled'], supports: ['a_infused'],
      quote: 'In an intention-to-treat analysis of the full enrolled population (92 patients), which included patients who discontinued participation in the study before tisagenlecleucel infusion, the overall remission rate was 66% (95% CI, 56 to 76).' },

    { sample: 's_infused', assay: 'a_rate', arm: 'c_sub',
      shows: '依有無做過移植、有無高風險基因、有無唐氏症分組，緩解率落在 79% 到 83% 之間。',
      rules: ['a_sub'], supports: ['a_infused'],
      quote: 'In subgroup analyses that included patients with or without previous transplantation, with high-risk genomic lesions, or with Down’s syndrome, the overall remission rate ranged from 79% to 83%.' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_none',
      shows: '92 個人報名。沒有別的欄位。',
      rules: [], supports: [],
      why: '人數本身沒有說那個八成是用誰當分母算的。',
      quote: 'In an intention-to-treat analysis of the full enrolled population (92 patients)' },

    { sample: 's_enrolled', assay: 'a_ci', arm: 'c_denom',
      shows: '以全部報名者為分母的那個比例，95% 信賴區間是 56% 到 76%。',
      rules: [], supports: [],
      why: '區間說的是這個數字有多穩，不是它在回答誰。',
      quote: 'the overall remission rate was 66% (95% CI, 56 to 76)' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_none',
      shows: '復發當時的檢體上，CD19 是陰性的。',
      rules: [], supports: [],
      why: '只有復發這一個時間點，看不出那個記號是本來就沒有，還是後來掉的。' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_timepoint',
      shows: '同一批病人，初診時 CD19 是陽性的；復發時驗過 CD19 的 16 位裡，15 位已經是陰性（其中 3 位還混著帶 CD19 的細胞），只有 1 位仍然是陽性。',
      rules: ['b_quality'], supports: ['b_antigen'],
      quote: 'Characterization of CD19 status at the time of relapse showed that 1 patient had a CD19+ recurrence and 15 patients had CD19− (3 with concomitant CD19+ blasts); 6 patients had unknown CD19 status.' },

    { sample: 's_kinetics', assay: 'a_kinetics', arm: 'c_response',
      shows: '有反應的人血中擴增量（AUC0–28d）315,000，沒有反應的 301,000。達到最高點的中位時間 10 天對 20 天，不過無反應那一組只有 6 個人，有反應的有 60 個。',
      rules: ['b_expand'], supports: [],
      quote: 'Among the 60 patients with a response at day 28 who could be evaluated for cellular kinetics, the median time to maximum expansion (Tmax) was 10 days (range, 5.7 to 28), whereas 6 patients with no response had a Tmax of 20 days (range, 13 to 63)… Expansion, measured as the geometric mean of the area under the concentration–time curve in peripheral blood from time 0 to day 28… was 315,000 in patients with a response and 301,000 in those without a response.' },

    { sample: 's_infused', assay: 'a_dose', arm: 'c_response',
      shows: '輸進去的劑量在不同病人之間差到 27 倍，可是劑量和細胞在體內擴增的程度之間看不出關係（r² < 0.001）。',
      rules: ['b_expand'], supports: [],
      quote: 'Despite a 27-fold range in the dose of tisagenlecleucel administered, no relationship between dose and expansion was observed (r2<0.001).' },

    { sample: 's_infused', assay: 'a_persist', arm: 'c_none',
      shows: '同一份追蹤紀錄裡也查得到：細胞留在血裡的中位時間 168 天，最短 20 天，最長 617 天。',
      rules: ['b_persist'], supports: [],
      quote: 'The median duration of persistence of tisagenlecleucel in blood was 168 days (range, 20 to 617 days; 60 patients) at data cutoff.' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_none',
      shows: '細胞留在血裡的中位時間是 168 天，最短 20 天，最長 617 天，算了 60 個人。',
      rules: ['b_persist'], supports: [],
      quote: 'The median duration of persistence of tisagenlecleucel in blood was 168 days (range, 20 to 617 days; 60 patients) at data cutoff.' },

    { sample: 's_kinetics', assay: 'a_kinetics', arm: 'c_none',
      shows: '可評估的病人裡，細胞達到最高擴增的中位時間是 10 天。',
      rules: [], supports: [],
      why: '只有一組的中位數，沒有可以對照的另一組，分不開任何一種解釋。',
      quote: 'the median time to maximum expansion (Tmax) was 10 days (range, 5.7 to 28)' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_none',
      shows: '77% 出現細胞激素釋放症候群，第三級 21%、第四級 25%。75 人裡有 35 人因此轉進加護病房，中位住 7 天；最早的一位在輸注後第 3 天。',
      rules: ['c_mild'], supports: ['c_crs'],
      quote: 'The cytokine release syndrome occurred in 58 of 75 patients (77%); the median time to onset was 3 days (range, 1 to 22), and the median duration was 8 days (range, 1 to 36). A total of 35 of 75 patients (47%) were admitted to the intensive care unit (ICU) for management of the cytokine release syndrome, with a median stay of 7 days.' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_window',
      shows: '輸注後八週內，75 人裡有 52 人（69%）出現第三或第四級與治療相關的不良事件；八週到一年之間，在還追蹤得到的 70 人裡降到 17%。重的事情集中在前面那一段。',
      rules: ['c_mild'], supports: ['c_crs'],
      quote: 'Within 8 weeks after infusion, 52 of 75 patients (69%) had a grade 3 or 4 tisagenlecleucel-related adverse event; during the period from 8 weeks to 1 year after infusion, the incidence decreased to 12 of the 70 patients for whom follow-up data were available (17%).' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_grade',
      shows: '神經方面的事件有 40% 的病人出現過；第三級 10 位（13%），沒有第四級，也沒有腦水腫。有緩解的第三級神經事件，一半在 10 天內收掉。',
      rules: ['c_neuro'], supports: [],
      quote: 'Neurologic events occurred in 40% of patients and were managed with supportive care. Ten patients (13%) had grade 3 neurologic events; no grade 4 events or cerebral edema were reported. Among grade 3 neurologic episodes that resolved, 50% resolved within 10 days.' },

    { sample: 's_infused', assay: 'a_bcell', arm: 'c_none',
      shows: '有反應的病人全部出現 B 細胞缺乏，六個月時仍然缺乏的機率是 83%；多數人照各地做法每個月補充免疫球蛋白。',
      rules: ['c_infect'], supports: [],
      quote: 'All patients with a response to treatment had B-cell aplasia, and most patients in the study received immunoglobulin replacement in accordance with local practice… The probability of maintenance of B-cell aplasia at 6 months after infusion was 83%.' },

    { sample: 's_infused', assay: 'a_ci', arm: 'c_none',
      shows: '已輸注者那個比例的 95% 信賴區間是 71% 到 89%。',
      rules: [], supports: [],
      why: '這同樣只說那個數字有多穩，不說它在回答誰。',
      quote: 'The overall remission rate within 3 months was 81% (95% CI, 71 to 89)' },

    { sample: 's_yu_marrow', assay: 'a_flow', arm: 'c_none',
      shows: '宇翔初診的骨髓：白血病細胞帶著 CD19。',
      rules: [], supports: [],
      why: '這表示他符合收案條件，但對你要回答的三件事都沒有幫助。' },

    { sample: 's_yu_marrow', assay: 'a_karyo', arm: 'c_none',
      shows: '宇翔帶一個屬於高風險那一類的基因重排。',
      rules: [], supports: [],
      why: '知道他屬於哪一類，還不知道那一類的結果如何。' },

    { sample: 's_yu_blood', assay: 'a_flow', arm: 'c_none',
      shows: '宇翔這星期的周邊血裡看不到白血病細胞。',
      rules: [], supports: [],
      why: '一個時間點的血，說不了試驗那一群人的事。' },

    { sample: 's_infused', assay: 'a_kinetics', arm: 'c_none',
      shows: '已輸注者的血中擴增量中位數在報告裡，沒有分組。',
      rules: [], supports: [],
      why: '沒有把有反應和沒反應的人分開，這個數字分不開任何一種解釋。' }
  ],

  /* ── 房間裡看得到的東西。它們給你方向，不給你證據。 ── */
  items: [
    { id: 'poster', name: '走廊上的衛教海報', at: [-5.7, -6.0], is: 'poster',
      art: { kind: 'big', eyebrow: '衛教', big: '81%', cap: '整體緩解率', fine: '75 位接受輸注的病人' },
      look: '最大的一行寫著「整體緩解率 81%」，下面一行小字：「75 位接受輸注的病人」。鄭先生讀的那份報紙只印了上面那一行。',
      opens: { samples: ['s_infused', 's_enrolled'], assays: ['a_rate', 'a_ci'] } },

    { id: 'chart', name: '宇翔的病歷夾', at: [-2.7, -6.0], is: 'paper',
      art: { kind: 'rows', title: '鄭宇翔', rows: [['年齡', '9 歲'], ['診斷', 'B 細胞急性淋巴性白血病'], ['狀態', '等待輸注']] },
      look: '九歲，B 細胞急性淋巴性白血病，復發過兩次。最後一頁夾著一張等待名單的影本，他的名字在上面。',
      opens: { samples: ['s_yu_marrow', 's_yu_blood'], assays: ['a_karyo'] } },

    { id: 'badge', name: '宇翔的藍色隊徽', at: [-6.9, 1.2], is: 'cloth',
      art: { kind: 'badge', ring: '#2f5f8a', gone: true },
      look: '一枚布質隊徽，中間本來該有一顆藍釦子，現在只剩線頭。布還在，記號不見了。宇翔說他要自己縫回去。',
      opens: { asks: ['q_relapse'] } },

    { id: 'ward', name: '病房走廊的白板', at: [-6.9, -2.8], is: 'chart',
      art: { kind: 'rows', title: '本週床位', rows: [['加護病房', '滿'], ['隔離病房', '2 床'], ['備註', '輸注後第 3 天入住 1 位']] },
      look: '本週床位表。加護病房那一欄寫著「滿」，備註欄有一行：「輸注後第 3 天入住 1 位」。',
      opens: { asks: ['q_prepare'], assays: ['a_bcell'] } },

    { id: 'bench', name: '檢驗室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'cyto', dense: true, tag: 'CD19', axes: ['待命'] },
      look: '螢幕上停在一張舊的流式圖。鍵盤旁邊壓著一張單子：想做什麼，自己填。',
      opens: { samples: ['s_relapse', 's_kinetics'], assays: ['a_dose'] } }
  ],

  /* ── 人。問一句扣一點額度；大多數回答給的是方向，不是證據。 ── */
  cast: [
    { id: 'dad', name: '鄭先生', role: '委託人', at: [-2.2, 4.4], body: 'work-man',
      says: {
        open: '宇翔的隊徽掉了一顆釦子，他說要自己縫回去。醫生講的那個比例，我聽了三次還是不懂。',
        mid: '你要查什麼儘管查。我只求你講我聽得懂的話。',
        done: '我懂了。我會把這幾句話記起來，明天門診再問一次。'
      },
      asks: [
        { id: 'q_news', cost: 0, q: '您在報紙上看到的，是哪一句？',
          a: '就那一句，十個有八個會好。底下還有一行小字，我沒戴眼鏡，看不清楚。' },
        { id: 'q_wait', cost: 0, q: '宇翔現在排在名單的什麼位置？',
          a: '護理師說還要等。她講得很小心，我聽得出來她在留餘地。' },
        { id: 'q_relapse', cost: 1, q: '有人跟您說過復發的事嗎？', needs: 'badge',
          a: '同病房有個孩子，打完好了一陣子，後來又回來了。我不敢問他媽媽發生什麼事。' },
        { id: 'q_prepare', cost: 1, q: '您家裡能安排幾天？', needs: 'ward',
          a: '店裡我可以關。可是我要知道是哪幾天、大概多久，不然沒辦法跟客人交代。' }
      ] },

    { id: 'nurse', name: '趙佩珊', role: '個案管理師', at: [2.6, -4.0], body: 'clinic-woman',
      says: {
        open: '你要查什麼都可以，額度在你手上。先想清楚你要分開的是哪兩種可能。',
        mid: '還有額度嗎？不夠就來找我，我帶你去跟主任講。',
        done: '這樣跟他講，他聽得懂。'
      },
      asks: [
        { id: 'q_two_books', cost: 1, q: '從報名到輸注之間，會掉人嗎？',
          a: '會。有人等不到製程做完，有人病情先走了，有人出了狀況不能打。那些人也是報名的人。',
          opens: { samples: ['s_enrolled'] } },
        { id: 'q_which_list', cost: 1, q: '報紙那個數字，是從哪一本簿子算的？',
          a: '我不會替你回答這個。兩本簿子都在，你自己調出來算一次，比我說什麼都可靠。' },
        { id: 'q_icu', cost: 1, q: '輸注後最常發生的是什麼？',
          a: '發燒。幾乎每個孩子都會。要緊的是燒起來的時候，有沒有床、團隊在不在。',
          opens: { assays: ['a_ae'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了，再給你一些。他要我問你一句：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '鍾育豪', role: '醫檢師', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '單子填清楚：檢體、方法、跟什麼比。第三欄最多人空著，然後做出一個不能用的結果。',
        mid: '下一張單子要填什麼？',
        done: '這幾張單子湊起來，說得通。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個數字自己站著，什麼都不能證明；要有另一個數字站在旁邊。' },
        { id: 'q_bank', cost: 1, q: '復發的檢體還留著嗎？',
          a: '留著。有些病人連初診那一管也還在——那種才有得比。',
          opens: { samples: ['s_relapse'] } },
        { id: 'q_kinetics', cost: 1, q: '細胞打進去以後，你們追蹤什麼？',
          a: '血裡的量，逐日量。長到多少、花多久、留多久，三件事是分開的。',
          opens: { samples: ['s_kinetics'], assays: ['a_kinetics', 'a_persist'] } },
        { id: 'q_cd19', cost: 1, q: '怎麼知道癌細胞還帶不帶那個記號？',
          a: '流式。可是你要記得調初診那一管一起看，不然你只知道現在沒有，不知道以前有沒有。',
          opens: { assays: ['a_flow'] } }
      ] }
  ],

  /* ── 交代：給鄭先生的一張說明單。每一行挑一句，然後附上你跑出來的單子。 ── */
  board: {
    title: '給鄭先生的說明單',
    mentor: 'nurse',   // 誰在你交錯的時候把話接回去
    voice: 'dad',      // 誰在你交對的時候回話
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    slots: [
      { id: 'denom', family: 'denom', label: '報紙那個八成',
        options: [
          { id: 'A', text: '算的是已經打進去的人，宇翔還在前面那一段' },
          { id: 'B', text: '算的是所有報名的人，宇翔也在裡面' },
          { id: 'C', text: '算的是一群條件特別好的人' }
        ] },
      { id: 'relapse', family: 'relapse', label: '如果以後復發',
        options: [
          { id: 'A', text: '癌細胞把那個記號換掉了' },
          { id: 'B', text: '打進去的細胞長得不夠多' },
          { id: 'C', text: '細胞沒有留在身體裡' },
          { id: 'D', text: '是宇翔自己的細胞不夠好' }
        ] },
      { id: 'prepare', family: 'prepare', label: '頭幾週要準備',
        options: [
          { id: 'A', text: '高燒與循環不穩，要有加護病房的準備' },
          { id: 'B', text: '長期的神經損傷' },
          { id: 'C', text: '緊接著就會來的嚴重感染' },
          { id: 'D', text: '不用特別準備' }
        ] }
      ],
    reply: {
      denom: '所以那八成是已經打進去的人裡面算的。宇翔還沒打，他得先過前面那一關。',
      relapse: '所以那個記號會掉。不是細胞沒用，是癌細胞換了衣服。我會這樣跟宇翔講。',
      prepare: '頭幾週。那幾天我把店關了，守在醫院。這個我做得到。'
    }
  },

  paper: {
    authors: 'Maude SL, Laetsch TW, Buechner J, et al.',
    title: 'Tisagenlecleucel in Children and Young Adults with B-Cell Lymphoblastic Leukemia',
    journal: 'N Engl J Med', year: 2018, vol: '378', pages: '439-448', pmid: '29385370',
    note: '這一關的每一個數字都出自這篇第二期全球試驗。宇翔與那枚隊徽是為教學寫的。'
  }
};
