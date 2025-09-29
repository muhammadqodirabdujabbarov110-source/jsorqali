// Kategoriya ma'lumotlarini arrayga yozamiz
const categories = [
  { img: './imgs/m1.png', name: 'Fresh Fruit' },
  { img: './imgs/m2.png', name: 'Fresh Vegetables' },
  { img: './imgs/m3.png', name: 'Meat & Fish' },
  { img: './imgs/m4.png', name: 'Snacks' },
  { img: './imgs/m5.png', name: 'Beverages' },
  { img: './imgs/m6.png', name: 'Beauty & Health' },
  { img: './imgs/m7.png', name: 'Bread & Bakery' },
  { img: './imgs/m8.png', name: 'Baking Needs' },
  { img: './imgs/m9.png', name: 'Cooking' },
  { img: './imgs/m10.png', name: 'Diabetic Food' },
  { img: './imgs/m11.png', name: 'Dish Detergents' },
  { img: './imgs/m12.png', name: 'Oil' }
];

// DOM elementni topamiz
const categoryList = document.getElementById('categoryList');

// Har bir elementni HTMLga qo‘shamiz
categories.forEach(cat => {
  const card = document.createElement('div');
  card.className = 'category-card';
  card.innerHTML = `<img src="${cat.img}" alt=""><br>${cat.name}`;
  categoryList.appendChild(card);
});
const products = [
  { img: 'imgs/o10.jpg', name: 'Green Apple', price: 14.99, oldPrice: 20.00 },
  { img: 'imgs/o2.jpg',  name: 'Fresh Orange', price: 12.00 },
  { img: 'imgs/o3.jpg',  name: 'Chinese Cabbage', price: 9.00, oldPrice: 12.00 },
  { img: 'imgs/o4.jpg',  name: 'Eggplant', price: 34.00 },
  { img: 'imgs/o5.jpg',  name: 'Cauliflower', price: 20.00 },
  { img: 'imgs/o6.jpg',  name: 'Green Capsicum', price: 9.00, oldPrice: 12.00 },
  { img: 'imgs/o7.jpg',  name: 'Green Capsicum', price: 9.00, oldPrice: 12.00 },
  { img: 'imgs/o8.jpg',  name: 'Green Capsicum', price: 9.00, oldPrice: 12.00 }
];

const productList = document.getElementById('productList');

products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p class="price">
      $${p.price}${p.oldPrice ? ` <span>$${p.oldPrice}</span>` : ''}
    </p>
    <button class="btn">Add to Cart</button>
  `;
  productList.appendChild(card);
});

// ✅ Deals ma'lumotlari
const bigDeal = {
  img: 'imgs/l1.jpg',
  badges: [
    { text: 'Sale 50%', color: 'red' },
    { text: 'Best Sale', color: 'blue' }
  ],
  title: 'Chinese cabbage',
  newPrice: '$12.00',
  oldPrice: '$24.00',
  countdown: { day: '01', hr: '23', min: '34', sec: '57' }
};

const smallDeals = [
  { img: 'imgs/l2.jpg', name: 'Green Lettuce', price: '$9.00' },
  { img: 'imgs/l3.jpg', name: 'Eggplant', price: '$34.00' },
  { img: 'imgs/l4.jpg', name: 'Fresh Cauliflower', price: '$12.00' },
  { img: 'imgs/l5.jpg', name: 'Green Capsicum', price: '$9.00' },
  { img: 'imgs/l6.jpg', name: 'Red Chili', price: '$12.00' },
  { img: 'imgs/l7.jpg', name: 'Red Tomatoes', price: '$8.00' }
];

// ✅ Banners ma'lumotlari
const banners = [
  { img: 'imgs/a1.jpg', title: 'Sale of the Month', desc: 'Hot deals this month', link: '#' },
  { img: 'imgs/a2.jpg', title: 'Low-Fat Meat', desc: 'Starting at $79.99', link: '#' },
  { img: 'imgs/a3.jpg', title: 'Fresh Fruits', desc: 'Up to 64% OFF', link: '#' }
];

const dealsGrid = document.getElementById('dealsGrid');
const bannersContainer = document.getElementById('banners');

// 🔹 Katta Deal
let bigHTML = `
  <div class="big-deal">
    <img src="${bigDeal.img}" alt="Deal Product">
    <div class="deal-content">
      ${bigDeal.badges.map(b => `<span class="badge ${b.color}">${b.text}</span>`).join('')}
      <h3>${bigDeal.title}</h3>
      <p class="price">
        <span class="new">${bigDeal.newPrice}</span>
        <span class="old">${bigDeal.oldPrice}</span>
      </p>
      <button class="btn">Add to Cart</button>
      <div class="countdown">
        <div><span>${bigDeal.countdown.day}</span> Days</div>
        <div><span>${bigDeal.countdown.hr}</span> Hrs</div>
        <div><span>${bigDeal.countdown.min}</span> Min</div>
        <div><span>${bigDeal.countdown.sec}</span> Sec</div>
      </div>
    </div>
  </div>
`;

// 🔹 Kichik mahsulotlar
let smallHTML = `
  <div class="small-products">
    ${smallDeals.map(p => `
      <div class="product">
        <img src="${p.img}" alt="${p.name}">
        <p>${p.name}</p>
        <span>${p.price}</span>
      </div>
    `).join('')}
  </div>
`;

dealsGrid.innerHTML = bigHTML + smallHTML;

// 🔹 Bannerlar
banners.forEach(b => {
  const el = document.createElement('div');
  el.className = 'banner';
  el.innerHTML = `
    <img src="${b.img}" alt="${b.title}">
    <h3>${b.title}</h3>
    <p>${b.desc}</p>
    <a href="${b.link}">Shop Now</a>
  `;
  bannersContainer.appendChild(el);
});
