export interface ServiceItem {
  title: string;
  description: string;
}

export interface Service {
  title: string;
  subtitle: string;
  icon: string;
  image?: string;
  items: ServiceItem[];
}

export const companyInfo = {
  name: '有限会社シード',
  nameEn: 'SEED Co., Ltd.',
  founded: '1987年11月6日',
  capital: '3,000千円',
  employees: 3,
  ceo: '久保　好孝',
  director: '嶋中　聡',
  address: {
    postal: '〒674-0058',
    full: '兵庫県明石市大久保町駅前1-5-6 アルファⅡ大久保3F',
  },
  contact: {
    tel: '078-934-4744',
    fax: '078-934-4743',
  },
  business: 'コンピュータ・ソフトウェアのシステム開発と設計及び作成',
};

export const services: Service[] = [
  {
    title: 'ITのプロが業務の悩みを解決します',
    subtitle: '業務の様々な悩みを解決する価値のあるシステムを企画・提案します',
    icon: 'ClipboardList',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    items: [
      {
        title: '業務を効率化したいけど何から始めればいいかわからない',
        description: '現場のヒアリングを通じて、システム化すべきポイントを明確化します'
      },
      {
        title: 'Excelや紙での管理に限界を感じている',
        description: '現在の運用を分析し、最適なデジタル化を提案します'
      },
      {
        title: '新しい事業を始めるのでシステムを一から構築したい',
        description: '要件定義、設計、開発、運用まで一貫してお任せください'
      },
    ]
  },
  {
    title: '構築済のシステムもお任せください',
    subtitle: '様々なシステム開発に携わった経験からどんなシステムにも対応します',
    icon: 'Code',
    // image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    items: [
      {
        title: '今使っているシステムを新しくしたい',
        description: '既存システムを調査し、新システムへのスムーズな移行をサポートします'
      },
      {
        title: '使用している言語や環境が古く、扱える技術者が見つからない',
        description: 'COBOL、VB6などのレガシーな技術から最新の技術まで対応します'
      },
      {
        title: 'システム管理の後継者が不在で困っている',
        description: '引き継ぎや再構築を含め、安心して使い続けられる環境を整えます'
      },
    ]
  },
  {
    title: '運用・保守サポート',
    subtitle: 'システムのライフサイクル全体を通じた安定稼働を支援します',
    icon: 'Settings',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    items: [
      {
        title: 'リリース後の運用が不安',
        description: '継続的なシステム監視と、障害発生時の迅速な一次対応で安心を提供します'
      },
      {
        title: 'セキュリティ対応が追いつかない',
        description: '定期的なセキュリティパッチ適用とバージョンアップ対応を実施します'
      },
      {
        title: '長期的なサポートがほしい',
        description: '運用ドキュメント整備、パフォーマンスチューニング、改善提案で長期パートナーとして支援します'
      }
    ]
  },
];


export const technologies = [
  {
    category: 'プログラミング言語',
    items: ['C/C++', 'Visual Basic', 'FORTRAN', 'COBOL', 'Assembly'],
  },
  {
    category: 'WEB技術',
    items: ['HTML/CSS', 'JavaScript', 'JAVA', 'JSP'],
  },
  {
    category: '組込み技術',
    items: ['Intel系アセンブラ', 'Motorola系アセンブラ', 'DSP'],
  },
  {
    category: '通信技術',
    items: ['TCP/IP', 'CSMA', '衛星通信プロトコル'],
  },
];

export const partners = [
  {
    name: '三菱特機システム株式会社',
    url: 'http://www.melos.co.jp/',
    description:
      '航空宇宙分野の先端エレクトロニクスの技術集団。人工衛星、航空機搭載エレクトロニクス機器、レーダシステム等の開発・製造。',
  },
  {
    name: '三菱スペースソフトウェア株式会社',
    url: 'http://www.mss.co.jp/',
    description:
      '最先端の情報通信技術及びソフトウェア技術を駆使し、システム・ソリューション、システム・インテグレーションサービスを提供。',
  },
  {
    name: '三菱マイコン機器ソフトウェア株式会社',
    url: 'http://www.mms.co.jp/',
    description:
      '情報通信と画像映像の技術を柱とし、衛星通信、レーダ・電波応用など幅広い分野でソフトウェア・ハードウェアの開発設計を実施。',
  },
];

export const clients = [
  '三菱電機株式会社',
  '三菱マイコン機器ソフトウェア株式会社',
  '三菱特機システム株式会社',
  '宇宙通信株式会社',
  '三菱重工株式会社',
  '川崎重工株式会社',
  'グローリ機器株式会社',
  '上島珈琲株式会社',
  'アドバンステクノロジー株式会社',
];

export const achievements = [
  {
    client: '三菱電機株式会社',
    projects: [
      { name: 'DX3000', detail: 'MAD, SWO, OMC' },
      { name: 'FC3000', detail: 'FMP(Main, OMC Proc), OMC' },
      { name: 'DX5000', detail: 'MCP, SWO, OMC (Windows版)' },
      {
        name: 'DX7000',
        detail: 'ローダ, MCPU(Main, CCT Proc), SWO, OMC, 通信処理ライブラリ',
      },
      { name: 'J-MASTER', detail: '基地局シミュレータ' },
      { name: 'ATM-VVTE', detail: 'ローダ, MCPU, OMC, 通信処理ライブラリ' },
      { name: 'ATM-VAME', detail: 'ローダ, MCPU, OMC, 通信処理ライブラリ' },
    ],
  },
  {
    client: '三菱マイコン機器ソフトウェア株式会社',
    projects: [
      { name: 'SL-A/I SV系', detail: 'ソフトウェア' },
      { name: 'SL-A/I 52M', detail: 'ソフトウェア' },
      { name: 'DICS', detail: '前面パネル制御機能' },
      { name: 'PBX', detail: 'TRF-AP/CMD, ZON-AP/CMD' },
      { name: '公共ディジタルMCA', detail: '装置管理タスク, システム情報管理タスク' },
      { name: '次期交換機', detail: '装置管理機能' },
    ],
  },
  {
    client: '三菱特機システム株式会社',
    projects: [
      { name: '各局向けシステム', detail: 'コントロール、ユニット' },
      { name: '各局向けデコーダ', detail: 'コントロール、ユニット' },
      { name: '衛星通信機器', detail: '制御ユニット各種' },
    ],
  },
  {
    client: '三菱重工株式会社（高砂製作所）',
    projects: [{ name: 'タービン振動計測システム', detail: '' }],
  },
  {
    client: '川崎重工株式会社',
    projects: [{ name: 'ロボット通信機能', detail: '' }],
  },
  {
    client: 'グローリ機器株式会社',
    projects: [
      { name: 'たばこ自動販売機', detail: 'サブ基盤' },
      { name: '基盤チェッカー', detail: '' },
    ],
  },
  {
    client: 'アドバンステクノロジー株式会社',
    projects: [
      { name: '物流システム', detail: 'サーバ側アプレット' },
      { name: '人事考課システム', detail: 'サーバ側アプレット' },
      { name: '石綿被害救済制度支援システム', detail: 'クライアント側アプリ' },
    ],
  },
];
