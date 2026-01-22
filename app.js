const container = document.getElementById('activos-container');

const fetchActivos = async () => {
  try {
    const response = await fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1'
    );
    if (!response.ok) throw new Error('Error al cargar los datos');
    return await response.json();
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
};

const renderActivo = ({ name, current_price, image }) => `
  <div class="activo">
    <img src="${image}" alt="${name}" />
    <div>
      <h3>${name}</h3>
      <p>Precio: $${current_price.toLocaleString()}</p>
    </div>
  </div>
`;

const init = async () => {
  const activos = await fetchActivos();
  if (activos.length > 0) {
    container.innerHTML = activos.map(renderActivo).join('');
  } else {
    container.innerHTML = '<p style="text-align:center; color:#888;">No se pudieron cargar los activos.</p>';
  }
};

init();