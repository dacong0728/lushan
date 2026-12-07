export type ReturnPlan = 'jan2' | 'jan3';
export type DayThreeCity = 'jiujiang' | 'jingdezhen' | 'nanchang';

export interface WeatherScenario {
  id: 'snowfall' | 'rime' | 'mist';
  label: string;
  probability: string;
  headline: string;
  atmosphere: string;
  viewHighlight: string;
  lazyAdjustment: string;
}

export interface TimelineStop {
  time: string;
  title: string;
  location: string;
  effort: string;
  walkingSteps: string;
  description: string;
  lazyTip: string;
  highlight?: boolean;
}

export interface PhotoSpot {
  id: string;
  title: string;
  subtitle: string;
  category: 'snow' | 'peak' | 'nye';
  image?: string;
  imageCropClass?: string;
  aspectClass: string;
  spanClass: string;
  bestTime: string;
  transport: string;
  outfitPalette: string;
  framingTip: string;
  caption: string;
}

export interface StayOption {
  id: 'street' | 'villa' | 'cliff';
  name: string;
  area: string;
  priceRange: string;
  nightlyBase: number;
  vibe: string;
  whyPick: string;
  mustCheck: string;
}

export interface FoodItem {
  name: string;
  tag: string;
  priceNote: string;
  description: string;
}

export interface ChecklistItem {
  id: string;
  group: 'wear' | 'gear' | 'booking';
  label: string;
  detail: string;
  defaultChecked?: boolean;
}

export const IMAGES = {
  heroSnowTown: '/src/assets/images/lushan_hero_snow_town_1796649359248.jpg',
  rimePineRidge: '/src/assets/images/lushan_rime_pine_ridge_1796649358435.jpg',
  ruqinLakeSnow: '/src/assets/images/lushan_ruqin_lake_snow_1796649359583.jpg',
  nyeFireplace: '/src/assets/images/lushan_nye_warm_fireplace_1796649359480.jpg',
  cablecarClouds: '/src/assets/images/lushan_cablecar_clouds_1796649359857.jpg',
} as const;

export const HERO_METRICS = [
  { label: '12.31 跨年', value: '山顶住 1 晚', note: '牯岭雪镇 · 暖气热红酒倒数' },
  { label: '01.01 登顶', value: '下午即下山', note: '含鄱口/五老峰登顶后直接进城' },
  { label: '01.02 换场', value: '市区 / 跨城游', note: '九江老街 · 景德镇 · 南昌任选' },
  { label: '返程节奏', value: '2 号或 3 号返', note: '3天2夜 / 4天3夜两套剧本' },
];

export const PERSUASION_PILLARS = [
  {
    index: '01',
    title: '山顶只住 12.31 一晚，既过足雪夜瘾又不审美疲劳',
    body: '连住两天山顶确实容易看腻。最聪明的做法是把 12.31 跨年高光留在海拔 1164 米的牯岭镇——百年石屋、地暖、热红酒与零点倒数一次拉满，1.1 登完顶下午就下山换城市氛围。',
  },
  {
    index: '02',
    title: '7 分钟索道穿云，彻底告别晕车与苦行',
    body: '高铁直达「庐山站」或「九江站」，接驳车直达索道下站，7 分钟稳稳升入云海。上山后全靠 90 元景区观光车串联核心景点，下车即机位，绝不搞特种兵拉练。',
  },
  {
    index: '03',
    title: '元旦只花半天登顶，轻松拿下云海与雾凇',
    body: '1.1 上午观光车直达「含鄱口」或「五老峰」入口，顺着雪后石阶慢走 15–40 分钟即可登顶俯瞰鄱阳湖与万顷云海。打卡完新年登高仪式，下午从容乘索道下山。',
  },
  {
    index: '04',
    title: '2 号彻底切换城市画风，高铁 40 分钟不走回头路',
    body: '1.1 下山直接住九江市区吃江边夜市，或者花 40–45 分钟高铁丝滑转场去「景德镇」逛陶艺市集、去「南昌」看滕王阁吃瓦罐汤。雪山+城市双倍快乐，2号晚返或3号返都极顺。',
  },
];

