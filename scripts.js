const cars = [
    {
      year: '2018', model: 'BMW Serie 3 (E46)', price: '$100,500',
      img: 'IMG/Serie3.jpeg'
    },
    {
      year: '2021', model: 'Honda Civic Type R', price: '$90,000',
      img: 'IMG/Type R.jpeg'
    },
    {
      year: '2024', model: 'Volkswagen Golf GTI', price: '$80,000',
      img: 'IMG/Golf.jpeg'
    },
    {
      year: '2020', model: 'Toyota Camry SE', price: '$75,000',
      img: 'IMG/Camry.jpeg'
    },
    {
      year: '2019', model: 'Ford Mustang GT', price: '$115,000',
      img: 'IMG/GT.jpeg'
    },
    {
      year: '2013', model: 'Audi A4 Quattro', price: '$130,000',
      img: 'IMG/A4.jpeg'
    },
  ];

  let page = 0;
  const perPage = 3;

  function renderCars() {
    const grid = document.getElementById('carsGrid');
    const start = page * perPage;
    const slice = cars.slice(start, start + perPage);
    grid.innerHTML = slice.map(c => `
      <div class="car-card">
        <img src="${c.img}" alt="${c.model}" loading="lazy"/>
        <div class="car-info">
          <div class="meta">
            <span class="year">${c.year}</span>
            <span class="price">${c.price}</span>
          </div>
          <div class="model">${c.model}</div>
          <div class="car-actions">
            <button class="btn-detail">Ver Detalles</button>
            <button class="btn-contact">Contactar</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function nextPage() {
    page = (page + 1) % Math.ceil(cars.length / perPage);
    renderCars();
  }

  renderCars();


  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,.4)' : 'none';
  });