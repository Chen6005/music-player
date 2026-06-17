export const phases = [
  { id: 1, name: "第一阶段：懦弱与迎合 (Shadows & Submission)", desc: "在面具与迎合中迷失，压抑内心真实的声音。" },
  { id: 2, name: "第二阶段：觉醒与挣扎 (Awakening & Struggle)", desc: "直面破碎的自我，勇敢说不，在风暴中开始蜕变。" },
  { id: 3, name: "第三阶段：重建与力量 (Reconstruction & Strength)", desc: "在细微的日常中重组生活，建立边界，掌握节奏。" },
  { id: 4, name: "第四阶段：独处与王权 (Solitude & Sovereignty)", desc: "享受极致的平静与独处，不依附，在自己的王国里称王。" }
];

export const tracks = [
  // Phase 1
  {
    id: 1,
    phaseId: 1,
    title: "无声的回音 (Silent Echo)",
    style: "Acoustic Melancholy, Indie Pop",
    sunoStyle: "acoustic guitar, soft female vocals, sad, melancholic, intimate, slow tempo",
    narration: "人们都喜欢安静的乖孩子，于是我学会了闭嘴。可是，心里的声音，真的能被安静掩盖吗？",
    audioSrc: "audio/track01_song.mp3",
    narrationSrc: "audio/track01_narration.mp3",
    lyrics: [
      { time: 0, text: "（木吉他温柔扫弦）" },
      { time: 4, text: "风吹过空无一人的街角" },
      { time: 8, text: "我习惯性地把双手缩进外套" },
      { time: 13, text: "迎合着每一个路人的微笑" },
      { time: 18, text: "却早已忘记自己该怎么笑" },
      { time: 23, text: "心里的回音在悄悄叫喊" },
      { time: 28, text: "我是谁？有没有人能听到？" },
      { time: 33, text: "在这无声的世界里" },
      { time: 38, text: "我只是一粒卑微的尘埃" }
    ]
  },
  {
    id: 2,
    phaseId: 1,
    title: "玻璃玩偶 (Glass Doll)",
    style: "Ethereal Dream Pop",
    sunoStyle: "dream pop, ambient, ethereal female vocals, floating synths, gentle bass",
    narration: "我努力穿上他们喜欢的衣服，化上他们喜欢的妆容。我变成了一尊漂亮的玻璃玩偶，一碰，就会碎。",
    audioSrc: "audio/track02_song.mp3",
    narrationSrc: "audio/track02_narration.mp3",
    lyrics: [
      { time: 0, text: "（空灵的合成器铺底）" },
      { time: 5, text: "精美的水晶橱窗里" },
      { time: 10, text: "我展示着被画好的表情" },
      { time: 15, text: "他们赞美我的温顺与透明" },
      { time: 20, text: "却没人看见我体内的冰冷" },
      { time: 25, text: "这是一场华丽的提线木偶戏" },
      { time: 30, text: "丝线拉扯着我的手臂" },
      { time: 35, text: "玻璃的身体，布满隐秘的裂纹" },
      { time: 40, text: "我好怕，下一秒就会碎裂一地" }
    ]
  },
  {
    id: 3,
    phaseId: 1,
    title: "雨中的隐影 (Shadows in Rain)",
    style: "Piano Ballad",
    sunoStyle: "piano, cinematic strings, emotional female vocals, slow, sorrowful",
    narration: "天空下起了大雨，我没带伞。但比起淋湿，更让我难过的是，路上那么多人，却没有人看到我的存在。",
    audioSrc: "audio/track03_song.mp3",
    narrationSrc: "audio/track03_narration.mp3",
    lyrics: [
      { time: 0, text: "（忧伤的钢琴单音缓缓流淌）" },
      { time: 5, text: "冰冷的雨丝打湿了睫毛" },
      { time: 10, text: "路人匆匆奔跑，无人为我停留" },
      { time: 16, text: "我就像一张褪了色的照片" },
      { time: 22, text: "融化在灰色的街道尽头" },
      { time: 28, text: "影子被雨水冲刷得模糊不清" },
      { time: 34, text: "我的存在，是不是只是一场幻影？" },
      { time: 40, text: "在喧嚣的水幕里" },
      { time: 46, text: "我连哭泣都省去了声音" }
    ]
  },
  {
    id: 4,
    phaseId: 1,
    title: "墙上的低语 (Whispers on Wall)",
    style: "Ambient Trip-Hop",
    sunoStyle: "trip hop, slow beat, moody, dark ambient, female whispers, jazzy chords",
    narration: "四周的墙壁仿佛都在低语，指出我的每一个小错。我缩在角落，连呼吸都变得小心翼翼。",
    audioSrc: "audio/track04_song.mp3",
    narrationSrc: "audio/track04_narration.mp3",
    lyrics: [
      { time: 0, text: "（迷幻低沉的鼓点与贝斯入场）" },
      { time: 6, text: "房间里空气渐渐稀薄" },
      { time: 12, text: "四面墙壁在向我逼近" },
      { time: 18, text: "每一声低语都是无形的审判" },
      { time: 24, text: "指责我不够完美、不够聪明" },
      { time: 30, text: "我紧抱着膝盖，自我怀疑" },
      { time: 36, text: "黑暗中是谁在操控着空气？" },
      { time: 42, text: "连呼吸都成了沉重的负担" },
      { time: 48, text: "在这个窒息的夜里" }
    ]
  },
  {
    id: 5,
    phaseId: 1,
    title: "临界点 (Breaking Point)",
    style: "Synthwave, Dark Pop",
    sunoStyle: "dark synthwave, electronic, pulsing bass, dramatic female vocals, 80s synth",
    narration: "直到那天，我用尽全力拼凑的完美世界，在他们的一句冷嘲中彻底粉碎。那一刻，有什么东西，在我的心底断裂了。",
    audioSrc: "audio/track05_song.mp3",
    narrationSrc: "audio/track05_narration.mp3",
    lyrics: [
      { time: 0, text: "（强烈且有压迫感的电子脉冲）" },
      { time: 4, text: "最后一根稻草落下的声音" },
      { time: 8, text: "震耳欲聋，震碎了假装的和平" },
      { time: 13, text: "我听够了那些挑剔与否定" },
      { time: 18, text: "我受够了这永无止境的卑微" },
      { time: 23, text: "体内的火山在悄悄积蓄" },
      { time: 28, text: "红色警报已经拉响" },
      { time: 33, text: "我不再做退缩的羔羊" },
      { time: 38, text: "这脆弱的和平，就让它毁灭吧！" }
    ]
  },

  // Phase 2
  {
    id: 6,
    phaseId: 2,
    title: "镜中裂痕 (Cracks in Mirror)",
    style: "Alternative Rock",
    sunoStyle: "alternative rock, indie rock, female vocals, electric guitar, raw, emotional",
    narration: "看着镜子里那个哭泣的脸，我第一次问自己：你，到底想为谁而活？",
    audioSrc: "audio/track06_song.mp3",
    narrationSrc: "audio/track06_narration.mp3",
    lyrics: [
      { time: 0, text: "（粗糙而有张力的电吉他扫弦）" },
      { time: 5, text: "镜子里的人狼狈不堪" },
      { time: 10, text: "眼泪晕开了廉价的眼线" },
      { time: 15, text: "那道裂痕穿过我的侧脸" },
      { time: 20, text: "也劈开了我混沌的过去" },
      { time: 25, text: "我要看着自己的伤口" },
      { time: 30, text: "去寻找那个被掩埋的灵魂" },
      { time: 35, text: "不再逃避，不再粉饰太平" },
      { time: 40, text: "哪怕破碎，我也要活得真实！" }
    ]
  },
  {
    id: 7,
    phaseId: 2,
    title: "迈出第一步 (First Step Out)",
    style: "Indie Folk",
    sunoStyle: "indie folk, acoustic guitar, warm female vocals, slow-tempo, optimistic",
    narration: "当‘不’这个字终于从我颤抖的喉咙里发出时，世界并没有毁灭。相反，我听到了自己心跳的声音。",
    audioSrc: "audio/track07_song.mp3",
    narrationSrc: "audio/track07_narration.mp3",
    lyrics: [
      { time: 0, text: "（轻快的木吉他指弹起步）" },
      { time: 5, text: "指尖微微颤抖，手心出汗" },
      { time: 10, text: "这一次，我选择拒绝" },
      { time: 15, text: "当这个音节终于吐露" },
      { time: 20, text: "世界依然如常，并没有坍塌" },
      { time: 25, text: "沉重的枷锁在耳边碎裂" },
      { time: 30, text: "胸腔里涌进了新鲜的空气" },
      { time: 35, text: "虽然每一步都走得踉跄" },
      { time: 40, text: "但我终于走在自己的路上" }
    ]
  },
  {
    id: 8,
    phaseId: 2,
    title: "心中的风暴 (Storm Inside)",
    style: "Orchestral Rock",
    sunoStyle: "symphonic rock, orchestral, heavy drums, powerful female vocals, dramatic",
    narration: "他们说我变了，变得自私、冷漠、不可理喻。风暴在我周围肆虐，但我不想再退回那个温室了。",
    audioSrc: "audio/track08_song.mp3",
    narrationSrc: "audio/track08_narration.mp3",
    lyrics: [
      { time: 0, text: "（震撼的管弦乐与重鼓叠加敲击）" },
      { time: 5, text: "非议和指责劈头盖脸" },
      { time: 9, text: "他们用爱做绳索试图将我绑回" },
      { time: 14, text: "狂风卷着流言撕扯着我的裙角" },
      { time: 19, text: "但我已经尝到了自由的滋味" },
      { time: 24, text: "那就让风暴来得更猛烈些" },
      { time: 29, text: "我的意志在风中淬炼" },
      { time: 34, text: "逆风而行，绝不回头" },
      { time: 39, text: "我是我自己的暴风眼！" }
    ]
  },
  {
    id: 9,
    phaseId: 2,
    title: "失去中寻找 (Losing to Find)",
    style: "Chamber Pop",
    sunoStyle: "chamber pop, strings, piano, bittersweet, female vocals, moderate tempo",
    narration: "我开始整理我的生活，就像整理一间堆满杂物的房间。有些关系注定要留在过去。失去，是为了找回自己。",
    audioSrc: "audio/track09_song.mp3",
    narrationSrc: "audio/track09_narration.mp3",
    lyrics: [
      { time: 0, text: "（古典钢琴与大提琴的交织）" },
      { time: 5, text: "微信列表里划掉那些虚伪的名字" },
      { time: 10, text: "把讨好别人的礼物扔进垃圾箱" },
      { time: 15, text: "屋子变空了，心里却变轻了" },
      { time: 21, text: "虽然有些遗憾，有些微酸的痛意" },
      { time: 27, text: "但如果不先松开那些紧握的杂草" },
      { time: 33, text: "双手又怎能捧起真正属于我的玫瑰？" },
      { time: 39, text: "再见吧，曾经妥协的我" },
      { time: 45, text: "你好啊，正在浮现的新生" }
    ]
  },
  {
    id: 10,
    phaseId: 2,
    title: "深夜十字路口 (Crossroads)",
    style: "Lo-Fi R&B, Neo-Soul",
    sunoStyle: "lo-fi R&B, neo-soul, electric piano, relaxed drums, smooth female vocals",
    narration: "深夜的街头，站在没有人的十字路口。退路已断，前路未明。孤独像潮水一样涌来，但我知道，我只能往前走。",
    audioSrc: "audio/track10_song.mp3",
    narrationSrc: "audio/track10_narration.mp3",
    lyrics: [
      { time: 0, text: "（充满颗粒感的Lo-Fi鼓点与电钢琴）" },
      { time: 6, text: "凌晨两点半，红绿灯在闪烁" },
      { time: 12, text: "影子被路灯拉得好长好长" },
      { time: 18, text: "四周好安静，安静得能听到迷茫" },
      { time: 24, text: "我走对了吗？我真的行吗？" },
      { time: 30, text: "风吹散了烟雾，露出了星光" },
      { time: 36, text: "不管答案在哪里，脚下的路还在延伸" },
      { time: 42, text: "深呼吸，向着黑夜更深处" },
      { time: 48, text: "一步一步，笃定前行" }
    ]
  },

  // Phase 3
  {
    id: 11,
    phaseId: 3,
    title: "收集微光 (Gathering Sparkles)",
    style: "Synth-Pop",
    sunoStyle: "synthpop, upbeat, bright synths, energetic female vocals, optimistic",
    narration: "清晨的第一缕阳光照在桌上。我自己修好了漏水的水龙头，煮了一杯香浓的咖啡。这些微小的瞬间，就是我重建世界的砖瓦。",
    audioSrc: "audio/track11_song.mp3",
    narrationSrc: "audio/track11_narration.mp3",
    lyrics: [
      { time: 0, text: "（明亮跳跃的电子合成器前奏）" },
      { time: 4, text: "拉开窗帘，让阳光洒满房间" },
      { time: 8, text: "扳手转动，水滴声终于停歇" },
      { time: 13, text: "咖啡的香气在空气中慢慢弥漫" },
      { time: 18, text: "原来，我真的能照顾好自己" },
      { time: 23, text: "收集每一个生活的微小成就" },
      { time: 28, text: "装进我自信的口袋里" },
      { time: 33, text: "我不再需要谁来为我撑伞" },
      { time: 38, text: "因为我已经学会了自己制造阳光" }
    ]
  },
  {
    id: 12,
    phaseId: 3,
    title: "铁质的根 (Iron Roots)",
    style: "Pop Rock, Anthem",
    sunoStyle: "pop rock, driving beat, powerful, inspiring, female vocals, electric guitar",
    narration: "我的根开始向深处生长，吸收那些痛苦化作的养分。风再大，也无法让我动摇。",
    audioSrc: "audio/track12_song.mp3",
    narrationSrc: "audio/track12_narration.mp3",
    lyrics: [
      { time: 0, text: "（坚实有力的鼓点与吉他扫弦）" },
      { time: 5, text: "曾经我是风中摇曳的羽毛" },
      { time: 9, text: "如今我是在土地里扎根的树梢" },
      { time: 14, text: "那些踩过我的脚，都成了我生长的土" },
      { time: 19, text: "那些流过的泪，滋养了钢铁般的筋骨" },
      { time: 24, text: "狂风再吹，暴雨再狂" },
      { time: 29, text: "我只是笑笑，张开我的臂膀" },
      { time: 34, text: "我已经有了铁质的根" },
      { time: 39, text: "在坚硬的现实里站得无比安详" }
    ]
  },
  {
    id: 13,
    phaseId: 3,
    title: "我自己的节奏 (My Rhythm)",
    style: "Neo-Soul, Groove",
    sunoStyle: "neo-soul, groove, bass-driven, soulful female vocals, midtempo, confident",
    narration: "别人走得快，那是他们的路。我慢下来，闻一闻路边的花香。我，只踩着我自己的鼓点起舞。",
    audioSrc: "audio/track13_song.mp3",
    narrationSrc: "audio/track13_narration.mp3",
    lyrics: [
      { time: 0, text: "（极具律动感的贝斯solo开场）" },
      { time: 5, text: "时钟嘀嗒，催促着世界奔跑" },
      { time: 10, text: "我偏偏要闭上眼，伸一个懒腰" },
      { time: 15, text: "他们追求的成功是一张沉重的单子" },
      { time: 20, text: "而我只要在夕阳里看一片落叶的舞蹈" },
      { time: 25, text: "哒 哒 啦 踩着我自己的步伐" },
      { time: 30, text: "不急不躁，在自我的时区里发芽" },
      { time: 35, text: "慢下来，原来风景可以这么美" },
      { time: 40, text: "我就是我，独一无二的步伐" }
    ]
  },
  {
    id: 14,
    phaseId: 3,
    title: "不再抱歉 (Unapologetic)",
    style: "Dance-Pop / Electro",
    sunoStyle: "dance pop, electro pop, confident, upbeat, female vocals, strong beat",
    narration: "我不再为我的情绪道歉，不再为我的不完美道歉。这就是真实的我，爱与不爱，那是你的选择。",
    audioSrc: "audio/track14_song.mp3",
    narrationSrc: "audio/track14_narration.mp3",
    lyrics: [
      { time: 0, text: "（动感十足的电子节拍和欢快人声）" },
      { time: 4, text: "对不起，我不能再顺从你的要求" },
      { time: 8, text: "对不起，我不想再扮演完美的角色" },
      { time: 13, text: "其实我根本不抱歉，这是我的权利" },
      { time: 18, text: "我有悲伤的自由，也有愤怒的底气" },
      { time: 23, text: "甩掉所有讨好的惯性" },
      { time: 27, text: "做回那个有棱角的自己" },
      { time: 32, text: "爱我就接受我的全部" },
      { time: 36, text: "不爱的话，请你出局" }
    ]
  },
  {
    id: 15,
    phaseId: 3,
    title: "新地平线 (New Horizon)",
    style: "Cinematic Pop",
    sunoStyle: "cinematic pop, epic, orchestral synths, powerful female vocals, soaring chorus",
    narration: "站在山顶上，眼前的视野开阔而明亮。我不再是那个缩在角落里发抖的女孩，我是我生命的主宰。",
    audioSrc: "audio/track15_song.mp3",
    narrationSrc: "audio/track15_narration.mp3",
    lyrics: [
      { time: 0, text: "（宽广宏大的交响合成器拉开序幕）" },
      { time: 6, text: "重重迷雾在脚下散去" },
      { time: 12, text: "万道金光穿透了漫长夜色" },
      { time: 18, text: "我看到了一条无比宽阔的河流" },
      { time: 24, text: "正奔向属于我的灿烂海洋" },
      { time: 30, text: "插上翅膀，乘风扶摇直上" },
      { time: 36, text: "把曾经的懦弱和阴霾留在过往" },
      { time: 42, text: "新地平线在前方召唤" },
      { time: 48, text: "我是一只自由翱翔的飞鸟！" }
    ]
  },

  // Phase 4
  {
    id: 16,
    phaseId: 4,
    title: "一人的餐桌 (Table for One)",
    style: "Jazz Pop / Bossa Nova",
    sunoStyle: "bossa nova, jazz, acoustic guitar, flute, warm female vocals, relaxed",
    narration: "一张桌子，一把椅子，一份我最爱的小食。原来，一个人的餐桌，也可以如此丰盛、如此浪漫。",
    audioSrc: "audio/track16_song.mp3",
    narrationSrc: "audio/track16_narration.mp3",
    lyrics: [
      { time: 0, text: "（慵懒浪漫的波萨诺瓦吉他与木管）" },
      { time: 5, text: "点一盏暖黄的小灯" },
      { time: 10, text: "煎一块香气扑鼻的牛排" },
      { time: 15, text: "不需要用话语填补空白" },
      { time: 20, text: "只有红酒在杯中轻轻摇摆" },
      { time: 25, text: "一个人吃饭也充满仪式感" },
      { time: 30, text: "每一个细微的味道都格外清晰" },
      { time: 35, text: "独处的时光是一份奢侈的礼物" },
      { time: 40, text: "我爱上了这无人打扰的惬意" }
    ]
  },
  {
    id: 17,
    phaseId: 4,
    title: "走在光里 (Walking in Light)",
    style: "Indie Folk Pop",
    sunoStyle: "indie folk, acoustic guitar, bright, warm female vocals, whistling",
    narration: "阳光洒在身上，暖烘烘的。我不需要别人的掌声来证明我的存在，我的存在本身，就值得歌颂。",
    audioSrc: "audio/track17_song.mp3",
    narrationSrc: "audio/track17_narration.mp3",
    lyrics: [
      { time: 0, text: "（欢快的吉他扫弦与俏皮的口哨声）" },
      { time: 5, text: "踩着轻盈的步子走过绿荫" },
      { time: 10, text: "风吹动发丝，心情像云朵一样轻" },
      { time: 15, text: "路人的眼光不再让我感到拘束" },
      { time: 20, text: "我用最舒适的姿势拥抱生命" },
      { time: 25, text: "哒啦啦啦 走在温暖的光线里" },
      { time: 30, text: "心中开满五颜六色的小花" },
      { time: 35, text: "不为取悦谁，只为自己绽放" },
      { time: 40, text: "我的生命是一首动听的歌" }
    ]
  },
  {
    id: 18,
    phaseId: 4,
    title: "避难所 (The Sanctuary)",
    style: "Ambient Pop",
    sunoStyle: "ambient pop, spacious, peaceful, reverb vocals, delay guitar, warm synths",
    narration: "这里是我的小天地，没有外界的喧嚣，只有温柔的书页和流淌的音符。在这里，我被自己安全地包裹着。",
    audioSrc: "audio/track18_song.mp3",
    narrationSrc: "audio/track18_narration.mp3",
    lyrics: [
      { time: 0, text: "（开阔、带有回音和梦幻感的铺底）" },
      { time: 6, text: "关上门，世界被隔绝在身后" },
      { time: 12, text: "香薰升起细细的烟雾" },
      { time: 18, text: "翻开一本书，听着舒缓的音乐" },
      { time: 24, text: "我的灵魂在这里找到了栖息的角落" },
      { time: 30, text: "这是我为自己筑起的温柔壁垒" },
      { time: 36, text: "没有评判，没有压力，只有安宁" },
      { time: 42, text: "在这里我彻底放松，安然入梦" },
      { time: 48, text: "我就是自己的避难所" }
    ]
  },
  {
    id: 19,
    phaseId: 4,
    title: "与风对话 (Talk with Wind)",
    style: "Neo-Classical Pop",
    sunoStyle: "neo-classical pop, piano, solo cello, emotional, reflective female vocals",
    narration: "风从窗外吹过，像是在抚摸我过去的伤口。那些痛过的地方，如今都长出了坚硬而美丽的铠甲。",
    audioSrc: "audio/track19_song.mp3",
    narrationSrc: "audio/track19_narration.mp3",
    lyrics: [
      { time: 0, text: "（凄美动人的大提琴与钢琴伴奏）" },
      { time: 5, text: "听风诉说着古老的故事" },
      { time: 10, text: "我也跟它聊聊过去的傻事" },
      { time: 15, text: "那些被欺负、被冷落、捂着嘴哭的夜晚" },
      { time: 21, text: "原来都是为了铺垫今天的成熟与理智" },
      { time: 27, text: "谢谢那些曾经刺痛我的荆棘" },
      { time: 33, text: "让我长出了保护自我的铠甲" },
      { time: 39, text: "伤口结了疤，开出了纯白的花" },
      { time: 45, text: "风吹过，一切都已释怀" }
    ]
  },
  {
    id: 20,
    phaseId: 4,
    title: "独处之歌 (Sovereign of Solitude)",
    style: "Cinematic Future Bass",
    sunoStyle: "future bass, electronic, powerful synthesizer, epic drop, soaring female vocals",
    narration: "我终于走到了这里。不依附，不将就，独自灿烂。这是属于我的王国，而我，是这里唯一的女王。",
    audioSrc: "audio/track20_song.mp3",
    narrationSrc: "audio/track20_narration.mp3",
    lyrics: [
      { time: 0, text: "（大气电子前奏逐渐积聚能量）" },
      { time: 5, text: "回望来路，每一步都闪闪发光" },
      { time: 10, text: "我穿过了荆棘，也走过了荒凉" },
      { time: 15, text: "不再等待别人来赐予我皇冠" },
      { time: 20, text: "我早已用双手为自己戴上桂冠" },
      { time: 25, text: "（电音爆发高潮）" },
      { time: 30, text: "这是我的世界！我的王权！" },
      { time: 35, text: "独自美丽，也同样震撼人间" },
      { time: 40, text: "不妥协，不后退，绽放得如此热烈" },
      { time: 45, text: "我，就是我自己的避风港！" }
    ]
  }
];
