window.FINDER_DATA = {
 "recorders": {
  "items": [
   {
    "id": "plaud-note",
    "name": "Plaud Note",
    "url": "https://px.a8.net/svt/ejp?a8mat=4BJ328+5OT76Y+5J4W+5YZ76",
    "aff": true,
    "tags": [
     "カード型",
     "通話録音対応",
     "無料 月300分"
    ],
    "summary": "薄さ2.99mm・約30gのカード型。スマホ背面に付けて通話も対面も録れる二刀流で、無料枠は月300分。価格は公式ストアで22,000円（通常27,500円からの割引表示）でした。",
    "attrs": {
     "form": "card",
     "call": true,
     "freeMin": 300,
     "unlimited": false,
     "langs": 112,
     "price": 22000
    }
   },
   {
    "id": "plaud-notepin-s",
    "name": "Plaud NotePin S",
    "url": "https://px.a8.net/svt/ejp?a8mat=4BJ328+5OT76Y+5J4W+5YRHE",
    "aff": true,
    "tags": [
     "ウェアラブル",
     "対面専用",
     "無料 月300分"
    ],
    "summary": "17.4gを身に着けるウェアラブル型。クリップやストラップなど4通りの装着ができ、通話録音には対応しません。公式価格28,600円、無料枠は月300分です。",
    "attrs": {
     "form": "wearable",
     "call": false,
     "freeMin": 300,
     "unlimited": false,
     "langs": 112,
     "price": 28600
    }
   },
   {
    "id": "plaud-notepin",
    "name": "Plaud NotePin",
    "url": "https://jp.plaud.ai/products/notepin",
    "tags": [
     "ウェアラブル",
     "対面専用",
     "公式ストア在庫切れ（確認日時点）"
    ],
    "summary": "NotePin Sの前身にあたるピン型。公式価格27,500円ですが、確認日時点で公式ストアは在庫切れ表示でした。買うなら現行のNotePin Sが現実的な選択肢です。",
    "attrs": {
     "form": "wearable",
     "call": false,
     "freeMin": 300,
     "unlimited": false,
     "langs": 112,
     "price": 27500
    }
   },
   {
    "id": "notta-memo",
    "name": "Notta Memo",
    "url": "https://shop.notta.ai/ja-jp/products/notta-memo-jp",
    "tags": [
     "カード型",
     "通話録音対応",
     "無料 月600分"
    ],
    "summary": "スマホに装着するカード型。買うと付くハードウェアプランで毎月600分まで無料で文字起こしでき、公式ストア価格は19,800円。58言語対応と公表されています。",
    "attrs": {
     "form": "card",
     "call": true,
     "freeMin": 600,
     "unlimited": false,
     "langs": 58,
     "price": 19800
    }
   },
   {
    "id": "comu-note-pro",
    "name": "Comu Note Pro（Comulytic Note Pro）",
    "url": "https://jp.comu.com/",
    "tags": [
     "カード型",
     "通話録音対応",
     "Starterで文字起こし無制限"
    ],
    "summary": "本体付属のStarterで、リアルタイム文字起こしと基本要約が無制限に使える設計。公式ストア価格は23,000円（通常27,000円からの割引表示）でした。",
    "attrs": {
     "form": "card",
     "call": true,
     "freeMin": 99999,
     "unlimited": true,
     "langs": null,
     "price": 23000
    }
   },
   {
    "id": "rimo-recorder",
    "name": "Rimo Recorder",
    "url": "https://store.rimo.app/",
    "tags": [
     "カード型",
     "通話録音対応",
     "プロプラン3か月込み"
    ],
    "summary": "2026年12月発売の国内ブランド。16,800円にプロプラン3か月分が含まれますが、4か月目から月4,950円へ自動移行する点は先に知っておくべき条件です。",
    "attrs": {
     "form": "card",
     "call": true,
     "freeMin": null,
     "unlimited": false,
     "langs": 60,
     "price": 16800
    }
   },
   {
    "id": "automemo-s",
    "name": "AutoMemo S（オートメモ S）",
    "url": "https://px.a8.net/svt/ejp?a8mat=4BJ328+5URJ8Q+46SM+6HU7M",
    "aff": true,
    "tags": [
     "画面つき専用端末",
     "無料 月1時間",
     "72言語"
    ],
    "summary": "2.83インチのタッチ画面で、起こした文字を本体で読める専用端末。公式価格19,800円。無料のお試しは月1時間で、本格利用は月1,480円のプレミアムが前提になります。",
    "attrs": {
     "form": "screen",
     "call": null,
     "freeMin": 60,
     "unlimited": false,
     "langs": 72,
     "price": 19800
    }
   },
   {
    "id": "notta-service",
    "name": "Notta（サービス型・専用端末なし）",
    "url": "https://www.notta.ai/",
    "tags": [
     "アプリ／Web型",
     "端末代なし",
     "無料 月120分"
    ],
    "summary": "端末を買わず、スマホやPCの録音から始めるサービス型。無料は月120分、プレミアムは年14,220円で月1,800分。まず試したい人の入口として比較表に入れています。",
    "attrs": {
     "form": "app",
     "call": null,
     "freeMin": 120,
     "unlimited": false,
     "langs": null,
     "price": 0
    }
   }
  ],
  "questions": [
   {
    "id": "form",
    "label": "Q1. どんな形で録りたいですか？",
    "options": [
     {
      "value": "card",
      "label": "カード型（机に置く／スマホに付ける）",
      "rule": {
       "type": "eq",
       "attr": "form",
       "value": "card",
       "attrLabel": "録音形態"
      }
     },
     {
      "value": "wearable",
      "label": "身に着けるウェアラブル型",
      "rule": {
       "type": "eq",
       "attr": "form",
       "value": "wearable",
       "attrLabel": "録音形態"
      }
     },
     {
      "value": "screen",
      "label": "画面つきの専用端末",
      "rule": {
       "type": "eq",
       "attr": "form",
       "value": "screen",
       "attrLabel": "録音形態"
      }
     },
     {
      "value": "app",
      "label": "端末は買わずアプリ／Webで",
      "rule": {
       "type": "eq",
       "attr": "form",
       "value": "app",
       "attrLabel": "録音形態"
      }
     }
    ]
   },
   {
    "id": "call",
    "label": "Q2. 電話・通話の録音は必要ですか？",
    "note": "通話録音の可否は機種ではっきり分かれます。未確認の機種は落とさず、要確認バッジ付きで残します。",
    "options": [
     {
      "value": "need",
      "label": "通話も録りたい",
      "rule": {
       "type": "notFalse",
       "attr": "call",
       "attrLabel": "通話録音"
      }
     },
     {
      "value": "no",
      "label": "対面の会話だけでよい",
      "rule": {
       "type": "any"
      }
     }
    ]
   },
   {
    "id": "cost",
    "label": "Q3. 文字起こしの費用はどう考えますか？",
    "options": [
     {
      "value": "free600",
      "label": "無料枠だけで回したい（月600分以上）",
      "rule": {
       "type": "gte",
       "attr": "freeMin",
       "min": 600,
       "attrLabel": "無料の文字起こし枠"
      }
     },
     {
      "value": "paid",
      "label": "月額を払ってもよい",
      "rule": {
       "type": "any"
      }
     }
    ]
   },
   {
    "id": "lang",
    "label": "Q4. 外国語の会議はありますか？",
    "options": [
     {
      "value": "multi",
      "label": "多言語対応を重視（70言語以上）",
      "rule": {
       "type": "gte",
       "attr": "langs",
       "min": 70,
       "attrLabel": "対応言語数"
      }
     },
     {
      "value": "ja",
      "label": "ほぼ日本語だけ",
      "rule": {
       "type": "any"
      }
     }
    ]
   }
  ]
 }
};
