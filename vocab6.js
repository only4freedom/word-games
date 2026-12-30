/* 单词游戏厅共享词库：人教 PEP 六年级上册 Unit 1-6（144 词）
   用法：各游戏 <script src="vocab6.js"></script> 后读 window.WORD_GRADE（URL ?g=6 为六上，默认五上）
   六上时用 GRADE6_RAW_VOCAB 替换本游戏五上词库；喊麦用 GRADE6_WORDS（含音节拆分 syl） */
window.WORD_GRADE = (new URLSearchParams(location.search).get('g') === '6') ? 6 : 5;
window.GRADE6_RAW_VOCAB = {
1: `was|（be 的第一和第三人称单数过去式）
climb|攀登；爬
kilometre|千米；公里
gingerbread house|姜饼屋
send|邮寄；发送
go|去；走
thousand|一千
clay|黏土；陶土
see|看见
village|村庄；村镇
eat|吃
dry|干的
take|做（某个动作；和名词连用代替某个动词）
view|景色
inspiring|鼓舞人心的
bamboo|竹；竹子
pumpkin|南瓜
restaurant|餐馆；餐厅
airport|机场
New Zealand|新西兰
Hong Kong–Zhuhai–Macao Bridge|港珠澳大桥
Paris|巴黎
Eiffel Tower|埃菲尔铁塔
Terracotta Warriors|兵马俑
Jinggangshan Revolution Museum|井冈山革命博物馆
the Red Army|红军`,
2: `paste|粘贴
dress|穿衣服
gala|演出；庆典
count down|倒计时
marathon|马拉松赛跑
as|作为
race|赛跑；速度竞赛
run|跑；奔跑
cheer|欢呼；加油
book fair|书市
writer|作家；作者
read|阅读
make|做；使出现
sing|唱（歌）；演唱
wear|穿；戴
yesterday|昨天
notice|通知
wake|醒；醒来
later|随后；后来
judge|裁判
begin|开始
win|获胜
winner|获胜的人（或队）；成功者
ever|（进行比较时用于加强语气）以往任何时候
exciting|令人激动的`,
3: `cold|感冒
ill|不舒服；生病的
head|头；头部
runny nose|流鼻涕
soon|很快；马上
fever|发烧；发热
cough|咳嗽
discuss|讨论；商量
diet|日常饮食
stay up|熬夜
cry|哭；哭泣
another|另一；不同的（人或事物）
call|（给……）打电话
email|电子邮件
unhappy|不快乐的；难过的
glass|一杯（的量）；玻璃
may|也许；可能
add|补充说；增加
video|视频；录像
better|舒畅些的；（病势）好转的`,
4: `money|钱
pocket money|零花钱
schoolbag|书包
goods|商品
drink|饮料
service|服务
haircut|理发；发型
microscope|显微镜
lucky|幸运的
half|一半
save up|攒钱
sale|特价销售；出售
ticket|票
manage|管理
sell|出售；售卖
jar|罐子
for example|例如`,
5: `planet|行星
earth|地球
sky|天；天空
daytime|白天
cloud|云
moon|月球；月亮；卫星
star|恒星；星
space|太空；空间
outer space|外太空
space station|空间站
ocean|大海；海洋
marble|（玻璃）弹子
satellite|人造卫星
soil|土壤
alien|外星生物
sunrise|日出
rover|探测器
into|朝；进入
telescope|望远镜
astronaut|航天员；宇航员
spaceship|宇宙飞船
month|月；月份
taikonaut|中国航天员
cloth|（一块）布；织物
toothpaste|牙膏
question|问题
sunset|日落
time|次；回
Mars|火星`,
6: `power|能；能量
electricity|电
solar|太阳的
type|类型；种类
energy|能源
light|照亮
heat|加热；（使）变暖；热量
cool|（使）变凉，冷却
run|（使）运转
resource|资源
run out|用完
change|（使）不同；改变
quick|迅速的；快的
shower|淋浴
bottle|瓶子
unplug|拔掉……的电源插头
difference|差别；不同（之处）
reduce|减少
air conditioner|空调机
drive|驾驶；开车
reuse|再次使用；重复使用
own|自己的
market|集市；市场
top|（位置、级别或程度）最高的
useful|有用的；有益的
dirty|脏的
side|一面；一边`
};
/* 六上时把页面静态文案 五上/119 换成 六上/144（标题/副标题） */
if (window.WORD_GRADE === 6) {
  const fixGradeText = () => {
    document.title = document.title.replace(/五年级上册/g, '六年级上册').replace(/五上/g, '六上').replace(/119/g, '144');
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (/五年级上册|五上|119/.test(n.nodeValue))
        n.nodeValue = n.nodeValue.replace(/五年级上册/g, '六年级上册').replace(/五上/g, '六上').replace(/119/g, '144');
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixGradeText);
  else fixGradeText();
}
/* 音节拆分（喊麦跟拍用）：短语按词拆，单词按元音组拆，特殊词查表 */
window.GRADE6_SYL_OVERRIDES = {
  kilometre:['ki','lo','me','tre'], gingerbread:['gin','ger','bread'], inspiring:['in','spir','ing'],
  restaurant:['res','tau','rant'], airport:['air','port'], zealand:['Zea','land'],
  zhuhai:['Zhu','hai'], macao:['Ma','cao'], eiffel:['Eif','fel'], terracotta:['Ter','ra','cot','ta'],
  warriors:['War','ri','ors'], jinggangshan:['Jing','gang','shan'], revolution:['Rev','o','lu','tion'],
  museum:['Mu','se','um'], marathon:['ma','ra','thon'], yesterday:['yes','ter','day'],
  exciting:['ex','cit','ing'], unhappy:['un','hap','py'], another:['a','noth','er'],
  pocket:['pock','et'], schoolbag:['school','bag'], microscope:['mi','cro','scope'],
  planet:['plan','et'], daytime:['day','time'], satellite:['sat','el','lite'],
  alien:['a','li','en'], sunrise:['sun','rise'], sunset:['sun','set'], telescope:['tel','e','scope'],
  astronaut:['as','tro','naut'], spaceship:['space','ship'], taikonaut:['tai','ko','naut'],
  toothpaste:['tooth','paste'], question:['ques','tion'], electricity:['e','lec','tric','i','ty'],
  energy:['en','er','gy'], resource:['re','source'], difference:['dif','fer','ence'],
  conditioner:['con','di','tion','er'], useful:['use','ful'], village:['vil','lage'],
  thousand:['thou','sand'], bamboo:['bam','boo'], pumpkin:['pump','kin'], notice:['no','tice'],
  winner:['win','ner'], fever:['fe','ver'], discuss:['dis','cuss'], diet:['di','et'],
  video:['vid','e','o'], better:['bet','ter'], money:['mon','ey'], service:['ser','vice'],
  haircut:['hair','cut'], lucky:['luck','y'], manage:['man','age'], ocean:['o','cean'],
  marble:['mar','ble'], soil:['soil'], rover:['ro','ver'], into:['in','to'],
  month:['month'], power:['pow','er'], solar:['so','lar'], shower:['show','er'],
  bottle:['bot','tle'], unplug:['un','plug'], reduce:['re','duce'], market:['mar','ket'],
  dirty:['dir','ty'], china:['Chi','na'], bridge:['Bridge'], tower:['Tow','er'],
  army:['Ar','my'], ever:['ev','er'], begin:['be','gin'], later:['la','ter'],
  judge:['judge'], cheer:['cheer'], gala:['ga','la'], paste:['paste'],
  house:['house'], take:['take'], race:['race'], make:['make'], wake:['wake'], nose:['nose'],
  save:['save'], sale:['sale'], space:['space'], time:['time'], type:['type'], change:['change'],
  drive:['drive'], reuse:['re','use'], side:['side'], example:['ex','am','ple'], outer:['ou','ter'],
  station:['sta','tion'], writer:['wri','ter'], runny:['run','ny'], ticket:['tick','et']
};
window.syllabifyWord = function (word) {
  const key = word.toLowerCase();
  if (window.GRADE6_SYL_OVERRIDES[key]) {
    const o = window.GRADE6_SYL_OVERRIDES[key];
    if (/^[A-Z]/.test(word) && /^[a-z]/.test(o[0])) return [o[0][0].toUpperCase() + o[0].slice(1)].concat(o.slice(1));
    return o.slice();
  }
  if (word.length <= 3) return [word];
  const isV = c => 'aeiouyAEIOUY'.includes(c);
  const parts = []; let cur = '', i = 0;
  while (i < word.length) {
    cur += word[i];
    if (isV(word[i])) {
      /* 吃掉连续元音 */
      while (i + 1 < word.length && isV(word[i + 1]) && !(word[i].toLowerCase() === 'e' && i + 2 === word.length)) { i++; cur += word[i]; }
      /* 元音后跟 2+ 辅音且后面还有元音：在第一个辅音后断开 */
      let j = i + 1; while (j < word.length && !isV(word[j])) j++;
      if (j < word.length && j - i >= 3) { cur += word[i + 1]; i++; parts.push(cur); cur = ''; }
      else if (j < word.length && j - i === 2) { parts.push(cur); cur = ''; }
    }
    i++;
  }
  if (cur) parts.push(cur);
  /* 合并无元音的尾巴与过短片段 */
  const out = [];
  for (const p of parts) {
    if (out.length && !/[aeiouyAEIOUY]/.test(p)) out[out.length - 1] += p;
    else out.push(p);
  }
  return out.length ? out : [word];
};
window.GRADE6_WORDS = [];
for (const u of [1, 2, 3, 4, 5, 6]) {
  window.GRADE6_RAW_VOCAB[u].trim().split('\n').forEach(line => {
    const k = line.indexOf('|'); if (k < 0) return;
    const en = line.slice(0, k).trim(), cn = line.slice(k + 1).trim();
    const syl = en.split(/[\s\u2013-]+/).filter(Boolean).flatMap(w => window.syllabifyWord(w));
    window.GRADE6_WORDS.push({ u, en, cn, syl });
  });
}
