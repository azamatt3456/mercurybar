/* =====================================================================
   MERCURYBAR · меню бара «Меркурий» (Астана)
   ---------------------------------------------------------------------
   Все позиции, цены, фото и контакты редактируются в этом одном файле.
   Формат цены: строка, например '1 390' или '1 500 / 15 000'.
   Для позиций с двумя вариантами можно задать prices:
     prices: [{ label: '150 мл', price: '1 500' }, { label: '0,5 л', price: '15 000' }]
   ===================================================================== */

window.MERCURY_CONFIG = {
  brand: 'mercurybar',
  barName: 'Меркурий',
  city: 'Астана',
  address: 'E-15 улица, 3',
  hours: 'Ежедневно · 16:30 — 03:00',
  phones: [
    { display: '+7-778-585-8181', href: 'tel:+77785858181' },
    { display: '+7-775-354-05-85', href: 'tel:+77753540585' }
  ],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0%2C%20E-15%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2C%203',
  /* Адрес для QR-кода. Если сайт открыт с реального домена, QR сам укажет
     на текущий адрес. Для локального просмотра используется siteUrl. */
  siteUrl: 'https://azamatt3456.github.io/mercurybar/',
  useCurrentUrlWhenHosted: true
};

window.MERCURY_MENU = {
  moods: [
    { id: 'all', label: 'Всё меню', icon: '✦' },
    { id: 'beer', label: 'К пенному', icon: '🍺' },
    { id: 'company', label: 'Для компании', icon: '◈' },
    { id: 'hot', label: 'Горячее', icon: '🔥' },
    { id: 'snack', label: 'Закуски', icon: '❄' },
    { id: 'zero', label: 'Без алкоголя', icon: '☾' }
  ],

  wings: [
    /* =========================== БАР =========================== */
    {
      id: 'bar',
      title: 'МЕРКУРИЙ — Бар',
      kicker: '01 / БАРНАЯ КАРТА',
      headTitle: 'Наливаем под настроение',
      headDesc: 'Разливное и бутылочное пиво, вино и вермут, водка, шоты и сеты для компании.',
      categories: [
        {
          id: 'draft-beer', num: '01', title: 'Пиво разливное', subtitle: 'Свежее, с пеной',
          photo: 'assets/beer-draft.jpg', tags: ['beer'],
          items: [
            { name: 'Немецкое', price: '1 390' },
            { name: 'Прага', price: '1 390' },
            { name: 'Шымкент', price: '1 290' }
          ]
        },
        {
          id: 'bottled-beer', num: '02', title: 'Пиво бутылочное / баночное', subtitle: 'Холодное',
          photo: 'assets/beer-dark.jpg', tags: ['beer'],
          items: [
            { name: 'Corona', price: '2 900', photo: 'assets/beer-draft.jpg' },
            { name: 'Chester', price: '2 200' },
            { name: 'Miller', price: '1 800 / 2 200', prices: [{ label: '0,33 л', price: '1 800' }, { label: '0,5 л', price: '2 200' }] },
            { name: 'Bavaria', price: '1 700' },
            { name: 'Безалкогольное', price: '1 500', badges: ['0.0'], tags: ['zero'] }
          ]
        },
        {
          id: 'wine', num: '03', title: 'Вино и вермут', subtitle: '150 мл / 0,5 л',
          photo: 'assets/martini.jpg', tags: [],
          items: [
            { name: 'Мартини', price: '1 500 / 15 000', prices: [{ label: '150 мл', price: '1 500' }, { label: '0,5 л', price: '15 000' }] },
            { name: 'Вино красное / белое', price: '1 700 / 9 500', prices: [{ label: '150 мл', price: '1 700' }, { label: '0,5 л', price: '9 500' }] }
          ]
        },
        {
          id: 'vodka', num: '04', title: 'Водка', subtitle: '50 мл / 0,5 л',
          photo: 'assets/vodka.jpg', tags: [],
          items: [
            { name: 'Absolut', price: '1 500 / 15 000', prices: [{ label: '50 мл', price: '1 500' }, { label: '0,5 л', price: '15 000' }], badges: ['HIT'] },
            { name: 'Nemiroff', price: '1 300 / 13 000', prices: [{ label: '50 мл', price: '1 300' }, { label: '0,5 л', price: '13 000' }] },
            { name: 'Хортица', price: '1 200 / 12 000', prices: [{ label: '50 мл', price: '1 200' }, { label: '0,5 л', price: '12 000' }] },
            { name: 'Казахстан', price: '1 100 / 11 000', prices: [{ label: '50 мл', price: '1 100' }, { label: '0,5 л', price: '11 000' }] }
          ]
        },
        {
          id: 'shots', num: '05', title: 'Шоты', subtitle: 'порция / бутылка',
          photo: 'assets/shots.jpg', tags: [],
          items: [
            { name: 'Текила Olmeca', price: '1 990 / 19 900', prices: [{ label: 'порция', price: '1 990' }, { label: 'бутылка', price: '19 900' }], badges: ['HIT'] },
            { name: 'Jägermeister', price: '1 890 / 18 900', prices: [{ label: 'порция', price: '1 890' }, { label: 'бутылка', price: '18 900' }] },
            { name: 'Ром Oakheart', price: '1 890 / 18 900', prices: [{ label: 'порция', price: '1 890' }, { label: 'бутылка', price: '18 900' }] },
            { name: 'Jameson', price: '1 790 / 17 900', prices: [{ label: 'порция', price: '1 790' }, { label: 'бутылка', price: '17 900' }] },
            { name: "Ballantine's", price: '1 590 / 15 900', prices: [{ label: 'порция', price: '1 590' }, { label: 'бутылка', price: '15 900' }] }
          ]
        },
        {
          id: 'shot-sets', num: '06', title: 'Сеты шотов', subtitle: 'на компанию',
          photo: 'assets/shots-pair.jpg', tags: ['company'],
          items: [
            { name: 'Сет шотов, 8 шт', price: '5 200', badges: ['COMPANY'] },
            { name: 'Сет шотов, 6 шт', price: '4 100', badges: ['COMPANY'] }
          ]
        },
        {
          id: 'cigarettes', num: '07', title: 'Сигареты', subtitle: 'за стойкой',
          photo: 'assets/hero-bar.jpg', tags: [],
          items: [
            { name: 'Terra', price: '2 699' },
            { name: 'Vita', price: '2 699' },
            { name: 'Richmond', price: '2 690' }
          ]
        }
      ]
    },

    /* ========================== КУХНЯ ========================== */
    {
      id: 'kitchen',
      title: 'МЕРКУРИЙ — Кухня',
      kicker: '02 / МЕНЮ КУХНИ',
      headTitle: 'Еда, после которой не хочется уходить',
      headDesc: 'Горячие первые блюда, салаты, закуски к пенному и щедрые сеты для компании.',
      categories: [
        {
          id: 'first', num: '01', title: 'Первые блюда', subtitle: 'Горячее и сытное',
          photo: 'assets/soup-shurpa.jpg', tags: ['hot'],
          items: [
            { name: 'Шурпа с говядиной', price: '3 590', badges: ['HIT'] },
            { name: 'Том Ям с семгой', price: '3 290', photo: 'assets/soup-ramen.jpg' },
            { name: 'Пельмени', price: '2 990' },
            { name: 'Рамен с курицей', price: '2 590', photo: 'assets/soup-ramen.jpg' }
          ]
        },
        {
          id: 'salads', num: '02', title: 'Салаты', subtitle: 'Свежие и хрустящие',
          photo: 'assets/salad.jpg', tags: ['snack'],
          items: [
            { name: 'Хрустящие баклажаны', price: '2 890' },
            { name: 'Малибу', price: '2 890' },
            { name: 'Оливье', price: '2 800' },
            { name: 'Салат с охотничьими колбасками и фасолью', price: '2 450' }
          ]
        },
        {
          id: 'snacks', num: '03', title: 'Закуски', subtitle: 'К первому бокалу',
          photo: 'assets/snacks-tray.jpg', tags: ['snack'],
          items: [
            { name: 'Креветки', desc: '200 г / 0,5 кг', price: '3 590 / 7 690', prices: [{ label: '200 г', price: '3 590' }, { label: '0,5 кг', price: '7 690' }], badges: ['HIT'] },
            { name: 'Бараньи семечки', price: '3 490' },
            { name: 'Разносолы', price: '2 980' },
            { name: 'Сельдь по-русски', price: '2 890' },
            { name: 'Ассорти под водку', price: '2 790', badges: ['HIT'] },
            { name: 'Овощное ассорти', price: '2 690' },
            { name: 'Картошка по-деревенски', price: '1 990' },
            { name: 'Гренки с курдюком', price: '1 790' }
          ]
        },
        {
          id: 'hot-snacks', num: '04', title: 'Горячие закуски', subtitle: 'Прямо с гриля',
          photo: 'assets/sausages-board.jpg', tags: ['hot', 'snack', 'beer'],
          items: [
            { name: 'Колбаски куриные', price: '2 990' },
            { name: 'Колбаски говяжьи', price: '2 990' },
            { name: 'Картошка по-деревенски с колбаской', price: '2 990' },
            { name: 'Колбаски мексиканские', price: '2 890' },
            { name: 'Кесадилья с курицей', price: '2 590' }
          ]
        },
        {
          id: 'sets-to-draft', num: '05', title: 'Сеты к пенному', subtitle: 'Большая компания — большой стол',
          photo: 'assets/sausages-beer.jpg', tags: ['company', 'beer'],
          items: [
            { name: 'Ассорти колбасок XXL', desc: 'говяжьи, куриные и мексиканские; с картофельными дольками и маринованным луком', price: '11 990', badges: ['COMPANY', 'HIT'] },
            { name: 'Снековый сет', desc: 'сырные палочки и шарики, картофельные дольки, острые крылышки, луковые кольца, ароматные гренки; с соусом', price: '8 590', badges: ['COMPANY'] }
          ]
        },
        {
          id: 'beer-snacks', num: '06', title: 'Закуски к пиву', subtitle: 'Хрустит и не надоедает',
          photo: 'assets/wings.jpg', tags: ['beer', 'snack'],
          items: [
            { name: 'Острые куриные крылышки', price: '2 790', badges: ['HIT'] },
            { name: 'Сырные палочки / шарики', price: '2 390' },
            { name: 'Наггетсы', price: '1 890' },
            { name: 'Луковые кольца', price: '1 600' },
            { name: 'Картофельные фри', price: '1 200' },
            { name: 'Картофельные дольки', price: '1 200' },
            { name: 'Хлебная корзина', price: '1 200' },
            { name: 'Соус', price: '490' }
          ]
        },
        {
          id: 'beer-sets', num: '07', title: 'Сеты к пиву', subtitle: 'Делить или не делить — решать вам',
          photo: 'assets/company-feast.jpg', tags: ['company', 'beer'],
          items: [
            { name: 'Рыбный сет', desc: '2 карася и 0,5 сазана', price: '9 900', badges: ['COMPANY'] },
            { name: 'Пьяная курица', desc: 'крылья, колбаски, фри, огурцы, стрипсы, соусы', price: '8 990', badges: ['COMPANY', 'HIT'] },
            { name: 'Пахнет жареным', desc: 'пельмени, гренки, куриные колбаски, фри', price: '4 990', badges: ['COMPANY'] },
            { name: 'Охотничий', desc: 'чебуреки, хрустящие фри, сырные палочки и чипсы из лаваша', price: '3 990', badges: ['COMPANY'] },
            { name: 'Сет с фисташками', desc: 'фисташки, чечил, хрустящие чипсы, арахис и курт', price: '3 590', badges: ['COMPANY'] }
          ]
        },
        {
          id: 'hot-dishes', num: '08', title: 'Горячие блюда', subtitle: 'Основное',
          photo: 'assets/fish.jpg', tags: ['hot'],
          items: [
            { name: 'Жареный сазан', price: '4 490 / 7 990', prices: [{ label: '0,5 кг', price: '4 490' }, { label: '1 кг', price: '7 990' }], badges: ['HIT'] },
            { name: 'Фетучини с семгой', price: '3 590' },
            { name: 'Фетучини с курицей и грибами', price: '2 990' },
            { name: 'Фрикасе с курицей', price: '2 990' },
            { name: 'Курица с овощами', desc: 'подаётся с рисом', price: '2 890' },
            { name: 'Жареные пельмени', price: '2 890' },
            { name: 'Чебуреки', price: '2 690' }
          ]
        },
        {
          id: 'company-dishes', num: '09', title: 'Блюда на компанию', subtitle: 'Главное за столом',
          photo: 'assets/steak.jpg', tags: ['company', 'hot'],
          items: [
            { name: 'Стейк', price: '5 990', badges: ['HIT'] },
            { name: 'Томлёные рёбра', price: '4 990', photo: 'assets/company-feast.jpg' },
            { name: 'Манты', price: '3 500' }
          ]
        }
      ]
    }
  ],

  /* Фотогалерея на главной */
  gallery: [
    { photo: 'assets/hero-bar.jpg', caption: 'Атмосфера «Меркурия»' },
    { photo: 'assets/beer-draft.jpg', caption: 'Пиво разливное' },
    { photo: 'assets/shots.jpg', caption: 'Шоты и крепкий алкоголь' },
    { photo: 'assets/soup-shurpa.jpg', caption: 'Шурпа с говядиной' },
    { photo: 'assets/sausages-beer.jpg', caption: 'Сеты к пенному' },
    { photo: 'assets/wings.jpg', caption: 'Закуски к пиву' },
    { photo: 'assets/fish.jpg', caption: 'Жареный сазан' },
    { photo: 'assets/salad.jpg', caption: 'Салаты' },
    { photo: 'assets/company-feast.jpg', caption: 'Для компании' },
    { photo: 'assets/hero-cocktails.jpg', caption: 'Вечер в «Меркурии»' }
  ]
};
