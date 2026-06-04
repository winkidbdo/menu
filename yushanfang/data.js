var MENU_DATA = {
  shopName: "独家御膳房",
  categories: [
    {
      name: "招牌御菜",
      items: [
        {
          name: "御品红烧肉",
          price: 58,
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
          desc: "精选五花，慢火细炖，入口即化",
          tags: ["招牌", "必点"]
        },
        {
          name: "金汤鲍鱼",
          price: 128,
          image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop",
          desc: "鲜活鲍鱼，金汤浇淋，鲜香浓郁",
          tags: ["尊享", "鲜"]
        },
        {
          name: "秘制烤鸭",
          price: 88,
          image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&h=300&fit=crop",
          desc: "古法烤制，皮脆肉嫩，配秘制酱料",
          tags: ["招牌", "人气"]
        }
      ]
    },
    {
      name: "凉菜",
      items: [
        {
          name: "宫廷口水鸡",
          price: 32,
          image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop",
          desc: "麻辣鲜香，嫩滑多汁",
          tags: ["辣"]
        },
        {
          name: "翡翠凉拌黄瓜",
          price: 16,
          image: "https://images.unsplash.com/photo-1604882356331-937f50e6b077?w=400&h=300&fit=crop",
          desc: "清脆爽口，开胃首选",
          tags: ["清爽"]
        },
        {
          name: "松花皮蛋豆腐",
          price: 22,
          image: "https://images.unsplash.com/photo-1582452919408-aca6e0106237?w=400&h=300&fit=crop",
          desc: "嫩滑豆腐搭配松花蛋，特调酱汁",
          tags: ["经典"]
        }
      ]
    },
    {
      name: "热菜",
      items: [
        {
          name: "御膳宫保鸡丁",
          price: 38,
          image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop",
          desc: "鸡腿肉搭配花生米，酸甜微辣",
          tags: ["经典", "微辣"]
        },
        {
          name: "蜀味麻婆豆腐",
          price: 28,
          image: "https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?w=400&h=300&fit=crop",
          desc: "正宗川味，麻辣鲜香嫩",
          tags: ["辣", "下饭"]
        },
        {
          name: "糖醋御里脊",
          price: 42,
          image: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=400&h=300&fit=crop",
          desc: "外酥里嫩，酸甜可口",
          tags: ["甜酸"]
        },
        {
          name: "干锅御花菜",
          price: 32,
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
          desc: "花菜干香，配上腊肉更美味",
          tags: ["微辣"]
        }
      ]
    },
    {
      name: "汤品",
      items: [
        {
          name: "御品番茄蛋花汤",
          price: 18,
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
          desc: "酸甜开胃，蛋花细腻",
          tags: ["清淡"]
        },
        {
          name: "宫廷酸辣汤",
          price: 22,
          image: "https://images.unsplash.com/photo-1550367083-9fa5411cb303?w=400&h=300&fit=crop",
          desc: "酸辣暖胃，冬季必点",
          tags: ["酸辣", "暖胃"]
        }
      ]
    },
    {
      name: "主食",
      items: [
        {
          name: "御膳扬州炒饭",
          price: 22,
          image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
          desc: "粒粒分明，配料丰富",
          tags: ["经典"]
        },
        {
          name: "巴蜀御面",
          price: 18,
          image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&h=300&fit=crop",
          desc: "麻辣鲜香，地道重庆味",
          tags: ["辣", "面食"]
        },
        {
          name: "葱油御拌面",
          price: 16,
          image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop",
          desc: "葱香浓郁，简单美味",
          tags: ["面食", "清爽"]
        }
      ]
    },
    {
      name: "饮品",
      items: [
        {
          name: "鲜榨御橙汁",
          price: 18,
          image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop",
          desc: "鲜橙现榨，维C满满",
          tags: ["鲜榨", "健康"]
        },
        {
          name: "冰镇御酸梅汤",
          price: 12,
          image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
          desc: "古法熬制，消暑解腻",
          tags: ["传统", "解腻"]
        },
        {
          name: "御品柠檬红茶",
          price: 15,
          image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
          desc: "茶香与柠檬的完美融合",
          tags: ["茶饮"]
        }
      ]
    }
  ]
};