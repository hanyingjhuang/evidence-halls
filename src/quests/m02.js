/* M02　每一把都改在同一根
   老鎖匠說，被動過手腳的鎖他看過幾千把。真正厲害的不是把鎖撬壞，是只改一根鎖簧
   ——改完那把鎖照樣轉得動，只是不再需要鑰匙了。

   科學依據：Davies H 等人，人類癌症中的 BRAF 基因突變
   （Nature 2002;417:949-954，PMID 12068308）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。鎖行和老鎖匠是為教學而寫。

   這一關有三件事要學。第一，突變集中在同一個位置，而且那個鹼基變化不是紫外線
   留下的那一種——這個病唯一已知的環境因素解釋不了它最常見的突變。第二，要說
   「是這個突變讓細胞轉形的」，得有一個把催化位點改掉的對照。第三，常見的那個
   突變讓細胞不再需要上游的開關，而比較罕見的那幾個仍然需要——同一個基因上的
   突變，彼此並不等價。 */

export default {
  id: 'm02', hall: 1, door: 1,
  title: '每一把都改在同一根',
  subtitle: '同一個位置、同一種改法，而且這把鎖不再需要鑰匙',
  client: {
    name: '彭樹德', is: '開了四十年的鎖行師傅，女兒在做癌症基因檢測',
    asks: '被動過手腳的鎖我看過幾千把。厲害的不是把鎖撬壞，是只改一根鎖簧——改完照樣轉得動，只是不必再用鑰匙。我女兒說有個基因也是這樣，我想知道是不是同一回事。'
  },
  room: { shell: 'lab', light: 'dusk', dress: 'plain' },
  budget: { credits: 46, label: '定序與細胞實驗額度', topup: 8 },

  hypotheses: {
    p_hot:     { family: 'pattern', text: '集中在激酶區域的兩處，絕大多數落在活化片段上同一個位置、換成同一種帶負電的胺基酸；而那個鹼基變化和紫外線留下的那一種不一樣，所以日曬解釋不了它' },
    p_uv:      { family: 'pattern', text: '是紫外線造成的' },
    p_spread:  { family: 'pattern', text: '散布在整個基因上，沒有集中在哪裡' },
    p_germ:    { family: 'pattern', text: '那是遺傳來的變異，不是腫瘤自己的' },

    a_kin:     { family: 'active',  text: '讓基礎活性升高、下游跟著被活化，而且能讓細胞轉形——轉形靠的就是激酶活性，把催化位點改掉就不轉形了；不過不同突變升高的幅度差很多' },
    a_dead:    { family: 'active',  text: '把酵素弄壞了，活性降低' },
    a_same:    { family: 'active',  text: '每一個突變升高的幅度都一樣' },
    a_nokin:   { family: 'active',  text: '會讓細胞轉形，但跟激酶活性無關' },

    n_free:    { family: 'need',    text: '常見的那個突變讓細胞不再需要上游的開關，而比較罕見的那幾個仍然需要——同一個基因上的突變並不等價' },
    n_need:    { family: 'need',    text: '帶常見突變的細胞還是需要上游那個開關' },
    n_all:     { family: 'need',    text: '這個基因上所有的突變都不需要上游' },
    n_never:   { family: 'need',    text: '這兩個基因的突變從來不會出現在同一個癌細胞裡' }
  },
  families: {
    pattern: { truth: 'p_hot',  ask: '這些突變集中在哪裡，而且是什麼造成的？' },
    active:  { truth: 'a_kin',  ask: '這些突變對那個酵素做了什麼？' },
    need:    { truth: 'n_free', ask: '帶這些突變的細胞，還需要上游那個開關嗎？',
               sole: '這一題的三個對手各只有一次量測能擋掉：常見突變要看那九株的顯微注射、罕見突變要看另外三株、兩個基因同時突變的例子要看那四個病例。論文沒有第二組獨立的實驗可以換一條路走。' }
  },

  samples: [
    { id: 's_first', name: '最初那十五株癌細胞株', what: 'cells', cost: 2,
      note: '每一株都有同一個人的淋巴母細胞株可以配對。' },
    { id: 's_panel', name: '另外五百多株癌細胞株', what: 'cells', cost: 4,
      note: '涵蓋很多癌別，每一個癌別各有幾株到上百株。' },
    { id: 's_normal', name: '正常組織的 DNA', what: 'cells', cost: 2,
      note: '三百多份，用來把人群裡本來就有的變異排掉。' },
    { id: 's_primary', name: '原發腫瘤與短期培養', what: 'cells', cost: 3,
      note: '三百多份直接從病人身上來的，培養不超過十五代。' },
    { id: 's_cons', name: '一組表現構築', what: 'cells', cost: 3,
      note: '野生型、四種突變型，還有一個把催化位點改掉的。' },
    { id: 's_cos', name: '用來做瞬時表現的細胞', what: 'cells', cost: 2,
      note: '裝進去的蛋白可以拉下來測活性，也可以看內生下游的狀態。' },
    { id: 's_3t3', name: '纖維母細胞', what: 'cells', cost: 2,
      note: '養三週看會不會長出轉形的群落。' },
    { id: 's_mut', name: '帶不同突變的癌細胞株', what: 'cells', cost: 3,
      note: '帶常見突變的九株、帶比較罕見突變的三株。' },
    { id: 's_ab', name: '中和上游蛋白的單株抗體', what: 'cells', cost: 3,
      note: '用顯微注射打進單一細胞，看它還長不長。' }
  ],

  assays: [
    { id: 'a_scan', name: '異源雙股掃描與直接定序', needs: ['cells'], cost: 3,
      note: '先掃出有差異的片段，再把 PCR 產物直接定序。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_exon', name: '指定外顯子定序', needs: ['cells'], cost: 2,
      note: '只定那兩個已經知道會出事的外顯子。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_sig', name: '鹼基變化型態分析', needs: ['cells'], cost: 2,
      note: '看是哪一種鹼基換成哪一種，再和已知的致變因子比對。', blank: '這個方法要定序結果。' },
    { id: 'a_casc', name: '激酶串聯活性測定', needs: ['cells'], cost: 3,
      note: '把蛋白拉下來，用下游三個受質依序測它的活性。', blank: '這個方法要表現過的細胞。' },
    { id: 'a_blot', name: '磷酸化專一性墨點', needs: ['cells'], cost: 2,
      note: '只認得下游被雙磷酸化的活化型。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_focus', name: '群落轉形測定', needs: ['cells'], cost: 3,
      note: '算每奈克 DNA 長出幾個轉形群落。', blank: '這個方法要細胞和構築。' },
    { id: 'a_inject', name: '顯微注射與增生追蹤', needs: ['cells'], cost: 4,
      note: '把抗體打進單一細胞，再看它分不分裂。', blank: '這個方法要細胞和抗體。' },
    { id: 'a_count', name: '頻率統計', needs: ['cells'], cost: 2,
      note: '分子分母都要寫清楚，沒有驗到的癌別也要列。', blank: '這個方法要成組的檢體。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_matched', name: '對照同一個人的正常細胞', note: '同一個人的癌細胞和正常細胞一起驗。' },
    { id: 'c_pop', name: '對照正常人群的變異', note: '三百多份正常組織 DNA 一起掃。' },
    { id: 'c_type', name: '依癌別分開', note: '每一個癌別各算一次，沒驗到的也要寫。' },
    { id: 'c_cellprim', name: '細胞株對原發腫瘤', note: '兩種來源的分布擺在一起看。' },
    { id: 'c_wtmut', name: '野生型對各種突變型', note: '每一種突變分別裝回去，一個一個比。' },
    { id: 'c_dead', name: '加上催化位點改掉的那一個', note: '把催化位點改掉，看效果還在不在。' },
    { id: 'c_common', name: '只看帶常見突變的那幾株', note: '九株帶同一個常見突變的。' },
    { id: 'c_rare', name: '只看帶罕見突變的那幾株', note: '三株帶比較少見突變的。' },
    { id: 'c_uv', name: '對照紫外線造成的變化型態', note: '和日曬相關癌症裡看到的那種鹼基變化比。' }
  ],

  runs: [
    /* ── 集中在哪裡，什麼造成的 ── */
    { sample: 's_panel', assay: 'a_count', arm: 'c_type',
      shows: '五百多株細胞株，分母寫清楚再算：黑色素瘤 34 株裡 20 株（59%）、大腸癌 40 株裡 7 株（18%）、腦瘤 38 株裡 4 株（11%）、肺癌 131 株裡 4 株（3%，四株全是腺癌，腺癌共 35 株）、肉瘤 59 株裡 5 株（9%）、卵巢癌 26 株裡 1 株、乳癌 45 株裡 1 株、肝癌 7 株裡 1 株。而 29 株神經母細胞瘤、10 株膀胱癌、53 株血癌與淋巴癌、11 株子宮頸癌、11 株腎細胞癌，以及其他好幾個癌別，一株都沒有。全部 43 個突變都落在同樣的兩個外顯子裡。',
      rules: ['p_spread'], supports: ['p_hot'],
      where: 'Results — 第三、四段；Table 1' },

    { sample: 's_primary', assay: 'a_exon', arm: 'c_cellprim',
      shows: '既然都落在那兩個外顯子，就只定那兩個：三百多份原發腫瘤與短期培養裡驗到 28 份。原發黑色素瘤 9 份裡 6 份、黑色素瘤短期培養 15 份裡 12 份、大腸癌 33 份裡 4 份、卵巢腫瘤 35 份裡 5 份、肉瘤 182 份裡 1 份。乳癌、腦瘤、前列腺癌、肺癌、頭頸癌都沒有驗到。論文寫明突變在細胞株和原發腫瘤裡的分布「非常相似」，而且 89% 落在活化片段之內或緊鄰的位置，其中同一個位置換成帶負電胺基酸的佔了活化片段突變的 92%；另外 11% 落在結合 ATP 的那個甘胺酸環上。',
      rules: ['p_spread'], supports: ['p_hot'],
      where: 'Results — 第四、八段；Table 1' },

    { sample: 's_primary', assay: 'a_sig', arm: 'c_uv',
      shows: '看鹼基變化的型態：黑色素瘤裡 38 個突變有 35 個（92%）是同一種單一鹼基的轉換。而紫外線造成嘧啶二聚體之後留下的是另外兩種型態——那兩種在日曬相關的皮膚癌裡很常見，在這裡卻不是主要的那一種。日曬是這個病唯一已知的環境因素，可是它解釋不了最常見的這個突變。',
      rules: ['p_uv'], supports: ['p_hot'],
      where: 'Results — 第六段' },

    { sample: 's_first', assay: 'a_scan', arm: 'c_matched',
      shows: '最初十五株細胞株，每一株都配一份同一個人的淋巴母細胞株。掃出三個單一鹼基的改變，三個在配對的正常細胞裡都沒有，所以是腫瘤後天取得的。另外要註明的是：有一個外顯子（含 135 個鹼基對的編碼序列）換了五組引子都擴增不起來，這一段沒有被掃到。',
      rules: ['p_germ'], supports: ['p_hot'],
      where: 'Results — 第二段' },

    /* ── 對酵素做了什麼 ── */
    { sample: 's_cos', assay: 'a_casc', arm: 'c_wtmut',
      shows: '把野生型和四種突變型分別裝進細胞、拉下來測活性：四個突變的基礎活性都比野生型高，可是差得很遠——甘胺酸環上那一個大約 12.5 倍、活化片段上最常見那一個大約 10.7 倍，另外兩個只有大約 2 倍和 5.7 倍。每一管都做三重複。',
      rules: ['a_dead', 'a_same'], supports: ['a_kin'],
      where: 'Results — 第九段；Figure 3a' },

    { sample: 's_cos', assay: 'a_blot', arm: 'c_wtmut',
      shows: '用只認得活化型的磷酸化專一抗體看內生的下游：四個突變都讓下游被活化。而且和體外活性一致——體外活性高的那兩個，讓下游磷酸化的程度也比較強。',
      rules: ['a_dead', 'a_same'], supports: ['a_kin'],
      where: 'Results — 第九段；Figure 3b' },

    { sample: 's_3t3', assay: 'a_focus', arm: 'c_dead',
      shows: '群落轉形：野生型每奈克 DNA 只長 0.0013 個群落，四個突變是 0.09 到 0.18 個——高了 70 到 138 倍。關鍵的那一組對照是把催化位點那個胺基酸改掉：轉形能力就消失了，證明轉形靠的是激酶活性。',
      rules: ['a_nokin'], supports: ['a_kin'],
      where: 'Results — 第十段；Table 2' },

    /* ── 還需要上游那個開關嗎 ── */
    { sample: 's_ab', assay: 'a_inject', arm: 'c_common',
      shows: '把中和上游蛋白的抗體用顯微注射打進帶常見突變的細胞：八株帶那個常見突變的、加上一株帶同一位置另一種帶負電替換的，增生都沒有被擋住。',
      rules: ['n_need'], supports: ['n_free'],
      where: 'Results — 最後一段；Table 3' },

    { sample: 's_ab', assay: 'a_inject', arm: 'c_rare',
      shows: '同樣的抗體打進帶比較罕見突變的三株細胞：這三株的增生被擋住了。其中兩株同時帶上游的突變、一株沒有。',
      rules: ['n_all'], supports: ['n_free'],
      where: 'Results — 最後一段；Table 3' },

    { sample: 's_panel', assay: 'a_scan', arm: 'c_pop',
      shows: '把上游那三個基因在全部細胞株裡也掃一遍：有四個癌症同時帶上游和這個基因的突變，三株細胞株加一份原發腫瘤。重點在這四個全部來自「帶比較罕見突變」那一組（該組一共篩了 12 個）；反過來，51 份帶常見突變的檢體裡，沒有一份同時帶上游的突變。',
      rules: ['n_never'], supports: ['n_free'],
      where: 'Results — 倒數第二段' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_cos', assay: 'a_casc', arm: 'c_dead',
      shows: '把催化位點改掉的那一個也測一次活性：活性如預期地沒了。還有一個值得看的落差——最常見那個突變的激酶活性比被上游活化的野生型還高，可是在轉形測定裡，它的轉形能力比上游的活化型突變低五十倍。論文的解讀是上游那個蛋白會對好幾個下游分子發訊號，而這個酵素可能主要只走一條路。',
      rules: [], supports: ['a_kin'],
      why: '這一段論文沒有挑對自己有利的那一邊，值得讀。可是它分不開你手上任何一組講法——要排除「跟激酶活性無關」，得在轉形測定裡看那個催化位點對照，不是在活性測定裡。',
      where: 'Results — 第十段' },

    { sample: 's_normal', assay: 'a_scan', arm: 'c_pop',
      shows: '三百多份正常組織的 DNA 掃過一遍，把人群裡本來就有的變異、還有意義不明的變異都列出來排除掉。',
      rules: [], supports: ['p_hot'],
      why: '這是癌症定序必須做的過濾步驟，少了它你會把常見的多形性當成突變。但它本身不是結果——要證明某個改變是腫瘤後天取得的，得用同一個人的正常細胞。',
      where: 'Results — 第三段' },

    { sample: 's_first', assay: 'a_scan', arm: 'c_none',
      shows: '這十五株細胞株掃得出序列差異。',
      rules: [], supports: [],
      why: '沒有同一個人的正常細胞可以比，一個鹼基差異分不出是腫瘤的還是這個人本來就有的。第三欄要填「對照同一個人的正常細胞」。' },

    { sample: 's_panel', assay: 'a_count', arm: 'c_none',
      shows: '五百多株裡總共驗到 43 株帶突變。',
      rules: [], supports: [],
      why: '一個總數沒有用。要說哪一種癌症比較常見，分母得按癌別分開，而且沒有驗到的癌別也要列出來。第三欄要填「依癌別分開」。',
      where: 'Results — 第三段' },

    { sample: 's_3t3', assay: 'a_focus', arm: 'c_none',
      shows: '這些纖維母細胞長得出轉形群落。',
      rules: [], supports: [],
      why: '沒有野生型、也沒有催化位點改掉的那一個擺在旁邊，一盤群落什麼都不能證明。第三欄要填「加上催化位點改掉的那一個」。' },

    { sample: 's_mut', assay: 'a_casc', arm: 'c_common',
      shows: '這些癌細胞株的激酶活性量得出來，不過每一株的背景基因都不一樣，活性差異讀不出是哪一個突變造成的。',
      rules: [], supports: [],
      why: '要乾淨地比突變，得把它們分別裝進同一種細胞。這些癌細胞株的用處是問「它還需不需要上游」。' },

    { sample: 's_primary', assay: 'a_inject', arm: 'c_common',
      shows: '原發腫瘤檢體沒辦法做顯微注射，它們不是在培養的活細胞。',
      rules: [], supports: [],
      why: '顯微注射要能貼附、能分裂的細胞株。原發檢體回答的是頻率和分布。' },

    { sample: 's_cons', assay: 'a_sig', arm: 'c_uv',
      shows: '構築是我們自己做出來的，它的鹼基變化型態是我們設計的，不帶任何關於成因的資訊。',
      rules: [], supports: [],
      why: '要問紫外線，得看病人檢體裡真實出現的鹼基變化型態。' },

    { sample: 's_ab', assay: 'a_focus', arm: 'c_none',
      shows: '抗體本身不是可以長群落的細胞。',
      rules: [], supports: [],
      why: '抗體的用處是打進細胞裡把上游中和掉。要看轉形，用構築加纖維母細胞。' },

    { sample: 's_normal', assay: 'a_focus', arm: 'c_none',
      shows: '正常組織的 DNA 做不了轉形測定。',
      rules: [], supports: [],
      why: '這份檢體的用處是當人群變異的過濾背景。' }
  ],

  items: [
    { id: 'pins', name: '一排被改過的鎖簧', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '幾千把裡', rows: [['同一根', '被改'], ['同一種改法', '佔九成'], ['其他位置', '零星'] ] },
      look: '絨布上排著一列鎖簧，長短不一。彭樹德指著其中一根：「幾千把裡，被動的幾乎都是這一根，而且改法一模一樣。那不是巧合，那是有人知道改這根最有用。」',
      opens: { samples: ['s_panel', 's_primary'], assays: ['a_count', 'a_exon'], arms: ['c_type'] } },

    { id: 'wear', name: '兩種磨損的放大照', at: [-2.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '兩種痕跡', rows: [['天天開關', '一種形狀'], ['被動手腳', '另一種'], ['看形狀', '不看深淺'] ] },
      look: '兩張放大照並排，痕跡的形狀明顯不同。彭樹德說天天開關磨出來的是一種形狀，被人動過手腳是另一種，「我看形狀，不看深淺。深淺會騙人」。',
      opens: { assays: ['a_sig'], arms: ['c_uv'] } },

    { id: 'spare', name: '同一位客人的備份鎖', at: [-6.8, -2.6], is: 'paper',
      art: { kind: 'bracket', cap: '同一位客人', fine: '兩把一起看，才知道哪一把被動過' },
      look: '一個紙袋裡裝著兩把幾乎一樣的鎖。彭樹德說他驗鎖從來要兩把：「同一位客人家裡那把沒動過的，才是我的尺。」',
      opens: { samples: ['s_first', 's_normal'], assays: ['a_scan'], arms: ['c_matched', 'c_pop'] } },

    { id: 'filed', name: '一把銼掉轉軸的鎖', at: [-6.8, 1.0], is: 'screen',
      art: { kind: 'bracket', cap: '把轉軸銼掉', fine: '改了鎖簧也開不了——那就證明是鎖簧在作用' },
      look: '一把鎖的轉軸被銼掉了。彭樹德說這是他教學徒的最後一課：「把轉軸銼掉，再怎麼改鎖簧也開不了。這樣你才證明得出是鎖簧在作用。」',
      opens: { samples: ['s_cons', 's_cos', 's_3t3'], assays: ['a_casc', 'a_blot', 'a_focus'], arms: ['c_wtmut', 'c_dead'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'forest', rows: [['常見突變那九株', 0.95, 0.8, 1.0], ['罕見突變那三株', 0.12, 0.02, 0.35], ['野生型', 0.1, 0.01, 0.3] ] },
      look: '螢幕上停著一張增生比較圖，其中一群幾乎沒有被影響。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_mut', 's_ab'], assays: ['a_inject'], arms: ['c_common', 'c_rare'] } }
  ],

  cast: [
    { id: 'client', name: '彭樹德', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '只改一根鎖簧，鎖照樣轉得動，只是不必再用鑰匙。那個基因是不是這樣？',
        mid: '你查。我想知道三件事：被改的是不是同一根、改了以後有沒有變有力、還有那把鎖還需不需要鑰匙。',
        done: '同一根、同一種改法，而且那把鎖真的不必再用鑰匙了。可是改在別的位置的那幾把還是要——這點你分清楚了，很好。'
      },
      asks: [
        { id: 'q_shape', cost: 0, q: '您怎麼分正常磨損和被動手腳？',
          a: '看形狀，不看深淺。天天開關磨出來是一種形狀，被人動過是另一種。深淺會騙人。' },
        { id: 'q_spare', cost: 0, q: '為什麼驗鎖要兩把？',
          a: '同一位客人家裡那把沒動過的，才是我的尺。沒有尺，你說「這根不對」憑什麼？' },
        { id: 'q_axle', cost: 1, q: '把轉軸銼掉是要做什麼？', needs: 'filed',
          a: '證明是鎖簧在作用。轉軸銼掉，再怎麼改鎖簧也開不了——那你就知道剛才開得了，是鎖簧的功勞。' }
      ] },

    { id: 'mentor', name: '霍雅筑', role: '癌症基因體研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這些突變集中在哪裡而且是什麼造成的、它們對酵素做了什麼、還有帶突變的細胞還需不需要上游的開關。',
        mid: '第三題最容易寫過頭。同一個基因上的突變不一定等價——你要把兩群分開跑。',
        done: '這三行站得住。而且你沒有把常見那個突變的結論套到所有突變上。'
      },
      asks: [
        { id: 'q_somatic', cost: 1, q: '怎麼確定是腫瘤後天取得的？',
          a: '拿同一個人的正常細胞比。再另外掃一批正常人群的 DNA，把人群裡本來就有的多形性排掉。兩件事都要做。',
          opens: { samples: ['s_first', 's_normal'], arms: ['c_matched', 'c_pop'] } },
        { id: 'q_uv', cost: 1, q: '怎麼判斷是不是紫外線造成的？',
          a: '看鹼基變化的型態。紫外線留下的是特定幾種轉換，在日曬相關的皮膚癌裡很好認。如果這裡最常見的那一種不是它，日曬就解釋不了。',
          opens: { assays: ['a_sig'], arms: ['c_uv'] } },
        { id: 'q_dead', cost: 1, q: '怎麼證明轉形是靠激酶活性？',
          a: '把催化位點改掉，再做一次轉形測定。如果轉形就消失了，你才說得出口。只有活性數據是不夠的。',
          opens: { arms: ['c_dead'] } },
        { id: 'q_split', cost: 1, q: '為什麼要把常見和罕見的突變分開跑？',
          a: '因為它們可能不等價。這一題的答案很漂亮：常見那個不需要上游，罕見那幾個還是需要。混在一起跑，這個發現就不見了。',
          opens: { samples: ['s_mut', 's_ab'], arms: ['c_common', 'c_rare'] } },
        { id: 'q_denom', cost: 1, q: '頻率要怎麼報？',
          a: '按癌別分開，分子分母都寫出來，而且沒有驗到的癌別也要列。只報「總共驗到幾株」那個數字沒有意義。',
          opens: { assays: ['a_count'], arms: ['c_type'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '晏柏森', role: '定序核心技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管檢體的序列自己站著，什麼都說不出來。' },
        { id: 'q_narrow', cost: 1, q: '為什麼後面只定兩個外顯子？',
          a: '因為前面全基因掃完，四十三個突變全部落在那兩個裡。先掃完整的，再縮範圍去跑大量檢體——順序不能顛倒。',
          opens: { assays: ['a_exon'], arms: ['c_cellprim'] } },
        { id: 'q_fail', cost: 1, q: '有掃不到的地方嗎？',
          a: '有。一個外顯子換了五組引子都擴增不起來，那一段沒掃到。這要寫進報告，不能當它不存在。' },
        { id: 'q_clean', cost: 1, q: '要怎麼乾淨地比不同突變？',
          a: '分別裝進同一種細胞。拿帶不同突變的癌細胞株直接比活性，背景基因全都不一樣，比不出來。',
          opens: { samples: ['s_cons', 's_cos'], arms: ['c_wtmut'] } }
      ] }
  ],

  board: {
    title: '給彭樹德的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'pattern', family: 'pattern', label: '集中在哪裡，什麼造成的',
        options: [
          { id: 'A', text: '集中在兩處，絕大多數是同一個位置換成同一種胺基酸；而那個鹼基變化不是紫外線留下的那一種' },
          { id: 'B', text: '是紫外線造成的' },
          { id: 'C', text: '散布在整個基因上，沒有集中' },
          { id: 'D', text: '那是遺傳來的變異，不是腫瘤自己的' }
        ] },
      { id: 'active', family: 'active', label: '對酵素做了什麼',
        options: [
          { id: 'A', text: '活性升高、下游跟著活化、能讓細胞轉形，而轉形靠的是激酶活性；不同突變幅度差很多' },
          { id: 'B', text: '把酵素弄壞了，活性降低' },
          { id: 'C', text: '每一個突變升高的幅度都一樣' },
          { id: 'D', text: '會轉形，但跟激酶活性無關' }
        ] },
      { id: 'need', family: 'need', label: '還需要上游那個開關嗎',
        options: [
          { id: 'A', text: '常見那個不需要，罕見那幾個仍然需要——同一個基因上的突變並不等價' },
          { id: 'B', text: '帶常見突變的細胞還是需要' },
          { id: 'C', text: '這個基因上所有的突變都不需要' },
          { id: 'D', text: '這兩個基因的突變從來不會出現在同一個癌細胞裡' }
        ] }
    ],
    reply: {
      pattern: '同一根，同一種改法。而且那個形狀不是天天開關磨出來的——我一眼就分得出。',
      active: '轉軸銼掉就開不了，那就證明是鎖簧。我教學徒四十年就這一句。',
      need: '那把不必用鑰匙了。可是改在別的位置的那幾把還是要——你分清楚了，這才叫看懂。'
    }
  },

  paper: {
    authors: 'Davies H, Bignell GR, Cox C, et al.',
    title: 'Mutations of the BRAF gene in human cancer',
    journal: 'Nature', year: 2002, vol: '417', pages: '949-954', pmid: '12068308',
    note: '這一關的每一個數字都出自這篇論文。彭樹德與鎖行是為教學寫的。'
  }
};
