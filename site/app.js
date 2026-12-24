'use strict';
const views={
  source:{image:'assets/interface-source.png',alt:'Source Harmonics panel showing four Mantra vowels, the stereo vowel pad and Glide',caption:'<strong>Play the choir.</strong> Choose Please Hold, press Freeze during an echo and drag the pad. Move sideways to shift the vowels or up to deepen the voice.'},
  signal:{image:'assets/interface-signal.png',alt:'Actual FRACTAL RECALL interface showing its mirrored branching delay paths',caption:'<strong>Follow the echo.</strong> Mirrored L/R histories show the signal travelling through delay memory. Branch for layers, or use Pair and Scatter for clearer channel separation.'},
  motion:{image:'assets/interface-motion.png',alt:'Actual FRACTAL RECALL Melt and Motion controls',caption:'<strong>Let the edges melt.</strong> Wet pitch Shift and Drift, spectral brightness motion, Twin Rate and L/R Phase. Headphone 3D is a separate option; the dry input keeps its place.'},
  body:{image:'assets/interface-body.png',alt:'Actual FRACTAL RECALL pre-delay Body resonator controls',caption:'<strong>Excite an imaginary object.</strong> String, Wood, Metal or Glass resonators process audio before delay storage. Size, Decay, Dispersion and Coupling shape what the repeats inherit.'},
  lfo:{image:'assets/interface-lfo.png',alt:'Actual FRACTAL RECALL assignable LFO view',caption:'<strong>One source. Many consequences.</strong> Assign signed LFO depths to multiple controls. Your base settings stay saved; effective rings show movement. MOD OFF stops automatic movement.'}
};
const tabs=[...document.querySelectorAll('[data-view]')],image=document.getElementById('interface-image'),caption=document.getElementById('interface-caption'),panel=document.getElementById('interface-panel');
function selectView(tab,focus=false){const view=views[tab.dataset.view];tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});image.src=view.image;image.alt=view.alt;caption.innerHTML=view.caption;panel.setAttribute('aria-labelledby',tab.id);if(focus)tab.focus();}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectView(tab));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();selectView(tabs[next],true);}});});
const dialog=document.getElementById('image-dialog');document.getElementById('zoom-interface').addEventListener('click',()=>{const large=document.getElementById('dialog-image');large.src=image.src;large.alt=image.alt;dialog.showModal();});document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});

// Both players work as native audio elements until their transport is wired.
const takes = Array.from(document.querySelectorAll('.take'));
const playbackError = document.querySelector('.play-error');
function clockText(seconds) {
  const ticks = Math.max(0, Math.round(seconds));
  return Math.floor(ticks / 60) + ':' + String(ticks % 60).padStart(2, '0');
}
takes.forEach(take => {
  const audio = take.querySelector('audio');
  const label = audio.getAttribute('aria-label');
  const button = take.querySelector('button');
  const wave = take.querySelector('.wave');
  const range = wave.querySelector('input');
  const timer = take.querySelector('.timer');
  const update = () => {
    const duration = Number.isFinite(audio.duration) ? audio.duration : Number(range.max);
    const position = audio.ended ? 0 : audio.currentTime;
    range.max = String(duration);
    range.value = String(position);
    range.setAttribute('aria-valuetext', clockText(position) + ' of ' + clockText(duration));
    wave.style.setProperty('--pos', (position / duration * 100) + '%');
    const active = !audio.paused && !audio.ended;
    take.classList.toggle('playing', active);
    button.setAttribute('aria-label', (active ? 'Pause ' : 'Play ') + label);
    timer.textContent = clockText(position || active ? position : duration);
  };
  const failed = () => {
    playbackError.hidden = false;
    playbackError.textContent = 'Couldn’t play ' + label + '. Try the audio link directly. ';
    const link = document.createElement('a');
    link.href = audio.src;
    link.textContent = 'Open MP3 ↗';
    playbackError.append(link);
    update();
  };
  audio.addEventListener('play', () => {
    playbackError.hidden = true;
    update();
  });
  for (const event of ['timeupdate','loadedmetadata','pause','ended','seeked']) {
    audio.addEventListener(event, update);
  }
  audio.addEventListener('error', failed);
  button.addEventListener('click', () => {
    if (!audio.paused) { audio.pause(); return; }
    if (audio.ended) audio.currentTime = 0;
    audio.play().catch(error => { if (error.name !== 'AbortError') failed(); });
  });
  range.addEventListener('input', () => { audio.currentTime = Number(range.value); update(); });
  range.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const jump = ['ArrowLeft','ArrowDown'].includes(event.key) ? -1 : 1;
    audio.currentTime = Math.max(0, Math.min(Number(range.max), audio.currentTime + jump));
    update();
  });
  audio.hidden = true;
  button.hidden = wave.hidden = timer.hidden = false;
  take.classList.add('ready');
  update();
});

// Let only one recording play at a time, including playback started by native controls.
const recordings = document.querySelectorAll('audio, video');
for (const current of recordings) {
  current.addEventListener('play', () => {
    if (current.paused) return;
    for (const other of recordings) if (other !== current && !other.paused) other.pause();
  });
}
document.querySelectorAll('.screen').forEach(screen => {
  const film = screen.querySelector('video');
  const start = screen.querySelector('.start-film');
  const reveal = () => {
    film.controls = true;
    start.hidden = true;
  };
  start.addEventListener('click', () => {
    reveal();
    film.focus({preventScroll:true});
    film.play().catch(() => { film.controls = true; });
  });
  film.addEventListener('play', reveal);
  film.addEventListener('ended', () => {
    film.controls = false;
    start.hidden = false;
  });
  film.controls = false;
  start.hidden = false;
});
