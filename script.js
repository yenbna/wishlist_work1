// Пример данных
const people = [
  {
    id: 'armangul',
    name: 'Армангуль',
    avatar: 'images/armangul.jpg', // пока фото нет, можно заменить на 'https://picsum.photos/seed/armangul/200/200'
    note: 'Беспроводные наушники на телефон',
    wishlist: [
      { title: 'Беспроводные наушники', img: 'images/airpods.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'zarina',
    name: 'Зарина',
    avatar: 'https://picsum.photos/seed/zarina/200/200',
    note: 'Буду рада любому подарку на твоё усмотрение!',
    wishlist: [
      { title: 'Книга', img: 'images/gift.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'nurgul',
    name: 'Нургуль',
    avatar: 'https://picsum.photos/seed/nurgul/200/200',
    note: 'Шкатулка для украшений',
    link: 'https://l.kaspi.kz/shp/Iv0GEDi4oz5',
    wishlist: [
      { title: 'Шкатулка для украшений', img: 'images/shkatulka.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'almagul',
    name: 'Алмагуль',
    avatar: 'https://picsum.photos/seed/almagul/200/200',
    note: 'Цветок в горшочке "Мужское счастье"',
    wishlist: [
      { title: 'Цветок в горшочке', img: 'images/gul.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'olzhas',
    name: 'Олжас',
    avatar: 'https://picsum.photos/seed/olzhas/200/200',
    note: 'Большие наушники (любой брэнд)',
    wishlist: [
      { title: 'Большие наушники', img: 'images/bnau.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'kenjetay',
    name: 'Кенжетай',
    avatar: 'https://picsum.photos/seed/kenjetay/200/200',
    note: 'Деньги',
    wishlist: [
      { title: 'Деньги', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'nurila',
    name: 'Нурила',
    avatar: '',
    note: 'Ирригатор с щеткой(Как на фото/ссылке)',
    link: 'https://l.kaspi.kz/shp/ydo9fbI60q9',
    wishlist: [
      { title: 'Шкатулка для украшений', img: 'images/mine.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'nursulu',
    name: 'Нұрсұлу',
    avatar: 'https://picsum.photos/seed/nursulu/200/200',
    note: 'Фен-щетка',
    wishlist: [
      { title: 'Фен-щетка', img: 'images/fen.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'nina',
    name: 'Нина',
    avatar: 'https://picsum.photos/seed/nina/200/200',
    note: 'Миксер',
    wishlist: [
      { title: 'Миксер', img: 'images/mixer.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'dinara',
    name: 'Динара',
    avatar: 'https://picsum.photos/seed/dinara/200/200',
    note: 'Беспроводные наушники',
    wishlist: [
      { title: 'Беспроводные наушники', img: 'images/airpods.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'ayaulym',
    name: 'Аяулым',
    avatar: '',
    note: 'Деньги',
    wishlist: [
      { title: 'Деньги', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'aigerim',
    name: 'Айгерим',
    avatar: '',
    note: 'Микротоковый массажер(Как на фото/ссылке)',
    link: 'https://l.kaspi.kz/shp/2XlC9Hol_P2',
    wishlist: [
      { title: 'Шкатулка для украшений', img: 'images/mass.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'bakhtiyar',
    name: 'Бахтияр',
    avatar: 'https://picsum.photos/seed/bakhtiyar/200/200',
    note: 'Сертификат Kaspi',
    wishlist: [
      { title: 'Сертификат Kaspi', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'rasul',
    name: 'Расул',
    avatar: 'https://picsum.photos/seed/rasul/200/200',
    note: 'AirPods Pro',
    wishlist: [
      { title: 'AirPods Pro', img: 'images/airpods.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'asylzhan',
    name: 'Талғат',
    avatar: '',
    note: 'Буду рада любому подарку на твоё усмотрение!',
    wishlist: [
      { title: 'Книга', img: 'images/gift.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'orinsha',
    name: 'Орынша',
    avatar: '',
    note: 'Деньги',
    wishlist: [
      { title: 'Деньги', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'arslan',
    name: 'Арслан',
    avatar: '',
    note: 'Деньги',
    wishlist: [
      { title: 'Деньги', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'ayim',
    name: 'Айым',
    avatar: '',
    note: 'AirPods',
    wishlist: [
      { title: 'AirPods копия', img: 'images/airpods.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'altair',
    name: 'Алтайр',
    avatar: '',
    note: 'Гавайские рубашки(Форма/вид по вкусу) / Шапка ямайка',
    wishlist: [
      { title: 'Гавайская рубашка', img: 'images/shirt.jpg', price: '', note: '' }]
  },
  {
    id: 'ravil',
    name: 'Равиль',
    avatar: '',
    note: 'Сертификат Kaspi',
    wishlist: [
      { title: 'Сертификат Kaspi', img: 'images/money.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'aynur',
    name: 'Айнур',
    avatar: '',
    note: 'Буду рада любому подарку на твоё усмотрение!',
    wishlist: [
      { title: 'Книга', img: 'images/gift.jpg', price: '', note: '' }
    ]
  },
  {
    id: 'ablaykhan',
    name: 'Абылайхан',
    avatar: '',
    note: 'Деньги',
    wishlist: [
      { title: 'Деньги', img: 'images/money.jpg', price: '', note: '' }
    ]
  }
];

// ===================== ЭЛЕМЕНТЫ =====================
const startBtn       = document.getElementById('startBtn');
const landing        = document.getElementById('landing');
const app            = document.getElementById('app');
const peopleGrid     = document.getElementById('peopleGrid');
const backBtn        = document.getElementById('backBtn');
const backdrop       = document.getElementById('backdrop');
const itemsContainer = document.getElementById('itemsContainer');
const closeBtn       = document.getElementById('closeBtn');

// ===================== ПЕРЕХОДЫ =====================
startBtn.addEventListener('click', () => {
  landing.style.display = 'none';
  app.style.display = 'block';
  renderPeople(people);
});

backBtn.addEventListener('click', () => {
  app.style.display = 'none';
  landing.style.display = 'block';
});

// ===================== КАРТОЧКИ =====================
function renderPeople(list) {
  peopleGrid.innerHTML = '';
  list.forEach(p => {
    const el = document.createElement('div');
    el.className = 'card';
    el.textContent = p.name;
    el.addEventListener('click', () => openModalFor(p.id));
    peopleGrid.appendChild(el);
  });
}

// ===================== МОДАЛКА =====================
function openModalFor(id) {
  const person = people.find(x => x.id === id);
  if (!person) return;

  itemsContainer.innerHTML = `
    <div style="text-align:center; width:100%">
      <h2 class="modal-name-big">${person.name}</h2>
      
      ${person.note ? `<p class="modal-wish">${person.note}</p>` : ''}

      ${person.link ? `
        <a href="${person.link}" target="_blank" class="modal-link">
          Посмотреть / Купить
        </a>
      ` : ''}

      ${person.wishlist && person.wishlist.length > 0 ? `
        <img src="${person.wishlist[0].img}" alt="${person.wishlist[0].title}" class="modal-item-img">
      ` : '<p style="color:#888; margin-top:30px">Фото пока нет</p>'}
    </div>
  `;

  backdrop.style.display = 'flex';
}

function closeModal() {
  backdrop.style.display = 'none';
}

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});

// ===================== СНЕГ =====================
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
const numFlakes = 100;
const flakes = [];

function random(min, max) { return Math.random() * (max - min) + min; }

for (let i = 0; i < numFlakes; i++) {
  flakes.push({
    x: random(0, width),
    y: random(0, height),
    r: random(1, 4),
    d: random(1, 2)
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let i = 0; i < numFlakes; i++) {
    const f = flakes[i];
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
  }
  ctx.fill();
  moveSnow();
}

function moveSnow() {
  for (let i = 0; i < numFlakes; i++) {
    const f = flakes[i];
    f.y += Math.pow(f.d, 0.5);
    f.x += Math.sin(f.y * 0.01) * 2;
    if (f.y > height) {
      flakes[i] = { x: random(0, width), y: 0, r: f.r, d: f.d };
    }
  }
}

function animateSnow() {
  drawSnow();
  requestAnimationFrame(animateSnow);
}
animateSnow();

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});