export const WEATHER_SCENARIOS: WeatherScenario[] = [
  {
    id: 'rime',
    label: '晴雪雾凇 + 云海',
    probability: '12月底常见 · 约 50% 概率',
    headline: '蓝天白雪配金光云海，出片率天花板',
    atmosphere: '白天气温约 -2°C 至 4°C，阳光照在结满冰晶的松针上像碎钻一样闪烁，能见度极高。',
    viewHighlight: '含鄱口与五老峰几乎必出壮阔云海，老别墅红屋顶与积雪对比强烈，随手拍都是明信片。',
    lazyAdjustment: '墨镜必带（雪地反光强），下午在街心咖啡馆晒着太阳看雪，是最舒服的体感。',
  },
  {
    id: 'snowfall',
    label: '漫天飞雪 · 电影雪国',
    probability: '强冷空气过境 · 约 30% 概率',
    headline: '牯岭镇化身东方小瑞士，跨年夜氛围拉满',
    atmosphere: '气温约 -5°C 至 0°C，雪花静静落在石阶与路灯暖光里，整座小镇声音都被白雪吸走。',
    viewHighlight: '如琴湖九曲桥与牯岭正街跨年夜绝美，撑一把透明长柄伞走在昏黄路灯下，就是《情书》片场。',
    lazyAdjustment: '穿戴好冰爪（山顶小店 15 元一副），放弃过长山脊攀登，把时间留给街心跨年与民宿壁炉烤火。',
  },
  {
    id: 'mist',
    label: '薄雾森系 · 清冷松林',
    probability: '暖冬微阴天 · 约 20% 概率',
    headline: '就算没赶上大雪，也绝对不亏的清冷高级感',
    atmosphere: '云雾直接穿行在别墅窗前，空气湿润清冽，森林呈现出低饱和度的冷杉绿与石板灰。',
    viewHighlight: '清晨山顶树梢仍有大概率挂着一层霜凇，如琴湖水面像水墨画，非常适合胶片风与极简 INS 穿搭。',
    lazyAdjustment: '这是最不冷也最轻松的天气，1.1 登完顶下午就进城换种烟火氛围，完全不亏。',
  },
];

export const DAY_ONE_STOPS: TimelineStop[] = [
  {
    time: '10:30',
    title: '不赶早班车 · 高铁丝滑出发',
    location: '出发地 → 庐山站 / 九江站',
    effort: '轻松通勤',
    walkingSteps: '约 800 步',
    description: '睡到自然醒再出门，买一班中午左右抵达「庐山站」或「九江站」的高铁，留足精神享受今天完整的跨年夜。',
    lazyTip: '优先买到「庐山站」的高铁，出站换乘往交通索道下站的旅游直通车更快更顺。',
  },
  {
    time: '13:30',
    title: '7 分钟索道穿云进镇 · 办理入住',
    location: '庐山交通索道 → 牯岭镇民宿',
    effort: '零爬坡',
    walkingSteps: '约 1,000 步',
    description: '乘坐全景观光缆车 7 分钟垂直爬升近千米，脚下松林从翠绿过渡到白霜，瞬间切换度假频道。抵达后先去民宿放下行李、试好地暖和电热毯。',
    lazyTip: '12.31 下午上山刚好错开早高峰，提前让民宿老板到索道上站接一下行李，完全不用自己拎箱走石梯。',
  },
  {
    time: '14:45',
    title: '如琴湖 & 花径 · 平路雪景散步',
    location: '观光车西线 · 如琴湖畔',
    effort: '极度友好平路',
    walkingSteps: '约 2,400 步',
    description: '从街心公园坐观光车 5 分钟直达如琴湖。沿湖木栈道几乎全程平路，走上雪后九曲桥拍一张湖心亭倒影，顺路走进花径白居易草堂。',
    lazyTip: '湖边风比镇上大，围巾手套一定要戴全；走累了随时在湖口搭下一班观光车回镇上。',
  },
  {
    time: '16:45',
    title: '小天池诺那塔 · 守候蓝调雪镇晚霞',
    location: '小天池山顶观景台',
    effort: '缓坡 12 分钟',
    walkingSteps: '约 1,200 步',
    description: '日落前半小时来到小天池，这里视野开阔，可以俯瞰远方山谷日落余晖，以及脚下牯岭镇家家户户渐次亮起暖黄灯火的蓝调时刻。',
    lazyTip: '拍完 17:30 左右的蓝调亮灯瞬间就立刻搭车回正街，不要在山顶吹冷风等全黑。',
  },
  {
    time: '18:15',
    title: '牯岭正街暖锅晚餐 · 把寒气彻底喝散',
    location: '牯岭正街 / 窑洼路老店',
    effort: '镇内闲逛',
    walkingSteps: '约 800 步',
    description: '找一家热气腾腾的本地土菜馆，点一锅「庐山石耳炖土鸡」或「腊肉鲜笋火锅」，配现炸红糖糍粑。吃完在街上买一根烤红薯或一杯桂花米酒暖手。',
    lazyTip: '12.31 晚上正街热门馆子 18:30 后就要排队，建议 18:00–18:15 落座，吃得从容又暖和。',
  },
  {
    time: '20:15',
    title: '雪镇夜游 · 百年老街胶片感夜拍',
    location: '牯岭街心公园 → 合面街石梯',
    effort: '慢走闲逛',
    walkingSteps: '约 1,000 步',
    description: '晚饭后消食逛街，灯光打在欧式石屋屋檐、挂满白霜的梧桐树与小店橱窗上，手里拎一盏暖光小马灯或热奶茶，一路拍到街心文创铺写一张新年明信片寄给自己。',
    lazyTip: '牯岭邮局和街边小店都有跨年限定明信片与印章，很适合当仪式感纪念。',
  },
  {
    time: '21:30',
    title: '跨年上半场 · 微醺音乐会或壁炉夜话',
    location: '街心民谣小酒馆 / 民宿客厅',
    effort: '彻底松弛',
    walkingSteps: '约 400 步',
    description: '选 A：钻进牯岭街有驻唱的民谣小酒馆，点一杯现煮肉桂热红酒或特调鸡尾酒，听着吉他声和陌生人闲聊；选 B：回老别墅点亮壁炉，窝在沙发里用投影仪看跨年晚会、吃零食、玩桌游。',
    lazyTip: '如果你极其怕冷，选 B 方案回温暖民宿泡个热水澡再裹大衣出门倒数，舒服到极点。',
    highlight: true,
  },
  {
    time: '23:30 — 00:15',
    title: '零点高潮 · 街心雪夜倒数与新年第一声问候',
    location: '牯岭街心公园露台 / 别墅观星台',
    effort: '仪式感拉满',
    walkingSteps: '约 500 步',
    description: '23:40 穿上最厚实好看的羽绒大衣，端着热饮走到街心公园开阔处（或山景民宿露台）。在满天繁星或飘雪中，听着人群齐声喊出“5、4、3、2、1”，举起热红酒碰杯、听零点钟声敲响，拥抱身边的旅伴。',
    lazyTip: '景区内严禁燃放烟花，可以提前带几根安全冷焰火棒（注意远离松林在空旷区）或手举亮灯氛围牌拍照；零点后步行 5 分钟回被窝秒睡。',
    highlight: true,
  },
];

