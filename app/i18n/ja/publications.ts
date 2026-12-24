// Need to be translated to JA
import type { PublicationsPage } from '../types/publications';

const PublicationsContent: PublicationsPage = {
  hero: {
    title: 'Virufyの論文・研究成果 ',
    subtitle:
      'AIを活用し、咳の音声から呼吸器疾患を検出する技術に関する査読済み研究、学術論文、科学的研究',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: '研究',
    tagIcon: '/images/icons/icon-research.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'ニュース' },
      { id: 'publications', label: '論文・出版物' },
      { id: 'blogs', label: 'ブログ' },
    ],
    defaultOption: 'news',
  },

  filters: {
    filterByYearLabel: '絞り込み:',
    allYearsOption: 'すべての年',
    sortByLabel: '並び替え:',
    newestFirst: '新しい順',
    oldestFirst: '古い順',
  },

  section5: {
    title: 'この取り組みに共感したら、私たちと一緒に次の一歩をつくりませんか。',
    text: '研究者、デザイナー、エンジニア、支援者など、さまざまなメンバーが協力しながら、世界の呼吸器ヘルスの向上に取り組んでいます。',
    button: 'チームに参加する',
  },

  emptyMessage: '選択されたフィルターに一致するニュース記事が見つかりません。',

  newsCards: [
    {
      title:
        'Organizational and leadership support and its relationship to volunteer motivation in a remote-first nonprofit startup',
      date: '2026年7月',
      subText:
        '遠隔で活動するVirufyのボランティア112名に、何が意欲の維持につながるかを尋ねた調査です。団体やリーダーから十分に支えられていると感じている人ほど、今後も活動を続ける意欲が高い傾向がありました。一つの非営利団体で一度だけ行った調査のため、支援が意欲を高める原因であるとは言えません。',
      url: 'https://link.springer.com/article/10.1186/s43093-026-00914-6',
      linkText: '続きを読む',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'The Double Pivot: A Mixed-Methods Case Study of the NSF I-Corps Customer Discovery Process in a University-Spun Health AI Venture',
      date: '2026年7月',
      subText:
        '米国国立科学財団（NSF）の起業支援プログラムに参加した、医療AIの非営利チームの事例研究です。医師、企業の経営者、保険者などへの148件の聞き取りの記録を分析しました。チームは、特に予算の厳しさに関する声を受けて、事業計画を2度変更しました。一つのチームの事例であり、他のスタートアップにも当てはまるとは限りません。',
      url: 'https://onlinelibrary.wiley.com/doi/10.1002/jsc.70107',
      linkText: '続きを読む',
      contentType: 'publications',
      image: '/images/sevenNews/publications/July2026-Publications.png',
      year: 2026,
    },
    {
      title: '世界の呼吸器健康のためのAI音響診断',
      date: '2026年6月',
      subText:
        'スマートフォンで録音した咳を、将来、呼吸器疾患のスクリーニングに役立てたいというVirufyの構想と、プライバシーや倫理への取り組みを説明したホワイトペーパーです。インフルエンザ、結核、喘息などへの応用は、今後の可能性として述べられています。Virufyによる報告書であり、査読を受けた研究論文ではありません。',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'アクティブラーニングとセグメンテーションによるデータ効率の高い咳分析',
      date: '2026年3月',
      subText:
        '限られた咳のデータでAIを学習させる方法を紹介するVirufyの記事です。まず録音から咳の部分を見つけ、学習に特に役立つと考えられる例を優先して確認します。インドの少人数を対象とした内部評価では、長く続く肺の病気であるCOPD（慢性閉塞性肺疾患）の兆候を調べ、誤って分類された患者は1名でした（正解率96%）。少人数での初期の結果であり、記事は査読を受けていません。',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: '2025年12月',
      subText:
        'COVID-19の研究に向けて、咳の録音の提供を患者に呼びかける三つの方法を比べた研究です。PCR検査を受けた患者256,600名のうち、247,450名が自動音声電話で参加しました。対面での依頼は参加率が高い一方で職員の時間が多くかかり、チラシによる参加はごくわずかでした。どの方法が最も有効かを確かめるには、今後の比較試験が必要です。',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: '2022年8月',
      subText:
        '咳の録音と患者の情報を組み合わせて、COVID-19の兆候を調べるAIモデルを提案した学会論文です。公開されている二つの録音データセット（CoswaraとCOUGHVID）で、当時の最高水準の結果が得られたと著者は報告しています。既存の録音を使った評価であり、日常の診療での性能を示すものではありません。',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: '2022年1月',
      subText:
        '咳からCOVID-19の事前スクリーニングを行うAIツールが、医療費、雇用、人命などの面で米国にもたらし得る価値を試算する計算ツールを紹介したプレプリントです。利用者は自分の数値を入力できます。例として示された数値は、実測の結果ではなく0.1%または1%の改善を仮定したもので、論文はまだ査読を受けていません。',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: '2022年1月',
      subText:
        '公開データと臨床現場のデータから集めたラベル付きの咳約16,000件を使い、COVID-19の人の咳とそれ以外の咳をAIが区別できるかを調べたプレプリントです。テスト用に分けておいた録音での評価値は、最も良いモデルで0.79でした（0.5は偶然と同じ、1.0は完全な正解）。データが多いほど性能が上がる傾向も見られました。学習用ラベルの多くは検証されておらず、論文はまだ査読を受けていません。',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: '2021年9月',
      subText:
        '咳からCOVID-19を調べるAIツールが、2021年の時点で広く使われていなかった理由を説明した、学術誌の編集者宛ての書簡（レター）です。録音データの少なさや質の低さ、プライバシーに関する規制、規制当局の承認の難しさを課題に挙げ、データの公開と共通の基準づくりを呼びかけています。著者による論評であり、新しい研究結果を示すものではありません。',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: '2020年11月',
      subText:
        '公開されている咳の録音でAIを学習させ、中南米の咳と、南アジアの二つの医療機関の咳で試したプレプリントです。評価値（0.5は偶然と同じ、1.0は完全な正解）は、学習に使ったものと同じデータセットの録音で0.77、中南米と一方の医療機関で約0.72、雑音の多いもう一方の医療機関で0.59でした。著者はデータの少なさを限界として挙げており、論文はまだ査読を受けていません。',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
