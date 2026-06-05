/* nekadnesto.mk — store data (products, reviews) + helpers. Attaches to window. */
(function () {
  // money: Macedonian denar, dot thousands separator
  function money(n) {
    return n.toLocaleString('en-US').replace(/,/g, '.') + ' ден';
  }

  // fruit slice color sets (used by CitrusSlice + swatches)
  const FRUITS = {
    lemon:      { rind: '#E6A700', pith: '#FFF6DA', flesh: '#FBE188', flesh2: '#FFF4BE', core: '#FFF8D8', label: 'Лимон' },
    orange:     { rind: '#DB6418', pith: '#FFEAD6', flesh: '#FBAE5E', flesh2: '#FFD2A2', core: '#FFE7CE', label: 'Портокал' },
    lime:       { rind: '#6F9410', pith: '#EEF7D2', flesh: '#C2E078', flesh2: '#E2F1B2', core: '#EEF7CF', label: 'Лимета' },
    grapefruit: { rind: '#DB5A45', pith: '#FCE4DF', flesh: '#F58E9B', flesh2: '#FBC0C8', core: '#FCDDE1', label: 'Грејпфрут' },
    blood:      { rind: '#B23A2A', pith: '#F6D9CF', flesh: '#D9543F', flesh2: '#EB8B73', core: '#F3C9B8', label: 'Црвен портокал' },
  };

  const PRODUCTS = [
    {
      id: 'citron-drops', name: 'Обетки Парче Лимон', material: 'Смола + месинг',
      fruit: 'lemon', price: 1290, tag: 'new', rating: 4.9, reviews: 87,
      category: 'Обетки', kind: 'earrings',
      swatches: ['lemon', 'lime', 'orange'],
      blurb: 'Рачно леани парчиња лимон од смола на куки од сурово месинг. Секое леење е уникатно — нема две парчиња што ја фаќаат светлината на ист начин.',
      details: ['Рачно леана смола, мат заштитена', 'Хипоалергени куки од месинг', 'Парче ø 22 мм · висина 38 мм', 'Тежи ~4 г по обетка'],
    },
    {
      id: 'lime-signet', name: 'Печатен Прстен Лимета', material: 'Емајл + сребро',
      fruit: 'lime', price: 2490, was: 2890, tag: 'sale', rating: 4.8, reviews: 41,
      category: 'Прстени', kind: 'rings',
      sizes: ['48', '50', '52', '54', '56'], outSizes: ['48'],
      swatches: ['lime', 'lemon', 'grapefruit'],
      blurb: 'Масивен печатен прстен, рачно емајлиран со пресечена лимета. Сјаен емајл печен во печка врз рециклирано стерлинг сребро.',
      details: ['Стаклест емајл печен во печка', 'Рециклирано 925 стерлинг сребро', 'Лице 14 мм · обрач 3 мм', 'Според ЕУ мерки за прстени'],
    },
    {
      id: 'orange-pendant', name: 'Приврзок Половина Портокал', material: 'Смола + позлата',
      fruit: 'orange', price: 1690, tag: null, rating: 5.0, reviews: 63,
      category: 'Ѓердани', kind: 'necklace',
      swatches: ['orange', 'grapefruit', 'blood'],
      blurb: 'Сјаена половина портокал на позлатен синџир од 45 см. Ја фаќа попладневната светлина како вистинскиот — без лепливи прсти.',
      details: ['Купеста смола со детал на бела обвивка', 'Позлатен синџир 14к, 45 см', 'Приврзок ø 18 мм', 'Закопчување јастог + продолжеток 3 см'],
    },
    {
      id: 'cherry-studs', name: 'Обетки Цреши', material: 'Емајл + челик',
      fruit: 'grapefruit', price: 690, tag: null, rating: 4.7, reviews: 112,
      category: 'Обетки', kind: 'earrings',
      swatches: ['grapefruit', 'orange', 'lemon'],
      blurb: 'Ситни емајлирани обетки — секојдневниот пар по кој посегнуваш без размислување. Игли од хируршки челик за чувствителни уши.',
      details: ['Рачно емајлирани куполи', 'Игли и заптки од хируршки челик', 'Обетка ø 9 мм', 'Без никел'],
    },
    {
      id: 'grove-bangle', name: 'Нараквица Маслиново Дрво', material: 'Маслиново дрво + смола',
      fruit: 'lime', price: 1890, tag: 'new', rating: 4.9, reviews: 28,
      category: 'Нараквици', kind: 'bangle',
      swatches: ['lime', 'lemon', 'orange'],
      blurb: 'Точено маслиново дрво со река од цитрусна смола. Топло во рака, лесно на зглоб, впечатливо на најдобар можен начин.',
      details: ['Рециклирано маслиново дрво, наоилено', 'Вградена цитрусна смола', 'Внатрешен ø 62 мм · ширина 14 мм', 'Секоја шара на дрвото е единствена'],
    },
    {
      id: 'zest-brooch', name: 'Брош Цвет од Лимон', material: 'Емајл + месинг',
      fruit: 'lemon', price: 1490, tag: null, rating: 4.8, reviews: 35,
      category: 'Брошеви', kind: 'brooch',
      swatches: ['lemon', 'orange', 'grapefruit'],
      blurb: 'Експлозија од лимонова кора во рачно сечен месинг и емајл. Закачи го на ревер, торба или на некоја среќна капа.',
      details: ['Рачно сечени ливчиња од месинг', 'Центар од стаклест емајл', 'Распон 42 мм', 'Игла со заклучување'],
    },
    {
      id: 'segment-hoops', name: 'Алки Кришка', material: 'Позлата + смола',
      fruit: 'orange', price: 1390, tag: null, rating: 4.9, reviews: 54,
      category: 'Обетки', kind: 'earrings',
      swatches: ['orange', 'lemon', 'lime'],
      blurb: 'Тенки позлатени алки со едно цитрусно парче од смола. Доволно лесни за да заборавиш дека ги носиш.',
      details: ['Позлатени алки 14к, 28 мм', 'Едно парче приврзок од смола', 'Закопчување на клик', 'Тежи ~2 г секоја'],
    },
    {
      id: 'marmalade-chain', name: 'Синџир со Приврзоци Мармалад', material: 'Месинг + смола',
      fruit: 'blood', price: 2190, tag: null, rating: 5.0, reviews: 19,
      category: 'Ѓердани', kind: 'necklace',
      swatches: ['blood', 'orange', 'grapefruit'],
      blurb: 'Впечатлив месинган синџир со грозд од мешани цитрусни приврзоци. Носи го во слоеви или пушти го да блесне сам.',
      details: ['Масивен месинган синџир, 50 см', 'Пет рачно леани приврзоци од смола', 'Закопчување на прстен', 'Прилагодлив до 46 см'],
    },
  ];

  const REVIEWS = [
    { name: 'Марија С.', city: 'Скопје', stars: 5, fruit: 'lemon', text: 'Лимон обетките се уште посјајни во живо. Ги носам секој ден веќе еден месец и добивам комплименти од непознати луѓе на пазар.' },
    { name: 'Елена П.', city: 'Битола', stars: 5, fruit: 'lime', text: 'Го купив прстенот лимета за сестра ми и синџир мармалад за мене. Прекрасно спакувано, пристигна за три дена, а емајлот е беспрекорен.' },
    { name: 'Андреј К.', city: 'Охрид', stars: 5, fruit: 'orange', text: 'Се гледа дека се рачно изработени — ситни несовршености што го прават секое парче твое. Приврзокот половина портокал ми е омилен.' },
  ];

  window.CITRINA = { money, FRUITS, PRODUCTS, REVIEWS };
})();
