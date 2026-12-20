// ポケモンフレンダ ミニ：出現ポケモンデータ（別ファイル管理）
// エクストレジャー3だん（3-3-001〜3-3-072）＋既存初期ポケモンを収録

window.POKEMON_DB = [
  // --- 既存・初期ポケモン ---
  {
    id: "eevee", name: "イーブイ", type: "ノーマル", typeColor: "#a8a29e",
    star: 2, speed: 3, maxHp: 120, allyMaxHp: 110, atk: 48, enemyAtk: 20,
    moveName: "たいあたり", enemyMove: "でんこうせっか", imageUrl: ""
  },
  {
    id: "wigglytuff", name: "プクリン", type: "フェアリー", typeColor: "#ec4899",
    star: 3, speed: 2, maxHp: 150, allyMaxHp: 135, atk: 58, enemyAtk: 24,
    moveName: "マジカルシャイン", enemyMove: "じゃれつく", imageUrl: ""
  },
  {
    id: "pikachu", name: "ピカチュウ", type: "でんき", typeColor: "#eab308",
    star: 4, speed: 4, maxHp: 165, allyMaxHp: 125, atk: 68, enemyAtk: 26,
    moveName: "10まんボルト", enemyMove: "かみなり", imageUrl: ""
  },
  {
    id: "charizard", name: "リザードン", type: "ほのお", typeColor: "#ef4444",
    star: 5, speed: 4, maxHp: 210, allyMaxHp: 150, atk: 88, enemyAtk: 34,
    moveName: "かえんほうしゃ", enemyMove: "だいもんじ", imageUrl: ""
  },
  {
    id: "dragonite", name: "カイリュー", type: "ドラゴン", typeColor: "#6366f1",
    star: 5, speed: 3, maxHp: 225, allyMaxHp: 160, atk: 92, enemyAtk: 36,
    moveName: "りゅうせいぐん", enemyMove: "げきりん", imageUrl: ""
  },

  // --- エクストレジャー3だん：スーパートレジャー（★5） ---
  { id: "xt3_001", name: "ムゲンダイナ", type: "どく", typeColor: "#9333ea", star: 5, speed: 5, maxHp: 235, allyMaxHp: 165, atk: 95, enemyAtk: 38, moveName: "ダイマックスほう", enemyMove: "クロスチョップ", imageUrl: "" },
  { id: "xt3_002", name: "カビゴン", type: "ノーマル", typeColor: "#a8a29e", star: 5, speed: 1, maxHp: 245, allyMaxHp: 175, atk: 86, enemyAtk: 34, moveName: "ギガインパクト", enemyMove: "のしかかり", imageUrl: "" },
  { id: "xt3_003", name: "バドレックス(白)", type: "こおり", typeColor: "#38bdf8", star: 5, speed: 3, maxHp: 230, allyMaxHp: 160, atk: 94, enemyAtk: 37, moveName: "ブリザードランス", enemyMove: "れいとうビーム", imageUrl: "" },
  { id: "xt3_004", name: "バドレックス(黒)", type: "ゴースト", typeColor: "#6d28d9", star: 5, speed: 5, maxHp: 225, allyMaxHp: 155, atk: 96, enemyAtk: 38, moveName: "アストラルビット", enemyMove: "シャドーボール", imageUrl: "" },
  { id: "xt3_005", name: "ジュカイン", type: "くさ", typeColor: "#22c55e", star: 5, speed: 5, maxHp: 205, allyMaxHp: 145, atk: 88, enemyAtk: 34, moveName: "リーフストーム", enemyMove: "リーフブレード", imageUrl: "" },
  { id: "xt3_006", name: "バシャーモ", type: "ほのお", typeColor: "#ef4444", star: 5, speed: 4, maxHp: 210, allyMaxHp: 150, atk: 90, enemyAtk: 35, moveName: "ブレイズキック", enemyMove: "フレアドライブ", imageUrl: "" },
  { id: "xt3_007", name: "ラグラージ", type: "みず", typeColor: "#3b82f6", star: 5, speed: 3, maxHp: 220, allyMaxHp: 155, atk: 89, enemyAtk: 34, moveName: "ハイドロカノン", enemyMove: "だくりゅう", imageUrl: "" },
  { id: "xt3_008", name: "レシラム", type: "ドラゴン", typeColor: "#6366f1", star: 5, speed: 4, maxHp: 230, allyMaxHp: 160, atk: 94, enemyAtk: 37, moveName: "あおいほのお", enemyMove: "りゅうせいぐん", imageUrl: "" },
  { id: "xt3_009", name: "ゼクロム", type: "でんき", typeColor: "#eab308", star: 5, speed: 4, maxHp: 230, allyMaxHp: 160, atk: 94, enemyAtk: 37, moveName: "らいげき", enemyMove: "クロスサンダー", imageUrl: "" },
  { id: "mew", name: "ミュウ", type: "エスパー", typeColor: "#a855f7", star: 5, speed: 5, maxHp: 195, allyMaxHp: 140, atk: 84, enemyAtk: 32, moveName: "サイコキネシス", enemyMove: "サイコウェーブ", imageUrl: "" },

  // --- エクストレジャー3だん：トレジャー（★4） ---
  { id: "xt3_011", name: "ゴリランダー", type: "くさ", typeColor: "#22c55e", star: 4, speed: 3, maxHp: 175, allyMaxHp: 135, atk: 72, enemyAtk: 28, moveName: "ドラムアタック", enemyMove: "ウッドハンマー", imageUrl: "" },
  { id: "xt3_012", name: "エースバーン", type: "ほのお", typeColor: "#ef4444", star: 4, speed: 5, maxHp: 165, allyMaxHp: 125, atk: 74, enemyAtk: 29, moveName: "かえんボール", enemyMove: "ニトロチャージ", imageUrl: "" },
  { id: "xt3_013", name: "インテレオン", type: "みず", typeColor: "#3b82f6", star: 4, speed: 5, maxHp: 160, allyMaxHp: 120, atk: 74, enemyAtk: 29, moveName: "ねらいうち", enemyMove: "なみのり", imageUrl: "" },
  { id: "xt3_014", name: "フーディン", type: "エスパー", typeColor: "#a855f7", star: 4, speed: 5, maxHp: 155, allyMaxHp: 118, atk: 76, enemyAtk: 29, moveName: "サイコキネシス", enemyMove: "サイコショック", imageUrl: "" },
  { id: "xt3_015", name: "オニゴーリ", type: "こおり", typeColor: "#38bdf8", star: 4, speed: 3, maxHp: 170, allyMaxHp: 130, atk: 68, enemyAtk: 27, moveName: "ふぶき", enemyMove: "こおりのきば", imageUrl: "" },
  { id: "xt3_016", name: "ユキメノコ", type: "こおり", typeColor: "#38bdf8", star: 4, speed: 4, maxHp: 160, allyMaxHp: 122, atk: 70, enemyAtk: 27, moveName: "れいとうビーム", enemyMove: "あやしいかぜ", imageUrl: "" },
  { id: "xt3_017", name: "シャリタツ", type: "ドラゴン", typeColor: "#6366f1", star: 4, speed: 3, maxHp: 162, allyMaxHp: 125, atk: 71, enemyAtk: 27, moveName: "りゅうのはどう", enemyMove: "だくりゅう", imageUrl: "" },
  { id: "xt3_018", name: "ヨノワール", type: "ゴースト", typeColor: "#6d28d9", star: 4, speed: 2, maxHp: 175, allyMaxHp: 138, atk: 70, enemyAtk: 28, moveName: "シャドーパンチ", enemyMove: "たたりめ", imageUrl: "" },
  { id: "xt3_019", name: "ルガルガン", type: "いわ", typeColor: "#b45309", star: 4, speed: 4, maxHp: 165, allyMaxHp: 126, atk: 72, enemyAtk: 28, moveName: "ストーンエッジ", enemyMove: "アクセルロック", imageUrl: "" },
  { id: "xt3_020", name: "エルレイド", type: "かくとう", typeColor: "#dc2626", star: 4, speed: 4, maxHp: 168, allyMaxHp: 128, atk: 75, enemyAtk: 29, moveName: "インファイト", enemyMove: "サイコカッター", imageUrl: "" },
  { id: "xt3_021", name: "バクガメス", type: "ほのお", typeColor: "#ef4444", star: 4, speed: 2, maxHp: 178, allyMaxHp: 136, atk: 70, enemyAtk: 28, moveName: "トラップシェル", enemyMove: "かえんほうしゃ", imageUrl: "" },
  { id: "xt3_022", name: "ドレディア", type: "くさ", typeColor: "#22c55e", star: 4, speed: 4, maxHp: 165, allyMaxHp: 126, atk: 71, enemyAtk: 27, moveName: "はなびらのまい", enemyMove: "エナジーボール", imageUrl: "" },
  { id: "xt3_023", name: "ブロスター", type: "みず", typeColor: "#3b82f6", star: 4, speed: 2, maxHp: 172, allyMaxHp: 132, atk: 73, enemyAtk: 28, moveName: "みずのはどう", enemyMove: "りゅうのはどう", imageUrl: "" },
  { id: "xt3_024", name: "クレセリア", type: "エスパー", typeColor: "#a855f7", star: 4, speed: 4, maxHp: 185, allyMaxHp: 145, atk: 69, enemyAtk: 27, moveName: "ムーンフォース", enemyMove: "サイコキネシス", imageUrl: "" },
  { id: "xt3_025", name: "ギギギアル", type: "はがね", typeColor: "#64748b", star: 4, speed: 3, maxHp: 172, allyMaxHp: 132, atk: 72, enemyAtk: 28, moveName: "ギアソーサー", enemyMove: "ラスターカノン", imageUrl: "" },

  // --- エクストレジャー3だん：★2・★3ポケモン ---
  { id: "xt3_026", name: "キモリ", type: "くさ", typeColor: "#22c55e", star: 2, speed: 3, maxHp: 115, allyMaxHp: 105, atk: 46, enemyAtk: 18, moveName: "すいとる", enemyMove: "メガドレイン", imageUrl: "" },
  { id: "xt3_027", name: "ジュプトル", type: "くさ", typeColor: "#22c55e", star: 3, speed: 4, maxHp: 140, allyMaxHp: 122, atk: 58, enemyAtk: 23, moveName: "リーフブレード", enemyMove: "エナジーボール", imageUrl: "" },
  { id: "xt3_029", name: "アチャモ", type: "ほのお", typeColor: "#ef4444", star: 2, speed: 3, maxHp: 115, allyMaxHp: 105, atk: 47, enemyAtk: 18, moveName: "ひのこ", enemyMove: "ニトロチャージ", imageUrl: "" },
  { id: "xt3_030", name: "ワカシャモ", type: "ほのお", typeColor: "#ef4444", star: 3, speed: 3, maxHp: 142, allyMaxHp: 124, atk: 59, enemyAtk: 23, moveName: "かえんぐるま", enemyMove: "にどげり", imageUrl: "" },
  { id: "xt3_032", name: "ミズゴロウ", type: "みず", typeColor: "#3b82f6", star: 2, speed: 2, maxHp: 120, allyMaxHp: 110, atk: 46, enemyAtk: 18, moveName: "みずでっぽう", enemyMove: "マッドショット", imageUrl: "" },
  { id: "xt3_033", name: "ヌマクロー", type: "みず", typeColor: "#3b82f6", star: 3, speed: 2, maxHp: 145, allyMaxHp: 126, atk: 58, enemyAtk: 23, moveName: "どろばくだん", enemyMove: "なみのり", imageUrl: "" },
  { id: "xt3_035", name: "ケーシィ", type: "エスパー", typeColor: "#a855f7", star: 2, speed: 4, maxHp: 110, allyMaxHp: 100, atk: 48, enemyAtk: 19, moveName: "ねんりき", enemyMove: "サイケこうせん", imageUrl: "" },
  { id: "xt3_036", name: "ユンゲラー", type: "エスパー", typeColor: "#a855f7", star: 3, speed: 4, maxHp: 138, allyMaxHp: 120, atk: 60, enemyAtk: 24, moveName: "サイコビーム", enemyMove: "サイコショック", imageUrl: "" },
  { id: "xt3_038", name: "ユキワラシ", type: "こおり", typeColor: "#38bdf8", star: 2, speed: 2, maxHp: 118, allyMaxHp: 108, atk: 45, enemyAtk: 18, moveName: "こなゆき", enemyMove: "こごえるかぜ", imageUrl: "" },
  { id: "xt3_042", name: "ヨマワル", type: "ゴースト", typeColor: "#6d28d9", star: 2, speed: 2, maxHp: 118, allyMaxHp: 108, atk: 45, enemyAtk: 18, moveName: "おどろかす", enemyMove: "ナイトヘッド", imageUrl: "" },
  { id: "xt3_043", name: "サマヨール", type: "ゴースト", typeColor: "#6d28d9", star: 3, speed: 1, maxHp: 150, allyMaxHp: 130, atk: 56, enemyAtk: 22, moveName: "シャドーパンチ", enemyMove: "たたりめ", imageUrl: "" },
  { id: "xt3_045", name: "イワンコ", type: "いわ", typeColor: "#b45309", star: 2, speed: 3, maxHp: 116, allyMaxHp: 106, atk: 47, enemyAtk: 18, moveName: "いわおとし", enemyMove: "かみつく", imageUrl: "" },
  { id: "xt3_047", name: "ラルトス", type: "フェアリー", typeColor: "#ec4899", star: 2, speed: 2, maxHp: 112, allyMaxHp: 102, atk: 45, enemyAtk: 18, moveName: "チャームボイス", enemyMove: "ねんりき", imageUrl: "" },
  { id: "xt3_048", name: "キルリア", type: "フェアリー", typeColor: "#ec4899", star: 3, speed: 3, maxHp: 136, allyMaxHp: 118, atk: 56, enemyAtk: 22, moveName: "ドレインキッス", enemyMove: "サイコビーム", imageUrl: "" },
  { id: "xt3_049", name: "サーナイト", type: "フェアリー", typeColor: "#ec4899", star: 3, speed: 4, maxHp: 152, allyMaxHp: 132, atk: 62, enemyAtk: 24, moveName: "ムーンフォース", enemyMove: "サイコキネシス", imageUrl: "" },
  { id: "xt3_052", name: "チュリネ", type: "くさ", typeColor: "#22c55e", star: 2, speed: 2, maxHp: 114, allyMaxHp: 104, atk: 44, enemyAtk: 18, moveName: "すいとる", enemyMove: "マジカルリーフ", imageUrl: "" },
  { id: "xt3_054", name: "ウデッポウ", type: "みず", typeColor: "#3b82f6", star: 2, speed: 2, maxHp: 116, allyMaxHp: 106, atk: 46, enemyAtk: 18, moveName: "みずでっぽう", enemyMove: "クラブハンマー", imageUrl: "" },
  { id: "xt3_056", name: "ギアル", type: "はがね", typeColor: "#64748b", star: 2, speed: 2, maxHp: 118, allyMaxHp: 108, atk: 45, enemyAtk: 18, moveName: "でんきショック", enemyMove: "ギアソーサー", imageUrl: "" },
  { id: "xt3_057", name: "ギギアル", type: "はがね", typeColor: "#64748b", star: 3, speed: 3, maxHp: 144, allyMaxHp: 125, atk: 57, enemyAtk: 22, moveName: "ラスターカノン", enemyMove: "ほうでん", imageUrl: "" },
  { id: "xt3_059", name: "ガラルヤドン", type: "エスパー", typeColor: "#a855f7", star: 2, speed: 1, maxHp: 125, allyMaxHp: 114, atk: 45, enemyAtk: 18, moveName: "ねんりき", enemyMove: "ようかいえき", imageUrl: "" },
  { id: "xt3_060", name: "ガラルヤドラン", type: "どく", typeColor: "#9333ea", star: 3, speed: 2, maxHp: 152, allyMaxHp: 132, atk: 60, enemyAtk: 23, moveName: "シェルアームズ", enemyMove: "サイコキネシス", imageUrl: "" },
  { id: "xt3_061", name: "ガラルヤドキング", type: "どく", typeColor: "#9333ea", star: 3, speed: 2, maxHp: 154, allyMaxHp: 134, atk: 61, enemyAtk: 24, moveName: "ぶきみなじゅもん", enemyMove: "ヘドロウェーブ", imageUrl: "" },
  { id: "xt3_062", name: "ウソハチ", type: "いわ", typeColor: "#b45309", star: 2, speed: 1, maxHp: 118, allyMaxHp: 108, atk: 45, enemyAtk: 18, moveName: "いわおとし", enemyMove: "だましうち", imageUrl: "" },
  { id: "xt3_063", name: "ウソッキー", type: "いわ", typeColor: "#b45309", star: 3, speed: 2, maxHp: 148, allyMaxHp: 128, atk: 59, enemyAtk: 23, moveName: "いわなだれ", enemyMove: "ウッドハンマー", imageUrl: "" },
  { id: "xt3_064", name: "ミツハニー", type: "むし", typeColor: "#84cc16", star: 2, speed: 3, maxHp: 112, allyMaxHp: 102, atk: 44, enemyAtk: 17, moveName: "かぜおこし", enemyMove: "むしくい", imageUrl: "" },
  { id: "xt3_065", name: "ビークイン", type: "むし", typeColor: "#84cc16", star: 3, speed: 2, maxHp: 146, allyMaxHp: 126, atk: 58, enemyAtk: 23, moveName: "こうげきしれい", enemyMove: "エアスラッシュ", imageUrl: "" },
  { id: "xt3_066", name: "ヤトウモリ", type: "どく", typeColor: "#9333ea", star: 2, speed: 4, maxHp: 112, allyMaxHp: 102, atk: 47, enemyAtk: 18, moveName: "ひのこ", enemyMove: "ベノムショック", imageUrl: "" },
  { id: "xt3_067", name: "エンニュート", type: "どく", typeColor: "#9333ea", star: 3, speed: 5, maxHp: 142, allyMaxHp: 122, atk: 62, enemyAtk: 24, moveName: "ヘドロウェーブ", enemyMove: "かえんほうしゃ", imageUrl: "" },
  { id: "xt3_068", name: "トゲデマル", type: "でんき", typeColor: "#eab308", star: 3, speed: 4, maxHp: 138, allyMaxHp: 120, atk: 59, enemyAtk: 23, moveName: "びりびりちくちく", enemyMove: "アイアンヘッド", imageUrl: "" },
  { id: "xt3_069", name: "パッチルドン", type: "でんき", typeColor: "#eab308", star: 3, speed: 3, maxHp: 150, allyMaxHp: 130, atk: 60, enemyAtk: 23, moveName: "でんげきくちばし", enemyMove: "れいとうビーム", imageUrl: "" },
  { id: "xt3_070", name: "ウオチルドン", type: "みず", typeColor: "#3b82f6", star: 3, speed: 3, maxHp: 150, allyMaxHp: 130, atk: 60, enemyAtk: 23, moveName: "エラがみ", enemyMove: "ふぶき", imageUrl: "" },
  { id: "xt3_071", name: "ラプラス", type: "みず", typeColor: "#3b82f6", star: 3, speed: 3, maxHp: 156, allyMaxHp: 136, atk: 60, enemyAtk: 23, moveName: "なみのり", enemyMove: "れいとうビーム", imageUrl: "" },
  { id: "xt3_072", name: "オノノクス", type: "ドラゴン", typeColor: "#6366f1", star: 3, speed: 4, maxHp: 148, allyMaxHp: 128, atk: 64, enemyAtk: 25, moveName: "げきりん", enemyMove: "ドラゴンクロー", imageUrl: "" }
];
