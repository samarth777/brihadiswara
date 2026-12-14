const $=q=>document.querySelector(q), pad=n=>String(n).padStart(2,'0'), time=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))
const chapters=[0,3,7,12,18,26,32,38,45,49,51,55,63,68,74,80,87,90,94,102,107,112,115]
const names=['The shikhara','The temple precinct','Through the gopura','The first stone','The granite plinth','The inner walls','Carving the niches','The eastern gateway','The great hall','Lotus medallion','The threshold','Thirteen tiers','The vimana','An earthen ramp','Timber rollers','The ascent','Across the landing','Seating the crown','Stone lattice','The finial','Across the centuries','Darshan','Festival of lights']
const reel=$('#reel'), player=$('#player'), video=$('video'),sound=$('#sound'),audio=new Audio()
audio.preload='none';audio.loop=true;audio.volume=.6;audio.src='assets/veena.m4a'
function toggleMenu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function ambient(on){
 if(on)audio.play().catch(()=>ambient(false));else audio.pause()
 sound.setAttribute('aria-pressed',String(on));$('#soundtext').textContent=on?'Sound on':'Sound off'
}
sound.onclick=()=>ambient(audio.paused)
function nav(id,item,action){
 for(let direction of [-1,1]){
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',(direction<0?'Previous ':'Next ')+item)
 btn.innerHTML='<svg><use href="#arrow"/></svg>';btn.onclick=()=>action(direction);$(id).append(btn)
 }}
reel.innerHTML=names.map((name,i)=>'<button data-start="'+chapters[i]+'"><div><img loading="lazy" src="assets/s'+i+'.jpg" alt=""><small><svg><use href="#play"/></svg>'+time(chapters[i])+'</small></div>'+name+'</button>').join('')
const step=()=>reel.children[1].offsetLeft-reel.children[0].offsetLeft
nav('#chapnav','shots',dir=>reel.scrollBy({left:dir*step()*Math.max(1,Math.round(reel.clientWidth/step())),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))
function position(){
 let i=Math.round(reel.scrollLeft/step()),j=Math.min(23,i+Math.ceil(reel.clientWidth/step()))
 $('#range').textContent='Shots '+pad(i+1)+(j>i+1?' – '+pad(j):'')+' / 23'
 $('#chapnav').firstChild.disabled=reel.scrollLeft<3;$('#chapnav').lastChild.disabled=reel.scrollLeft+reel.clientWidth>=reel.scrollWidth-3
}
reel.onscroll=position;window.addEventListener('resize',position);position()
let resume=false
function watch(t){
 resume=!audio.paused;ambient(false)
 player.showModal();video.currentTime=t;video.play().catch(()=>{})
 $('#current').textContent=time(t)+' · '+names[chapters.findLastIndex(a=>a<=t)]
}
document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>watch(+b.dataset.start))
video.ontimeupdate=()=>$('#current').textContent=time(video.currentTime)+' · '+names[chapters.findLastIndex(a=>a<=video.currentTime)]
$('#close').onclick=()=>player.close()
player.onclick=e=>{if(e.target===player && !player.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentNode))player.close()}
player.onclose=()=>{video.pause();if(resume)ambient(true);if(location.hash.startsWith('#t='))history.replaceState(null,'',location.pathname)}
$('#share').onclick=async()=>{
 const url=location.href.split('#')[0]+'#t='+Math.floor(video.currentTime)
 try{await navigator.clipboard.writeText(url);$('#share').textContent='Link copied';setTimeout(()=>$('#share').textContent='Copy moment link ↗',1800)}
 catch{prompt('Copy this moment',url)}
}
function hash(){if(/^#t=\d+$/.test(location.hash))watch(Math.min(119,+location.hash.slice(3)))}
window.addEventListener('hashchange',hash);hash()
const pairs=[[2912,0],[1002,7],[1136,8],[1256,10],[1970,15],[2605,20]]
let ix=0
function pair(d){
 ix=(ix+d+pairs.length)%pairs.length
 const [f,n]=pairs[ix]
 $('#beauty').src='assets/film'+f+'.jpg';$('#clay').src='assets/clay'+f+'.jpg'
 $('#pairno').textContent=pad(ix+1)+' / 06';$('#pairname').textContent=names[n]
}
nav('#pairnav','camera',pair);pair(0)
$('#wipe').oninput=e=>$('#compare').style.setProperty('--split',e.target.value+'%')
const study=$('#model'),observer=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 observer.disconnect()
 import('./crown.js').then(m=>m.mount(study)).catch(()=>$('#hint').textContent='Shikhara · still view')
},{rootMargin:'300px'})
observer.observe(study)
