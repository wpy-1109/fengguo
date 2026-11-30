const menu = document.querySelector("#musicMenu");
const openBtn = document.querySelector("#musicLib");
const list = document.querySelector("#musicList");
const audio = new Audio();
audio.loop = true;
audio.preload = "none";
let tracks = [];
let current = "field";

function farm(){return window.fengguoFarm}
function owned(track){return !track.price || (farm()?.tracks() || []).includes(track.id)}
function muted(){const info = farm()?.music(); return !info || info.silent || !(info.volume > 0)}

function apply(){
  const api = farm();
  const track = tracks.find(item => item.id === current);
  if(!api || !track) return;
  if(!track.file || !owned(track)){
    audio.pause();
    api.hold(false);
  }else{
    if(audio.dataset.id !== track.id){audio.src = track.file; audio.dataset.id = track.id}
    const info = api.music();
    audio.volume = Math.max(0, Math.min(1, info.volume || .45));
    api.hold(true);
    if(muted() || !info.live) audio.pause();
    else audio.play().catch(err=>console.error("曲目没有播放", err&&err.message));
  }
  render();
}

function render(){
  if(!list) return;
  const coins = farm()?.coins?.() ?? 0;
  list.replaceChildren();
  for(const track of tracks){
    const row = document.createElement("li");
    const have = owned(track);
    const fileOn = !!track.file && audio.dataset.id===track.id && !audio.paused;
    const live = have && !muted() && (track.file ? fileOn : current===track.id);
    row.className = live ? "is-playing" : have ? "is-owned" : "is-locked";
    const text = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = track.title;
    const meta = document.createElement("small");
    meta.textContent = track.kind === "recording" ? `${track.performer} · 公有领域录音` : track.price ? "原创短曲" : "随季原创";
    text.append(name, meta);
    const button = document.createElement("button");
    button.type = "button";
    if(!have){
      const short = Math.max(0, track.price - coins);
      button.textContent = short ? `还差 ${short}` : `${track.price} 金币`;
      button.disabled = !!short;
      button.addEventListener("click", event => {event.stopPropagation(); if(farm()?.spend(track.price, track.id)){current = track.id; apply()}});
    }else if(live){
      button.textContent = "播放中";
      button.disabled = true;
    }else{
      button.textContent = "播放";
      button.addEventListener("click", event => {event.stopPropagation(); current = track.id; apply()});
    }
    row.append(text, button);
    list.append(row);
  }
}

function setOpen(open){
  if(!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute("aria-expanded", open ? "true" : "false");
  if(open){const wear = document.querySelector("#wearlist"); if(wear) wear.hidden = true; render()}
}

openBtn?.addEventListener("click", event => {event.stopPropagation(); setOpen(menu.hidden)});
document.addEventListener("click", event => {if(menu && !menu.hidden && !menu.contains(event.target) && event.target !== openBtn) setOpen(false)});
window.addEventListener("fengguo-music", apply);
audio.addEventListener("play", render);
audio.addEventListener("pause", render);

fetch("./music/MANIFEST.json").then(res => res.json()).then(data => {tracks = data.tracks || []; render()}).catch(() => {if(list) list.textContent = "曲目没有载入"});
