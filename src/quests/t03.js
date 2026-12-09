/* T03　市場磅秤的零刻度
   周秀蘭的骨髓「驗不到」了。她想知道這三個字能不能當成「好了」。

   科學依據：Munshi NC 等人，idecabtagene vicleucel 治療復發難治多發性骨髓瘤的
   KarMMa 第二期試驗（N Engl J Med 2021;384:705-716，PMID 33626253）。全文已讀。
   每一個帶數字的結果都附上原文句子。周秀蘭和那台磅秤是為教學而寫。

   這一關和 T01 刻意相反：在 T01 裡劑量和擴增看不出關係，在這裡劑量確實有關係。
   在 T01 裡復發多半是標靶掉了，在這裡標靶多半還在。同一種療法，不同的癌，答案
   不一樣——這正是學生要自己驗出來的事。 */

export default {
  id: 't03', hall: 2, door: 2,
  title: '市場磅秤的零刻度',
  subtitle: '驗不到，是不是就等於沒有了？',
  client: {
    name: '周秀蘭', is: '市場賣菜三十年的攤商，骨髓瘤治療後回診',
    asks: '醫生說我骨髓裡「驗不到」了。那我是不是好了？我那台老磅秤歸零的時候，盤子上還是有東西的。'
  },
  room: { shell: 'clinic', light: 'morning', dress: 'market' },
  budget: { credits: 30, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    l_threshold: { family: 'limit',  text: '驗不到是指在這個靈敏度以下找不到，不是沒有' },
    l_cured:     { family: 'limit',  text: '驗不到就是治好了，不會再回來' },
    l_allcr:     { family: 'limit',  text: '只要達到完全緩解，就一定驗不到' },
    l_everyone:  { family: 'limit',  text: '所有接受治療的人都驗到這個程度' },

    e_keeps:     { family: 'escape', text: '癌細胞多半還帶著那個標靶，失效另有原因' },
    e_loss:      { family: 'escape', text: '癌細胞把 BCMA 這個標靶丟掉了' },
    e_anti:      { family: 'escape', text: '病人產生抗體，把打進去的細胞中和掉了' },
    e_gone:      { family: 'escape', text: '打進去的細胞早就從體內消失了' },

    d_yes:       { family: 'dose',   text: '有差：劑量高的那一組反應比較深，也比較久' },
    d_no:        { family: 'dose',   text: '沒有差別，打多打少一樣' },
    d_worse:     { family: 'dose',   text: '劑量越高越危險，所以不該加' },
    d_safety:    { family: 'dose',   text: '劑量只影響副作用，不影響效果' }
  },
  families: {
    limit:  { truth: 'l_threshold', ask: '「驗不到」這三個字，到底在說什麼？' },
    escape: { truth: 'e_keeps',     ask: '如果病再回來，最可能是怎麼躲掉的？' },
    dose:   { truth: 'd_yes',       ask: '打多一點，結果會不會比較好？' }
  },

  samples: [
    { id: 's_enrolled', name: '試驗全部報名者的紀錄', what: 'records', cost: 1,
      note: '從採血分離那一刻算起的每一個人。' },
    { id: 's_treated', name: '試驗已輸注者的紀錄', what: 'records', cost: 1,
      note: '真的把細胞打進去的那一群。' },
    { id: 's_cr', name: '完全緩解者的骨髓抽吸', what: 'marrow', cost: 2,
      note: '達到完全緩解那一刻留下來的骨髓。' },
    { id: 's_relapse', name: '惡化當時的骨髓與血清', what: 'marrow', cost: 2,
      note: '病再起來的時候重抽的那一份。' },
    { id: 's_baseline', name: '治療前的腫瘤檢體', what: 'marrow', cost: 2,
      note: '輸注之前留下來的那一份。' },
    { id: 's_kinetics', name: '細胞動力學與抗體資料', what: 'records', cost: 1,
      note: '血裡的細胞量、存留時間、抗藥抗體，逐次記錄。' },
    { id: 's_doses', name: '三個劑量組的分組紀錄', what: 'records', cost: 1,
      note: '一百五十萬、三百萬、四百五十萬，三組分開。' }
  ],

  assays: [
    { id: 'a_ngs', name: '次世代定序測微量殘留病灶', needs: ['marrow'], cost: 3,
      note: '在很低的比例下還找不找得到癌細胞。', blank: '這個方法要骨髓檢體。' },
    { id: 'a_rate', name: '算反應率', needs: ['records'], cost: 2,
      note: '分子是誰、分母是誰，由你決定。', blank: '這要有一份名單才算得出來。' },
    { id: 'a_bcma', name: '腫瘤 BCMA 表現', needs: ['marrow'], cost: 3,
      note: '癌細胞表面還有沒有那個標靶。', blank: '這個方法要骨髓檢體。' },
    { id: 'a_sbcma', name: '血清可溶性 BCMA', needs: ['marrow', 'records'], cost: 2,
      note: '血裡漂著的那一段，跟著腫瘤量走。', blank: '這要有血清或追蹤紀錄。' },
    { id: 'a_ada', name: '抗藥抗體', needs: ['records'], cost: 2,
      note: '病人有沒有對打進去的細胞產生抗體。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_persist', name: 'CAR-T 存留時間', needs: ['records'], cost: 2,
      note: '打進去的細胞還在不在。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有追蹤紀錄。' },
    { id: 'a_depth', name: '反應深度與持續時間', needs: ['records'], cost: 2,
      note: '反應有多深，撐了多久。', blank: '這要有追蹤紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_dose', name: '依劑量分組', note: '三個劑量分開看。' },
    { id: 'c_depth', name: '依反應深度分組', note: '部分、很好的部分、完全緩解分開。' },
    { id: 'c_progress', name: '治療前對惡化時', note: '同一批病人，兩個時間點。' },
    { id: 'c_denom', name: '已輸注對全部報名', note: '換一個分母，看同一件事。' }
  ],

  runs: [
    /* ── 驗不到是什麼意思 ── */
    { sample: 's_cr', assay: 'a_ngs', arm: 'c_none',
      shows: '42 位達到完全緩解的病人裡，33 位在 10⁻⁵ 這個靈敏度下驗不到殘留病灶；其餘 9 位因為技術因素無法判讀。',
      rules: ['l_allcr'], supports: ['l_threshold'],
      quote: 'Of 42 patients with a CR or sCR, 33 (79%) also had MRD-negative status at a sensitivity level of 10−5, corresponding to 26% (95% CI, 19 to 34) of the treated population; the remaining 9 patients (21%) could not be evaluated for MRD.' },

    { sample: 's_cr', assay: 'a_ngs', arm: 'c_depth',
      shows: '把那 42 位拆開看：33 位在完全緩解前三個月內驗不到，8 位因技術問題無法判讀，1 位在那個時間窗內沒有資料。',
      rules: ['l_allcr'], supports: ['l_threshold'],
      quote: 'Of 42 patients with a CR or sCR, 33 were MRD-negative at 10−5 within a 3-month window before first having a CR or sCR, 8 could not be evaluated for MRD because of technical deficiencies, and 1 did not have values within the 3-month window before a CR or sCR.' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_denom',
      shows: '同樣是那 33 個人：放回 42 位完全緩解者裡算是 79%，放回 128 位已輸注者裡算是 26%。兩個數字，同一批人。',
      rules: ['l_everyone'], supports: ['l_threshold'],
      quote: 'Minimal residual disease (MRD)–negative status (<10−5 nucleated cells) was confirmed in 33 patients, representing 26% of all 128 patients who were treated and 79% of the 42 patients who had a complete response or better.' },

    { sample: 's_relapse', assay: 'a_sbcma', arm: 'c_progress',
      shows: '惡化的時候可以評估的 71 位病人裡，69 位（97%）血清 BCMA 回升，和帶著 BCMA 的骨髓瘤重新長起來一致。',
      rules: ['l_cured', 'e_loss'], supports: ['e_keeps'],
      quote: 'At disease progression, 69 of 71 patients (97%) had rising sBCMA levels (>40 ng per milliliter) consistent with progression of BCMA-expressing myeloma.' },

    { sample: 's_treated', assay: 'a_depth', arm: 'c_depth',
      shows: '達到完全緩解的那一群，中位無惡化存活 20.2 個月——比別人長，但不是沒有惡化。',
      rules: ['l_cured'], supports: [],
      quote: 'The Kaplan–Meier estimated median progression-free survival was 8.8 months overall (95% CI, 5.6 to 11.6), 12.1 months (95% CI, 8.8 to 12.3) at the 450×106 dose, and 20.2 months (95% CI, 12.3 to could not be estimated) in patients having a complete or stringent complete response.' },

    /* ── 病再回來的時候 ── */
    { sample: 's_relapse', assay: 'a_bcma', arm: 'c_progress',
      shows: '惡化時可以評估的 71 位裡，只有 3 位（4%）懷疑失去 BCMA。曾經有反應而又可評估的 16 位裡，15 位（94%）骨髓裡的癌細胞仍然帶著 BCMA。',
      rules: ['e_loss'], supports: ['e_keeps'],
      quote: 'Loss of tumor BCMA expression was suspected in 3 of 71 patients (4%) who could be evaluated at progression... 15 of 16 evaluated patients who had a response (94%) retained BCMA-expressing tumor cells in bone marrow.' },

    { sample: 's_kinetics', assay: 'a_ada', arm: 'c_none',
      shows: '抗藥抗體陽性的比例隨時間上升，3 個月 21%（102 人中 21 位），12 個月 65%（52 人中 34 位）。可是暴露量、反應率和無惡化存活都沒有因此改變。',
      rules: ['e_anti'], supports: [],
      quote: 'the percentage of antidrug antibody–positive patients increased over time, from 21% (21 of 102) at month 3 to 65% (34 of 52) at month 12... Antidrug antibodies had no effect on the incidence of response or of complete response or better and had no noticeable effect on progression-free survival.' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_none',
      shows: '6 個月時，49 位可評估的病人裡 29 位（59%）血中仍驗得到 CAR-T；12 個月時，11 位裡 4 位（36%）。',
      rules: ['e_gone'], supports: [],
      quote: 'CAR+ T cells were detected in 29 of 49 patients (59%) at 6 months and in 4 of 11 patients (36%) at 12 months after infusion.' },

    /* ── 劑量 ── */
    { sample: 's_doses', assay: 'a_rate', arm: 'c_dose',
      shows: '三個劑量由低到高，反應率是 4 人中 2 位（50%）、70 人中 48 位（69%）、54 人中 44 位（81%）；完全緩解以上是 25%、29%、39%。',
      rules: ['d_no'], supports: ['d_yes'],
      quote: 'At the target doses of 150×106, 300×106, and 450×106 CAR+ T cells, a response was observed in 2 of 4 patients (50%), in 48 of 70 patients (69%), and in 44 of 54 patients (81%), respectively, and a complete response or better was observed in 1 of 4 patients (25%), in 20 of 70 patients (29%), and in 21 of 54 patients (39%).' },

    { sample: 's_doses', assay: 'a_ae', arm: 'c_dose',
      shows: '第三級以上的細胞激素釋放症候群，三組分別是 0 位、70 人中 4 位（6%）、54 人中 3 位（6%）。最高劑量那一組並沒有更多重度事件。',
      rules: ['d_worse'], supports: [],
      quote: 'At doses of 150×106, 300×106, and 450×106 CAR+ T cells, cytokine release syndrome of any grade was observed in 2 of 4 patients (50%), 53 of 70 patients (76%), and 52 of 54 patients (96%), respectively, with cytokine release syndrome of grade 3 or higher observed in 0 patients, 4 patients (6%), and 3 patients (6%).' },

    { sample: 's_kinetics', assay: 'a_depth', arm: 'c_depth',
      shows: '把暴露量分成四分位來看：暴露量越高的人，反應越深，無惡化存活也越長。',
      rules: ['d_safety'], supports: ['d_yes'],
      quote: 'Exposures were higher in patients who had a response than in those who did not... and higher exposure was associated with deeper response and longer progression-free survival.' },

    { sample: 's_doses', assay: 'a_depth', arm: 'c_dose',
      shows: '最高劑量那一組，中位反應持續 11.3 個月、中位無惡化存活 12.1 個月；整體則是 10.7 個月和 8.8 個月。',
      rules: ['d_safety'], supports: ['d_yes'],
      quote: 'The median response duration and progression-free survival were numerically longer at the 450×106 dose (11.3 months and 12.1 months, respectively).' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_treated', assay: 'a_rate', arm: 'c_none',
      shows: '128 位已輸注的病人裡，94 位（73%）有反應。',
      rules: [], supports: [],
      why: '一個總反應率不說「驗不到」是什麼意思，也不說病為什麼會回來。',
      quote: 'At a median follow-up of 13.3 months, 94 of 128 patients (73%; 95% confidence interval [CI], 66 to 81) had a response.' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_none',
      shows: '140 人報名並完成採血分離，其中 12 人在輸注前就離開了試驗。',
      rules: [], supports: [],
      why: '人數本身不回答你問的三件事裡的任何一件。',
      quote: 'Between December 13, 2017, and November 13, 2018, a total of 140 patients were enrolled and underwent leukapheresis, of whom 128 received ide-cel infusions.' },

    { sample: 's_baseline', assay: 'a_bcma', arm: 'c_none',
      shows: '治療前的 112 份腫瘤檢體裡，110 份（98%）表現 BCMA，其中 109 份有一半以上的漿細胞是 BCMA 陽性。',
      rules: [], supports: [],
      why: '治療前都有，不等於惡化時還在。要有惡化當時那一份放在旁邊才比得出來。',
      quote: 'At baseline, 110 of 112 tumor samples (98%) expressed BCMA, with 109 having at least 50% BCMA-positive plasma cells.' },

    { sample: 's_relapse', assay: 'a_ngs', arm: 'c_none',
      shows: '惡化當時的骨髓驗得到癌細胞。',
      rules: [], supports: [],
      why: '「惡化」的定義本來就包含驗得到。這一張沒有帶來新的東西。' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_progress',
      shows: '有些人在病再起來的時候，血裡仍然驗得到 CAR-T。',
      rules: [], supports: [],
      why: '細胞還在，不代表它還有用。這個設計分不開「細胞不見了」和「細胞還在但失去功能」。' },

    { sample: 's_treated', assay: 'a_ae', arm: 'c_none',
      shows: '84% 出現細胞激素釋放症候群，其中第三級以上 5%；神經方面的事件 18%，第三級 3%，沒有第四級以上。',
      rules: [], supports: [],
      why: '安全性數字不回答深度、逃脫或劑量這三件事。',
      quote: 'Cytokine release syndrome occurred in 107 patients (84%) and was mostly of grade 1 or 2... Investigator-identified neurotoxic effects were reported in 23 patients (18%), of whom 4 (3%) had grade 3 events; no grade 4 or 5 neurotoxic effects were observed.' },

    { sample: 's_treated', assay: 'a_depth', arm: 'c_none',
      shows: '整體的中位無惡化存活是 8.8 個月。',
      rules: [], supports: [],
      why: '一個沒有分組的總中位數，分不開你要分的任何一種講法。',
      quote: 'The Kaplan–Meier estimated median progression-free survival was 8.8 months overall (95% confidence interval, 5.6 to 11.6).' }
  ],

  items: [
    { id: 'scale', name: '秀蘭帶來的老磅秤', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'big', eyebrow: '歸零', big: '0', cap: '指針停在這裡', fine: '盤子上還有半把蔥' },
      look: '一台用了三十年的彈簧磅秤。指針停在零，可是盤子上明明還躺著半把蔥——輕到這台秤認不出來而已。秀蘭說，她想到這個就睡不著。',
      opens: { samples: ['s_cr', 's_treated'], assays: ['a_ngs'] } },

    { id: 'report', name: '秀蘭的骨髓報告', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '骨髓微量殘留病灶', rows: [['方法', '次世代定序'], ['靈敏度', '10⁻⁵'], ['結果', '未偵測到']] },
      look: '報告上寫「未偵測到」，旁邊一行小字註明靈敏度是 10⁻⁵。護理師用鉛筆在空白處寫了一句：「這一行小字很重要。」',
      opens: { assays: ['a_rate', 'a_depth'] } },

    { id: 'ledger', name: '攤位上的進貨簿', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'rows', title: '本月進貨', rows: [['一樣的菜', '三種價'], ['少量', '試水溫'], ['大量', '壓成本']] },
      look: '同一種菜，秀蘭進三種量，因為她想知道進多少才划算。她說：「你們做研究的，難道不也該這樣試？」',
      opens: { samples: ['s_doses'], assays: ['a_ae'] } },

    { id: 'photo', name: '貼在牆上的合照', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'badge', ring: '#c98f5a', gone: false },
      look: '市場自治會的合照。秀蘭指著第二排一個人說，那位大哥也打過同樣的療法，好了一年多，後來又回來了。「他的癌細胞，是不是學會躲了？」',
      opens: { samples: ['s_relapse', 's_baseline'], assays: ['a_bcma', 'a_sbcma'] } },

    { id: 'bench', name: '檢驗室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'scatter', dense: true, tag: 'AUC', axes: ['劑量', '擴增'] },
      look: '螢幕上停著一張沒有標題的散布圖。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_kinetics', 's_enrolled'], assays: ['a_persist', 'a_ada'] } }
  ],

  cast: [
    { id: 'client', name: '周秀蘭', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '我這台秤，歸零的時候盤子上還有東西。醫生講「驗不到」，我就一直想到這件事。',
        mid: '你慢慢查。我做生意三十年，最怕的就是人家給我一個漂亮的數字，背後我看不懂。',
        done: '這樣我聽懂了。我會記住那一行小字。'
      },
      asks: [
        { id: 'q_words', cost: 0, q: '醫生當時是怎麼講的？',
          a: '他說「目前驗不到了」。他有加「目前」兩個字，我回家才想起來。' },
        { id: 'q_scale', cost: 0, q: '您為什麼把磅秤帶來？',
          a: '因為我信我的秤，也知道它的極限。輕的東西它認不出來，不是東西不在。' },
        { id: 'q_friend', cost: 1, q: '合照裡那位大哥後來怎麼了？', needs: 'photo',
          a: '好了一年多，後來又住院。我不敢問他細節，只知道他說「以為清乾淨了」。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '你要回答三件事：驗不到是什麼意思、病怎麼回來的、劑量有沒有差。三件事要分開查。',
        mid: '想清楚你這一張單子要分開的是哪兩種講法。分不開的就先不要送。',
        done: '這三行話，站得住。'
      },
      asks: [
        { id: 'q_limit', cost: 1, q: '任何檢驗都有驗不到的時候嗎？',
          a: '都有。所以報告上一定要寫靈敏度。沒有靈敏度的「陰性」，是一句沒有邊界的話。',
          opens: { assays: ['a_ngs'] } },
        { id: 'q_cd19', cost: 1, q: '別的 CAR-T 復發是因為標靶掉了，這裡也一樣嗎？',
          a: '不要把上一個病的答案搬過來。你要自己驗一次——而且記得把治療前那一份一起調出來。',
          opens: { samples: ['s_relapse'], assays: ['a_bcma'] } },
        { id: 'q_dose', cost: 1, q: '劑量這件事，我該怎麼問？',
          a: '把三組分開看，效果和安全各看一次。只看一組的平均，你什麼都分不出來。',
          opens: { samples: ['s_doses'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '何士杰', role: '醫檢師', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '單子三欄都要填。第三欄空著的單子，我照做，但做出來你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張單子湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個數字自己站著，證明不了任何事。' },
        { id: 'q_sbcma', cost: 1, q: '血清裡那一段 BCMA 有什麼用？',
          a: '腫瘤多它就多。抽血就驗得到，不用每次都穿骨髓。',
          opens: { assays: ['a_sbcma'] } },
        { id: 'q_ada', cost: 1, q: '病人會不會對打進去的細胞產生抗體？',
          a: '會，而且比例隨時間上升。至於那些抗體有沒有影響結果，是另一個問題——你要分開查。',
          opens: { assays: ['a_ada'], samples: ['s_kinetics'] } }
      ] }
  ],

  board: {
    title: '給周秀蘭的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'limit', family: 'limit', label: '「驗不到」的意思',
        options: [
          { id: 'A', text: '是在某個靈敏度以下找不到，那一行小字要一起看' },
          { id: 'B', text: '是治好了，不會再回來' },
          { id: 'C', text: '只要完全緩解，就一定會驗不到' },
          { id: 'D', text: '治療過的人都會到這個程度' }
        ] },
      { id: 'escape', family: 'escape', label: '如果病再回來',
        options: [
          { id: 'A', text: '癌細胞多半還帶著那個標靶，問題出在別的地方' },
          { id: 'B', text: '癌細胞把標靶丟掉了' },
          { id: 'C', text: '身體產生抗體把細胞中和掉了' },
          { id: 'D', text: '打進去的細胞早就不見了' }
        ] },
      { id: 'dose', family: 'dose', label: '劑量多一點',
        options: [
          { id: 'A', text: '有差，高的那一組反應比較深也比較久' },
          { id: 'B', text: '沒有差別' },
          { id: 'C', text: '越高越危險，不該加' },
          { id: 'D', text: '只影響副作用，不影響效果' }
        ] }
    ],
    reply: {
      limit: '所以那是秤的極限，不是盤子空了。醫生講「目前」兩個字，是有道理的。',
      escape: '原來不是它學會躲。東西還在，是我們這邊的力氣用完了——這我反而比較放心。',
      dose: '那就跟進貨一樣，量是要算的。我會把這句話記下來，下次門診問清楚。'
    }
  },

  paper: {
    authors: 'Munshi NC, Anderson LD Jr, Shah N, et al.',
    title: 'Idecabtagene Vicleucel in Relapsed and Refractory Multiple Myeloma',
    journal: 'N Engl J Med', year: 2021, vol: '384', pages: '705-716', pmid: '33626253',
    note: '這一關的每一個數字都出自 KarMMa 第二期試驗。周秀蘭和那台磅秤是為教學寫的。'
  }
};