export const getDayTwoStops = (city: DayThreeCity): TimelineStop[] => {
  const eveningDestination =
    city === 'jiujiang'
      ? '直接入住九江市区江边酒店（甘棠湖/大中路旁），晚上吃地道九江菜配长江夜风'
      : city === 'jingdezhen'
        ? '下山直接去高铁站坐 40 分钟动车到「景德镇北」，晚上住陶溪川旁逛红砖夜市'
        : '下山直接去高铁站坐 45 分钟动车到「南昌」，晚上住八一广场/红谷滩看赣江灯光秀';

  return [
    {
      time: '06:40 / 09:00',
      title: '元旦起床节奏二选一 · 日出追光或睡到自然醒',
      location: '牯岭镇 → 街边早餐铺',
      effort: '自由切换',
      walkingSteps: '约 400 步',
      description: '想看新年第一缕日出：06:40 贴暖宝宝乘早班车直冲含鄱口（07:10 日出）后再回镇补觉吃粉；想彻底懒人：09:00 自然醒拉开窗帘看雪，退房寄行李后下楼嗦一碗滚烫的江西拌粉配肉饼汤。',
      lazyTip: '退房后直接把行李寄存在民宿前台或街心，空手轻装去登顶最舒服。',
    },
    {
      time: '10:30',
      title: '元旦正式登顶 · 含鄱口或大汉阳峰俯瞰万顷云海',
      location: '东线观光车 · 含鄱口 / 五老峰二峰 / 大汉阳峰',
      effort: '懒人登顶 15–35 分钟',
      walkingSteps: '约 2,800 步',
      description: '轻装版：观光车直达「含鄱口」，沿石阶慢走 15 分钟登上含鄱亭，俯瞰云海与鄱阳湖辽阔水天；想真正登顶更高视角：选「大汉阳峰（1474米最高峰）」或「五老峰一二峰」，雪后古松雾凇与悬崖云海震撼无比。',
      lazyTip: '走完核心登顶段即可原路搭观光车回镇，不用把所有山峰全爬一遍，把体力留给下山换城逛吃。',
      highlight: true,
    },
    {
      time: '14:00',
      title: '顺路美庐雪景 + 买桂花茶饼 · 彻底告别庐山',
      location: '美庐老别墅区 → 牯岭街 → 交通索道',
      effort: '平缓收尾',
      walkingSteps: '约 1,400 步',
      description: '中午回牯岭镇吃顿热乎简餐，顺路在美庐红墙雪松前拍几张民国复古照，拎两盒现烤桂花茶饼，15:30 之前乘 7 分钟交通索道平稳下山——庐山的雪景、跨年与登顶任务到此圆满完成！',
      lazyTip: '15:30 前下山完美避开元旦傍晚的返程索道排队潮。',
    },
    {
      time: '16:30 — 晚间',
      title: '丝滑进城 · 彻底换一种城市画风过元旦夜',
      location:
        city === 'jiujiang'
          ? '下山打车 25 分钟 → 九江市区江畔'
          : city === 'jingdezhen'
            ? '庐山站高铁 40 分钟 → 景德镇市区'
            : '庐山站高铁 45 分钟 → 南昌市区',
      effort: '高铁/打车直达',
      walkingSteps: '约 1,500 步',
      description: `${eveningDestination}。脱掉山上厚重的冰爪和防滑装备，在温暖的城市街头吃火锅、看夜景，彻底消除“连呆两天山里”的无聊感！`,
      lazyTip: '九江、景德镇、南昌的酒店价格在 1.1 晚上都非常友好，房间宽敞暖和。',
      highlight: true,
    },
  ];
};

