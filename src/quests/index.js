/* Every quest the building holds, and the halls their doors open from.
   A hall shows five doors. A door is dark until its quest is written; the gate
   (tools/gate.js) checks each quest before it is allowed in here. */

import m01 from './m01.js';
import m02 from './m02.js';
import m03 from './m03.js';
import m04 from './m04.js';
import m05 from './m05.js';
import m06 from './m06.js';
import m07 from './m07.js';
import m08 from './m08.js';
import m09 from './m09.js';
import m10 from './m10.js';
import t01 from './t01.js';
import t02 from './t02.js';
import t03 from './t03.js';
import t04 from './t04.js';
import t05 from './t05.js';
import t06 from './t06.js';
import t07 from './t07.js';
import t08 from './t08.js';
import t09 from './t09.js';
import t10 from './t10.js';

export const HALLS = [
  { id: 1, name: '機制廳', en: 'MECHANISM', sub: '病灶裡發生了什麼事',
    accent: 0x8ddacb, css: '#8ddacb', floor: 'marble', wall: 'stone',
    doors: ['m01', 'm02', 'm03', 'm04', 'm05'] },
  { id: 2, name: '治療廳', en: 'TREATMENT', sub: '這個療法能幫上誰',
    accent: 0xf0b3aa, css: '#f0b3aa', floor: 'parquet', wall: 'panel',
    doors: ['t01', 't02', 't03', 't04', 't05'] },
  { id: 3, name: '抗藥廳', en: 'RESISTANCE', sub: '有效的藥為什麼失效',
    accent: 0xeed49a, css: '#eed49a', floor: 'clinic', wall: 'rose',
    doors: ['m06', 'm07', 'm08', 'm09', 'm10'] },
  { id: 4, name: '工程廳', en: 'ENGINEERING', sub: '把認得癌細胞的能力裝回去',
    accent: 0x9fe0c1, css: '#9fe0c1', floor: 'resin', wall: 'clean',
    doors: ['t06', 't07', 't08', 't09', 't10'] }
];

/* Titles for doors whose quest is not written yet, so a hall still reads as a hall. */
export const PLANNED = {
  m01: '總機室自己接通的線', m02: '每一把都改在同一根', m03: '河岸錄音室的雙峰',
  m04: '被裁掉的半行字', m05: '兩種補法的裁縫店', m06: '塞子還在，水還是來',
  m07: '修錶匠又走快的鐘', m08: '手術前的空白日曆', m09: '一直亮著的招牌',
  m10: '畢業紀念冊裡的淡影', t01: '消失的藍色隊徽', t02: '沒有上車的乘客',
  t03: '市場磅秤的零刻度', t04: '只剩完賽者的照片', t05: '港邊剩下的一盞燈',
  t06: '兩張相同的入場券', t07: '上下兩層的地圖', t08: '布樣背面的編號',
  t09: '兩盤一爐，配錯就不發', t10: '夜市旋轉木馬的紅鈕'
};

const LIST = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, t01, t02, t03, t04, t05, t06, t07, t08, t09, t10];
export const QUESTS = Object.fromEntries(LIST.map(q => [q.id, q]));
export default QUESTS;
