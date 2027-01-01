const fs = require('fs');
const TEMP = process.env.TEMP || 'C:/Users/Mahmoud/AppData/Local/Temp';
const repos = JSON.parse(fs.readFileSync(TEMP + '/gallery_data.json', 'utf8'));

const categories = {
  '01-awwwards-clones': { label: 'Awwwards Clones', color: '#e8b86d' },
  '02-apple-product':   { label: 'Apple Products', color: '#a0c4ff' },
  '03-fashion-agency':  { label: 'Fashion & Agency', color: '#ffb3c6' },
  '04-gaming':          { label: 'Gaming', color: '#b5ead7' },
  '05-hidden-gems':     { label: 'Hidden Gems', color: '#c9b1ff' },
  '06-saas-modern':     { label: 'SaaS Modern', color: '#ffddd2' },
  '07-new-batch':       { label: 'New Batch', color: '#98f5e1' },
};

// Sort repos by category then name
const sortedRepos = Object.entries(repos)
  .filter(([, r]) => r.images.length > 0 || r.videos.length > 0)
  .sort((a, b) => {
    if (a[1].category !== b[1].category) return a[1].category.localeCompare(b[1].category);
    return a[1].name.localeCompare(b[1].name);
  });

function imgCard(p) {
  const fname = p.split(/[\\/]/).pop();
  const ext = fname.split('.').pop().toLowerCase();
  return `<div class="card img-card" title="${fname}" onclick="openFull('file:///${p.replace(/\\/g,'/')}')">
  <img loading="lazy" src="file:///${p.replace(/\\/g,'/')}" onerror="this.parentElement.style.display='none'">
  <div class="card-label">${fname}</div>
</div>`;
}

function vidCard(p) {
  const fname = p.split(/[\\/]/).pop();
  return `<div class="card vid-card" title="${fname}">
  <video preload="none" muted loop controls
    onmouseenter="this.play()"
    onmouseleave="this.pause();this.currentTime=0"
    src="file:///${p.replace(/\\/g,'/')}">
  </video>
  <div class="card-label card-label-vid">▶ ${fname}</div>
</div>`;
}

// Build sidebar items
let sidebarItems = '';
const catGroups = {};
sortedRepos.forEach(([key, r]) => {
  if (!catGroups[r.category]) catGroups[r.category] = [];
  catGroups[r.category].push([key, r]);
});

Object.entries(catGroups).forEach(([cat, items]) => {
  const info = categories[cat] || { label: cat, color: '#888' };
  sidebarItems += `<div class="cat-header" style="color:${info.color}">${info.label} <span class="cat-count">${items.length}</span></div>`;
  items.forEach(([key, r]) => {
    const total = r.images.length + r.videos.length;
    sidebarItems += `<div class="repo-item" data-repo="${key}" onclick="filterRepo('${key}')">
  <span class="repo-name">${r.name}</span>
  <span class="repo-count">${total}</span>
</div>`;
  });
});

// Build gallery sections
let gallerySections = '';
sortedRepos.forEach(([key, r]) => {
  const catInfo = categories[r.category] || { label: r.category, color: '#888' };
  const total = r.images.length + r.videos.length;
  if (total === 0) return;

  const imgCards = r.images.map(imgCard).join('\n');
  const vidCards = r.videos.map(vidCard).join('\n');

  gallerySections += `<section class="repo-section" data-repo="${key}" data-cat="${r.category}">
  <div class="section-header">
    <h2 class="section-title">
      <span class="cat-badge" style="background:${catInfo.color}20;color:${catInfo.color};border-color:${catInfo.color}40">${catInfo.label}</span>
      ${r.name}
    </h2>
    <div class="section-meta">
      ${r.images.length > 0 ? `<span>🖼 ${r.images.length} images</span>` : ''}
      ${r.videos.length > 0 ? `<span>🎬 ${r.videos.length} videos</span>` : ''}
    </div>
  </div>
  <div class="cards-grid">
    ${vidCards}
    ${imgCards}
  </div>
</section>`;
});

