/* T01　消失的藍色隊徽
   鄭宇翔的爸爸讀到「十個有八個會好」，要你替他把事情弄清楚，並且告訴他該怎麼辦。

   科學依據：Maude SL 等人，tisagenlecleucel 兒童與青年 B 細胞急性淋巴性白血病第二期
   全球試驗（N Engl J Med 2018;378:439-448，PMID 29385370）。全文已讀。每一個帶數字的
   結果都註明論文的哪一段（`where`）。宇翔、鄭先生、佩珊、育豪與那枚隊徽是為教學而寫。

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
  budget: { credits: 76, label: '調閱與檢驗額度', topup: 12 },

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
    c_mild:     { family: 'prepare', text: '大多很輕微，不必特別準備' },

    e_mix:      { family: 'escape',  text: '不是一個機制，是幾件事湊在一起。有些檢體真的把那一段染色體丟掉了，有些完全沒有；共同點是基因還在轉錄，而少掉第二個外顯子的那種轉錄本變多了——而流式細胞儀用的那支抗體剛好認那一段' },
    e_delete:   { family: 'escape',  text: '復發的癌細胞都把那個基因丟掉了' },
    e_silence:  { family: 'escape',  text: '基因被甲基化關掉了' },
    e_anti:     { family: 'escape',  text: '是檢驗用的抗體認不到，細胞表面其實還有完整的記號' },

    d_both:     { family: 'burden',  text: '輸注前的病量同時決定毒性和長期存活；而真正關鍵的是細胞數對癌細胞數的比例，不是擴增出來的絕對量' },
    d_none:     { family: 'burden',  text: '輸注前的病量跟結果沒有關係' },
    d_persist:  { family: 'burden',  text: '關鍵是細胞能在體內留多久' },
    d_dose:     { family: 'burden',  text: '關鍵是打進去多少細胞' }
  },
  families: {
    denom:   { truth: 'a_infused', ask: '報紙上那個八成，在回答誰？' },
    relapse: { truth: 'b_antigen', ask: '如果宇翔打了以後又復發，最可能是什麼？' },
    prepare: { truth: 'c_crs',     ask: '輸注後頭幾週，鄭先生最該準備什麼？' },
    escape:  { truth: 'e_mix',     ask: '病歷上寫「失去那個記號」，背後到底發生了什麼？' },
    burden:  { truth: 'd_both',    ask: '輸注前的病量，在這個故事裡扮演什麼角色？' }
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
      note: '輸注後細胞在血裡的量，逐日記錄。' },

    { id: 's_two', name: '最早兩個孩子的檢體與病歷', what: 'cells', cost: 3,
      note: '六年前第一次把這種細胞打進人身上的那兩位；一位活到現在，一位兩個月後復發。' },
    { id: 's_thirty', name: '另一份三十位病人的追蹤紀錄', what: 'records', cost: 2,
      note: '同一家醫院，兒童和成人都有，追蹤到兩年。' },
    { id: 's_adult', name: '另一家醫院五十三位成人的紀錄', what: 'records', cost: 3,
      note: '用的受體不一樣，中位追蹤二十九個月；和宇翔那一篇同一期刊出。' },
    { id: 's_burden', name: '依輸注前病量分層的紀錄', what: 'records', cost: 2,
      note: '骨髓芽細胞比例高低分開，毒性和存活各算一次。' },
    { id: 's_pair', name: '同一位病人初診與復發的配對檢體', what: 'banked', cost: 4,
      note: '植入小鼠擴增過，量夠做定序。' },
    { id: 's_second', name: '同一位病人兩次復發的檢體', what: 'banked', cost: 3,
      note: '第一次復發後重打一次細胞又緩解，然後第二次復發。' },
    { id: 's_lines', name: '三株可以編輯的 B 細胞株', what: 'cells', cost: 3,
      note: '兩株急性淋巴性白血病、一株淋巴瘤；可以把那個基因改掉再裝回去。' }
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
    { id: 'a_persist', name: '細胞存留時間', needs: ['records', 'cells'], cost: 2,
      note: '打進去的細胞留了多久。', blank: '這要有逐日的血中數據。' },
    { id: 'a_bcell', name: 'B 細胞與免疫球蛋白', needs: ['records'], cost: 2,
      note: '正常 B 細胞還在不在，怎麼處理。', blank: '這要有追蹤紀錄。' },
    { id: 'a_dose', name: '劑量與反應的關係', needs: ['records'], cost: 2,
      note: '打多一點，結果會不會好一點。', blank: '這要有每個人的劑量紀錄。' },
    { id: 'a_karyo', name: '染色體與高風險基因', needs: ['cells'], cost: 3,
      note: '這個病人屬於哪一類。', blank: '這個方法要活的細胞。' },

    { id: 'a_wgs', name: '全基因體與外顯子定序', needs: ['cells', 'banked'], cost: 5,
      note: '看那個位置有沒有缺失、有沒有突變、是不是只在一部分細胞裡。', blank: '這個方法要細胞的核酸。' },
    { id: 'a_rnaseq', name: 'RNA 定序與剪接分析', needs: ['cells', 'banked'], cost: 4,
      note: '基因還在轉錄嗎？接出來的是哪幾個版本、各佔多少。', blank: '這個方法要細胞的 RNA。' },
    { id: 'a_methyl', name: '啟動子甲基化定序', needs: ['cells', 'banked'], cost: 3,
      note: '基因是不是被關掉了。', blank: '這個方法要細胞的 DNA。' },
    { id: 'a_blotme', name: '兩種抗體的蛋白墨點', needs: ['cells', 'banked'], cost: 3,
      note: '一支認細胞外那一段、一支認細胞內那一段。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_crispr', name: '基因編輯與重建', needs: ['cells'], cost: 5,
      note: '把那個基因改掉，再把各個版本一個一個裝回去。', blank: '這個方法要可編輯的細胞。' },
    { id: 'a_kill', name: '細胞毒殺測定', needs: ['cells'], cost: 4,
      note: '把 CAR-T 和目標細胞放在一起，數活下來幾個。', blank: '這個方法要活的目標細胞。' },
    { id: 'a_surv', name: '長期存活分析', needs: ['records'], cost: 3,
      note: '畫存活曲線，算中位數和信賴區間。', blank: '這要有長期追蹤紀錄。' },
    { id: 'a_ratio', name: '細胞量對癌細胞量的比值', needs: ['records'], cost: 3,
      note: '把擴增高峰除以輸注前的病量，再去對存活。', blank: '這要同時有病量和動力學資料。' },
    { id: 'a_toci', name: '細胞激素阻斷治療的使用與結果', needs: ['records', 'cells'], cost: 2,
      note: '誰用了、什麼時候用、用了以後細胞還長不長。', blank: '這要有治療紀錄。' }
  ],

  /* ── 跟什麼比 ── */
  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_timepoint', name: '初診對復發', note: '同一批病人，兩個時間點。' },
    { id: 'c_response', name: '有反應對無反應', note: '把結果不同的兩群分開看。' },
    { id: 'c_denom', name: '已輸注對全部報名', note: '換一個分母，看同一件事。' },
    { id: 'c_sub', name: '次族群之間', note: '有無移植、基因風險、唐氏症。' },
    { id: 'c_window', name: '八週內對八週後', note: '把時間切開看。' },
    { id: 'c_grade', name: '依嚴重度分級', note: '同一類事件，分級看。' },

    { id: 'c_two', name: '兩次復發各看一次', note: '同一位病人，第一次和第二次分開。' },
    { id: 'c_iso', name: '依轉錄本版本分開', note: '完整的、少第二個外顯子的、少中段那兩個的，各一組。' },
    { id: 'c_epitope', name: '兩種抗體各做一次', note: '認細胞外那一段的，和認細胞內那一段的。' },
    { id: 'c_burden', name: '依輸注前病量高低分開', note: '骨髓芽細胞多的一群和少的一群。' },
    { id: 'c_center', name: '兩家醫院兩種受體分開比', note: '共刺激區不一樣的兩個產品。' }
  ],

  /* ── 做得出來的結果。沒有列在這裡的組合，引擎會回一個誠實的非結果。
        `rules` 是這個結果排除掉的可能；空的就是做了也分不開任何東西。
        `where` 指出那些數字在論文的哪一段，學生看得到。 ── */
  runs: [
    { sample: 's_infused', assay: 'a_rate', arm: 'c_none',
      shows: '75 位接受輸注的病人裡，三個月內有 61 位達到緩解，也就是 81%。',
      rules: ['a_enrolled'], supports: ['a_infused'],
      src: 'A', where: 'Results — Efficacy' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_denom',
      shows: '同一批人，分母換成全部 92 位報名者：緩解率 66%。',
      rules: ['a_enrolled'], supports: ['a_infused'],
      src: 'A', where: 'Results — Efficacy（意向治療分析）' },

    { sample: 's_infused', assay: 'a_rate', arm: 'c_sub',
      shows: '依有無做過移植、有無高風險基因、有無唐氏症分組，緩解率落在 79% 到 83% 之間。',
      rules: ['a_sub'], supports: ['a_infused'],
      src: 'A', where: 'Results — Efficacy（次群分析）' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_none',
      shows: '92 個人報名。沒有別的欄位。',
      rules: [], supports: [],
      why: '人數本身沒有說那個八成是用誰當分母算的。',
      src: 'A', where: 'Results — Efficacy（意向治療分析）' },

    { sample: 's_enrolled', assay: 'a_ci', arm: 'c_denom',
      shows: '以全部報名者為分母的那個比例，95% 信賴區間是 56% 到 76%。',
      rules: [], supports: [],
      why: '區間說的是這個數字有多穩，不是它在回答誰。',
      src: 'A', where: 'Results — Efficacy（意向治療分析）' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_none',
      shows: '復發當時的檢體上，CD19 是陰性的。',
      rules: [], supports: [],
      why: '只有復發這一個時間點，看不出那個記號是本來就沒有，還是後來掉的。' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_timepoint',
      shows: '同一批病人，初診時 CD19 是陽性的；復發時驗過 CD19 的 16 位裡，15 位已經是陰性（其中 3 位還混著帶 CD19 的細胞），只有 1 位仍然是陽性。',
      rules: ['b_quality'], supports: ['b_antigen'],
      src: 'A', where: 'Results — Relapse（復發時的 CD19 狀態）' },

    { sample: 's_kinetics', assay: 'a_kinetics', arm: 'c_response',
      shows: '有反應的人血中擴增量（AUC0–28d）315,000，沒有反應的 301,000。達到最高點的中位時間 10 天對 20 天，不過無反應那一組只有 6 個人，有反應的有 60 個。',
      rules: ['b_expand'], supports: [],
      src: 'A', where: 'Results — Cellular Kinetics' },

    { sample: 's_infused', assay: 'a_dose', arm: 'c_response',
      shows: '輸進去的劑量在不同病人之間差到 27 倍，可是劑量和細胞在體內擴增的程度之間看不出關係（r² < 0.001）。',
      rules: ['b_expand'], supports: [],
      src: 'A', where: 'Results — Cellular Kinetics（劑量與擴增）' },

    { sample: 's_infused', assay: 'a_persist', arm: 'c_none',
      shows: '同一份追蹤紀錄裡也查得到：細胞留在血裡的中位時間 168 天，最短 20 天，最長 617 天。',
      rules: ['b_persist'], supports: [],
      src: 'A', where: 'Results — Cellular Kinetics（持續時間）' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_none',
      shows: '細胞留在血裡的中位時間是 168 天，最短 20 天，最長 617 天，算了 60 個人。',
      rules: ['b_persist'], supports: [],
      src: 'A', where: 'Results — Cellular Kinetics（持續時間）' },

    { sample: 's_kinetics', assay: 'a_kinetics', arm: 'c_none',
      shows: '可評估的病人裡，細胞達到最高擴增的中位時間是 10 天。',
      rules: [], supports: [],
      why: '只有一組的中位數，沒有可以對照的另一組，分不開任何一種解釋。',
      src: 'A', where: 'Results — Cellular Kinetics（Tmax）' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_none',
      shows: '77% 出現細胞激素釋放症候群，第三級 21%、第四級 25%。75 人裡有 35 人因此轉進加護病房，中位住 7 天；最早的一位在輸注後第 3 天。',
      rules: ['c_mild'], supports: ['c_crs'],
      src: 'A', where: 'Results — Safety（細胞激素釋放症候群）' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_window',
      shows: '輸注後八週內，75 人裡有 52 人（69%）出現第三或第四級與治療相關的不良事件；八週到一年之間，在還追蹤得到的 70 人裡降到 17%。重的事情集中在前面那一段。',
      rules: ['c_mild'], supports: ['c_crs'],
      src: 'A', where: 'Results — Safety（輸注後八週內）' },

    { sample: 's_infused', assay: 'a_ae', arm: 'c_grade',
      shows: '神經方面的事件有 40% 的病人出現過；第三級 10 位（13%），沒有第四級，也沒有腦水腫。有緩解的第三級神經事件，一半在 10 天內收掉。',
      rules: ['c_neuro'], supports: [],
      src: 'A', where: 'Results — Safety（神經學事件）' },

    { sample: 's_infused', assay: 'a_bcell', arm: 'c_none',
      shows: '有反應的病人全部出現 B 細胞缺乏，六個月時仍然缺乏的機率是 83%；多數人照各地做法每個月補充免疫球蛋白。',
      rules: ['c_infect'], supports: [],
      src: 'A', where: 'Results — Efficacy（B 細胞再生不良）' },

    { sample: 's_infused', assay: 'a_ci', arm: 'c_none',
      shows: '已輸注者那個比例的 95% 信賴區間是 71% 到 89%。',
      rules: [], supports: [],
      why: '這同樣只說那個數字有多穩，不說它在回答誰。',
      src: 'A', where: 'Results — Efficacy（三個月內緩解率）' },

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
      why: '沒有把有反應和沒反應的人分開，這個數字分不開任何一種解釋。' },

    /* ── 最早那兩個孩子 ── */
    { sample: 's_two', assay: 'a_flow', arm: 'c_timepoint',
      shows: '第一次把這種細胞打進人身上的是兩個女孩。第二位那一位，輸注前一天的骨髓已經被癌細胞填滿，而流式細胞儀上那個記號的強度本來就不均勻——有些細胞很亮、有些很淡。她兩個月後復發，復發的癌細胞完全不表現那個記號。同一組人也指出，在成人的慢性淋巴性白血病裡用同一種細胞，他們沒有看到這種失去記號的復發。',
      rules: [], supports: ['e_mix', 'b_antigen'],
      src: 'B', where: 'Case Reports — Her bone marrow on the day before CTL019 infusion' },

    { sample: 's_two', assay: 'a_toci', arm: 'c_none',
      shows: '兩個孩子的過程完全不一樣。第一位第四天高燒、第五天轉進兒科加護病房，接著呼吸和循環都撐不住，要靠呼吸器和升壓藥；用兩種藥把細胞激素阻斷下來之後逆轉了，而且沒有妨礙細胞擴增、也沒有降低抗癌效果。第二位第六天發燒，沒有心肺的問題，沒有用類固醇也沒有用阻斷藥，肌肉痠痛和兩天的意識混亂自己退掉。',
      rules: [], supports: [],
      why: '兩個人，兩種完全不同的過程。這一張最能安慰鄭先生——那個高燒有藥可解。可是兩個人算不出比例，而比例才是他真正要的。',
      src: 'B', where: 'Case Reports — cytokine blockade with etanercept and tocilizumab' },

    { sample: 's_two', assay: 'a_persist', arm: 'c_none',
      shows: '兩個孩子的腦脊髓液裡都驗到很高量的改造細胞，而且在那裡留了至少六個月。兩人都出現正常 B 細胞消失。第一位的深度定序顯示惡性 B 細胞持續下降了五個對數級。',
      rules: [], supports: [],
      why: '細胞進得了中樞神經，這件事後來很重要。可是兩個孩子的資料不回答分母、不回答復發機制，也不回答病量。',
      src: 'B', where: 'Discussion — High levels of genetically modified CTL019 cells were detected in the CNS' },

    { sample: 's_two', assay: 'a_karyo', arm: 'c_none',
      shows: '兩個孩子初診的染色體都帶著多處缺失和轉位。第二位是在一次非親屬臍帶血移植之後復發的，採集那天她血裡有六成八的細胞來自捐贈者——所以雖然細胞是從她身上抽的，打回去的每一顆其實都是捐贈者的細胞，而她輸注後沒有出現移植物對抗宿主病。',
      rules: [], supports: [],
      why: '這是一個漂亮的意外：產品其實是別人的細胞，卻沒有引起排斥反應。它開啟了別的問題，不回答這一關的任何一個。',
      src: 'B', where: 'Case Reports — Sixty-eight percent of her peripheral-blood cells were of donor origin' },

    /* ── 三十位病人：留存、劑量、那場高燒 ── */
    { sample: 's_thirty', assay: 'a_ae', arm: 'c_grade',
      shows: '三十位病人全部都出現細胞激素釋放症候群，其中二十二位是輕到中度，八位（兩成七）嚴重到需要加護病房、全部都用了升壓藥。嚴重的那一群從輸注到發作的中位時間是一天，不嚴重的是四天（p 等於零點零零五）。嚴重的那一群白血球介素六、C 反應蛋白、鐵蛋白、干擾素γ和可溶性介素二受體的高峰都顯著較高。而輸注前骨髓裡癌細胞的比例，和嚴重度顯著相關（p 等於零點零零二）。',
      rules: ['c_mild'], supports: ['c_crs', 'd_both'],
      src: 'C', where: 'Results — CYTOKINE-RELEASE SYNDROME' },

    { sample: 's_thirty', assay: 'a_toci', arm: 'c_response',
      shows: '阻斷白血球介素六受體的那支抗體，讓嚴重症狀快速而明顯地好轉，而且看不出影響療效：所有用過它的病人細胞都大量擴增、都達到完全緩解、細胞也都繼續留在體內。作者把它限制在第四級、也就是致命程度的毒性才用，理由是它理論上可能透過干擾細胞激素的回饋迴路壓低細胞擴增的高峰；能不能提前預防性使用，他們寫「還需要未來的研究」。',
      rules: [], supports: [],
      why: '這一張讓人鬆一口氣，可是它回答的是「發生了以後怎麼辦」。而且「能不能提前用」作者自己說沒有答案——不要把他們的保留讀成他們的結論。',
      src: 'C', where: 'Discussion — Tocilizumab, an interleukin-6-receptor blocking antibody' },

    { sample: 's_thirty', assay: 'a_persist', arm: 'c_center',
      shows: '另一家醫院那一群的細胞留得短很多：可測到的中位時間十四天，範圍七到一百三十八天。而這三十位病人這邊，六個月時還能測到細胞的機率是百分之六十八（區間五十到九十二），用聚合酶連鎖反應追到兩年還驗得到；緩解最久的那一位，流式細胞儀已經測不到細胞之後，正常 B 細胞還繼續消失了一年。六個月時「沒有復發且 B 細胞仍然缺乏」的機率是百分之七十三（五十七到九十四）。兩篇用的共刺激區不一樣——一篇是 4-1BB、一篇是 CD28——留存時間差了十倍以上，而初期緩解率都在八成到九成之間。',
      rules: ['d_persist'], supports: [],
      src: 'C', where: 'Results — IN VIVO EXPANSION AND PERSISTENCE OF CTL019' },

    { sample: 's_thirty', assay: 'a_dose', arm: 'c_none',
      shows: '看不出那個記號的密度或打進去的細胞數對療效或毒性有任何影響：完全緩解和嚴重的細胞激素釋放症候群，在較低的劑量上都出現過。作者同時寫下一句：這個研究沒有足夠的檢力去檢驗這些關聯。',
      rules: [], supports: [],
      why: '「沒有看到關係」和「關係不存在」是兩件事，而作者自己把這一點寫出來了。這一張是誠實的空手——它提醒你分母多小，卻不能排除任何一種可能。',
      src: 'C', where: 'Discussion — There was no discernible effect of the density of CD19 antigen or cell dose' },

    { sample: 's_thirty', assay: 'a_bcell', arm: 'c_response',
      shows: '正常 B 細胞消失可以當成「有效的細胞還在工作」的藥效指標：所有維持緩解的病人都持續沒有正常 B 細胞，而沒有一位在 B 細胞缺乏期間出現帶那個記號的復發。三十位全部需要免疫球蛋白補充，沒有出現嚴重感染併發症，只有支氣管炎、中耳炎、沙門氏菌感染和反覆泌尿道感染各一到兩位。',
      rules: ['c_infect'], supports: ['c_crs'],
      src: 'C', where: 'Results — B-Cell Aplasia / Fig. 3 legend' },

    /* ── 另一家醫院，同一期刊出 ── */
    { sample: 's_adult', assay: 'a_rate', arm: 'c_denom',
      shows: '另一家醫院收了八十三位成人，七十八位採集了細胞，十一位從來沒有進入製造（死亡或改用其他治療），十三位做好了卻沒有打進去（兩位製造失敗，十一位因為感染、改治療或死亡），最後五十三位接受輸注。協議規定的劑量在六十七位裡成功做出六十五位，成功率百分之九十七。以輸注的五十三位為分母，完全緩解四十四位（百分之八十三，區間七十到九十二）；骨髓檢體足夠判定微量殘存疾病的四十八位裡，三十二位（百分之六十七）是陰性。',
      rules: ['a_enrolled'], supports: ['a_infused'],
      src: 'E', where: 'Results — PATIENTS / RESPONSE RATES' },

    { sample: 's_adult', assay: 'a_ae', arm: 'c_burden',
      shows: '那五十三位裡，任何等級的細胞激素釋放症候群有四十五位（百分之八十五），嚴重的十四位（百分之二十六）。依輸注前病量分開看：病量高的那一群嚴重比例百分之四十一（區間二十五到六十一），病量低的百分之五（零到二十五），p 等於零點零零四。神經方面的事件病量高的百分之五十九、病量低的百分之十四，p 等於零點零零二。有一位在第五天因嚴重細胞激素釋放症候群和多重器官衰竭死亡——那是在試驗依病量調整劑量之前。',
      rules: ['d_none'], supports: ['d_both', 'c_crs'],
      src: 'E', where: 'Results — TOXIC EFFECTS' },

    { sample: 's_adult', assay: 'a_surv', arm: 'c_burden',
      shows: '中位追蹤二十九個月（一到六十五）。全體的無事件存活中位數六點一個月、總存活十二點九個月。依病量分開：病量低的那一群無事件存活中位數十點六個月，病量高的五點三個月（p 等於零點零一）；總存活二十點一個月對十二點四個月（p 等於零點零二）。而病量低的那一群，細胞擴增的程度反而整體比較低。',
      rules: ['d_none', 'd_dose'], supports: ['d_both'],
      src: 'E', where: 'Results — CORRELATION BETWEEN DISEASE BURDEN AND LONG-TERM SURVIVAL' },

    { sample: 's_adult', assay: 'a_persist', arm: 'c_response',
      shows: '這一群的細胞留存時間中位數只有十四天，而無論「細胞測得到多久」或「擴增高峰有多高」，都和存活較長沒有關聯（p 等於零點二八、零點二一）。作者由此直接寫下：這個受體的留存不是長期緩解的必要條件。另外，在三十二位微量殘存疾病陰性的緩解者裡，後來去做移植的和沒做的，無事件存活和總存活都沒有差別（p 等於零點六四、零點八九）。',
      rules: ['d_persist'], supports: ['d_both'],
      src: 'E', where: 'Discussion — we did not find a significant correlation between the persistence of CAR T cells and survival' },

    { sample: 's_adult', assay: 'a_ratio', arm: 'c_burden',
      shows: '把擴增高峰除以輸注前的病量，這個比值和無事件存活與總存活都顯著相關，而且比「擴增的絕對量」或「病量」單獨拿來預測長期存活都更準。作者由此提出：有效的細胞對癌細胞比例，在病量低的人身上更容易達到，即使他們擴增出來的細胞比較少。這也解釋了為什麼病量低的人可以有長期存活的好處，卻不必付出嚴重的短期毒性。',
      rules: ['d_dose'], supports: ['d_both'],
      src: 'E', where: 'Discussion — When we examined the ratio of peak CAR T-cell expansion to baseline tumor burden' },

    { sample: 's_adult', assay: 'a_dose', arm: 'c_none',
      shows: '劑量、費城染色體狀態和前置化療方案，和總存活都沒有關聯（p 等於零點六五、零點九五、零點一三）。完全緩解率也不隨過去是否移植、過去治療次數、前置化療、年齡或劑量而不同。',
      rules: ['d_dose'], supports: [],
      src: 'E', where: 'Results — The CAR T-cell dose, Ph-positive status, and conditioning chemotherapy regimen were not associated with overall survival' },

    { sample: 's_burden', assay: 'a_rate', arm: 'c_sub',
      shows: '骨髓癌細胞達到或超過一半的十六位裡，十一位達到完全緩解。緩解率的信賴區間看起來和病量、以及費城染色體狀態有關，可是兩者都沒有達到顯著。',
      rules: [], supports: [],
      why: '看起來像「病量高的人緩解率也低」，可是作者寫得很清楚：沒有達到顯著。十六個人裡十一個，這個分母撐不起結論。長期存活那一張才撐得起。',
      src: 'E', where: 'Results — Confidence intervals for the differential response rates suggest an association with disease burden' },

    /* ── 那個記號到哪裡去了 ── */
    { sample: 's_pair', assay: 'a_wgs', arm: 'c_timepoint',
      shows: '一位病人初診與復發的配對檢體：全基因體定序在那個基因的位置找不到任何拷貝數變化、也沒有局部缺失。同一份研究裡另外兩位就完全不同——一位第十六號染色體從 p13.11 到 p11.1 有一段很大的半合子缺失，把整個基因涵蓋在裡面；另一位整條第十六號染色體都不見了，剩下那一條在第二個外顯子上帶著移碼突變。在第一位身上找到的兩個移碼突變，各自都只在不到一半的癌細胞裡。',
      rules: ['e_delete'], supports: ['e_mix'],
      src: 'D', where: 'Results — we observed no copy-number variations or focal deletions in the CD19 locus' },

    { sample: 's_pair', assay: 'a_methyl', arm: 'c_timepoint',
      shows: '亞硫酸氫鹽定序顯示，兩組配對檢體的啟動子和強化子區域，甲基化都沒有增加。控制那個基因轉錄的主要因子，表現量也沒有一致的下降。',
      rules: ['e_silence'], supports: ['e_mix'],
      src: 'D', where: 'Results — we first showed that there was no increase in methylation of CD19 promoter or enhancer elements' },

    { sample: 's_pair', assay: 'a_rnaseq', arm: 'c_timepoint',
      shows: 'RNA 定序確認復發的癌細胞還在轉錄那個基因，而轉錄量只下降兩到三倍——看用哪一組引子。把讀序比對到各個外顯子之後更清楚：初診的檢體裡第四個外顯子一律接到第五個，而復發的檢體裡有兩成五到三成的轉錄本把中間那兩個跳掉，第四個直接接到第七個；跨過第一與第二、第二與第三這兩個接點的讀序也變少了。用只認「第一接第三」的引子定量，復發檢體裡跳過第二個外顯子的比例急遽上升。',
      rules: ['e_silence'], supports: ['e_mix'],
      src: 'D', where: 'Results — Alternatively Spliced CD19 mRNA Variants Accumulate in Post-CART-19 Relapses' },

    { sample: 's_second', assay: 'a_rnaseq', arm: 'c_two',
      shows: '同一位病人兩次復發。第一次復發時癌細胞還帶著那個記號，原因是改造細胞自己不見了——重打一次細胞，病人又緩解了。第二次復發才失去那個記號，而且病情快速惡化。定序發現第二個外顯子裡插進了三個密碼子：第一次復發時用 RNA 定序只驗到極低的比例，第二次復發時已經變成整個族群都帶著它。',
      rules: ['e_silence', 'b_expand'], supports: ['e_mix', 'b_antigen'],
      src: 'D', where: 'Results — we identified the insertion of 3 codons in exon 2' },

    { sample: 's_lines', assay: 'a_crispr', arm: 'c_iso',
      shows: '用基因編輯在三株細胞的第二個外顯子上製造移碼突變——兩株急性淋巴性白血病、一株淋巴瘤。三株全部做出一個很大的蛋白，大小正好等於「跳過第二個外顯子」的那個版本，即使突變下游明明有終止密碼子。用接點特異引子定量，確認 RNA 上真的跳過了那一段。換句話說，原本應該讓蛋白做不出來的移碼突變，被跳過那個外顯子的剪接蓋過去了。',
      rules: [], supports: ['e_mix'],
      src: 'D', where: 'Results — frameshifts resulted in expression of a large CD19 protein isoform consistent in size with exon 2 skipping' },

    { sample: 's_lines', assay: 'a_blotme', arm: 'c_epitope',
      shows: '一支認細胞外那一段、一支認細胞內那一段，兩支抗體都驗得到那些截短的版本——復發檢體的特徵不是蛋白不見了，而是「完整版本」不見了。少掉第二個外顯子的那個版本，在測試過的每一株人類 B 細胞裡都驗得到，而它的 RNA 和完整版本一樣穩定。去醣基化處理之後它也變小，表示它確實有醣化、確實有一部分送上細胞膜。',
      rules: ['e_anti'], supports: ['e_mix'],
      src: 'D', where: 'Results — The expected truncated variants were readily detectable in leukemia cell lysates' },

    { sample: 's_lines', assay: 'a_kill', arm: 'c_iso',
      shows: '把 CAR-T 和三種版本的細胞放在一起：只有表現完整版本的那一組被殺掉，表現「少第二個外顯子」那個版本的細胞完全活著。共軛焦顯微鏡和胰蛋白酶切割都指向同一件事——完整版本幾乎全部在細胞膜上、被胰蛋白酶切掉，而那個截短版本大部分留在細胞質，只有一成多在膜上。流式細胞儀用的那支抗體也認不到它。',
      rules: ['e_anti'], supports: ['e_mix'],
      src: 'D', where: 'Results — when exposed to CART-19, only the full-length CD19 cultures were killed' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_pair', assay: 'a_flow', arm: 'c_epitope',
      shows: '配對檢體在小鼠身上長得起來，染色也染得出來：初診那一管是陽性，復發那一管用臨床在用的那支抗體是陰性。',
      rules: [], supports: [],
      why: '這正是病歷上寫「失去記號」的那一行。要知道那一行背後發生了什麼，得去看基因、轉錄本和蛋白，不是再染一次。' },

    { sample: 's_second', assay: 'a_methyl', arm: 'c_two',
      shows: '兩次復發的啟動子甲基化都沒有增加。',
      rules: [], supports: [],
      why: '這和另一位病人的結果一致——而甲基化那件事已經被那一張排除掉了。同一個答案做第二次，不會多排除任何東西。',
      src: 'D', where: 'Results — no increase in methylation' },

    { sample: 's_lines', assay: 'a_rnaseq', arm: 'c_none',
      shows: '沒有編輯過的細胞株，剪接圖譜看起來就是正常的：完整版本佔絕大多數，少第二個外顯子的那個版本在每一株裡都有一點。',
      rules: [], supports: [],
      why: '這一張其實很關鍵，可是關鍵的地方不在這裡：那個版本本來就存在，不是復發時憑空長出來的。要證明它在復發時被選出來，得拿同一位病人的配對檢體比。' },

    { sample: 's_lines', assay: 'a_blotme', arm: 'c_none',
      shows: '不把版本分開的話，墨點上就是一條混在一起的訊號。',
      rules: [], supports: [],
      why: '這個實驗的全部意義在於把完整的和截短的分開比。不分開等於把它要說的話刪掉。' },

    { sample: 's_burden', assay: 'a_surv', arm: 'c_none',
      shows: '不分組的話，存活曲線就是全體那一條：無事件存活中位數六點一個月、總存活十二點九個月。',
      rules: [], supports: [],
      why: '這一關要的是兩群人的差別，而全體那一條把差別平均掉了。第三欄要填「依輸注前病量高低分開」。',
      src: 'E', where: 'Results — LONG-TERM SURVIVAL' },

    { sample: 's_adult', assay: 'a_ratio', arm: 'c_none',
      shows: '不分組的話，那個比值只是一個中位數。',
      rules: [], supports: [],
      why: '這個比值的意義完全在於「高的一群和低的一群結果不同」。不分組等於把它要說的話刪掉。' }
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
      opens: { samples: ['s_relapse', 's_kinetics'], assays: ['a_dose'] } },

    { id: 'firsttwo', name: '護理站抽屜裡兩張舊照片', at: [2.6, -6.0], is: 'card',
      art: { kind: 'quote', title: '六年前，兩個女孩', lines: ['一位進了加護病房，活到現在', '一位自己退燒，兩個月後復發'], pencil: true },
      look: '兩張褪色的拍立得夾在一本舊病歷裡。佩珊說：「這種細胞第一次打進人身上，就是這兩個孩子。一個差點走了又救回來，一個燒都沒燒得厲害，卻先復發。」',
      opens: { samples: ['s_two', 's_thirty'], assays: ['a_toci'], arms: ['c_center'] } },

    { id: 'twotables', name: '牆上並排貼著的兩張曲線', at: [2.6, -2.6], is: 'chart',
      art: { kind: 'forest', rows: [['病量低　無事件存活', 10.6, 5.9, 20.1], ['病量高　無事件存活', 5.3, 3.0, 9.0], ['病量低　總存活', 20.1, 8.7, 26.0], ['病量高　總存活', 12.4, 5.9, 20.7] ] },
      look: '兩張存活曲線並排貼著，字跡不是這家醫院的。佩珊說：「另一家醫院，同一期刊出。他們的受體不一樣，細胞只留十四天——可是他們問了一個我們沒問的問題。」',
      opens: { samples: ['s_adult', 's_burden'], assays: ['a_surv', 'a_ratio'], arms: ['c_burden'] } },

    { id: 'frozenbox', name: '檢體庫角落那個貼了兩張標籤的凍存盒', at: [-2.6, -6.0], is: 'cloth',
      art: { kind: 'funnel',
             steps: [['病歷上寫的', 1], ['基因還在', 1], ['還在轉錄', 1], ['少了第二個外顯子', 0.3]],
             mid: [['完整的那個版本', '不見了'], ['跳過第二段的版本', '變多了'] ], hidden: true },
      look: '一個凍存盒上貼了兩張標籤，同一個病歷號、兩個日期。育豪壓低聲音：「初診那一管和復發那一管。報告寫失去記號——可是我把那一管拿去定序過，基因還在。」',
      opens: { samples: ['s_pair', 's_second', 's_lines'],
               assays: ['a_wgs', 'a_rnaseq', 'a_methyl', 'a_blotme', 'a_crispr', 'a_kill'],
               arms: ['c_two', 'c_iso', 'c_epitope'] } }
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
        ] },
      { id: 'escape', family: 'escape', label: '那個記號到哪裡去了',
        options: [
          { id: 'A', text: '不是一件事：有些檢體真的把那段染色體丟了、有些完全沒有；共同點是基因還在轉錄，而少掉第二個外顯子的那種版本變多，檢驗用的抗體剛好認那一段' },
          { id: 'B', text: '復發的癌細胞都把那個基因丟掉了' },
          { id: 'C', text: '基因被甲基化關掉了' },
          { id: 'D', text: '是抗體認不到，細胞表面其實還有完整的記號' }
        ] },
      { id: 'burden', family: 'burden', label: '輸注前的病量',
        options: [
          { id: 'A', text: '同時決定毒性和長期存活；而關鍵是細胞對癌細胞的比例，不是擴增出來的絕對量' },
          { id: 'B', text: '跟結果沒有關係' },
          { id: 'C', text: '不重要，重要的是細胞能留多久' },
          { id: 'D', text: '不重要，重要的是打進去多少細胞' }
        ] }
      ],
    reply: {
      denom: '所以那八成是已經打進去的人裡面算的。宇翔還沒打，他得先過前面那一關。',
      relapse: '所以那個記號會掉。不是細胞沒用，是癌細胞換了衣服。我會這樣跟宇翔講。',
      prepare: '頭幾週。那幾天我把店關了，守在醫院。這個我做得到。',
      escape: '所以不是同一回事。有的真的掉了那一段，有的根本沒掉——只是認那段的抗體看不見它。你把兩種都寫進去了，沒有挑好聽的那一種講。',
      burden: '先把病壓低再打。那不是等，那是準備。這句話我聽懂了，我也聽懂為什麼細胞不是打愈多愈好。'
    }
  },

  papers: [
    { key: 'A', short: 'Maude 2018', role: '主線：報紙上那個八成出自這篇全球第二期試驗——分母、復發、毒性',
      authors: 'Maude SL, Laetsch TW, Buechner J, et al.',
      title: 'Tisagenlecleucel in Children and Young Adults with B-Cell Lymphoblastic Leukemia',
      journal: 'N Engl J Med', year: 2018, vol: '378', pages: '439-448', pmid: '29385370' },
    { key: 'B', short: 'Grupp 2013', role: '最早的兩個孩子：一個靠阻斷細胞激素救回來，一個失去那個記號',
      authors: 'Grupp SA, Kalos M, Barrett D, et al.',
      title: 'Chimeric antigen receptor-modified T cells for acute lymphoid leukemia',
      journal: 'N Engl J Med', year: 2013, vol: '368', pages: '1509-1518', pmid: '23527958' },
    { key: 'C', short: 'Maude 2014', role: '三十位病人：留存兩年、B 細胞缺乏當藥效指標、劑量看不出關係',
      authors: 'Maude SL, Frey N, Shaw PA, et al.',
      title: 'Chimeric antigen receptor T cells for sustained remissions in leukemia',
      journal: 'N Engl J Med', year: 2014, vol: '371', pages: '1507-1517', pmid: '25317870' },
    { key: 'D', short: 'Sotillo 2015', role: '那個記號到哪裡去了：剪接把致命的移碼突變蓋了過去',
      authors: 'Sotillo E, Barrett DM, Black KL, et al.',
      title: 'Convergence of acquired mutations and alternative splicing of CD19 enables resistance to CART-19 immunotherapy',
      journal: 'Cancer Discov', year: 2015, vol: '5', pages: '1282-1295', pmid: '26516065' },
    { key: 'E', short: 'Park 2018', role: '和主線同一期刊出的另一家醫院：輸注前病量、細胞對癌細胞的比例，以及留存不是必要條件',
      authors: 'Park JH, Rivière I, Gonen M, et al.',
      title: 'Long-term follow-up of CD19 CAR therapy in acute lymphoblastic leukemia',
      journal: 'N Engl J Med', year: 2018, vol: '378', pages: '449-459', pmid: '29385376' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。主線和 Park 2018 是同一期背對背刊出的兩篇，用的受體不一樣：一篇的細胞留存兩年、把持續的 B 細胞缺乏當成藥效指標，另一篇的細胞中位只留十四天，並且直接寫下留存不是長期緩解的必要條件。兩篇的初期緩解率都在八成到九成。這個分歧沒有被解決，所以這一關也不替學生解決它。宇翔、鄭先生、佩珊、育豪與那枚隊徽是為教學而寫。'
};