export const DAY_TWO_SUNRISE_EXTRA: TimelineStop = {
  time: '06:35',
  title: '追光登顶 · 含鄱口守候新年第一缕云海日出',
  location: '早班观光车 → 含鄱口 / 望鄱亭',
  effort: '登高 15 分钟',
  walkingSteps: '约 2,000 步',
  description: '贴满暖宝宝搭头班观光车直达含鄱口（1 月日出约 07:10）。登上含鄱亭高处，看金色阳光刺破万顷云海、把雾凇松针染成玫瑰金；07:45 搭车回镇嗦热拌粉再补个小觉，中午再去五老峰二峰或美庐逛一圈就下山！',
  lazyTip: '清晨风大，护耳帽、触屏手套和手机背贴暖宝宝缺一不可。',
  highlight: true,
};

export const DAY_THREE_CITY_META: Record<
  DayThreeCity,
  {
    label: string;
    shortTag: string;
    transitNote: string;
    hotelNote: string;
    extraTicketCost: number;
    cityFoodCostNote: string;
  }
> = {
  jiujiang: {
    label: '九江市区 · 江畔老街与温泉',
    shortTag: '零换乘最省心',
    transitNote: '下山即达，不用坐高铁换城',
    hotelNote: '九江长江边 / 甘棠湖舒适酒店（约 ¥320/晚）',
    extraTicketCost: 80,
    cityFoodCostNote: '九江萝卜饼、瓦罐汤、浔阳鱼宴与老街夜市',
  },
  jingdezhen: {
    label: '景德镇 · 40min高铁陶艺美学',
    shortTag: 'INS 感最出片',
    transitNote: '庐山站/九江站 → 景德镇北站仅 40 分钟',
    hotelNote: '陶溪川 / 三宝村设计感民宿（约 ¥380/晚）',
    extraTicketCost: 110,
    cityFoodCostNote: '含景德镇往返高铁差价+冷粉、牛骨粉与陶瓷伴手礼',
  },
  nanchang: {
    label: '南昌市区 · 45min高铁烟火逛吃',
    shortTag: '吃货夜游首选',
    transitNote: '庐山站 → 南昌西/南昌站仅 45 分钟',
    hotelNote: '八一广场 / 红谷滩江景酒店（约 ¥360/晚）',
    extraTicketCost: 110,
    cityFoodCostNote: '含南昌高铁短途差价+大士院小吃、滕王阁与赣菜',
  },
};

