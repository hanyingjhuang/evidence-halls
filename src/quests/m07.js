/* M07　修錶匠又走快的鐘
   齊秀蘭去年換過那個零件，鐘準了一年。今年又走快了，而她把零件拆出來放在工作檯上
   單獨試——游絲照樣壓得住它。問題只在裝回機芯裡才出現：那個零件比原來短，少了接
   游絲的那一段，於是兩個同樣的零件靠在一起互相推。她在兩者相觸的地方動了一點，
   游絲就又管得住了。

   科學依據：Poulikakos PI 等人，異常接合的 BRAF 形成雙體造成 RAF 抑制劑抗藥性
   （Nature 2011;480:387-390，PMID 22113612）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。鐘錶行與齊秀蘭是為教學而寫。

   這一關要教三件不容易的事。第一，蛋白變短不一定是 DNA 少了一段——這裡基因沒有
   缺口，是接合出了問題，而兩者要用不同的方法才分得開。第二，「藥結合不上去」和
   「藥結合上去了卻沒用」是兩回事：把酵素拉出細胞，在試管裡藥照樣擋得住它，所以
   抗藥不是結合的問題。第三，論文自己留了一個保留——它用的方法無法排除這些變異
   在用藥前就以很少的量存在、之後才被選出來。選項裡有一個寫著「證明了用藥前完全
   不存在」。 */