const totalImgs = sortedRepos.reduce((s,[,r]) => s+r.images.length, 0);
const totalVids = sortedRepos.reduce((s,[,r]) => s+r.videos.length, 0);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Awwwards Assets Gallery</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0a0a0c;
    --surface: #111115;
    --surface2: #18181e;
    --border: rgba(255,255,255,0.07);
    --text: #e8e8f0;
    --text-dim: #6b6b80;
    --accent: #7c6af5;
    --sidebar-w: 260px;
  }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: 'Inter', system-ui, sans-serif; display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  #sidebar {
    width: var(--sidebar-w);
    height: 100vh;
    overflow-y: auto;
    background: var(--surface);
    border-right: 1px solid var(--border);
    flex-shrink: 0;
    padding: 0 0 2rem;
  }
  #sidebar::-webkit-scrollbar { width: 4px; }
  #sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .sidebar-header {
    position: sticky; top: 0; z-index: 10;
    background: var(--surface);
    padding: 1rem;
    border-bottom: 1px solid var(--border);
  }
  .sidebar-title { font-size: 0.85rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
  .sidebar-stats { font-size: 0.72rem; color: var(--text-dim); margin-top: 0.25rem; }

  .search-box {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-size: 0.8rem;
    padding: 0.5rem 0.75rem;
    margin-top: 0.75rem;
    outline: none;
  }
  .search-box:focus { border-color: var(--accent); }

  .btn-all {
    display: block;
    width: calc(100% - 2rem);
    margin: 0.75rem 1rem 0;
    padding: 0.45rem 0.75rem;
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
  }
  .btn-all:hover { background: #9585ff; }

  .cat-header {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 1rem 1rem 0.35rem;
    opacity: 0.8;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .cat-count { background: rgba(255,255,255,0.07); border-radius: 10px; padding: 0 6px; font-size: 0.6rem; }

  .repo-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.3rem 1rem;
    cursor: pointer;
    border-radius: 4px;
    margin: 0 0.5rem;
    transition: background 0.15s;
  }
  .repo-item:hover, .repo-item.active { background: rgba(124,106,245,0.15); }
  .repo-item.active .repo-name { color: var(--accent); }
  .repo-name { font-size: 0.75rem; color: var(--text-dim); truncate: ellipsis; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 185px; }
  .repo-item:hover .repo-name { color: var(--text); }
  .repo-count { font-size: 0.65rem; color: var(--text-dim); flex-shrink: 0; }

  /* MAIN */
  #main {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem 1.5rem 4rem;
  }
  #main::-webkit-scrollbar { width: 6px; }
  #main::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border);
  }
  .top-title { font-size: 1.1rem; font-weight: 700; }
  .top-stats { font-size: 0.78rem; color: var(--text-dim); }

  .filters { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
  .filter-btn {
    padding: 0.3rem 0.85rem;
    border-radius: 20px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-dim);
    transition: all 0.15s;
  }
  .filter-btn:hover { border-color: var(--accent); color: var(--text); }
  .filter-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }

  /* SECTIONS */
  .repo-section { margin-bottom: 2.5rem; }
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--border);
  }
  .section-title { font-size: 0.9rem; font-weight: 700; display: flex; align-items: center; gap: 0.5rem; }
  .cat-badge {
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    border: 1px solid;
  }
  .section-meta { font-size: 0.7rem; color: var(--text-dim); display: flex; gap: 0.75rem; }

  /* GRID */
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 0.5rem;
  }

  /* CARDS */
  .card {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    aspect-ratio: 16/10;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.2s;
  }
  .card:hover { border-color: var(--accent); transform: scale(1.02); z-index: 2; }

  .img-card img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
  }
  .vid-card video {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
  }

  .card-label {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    background: linear-gradient(transparent, rgba(0,0,0,0.85));
    padding: 1rem 0.5rem 0.4rem;
    font-size: 0.58rem;
    color: rgba(255,255,255,0.7);
    opacity: 0;
    transition: opacity 0.2s;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .card:hover .card-label { opacity: 1; }
  .card-label-vid { background: linear-gradient(transparent, rgba(124,106,245,0.7)); opacity: 1; }

  /* LIGHTBOX */
  #lightbox {
    display: none;
    position: fixed; inset: 0; z-index: 1000;
    background: rgba(0,0,0,0.95);
    align-items: center;
    justify-content: center;
    cursor: zoom-out;
  }
  #lightbox.show { display: flex; }
  #lightbox img { max-width: 90vw; max-height: 90vh; border-radius: 8px; }
  #lightbox-close {
    position: fixed; top: 1rem; right: 1.5rem;
    font-size: 2rem; color: #fff; cursor: pointer; line-height: 1;
  }
  #lightbox-path {
    position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%);
    font-size: 0.72rem; color: rgba(255,255,255,0.5);
    background: rgba(0,0,0,0.5); padding: 0.4rem 1rem; border-radius: 20px;
    max-width: 80vw; text-align: center; word-break: break-all;
    cursor: pointer;
  }
  #lightbox-path:hover { color: rgba(255,255,255,0.9); }

  /* EMPTY */
  .no-results { text-align: center; padding: 4rem 2rem; color: var(--text-dim); font-size: 0.9rem; }
