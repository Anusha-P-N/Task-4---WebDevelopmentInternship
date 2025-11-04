
const products = [
  {id:1, name:"Minimal Lamp", category:"Home", price:19.99, rating:4.2, image:"images/lamp.jpg"},
  {id:2, name:"Wireless Headphones", category:"Electronics", price:59.99, rating:4.7, image:"images/Headphones.jpg"},
  {id:3, name:"Classic Notebook", category:"Stationery", price:4.99, rating:4.1, image:"images/notebook.jpg"},
  {id:4, name:"Ceramic Mug", category:"Home", price:8.5, rating:4.3, image:"images/mug.jpg"},
  {id:5, name:"Bluetooth Speaker", category:"Electronics", price:23.99, rating:4.0, image:"images/speakers.jpg"},
  {id:6, name:"Fancy Pen Set", category:"Stationery", price:12.0, rating:3.9, image:"images/pen.jpg"}
];

const grid = document.getElementById('grid');
const catsDiv = document.getElementById('cats');
const search = document.getElementById('search');
const sort = document.getElementById('sort');
const priceRange = document.getElementById('priceRange');
const priceVal = document.getElementById('priceVal');

let activeCat = 'all';
let maxPrice = Math.ceil(Math.max(...products.map(p => p.price)));
priceRange.max = maxPrice;
priceRange.value = maxPrice;
priceVal.textContent = '$' + maxPrice.toFixed(2);

function initCats(){
  const cats = ['all', ...new Set(products.map(p => p.category))];
  cats.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (c === 'all' ? ' active' : '');
    btn.textContent = c === 'all' ? 'All' : c;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      activeCat = c;
      apply();
    });
    catsDiv.appendChild(btn);
  });
}

function render(list){
  grid.innerHTML = '';
  if(list.length === 0){
    grid.innerHTML = '<p>No products found</p>';
    return;
  }

  list.forEach(p => {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.category}</p>
      <div class="meta">
        <div class="price">$${p.price.toFixed(2)}</div>
        <div class="rating">${p.rating} ★</div>
      </div>
    `;
    grid.appendChild(el);
  });
}

function apply(){
  let out = [...products];

  // category filter
  if(activeCat !== 'all') {
    out = out.filter(p => p.category === activeCat);
  }

  // search
  const q = search.value.trim().toLowerCase();
  if(q) {
    out = out.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  // price range filter
  out = out.filter(p => p.price <= Number(priceRange.value));

  // sorting options
  if(sort.value === 'price-asc') out.sort((a,b) => a.price - b.price);
  else if(sort.value === 'price-desc') out.sort((a,b) => b.price - a.price);
  else if(sort.value === 'rating-desc') out.sort((a,b) => b.rating - a.rating);

  render(out);
}

// event listeners
search.addEventListener('input', apply);
sort.addEventListener('change', apply);
priceRange.addEventListener('input', () => {
  priceVal.textContent = '$' + Number(priceRange.value).toFixed(2);
  apply();
});

// initialize on page load
initCats();
apply();