export default {
  id: 'm07', hall: 3, door: 1,
  title: '修錶匠又走快的鐘',
  subtitle: '零件單獨試是好的，裝回去就又走快',
  client: {
    name: '齊秀蘭', is: '修鐘錶四十年的師傅，姪子在做黑色素瘤的藥物試驗',
    asks: '那個零件是我去年換的，準了一年。今年又走快。我把它拆出來單獨試，游絲壓得住它——好得很。可是裝回機芯就又走快。我姪子說他們的藥也是這樣。'
  },
  room: { shell: 'study', light: 'afternoon', dress: 'market' },
  budget: { credits: 78, label: '定序、結構與臨床檢體額度', topup: 12 },

  hypotheses: {
    p_short:  { family: 'part', text: '零件變短了：細胞裡多出一條比較短的轉錄本，少了中間五個外顯子，而原本那個突變還在同一條鏈上；少掉的那一段剛好包含接上游訊號的區域。基因本身沒有缺口，所以是接合出了問題' },
    p_gate:   { family: 'part', text: '標的上長出了把關位置的突變' },
    p_del:    { family: 'part', text: '那個基因被切掉了一段 DNA' },
    p_global: { family: 'part', text: '整個細胞的接合都亂了' },

    w_dimer:  { family: 'why',  text: '因為變短的那個會兩兩靠在一起：在上游活化量低的細胞裡，它形成雙體的程度明顯比全長的高。這跟結不結合藥無關——把它拉出細胞，試管裡同樣的藥量照樣擋得住。最直接的證據是把雙體界面上那個殘基改掉，雙體形不成，藥就又有效了' },
    w_bind:   { family: 'why',  text: '短的那個結合不了藥' },
    w_other:  { family: 'why',  text: '是另外兩個同家族的蛋白在替它傳訊號' },
    w_full:   { family: 'why',  text: '訊號是全長的那一個在傳，短的只是旁觀' },

    c_six:    { family: 'pt',   text: '十九位後天抗藥的病人裡有六位，而缺掉的外顯子組合有四種、不只一種；上游蛋白的突變在四位身上找到，和這個變異互斥。沒用過這個藥的檢體裡沒有測到，不過論文自己說方法無法排除用藥前就有少量。因為失效的是這個酵素本身，下游的抑制劑還有效——五株抗藥細胞都保有反應，只是劑量略高' },
    c_rare:   { family: 'pt',   text: '只在細胞實驗裡出現過，病人身上沒有' },
    c_pre:    { family: 'pt',   text: '這篇論文證明了這些變異在用藥前完全不存在' },
    c_mek:    { family: 'pt',   text: '下游的抑制劑也沒有用' },

    g_dep:    { family: 'drug', text: '要看那個藥怎麼佔住口袋：一個解離很慢、把口袋一直佔死的同類藥，雙體照樣形成，下游卻完全不活化，因為替補的那一個也被它擋住了；快速解離的那幾個就擋不住。而且上游沒有被活化的細胞本來就不會發生這件事。三篇論文在這個機制上一致，但對哪幾個藥算在內互相打架，其中一篇明白寫出另一篇的模型不成立' },
    g_any:    { family: 'drug', text: '隨便換一個同類的藥就解決了' },
    g_geno:   { family: 'drug', text: '這件事只跟細胞的基因型有關，和用哪個藥無關' },
    g_agree:  { family: 'drug', text: '三篇論文對哪些藥會造成這個現象的看法完全一致' }
  },
  families: {
    drug: { truth: 'g_dep',   ask: '換一個同類的藥，就不會這樣了嗎？' },
    part: { truth: 'p_short', ask: '那個零件到底怎麼了？' },
    why:  { truth: 'w_dimer', ask: '為什麼變短就不受藥的制？' },
    pt:   { truth: 'c_six',   ask: '這在病人身上算不算常見，下一步該用什麼藥？' }
  },

  samples: [
    { id: 's_par', name: '沒碰過藥的母株', what: 'cells', cost: 2,
      note: '一株對這個藥極敏感的黑色素瘤細胞。比對的基準。' },
    { id: 's_clone', name: '五株抗藥的單一細胞株', what: 'cells', cost: 3,
      note: '母株直接泡在高劑量的藥裡兩個月長出來的，各自單株分離過。' },
    { id: 's_other', name: '另外二十二株黑色素瘤細胞株', what: 'cells', cost: 3,
      note: '都沒有碰過這個藥。用來問這件事是不是本來就有。' },
    { id: 's_cons', name: '一組表現構築', what: 'cells', cost: 3,
      note: '全長的、縮短的，還有各自把雙體界面那個殘基改掉的版本；標記用兩種不同的標籤。' },
    { id: 's_si', name: '兩支分得開的干擾 RNA', what: 'cells', cost: 3,
      note: '一支認新接合點、只打掉短的那個；一支認被刪掉的那一段、只打掉全長的。另外還有兩個同家族蛋白的。' },
    { id: 's_prot', name: '從細胞拉出來的酵素', what: 'cells', cost: 3,
      note: '全長的和縮短的各拉一份，可以在試管裡加藥測活性。' },
    { id: 's_pt', name: '十九位抗藥病人的檢體', what: 'cells', cost: 4,
      note: '都是先縮小、後來又長大的。其中三位有治療前的配對檢體。腫瘤含量都在七成以上。' },
    { id: 's_naive', name: '沒用過這個藥的腫瘤檢體', what: 'cells', cost: 3,
      note: '二十七份手術切下來的，另外還有兩位一開始就沒有反應的病人。' },
    { id: 's_wt', name: '標的沒有突變、上游卻活化的細胞', what: 'cells', cost: 3,
      note: '肺癌、黑色素瘤、乳癌各一株，標的是野生型，上游有的帶突變、有的靠受體撐著。' },
    { id: 's_ras', name: '同時帶標的突變和上游活化突變的細胞', what: 'cells', cost: 3,
      note: '把上游的活化突變裝進本來對藥很敏感的那兩株。' },
    { id: 's_chim', name: '化學遺傳學配對的兩個蛋白', what: 'cells', cost: 5,
      note: '一個只結合特製藥、另一個完全不結合；酵素活性各自可以單獨打掉，四種組合都做得出來。' },
    { id: 's_dead', name: '酵素活性被打掉的版本', what: 'cells', cost: 3,
      note: '三種不同的失活突變，其中一種是人類癌症裡真的找得到的。' },
    { id: 's_cohort2', name: '四十四位病人的配對檢體', what: 'banked', cost: 4,
      note: '治療前後配對，而且保存了 RNA——接合要用 RNA 才看得到。' },
    { id: 's_cohort3', name: '另外四十五位病人的石蠟切片', what: 'banked', cost: 4,
      note: '另一個國家的世代，只留了 DNA。' },
    { id: 's_drug2', name: '一個下游的抑制劑', what: 'cells', cost: 3,
      note: '打在這個酵素下游的那一步，濃度梯度備好了。' }
  ],

  assays: [
    { id: 'a_blot', name: '蛋白墨點', needs: ['cells'], cost: 2,
      note: '看蛋白的大小和量。同一條膠上跑母株和抗藥株。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_pcr', name: 'cDNA 擴增與定序', needs: ['cells'], cost: 3,
      note: '把轉錄本整段擴增出來，看有幾條、各多長，再定序。', blank: '這個方法要檢體的 RNA。' },
    { id: 'a_qpcr', name: '接合點專一的定量 PCR', needs: ['cells'], cost: 3,
      note: '引子只黏在新接合點上，所以只有帶那個接合的轉錄本會被量到。', blank: '這個方法要檢體的 RNA。' },
    { id: 'a_cgh', name: '全基因體拷貝數比對', needs: ['cells'], cost: 3,
      note: '看那段染色體上這個基因內部有沒有真的缺一塊 DNA。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_phos', name: '磷酸化劑量反應', needs: ['cells'], cost: 3,
      note: '藥的濃度梯度，看下游磷酸化在哪個濃度掉一半。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_coip', name: '雙標記共沉澱', needs: ['cells'], cost: 4,
      note: '同一個蛋白做兩種標籤、一起表現，拉一種、驗另一種。只有兩兩結合才抓得到。', blank: '這個方法要表現過的細胞。' },
    { id: 'a_kin', name: '試管內激酶活性測定', needs: ['cells'], cost: 3,
      note: '把酵素拉出細胞，在試管裡加藥看它還受不受制。', blank: '這個方法要拉下來的蛋白。' },
    { id: 'a_rna2', name: '轉錄本定序看接合', needs: ['banked'], cost: 4,
      note: '把治療前後的轉錄本比，看接合點有沒有換。', blank: '這個方法要保存了 RNA 的檢體。' },
    { id: 'a_wes2', name: '全外顯子定序', needs: ['banked'], cost: 5,
      note: '把編碼區全部定一遍，治療前後配對比。', blank: '這個方法要組織檢體。' },
    { id: 'a_xtal', name: '結晶結構解析', needs: ['cells'], cost: 5,
      note: '把酵素的催化區結晶，看兩個分子怎麼靠在一起。', blank: '這個方法要純化的蛋白。' },
    { id: 'a_grow', name: '生長與存活測定', needs: ['cells'], cost: 3,
      note: '濃度梯度，算半數抑制濃度；也看細胞週期和凋亡。', blank: '這個方法要會長的細胞。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_parclone', name: '母株對抗藥株', note: '同一批細胞，碰過藥的和沒碰過的。' },
    { id: 'c_full', name: '全長對縮短', note: '兩種長度的蛋白分別表現，一個一個比。' },
    { id: 'c_iface', name: '改掉雙體界面前後', note: '把兩者相觸那個殘基改掉，再跑一次同樣的實驗。' },
    { id: 'c_which', name: '分開打掉短的或全長的', note: '兩支干擾 RNA 各打一種，另外再打兩個同家族的。' },
    { id: 'c_dose', name: '藥物濃度梯度', note: '從零到最高，一階一階加上去。' },
    { id: 'c_prepost', name: '治療前對進展後', note: '同一位病人兩個時間點的檢體。' },
    { id: 'c_slow', name: '換成解離很慢的那一種同類藥', note: '把口袋一直佔住不放的那一種，和放得很快的那幾種並排比。' },
    { id: 'c_cross', name: '三篇論文的結果並排比', note: '同一個問題，三組人馬各自的答案擺在一起。' },
    { id: 'c_naive', name: '對照沒用過藥的檢體', note: '手術切下來、沒有碰過這個藥的腫瘤。' }
  ],

  runs: [
    /* ── 零件怎麼了 ── */
    { sample: 's_clone', assay: 'a_pcr', arm: 'c_parclone',
      shows: '把轉錄本整段擴增出來：母株只有一條 2.3 千鹼基的，抗藥株多了一條 1.7 千鹼基的。把短的那條定序——原本那個突變還在，而中間五個外顯子被整齊地刪掉了，而且刪得剛好對上讀框，預測出一個 554 個胺基酸、約 61 千道爾頓的蛋白。少掉的那一段正是接上游訊號的區域。蛋白墨點上那條多出來的帶大小正好吻合，而母株和另外二十二株細胞株都沒有這條帶。',
      rules: ['p_global'], supports: ['p_short'],
      src: 'A', where: 'Results — 第四段；Figure 2a' },

    { sample: 's_pt', assay: 'a_pcr', arm: 'c_prepost',
      shows: '病人身上看到的刪法不只一種：六位各自缺掉的外顯子組合有四種。重點是每一種都對上讀框，而且都只出現在帶突變的那一條等位基因上——論文因此判斷這是影響這個基因接合的改變，不是整個細胞的接合品質壞掉。',
      rules: ['p_global'], supports: ['p_short'],
      src: 'A', where: 'Results — 最後一段；Discussion 第二段；Figure 3c' },

    { sample: 's_clone', assay: 'a_cgh', arm: 'c_parclone',
      shows: '把那段染色體上這個基因的拷貝數一格一格比對：基因內部沒有缺一塊 DNA 的跡象。蛋白變短不是因為基因被切掉了。',
      rules: ['p_del'], supports: ['p_short'],
      src: 'A', where: 'Results — 第四段' },

    { sample: 's_clone', assay: 'a_blot', arm: 'c_parclone',
      shows: '把幾個最常見的抗藥原因一次篩掉：五株抗藥株都還表現原本那個突變；把關位置沒有突變、上游蛋白沒有突變、表面受體的活性沒有上升、另一個已知的旁路蛋白也沒有過量表現。',
      rules: ['p_gate'], supports: ['p_short'],
      src: 'A', where: 'Results — 第三段' },

    { sample: 's_clone', assay: 'a_qpcr', arm: 'c_parclone',
      shows: '用只黏在新接合點上的引子去量：五株抗藥株裡有三株測得到這條短的轉錄本。',
      rules: [], supports: ['p_short'],
      why: '這一欄把短轉錄本在哪幾株出現定了下來，是後面所有實驗挑細胞的依據。可是它只確認存在與否，分不開「為什麼變短」那幾個講法——那要靠定序和拷貝數。',
      src: 'A', where: 'Results — 第四段' },

    /* ── 為什麼變短就不受藥的制 ── */
    { sample: 's_prot', assay: 'a_kin', arm: 'c_full',
      shows: '把兩種長度的酵素都拉出細胞，在試管裡加藥：短的那個基礎活性略高，可是同樣的藥量把兩個都擋住了。所以抗藥不是因為藥結合不上去。這一欄還順便說明一件事——這個藥在試管裡擋得住拉出來的酵素，在完整的細胞裡卻可能反而把它活化，兩種條件本來就不一樣。',
      rules: ['w_bind'], supports: ['w_dimer'],
      src: 'A', where: 'Results — 第六段；Supplementary Fig. 11' },

    { sample: 's_cons', assay: 'a_coip', arm: 'c_full',
      shows: '同一個蛋白做兩種標籤、一起表現，拉一種、驗另一種：短的那個形成雙體的程度明顯比全長的高。全長的那個即使帶著突變，在這種上游活化量低的細胞裡主要還是單體。',
      rules: [], supports: ['w_dimer'],
      why: '這一欄量出了雙體，是整個解釋的核心。可是「形成雙體」和「抗藥是雙體造成的」還差一步——要把界面改掉再跑一次，才排除得掉別的可能。',
      src: 'A', where: 'Results — 第七段；Figure 2c' },

    { sample: 's_cons', assay: 'a_phos', arm: 'c_iface',
      shows: '把兩者相觸那個殘基改掉，再跑一次：短的那個原本讓下游持續磷酸化、加藥也壓不下去；改掉界面之後雙體形不成了，下游雖然還是被活化（略低一些），可是加藥就壓得下去了。反過來，全長帶突變的那個把同一個殘基改掉，照樣完整地活化下游、也照樣受藥的制——說明帶突變的全長蛋白本來就能以單體傳訊號，不需要上游也不需要成雙。',
      rules: ['w_bind'], supports: ['w_dimer'],
      src: 'A', where: 'Results — 第七、八段；Figure 2d, 2e' },

    { sample: 's_si', assay: 'a_phos', arm: 'c_which',
      shows: '兩支干擾 RNA 分開打：在抗藥株裡，打掉短的那個，下游磷酸化、細胞週期蛋白和生長都被壓住；打掉全長的那個、或打掉另外兩個同家族的蛋白，都沒有用。而在母株裡，打掉全長的就壓得住下游——兩邊靠的不是同一個蛋白。',
      rules: ['w_other', 'w_full'], supports: ['w_dimer'],
      src: 'A', where: 'Results — 第五段；Supplementary Fig. 10a-c' },

    { sample: 's_si', assay: 'a_grow', arm: 'c_which',
      shows: '再問一次藥的事：在抗藥株裡把全長的或另一個同家族的蛋白打掉，下游對藥還是照樣抗。要讓細胞重新怕這個藥，得打掉短的那個。',
      rules: ['w_other', 'w_full'], supports: ['w_dimer'],
      src: 'A', where: 'Results — 第五段；Supplementary Fig. 10d' },

    /* ── 病人身上常不常見，下一步用什麼藥 ── */
    { sample: 's_pt', assay: 'a_pcr', arm: 'c_none',
      shows: '十九位後天抗藥的病人，把轉錄本擴增出來：六位的進展檢體出現兩條產物，其中三位有治療前的配對檢體可以對照。另外，上游蛋白的突變在十九位裡找到四位，而且和這個變異互斥——沒有一位同時有兩種。',
      rules: ['c_rare'], supports: ['c_six'],
      src: 'A', where: 'Results — 最後一段；Supplementary Table 1' },

    { sample: 's_naive', assay: 'a_pcr', arm: 'c_naive',
      shows: '二十七份手術切下來、沒用過這個藥的腫瘤，加上兩位一開始就沒有反應的病人：都沒有測到這些短的轉錄本。可是論文把保留寫在同一段裡——它用的方法無法排除這些變異在用藥前就以很少的量存在，之後在持續用藥下被選出來。',
      rules: ['c_pre'], supports: ['c_six'],
      src: 'A', where: 'Results — 最後一段' },

    { sample: 's_drug2', assay: 'a_grow', arm: 'c_dose',
      shows: '換下游的抑制劑：五株抗藥細胞都還保有反應，只是需要的劑量略高。這個結果和機制說得通——失效的是這個酵素本身，它下游那幾步沒有被動過。',
      rules: ['c_mek'], supports: ['c_six'],
      src: 'A', where: 'Results — 第二段；Discussion 最後一段' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_clone', assay: 'a_grow', arm: 'c_dose',
      shows: '抗藥株的存活曲線：半數抑制濃度比母株高很多。有意思的是磷酸化那邊分成兩種——有一株讓下游磷酸化減半所需的藥量比母株高一百倍以上，另一株只高四點五倍，可是兩株對藥的生長抑制和凋亡抗得差不多。',
      rules: [], supports: [],
      why: '這一欄確認抗藥是真的，是後面每一步的前提。它分不開任何一組講法——抗藥的原因有好幾種，一條存活曲線長得一樣。',
      src: 'A', where: 'Results — 第一、二段；Figure 1a, 1d, 1e' },

    { sample: 's_other', assay: 'a_blot', arm: 'c_none',
      shows: '另外二十二株沒碰過藥的細胞株，都看不到那條多出來的蛋白帶。',
      rules: [], supports: ['p_short'],
      why: '這一欄說明那條帶不是這類細胞本來就有的東西。可是細胞株的結果外推不到病人——病人那一題要用病人的檢體。',
      src: 'A', where: 'Results — 第三段' },

    { sample: 's_par', assay: 'a_pcr', arm: 'c_none',
      shows: '母株只擴增出一條預期大小的轉錄本。',
      rules: [], supports: [],
      why: '這是基準，不是結果。要說抗藥株「多了一條短的」，得把抗藥株擴增出來跟它比。第一欄要換。' },

    { sample: 's_cons', assay: 'a_phos', arm: 'c_none',
      shows: '構築表現得出來，下游也看得到訊號。',
      rules: [], supports: [],
      why: '沒有把界面改掉的那個版本擺在旁邊，你分不出抗藥是雙體造成的還是別的原因。第三欄要填「改掉雙體界面前後」。' },

    { sample: 's_si', assay: 'a_coip', arm: 'c_none',
      shows: '干擾 RNA 不帶標籤，共沉澱抓不到東西。',
      rules: [], supports: [],
      why: '共沉澱要兩種標籤的同一個蛋白一起表現。干擾 RNA 的用處是分開「是誰在傳訊號」。' },

    { sample: 's_naive', assay: 'a_coip', arm: 'c_naive',
      shows: '手術檢體沒有辦法做雙標記共沉澱，標籤要自己裝進去。',
      rules: [], supports: [],
      why: '雙體要在可以轉染的細胞裡量。病人的檢體回答的是頻率。' },

    { sample: 's_prot', assay: 'a_grow', arm: 'c_dose',
      shows: '拉出來的蛋白不是會長的細胞，長不出存活曲線。',
      rules: [], supports: [],
      why: '這份檢體的用處是在試管裡問「藥結不結合得上去」。' },

    { sample: 's_pt', assay: 'a_cgh', arm: 'c_prepost',
      shows: '病人檢體的拷貝數調得出來，這個基因內部沒有缺口。',
      rules: [], supports: [],
      why: '這一題在細胞株上已經問過了，病人檢體的用處是頻率。而且第一欄那一題要的是轉錄本，不是 DNA。' },

    /* ── 這個現象的全貌：同一個口袋，相反的結果（B） ── */
    { sample: 's_wt', assay: 'a_phos', arm: 'c_dose',
      shows: '六種結構互不相關的同類抑制劑，在標的帶突變的細胞裡壓住下游，在標的是野生型的細胞裡反而把下游打開。中間濃度誘發、很高的濃度才轉回抑制。反應很快，而且洗掉藥就回去。那個臨床用藥對三種酵素的半抑制濃度分別是帶突變的 35、野生型的 110、替補那一個 48 奈莫耳，另外測了六十二個激酶，八個落在一到十微莫耳、其餘都超過十微莫耳。',
      rules: ['g_any', 'g_geno'], supports: ['g_dep'],
      src: 'B', where: 'Main — 第一段；Figure 1a, Figure 1b, Figure 1c, Figure 1d, Supplementary Table 1' },

    { sample: 's_wt', assay: 'a_kin', arm: 'c_iface',
      shows: '把那個藥和替補那一個的催化區一起用：洗過的酵素從加藥的細胞拉出來，活性比沒加藥的高；兩個活化位點的磷酸化在野生型和失活型上都上升，而在一個改掉藥物結合口袋的突變上完全不動。接著改掉雙體界面中央那個保守殘基，雙體形成下降、表現和活性都還在——這時候加藥就再也打不開下游了。',
      rules: ['g_geno'], supports: ['g_dep', 'w_dimer'],
      src: 'B', where: 'Main — 第六到第十段；Figure 3a, Figure 3b, Figure 3c, Figure 4b lanes 7-8, Supplementary Figure 13' },

    { sample: 's_chim', assay: 'a_phos', arm: 'c_which',
      shows: '這是最乾淨的那一個實驗。做一個只結合特製藥的版本，和一個完全不結合的版本，再各自把酵素活性打掉，四種組合都做出來。把「會結合藥、但酵素死掉」的那一個和「結合不了藥、酵素活著」的那一個放在一起，給足以單獨抑制前者的劑量：下游大幅活化。反過來配，同樣劑量變成抑制。兩個都結合不了藥，什麼都不發生。也就是說，藥結合在其中一個身上，打開的是另一個。',
      rules: ['w_bind', 'w_full'], supports: ['w_dimer', 'g_dep'],
      src: 'B', where: 'Main — 第十一、第十二段；Figure 4a, Figure 4b, Figure 4c, Supplementary Figure 12' },

    { sample: 's_ras', assay: 'a_phos', arm: 'c_dose',
      shows: '在只帶標的突變的細胞裡，那個藥和下游抑制劑都壓得住下游。把上游的活化突變裝進同一批細胞：下游對那個藥變成抗藥，可是對下游抑制劑照樣敏感。另一邊，把替補那一個敲掉的細胞對藥幾乎沒反應，而把標的敲掉的細胞反應不變——帶訊號的是替補那一個，不是標的。',
      rules: ['c_mek', 'w_full'], supports: ['g_dep'],
      src: 'B', where: 'Main — 第三、第五段與最後第三段；Figure 2b, Figure 4d, Supplementary Figure 14' },

    /* ── 第三組人馬，而且和前兩組在一個關鍵處打架（D） ── */
    { sample: 's_wt', assay: 'a_grow', arm: 'c_slow',
      shows: '一個解離很慢、幾乎不可逆的同類藥：從它處理過的細胞拉出來的複合體在試管裡完全沒有活性，細胞裡的下游也完全沒有被打開，而且沒有過度增生。前面那兩個藥解離都很快，佔不住口袋。換個角度看，把雙體界面改成永遠黏在一起的那一對，基礎活性就已經上升，再加藥也不會更高；改成黏不住的那一對，基礎活性下降、加藥也打不開。',
      rules: ['g_any'], supports: ['g_dep', 'w_dimer'],
      src: 'D', where: 'Main — 第五段與最後第二段；Supplementary Figure 2, Supplementary Figure 10d-f, Figure 4d, Supplementary Figure 15' },

    { sample: 's_wt', assay: 'a_grow', arm: 'c_cross',
      shows: '把三組人馬同一個問題的答案擺在一起，它們並不一致。第一組測到那個臨床用藥不誘發雙體結合，而且主張只有專一性的那幾個會打開下游、廣譜的那幾個不會。第二組明白寫出那個模型不成立，理由是所有同類藥在低濃度都會打開下游、而且在完全沒有標的的細胞裡也會發生。第三組用純化的蛋白直接量：一個不可水解的 ATP 類似物和那個臨床用藥都讓雙體變不穩，另外兩個藥讓它變穩；他們還解出結晶，發現那個臨床用藥把一段螺旋推向雙體界面。三組都同意機制是雙體、而且要上游活化才發生；分歧在哪幾個藥算在內。',
      rules: ['g_agree', 'g_any'], supports: ['g_dep'],
      src: 'D', where: 'Main — 第七段與結論段；Figure 4a, Figure 4b, Figure 4c（與 B 之 Main 第十四段、C 之 Discussion 第三段對照）' },

    { sample: 's_wt', assay: 'a_grow', arm: 'c_dose',
      shows: '同類藥讓大約一半受測的野生型腫瘤細胞株活細胞數反而上升。在動物身上，同一個藥壓得住帶突變的腫瘤，卻讓兩株上游突變的肺癌移植瘤長得更快。小鼠的皮膚出現角質增厚和表皮增生，增生指標的染色上升，而且和下游活化的染色落在同一處。對照的下游抑制劑則是三種基因型一律壓得住。',
      rules: ['g_geno'], supports: ['g_dep'],
      src: 'D', where: 'Main — 第一、第二段；Figure 1a, Figure 1b, Figure 1c' },

    { sample: 's_prot', assay: 'a_xtal', arm: 'c_full',
      shows: '把替補那一個的催化區和一個藥的類似物一起結晶：兩個分子以側對側的方式靠在一起，界面和標的那一個的同源界面幾乎完全一樣，解析得到的區段裡只差最前面一個殘基。用純化蛋白直接做結合測定，兩個催化區在完全沒有藥的時候就已經形成穩定的複合體；可是在帶突變的那一版催化區上，同樣幾個藥完全不改變這個基礎結合。',
      rules: ['p_global'], supports: ['w_dimer'],
      src: 'D', where: 'Main — 第八、第九段；Figure 4a, Figure 4b, Supplementary Figure 13, Supplementary Table 1, Supplementary Table 2' },

    /* ── 失活的零件也能帶訊號（C） ── */
    { sample: 's_dead', assay: 'a_coip', arm: 'c_full',
      shows: '把酵素活性完全打掉的三個版本裝進上游突變的細胞——其中一個是人類癌症裡真的找得到的——它們和替補那一個形成固定的複合體，並且持續打開下游。再加藥也不會更高，因為那個酵素本來就已經是死的。另外，把標的的藥物結合口袋改掉，它對藥的敏感度下降約一百七十倍（十七對兩千八百六十九奈莫耳），而加藥也不再誘發它去結合替補那一個——所以是藥結合上去這件事驅動了結合。',
      rules: ['w_bind', 'p_gate'], supports: ['w_dimer'],
      src: 'C', where: 'Results — BRAF Inhibition Activates CRAF 那一節；Figure 4A, Figure 4B, Figure 4C, Figure 4D, Figure 4E, Figure 4F' },

    { sample: 's_dead', assay: 'a_coip', arm: 'c_iface',
      shows: '兩個方向都驗過：把替補那一個改成結合不了上游的版本，它就不和標的結合；把標的改成結合不了上游的版本，它也不和替補那一個結合。正常狀況下替補那一個有四成在細胞膜上、標的幾乎都在細胞質裡，而加藥會把標的大量拉到膜上。在標的和上游都是野生型的細胞裡，單給生長因子不會誘發結合；加了藥再給生長因子就誘發強烈結合，而且下游持續活化。',
      rules: ['w_other'], supports: ['w_dimer'],
      src: 'C', where: 'Results — BRAF Binding to CRAF Is Mediated by RAS 那一節；Figure 3A, Figure 3B, Figure 3C, Figure 3D' },

    { sample: 's_dead', assay: 'a_grow', arm: 'c_parclone',
      shows: '把失活的標的和上游的活化突變做成兩個條件式等位基因，在小鼠的黑色素細胞裡誘發。單獨誘發失活的標的：沒有色素沉著、沒有痣、沒有腫瘤。單獨誘發上游突變：五到六個月後尾巴稍微變深，也沒有痣和腫瘤。兩個一起誘發：兩三個月內耳朵、尾巴、腳掌明顯變深，六個月內全部長出快速生長的腫瘤（p 小於 0.0002），組織學上是惡性的，增生指標全面陽性。從這些腫瘤拉出來的細胞裡，兩個蛋白是固定結合在一起的；而單靠上游突變長出來的腫瘤細胞裡，它們不結合。',
      rules: ['w_full'], supports: ['w_dimer'],
      src: 'C', where: 'Results — Oncogenic Ras and Kinase-Dead Braf Cooperate 那一節；Figure 5B, Figure 5C, Figure 5D, Figure 6E' },

    /* ── 病人身上的頻率，兩個獨立世代（E、F） ── */
    { sample: 's_cohort2', assay: 'a_rna2', arm: 'c_prepost',
      shows: '另一個世代，四十四位病人、一百處檢體，治療前後配對而且保存了 RNA。七十一處進展病灶裡有四十八處拿得到配對 RNA，其中六處（13%）的標的轉錄本換了接合點。這個比例和原本那十九位裡六位的結果是同一個量級，而且是另一組人馬、另一批病人、另一套方法得到的。同一批檢體裡，上游蛋白突變 18%、標的基因放大 19%，和換接合那一群分得開。',
      rules: ['c_rare'], supports: ['c_six'],
      src: 'E', where: 'Results — 第一、第二段；Supplementary Table S2' },

    { sample: 's_cohort2', assay: 'a_wes2', arm: 'c_prepost',
      shows: '同一個世代的 DNA 這邊：十八個外顯子深度定序，五十六處可分析的進展病灶裡，把關位置的突變是零處；而原本那個突變在七十一處進展病灶裡全部還在。治療並沒有換掉標的，也沒有篩掉帶突變的細胞。新長出來的變異大多是治療後才出現的次株。',
      rules: ['p_gate', 'c_pre'], supports: ['p_short'],
      src: 'E', where: 'Results — 第一段；Supplementary Table S2, Supplementary Table S3' },

    { sample: 's_cohort3', assay: 'a_rna2', arm: 'c_prepost',
      shows: '這個世代只留了石蠟包埋的 DNA，沒有保存 RNA。作者自己寫明：轉錄本換接合這一類機制在這一批檢體上量不到，所以他們算出的 51% 只會低估。',
      rules: [], supports: [],
      why: '一個量不到的機制在這一批裡會顯示為「沒有」，而那不是「不存在」。要問接合的頻率，得找保存了配對 RNA 的世代。',
      src: 'F', where: 'Results — Intra-tumor heterogeneity 那一節最後一句' },

    { sample: 's_cohort3', assay: 'a_wes2', arm: 'c_prepost',
      shows: '四十五位病人的獨立世代，全外顯子定序。治療前的切片每一處都帶著原本那個突變，四十五處裡四十四處就落在同一個密碼子，剩下一處是一個效果相當的框內缺失。進展病灶裡二十三位（51%）驗出已知或疑似的抗藥變異，而把關位置的突變一例都沒有。下游那一步的突變佔 15.6%，而這些突變對更下游那一棒的抑制劑全部仍然敏感。',
      rules: ['p_gate', 'c_mek'], supports: ['p_short'],
      src: 'F', where: 'Results — A spectrum of genetic alterations 那一節；MEK1 與 MEK2 兩節；Figure 1A, Figure 1B, Figure 2E, Figure 3E' },

    /* ── 三個查不出東西的做法 ── */
    { sample: 's_ras', assay: 'a_xtal', arm: 'c_none',
      shows: '活細胞結晶不出來。要結晶得先把蛋白純化出來。',
      rules: [], supports: [],
      why: '結構回答「兩個分子怎麼靠在一起」，而這一題要用純化的催化區，不是整顆細胞。' },

    { sample: 's_chim', assay: 'a_coip', arm: 'c_prepost',
      shows: '這是自己做出來的配對載體，沒有治療前後可以配對。沉澱做得出來，可是沒有「前」那一半。',
      rules: [], supports: [],
      why: '配對比是病人檢體的問法。這一組的用處是把「藥結合在哪一個身上」和「哪一個在傳訊號」分開。' },

    { sample: 's_cohort2', assay: 'a_rna2', arm: 'c_none',
      shows: '不配對治療前，單定進展病灶的轉錄本。看得到各式各樣的接合型。',
      rules: [], supports: [],
      why: '正常組織本來就有多種接合型。要說某一種是治療後新出現的，得有同一位病人治療前的那一半。',
      src: 'E', where: 'Results — 第一段' },

    { sample: 's_wt', assay: 'a_coip', arm: 'c_none',
      shows: '不給藥、也不設並排的對照，單看野生型細胞裡兩個蛋白有沒有結合。驗得到一些基礎結合。',
      rules: [], supports: [],
      why: '這兩個蛋白本來就有基礎結合。要證明藥改變了它，得有加藥前後或者改掉界面的那一組。',
      src: 'D', where: 'Main — 第八段；Figure 4a' }
  ],

  items: [
    { id: 'parts', name: '兩個長短不同的零件', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '同一個位置', rows: [['原來的', '接得到游絲'], ['換上的', '短了一段'], ['少掉的那段', '正是接游絲的'] ] },
      look: '絲絨墊上躺著兩個零件，一個明顯比另一個短。齊秀蘭用鎳子把短的那個翻過來：「少掉的剛好是接游絲的那一段。所以游絲碰不到它了。」',
      opens: { samples: ['s_par', 's_clone'], assays: ['a_pcr', 'a_blot'], arms: ['c_parclone'] } },

    { id: 'bench2', name: '單獨試零件的小檯子', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'bracket', cap: '拆出來單獨試', fine: '零件是好的——問題在裝回去以後' },
      look: '一個小小的試驗檯，上面有一支單獨的游絲。齊秀蘭說她四十年來第一件事就是把零件拆出來單獨試：「這一步常常把人嚇到。零件明明是好的。」',
      opens: { samples: ['s_prot'], assays: ['a_kin'] } },

    { id: 'pair', name: '兩個靠在一起的零件', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'funnel',
             steps: [['單獨一個', 0.18], ['兩個靠著', 0.86], ['把接觸點磨掉', 0.22], ['再單獨試', 0.16]],
             mid: [['靠在一起', '互相推'], ['不讓它們碰', '就不推了']], hidden: false },
      look: '兩個短零件並排躺著，接觸的地方磨出一點光。齊秀蘭把它們分開又併上：「靠在一起就互相推。我在相觸的地方動了一點點，就不推了。」',
      opens: { samples: ['s_cons'], assays: ['a_coip', 'a_phos'], arms: ['c_full', 'c_iface'] } },

    { id: 'tags', name: '兩色記號漆', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'bracket', cap: '一種塗紅、一種塗藍', fine: '拉出紅的、驗上面有沒有藍的' },
      look: '兩小瓶記號漆，一紅一藍。齊秀蘭說同樣的零件要分得開才看得出誰靠著誰：「我把一批塗紅、一批塗藍。夾出紅的，看上面有沒有黏著藍的。」',
      opens: { samples: ['s_si'], arms: ['c_which'] } },

    { id: 'movements', name: '三副拆開的機芯，三位師傅的筆記', at: [-6.6, 1.2], is: 'card',
      art: { kind: 'rows', title: '三副機芯', rows: [['同一個毛病', '三位師傅'], ['機制說法一致', '哪幾支錶算'], ['三個人', '各寫各的'] ] },
      look: '三副同毛病的機芯擺成一排，每一副旁邊夾著不同師傅的筆記。齊秀蘭說，三個人都說是兩個零件靠在一起的事，可是哪幾支錶會這樣，三個人寫得不一樣——其中一位還寫明另一位的說法站不住。',
      opens: { samples: ['s_wt', 's_ras', 's_chim', 's_dead'], assays: ['a_xtal'] } },

    { id: 'ledgers', name: '兩間錶店的維修總簿', at: [-6.6, -2.4], is: 'paper',
      art: { kind: 'rows', title: '維修總簿', rows: [['一本有錄音', '一本只有字'], ['只有字那本', '聽不出走音'], ['兩本的比例', '同一個量級'] ] },
      look: '兩本厚簿子，一本每次維修都錄了走時聲、一本只記文字。黎淨之說，只記文字那本當然查不到「聲音變了」這一項——那不代表沒發生。',
      opens: { samples: ['s_cohort2', 's_cohort3'], assays: ['a_rna2', 'a_wes2'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '換下游的煞車', pts: [[0, 1], [1, 0.82], [2, 0.44], [3, 0.16], [4, 0.07]], open: false, xlab: '下游抑制劑濃度' },
      look: '螢幕上停著一條還掉得下去的存活曲線。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_other', 's_pt', 's_naive', 's_drug2'], assays: ['a_qpcr', 'a_cgh', 'a_grow'], arms: ['c_dose', 'c_prepost', 'c_naive'] } }
  ],

  cast: [
    { id: 'client', name: '齊秀蘭', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '零件拆出來單獨試是好的，裝回機芯就又走快。我想知道三件事：零件到底怎麼了、為什麼裝回去才出事、還有別家的鐘是不是也這樣。',
        mid: '你查。別跟我說零件壞了——我試過。',
        done: '短了一段，兩個靠在一起互相推。而且你在相觸的地方動了一點就解決了——我四十年前學的就是這一招。'
      },
      asks: [
        { id: 'q_alone', cost: 0, q: '您為什麼先把零件拆出來單獨試？',
          a: '因為裝在裡面你分不出是零件壞了還是零件和別的東西打架。單獨試是好的，那就不是零件壞了。' },
        { id: 'q_short', cost: 0, q: '短了一段，怎麼看得出來？',
          a: '擺在原來的旁邊量。可是有兩種短法——原本就做短了，跟做好以後被磨掉。那是兩回事，要用不同的方法看。' },
        { id: 'q_touch', cost: 1, q: '在相觸的地方動一點，是動什麼？', needs: 'pair',
          a: '讓它們碰不到。碰不到就不互相推，游絲就又管得住了。而且這一下也證明了我的判斷——如果不是互相推，動那裡不會有用。' }
      ] },

    { id: 'mentor', name: '鄔崇翰', role: '訊號傳遞與標靶治療研究員', at: [2.6, -4.0], body: 'scientist-man',
      says: {
        open: '三件事：那個蛋白到底怎麼了、為什麼變短就不受藥的制、還有這在病人身上常不常見、下一步該用什麼藥。',
        mid: '第二題最容易答成「藥結合不上去」。那是兩回事，而且分得開。',
        done: '這三行站得住。而且第三行你把論文自己的保留寫進去了。'
      },
      asks: [
        { id: 'q_dna', cost: 1, q: '蛋白變短，是基因少了一段嗎？',
          a: '要分開看。量 DNA 的拷貝數，看基因內部有沒有真的缺口；再把轉錄本擴增出來定序，看是不是接合跳掉了幾段。兩個答案不一樣，做法也不一樣。',
          opens: { assays: ['a_cgh'] } },
        { id: 'q_invitro', cost: 1, q: '怎麼知道藥還結合得上去？',
          a: '把酵素拉出細胞，在試管裡加藥測活性。結合得上去、擋得住，那抗藥就不是結合的問題——這一步把兩種完全不同的解釋分開。',
          opens: { samples: ['s_prot'], assays: ['a_kin'] } },
        { id: 'q_iface', cost: 1, q: '怎麼證明抗藥是「兩兩靠在一起」造成的？',
          a: '量到雙體還不夠。要把兩者相觸那個殘基改掉再跑一次——雙體形不成、藥就又有效，這才是證據。',
          opens: { samples: ['s_cons'], assays: ['a_coip'], arms: ['c_iface'] } },
        { id: 'q_which', cost: 1, q: '怎麼知道是短的那個在傳訊號，不是全長的？',
          a: '設計分得開的干擾 RNA。一支認新接合點、只打短的；一支認被刪掉的那一段、只打全長的。順便把兩個同家族的也各打一次。',
          opens: { samples: ['s_si'], arms: ['c_which'] } },
        { id: 'q_before', cost: 1, q: '這些變異在用藥前就有嗎？',
          a: '沒用過藥的檢體裡測不到。可是論文自己寫了保留——這個方法無法排除用藥前就有很少的量、之後被選出來。這句話要寫進結論。',
          opens: { samples: ['s_naive'], arms: ['c_naive'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '黎淨之', role: '分子生物技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管抗藥細胞自己站著，什麼都說不出來。' },
        { id: 'q_junc', cost: 1, q: '怎麼只量那條短的轉錄本？',
          a: '引子跨在新接合點上。只有把那幾個外顯子跳掉的轉錄本才有這個接點，全長的黏不上去。',
          opens: { assays: ['a_qpcr'] } },
        { id: 'q_tag', cost: 1, q: '同一個蛋白要怎麼看它有沒有兩兩結合？',
          a: '做兩種標籤、一起表現進去。拉一種標籤，驗上面有沒有另一種。只有兩兩靠在一起才抓得到。',
          opens: { samples: ['s_cons'], assays: ['a_coip'] } },
        { id: 'q_pt', cost: 1, q: '病人的檢體能做到什麼程度？',
          a: '腫瘤含量七成以上的才用，RNA 抽得出來就能擴增轉錄本定序。轉染和雙體那些要細胞，病人檢體做不了。',
          opens: { samples: ['s_pt'] } }
      ] }
  ],

  board: {
    title: '給齊秀蘭的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'drug', family: 'drug', label: '換一個同類的藥就不會這樣了嗎',
        options: [
          { id: 'A', text: '看那個藥怎麼佔住口袋：解離很慢、佔死不放的那一種，雙體照樣形成卻打不開下游；三篇論文機制一致，但對哪幾個藥算在內互相打架' },
          { id: 'B', text: '隨便換一個同類的藥就解決了' },
          { id: 'C', text: '這件事只跟基因型有關，和用哪個藥無關' },
          { id: 'D', text: '三篇論文對哪些藥會這樣的看法完全一致' }
        ] },
      { id: 'part', family: 'part', label: '那個零件到底怎麼了',
        options: [
          { id: 'A', text: '多出一條短的轉錄本，少了中間五個外顯子（正是接上游的那一段），而基因本身沒有缺口' },
          { id: 'B', text: '標的上長出了把關位置的突變' },
          { id: 'C', text: '那個基因被切掉了一段 DNA' },
          { id: 'D', text: '整個細胞的接合都亂了' }
        ] },
      { id: 'why', family: 'why', label: '為什麼變短就不受藥的制',
        options: [
          { id: 'A', text: '它會兩兩靠在一起；藥照樣結合得上去（試管裡擋得住），而把雙體界面改掉，藥就又有效' },
          { id: 'B', text: '短的那個結合不了藥' },
          { id: 'C', text: '是另外兩個同家族的蛋白在替它傳訊號' },
          { id: 'D', text: '訊號是全長的那一個在傳，短的只是旁觀' }
        ] },
      { id: 'pt', family: 'pt', label: '病人身上常不常見，下一步用什麼藥',
        options: [
          { id: 'A', text: '十九位裡六位，刪法有四種；沒用過藥的檢體測不到，但方法無法排除用藥前就有少量；下游抑制劑還有效' },
          { id: 'B', text: '只在細胞實驗裡出現過，病人身上沒有' },
          { id: 'C', text: '證明了這些變異在用藥前完全不存在' },
          { id: 'D', text: '下游的抑制劑也沒有用' }
        ] }
    ],
    reply: {
      part: '短了一段，而且不是被磨掉的——是本來就做短了。這兩種我分得很清楚。',
      why: '兩個靠在一起互相推。單獨試是好的，這句話我講了一整年。',
      pt: '別家也有，而且短法不只一種。至於「以前完全沒有」——你沒這樣寫，很好。看不清楚的我也不寫。',
      drug: '工具不是都一樣的。鬆手快的和咬住不放的，用起來完全是兩回事。三位師傅各寫各的那一段，你照抄下來沒有替他們和解——這才是老實的記法。'
    }
  },

  papers: [
    { key: 'A', short: 'Poulikakos 2011', role: '案子的主軸：少掉五個外顯子的短版本靠著兩兩相靠繞過藥',
      authors: 'Poulikakos PI, Persaud Y, Janakiraman M, et al.',
      title: 'RAF inhibitor resistance is mediated by dimerization of aberrantly spliced BRAF(V600E)',
      journal: 'Nature', year: 2011, vol: '480', pages: '387-390', pmid: '22113612' },
    { key: 'B', short: 'Poulikakos 2010', role: '前一年同一組人馬做出的機制：藥結合在雙體的一邊，打開的是另一邊；化學遺傳學把這件事證到最乾淨',
      authors: 'Poulikakos PI, Zhang C, Bollag G, Shokat KM, Rosen N',
      title: 'RAF inhibitors transactivate RAF dimers and ERK signalling in cells with wild-type BRAF',
      journal: 'Nature', year: 2010, vol: '464', pages: '427-430', pmid: '20179705' },
    { key: 'C', short: 'Heidorn 2010', role: '另一組人馬：失活的標的加上游活化突變，在小鼠身上真的長出腫瘤；也是三組裡對「哪幾個藥會這樣」看法最不同的那一組',
      authors: 'Heidorn SJ, Milagre C, Whittaker S, et al.',
      title: 'Kinase-dead BRAF and oncogenic RAS cooperate to drive tumor progression through CRAF',
      journal: 'Cell', year: 2010, vol: '140', pages: '209-221', pmid: '20141835' },
    { key: 'D', short: 'Hatzivassiliou 2010', role: '第三組人馬：用純化的蛋白和結晶直接量雙體，並指出一個解離很慢的同類藥不會打開下游',
      authors: 'Hatzivassiliou G, Song K, Yen I, et al.',
      title: 'RAF inhibitors prime wild-type RAF to activate the MAPK pathway and enhance growth',
      journal: 'Nature', year: 2010, vol: '464', pages: '431-435', pmid: '20130576' },
    { key: 'E', short: 'Shi 2014', role: '獨立世代：四十四位病人裡，換接合這一條路出現在 13% 的進展病灶，而把關位置的突變是零例',
      authors: 'Shi H, Hugo W, Kong X, et al.',
      title: 'Acquired resistance and clonal evolution in melanoma during BRAF inhibitor therapy',
      journal: 'Cancer Discov', year: 2014, vol: '4', pages: '80-93', pmid: '24265155' },
    { key: 'F', short: 'Van Allen 2014', role: '另一個獨立世代，而且是反面的教材：它的檢體量不到換接合，作者自己說算出的比例只會低估',
      authors: 'Van Allen EM, Wagle N, Sucker A, et al.',
      title: 'The genetic landscape of clinical resistance to RAF inhibition in metastatic melanoma',
      journal: 'Cancer Discov', year: 2014, vol: '4', pages: '94-109', pmid: '24265153' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。三組人馬在「哪幾個藥會造成這個現象」上互相打架，這一點照各自量到的寫，沒有替它們和解。齊秀蘭與鐘錶行是為教學而寫。'
};