export const getDayThreeStops = (
  city: DayThreeCity,
  returnPlan: ReturnPlan,
): TimelineStop[] => {
  const isJan2 = returnPlan === 'jan2';

  if (city === 'jiujiang') {
    return [
      {
        time: '09:30',
        title: '九江老街早茶 · 萝卜饼配肉饼瓦罐汤',
        location: '九江市区 · 浪井 / 大中路老街',
        effort: '平路闲逛',
        walkingSteps: '约 1,200 步',
        description: '完全告别爬山！睡到自然醒下楼逛充满烟火气的九江老街，现炸酥脆萝卜饼、鲜肉小笼配一盅滚烫的墨鱼肉饼汤，体验纯正赣北慢生活。',
        lazyTip: '九江市区打车起步价就能跑遍核心老街，懒人极其舒适。',
      },
      {
        time: '11:00',
        title: '甘棠湖烟水亭 + 浔阳楼 · 长江冬日漫步',
        location: '甘棠湖 → 琵琶亭 / 浔阳楼江岸',
        effort: '平路散步',
        walkingSteps: '约 2,400 步',
        description: '先在甘棠湖湖心「烟水亭」喝茶晒太阳看冬日湖景，再沿着宽阔的长江堤岸走到浔阳楼与白居易《琵琶行》发生地琵琶亭，看江轮缓缓驶过。',
        lazyTip: '下午阳光最好时在江边咖啡馆坐一会儿，拍照很高级。',
      },
      {
        time: '14:30',
        title: isJan2
          ? '【方案 A · 2 号返程】买茶饼特产，搭傍晚高铁回家'
          : '去山脚泡森林真温泉 · 或市区逛吃住第二晚',
        location: isJan2
          ? '九江站 / 庐山站 → 回家'
          : '庐山温泉度假区 / 九江市区',
        effort: isJan2 ? '轻松返程' : '彻底躺平',
        walkingSteps: '约 800 步',
        description: isJan2
          ? '下午买上几盒九江茶饼和桂花酥糖，九江站就在市区核心，打车 10 分钟直达，搭 17:00–19:00 高铁舒适回家！'
          : '不急着走的话，下午打车 25 分钟去泡一池星子森林真温泉彻底洗去前一天登顶的疲劳，晚上回市区吃顿地道的鄱阳湖鱼头或烧烤，睡饱等 3 号再走。',
        lazyTip: isJan2
          ? '行李可以直接寄存在酒店前台，轻装逛完再取。'
          : '冬天在户外雾气缭绕的真温泉池里泡汤，松弛感拉满。',
        highlight: true,
      },
    ];
  }

  if (city === 'jingdezhen') {
    return [
      {
        time: '09:30',
        title: '中国陶瓷博物馆 · 打卡顶流“无语菩萨”',
        location: '景德镇市区 · 中国陶瓷博物馆',
        effort: '室内恒温逛展',
        walkingSteps: '约 2,200 步',
        description: '从雪山切换进艺术之都！早上吹不到一点冷风，在恒温高颜值的博物馆里看千年瓷器美学，顺便去六楼打卡超火的“沉思罗汉（无语菩萨）”和旋转楼梯。',
        lazyTip: '一定要提前 2–3 天在公众号免费预约上午门票！',
      },
      {
        time: '12:00',
        title: '雕塑瓷厂淘宝 · 吃一碗热辣景德镇冷粉',
        location: '雕塑瓷厂 / 乐天陶社周边',
        effort: '平路文艺逛街',
        walkingSteps: '约 2,500 步',
        description: '中午去吃一碗加了橘子皮和牛骨汤的景德镇冷粉/牛骨粉，下午钻进雕塑瓷厂淘 10–30 元的手工陶瓷手串、咖啡杯和 INS 风摆件，每一条巷子都超级好拍。',
        lazyTip: '每周六（若 1.2 恰逢周末）上午还有乐天市集，平时雕塑瓷厂小店也全开且人更少。',
      },
      {
        time: '16:30',
        title: isJan2
          ? '【方案 A · 2 号返程】陶溪川早场打卡 → 傍晚高铁回家'
          : '陶溪川红砖夜景 + 创意市集 → 景德镇再住一晚',
        location: isJan2
          ? '陶溪川 → 景德镇北站 → 回家'
          : '陶溪川文创街区 / 三宝村',
        effort: isJan2 ? '轻松返程' : '夜景慢逛',
        walkingSteps: '约 1,500 步',
        description: isJan2
          ? '下午四点半去陶溪川红砖厂房和水池倒影拍几张高质感工业风照片，打车 15 分钟到「景德镇北站」，搭 18:30 左右的高铁满载瓷器战利品回家！'
          : '选 3 号返程就太爽了！傍晚看陶溪川红砖烟囱亮灯、水面倒影和街头手工艺夜市，找一家藏在三宝村松林里的私房赣菜馆喝茶聊天，住一晚明天睡醒再走。',
        lazyTip: '景德镇北站高铁线路极多，不用回九江折腾，直接从景德镇回家最省时。',
        highlight: true,
      },
    ];
  }

  return [
    {
      time: '09:30',
      title: '大士院 / 珠宝街过早 · 碳水之都的快乐',
      location: '南昌市区 · 大士院老街',
      effort: '纯吃逛平路',
      walkingSteps: '约 1,500 步',
      description: '从清冷雪山直接降落热辣江湖！早起直奔大士院，吃一份现炸糖霜白糖糕、老南昌拌粉和鸡蛋肉饼瓦罐汤，十块钱吃到扶墙走。',
      lazyTip: '选 1 个老字号窗口买好端着边走边吃，烟火气十足。',
    },
    {
      time: '11:30',
      title: '滕王阁 + 江西省博物馆 · 赣江冬日盛景',
      location: '东湖区 · 滕王阁景区 / 省博',
      effort: '电梯登阁不费腿',
      walkingSteps: '约 2,200 步',
      description: '去滕王阁吹吹赣江风看“秋水共长天一色”（阁内有电梯一点不累！），或者预约江西省博看海昏侯黄金大展，室内暖气足又涨知识。',
      lazyTip: '会背《滕王阁序》还能免滕王阁门票，可以提前温习一下！',
    },
    {
      time: '16:30',
      title: isJan2
        ? '【方案 A · 2 号返程】万寿宫喝茶歇脚 → 傍晚高铁回家'
        : '万寿宫夜景 + 赣江一江两岸灯光秀 → 南昌再住一晚',
      location: isJan2
        ? '万寿宫 → 南昌站 / 南昌西站'
        : '万寿宫历史街区 / 秋水广场',
      effort: isJan2 ? '地铁直达车站' : '夜游逛吃',
      walkingSteps: '约 1,800 步',
      description: isJan2
        ? '下午在青砖飞檐的万寿宫街区喝杯本土奶茶歇歇脚，地铁直达「南昌站」或「南昌西站」，搭 18:00 后高铁舒服返程！'
        : '留在南昌再多吃一顿深夜水煮、蟹脚捞粉，晚上去秋水广场看赣江对岸震撼的跨年灯光秀和双子塔，睡到 3 号自然醒再坐高铁回家。',
      lazyTip: '南昌地铁直达两大高铁站，衔接比景区省心十倍。',
      highlight: true,
    },
  ];
};

