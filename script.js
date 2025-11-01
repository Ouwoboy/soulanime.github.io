
const NUM_MANGA = 10;
const EPS_PER_MANGA = 13;

function createCard(mangaIndex){
  const card = document.createElement('article');
  card.className = 'card';
  const img = document.createElement('img');
  img.src = `images/manga_${mangaIndex}.png`;
  img.alt = `Manga ${mangaIndex}`;
  const h3 = document.createElement('h3');
  h3.textContent = `Manga ${mangaIndex}`;
  const p = document.createElement('p');
  p.textContent = `13 épisodes disponibles`;
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Regarder';
  btn.addEventListener('click', ()=>openPlayer(mangaIndex));
  card.appendChild(img);
  card.appendChild(h3);
  card.appendChild(p);
  card.appendChild(btn);
  return card;
}

function buildCatalog(){
  const catalog = document.getElementById('catalog');
  for(let i=1;i<=NUM_MANGA;i++){
    catalog.appendChild(createCard(i));
  }
}

function openPlayer(mangaIndex){
  const modal = document.getElementById('playerModal');
  const title = document.getElementById('playerTitle');
  const episodesDiv = document.getElementById('episodes');
  const video = document.getElementById('player');
  const source = document.getElementById('playerSource');
  title.textContent = `Manga ${mangaIndex}`;
  episodesDiv.innerHTML = '';
  for(let ep=1; ep<=EPS_PER_MANGA; ep++){
    const b = document.createElement('button');
    b.className = 'episode-btn';
    b.textContent = `Ep ${ep}`;
    b.addEventListener('click', ()=>{
      // Set new source
      source.src = `videos/manga_${mangaIndex}_ep${ep}.mp4`;
      video.load();
      // mark active
      [...episodesDiv.children].forEach(ch=>ch.classList.remove('active'));
      b.classList.add('active');
    });
    episodesDiv.appendChild(b);
    if(ep===1){
      // auto-select first episode
      b.click();
    }
  }
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

function closePlayer(){
  const modal = document.getElementById('playerModal');
  const video = document.getElementById('player');
  video.pause();
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

document.getElementById('closeBtn').addEventListener('click', closePlayer);
window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closePlayer(); });

buildCatalog();
