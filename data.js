// data.js
window.GAME_DATA = {
  gameTitle: "系統介紹（首頁）",
  gameSubtitle: "可愛 RPG 風格｜入口總覽",
  resetTime: "每日 06:00",

  // 首頁入口（你剛剛新增的）
  menus: [
    { key:"server",    title:"伺服器設定",   ico:"🖥️", desc:"頻道/延遲/規則" },
    { key:"engrave",   title:"武器刻印系統", ico:"🪧", desc:"刻印/屬性/材料" },
    { key:"armor",     title:"防具品級",     ico:"🛡️", desc:"品級/強化/套裝" },
    { key:"pet",       title:"寵物介紹",     ico:"🐾", desc:"獲得/培養/技能" },
    { key:"petTitle",  title:"寵物稱號",     ico:"🏷️", desc:"稱號/加成/解鎖" },
    { key:"battlePet", title:"戰鬥寵物",     ico:"🐲", desc:"出戰/羈絆/配置" },
    { key:"fashionUp", title:"時裝強化",     ico:"👗", desc:"外觀/強化/加成" },
    { key:"accessory", title:"飾品介紹",     ico:"💍", desc:"項鍊/戒指/套用" },
    { key:"parts",     title:"配件介紹",     ico:"⚙️", desc:"配件/詞條/洗鍊" },
    { key:"offhand",   title:"副手介紹",     ico:"🧿", desc:"副手/技能/升階" },
    { key:"aura",      title:"光環介紹",     ico:"✨", desc:"光環/效果/取得" },
  ],

  // 副本資料
  dungeons: [
    {
      name:"神域（簡單）", level:150, fame:20,000, daily:1, icon:"🌤️",
      loot:["坦柏特／炙卡爾系列裝備", "札德奇爾／薩奇爾系列武器"]
    },
    {
      name:"神域（困難）", level:180, fame:50,000, daily:1, icon:"🔥",
      loot:["坦柏特／炙卡爾"]
    },
    {
      name:"賢者之塔", level:150, fame:200,000, daily:1, icon:"🏰",
      loot:["坦柏特／炙卡爾系列裝備", "札德奇爾／薩奇爾系列武器"]
    },
    {
      name:"廢棄下水道", level:252, fame:500,000, daily:1, icon:"🕳️",
      loot:["拉格艾爾系列武器／裝備"]
    },
    {
      name:"艾希頓迷宮", level:272, fame:2,000,000, daily:1, icon:"🧩",
      loot:["艾希頓系列武器／裝備"]
    },
    {
      name:"賢者 Anthor", level:285, fame:5,000,000, daily:1, icon:"🧙",
      loot:["純白／渾沌系列武器／裝備"]
    },
    {
      name:"權力大殿", level:301, fame:20,000,000, daily:1, icon:"👑",
      loot:["真・拉麥爾系列武器／裝備"]
    },
    {
      name:"博馬火藥庫", level:311, fame:50,000,000, daily:1, icon:"🧨",
      loot:["龍之獄炎系列武器／裝備"]
    },
  ],

  // 掉落規則文字（公告用）
  dropNotes: {
    mainDrop: [
      "副本主要掉落為：封印的防具、解封捲軸",
      "掉落的防具為封印狀態，需與掉落的解封捲軸一同使用才能解開"
    ],
    rules: [
      "每次擊敗 BOSS 怪物固定掉落 4 個寶箱",
      "所有概率均為獨立觸發，多次挑戰不會累積機率",
      "特殊掉落與常規掉落可同時獲得"
    ],
    guaranteed: ["4 個寶箱", "1 個 Boss 靈魂"],
    chance: ["銅/銀/金寶箱", "「BOSS」刻印石"]
  },

  // 掉落機率表
  dropTable: [
    { type:"常規掉落 1", item:"銅寶箱", chance:"60.0%", reward:"基礎獎勵" },
    { type:"常規掉落 2", item:"銀寶箱", chance:"20.0%", reward:"中級獎勵" },
    { type:"常規掉落 3", item:"金寶箱", chance:"9.4%", reward:"高級獎勵" },
    { type:"特殊掉落 1", item:"「各種 BOSS 專屬」※刻印石※", chance:"0.6%", reward:"稀有獎勵" },
    { type:"特殊掉落 2", item:"各級 Boss 靈魂", chance:"100%", reward:"基礎獎勵" },
  ]
};