export const getDayFourStops = (city: DayThreeCity): TimelineStop[] => {
  const cityTitle =
    city === 'jiujiang'
      ? '九江市区早茶 + 伴手礼'
      : city === 'jingdezhen'
        ? '景德镇三宝村咖啡 + 瓷器打包'
        : '南昌老巷补吃一顿瓦罐汤';

  const station =
    city === 'jiujiang'
      ? '九江站 / 庐山站'
      : city === 'jingdezhen'
        ? '景德镇北站'
        : '南昌站 / 南昌西站';

  return [
    {
      time: '09:30',
      title: `【方案 B · 3 号返程】睡到自然醒 · ${cityTitle}`,
      location:
        city === 'jiujiang'
          ? '九江市区老街'
          : city === 'jingdezhen'
            ? '三宝国际瓷谷'
            : '南昌红谷滩 / 老城区',
      effort: '彻底躺平',
      walkingSteps: '约 1,200 步',
      description:
        city === 'jiujiang'
          ? '睡饱后下楼慢悠悠喝一顿九江早茶，买齐桂花茶饼与云雾茶伴手礼，不慌不忙收拾行李。'
          : city === 'jingdezhen'
            ? '上午去文艺清幽的三宝村挑一家山谷咖啡馆晒太阳、拍几张 INS 风陶瓷下午茶，顺便把昨天买的瓷器打包好。'
            : '再睡个懒觉去补喝一顿瓦罐汤或地道赣菜小炒，带两袋南昌拌粉和煌上煌手撕酱鸭当作年节伴手礼。',
      lazyTip: '上午完全不安排景点打卡，只为把假期的松弛感延续到最后一刻。',
    },
    {
      time: '13:00',
      title: '从目的地直接坐午后高铁回家 · 不走回头路',
      location: `${station} → 回家`,
      effort: '满血归来',
      walkingSteps: '约 500 步',
      description: '不用再折回庐山或绕路！直接从所在城市高铁站搭午后班次轻松回家，傍晚前到家早早休息，第二天上班精神满分。',
      lazyTip: '雪山跨年 + 云海登顶 + 城市漫游，三天四天都玩出两趟旅行的丰富度。',
      highlight: true,
    },
  ];
};

