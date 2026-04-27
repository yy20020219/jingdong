// 模拟商品数据
const products = [
  {
    id: 1,
    title: '2024新款春季女装连衣裙韩版修身显瘦中长款气质碎花裙子',
    price: 199.00,
    originalPrice: 399.00,
    image: 'https://picsum.photos/300/300?random=1',
    category: 'clothing',
    sales: 5234,
    rating: 4.8,
    stock: 100,
    description: '这款连衣裙采用优质面料，手感柔软，透气性好，穿着舒适。修身显瘦的设计，完美展现女性曲线美。碎花图案，清新自然，适合春季穿着。',
    specs: {
      color: ['白色', '粉色', '蓝色'],
      size: ['S', 'M', 'L', 'XL']
    },
    parameters: [
      { name: '品牌', value: '时尚女装' },
      { name: '风格', value: '韩版' },
      { name: '适用季节', value: '春季' },
      { name: '面料', value: '棉混纺' },
      { name: '图案', value: '碎花' }
    ]
  },
  {
    id: 2,
    title: 'Apple/苹果 iPhone 15 Pro Max 256GB 全新正品国行手机',
    price: 9999.00,
    originalPrice: 10999.00,
    image: 'https://picsum.photos/300/300?random=2',
    category: 'electronics',
    sales: 12567,
    rating: 4.9,
    stock: 50,
    description: 'iPhone 15 Pro Max 搭载 A17 Pro 芯片，钛金属设计，4800 万像素主摄，支持 USB-C 接口，ProMotion 自适应刷新率，全天候显示，车祸检测功能。',
    specs: {
      color: ['钛金属黑', '钛金属白', '钛金属蓝', '钛金属绿'],
      storage: ['128GB', '256GB', '512GB', '1TB']
    },
    parameters: [
      { name: '品牌', value: 'Apple' },
      { name: '型号', value: 'iPhone 15 Pro Max' },
      { name: 'CPU型号', value: 'A17 Pro' },
      { name: '机身颜色', value: '钛金属系列' },
      { name: '电池容量', value: '4441mAh' }
    ]
  },
  {
    id: 3,
    title: '三只松鼠坚果大礼包混合装1kg 每日坚果零食组合装送礼礼盒',
    price: 89.90,
    originalPrice: 169.00,
    image: 'https://picsum.photos/300/300?random=3',
    category: 'food',
    sales: 98765,
    rating: 4.7,
    stock: 200,
    description: '三只松鼠坚果大礼包，精选优质坚果，包含夏威夷果、碧根果、腰果、杏仁等多种坚果，营养丰富，口感香脆。精美礼盒包装，送礼自用两相宜。',
    specs: {
      package: ['1kg装', '2kg装'],
      type: ['混合坚果', '纯坚果']
    },
    parameters: [
      { name: '品牌', value: '三只松鼠' },
      { name: '净含量', value: '1000g' },
      { name: '保质期', value: '180天' },
      { name: '储存方法', value: '阴凉干燥处' },
      { name: '产地', value: '安徽' }
    ]
  },
  {
    id: 4,
    title: 'SK-II神仙水护肤精华露230ml 补水保湿提亮肤色正品',
    price: 1590.00,
    originalPrice: 1890.00,
    image: 'https://picsum.photos/300/300?random=4',
    category: 'beauty',
    sales: 45678,
    rating: 4.9,
    stock: 80,
    description: 'SK-II神仙水，蕴含超过90%的PITERA™精华，有效调节肌肤水油平衡，改善肤质，提亮肤色，让肌肤焕发自然光彩。适合各种肤质使用。',
    specs: {
      size: ['75ml', '230ml', '330ml'],
      package: ['单瓶装', '礼盒装']
    },
    parameters: [
      { name: '品牌', value: 'SK-II' },
      { name: '产品名称', value: '护肤精华露' },
      { name: '规格', value: '230ml' },
      { name: '功效', value: '补水保湿, 提亮肤色' },
      { name: '适用肤质', value: '所有肤质' }
    ]
  },
  {
    id: 5,
    title: '北欧风格布艺沙发客厅小户型现代简约可拆洗科技布沙发组合',
    price: 2999.00,
    originalPrice: 4999.00,
    image: 'https://picsum.photos/300/300?random=5',
    category: 'home',
    sales: 3456,
    rating: 4.6,
    stock: 30,
    description: '北欧风格布艺沙发，采用高密度海绵填充，坐感舒适。科技布面料，防水防污，易清洁。可拆洗设计，方便维护。简约现代造型，适合各种户型。',
    specs: {
      color: ['灰色', '米色', '蓝色', '绿色'],
      size: ['单人位', '双人位', '三人位', 'L型组合']
    },
    parameters: [
      { name: '品牌', value: '北欧家居' },
      { name: '风格', value: '北欧简约' },
      { name: '面料', value: '科技布' },
      { name: '填充物', value: '高密度海绵' },
      { name: '是否可拆洗', value: '是' }
    ]
  },
  {
    id: 6,
    title: 'Nike/耐克 Air Jordan 1 经典复刻篮球鞋男女同款运动鞋',
    price: 899.00,
    originalPrice: 1299.00,
    image: 'https://picsum.photos/300/300?random=6',
    category: 'sports',
    sales: 23456,
    rating: 4.8,
    stock: 60,
    description: 'Nike Air Jordan 1 经典复刻篮球鞋，采用优质皮革和合成材料，提供出色的支撑性和舒适度。经典配色，时尚百搭，适合日常穿着和运动使用。',
    specs: {
      color: ['黑红', '黑白', '蓝白', '全白'],
      size: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45']
    },
    parameters: [
      { name: '品牌', value: 'Nike' },
      { name: '系列', value: 'Air Jordan 1' },
      { name: '适用人群', value: '男女通用' },
      { name: '鞋面材质', value: '皮革+合成材料' },
      { name: '鞋底材质', value: '橡胶' }
    ]
  },
  {
    id: 7,
    title: '【2024新版】Python编程从入门到实践 第3版 计算机编程入门书籍',
    price: 59.90,
    originalPrice: 99.00,
    image: 'https://picsum.photos/300/300?random=7',
    category: 'books',
    sales: 67890,
    rating: 4.9,
    stock: 150,
    description: '《Python编程从入门到实践》是一本针对初学者的Python编程入门书籍，内容通俗易懂，实例丰富。第3版根据Python 3.10进行了全面更新，包含最新的语言特性和最佳实践。',
    specs: {
      version: ['第3版', '第2版'],
      format: ['纸质书', '电子书']
    },
    parameters: [
      { name: '书名', value: 'Python编程从入门到实践' },
      { name: '作者', value: 'Eric Matthes' },
      { name: '出版社', value: '人民邮电出版社' },
      { name: '出版日期', value: '2024-01' },
      { name: '页数', value: '504页' }
    ]
  },
  {
    id: 8,
    title: '乐高(LEGO)积木 星球大战系列 千年隼号 成人高难度拼装玩具',
    price: 1299.00,
    originalPrice: 1599.00,
    image: 'https://picsum.photos/300/300?random=8',
    category: 'toys',
    sales: 12345,
    rating: 4.9,
    stock: 40,
    description: '乐高星球大战系列千年隼号，包含1351块积木颗粒，精细还原电影中的经典飞船。适合10岁以上儿童和成人收藏拼装，培养动手能力和空间想象力。',
    specs: {
      series: ['星球大战系列', '哈利波特系列', '城市系列'],
      difficulty: ['入门级', '进阶级', '高难度']
    },
    parameters: [
      { name: '品牌', value: 'LEGO/乐高' },
      { name: '系列', value: '星球大战' },
      { name: '型号', value: '75257' },
      { name: '颗粒数', value: '1351块' },
      { name: '适用年龄', value: '10岁+' }
    ]
  },
  {
    id: 9,
    title: '夏季新款男士短袖T恤纯棉圆领潮流印花半袖体恤男装',
    price: 79.00,
    originalPrice: 159.00,
    image: 'https://picsum.photos/300/300?random=9',
    category: 'clothing',
    sales: 87654,
    rating: 4.7,
    stock: 300,
    description: '男士短袖T恤，采用100%纯棉面料，柔软舒适，透气性好。圆领设计，简约百搭。多种潮流印花图案可选，适合夏季日常穿着。',
    specs: {
      color: ['白色', '黑色', '灰色', '蓝色'],
      size: ['S', 'M', 'L', 'XL', 'XXL']
    },
    parameters: [
      { name: '品牌', value: '时尚男装' },
      { name: '风格', value: '潮流' },
      { name: '适用季节', value: '夏季' },
      { name: '面料', value: '纯棉' },
      { name: '领型', value: '圆领' }
    ]
  },
  {
    id: 10,
    title: '华为 MateBook 14 2024款 轻薄笔记本电脑 14英寸 2K触控屏',
    price: 5999.00,
    originalPrice: 6999.00,
    image: 'https://picsum.photos/300/300?random=10',
    category: 'electronics',
    sales: 8765,
    rating: 4.8,
    stock: 25,
    description: '华为 MateBook 14 2024款，搭载第13代英特尔酷睿处理器，14英寸2K触控全面屏，3:2生产力比例。轻薄机身，金属质感，支持多屏协同，办公娱乐两不误。',
    specs: {
      color: ['深空灰', '皓月银'],
      config: ['i5/16GB/512GB', 'i7/16GB/1TB', 'i7/32GB/1TB']
    },
    parameters: [
      { name: '品牌', value: '华为' },
      { name: '型号', value: 'MateBook 14 2024' },
      { name: 'CPU', value: '第13代英特尔酷睿' },
      { name: '屏幕尺寸', value: '14英寸' },
      { name: '分辨率', value: '2160x1440' }
    ]
  },
  {
    id: 11,
    title: '百草味牛肉干500g 内蒙古风味手撕牛肉干 香辣/五香零食',
    price: 69.90,
    originalPrice: 119.00,
    image: 'https://picsum.photos/300/300?random=11',
    category: 'food',
    sales: 76543,
    rating: 4.7,
    stock: 180,
    description: '百草味牛肉干，精选优质牛肉，采用传统工艺制作，肉质紧实，口感劲道。内蒙古风味，有香辣和五香两种口味可选。独立小包装，方便携带和食用。',
    specs: {
      taste: ['香辣味', '五香味'],
      weight: ['250g', '500g', '1kg']
    },
    parameters: [
      { name: '品牌', value: '百草味' },
      { name: '净含量', value: '500g' },
      { name: '保质期', value: '270天' },
      { name: '口味', value: '香辣/五香' },
      { name: '产地', value: '内蒙古' }
    ]
  },
  {
    id: 12,
    title: '兰蔻小黑瓶精华肌底液50ml 补水保湿修护肌肤提亮肤色',
    price: 1080.00,
    originalPrice: 1280.00,
    image: 'https://picsum.photos/300/300?random=12',
    category: 'beauty',
    sales: 54321,
    rating: 4.9,
    stock: 70,
    description: '兰蔻小黑瓶精华肌底液，蕴含双歧杆菌和酵母精粹，能够深入肌底修护，提升肌肤吸收力。轻盈蛋清质地，快速吸收不粘腻。持续使用，肌肤变得细腻光滑，焕发健康光彩。',
    specs: {
      size: ['30ml', '50ml', '75ml', '100ml'],
      package: ['单瓶装', '礼盒装']
    },
    parameters: [
      { name: '品牌', value: '兰蔻' },
      { name: '产品名称', value: '精华肌底液' },
      { name: '规格', value: '50ml' },
      { name: '功效', value: '补水保湿, 修护肌肤' },
      { name: '适用肤质', value: '所有肤质' }
    ]
  },
  {
    id: 13,
    title: '现代简约双人床主卧1.8米经济型婚床北欧板式床储物床',
    price: 1599.00,
    originalPrice: 2599.00,
    image: 'https://picsum.photos/300/300?random=13',
    category: 'home',
    sales: 5678,
    rating: 4.6,
    stock: 35,
    description: '现代简约双人床，采用环保板材，坚固耐用。简约设计，适合各种装修风格。可选带储物抽屉设计，增加收纳空间。1.5米和1.8米两种尺寸可选。',
    specs: {
      color: ['白色', '浅胡桃色', '深胡桃色'],
      size: ['1.5米', '1.8米'],
      storage: ['无储物', '带储物抽屉']
    },
    parameters: [
      { name: '品牌', value: '现代家居' },
      { name: '风格', value: '现代简约' },
      { name: '材质', value: '板式' },
      { name: '是否带储物', value: '可选' },
      { name: '适用人数', value: '双人' }
    ]
  },
  {
    id: 14,
    title: 'Adidas/阿迪达斯 Ultraboost 20 男子跑步鞋缓震运动鞋',
    price: 799.00,
    originalPrice: 1199.00,
    image: 'https://picsum.photos/300/300?random=14',
    category: 'sports',
    sales: 34567,
    rating: 4.8,
    stock: 55,
    description: 'Adidas Ultraboost 20 男子跑步鞋，采用Boost中底科技，提供出色的缓震效果和能量反馈。Primeknit编织鞋面，贴合脚型，透气舒适。Continental橡胶外底，抓地力强，耐磨耐用。',
    specs: {
      color: ['黑色', '白色', '灰色', '蓝色'],
      size: ['39', '40', '40.5', '41', '42', '42.5', '43', '44', '44.5', '45']
    },
    parameters: [
      { name: '品牌', value: 'Adidas' },
      { name: '系列', value: 'Ultraboost 20' },
      { name: '适用人群', value: '男子' },
      { name: '鞋面材质', value: 'Primeknit编织' },
      { name: '中底科技', value: 'Boost' }
    ]
  },
  {
    id: 15,
    title: '【精装包邮】百年孤独 加西亚·马尔克斯 诺贝尔文学奖作品',
    price: 39.80,
    originalPrice: 55.00,
    image: 'https://picsum.photos/300/300?random=15',
    category: 'books',
    sales: 98765,
    rating: 4.9,
    stock: 200,
    description: '《百年孤独》是哥伦比亚作家加西亚·马尔克斯的代表作，也是拉丁美洲魔幻现实主义文学的代表作。小说描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰。',
    specs: {
      edition: ['精装版', '平装版'],
      language: ['中文版', '英文版']
    },
    parameters: [
      { name: '书名', value: '百年孤独' },
      { name: '作者', value: '加西亚·马尔克斯' },
      { name: '译者', value: '范晔' },
      { name: '出版社', value: '南海出版公司' },
      { name: '出版日期', value: '2017-08' }
    ]
  },
  {
    id: 16,
    title: '变形金刚玩具擎天柱大黄蜂合金版模型机器人男孩儿童礼物',
    price: 199.00,
    originalPrice: 399.00,
    image: 'https://picsum.photos/300/300?random=16',
    category: 'toys',
    sales: 23456,
    rating: 4.7,
    stock: 90,
    description: '变形金刚合金版模型，采用合金材质，质感出色。精准还原电影中的经典角色，可变形设计，机器人形态和载具形态自由切换。适合儿童玩耍和模型收藏。',
    specs: {
      character: ['擎天柱', '大黄蜂', '威震天', '红蜘蛛'],
      size: ['小号', '中号', '大号']
    },
    parameters: [
      { name: '品牌', value: '变形金刚' },
      { name: '系列', value: '电影版' },
      { name: '材质', value: '合金+塑料' },
      { name: '是否可变形', value: '是' },
      { name: '适用年龄', value: '6岁+' }
    ]
  },
  {
    id: 17,
    title: '春秋季新款女士牛仔裤修身显瘦小脚裤弹力紧身铅笔裤女',
    price: 129.00,
    originalPrice: 239.00,
    image: 'https://picsum.photos/300/300?random=17',
    category: 'clothing',
    sales: 65432,
    rating: 4.8,
    stock: 250,
    description: '女士牛仔裤，采用优质牛仔面料，弹力舒适，修身显瘦。小脚裤版型，完美修饰腿型。经典水洗工艺，时尚百搭。多种颜色和尺码可选，适合春秋季节穿着。',
    specs: {
      color: ['深蓝色', '浅蓝色', '黑色', '灰色'],
      size: ['25', '26', '27', '28', '29', '30', '31', '32']
    },
    parameters: [
      { name: '品牌', value: '时尚女装' },
      { name: '风格', value: '韩版' },
      { name: '适用季节', value: '春秋' },
      { name: '面料', value: '牛仔' },
      { name: '裤型', value: '小脚裤' }
    ]
  },
  {
    id: 18,
    title: '小米 Redmi Note 13 Pro+ 5G手机 2亿像素 1.5K高光屏',
    price: 2599.00,
    originalPrice: 2999.00,
    image: 'https://picsum.photos/300/300?random=18',
    category: 'electronics',
    sales: 45678,
    rating: 4.8,
    stock: 65,
    description: 'Redmi Note 13 Pro+ 5G手机，搭载天玑7200-Ultra处理器，2亿像素主摄，支持OIS光学防抖。1.5K高光护眼屏，120W快充，5000mAh大电池。IP68级防尘防水，旗舰级体验。',
    specs: {
      color: ['子夜黑', '时光蓝', '镜瓷白', '浅梦空间'],
      config: ['8GB+256GB', '12GB+256GB', '12GB+512GB', '16GB+512GB']
    },
    parameters: [
      { name: '品牌', value: '小米' },
      { name: '型号', value: 'Redmi Note 13 Pro+' },
      { name: 'CPU', value: '天玑7200-Ultra' },
      { name: '屏幕尺寸', value: '6.67英寸' },
      { name: '电池容量', value: '5000mAh' }
    ]
  },
  {
    id: 19,
    title: '良品铺子猪肉脯200g 自然片 猪肉干休闲零食小吃特产',
    price: 49.90,
    originalPrice: 79.00,
    image: 'https://picsum.photos/300/300?random=19',
    category: 'food',
    sales: 87654,
    rating: 4.7,
    stock: 160,
    description: '良品铺子猪肉脯，精选猪后腿瘦肉，采用传统工艺制作，肉质紧实，口感劲道。自然片形状，原汁原味。独立小包装，方便携带和食用。休闲追剧、办公零食的好选择。',
    specs: {
      taste: ['原味', '香辣味', '芝麻味'],
      weight: ['100g', '200g', '500g']
    },
    parameters: [
      { name: '品牌', value: '良品铺子' },
      { name: '净含量', value: '200g' },
      { name: '保质期', value: '180天' },
      { name: '口味', value: '原味/香辣/芝麻' },
      { name: '产地', value: '湖北' }
    ]
  },
  {
    id: 20,
    title: '雅诗兰黛小棕瓶精华液50ml 特润修护肌透精华露 抗老修护',
    price: 990.00,
    originalPrice: 1190.00,
    image: 'https://picsum.photos/300/300?random=20',
    category: 'beauty',
    sales: 67890,
    rating: 4.9,
    stock: 75,
    description: '雅诗兰黛小棕瓶精华液，蕴含二裂酵母发酵产物溶胞物，能够深入修护肌肤，对抗多种初老迹象。轻盈质地，快速吸收，不粘腻。持续使用，肌肤变得紧致弹润，焕发年轻光彩。',
    specs: {
      size: ['30ml', '50ml', '75ml', '100ml'],
      package: ['单瓶装', '双瓶装']
    },
    parameters: [
      { name: '品牌', value: '雅诗兰黛' },
      { name: '产品名称', value: '特润修护肌透精华露' },
      { name: '规格', value: '50ml' },
      { name: '功效', value: '修护, 抗老' },
      { name: '适用肤质', value: '所有肤质' }
    ]
  }
];

