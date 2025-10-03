
// Favorites and filtering script
function getFavorites(){return JSON.parse(localStorage.getItem('netfilm_favorites')||'[]')}
function saveFavorites(list){localStorage.setItem('netfilm_favorites', JSON.stringify(list))}
function addFavorite(item){
  const list=getFavorites(); if(!list.find(i=>i.id===item.id)){list.push(item); saveFavorites(list); alert(item.title+' added to favorites')} else alert(item.title+' is already in favorites');
  renderFavorites();
}
function removeFavorite(id){let list=getFavorites(); list=list.filter(i=>i.id!==id); saveFavorites(list); renderFavorites()}
function renderFavorites(){
  const grid=document.getElementById('favorites-grid'); if(!grid) return; const list=getFavorites(); grid.innerHTML='';
  if(list.length===0){grid.innerHTML="<p style='color:#9aa0a6'>No favorites yet.</p>"; return;}
  list.forEach(item=>{ const art=document.createElement('article'); art.className='card'; art.innerHTML=`
    <img src="images/${item.id}.jpg" alt="${item.title}">
    <h3>${item.title}</h3>
    <p class="small">Genres: ${item.genres||''}</p>
    <div class="rating">${item.rating||''}</div>
    <div class="actions"><button class="remove-btn" data-id="${item.id}">Remove</button>
    <a class="link" href="https://www.youtube.com/watch?v=${item.trailer}" target="_blank">Watch Trailer</a></div>`;
    grid.appendChild(art);
  });
  document.querySelectorAll('.remove-btn').forEach(b=>b.addEventListener('click', ()=> removeFavorite(b.dataset.id)));
}

// Add handlers for Add to Favorites buttons
document.addEventListener('click', function(e){
  if(e.target && e.target.matches('.fav-btn')){
    const card = e.target.closest('.card');
    const item = { id: card.dataset.id, title: card.dataset.title, poster: card.dataset.poster, trailer: card.dataset.trailer, genres: card.dataset.genres, rating: card.dataset.rating };
    addFavorite(item);
  }
});

// Filtering on movies page and index sidebar
document.addEventListener('DOMContentLoaded', ()=>{
  // Render favorites if on favorites page
  renderFavorites();
  // Setup genre filters (works on pages that include checkboxes with .genre-filter)
  const boxes = document.querySelectorAll('.genre-filter');
  if(boxes.length){
    boxes.forEach(cb=>cb.addEventListener('change', applyFilter));
    function applyFilter(){
      const checked = Array.from(boxes).filter(c=>c.checked).map(c=>c.value);
      const cards = document.querySelectorAll('.card[data-genres]');
      cards.forEach(card=>{
        if(checked.length===0){ card.style.display=''; return; }
        const genres = card.dataset.genres.split(',').map(s=>s.trim());
        const match = genres.some(g=> checked.includes(g));
        card.style.display = match ? '' : 'none';
      });
    }
  }
});