export const PHOTO_SPOTS: PhotoSpot[] = [
  {
    id: 'guling-town',
    title: '牯岭云端雪镇全景',
    subtitle: '小天池南山公路弯道 / 街心俯瞰点',
    category: 'nye',
    image: IMAGES.heroSnowTown,
    imageCropClass: 'object-[50%_75%] scale-[1.18] origin-bottom',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-2',
    bestTime: '17:15 – 17:45 蓝调时刻',
    transport: '镇内步行或观光车 5 分钟',
    outfitPalette: '燕麦色长羽绒 + 焦糖棕围巾',
    framingTip: '利用长焦段压缩错落石屋与松林层次，等待街灯刚亮、天空呈深钴蓝的 20 分钟拍出欧洲雪镇质感。',
    caption: 'Fig. 01 — 牯岭镇冬日蓝调时刻，错落石屋亮起暖黄窗灯',
  },
  {
    id: 'ruqin-lake',
    title: '如琴湖九曲桥雪境',
    subtitle: '花径入口旁 · 湖心曲桥',
    category: 'snow',
    image: IMAGES.ruqinLakeSnow,
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-1 md:row-span-2',
    bestTime: '14:45 – 16:00',
    transport: '西线观光车直达门口',
    outfitPalette: '黑色长款大衣 + 浅灰针织帽',
    framingTip: '站在桥头高处俯拍背影延伸线，留出 1/3 留白给湖面雾气与远山松林，秒出极简清冷大片。',
    caption: 'Fig. 02 — 如琴湖冬日薄雾，平路零负担散步机位',
  },
  {
    id: 'hanpokou-ridge',
    title: '含鄱口 & 五老峰登顶云海',
    subtitle: '含鄱亭 / 五老峰二峰脊线',
    category: 'peak',
    image: IMAGES.rimePineRidge,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    bestTime: '07:05 – 08:30（日出）或 11:00',
    transport: '东线观光车+轻徒步 15–30 分钟',
    outfitPalette: '酒红围巾 / 克莱因蓝抓绒（撞色白雪）',
    framingTip: '用前景挂满雾凇的松枝做天然画框，人物站在石阶护栏边侧身看云海，兼具“登顶”气势与故事感。',
    caption: 'Fig. 03 — 元旦登顶必拍：松枝雾凇与翻涌云海',
  },
  {
    id: 'villa-fireplace',
    title: '百年石屋壁炉跨年夜',
    subtitle: '牯岭老别墅民宿客厅',
    category: 'nye',
    image: IMAGES.nyeFireplace,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    bestTime: '21:30 – 00:30 跨夜室内',
    transport: '入住别墅即可独占机位',
    outfitPalette: '奶油白粗棒针毛衣 + 格纹羊绒袜',
    framingTip: '关掉顶灯只留壁炉火光与桌面蜡烛，手捧热红酒面向大窗外雪夜松影拍剪影，松弛感拉满。',
    caption: 'Fig. 04 — 零下雪夜里的温暖壁炉与香料热红酒',
  },
  {
    id: 'cablecar-sunrise',
    title: '交通索道穿云视界',
    subtitle: '上山 / 下山全景吊厢',
    category: 'peak',
    image: IMAGES.cablecarClouds,
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-2',
    bestTime: '13:30 上山或 15:00 下山',
    transport: '索道下站直达牯岭街',
    outfitPalette: '贴窗随手拍风景，无需刻意摆拍',
    framingTip: '抢占靠下山方向的玻璃角落，开启 0.5x 广角贴近玻璃拍摄，记录缆车在云海之上滑行的电影瞬间。',
    caption: 'Fig. 05 — 7 分钟跨过云海，1.1 下午轻松下山换城',
  },
  {
    id: 'city-crossover',
    title: '2号换城画风 · 陶溪川红砖 / 浔阳江畔',
    subtitle: '景德镇陶溪川 · 九江琵琶亭 · 南昌滕王阁',
    category: 'nye',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    bestTime: '16:30 – 19:30 城市黄昏夜色',
    transport: '下山即达或高铁 40 分钟直达',
    outfitPalette: '美拉德皮衣 / 焦糖羊绒大衣',
    framingTip: '昨天还是冰雪松林，今天直接切换成工业红砖美术馆或大江落日，九宫格发出来朋友绝对问爆！',
    caption: 'Fig. 06 — 1.2 城市彩蛋机位，用彻底不同的质感和雪山形成反差',
  },
];

export const STAY_OPTIONS: StayOption[] = [
  {
    id: 'street',
    name: '牯岭正街 · 暖气便利派',
    area: '牯岭街心 / 窑洼路附近',
    priceRange: '¥480 – ¥720 / 晚',
    nightlyBase: 580,
    vibe: '下楼就是火锅、热红酒与跨年倒数人群',
    whyPick: '最适合怕冷、想零点出门倒数完 5 分钟钻回被窝的纯懒人。步行 3 分钟覆盖餐厅、酒馆与观光车站。',
    mustCheck: '筛选 2023 年后新装修民宿，重点确认「全屋地暖」或「双制热强效空调+电热毯」。',
  },
  {
    id: 'villa',
    name: '老别墅区 · 壁炉电影派',
    area: '中正路 / 河东路松林带',
    priceRange: '¥880 – ¥1,480 / 晚',
    nightlyBase: 1100,
    vibe: '民国花岗岩独栋 · 真火壁炉 · 私密静谧',
    whyPick: '12.31 只住山顶这一晚，把预算留给房间质感最值！老别墅改装民宿是 INS 大片发生地，推窗即百年雪松。',
    mustCheck: '老建筑挑高大，务必提前向管家确认「地暖开启温度」与「壁炉柴火是否免费提供」。',
  },
  {
    id: 'cliff',
    name: '半山悬崖 · 躺看云海派',
    area: '小天池 / 望江亭边缘高地',
    priceRange: '¥680 – ¥1,050 / 晚',
    nightlyBase: 820,
    vibe: '超大落地窗 · 窝在被窝看日落云海',
    whyPick: '把最美的山谷雪景搬进卧室，不用去广场人挤人，在自家观星露台就能端着热红酒倒数跨年。',
    mustCheck: '位置偏离主街 8–12 分钟步行路程，优先选提供「索道/街心免费接送车」的店。',
  },
];