</style>
</head>
<body>

<!-- SIDEBAR -->
<nav id="sidebar">
  <div class="sidebar-header">
    <div class="sidebar-title">Assets Gallery</div>
    <div class="sidebar-stats">${totalImgs.toLocaleString()} images · ${totalVids.toLocaleString()} videos · ${sortedRepos.length} repos</div>
    <input class="search-box" type="text" placeholder="Search repos..." oninput="searchRepos(this.value)" />
    <button class="btn-all" onclick="showAll()">Show All</button>
  </div>
  ${sidebarItems}
</nav>

<!-- MAIN -->
<main id="main">
  <div class="top-bar">
    <div class="top-title" id="top-title">All Assets</div>
    <div class="top-stats" id="top-stats">${totalImgs.toLocaleString()} images · ${totalVids.toLocaleString()} videos</div>
  </div>

  <div class="filters" id="filters">
    <button class="filter-btn active" onclick="filterCat('all', this)">All</button>
    <button class="filter-btn" onclick="filterCat('01-awwwards-clones', this)" style="border-color:#e8b86d40;color:#e8b86d">Awwwards Clones</button>
    <button class="filter-btn" onclick="filterCat('02-apple-product', this)" style="border-color:#a0c4ff40;color:#a0c4ff">Apple Products</button>
    <button class="filter-btn" onclick="filterCat('03-fashion-agency', this)" style="border-color:#ffb3c640;color:#ffb3c6">Fashion</button>
    <button class="filter-btn" onclick="filterCat('04-gaming', this)" style="border-color:#b5ead740;color:#b5ead7">Gaming</button>
    <button class="filter-btn" onclick="filterCat('05-hidden-gems', this)" style="border-color:#c9b1ff40;color:#c9b1ff">Hidden Gems</button>
    <button class="filter-btn" onclick="filterCat('06-saas-modern', this)" style="border-color:#ffddd240;color:#ffddd2">SaaS</button>
    <button class="filter-btn" onclick="filterType('images', this)">🖼 Images only</button>
    <button class="filter-btn" onclick="filterType('videos', this)">🎬 Videos only</button>
  </div>

  <div id="gallery">
    ${gallerySections}
  </div>
  <div class="no-results" id="no-results" style="display:none">No assets found</div>
</main>

<!-- LIGHTBOX -->
<div id="lightbox" onclick="closeLightbox()">
  <span id="lightbox-close" onclick="closeLightbox()">×</span>
  <img id="lightbox-img" src="" alt="">
  <div id="lightbox-path" onclick="copyPath(event)">Click to copy path</div>
</div>

<script>
let currentFilter = 'all';
let currentTypeFilter = 'all';
let currentRepo = null;

