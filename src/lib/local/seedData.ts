// 自動生成。手で直さない。
// 生成元: ai-team/teams/education/specs/gen_shopdemo_seed.py
//   供給元: supabase/seed.sql（商品・注文・クーポン）
//           scripts/reset.ts の ORIGINAL_STOCK（在庫の基準値）
//           本番Supabaseの実値（商品のidと並び順のみ）

export const SEED = {
  "products": [
    {
      "sku": "CER-007",
      "name_jp": "信楽焼 窯変 手びねり 湯呑 大 夫婦セット 桐箱入り 贈答用 特選品",
      "name_en": "Shigaraki Kiln-change Hand-formed Yunomi Large Couple Set Paulownia Box Gift Special",
      "description": "信楽の窯変が美しい手びねり湯呑の夫婦セット。桐箱入りで贈答にも最適。",
      "price": 12800,
      "stock": 0,
      "category": "陶器",
      "origin": "信楽",
      "status": "公開",
      "tonal": "d",
      "specs": {
        "素材": "陶器",
        "セット内容": "湯呑×2、桐箱",
        "サイズ": "φ8×H9cm(各)"
      },
      "id": "e3ba3242-565a-4fb2-8e16-c9a527101328",
      "created_at": "2026-04-24T07:25:14.344081+00:00",
      "updated_at": "2026-04-24T07:25:14.344081+00:00"
    },
    {
      "sku": "WOD-007",
      "name_jp": "屋久杉 一枚板 花台 天然乾燥 樹齢三百年 銘木師 山田源蔵 作 限定品",
      "name_en": "Yakusugi Single Plank Flower Stand Natural Dried 300yo Tree Master Yamada Limited",
      "description": "樹齢300年の屋久杉から切り出した一枚板の花台。天然乾燥の銘木。",
      "price": 58000,
      "stock": 0,
      "category": "木工",
      "origin": "鹿児島",
      "status": "公開",
      "tonal": "h",
      "specs": {
        "素材": "屋久杉",
        "サイズ": "W40×D25×H3cm",
        "乾燥": "天然乾燥10年"
      },
      "id": "4ed401e8-0dd0-439f-ada3-d7fd9a285d51",
      "created_at": "2026-04-24T07:25:14.344081+00:00",
      "updated_at": "2026-04-24T07:25:14.344081+00:00"
    },
    {
      "sku": "TXT-006",
      "name_jp": "京都西陣織 テーブルランナー 正絹 金糸入り 松竹梅文様 桐箱付き 伝統工芸士作",
      "name_en": "Kyoto Nishijin Silk Table Runner Gold Thread Shochikubai Pattern Certified Artisan",
      "description": "西陣織の正絹テーブルランナー。金糸入りの松竹梅文様。伝統工芸士の手織り。",
      "price": 35000,
      "stock": 0,
      "category": "テキスタイル",
      "origin": "京都",
      "status": "公開",
      "tonal": "a",
      "specs": {
        "素材": "正絹・金糸",
        "サイズ": "W30×L150cm",
        "文様": "松竹梅"
      },
      "id": "f8e0d812-44f9-41dc-83d0-61b352f9e987",
      "created_at": "2026-04-24T07:25:14.344081+00:00",
      "updated_at": "2026-04-24T07:25:14.344081+00:00"
    },
    {
      "sku": "WOD-001",
      "name_jp": "秋田杉 曲げわっぱ 弁当箱 小判型",
      "name_en": "Akita Cedar Magewappa Bento Box Oval",
      "description": "秋田杉の曲げわっぱ弁当箱。天然杉の香りと優れた調湿性。",
      "price": 9900,
      "stock": 15,
      "category": "木工",
      "origin": "秋田",
      "status": "公開",
      "tonal": "b",
      "specs": {
        "素材": "秋田杉",
        "サイズ": "W18×D11×H6cm",
        "容量": "500ml",
        "仕上げ": "ウレタン塗装"
      },
      "id": "73300e10-6bfb-4eab-9a3d-e9e7ab811d13",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-001",
      "name_jp": "益子焼 飯碗 しのぎ",
      "name_en": "Mashiko Rice Bowl Shinogi",
      "description": "伝統的なしのぎ模様を施した益子焼の飯碗。日常使いに最適。",
      "price": 2200,
      "stock": 45,
      "category": "陶器",
      "origin": "益子",
      "status": "公開",
      "tonal": "a",
      "specs": {
        "素材": "陶器",
        "サイズ": "φ12×H6.5cm",
        "食洗機": "可",
        "電子レンジ": "可"
      },
      "id": "809b6831-d712-47f9-aabf-c36bf41fcb64",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "TXT-001",
      "name_jp": "倉敷帆布 トートバッグ M 生成",
      "name_en": "Kurashiki Canvas Tote Bag M Natural",
      "description": "丈夫な倉敷帆布のトートバッグ。A4サイズがすっぽり入ります。",
      "price": 5500,
      "stock": 35,
      "category": "テキスタイル",
      "origin": "倉敷",
      "status": "公開",
      "tonal": "b",
      "specs": {
        "素材": "倉敷帆布(6号)",
        "サイズ": "W36×H30×D12cm"
      },
      "id": "2fe7f06d-a750-4379-9797-47d6f73193c9",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-006",
      "name_jp": "有田焼 蕎麦猪口 染付",
      "name_en": "Arita Soba Choko Sometsuke",
      "description": "伝統の染付技法で描かれた有田焼の蕎麦猪口。多用途に使えます。",
      "price": 1800,
      "stock": 0,
      "category": "陶器",
      "origin": "有田",
      "status": "入荷待",
      "tonal": "a",
      "specs": {
        "素材": "磁器",
        "サイズ": "φ8×H6.5cm"
      },
      "id": "f76c6dad-5c83-4aa2-beb7-e67d841bbb0b",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-003",
      "name_jp": "丹波焼 マグカップ 黒釉",
      "name_en": "Tamba Mug Black Glaze",
      "description": "深みのある黒釉が特徴の丹波焼マグカップ。手に馴染む形状。",
      "price": 3300,
      "stock": 30,
      "category": "陶器",
      "origin": "丹波",
      "status": "公開",
      "tonal": "c",
      "specs": {
        "素材": "陶器",
        "サイズ": "φ8.5×H9cm",
        "容量": "280ml"
      },
      "id": "48cfd7fa-8c3e-407b-b5f5-4c59ccc6c3f2",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "TXT-002",
      "name_jp": "今治タオル バスタオル 白雲",
      "name_en": "Imabari Towel Bath Towel Hakuun",
      "description": "極上の肌触りの今治タオル。雲のようなふわふわ感。",
      "price": 4400,
      "stock": 50,
      "category": "テキスタイル",
      "origin": "今治",
      "status": "公開",
      "tonal": "c",
      "specs": {
        "素材": "綿100%",
        "サイズ": "60×120cm",
        "重さ": "380g"
      },
      "id": "0781925c-b3de-466e-baf6-0ff8f89ecd8a",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "WOD-003",
      "name_jp": "欅 汁椀 拭漆",
      "name_en": "Zelkova Soup Bowl Wiped Lacquer",
      "description": "欅材に拭漆仕上げを施した汁椀。使い込むほど艶が増します。",
      "price": 4800,
      "stock": 25,
      "category": "木工",
      "origin": "山中",
      "status": "公開",
      "tonal": "f",
      "specs": {
        "素材": "欅",
        "サイズ": "φ11×H7cm",
        "仕上げ": "拭漆"
      },
      "id": "2ab44921-7c06-423a-9abb-f6487d62b1a4",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "TXT-005",
      "name_jp": "遠州綿紬 ストール",
      "name_en": "Enshu Cotton Pongee Stole",
      "description": "遠州綿紬の軽やかなストール。四季を通じてお使いいただけます。",
      "price": 6800,
      "stock": 8,
      "category": "テキスタイル",
      "origin": "浜松",
      "status": "公開",
      "tonal": "f",
      "specs": {
        "素材": "綿100%",
        "サイズ": "W50×L180cm"
      },
      "id": "c9a31664-721b-4ea9-b0a3-1434ab6b0c5a",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "TXT-004",
      "name_jp": "南部裂織 ポーチ",
      "name_en": "Nanbu Sakiori Pouch",
      "description": "南部裂織の技法で織り上げたポーチ。一つ一つ表情が異なります。",
      "price": 3600,
      "stock": 14,
      "category": "テキスタイル",
      "origin": "岩手",
      "status": "公開",
      "tonal": "e",
      "specs": {
        "素材": "綿・古布",
        "サイズ": "W20×H14cm"
      },
      "id": "7002fb72-dde2-4de3-95f3-2aa5ad7801a1",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "TXT-003",
      "name_jp": "久留米絣 コースター 5枚組",
      "name_en": "Kurume Kasuri Coaster 5pc Set",
      "description": "久留米絣の端切れを活かしたコースター。5枚セット。",
      "price": 2200,
      "stock": 22,
      "category": "テキスタイル",
      "origin": "久留米",
      "status": "公開",
      "tonal": "d",
      "specs": {
        "素材": "綿100%",
        "サイズ": "10×10cm",
        "枚数": "5枚"
      },
      "id": "46d6c925-3f0d-4187-869b-834b448019c4",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "WOD-006",
      "name_jp": "ウォールナット トレイ L",
      "name_en": "Walnut Tray Large",
      "description": "ウォールナット無垢材のトレイ。朝食やティータイムに。",
      "price": 7200,
      "stock": 0,
      "category": "木工",
      "origin": "旭川",
      "status": "下書き",
      "tonal": "h",
      "specs": {
        "素材": "ウォールナット",
        "サイズ": "W40×D28×H2.5cm"
      },
      "id": "926b5c5e-c955-41be-b758-3e2dbec55695",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-005",
      "name_jp": "備前焼 ぐい呑",
      "name_en": "Bizen Guinomi Sake Cup",
      "description": "備前焼ならではの窯変が楽しめるぐい呑。ビールの泡もきめ細かく。",
      "price": 5500,
      "stock": 8,
      "category": "陶器",
      "origin": "備前",
      "status": "公開",
      "tonal": "e",
      "specs": {
        "素材": "陶器",
        "サイズ": "φ6.5×H5cm"
      },
      "id": "d62dd150-0fd0-40c6-871e-9f4afffcfb50",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "MET-001",
      "name_jp": "燕三条 ステンレスタンブラー 二重構造",
      "name_en": "Tsubame Sanjo Stainless Tumbler Double Wall",
      "description": "燕三条の職人技が光るステンレスタンブラー。結露しにくい二重構造。",
      "price": 4200,
      "stock": 28,
      "category": "金工",
      "origin": "燕三条",
      "status": "公開",
      "tonal": "a",
      "specs": {
        "素材": "18-8ステンレス",
        "容量": "350ml",
        "サイズ": "φ7.5×H12cm"
      },
      "id": "963436d6-e43e-479e-9f4f-e353329205f9",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-004",
      "name_jp": "沖縄やちむん 7寸皿 点打ち",
      "name_en": "Okinawa Yachimun 7-sun Plate Dot Pattern",
      "description": "沖縄の伝統的なやちむんの7寸皿。食卓を華やかに彩ります。",
      "price": 4400,
      "stock": 20,
      "category": "陶器",
      "origin": "沖縄",
      "status": "公開",
      "tonal": "d",
      "specs": {
        "素材": "陶器",
        "サイズ": "φ21×H3.5cm"
      },
      "id": "55841f45-be9c-4627-8e5d-eccfd6229ef1",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "WOD-002",
      "name_jp": "桜材 カッティングボード",
      "name_en": "Cherry Wood Cutting Board",
      "description": "国産桜材を使用したカッティングボード。美しい木目が特徴。",
      "price": 6600,
      "stock": 10,
      "category": "木工",
      "origin": "旭川",
      "status": "公開",
      "tonal": "c",
      "specs": {
        "素材": "桜材",
        "サイズ": "W35×D18×H2cm"
      },
      "id": "d784648b-3752-466c-bf93-ea94ac3a42e6",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "WOD-004",
      "name_jp": "栗材 丸皿 21cm",
      "name_en": "Chestnut Round Plate 21cm",
      "description": "栗材の温かみのある丸皿。料理を引き立てます。",
      "price": 3800,
      "stock": 18,
      "category": "木工",
      "origin": "高山",
      "status": "公開",
      "tonal": "g",
      "specs": {
        "素材": "栗",
        "サイズ": "φ21×H2cm"
      },
      "id": "11c450e8-fb74-48a8-a00c-b61b44e16d12",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "WOD-005",
      "name_jp": "黒檀 箸 八角",
      "name_en": "Ebony Chopsticks Octagonal",
      "description": "黒檀を八角形に削り出した箸。手に馴染む握り心地。",
      "price": 2800,
      "stock": 40,
      "category": "木工",
      "origin": "若狭",
      "status": "公開",
      "tonal": "a",
      "specs": {
        "素材": "黒檀",
        "長さ": "23cm"
      },
      "id": "adffa13d-41a5-449b-bbf2-cb9322916733",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "CER-002",
      "name_jp": "信楽焼 花入 自然釉",
      "name_en": "Shigaraki Flower Vase Natural Glaze",
      "description": "薪窯で焼き上げた信楽焼の花入。自然釉の景色が美しい一品。",
      "price": 8800,
      "stock": 12,
      "category": "陶器",
      "origin": "信楽",
      "status": "公開",
      "tonal": "b",
      "specs": {
        "素材": "陶器",
        "サイズ": "φ10×H18cm",
        "作家": "山本 太郎"
      },
      "id": "13ab94c4-9ba9-467c-8676-294083d8a3f5",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-004",
      "name_jp": "大川 テレビボード 120cm",
      "name_en": "Okawa TV Board 120cm",
      "description": "大川家具のテレビボード。スッキリとしたデザイン。",
      "price": 45000,
      "stock": 0,
      "category": "家具",
      "origin": "大川",
      "status": "下書き",
      "tonal": "d",
      "specs": {
        "素材": "ウォールナット",
        "サイズ": "W120×D40×H45cm"
      },
      "id": "7cae8761-3144-49c7-b7c3-104b8102aa61",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "GLS-005",
      "name_jp": "菅原工芸 一輪挿し 雫",
      "name_en": "Sugahara Glass Bud Vase Drop",
      "description": "ハンドメイドガラスの一輪挿し。滴のような形状。",
      "price": 3300,
      "stock": 18,
      "category": "ガラス",
      "origin": "千葉",
      "status": "公開",
      "tonal": "a",
      "specs": {
        "素材": "ソーダガラス",
        "サイズ": "φ5×H15cm"
      },
      "id": "c21f6beb-49d3-464e-b9cf-acfc5156c0ab",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "MET-005",
      "name_jp": "真鍮 ペーパーウェイト 丸",
      "name_en": "Brass Paper Weight Round",
      "description": "真鍮の経年変化を楽しめるペーパーウェイト。",
      "price": 2400,
      "stock": 0,
      "category": "金工",
      "origin": "高岡",
      "status": "入荷待",
      "tonal": "c",
      "specs": {
        "素材": "真鍮",
        "サイズ": "φ6×H1.5cm",
        "重さ": "200g"
      },
      "id": "5a4b9680-c10c-4d97-bbe2-3fc5ab73e86b",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "GLS-003",
      "name_jp": "江戸切子 ロックグラス 矢来",
      "name_en": "Edo Kiriko Rock Glass Yarai",
      "description": "伝統的な矢来文様の江戸切子ロックグラス。贈り物にも。",
      "price": 16500,
      "stock": 5,
      "category": "ガラス",
      "origin": "東京",
      "status": "公開",
      "tonal": "f",
      "specs": {
        "素材": "クリスタルガラス",
        "容量": "280ml"
      },
      "id": "19cfad24-1aa0-4529-a671-f717c761d37c",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "MET-002",
      "name_jp": "高岡銅器 風鈴 南部型",
      "name_en": "Takaoka Copperware Wind Chime Nanbu Style",
      "description": "高岡銅器の風鈴。澄んだ音色が涼を誘います。",
      "price": 3800,
      "stock": 16,
      "category": "金工",
      "origin": "高岡",
      "status": "公開",
      "tonal": "g",
      "specs": {
        "素材": "真鍮",
        "サイズ": "φ4.5×H4.5cm"
      },
      "id": "6a02cd0c-fbc6-400d-8a26-73c6242dda14",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "GLS-001",
      "name_jp": "津軽びいどろ 花瓶 彩",
      "name_en": "Tsugaru Vidro Vase Irodori",
      "description": "津軽びいどろの色彩豊かな花瓶。光に透かすと美しい。",
      "price": 5500,
      "stock": 12,
      "category": "ガラス",
      "origin": "青森",
      "status": "公開",
      "tonal": "d",
      "specs": {
        "素材": "ソーダガラス",
        "サイズ": "φ9×H12cm"
      },
      "id": "b218f7ce-e7f3-43e9-aed7-b22361ddc2af",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-002",
      "name_jp": "松本民芸 ラダーバックチェア",
      "name_en": "Matsumoto Mingei Ladder Back Chair",
      "description": "松本民芸家具のラダーバックチェア。堅牢で長く使える。",
      "price": 68000,
      "stock": 2,
      "category": "家具",
      "origin": "松本",
      "status": "公開",
      "tonal": "c",
      "specs": {
        "素材": "ミズメザクラ",
        "サイズ": "W45×D50×H88cm",
        "座面高": "43cm"
      },
      "id": "9fa998ce-b6e7-468d-b880-851c956e7ed9",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "GLS-002",
      "name_jp": "琉球ガラス タルグラス 海",
      "name_en": "Ryukyu Glass Tall Glass Sea",
      "description": "琉球ガラスのタルグラス。海を思わせる青が美しい。",
      "price": 2800,
      "stock": 20,
      "category": "ガラス",
      "origin": "沖縄",
      "status": "公開",
      "tonal": "e",
      "specs": {
        "素材": "再生ガラス",
        "容量": "300ml"
      },
      "id": "f4c65e0e-da54-4a7a-8e8c-f929eed00007",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "GLS-004",
      "name_jp": "薩摩切子 ぐい呑 紅",
      "name_en": "Satsuma Kiriko Guinomi Red",
      "description": "薩摩切子の深い紅色が美しいぐい呑。最高級の逸品。",
      "price": 38000,
      "stock": 3,
      "category": "ガラス",
      "origin": "鹿児島",
      "status": "公開",
      "tonal": "g",
      "specs": {
        "素材": "クリスタルガラス",
        "容量": "70ml"
      },
      "id": "d0ffb5cd-1479-488e-b618-af0699b5915d",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-005",
      "name_jp": "静岡 茶箪笥 小",
      "name_en": "Shizuoka Tea Cabinet Small",
      "description": "静岡の伝統工芸、茶箪笥の小型版。現代の暮らしに合うサイズ。",
      "price": 32000,
      "stock": 3,
      "category": "家具",
      "origin": "静岡",
      "status": "公開",
      "tonal": "e",
      "specs": {
        "素材": "桐",
        "サイズ": "W45×D30×H60cm"
      },
      "id": "95eb1112-1fc4-4b13-9dd9-910a22f92fb0",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "MET-003",
      "name_jp": "南部鉄器 急須 丸型 0.5L",
      "name_en": "Nanbu Ironware Teapot Round 0.5L",
      "description": "南部鉄器の急須。内側ホーロー加工でお手入れ簡単。",
      "price": 8800,
      "stock": 10,
      "category": "金工",
      "origin": "盛岡",
      "status": "公開",
      "tonal": "b",
      "specs": {
        "素材": "鋳鉄",
        "容量": "500ml",
        "内側": "ホーロー加工"
      },
      "id": "46ac0ff6-7134-44a3-94ab-202a5c15fb8f",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-003",
      "name_jp": "旭川 ウォールシェルフ 60cm",
      "name_en": "Asahikawa Wall Shelf 60cm",
      "description": "旭川家具のウォールシェルフ。シンプルで機能的。",
      "price": 12000,
      "stock": 8,
      "category": "家具",
      "origin": "旭川",
      "status": "公開",
      "tonal": "h",
      "specs": {
        "素材": "オーク材",
        "サイズ": "W60×D15×H20cm"
      },
      "id": "78b2b7c2-d4e3-4a11-a011-246ee3d9c278",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-006",
      "name_jp": "飛騨 サイドテーブル ビーンズ",
      "name_en": "Hida Side Table Beans",
      "description": "飛騨の職人が仕上げたビーンズ型サイドテーブル。",
      "price": 22000,
      "stock": 5,
      "category": "家具",
      "origin": "高山",
      "status": "公開",
      "tonal": "f",
      "specs": {
        "素材": "ウォールナット",
        "サイズ": "W50×D35×H50cm"
      },
      "id": "1f0cb301-7665-4bac-80d0-11cb6f277057",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "FRN-001",
      "name_jp": "飛騨の家具 スツール 丸",
      "name_en": "Hida Furniture Stool Round",
      "description": "飛騨の匠が手掛ける丸スツール。曲木技法の美しい脚。",
      "price": 28000,
      "stock": 4,
      "category": "家具",
      "origin": "高山",
      "status": "公開",
      "tonal": "b",
      "specs": {
        "素材": "ブナ材",
        "サイズ": "φ32×H44cm",
        "重さ": "3.2kg"
      },
      "id": "90eb173e-c08f-4b7c-8c5b-bbab13e5cc85",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    },
    {
      "sku": "MET-004",
      "name_jp": "錫 ぐい呑 月",
      "name_en": "Tin Sake Cup Moon",
      "description": "錫100%のぐい呑。錫がお酒の味をまろやかにします。",
      "price": 6600,
      "stock": 6,
      "category": "金工",
      "origin": "大阪",
      "status": "公開",
      "tonal": "h",
      "specs": {
        "素材": "錫100%",
        "容量": "60ml"
      },
      "id": "04a30786-2ded-45bb-9093-f89b5e5056ae",
      "created_at": "2026-04-23T07:36:40.241698+00:00",
      "updated_at": "2026-04-23T07:36:40.241698+00:00"
    }
  ],
  "orders": [
    {
      "order_no": "SD-2025-0912-00101",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-001",
          "name": "益子焼 飯碗 しのぎ",
          "price": 2200,
          "qty": 2
        },
        {
          "sku": "WOD-005",
          "name": "黒檀 箸 八角",
          "price": 2800,
          "qty": 1
        }
      ],
      "subtotal": 7200,
      "shipping": 600,
      "discount": 0,
      "total": 7800,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-09-12T10:23:00.000000+09:00",
      "id": "3d7433b4-d028-58a8-87aa-387b5273eb40"
    },
    {
      "order_no": "SD-2025-0918-00102",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-002",
          "name": "今治タオル バスタオル 白雲",
          "price": 4400,
          "qty": 2
        }
      ],
      "subtotal": 8800,
      "shipping": 600,
      "discount": 0,
      "total": 9400,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-09-18T14:05:00.000000+09:00",
      "id": "eea14963-7e82-5bfa-8259-8d3ee4e3f7b6"
    },
    {
      "order_no": "SD-2025-0925-00103",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "MET-003",
          "name": "南部鉄器 急須 丸型 0.5L",
          "price": 8800,
          "qty": 1
        }
      ],
      "subtotal": 8800,
      "shipping": 0,
      "discount": 0,
      "total": 8800,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "代金引換",
      "created_at": "2025-09-25T09:45:00.000000+09:00",
      "id": "380a0e8a-a808-5582-a8a3-40909761c4cf"
    },
    {
      "order_no": "SD-2025-1003-00104",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-002",
          "name": "琉球ガラス タルグラス 海",
          "price": 2800,
          "qty": 4
        }
      ],
      "subtotal": 11200,
      "shipping": 600,
      "discount": 500,
      "total": 11300,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-10-03T11:30:00.000000+09:00",
      "id": "981b9416-0ef3-5c11-8c31-351d72bba0f3"
    },
    {
      "order_no": "SD-2025-1010-00105",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-003",
          "name": "丹波焼 マグカップ 黒釉",
          "price": 3300,
          "qty": 2
        },
        {
          "sku": "CER-004",
          "name": "沖縄やちむん 7寸皿 点打ち",
          "price": 4400,
          "qty": 1
        }
      ],
      "subtotal": 11000,
      "shipping": 600,
      "discount": 0,
      "total": 11600,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2025-10-10T16:12:00.000000+09:00",
      "id": "5ff1af70-62ce-5b03-ac03-be45fa31ee07"
    },
    {
      "order_no": "SD-2025-1015-00106",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "FRN-001",
          "name": "飛騨の家具 スツール 丸",
          "price": 28000,
          "qty": 1
        }
      ],
      "subtotal": 28000,
      "shipping": 0,
      "discount": 1000,
      "total": 27000,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2025-10-15T13:40:00.000000+09:00",
      "id": "1281cf4f-6a05-5f85-a12d-a79252ea3d0b"
    },
    {
      "order_no": "SD-2025-1022-00107",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-001",
          "name": "秋田杉 曲げわっぱ 弁当箱 小判型",
          "price": 9900,
          "qty": 1
        }
      ],
      "subtotal": 9900,
      "shipping": 600,
      "discount": 0,
      "total": 10500,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-10-22T08:55:00.000000+09:00",
      "id": "152cf5a8-d41b-5010-8c81-e7a5f5f847d2"
    },
    {
      "order_no": "SD-2025-1028-00108",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-001",
          "name": "倉敷帆布 トートバッグ M 生成",
          "price": 5500,
          "qty": 1
        },
        {
          "sku": "TXT-003",
          "name": "久留米絣 コースター 5枚組",
          "price": 2200,
          "qty": 1
        }
      ],
      "subtotal": 7700,
      "shipping": 600,
      "discount": 0,
      "total": 8300,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2025-10-28T17:20:00.000000+09:00",
      "id": "aa32a304-d88f-5084-ad12-eb088d13f33e"
    },
    {
      "order_no": "SD-2025-1105-00109",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-001",
          "name": "燕三条 ステンレスタンブラー 二重構造",
          "price": 4200,
          "qty": 2
        }
      ],
      "subtotal": 8400,
      "shipping": 600,
      "discount": 0,
      "total": 9000,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-11-05T12:10:00.000000+09:00",
      "id": "65b6d8f3-4c85-570b-9d80-5f4eaa1f99e2"
    },
    {
      "order_no": "SD-2025-1112-00110",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-003",
          "name": "江戸切子 ロックグラス 矢来",
          "price": 16500,
          "qty": 1
        }
      ],
      "subtotal": 16500,
      "shipping": 0,
      "discount": 0,
      "total": 16500,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-11-12T15:33:00.000000+09:00",
      "id": "0965a513-1d31-58ef-bec0-44804bb66e22"
    },
    {
      "order_no": "SD-2025-1118-00111",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "CER-005",
          "name": "備前焼 ぐい呑",
          "price": 5500,
          "qty": 2
        },
        {
          "sku": "MET-004",
          "name": "錫 ぐい呑 月",
          "price": 6600,
          "qty": 1
        }
      ],
      "subtotal": 17600,
      "shipping": 0,
      "discount": 0,
      "total": 17600,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2025-11-18T10:05:00.000000+09:00",
      "id": "e8edb449-6476-5c03-90e4-60896060f2c2"
    },
    {
      "order_no": "SD-2025-1125-00112",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-002",
          "name": "信楽焼 花入 自然釉",
          "price": 8800,
          "qty": 1
        }
      ],
      "subtotal": 8800,
      "shipping": 600,
      "discount": 0,
      "total": 9400,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2025-11-25T14:48:00.000000+09:00",
      "id": "8940064c-60df-5e33-aa89-8b5f5127c136"
    },
    {
      "order_no": "SD-2025-1201-00113",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-003",
          "name": "欅 汁椀 拭漆",
          "price": 4800,
          "qty": 2
        },
        {
          "sku": "WOD-004",
          "name": "栗材 丸皿 21cm",
          "price": 3800,
          "qty": 2
        }
      ],
      "subtotal": 17200,
      "shipping": 600,
      "discount": 0,
      "total": 17800,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-12-01T09:15:00.000000+09:00",
      "id": "f9f8242f-3ab2-5de9-bd99-1817b2f4e65a"
    },
    {
      "order_no": "SD-2025-1208-00114",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-005",
          "name": "遠州綿紬 ストール",
          "price": 6800,
          "qty": 1
        }
      ],
      "subtotal": 6800,
      "shipping": 600,
      "discount": 0,
      "total": 7400,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-12-08T11:22:00.000000+09:00",
      "id": "1915e1c7-1c5b-513f-b8cb-72000f6c2b55"
    },
    {
      "order_no": "SD-2025-1215-00115",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-004",
          "name": "薩摩切子 ぐい呑 紅",
          "price": 38000,
          "qty": 1
        }
      ],
      "subtotal": 38000,
      "shipping": 0,
      "discount": 0,
      "total": 38000,
      "status": "キャンセル",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-12-15T16:50:00.000000+09:00",
      "id": "ca91bc9c-c1d5-5f1a-a178-b9cabd5ceb9a"
    },
    {
      "order_no": "SD-2025-1220-00116",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-002",
          "name": "高岡銅器 風鈴 南部型",
          "price": 3800,
          "qty": 1
        },
        {
          "sku": "GLS-005",
          "name": "菅原工芸 一輪挿し 雫",
          "price": 3300,
          "qty": 1
        }
      ],
      "subtotal": 7100,
      "shipping": 600,
      "discount": 0,
      "total": 7700,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "代金引換",
      "created_at": "2025-12-20T13:40:00.000000+09:00",
      "id": "9b11d076-3763-53e4-8303-b4a5fb695ac0"
    },
    {
      "order_no": "SD-2025-1225-00117",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "TXT-004",
          "name": "南部裂織 ポーチ",
          "price": 3600,
          "qty": 2
        }
      ],
      "subtotal": 7200,
      "shipping": 0,
      "discount": 0,
      "total": 7200,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2025-12-25T10:00:00.000000+09:00",
      "id": "e7072b06-22fb-528d-925e-33429cb10a4e"
    },
    {
      "order_no": "SD-2025-1228-00118",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "FRN-003",
          "name": "旭川 ウォールシェルフ 60cm",
          "price": 12000,
          "qty": 1
        }
      ],
      "subtotal": 12000,
      "shipping": 600,
      "discount": 0,
      "total": 12600,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2025-12-28T15:10:00.000000+09:00",
      "id": "9f245c1e-dacc-5650-95e0-b2e45ab44bd3"
    },
    {
      "order_no": "SD-2026-0105-00119",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-001",
          "name": "益子焼 飯碗 しのぎ",
          "price": 2200,
          "qty": 1
        },
        {
          "sku": "CER-003",
          "name": "丹波焼 マグカップ 黒釉",
          "price": 3300,
          "qty": 1
        }
      ],
      "subtotal": 5500,
      "shipping": 600,
      "discount": 500,
      "total": 5600,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-01-05T10:30:00.000000+09:00",
      "id": "89dea793-a52d-5dfb-8006-ed3705b3d011"
    },
    {
      "order_no": "SD-2026-0112-00120",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-002",
          "name": "桜材 カッティングボード",
          "price": 6600,
          "qty": 1
        }
      ],
      "subtotal": 6600,
      "shipping": 600,
      "discount": 0,
      "total": 7200,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2026-01-12T14:20:00.000000+09:00",
      "id": "f830d965-d3df-5d6a-864e-fc7a6683c0b5"
    },
    {
      "order_no": "SD-2026-0120-00121",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-001",
          "name": "津軽びいどろ 花瓶 彩",
          "price": 5500,
          "qty": 1
        }
      ],
      "subtotal": 5500,
      "shipping": 600,
      "discount": 0,
      "total": 6100,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-01-20T09:45:00.000000+09:00",
      "id": "2784cf3a-3a84-53f9-8a55-923f5c68d2cf"
    },
    {
      "order_no": "SD-2026-0128-00122",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "FRN-005",
          "name": "静岡 茶箪笥 小",
          "price": 32000,
          "qty": 1
        }
      ],
      "subtotal": 32000,
      "shipping": 0,
      "discount": 0,
      "total": 32000,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2026-01-28T11:55:00.000000+09:00",
      "id": "a574b1ef-bbf6-5549-ae10-97f50e65e38b"
    },
    {
      "order_no": "SD-2026-0203-00123",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-001",
          "name": "燕三条 ステンレスタンブラー 二重構造",
          "price": 4200,
          "qty": 1
        },
        {
          "sku": "MET-003",
          "name": "南部鉄器 急須 丸型 0.5L",
          "price": 8800,
          "qty": 1
        }
      ],
      "subtotal": 13000,
      "shipping": 600,
      "discount": 0,
      "total": 13600,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-02-03T13:15:00.000000+09:00",
      "id": "ff5e10e2-16f8-5a1d-a3d1-ebe3c0adbeac"
    },
    {
      "order_no": "SD-2026-0210-00124",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-002",
          "name": "今治タオル バスタオル 白雲",
          "price": 4400,
          "qty": 3
        }
      ],
      "subtotal": 13200,
      "shipping": 600,
      "discount": 0,
      "total": 13800,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2026-02-10T16:30:00.000000+09:00",
      "id": "bc1a45e7-ef08-5554-ae28-2fa30355bf2a"
    },
    {
      "order_no": "SD-2026-0218-00125",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-004",
          "name": "沖縄やちむん 7寸皿 点打ち",
          "price": 4400,
          "qty": 2
        }
      ],
      "subtotal": 8800,
      "shipping": 600,
      "discount": 0,
      "total": 9400,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-02-18T10:00:00.000000+09:00",
      "id": "cf751730-f69e-5551-84bd-ef29208c376b"
    },
    {
      "order_no": "SD-2026-0225-00126",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "FRN-006",
          "name": "飛騨 サイドテーブル ビーンズ",
          "price": 22000,
          "qty": 1
        }
      ],
      "subtotal": 22000,
      "shipping": 0,
      "discount": 1000,
      "total": 21000,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-02-25T14:45:00.000000+09:00",
      "id": "8d86edd3-a3e4-53c7-9725-25ae8fdd5769"
    },
    {
      "order_no": "SD-2026-0303-00127",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-005",
          "name": "備前焼 ぐい呑",
          "price": 5500,
          "qty": 1
        },
        {
          "sku": "GLS-002",
          "name": "琉球ガラス タルグラス 海",
          "price": 2800,
          "qty": 2
        }
      ],
      "subtotal": 11100,
      "shipping": 600,
      "discount": 0,
      "total": 11700,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-03-03T11:20:00.000000+09:00",
      "id": "7580e335-1141-5205-85b4-844547cfa537"
    },
    {
      "order_no": "SD-2026-0310-00128",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-005",
          "name": "黒檀 箸 八角",
          "price": 2800,
          "qty": 2
        }
      ],
      "subtotal": 5600,
      "shipping": 600,
      "discount": 0,
      "total": 6200,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "代金引換",
      "created_at": "2026-03-10T09:10:00.000000+09:00",
      "id": "3bbcdc4f-389b-5e3b-b531-101faf2981eb"
    },
    {
      "order_no": "SD-2026-0315-00129",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "GLS-003",
          "name": "江戸切子 ロックグラス 矢来",
          "price": 16500,
          "qty": 2
        }
      ],
      "subtotal": 33000,
      "shipping": 0,
      "discount": 0,
      "total": 33000,
      "status": "お届け済",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2026-03-15T15:30:00.000000+09:00",
      "id": "d7a2dff9-4436-5196-bc28-494f47d120d0"
    },
    {
      "order_no": "SD-2026-0318-00130",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-001",
          "name": "倉敷帆布 トートバッグ M 生成",
          "price": 5500,
          "qty": 2
        }
      ],
      "subtotal": 11000,
      "shipping": 600,
      "discount": 500,
      "total": 11100,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-03-18T12:40:00.000000+09:00",
      "id": "b2eaaaac-0fc3-508e-8175-b1923e293c0f"
    },
    {
      "order_no": "SD-2026-0322-00131",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-004",
          "name": "錫 ぐい呑 月",
          "price": 6600,
          "qty": 1
        }
      ],
      "subtotal": 6600,
      "shipping": 600,
      "discount": 0,
      "total": 7200,
      "status": "お届け済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-03-22T17:00:00.000000+09:00",
      "id": "0b6f6b13-016a-5f2d-938f-9b3879ae959a"
    },
    {
      "order_no": "SD-2026-0325-00132",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-003",
          "name": "欅 汁椀 拭漆",
          "price": 4800,
          "qty": 1
        }
      ],
      "subtotal": 4800,
      "shipping": 600,
      "discount": 0,
      "total": 5400,
      "status": "発送済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2026-03-25T10:50:00.000000+09:00",
      "id": "72153aee-d9e6-56aa-9b0f-270ea381d195"
    },
    {
      "order_no": "SD-2026-0328-00133",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-002",
          "name": "信楽焼 花入 自然釉",
          "price": 8800,
          "qty": 1
        },
        {
          "sku": "CER-001",
          "name": "益子焼 飯碗 しのぎ",
          "price": 2200,
          "qty": 2
        }
      ],
      "subtotal": 13200,
      "shipping": 600,
      "discount": 0,
      "total": 13800,
      "status": "発送済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-03-28T14:15:00.000000+09:00",
      "id": "ae2b98ce-7e38-55b5-9397-f1ddc9e4dcfc"
    },
    {
      "order_no": "SD-2026-0401-00134",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-005",
          "name": "遠州綿紬 ストール",
          "price": 6800,
          "qty": 1
        },
        {
          "sku": "TXT-003",
          "name": "久留米絣 コースター 5枚組",
          "price": 2200,
          "qty": 2
        }
      ],
      "subtotal": 11200,
      "shipping": 600,
      "discount": 0,
      "total": 11800,
      "status": "配送中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-01T09:30:00.000000+09:00",
      "id": "312fc81c-310c-514b-9c5d-c171b9db6735"
    },
    {
      "order_no": "SD-2026-0403-00135",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "FRN-001",
          "name": "飛騨の家具 スツール 丸",
          "price": 28000,
          "qty": 1
        }
      ],
      "subtotal": 28000,
      "shipping": 0,
      "discount": 0,
      "total": 28000,
      "status": "配送中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-03T11:45:00.000000+09:00",
      "id": "9afc6c42-515f-50b1-baa7-509cec2bb546"
    },
    {
      "order_no": "SD-2026-0405-00136",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "WOD-001",
          "name": "秋田杉 曲げわっぱ 弁当箱 小判型",
          "price": 9900,
          "qty": 1
        }
      ],
      "subtotal": 9900,
      "shipping": 0,
      "discount": 0,
      "total": 9900,
      "status": "配送中",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-05T13:20:00.000000+09:00",
      "id": "8409aee6-7fe7-5932-ae70-8d888191cab1"
    },
    {
      "order_no": "SD-2026-0408-00137",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-002",
          "name": "高岡銅器 風鈴 南部型",
          "price": 3800,
          "qty": 2
        }
      ],
      "subtotal": 7600,
      "shipping": 600,
      "discount": 0,
      "total": 8200,
      "status": "発送済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "代金引換",
      "created_at": "2026-04-08T10:10:00.000000+09:00",
      "id": "97c825cf-0b77-54b8-878c-1ccc874b621f"
    },
    {
      "order_no": "SD-2026-0410-00138",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-005",
          "name": "菅原工芸 一輪挿し 雫",
          "price": 3300,
          "qty": 2
        }
      ],
      "subtotal": 6600,
      "shipping": 600,
      "discount": 0,
      "total": 7200,
      "status": "発送済",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-10T15:55:00.000000+09:00",
      "id": "faa0ebaf-d3f3-53df-9738-675d0dd0dba2"
    },
    {
      "order_no": "SD-2026-0412-00139",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-003",
          "name": "丹波焼 マグカップ 黒釉",
          "price": 3300,
          "qty": 3
        }
      ],
      "subtotal": 9900,
      "shipping": 600,
      "discount": 0,
      "total": 10500,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2026-04-12T08:40:00.000000+09:00",
      "id": "befe4026-33d8-5c56-b91a-134899629717"
    },
    {
      "order_no": "SD-2026-0414-00140",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-004",
          "name": "栗材 丸皿 21cm",
          "price": 3800,
          "qty": 1
        },
        {
          "sku": "WOD-002",
          "name": "桜材 カッティングボード",
          "price": 6600,
          "qty": 1
        }
      ],
      "subtotal": 10400,
      "shipping": 600,
      "discount": 0,
      "total": 11000,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-14T12:30:00.000000+09:00",
      "id": "af8c1bb4-4d59-590e-8580-fd348b06bbca"
    },
    {
      "order_no": "SD-2026-0415-00141",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-001",
          "name": "津軽びいどろ 花瓶 彩",
          "price": 5500,
          "qty": 1
        }
      ],
      "subtotal": 5500,
      "shipping": 600,
      "discount": 500,
      "total": 5600,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-15T14:10:00.000000+09:00",
      "id": "fced5402-9112-5052-841a-969450ba8196"
    },
    {
      "order_no": "SD-2026-0416-00142",
      "user_id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "user_name": "管理者",
      "items": [
        {
          "sku": "MET-001",
          "name": "燕三条 ステンレスタンブラー 二重構造",
          "price": 4200,
          "qty": 3
        }
      ],
      "subtotal": 12600,
      "shipping": 0,
      "discount": 0,
      "total": 12600,
      "status": "処理中",
      "shipping_address": "〒100-0001 東京都千代田区千代田1-1",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-16T10:00:00.000000+09:00",
      "id": "3271f634-8fa3-5274-8c30-c92c79991bf6"
    },
    {
      "order_no": "SD-2026-0417-00143",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "TXT-004",
          "name": "南部裂織 ポーチ",
          "price": 3600,
          "qty": 1
        },
        {
          "sku": "TXT-002",
          "name": "今治タオル バスタオル 白雲",
          "price": 4400,
          "qty": 1
        }
      ],
      "subtotal": 8000,
      "shipping": 600,
      "discount": 0,
      "total": 8600,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "代金引換",
      "created_at": "2026-04-17T16:20:00.000000+09:00",
      "id": "e5c9262b-055c-50fc-abba-77f4a706f534"
    },
    {
      "order_no": "SD-2026-0418-00144",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-004",
          "name": "沖縄やちむん 7寸皿 点打ち",
          "price": 4400,
          "qty": 1
        }
      ],
      "subtotal": 4400,
      "shipping": 600,
      "discount": 0,
      "total": 5000,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-18T09:00:00.000000+09:00",
      "id": "de650eef-75bb-5496-b2fe-154b971a2911"
    },
    {
      "order_no": "SD-2026-0419-00145",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "GLS-002",
          "name": "琉球ガラス タルグラス 海",
          "price": 2800,
          "qty": 3
        }
      ],
      "subtotal": 8400,
      "shipping": 600,
      "discount": 0,
      "total": 9000,
      "status": "キャンセル",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "コンビニ決済",
      "created_at": "2026-04-19T11:30:00.000000+09:00",
      "id": "3cd66624-fb2b-5c44-80a3-4aec8e2fa639"
    },
    {
      "order_no": "SD-2026-0420-00146",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "FRN-006",
          "name": "飛騨 サイドテーブル ビーンズ",
          "price": 22000,
          "qty": 1
        }
      ],
      "subtotal": 22000,
      "shipping": 0,
      "discount": 0,
      "total": 22000,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-20T13:50:00.000000+09:00",
      "id": "beff917c-73f5-5114-9b45-0900d5adbbf5"
    },
    {
      "order_no": "SD-2026-0421-00147",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "CER-001",
          "name": "益子焼 飯碗 しのぎ",
          "price": 2200,
          "qty": 3
        },
        {
          "sku": "CER-005",
          "name": "備前焼 ぐい呑",
          "price": 5500,
          "qty": 1
        }
      ],
      "subtotal": 12100,
      "shipping": 600,
      "discount": 0,
      "total": 12700,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-21T10:15:00.000000+09:00",
      "id": "94385114-1abf-5e92-8165-692a53b6fc76"
    },
    {
      "order_no": "SD-2026-0422-00148",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "MET-003",
          "name": "南部鉄器 急須 丸型 0.5L",
          "price": 8800,
          "qty": 1
        }
      ],
      "subtotal": 8800,
      "shipping": 600,
      "discount": 0,
      "total": 9400,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "代金引換",
      "created_at": "2026-04-22T15:30:00.000000+09:00",
      "id": "e315906f-6e9a-56b2-9670-7d691eacf7d4"
    },
    {
      "order_no": "SD-2026-0423-00149",
      "user_id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "user_name": "佐藤 里香",
      "items": [
        {
          "sku": "WOD-001",
          "name": "秋田杉 曲げわっぱ 弁当箱 小判型",
          "price": 9900,
          "qty": 1
        },
        {
          "sku": "WOD-005",
          "name": "黒檀 箸 八角",
          "price": 2800,
          "qty": 1
        }
      ],
      "subtotal": 12700,
      "shipping": 600,
      "discount": 0,
      "total": 13300,
      "status": "処理中",
      "shipping_address": "〒321-4217 栃木県芳賀郡益子町益子4852",
      "payment_method": "クレジットカード",
      "created_at": "2026-04-23T08:00:00.000000+09:00",
      "id": "b1f68f52-ed63-543a-a778-198dae0897a1"
    }
  ],
  "coupons": [
    {
      "code": "SPRING-500",
      "discount_amount": 500,
      "active": true,
      "id": "4b1aafec-613e-5140-9d03-003a8fd09dd1"
    },
    {
      "code": "WELCOME-1000",
      "discount_amount": 1000,
      "active": true,
      "id": "f8882450-b159-57e1-895a-9d298a4b291b"
    }
  ],
  "profiles": [
    {
      "id": "4012a192-4124-415d-9147-d7fe56c9e84f",
      "email": "admin@shopdemo.com",
      "role": "admin",
      "name_jp": "管理者",
      "name_kana": "カンリシャ",
      "phone": "03-1234-5678",
      "birth_date": "1985-06-15",
      "postal_code": "100-0001",
      "address": "東京都千代田区千代田1-1"
    },
    {
      "id": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
      "email": "user@shopdemo.com",
      "role": "user",
      "name_jp": "佐藤 里香",
      "name_kana": "サトウ リカ",
      "phone": "090-9876-5432",
      "birth_date": "1994-03-22",
      "postal_code": "321-4217",
      "address": "栃木県芳賀郡益子町益子4852"
    }
  ],
  "adminId": "4012a192-4124-415d-9147-d7fe56c9e84f",
  "userId": "2eb7d4c0-fbf7-4c16-8161-8b30383a18ac",
  "password": "shopdemo2026"
} as const;