export const FOOD_ITEMS: FoodItem[] = [
  {
    name: '庐山石耳炖土鸡锅',
    tag: '12.31 跨夜暖身硬菜',
    priceNote: '约 ¥118 / 锅',
    description: '崖壁采摘的野生石耳搭配散养土鸡慢炖，汤色清亮鲜甜，零下雪夜喝两碗全身回暖。',
  },
  {
    name: '牯岭街现煮肉桂热红酒',
    tag: '跨年零点标配饮品',
    priceNote: '约 ¥38 / 杯',
    description: '甜橙、八角与红酒在小铜锅里冒着微气泡，捧在手里当暖手宝，微醺迎接新年钟声。',
  },
  {
    name: '江西拌粉 + 瓦罐汤 / 萝卜饼',
    tag: '九江 & 南昌市区灵魂早点',
    priceNote: '约 ¥18 / 套',
    description: '1.1 下山进城后的第一口市井热香：现炸九江萝卜饼、大士院白糖糕配墨鱼肉饼汤，治愈度满分。',
  },
  {
    name: '景德镇牛骨粉 & 陶艺咖啡',
    tag: '若 1.2 选景德镇必吃',
    priceNote: '约 ¥25 – ¥38',
    description: '大块炖到脱骨的香辣牛骨配爽滑米粉，下午钻进三宝村或陶溪川喝一杯陶瓷杯装的桂花拿铁。',
  },
];

export const BASE_MOUNTAIN_ITEMS = [
  { name: '庐山大门票（含核心景点，7日有效）', unitCost: 160, note: '提前小程序实名预约，免窗口排队' },
  { name: '景区观光车（7日无限次穿梭）', unitCost: 90, note: '含鄱口/如琴湖/五老峰全程车接车送' },
  { name: '庐山交通索道（双程往返）', unitCost: 120, note: '12.31 上山 + 1.1 下午下山，省去盘山路晕车' },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'wear-1',
    group: 'wear',
    label: '三明治保暖穿法：速干保暖内衣 + 羊绒中层 + 长款防风羽绒',
    detail: '12.31 山顶零下几度，1.2 进市区可能 8–12°C，好穿脱的叠穿法能无缝适应山上山下温差。',
    defaultChecked: true,
  },
  {
    id: 'wear-2',
    group: 'wear',
    label: '出片撞色配饰：米白/燕麦色围巾、酒红针织帽、触屏保暖手套',
    detail: '雪景和红砖街区都很衬亮色配饰，拍 INS 照片极显白。',
    defaultChecked: true,
  },
  {
    id: 'wear-3',
    group: 'wear',
    label: '防滑短靴（或配一双轻便城市运动鞋放箱里）',
    detail: '12.31–1.1 在山上穿防滑鞋；1.2 下山逛九江/景德镇/南昌换轻便平底鞋走街更舒服。',
  },
  {
    id: 'gear-1',
    group: 'gear',
    label: '手机背贴暖宝宝 + 10000mAh 充电宝',
    detail: '零下低温手机掉电极快，尤其跨年零点倒数和元旦登顶拍摄前，给手机背面贴一片暖贴立省电量。',
  },
  {
    id: 'gear-2',
    group: 'gear',
    label: '轻便冰爪（也可到牯岭街心现买，15–20 元）',
    detail: '如果 12.31 遇上强降雪或含鄱口石阶结暗冰，套上简易 5 齿冰爪走起来稳如平地。',
  },
  {
    id: 'gear-3',
    group: 'gear',
    label: '透明长柄伞（雪天/街拍道具）+ 墨镜（晴雪防雪盲）',
    detail: '跨年夜下雪打透明伞拍街灯氛围无敌；大晴天雪后登顶反光强，墨镜护眼又帅气。',
  },
  {
    id: 'book-1',
    group: 'booking',
    label: '分别订好 12.31 山顶房（1晚）和 1.1 山下市区房（1–2晚）',
    detail: '山顶只住 12.31 这一晚！1.1 傍晚直接住九江、景德镇或南昌市区，房价便宜一半且睡得更暖。',
  },
  {
    id: 'book-2',
    group: 'booking',
    label: '分段购买高铁票：去程「庐山站」，返程按方案选「1.2 晚」或「1.3 午后」',
    detail: '若 1.2 去景德镇/南昌，记得多买一张 1.1 下午「庐山站 → 景德镇北 / 南昌」的 40 分钟动车票。',
  },
  {
    id: 'book-3',
    group: 'booking',
    label: '提前预约中国陶瓷博物馆 / 江西省博（若选跨城方案）',
    detail: '12.31–1.2 热门博物馆门票免费但需提前预约，顺手在手机上约好最稳妥。',
  },
];
