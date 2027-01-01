const fs = require('fs');
const path = require('path');

const base = '/e/awwwards-sites';

function getRepo(p) {
  const rel = p.replace(base + '/', '');
  const parts = rel.split('/');
  return parts.length >= 2 ? parts[0] + '/' + parts[1] : parts[0];
}

function winPath(p) {
  return p.replace('/e/', 'E:/').replace(/\//g, '/');
}

const TEMP = process.env.TEMP || 'C:/Users/Mahmoud/AppData/Local/Temp';
const images = fs.readFileSync(TEMP + '/all_images.txt','utf8').trim().split('\n').filter(Boolean);
const videos = fs.readFileSync(TEMP + '/all_videos.txt','utf8').trim().split('\n').filter(Boolean);

const imgByRepo = {};
images.forEach(p => {
  const r = getRepo(p);
  if (!imgByRepo[r]) imgByRepo[r] = [];
  imgByRepo[r].push(p);
});

const vidByRepo = {};
videos.forEach(p => {
  const r = getRepo(p);
  if (!vidByRepo[r]) vidByRepo[r] = [];
  vidByRepo[r].push(p);
});

const repos = {};
const allRepos = new Set([...Object.keys(imgByRepo), ...Object.keys(vidByRepo)]);
allRepos.forEach(repo => {
  const parts = repo.split('/');
  repos[repo] = {
    category: parts[0],
    name: parts[1] || parts[0],
    images: (imgByRepo[repo] || []).slice(0, 150).map(winPath),
    videos: (vidByRepo[repo] || []).slice(0, 30).map(winPath)
  };
});

console.log('Repos:', Object.keys(repos).length);
console.log('Images:', Object.values(repos).reduce((s,r) => s + r.images.length, 0));
console.log('Videos:', Object.values(repos).reduce((s,r) => s + r.videos.length, 0));

fs.writeFileSync(TEMP + '/gallery_data.json', JSON.stringify(repos));
console.log('Done: ' + TEMP + '/gallery_data.json');