// 分类数据
const categories = [
  { id: 'clothing', name: '服饰鞋包', icon: 'fa-tshirt' },
  { id: 'electronics', name: '数码家电', icon: 'fa-laptop' },
  { id: 'food', name: '食品生鲜', icon: 'fa-utensils' },
  { id: 'beauty', name: '美妆个护', icon: 'fa-spa' },
  { id: 'home', name: '家居家装', icon: 'fa-couch' },
  { id: 'sports', name: '运动户外', icon: 'fa-running' },
  { id: 'books', name: '图书文具', icon: 'fa-book' },
  { id: 'toys', name: '玩具乐器', icon: 'fa-gamepad' }
];

// 筛选条件
const sortOptions = [
  { id: 'default', name: '综合排序' },
  { id: 'price-asc', name: '价格从低到高' },
  { id: 'price-desc', name: '价格从高到低' },
  { id: 'sales', name: '销量优先' },
  { id: 'rating', name: '评分优先' }
];

const priceRanges = [
  { id: 'all', name: '全部价格', min: 0, max: Infinity },
  { id: '0-100', name: '0-100元', min: 0, max: 100 },
  { id: '100-500', name: '100-500元', min: 100, max: 500 },
  { id: '500-1000', name: '500-1000元', min: 500, max: 1000 },
  { id: '1000-5000', name: '1000-5000元', min: 1000, max: 5000 },
  { id: '5000+', name: '5000元以上', min: 5000, max: Infinity }
];
