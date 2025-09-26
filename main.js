(function() {
    document.addEventListener("DOMContentLoaded", () => {
        // --- ORIGINAL CACHED ELEMENTS ---
        const pageContent = document.querySelector('.page-content');
        const canvas = document.getElementById('constellation-canvas');
        const spaceModeBtn = document.getElementById('space-mode-btn');
        const navLinksContainer = document.querySelector('.nav-links');
        const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
        const spaceClockContainer = document.getElementById('space-mode-container');
        const spaceClockTime = document.getElementById('space-clock-time');
        const spaceClockDate = document.getElementById('space-clock-date');
        const todoToggleBtn = document.getElementById('todo-toggle-btn');
        const todoContainer = document.getElementById('todo-container');
        const pdfViewerToggleBtn = document.getElementById('pdf-viewer-toggle-btn');
        const pdfViewerContainer = document.getElementById('pdf-viewer-container');
        const pdfFrame = document.getElementById('pdf-frame');
        const pdfViewerFrameContainer = document.querySelector('.pdf-viewer-frame-container');
        const pdfNavButtons = document.querySelectorAll('.pdf-nav-btn');
        // --- ADD THIS ELEMENT TO YOUR CACHED ELEMENTS AT THE TOP ---
const pdfOpenLink = document.getElementById('pdf-open-link');

// --- THEN, UPDATE THE EXISTING EVENT LISTENER ---
if (pdfNavButtons) {
    pdfNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pdfSrc = button.dataset.src;
            if (pdfSrc) {
                if (pdfFrame) pdfFrame.src = pdfSrc;
                if (pdfOpenLink) pdfOpenLink.href = pdfSrc; // <-- ADD THIS LINE
                pdfNavButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                currentPdfZoom = 1.0;
                applyZoom();
            }
        });
    });
}
        const pdfCloseBtn = document.getElementById('pdf-close-btn');
        const pdfZoomInBtn = document.getElementById('pdf-zoom-in-btn');
        const pdfZoomOutBtn = document.getElementById('pdf-zoom-out-btn');
        let currentPdfZoom = 1.0;

        // --- ADD-ON CACHED ELEMENTS ---
        const batteryContainer = document.getElementById('battery-container');
        const batteryLevel = document.getElementById('battery-level');
        const playerContainer = document.getElementById('local-player-container');
        const playerToggleBtn = document.getElementById('local-player-toggle-btn');
        const playerCloseBtn = document.getElementById('player-close-btn');
        const audio = document.getElementById('audio-source');
        const songTitle = document.getElementById('song-title');
        const progressBar = document.getElementById('progress-bar');
        const currentTimeEl = document.getElementById('current-time');
        const durationEl = document.getElementById('duration');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const shuffleBtn = document.getElementById('shuffle-btn');
        const repeatBtn = document.getElementById('repeat-btn');
        const playlistEl = document.getElementById('playlist');
        // 👇 NEWLY ADDED ELEMENT
        const todoCloseBtn = document.getElementById('todo-close-btn');

        // --- PDF, TODO, BATTERY LOGIC (WITH PLAYER AWARENESS) ---
        function applyZoom() { if (pdfFrame) pdfFrame.style.transform = `scale(${currentPdfZoom})`; }
        if (pdfViewerToggleBtn) { pdfViewerToggleBtn.addEventListener('click', () => { if (pdfViewerContainer) pdfViewerContainer.classList.toggle('active'); if (todoContainer) todoContainer.classList.remove('active'); if (playerContainer) playerContainer.classList.remove('active'); }); }
        if (pdfCloseBtn) { pdfCloseBtn.addEventListener('click', () => { if (pdfViewerContainer) pdfViewerContainer.classList.remove('active'); currentPdfZoom = 1.0; applyZoom(); }); }
        if (pdfNavButtons) { pdfNavButtons.forEach(button => { button.addEventListener('click', () => { const pdfSrc = button.dataset.src; if (pdfSrc) { if (pdfFrame) pdfFrame.src = pdfSrc; pdfNavButtons.forEach(btn => btn.classList.remove('active')); button.classList.add('active'); currentPdfZoom = 1.0; applyZoom(); } }); }); }
        if (pdfZoomInBtn) { pdfZoomInBtn.addEventListener('click', () => { currentPdfZoom += 0.2; applyZoom(); }); }
        if (pdfZoomOutBtn) { pdfZoomOutBtn.addEventListener('click', () => { currentPdfZoom = Math.max(1.0, currentPdfZoom - 0.2); applyZoom(); }); }
        if (pdfViewerFrameContainer) { pdfViewerFrameContainer.addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); const zoomAmount = e.deltaY * -0.005; currentPdfZoom += zoomAmount; currentPdfZoom = Math.max(1.0, currentPdfZoom); applyZoom(); } }, { passive: false }); }
        if (todoToggleBtn) { todoToggleBtn.addEventListener('click', () => { if (todoContainer) todoContainer.classList.toggle('active'); if (pdfViewerContainer) pdfViewerContainer.classList.remove('active'); if (playerContainer) playerContainer.classList.remove('active'); }); }
        // 👇 NEWLY ADDED LOGIC
        if (todoCloseBtn) { todoCloseBtn.addEventListener('click', () => { if (todoContainer) todoContainer.classList.remove('active'); }); }
        function updateBatteryStatus(battery) { if (!batteryContainer || !batteryLevel) return; batteryLevel.textContent = `${Math.floor(battery.level * 100)}%`; batteryContainer.classList.toggle('charging', battery.charging); }
        function initBattery() { if ('getBattery' in navigator) { navigator.getBattery().then(battery => { updateBatteryStatus(battery); battery.addEventListener('chargingchange', () => updateBatteryStatus(battery)); battery.addEventListener('levelchange', () => updateBatteryStatus(battery)); }).catch(err => { console.error("Could not get battery status:", err); if (batteryContainer) batteryContainer.style.display = 'none'; }); } else { console.warn("Battery Status API not supported."); if (batteryContainer) batteryContainer.style.display = 'none'; } }

        // --- PLAYER LOGIC MODULE ---
        const songs = [
            { title: "One Summer's Day", src: 'music/One Summer s Day (from  Spirited Away ).mp3' },
            { title: 'Merry-Go-Round of Life', src: 'music/Merry-Go-Round of Life (from  Howl s Moving Castle ).mp3' },
            { title: 'A Town with an Ocean View', src: 'music/A Town with an Ocean View (from  Kiki s Delivery Service ).mp3' },
            { title: 'Bygone Days', src: 'music/Bygone Days (from  Porco Rosso ).mp3' },
            { title: 'Kiki\'s Delivery Service', src: "music/Kiki s Delivery Service (from  Kiki s Delivery Service ).mp3" },
            { title: 'My Neighbour TOTORO', src: 'music/My Neighbour TOTORO.mp3' },
            { title: 'Mother’s Broom', src: "music/Mother’s Broom (from  Kiki s Delivery Service ).mp3" },
            { title: 'Fireworks Festival', src: 'music/Fireworks Festival.mp3' },
            { title: 'Summer of Goodbye', src: 'music/Summer of Goodbye [From  From up on Poppy Hill ] (Piano Version).mp3' },
            { title: 'Summer', src: 'music/Summer.mp3' },
            { title: 'The Legend of Ashitaka', src: 'music/The Legend of Ashitaka (Symphonic Suite  Princess Mononoke  _ Live).mp3' },
            { title: 'The Wind Rises Suite No.2', src: 'music/The Wind Rises  Suite No.2 for Balalaika, Bayan, Guitar and Small Orchestra - A Journey (Dream....mp3' },
            { title: 'The Person I Want to See', src: 'music/毎朝一番に会いたい人.mp3' }
        ];
        let songIndex = 0, isPlaying = false, isShuffle = false, repeatMode = 'none';
        
        function loadSong(song) { if (songTitle) songTitle.textContent = song.title; if (audio) audio.src = song.src; updatePlaylistUI(); }
        function populatePlaylist() { if (!playlistEl) return; playlistEl.innerHTML = ''; songs.forEach((song, index) => { const li = document.createElement('li'); li.textContent = song.title; li.classList.add('playlist-item'); li.setAttribute('data-index', index); li.addEventListener('click', () => { songIndex = index; loadSong(songs[songIndex]); playSong(); }); playlistEl.appendChild(li); }); }
        function updatePlaylistUI() { const items = document.querySelectorAll('.playlist-item'); items.forEach((item, index) => { if (item) { if (index === songIndex) { item.classList.add('active-song'); item.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } else { item.classList.remove('active-song'); } } }); }
        function playSong() { isPlaying = true; if (playerContainer) playerContainer.classList.add('playing'); if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>'; if (audio) audio.play(); }
        function pauseSong() { isPlaying = false; if (playerContainer) playerContainer.classList.remove('playing'); if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-play"></i>'; if (audio) audio.pause(); }
        function playPause() { isPlaying ? pauseSong() : playSong(); }
        function nextSong() { if (isShuffle) { let newIndex; do { newIndex = Math.floor(Math.random() * songs.length); } while (songs.length > 1 && newIndex === songIndex); songIndex = newIndex; } else { songIndex = (songIndex + 1) % songs.length; } loadSong(songs[songIndex]); playSong(); }
        function prevSong() { songIndex = (songIndex - 1 + songs.length) % songs.length; loadSong(songs[songIndex]); playSong(); }
        function updateProgressBar(e) { if (isPlaying && audio.duration) { const { duration, currentTime } = e.srcElement; const progressPercent = (currentTime / duration) * 100; if (progressBar) { progressBar.value = progressPercent; progressBar.style.setProperty('--progress-percent', `${progressPercent}%`); } if (currentTimeEl) currentTimeEl.textContent = formatTime(currentTime); if (durationEl) durationEl.textContent = formatTime(duration); } }
        function setProgress(e) { if (audio.duration) { audio.currentTime = (e.target.value / 100) * audio.duration; if (progressBar) progressBar.style.setProperty('--progress-percent', `${e.target.value}%`); } }
        function handleSongEnd() { if (repeatMode === 'one') { audio.currentTime = 0; playSong(); return; } if (isShuffle) { nextSong(); return; } if (repeatMode === 'all') { nextSong(); } else { if (songIndex < songs.length - 1) { nextSong(); } else { pauseSong(); } } }
        function toggleShuffle() { isShuffle = !isShuffle; if (shuffleBtn) shuffleBtn.classList.toggle('active', isShuffle); }
        function toggleRepeat() { if (repeatMode === 'none') { repeatMode = 'all'; if (repeatBtn) { repeatBtn.classList.add('active'); repeatBtn.innerHTML = '<i class="fas fa-redo"></i>'; } } else if (repeatMode === 'all') { repeatMode = 'one'; if (repeatBtn) repeatBtn.innerHTML = '<b>1</b>'; } else { repeatMode = 'none'; if (repeatBtn) { repeatBtn.classList.remove('active'); repeatBtn.innerHTML = '<i class="fas fa-redo"></i>'; } } }
        function formatTime(seconds) { const minutes = Math.floor(seconds / 60); const secs = Math.floor(seconds % 60); return `${minutes}:${secs < 10 ? '0' : ''}${secs}`; }

        // --- ORIGINAL SCRIPT CORE ---
        AOS.init({ duration: 800, once: false, mirror: true, offset: 100 });
        const originalProgressBar = document.querySelector('.progress-bar');
        const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
        const transitionOverlay = document.getElementById('transition-overlay');
        const tagline = document.querySelector(".hero-content .tagline");
        const allNavLinks = document.querySelectorAll('.nav-links a, .nav-logo');
        const sections = document.querySelectorAll('section[id], header[id]');
        const activeIndicator = document.querySelector('.active-indicator');
        const navLinks = document.querySelectorAll('.nav-links a');
        const spaceClockGreeting = document.getElementById('space-clock-greeting');
        const spaceClockYear = document.getElementById('space-clock-year');
        const todoForm = document.getElementById('todo-form');
        const todoInput = document.getElementById('todo-input');
        const todoList = document.getElementById('todo-list');
        let todos = [];
        const canvasCtx = canvas ? canvas.getContext('2d') : null;
        let dots = [], shootingStars = [], nebulae = [];
        function hslToRgb(h,s,l){let r,g,b;s/=100;l/=100;if(s===0){r=g=b=l;}else{const hue2rgb=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};const q=l<0.5?l*(1+s):l+s-l*s;const p=2*l-q;r=hue2rgb(p,q,h/360+1/3);g=hue2rgb(p,q,h/360);b=hue2rgb(p,q,h/360-1/3);}return`${Math.round(r*255)}, ${Math.round(g*255)}, ${Math.round(b*255)}`;}
        class Point{constructor(x,y,data){this.x=x;this.y=y;this.data=data;}}
        class Rectangle{constructor(x,y,w,h){this.x=x;this.y=y;this.w=w;this.h=h;}contains(point){return(point.x>=this.x-this.w&&point.x<=this.x+this.w&&point.y>=this.y-this.h&&point.y<=this.y+this.h);}intersects(range){return!(range.x-range.w>this.x+this.w||range.x+range.w<this.x-this.w||range.y-range.h>this.y+this.h||range.y+range.h<this.y-this.h);}}
        class QuadTree{constructor(boundary,capacity){this.boundary=boundary;this.capacity=capacity;this.points=[];this.divided=false;}subdivide(){let{x,y,w,h}=this.boundary;this.northwest=new QuadTree(new Rectangle(x-w/2,y-h/2,w/2,h/2),this.capacity);this.northeast=new QuadTree(new Rectangle(x+w/2,y-h/2,w/2,h/2),this.capacity);this.southwest=new QuadTree(new Rectangle(x-w/2,y+h/2,w/2,h/2),this.capacity);this.southeast=new QuadTree(new Rectangle(x+w/2,y+h/2,w/2,h/2),this.capacity);this.divided=true;}insert(point){if(!this.boundary.contains(point))return false;if(this.points.length<this.capacity){this.points.push(point);return true;}if(!this.divided)this.subdivide();return(this.northeast.insert(point)||this.northwest.insert(point)||this.southeast.insert(point)||this.southwest.insert(point));}query(range,found){if(!found)found=[];if(!this.boundary.intersects(range))return found;for(let p of this.points){if(range.contains(p))found.push(p);}if(this.divided){this.northwest.query(range,found);this.northeast.query(range,found);this.southwest.query(range,found);this.southeast.query(range,found);}return found;}}
        class DriftingNebula{constructor(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.vx=Math.random()*0.05-0.025;this.vy=Math.random()*0.05-0.025;this.radius=Math.random()*300+300;const hue=200+Math.random()*60;this.color1=`hsla(${hue}, 100%, 70%, 0.05)`;this.color2=`hsla(${hue}, 100%, 70%, 0)`;}update(){this.x+=this.vx;this.y+=this.vy;if(this.x+this.radius<0)this.x=canvas.width+this.radius;if(this.x-this.radius>canvas.width)this.x=-this.radius;if(this.y+this.radius<0)this.y=canvas.height+this.radius;if(this.y-this.radius>canvas.height)this.y=-this.radius;}draw(ctx){const gradient=ctx.createRadialGradient(this.x,this.y,this.radius*0.1,this.x,this.y,this.radius);gradient.addColorStop(0,this.color1);gradient.addColorStop(1,this.color2);ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);ctx.fill();}}
        let nextShootingStarTimestamp=Date.now()+200;
        function handleScroll(){let current='';if((window.innerHeight+window.scrollY)>=document.documentElement.scrollHeight-10){current='contact';}else{if(sections) sections.forEach(section=>{if(section.getBoundingClientRect().top<=75){current=section.id;}});};if(navLinks) navLinks.forEach(a=>{a.classList.remove('active');if(a.getAttribute('href').substring(1)===current){a.classList.add('active');}});updateActiveIndicator();const scrollTop=window.scrollY;const docHeight=document.documentElement.scrollHeight-window.innerHeight;const scrollPercent=(scrollTop/docHeight)*100;if(originalProgressBar) originalProgressBar.style.width=`${scrollPercent}%`;}
        function updateActiveIndicator(){const activeLink=document.querySelector('.nav-links a.active');if(activeLink&&window.innerWidth>768 && activeIndicator){activeIndicator.style.left=`${activeLink.offsetLeft}px`;activeIndicator.style.width=`${activeLink.offsetWidth}px`;}}
        function toggleMobileNav(){const isOpen=navLinksContainer.classList.toggle('nav-open');if(mobileNavOverlay) mobileNavOverlay.classList.toggle('active');if(pageContent) pageContent.classList.toggle('blurred');if(mobileNavToggle) {mobileNavToggle.setAttribute('aria-expanded',isOpen); mobileNavToggle.classList.toggle('is-active');}if(isOpen){anime({targets:'.nav-links li',translateY:[-20,0],opacity:[0,1],delay:anime.stagger(80,{start:200})});}}
        function getGreeting(){const hour=new Date().getHours();if(hour<12)return'Good morning';if(hour<18)return'Good afternoon';return'Good evening';}
        function updateClock(){if(!spaceClockTime) return; const now=new Date();const hours=now.getHours().toString().padStart(2,'0');const minutes=now.getMinutes().toString().padStart(2,'0');const year=now.getFullYear();const dateOptions={weekday:'long',month:'long',day:'numeric'};spaceClockTime.textContent=`${hours}:${minutes}`;if(spaceClockDate) spaceClockDate.textContent=now.toLocaleDateString(undefined,dateOptions);if(spaceClockYear) spaceClockYear.textContent=year;if(spaceClockGreeting) spaceClockGreeting.textContent=getGreeting();}
        function enterSpaceMode(){document.body.classList.add('space-mode-active');if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(err=>{console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);});}
        function exitSpaceMode(){document.body.classList.remove('space-mode-active'); if(playerContainer) playerContainer.classList.remove('active'); if(pdfViewerContainer) pdfViewerContainer.classList.remove('active'); if(todoContainer) todoContainer.classList.remove('active');}
        function saveTodos(){localStorage.setItem('todos',JSON.stringify(todos));}
        function loadTodos(){const storedTodos=localStorage.getItem('todos');if(storedTodos){todos=JSON.parse(storedTodos);}renderTodos();}
        function renderTodos(){if(!todoList)return;todoList.innerHTML='';todos.forEach((todo,index)=>{const li=document.createElement('li');li.setAttribute('data-index',index);if(todo.completed){li.classList.add('completed');}const span=document.createElement('span');span.textContent=todo.text;const deleteBtn=document.createElement('button');deleteBtn.classList.add('delete-btn');deleteBtn.innerHTML='<i class="fas fa-times"></i>';li.appendChild(span);li.appendChild(deleteBtn);todoList.appendChild(li);});}
        function addTodo(text){todos.push({text:text,completed:false});saveTodos();renderTodos();}
        function toggleTodo(index){todos[index].completed=!todos[index].completed;saveTodos();renderTodos();}
        function deleteTodo(index){todos.splice(index,1);saveTodos();renderTodos();}
        function setupCanvas(){if(!canvas)return;canvas.width=window.innerWidth;canvas.height=window.innerHeight;dots=[];nebulae=[new DriftingNebula(),new DriftingNebula()];const commonColors=['155, 176, 255','170, 191, 255','255, 255, 255','210, 221, 255','255, 244, 214'];const dotsDensity=window.innerWidth<768?8000:4500;const dotsCount=Math.floor((canvas.width*canvas.height)/dotsDensity);for(let i=0;i<dotsCount;i++){const x=Math.random()*canvas.width,y=Math.random()*canvas.height,z=Math.random();const base_vx=Math.random()*0.2-0.1,base_vy=Math.random()*0.2-0.1;let color;const randColorType=Math.random();if(randColorType<0.03){const hue=Math.random()<0.5?Math.random()*15:345+Math.random()*15;color=hslToRgb(hue,70+Math.random()*20,75+Math.random()*10);}else if(randColorType<0.08){const hue=270+Math.random()*30;color=hslToRgb(hue,70+Math.random()*20,75+Math.random()*10);}else{color=commonColors[Math.floor(Math.random()*commonColors.length)];}const dot={x,y,ox:x,oy:y,z,vx:base_vx*(z*0.7+0.3),vy:base_vy*(z*0.7+0.3),ovx:base_vx,ovy:base_vy,size:z*2.0+0.5,opacity:z*0.7+0.1,color:color,isPulsar:false,isBrightPulsar:false};if(Math.random()<0.90){dot.isPulsar=true;dot.pulsarPhase=Math.random()*Math.PI*2;dot.pulsarSpeed=(Math.random()*0.02+0.005);dot.baseSize=dot.size;dot.baseOpacity=dot.opacity;}if(z>0.95&&randColorType<0.08){dot.isBrightPulsar=true;dot.pulsarSpeed=(Math.random()*0.03+0.01);}dots.push(dot);}}
        function createShootingStar(){const side=Math.floor(Math.random()*2);const z=Math.random()*0.8+0.2;const star={x:side===0?Math.random()*canvas.width:0,y:side===0?0:Math.random()*canvas.height,z:z,tailLength:20*(z+0.5),opacity:1,isFast:false,isHypervelocity:false};const rand=Math.random();if(rand<0.20){star.isHypervelocity=true;star.vx=(Math.random()*10+25)*z;star.vy=(Math.random()*10+25)*z;star.tailLength=30*(z+0.5);}else if(rand<0.6){star.isFast=true;star.vx=(Math.random()*7+14)*z;star.vy=(Math.random()*7+14)*z;}else{star.vx=(Math.random()*4+6)*z;star.vy=(Math.random()*4+6)*z;}shootingStars.push(star);}
        function drawShootingStar(star){const tailStartX=star.x-star.vx*star.tailLength,tailStartY=star.y-star.vy*star.tailLength;canvasCtx.shadowBlur=20;const gradient=canvasCtx.createLinearGradient(star.x,star.y,tailStartX,tailStartY);let lineWidth,headSize;const scale=star.z*0.8+0.2;if(star.isHypervelocity){canvasCtx.shadowColor='rgba(226, 88, 214, 0.8)';gradient.addColorStop(0,`rgba(255, 0, 150, ${star.opacity})`);gradient.addColorStop(0.5,`rgba(138, 43, 226, ${star.opacity*0.8})`);gradient.addColorStop(1,'rgba(255, 20, 147, 0)');lineWidth=4*scale;headSize=3.5*scale;}else if(star.isFast){canvasCtx.shadowColor='rgba(173, 216, 230, 0.8)';gradient.addColorStop(0,`rgba(135, 206, 250, ${star.opacity})`);gradient.addColorStop(1,'rgba(0, 0, 139, 0)');lineWidth=3.5*scale;headSize=3*scale;}else{canvasCtx.shadowColor='rgba(255, 255, 255, 0.8)';gradient.addColorStop(0,`rgba(255, 255, 255, ${star.opacity})`);gradient.addColorStop(1,'rgba(255, 255, 255, 0)');lineWidth=3*scale;headSize=2.5*scale;}canvasCtx.beginPath();canvasCtx.moveTo(tailStartX,tailStartY);canvasCtx.lineTo(star.x,star.y);canvasCtx.strokeStyle=gradient;canvasCtx.lineWidth=lineWidth;canvasCtx.stroke();canvasCtx.beginPath();canvasCtx.arc(star.x,star.y,headSize,0,Math.PI*2);canvasCtx.fillStyle=`rgba(255, 255, 255, ${star.opacity*0.9})`;canvasCtx.fill();canvasCtx.shadowBlur=0;}
        function animateCanvas(){if(!canvasCtx)return;canvasCtx.clearRect(0,0,canvas.width,canvas.height);nebulae.forEach(n=>n.update());const boundary=new Rectangle(canvas.width/2,canvas.height/2,canvas.width/2,canvas.height/2);const qtree=new QuadTree(boundary,4);for(let dot of dots){qtree.insert(new Point(dot.x,dot.y,dot));}const REPULSION_RADIUS=90;const REPULSION_STRENGTH=0.7;const DOT_REPULSION_RADIUS=25;const DOT_REPULSION_STRENGTH=0.05;shootingStars.forEach(star=>{let range=new Rectangle(star.x,star.y,REPULSION_RADIUS,REPULSION_RADIUS);let pointsInRange=qtree.query(range);for(let point of pointsInRange){let dot=point.data;const dx=dot.x-star.x;const dy=dot.y-star.y;const distSq=dx*dx+dy*dy;if(distSq>0&&distSq<REPULSION_RADIUS*REPULSION_RADIUS){const dist=Math.sqrt(distSq);const forceFactor=Math.pow(1-(dist/REPULSION_RADIUS),2);const effectiveStrength=REPULSION_STRENGTH*(star.isHypervelocity?1.5:1);const forceMagnitude=forceFactor*effectiveStrength;dot.vx+=(dx/dist)*forceMagnitude;dot.vy+=(dy/dist)*forceMagnitude;}}});dots.forEach(dot=>{let range=new Rectangle(dot.x,dot.y,DOT_REPULSION_RADIUS,DOT_REPULSION_RADIUS);let pointsInRange=qtree.query(range);for(let otherPoint of pointsInRange){let otherDot=otherPoint.data;if(dot!==otherDot){const dx=otherDot.x-dot.x;const dy=otherDot.y-dot.y;const distSq=dx*dx+dy*dy;if(distSq>0&&distSq<DOT_REPULSION_RADIUS*DOT_REPULSION_RADIUS){const dist=Math.sqrt(distSq);const force=(DOT_REPULSION_RADIUS-dist)/dist*DOT_REPULSION_STRENGTH;dot.vx-=dx*force;dot.vy-=dy*force;}}}if(dot.isPulsar){dot.pulsarPhase+=dot.pulsarSpeed;const pulse=(Math.sin(dot.pulsarPhase)+1)/2;dot.size=dot.baseSize+pulse*0.8;dot.opacity=dot.baseOpacity+pulse*0.2;}const RESTORATION_STRENGTH=0.0005;dot.vx+=(dot.ox-dot.x)*RESTORATION_STRENGTH;dot.vy+=(dot.oy-dot.y)*RESTORATION_STRENGTH;dot.vx+=(dot.ovx-dot.vx)*0.05;dot.vy+=(dot.ovy-dot.vy)*0.05;dot.x+=dot.vx;dot.y+=dot.vy;if(dot.x<0||dot.x>canvas.width)dot.vx*=-1;if(dot.y<0||dot.y>canvas.height)dot.vy*=-1;});for(let i=shootingStars.length-1;i>=0;i--){const star=shootingStars[i];star.x+=star.vx;star.y+=star.vy;star.opacity-=0.007;const tailStartX=star.x-star.vx*star.tailLength,tailStartY=star.y-star.vy*star.tailLength;if(tailStartX>canvas.width||tailStartY>canvas.height||star.opacity<=0)shootingStars.splice(i,1);}nebulae.forEach(n=>n.draw(canvasCtx));shootingStars.forEach(star=>{if(star.z<0.5)drawShootingStar(star);});dots.sort((a,b)=>a.z-b.z);dots.forEach(dot=>{if(dot.isBrightPulsar){const pulse=(Math.sin(dot.pulsarPhase)+1)/2;canvasCtx.shadowBlur=pulse*20+5;canvasCtx.shadowColor=`rgba(${dot.color}, 0.7)`;}canvasCtx.fillStyle=`rgba(${dot.color}, ${dot.opacity})`;canvasCtx.beginPath();canvasCtx.arc(dot.x,dot.y,dot.size,0,Math.PI*2);canvasCtx.fill();if(dot.isBrightPulsar){canvasCtx.shadowBlur=0;}});shootingStars.forEach(star=>{if(star.z>=0.5)drawShootingStar(star);});if(document.body.classList.contains('space-mode-active')){canvasCtx.fillStyle='rgba(0, 0, 0, 0.1)';canvasCtx.fillRect(0,0,canvas.width,canvas.height);}const now=Date.now();if(now>nextShootingStarTimestamp&&shootingStars.length<1){createShootingStar();nextShootingStarTimestamp=now+(100)+Math.random()*(400);}requestAnimationFrame(animateCanvas);}
        
        // --- EVENT LISTENERS & INITIALIZATION ---
        if (playerToggleBtn) { playerToggleBtn.addEventListener('click', () => { if (playerContainer) { playerContainer.classList.toggle('active'); } if (todoContainer) todoContainer.classList.remove('active'); if (pdfViewerContainer) pdfViewerContainer.classList.remove('active'); }); }
        if (playerCloseBtn) { playerCloseBtn.addEventListener('click', () => { if (playerContainer) playerContainer.classList.remove('active'); }); }
        if (playPauseBtn) playPauseBtn.addEventListener('click', playPause);
        if (nextBtn) nextBtn.addEventListener('click', nextSong);
        if (prevBtn) prevBtn.addEventListener('click', prevSong);
        if (shuffleBtn) shuffleBtn.addEventListener('click', toggleShuffle);
        if (repeatBtn) repeatBtn.addEventListener('click', toggleRepeat);
        if (audio) audio.addEventListener('timeupdate', updateProgressBar);
        if (progressBar) progressBar.addEventListener('input', setProgress);
        if (audio) audio.addEventListener('ended', handleSongEnd);
        if (spaceModeBtn) { spaceModeBtn.addEventListener('click', enterSpaceMode); }
        if (document) { document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { exitSpaceMode(); } }); }
        if (window) window.addEventListener('resize', setupCanvas);
        if (window) window.addEventListener('scroll', handleScroll, { passive: true });
        if (mobileNavToggle) mobileNavToggle.addEventListener('click', toggleMobileNav);
        if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', toggleMobileNav);
        if (allNavLinks) { allNavLinks.forEach(link => { link.addEventListener('click', e => { e.preventDefault(); const targetId = link.getAttribute('href'); const targetElement = document.querySelector(targetId); if(!targetElement) return; if(navLinksContainer.classList.contains('nav-open')){toggleMobileNav();} if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){targetElement.scrollIntoView({ behavior: 'auto', block: 'start' }); handleScroll();} else {if(transitionOverlay) transitionOverlay.classList.add('active'); setTimeout(() => { targetElement.scrollIntoView({ behavior: 'auto', block: 'start' }); setTimeout(() => { if(transitionOverlay) transitionOverlay.classList.remove('active'); handleScroll(); }, 50); }, 400);} }); }); }
        if (tagline) { tagline.addEventListener("click", event => { let iteration=0;const interval=setInterval(()=>{event.target.innerText=event.target.innerText.split("").map((letter,index)=>{if(index<iteration)return event.target.dataset.value[index];return"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random()*26)];}).join("");if(iteration>=event.target.dataset.value.length)clearInterval(interval);iteration+=1/3;},30); });}
        if (todoForm) { todoForm.addEventListener('submit', (e) => { e.preventDefault(); const text = todoInput.value.trim(); if (text) { addTodo(text); todoInput.value = ''; } });}
        if (todoList) { todoList.addEventListener('click', (e) => { const li = e.target.closest('li'); if (!li) return; const index = li.getAttribute('data-index'); if (e.target.closest('.delete-btn')) { deleteTodo(index); } else { toggleTodo(index); } });}
        
        // Final Initializations
        setInterval(updateClock, 1000);
        updateClock();
        setupCanvas();
        animateCanvas();
        handleScroll();
        loadTodos();
        initBattery();
        populatePlaylist();
        if(songs.length > 0) loadSong(songs[songIndex]);
    });
})();