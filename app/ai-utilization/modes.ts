export const modes = [
  {
    "id": "A",
    "name": "汎用AIアシスタント型",
    "verb": "GENERATE",
    "english": "A — AI Assistant",
    "tag": "AIに作ってもらう。",
    "intro": [
      "人がAIと直接対話し、指示や相談を通じて、さまざまな成果物を生み出す利用形態です。",
      "文章や画像、動画、データ分析など、特定の業務システムに限定されず、幅広い目的でAIを活用できます。"
    ],
    "caption": "人とAIの対話を起点として、成果物が生成される。"
  },
  {
    "id": "B",
    "name": "AI組み込み型",
    "verb": "ASSIST",
    "english": "B — Embedded AI",
    "tag": "AIに手伝ってもらう。",
    "intro": [
      "業務システムにAIが組み込まれ、人がそのシステムを利用する中で、AIが業務や作業を支援する利用形態です。",
      "会計、人事労務、給与計算、顧客管理など、それぞれの業務に特化したAI機能を利用することで、作業効率や業務品質の向上を図ります。"
    ],
    "caption": "業務システムを利用する人を、組み込まれたAIが支援する。"
  },
  {
    "id": "C",
    "name": "AI業務協働型",
    "verb": "EXECUTE",
    "english": "C — AI Task Collaboration",
    "tag": "AIに仕事を任せる。",
    "intro": [
      "人とAIが業務上の役割を分担し、AIが外部の業務システムやツールを操作することで、人に代わって業務を遂行する利用形態です。",
      "人が業務システムを直接操作するのではなく、AIに業務を委任し、AIが必要なシステムを利用して成果を生み出します。"
    ],
    "caption": "AIが必要な業務システムを操作し、一連の業務を遂行する。"
  }
] as const;

export type Mode = (typeof modes)[number];