function showAll() {
  currentRepo = null;
  currentFilter = 'all';
  currentTypeFilter = 'all';
  document.querySelectorAll('.repo-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.filter-btn').forEach(el => el.classList.remove('active'));
  document.querySelector('.filter-btn').classList.add('active');
  document.querySelectorAll('.repo-section').forEach(s => { s.style.display = ''; });
  document.querySelectorAll('.card').forEach(c => { c.style.display = ''; });
  document.getElementById('top-title').textContent = 'All Assets';
  document.getElementById('no-results').style.display = 'none';
}

function filterRepo(repoKey) {
  currentRepo = repoKey;
  document.querySelectorAll('.repo-item').forEach(el => {
    el.classList.toggle('active', el.dataset.repo === repoKey);
  });
  document.querySelectorAll('.repo-section').forEach(s => {
    s.style.display = s.dataset.repo === repoKey ? '' : 'none';
  });
  document.getElementById('top-title').textContent = repoKey.split('/')[1] || repoKey;
  document.getElementById('no-results').style.display = 'none';
  document.getElementById('main').scrollTop = 0;
}

function filterCat(cat, btn) {
  currentFilter = cat;
  currentRepo = null;
  document.querySelectorAll('.filter-btn').forEach(el => el.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.repo-item').forEach(el => el.classList.remove('active'));

  document.querySelectorAll('.repo-section').forEach(s => {
    const show = cat === 'all' || s.dataset.cat === cat;
    s.style.display = show ? '' : 'none';
  });

  applyTypeFilter();
  document.getElementById('main').scrollTop = 0;
}

function filterType(type, btn) {
  currentTypeFilter = currentTypeFilter === type ? 'all' : type;
  document.querySelectorAll('.filter-btn').forEach(el => {
    if (el.textContent.includes('Images only') || el.textContent.includes('Videos only')) {
      el.classList.remove('active');
    }
  });
  if (currentTypeFilter !== 'all') btn.classList.add('active');
  applyTypeFilter();
}

function applyTypeFilter() {
  document.querySelectorAll('.repo-section').forEach(s => {
    if (s.style.display === 'none') return;
    if (currentTypeFilter === 'images') {
      s.querySelectorAll('.vid-card').forEach(c => c.style.display = 'none');
      s.querySelectorAll('.img-card').forEach(c => c.style.display = '');
    } else if (currentTypeFilter === 'videos') {
      s.querySelectorAll('.img-card').forEach(c => c.style.display = 'none');
      s.querySelectorAll('.vid-card').forEach(c => c.style.display = '');
    } else {
      s.querySelectorAll('.card').forEach(c => c.style.display = '');
    }
  });
}

function searchRepos(q) {
  const lower = q.toLowerCase();
  document.querySelectorAll('.repo-item').forEach(el => {
    const name = el.querySelector('.repo-name').textContent.toLowerCase();
    el.style.display = name.includes(lower) ? '' : 'none';
  });
}

function openFull(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const pathEl = document.getElementById('lightbox-path');
  img.src = src;
  pathEl.textContent = decodeURIComponent(src.replace('file:///', ''));
  pathEl.dataset.path = decodeURIComponent(src.replace('file:///', ''));
  lb.classList.add('show');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
  document.getElementById('lightbox-img').src = '';
}

function copyPath(e) {
  e.stopPropagation();
  const p = e.currentTarget.dataset.path;
  navigator.clipboard.writeText(p).then(() => {
    e.currentTarget.textContent = '✓ Copied!';
    setTimeout(() => { e.currentTarget.textContent = p; }, 1500);
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// Intersection observer for lazy loading sections
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('video[preload="none"]').forEach(v => {
        v.preload = 'metadata';
      });
    }
  });
}, { rootMargin: '200px' });
document.querySelectorAll('.repo-section').forEach(s => sectionObserver.observe(s));
</script>
</body>
</html>`;

fs.writeFileSync('E:/awwwards-sites/GALLERY.html', html);
console.log('Done! E:/awwwards-sites/GALLERY.html');
console.log('Size:', Math.round(fs.statSync('E:/awwwards-sites/GALLERY.html').size / 1024) + 'KB');
