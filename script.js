(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var t=d.querySelector('.nav-toggle'),n=d.getElementById('nav');
t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu');});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});
var th=d.querySelector('.theme-toggle');
function setLabel(){th.setAttribute('aria-label',d.documentElement.dataset.theme==='light'?'Switch to dark mode':'Switch to light mode');}setLabel();
th.addEventListener('click',function(){var v=d.documentElement.dataset.theme==='light'?'dark':'light';d.documentElement.dataset.theme=v;try{localStorage.setItem('theme',v);}catch(e){}setLabel();});
var y=d.getElementById('year');if(y)y.textContent=new Date().getFullYear();
// progress + to-top
var pg=d.querySelector('.progress'),tt=d.querySelector('.to-top');
function sc(){var h=d.documentElement,m=h.scrollHeight-h.clientHeight;pg.style.width=(m>0?h.scrollTop/m*100:0)+'%';tt.classList.toggle('show',h.scrollTop>500);}
addEventListener('scroll',sc,{passive:true});sc();tt.addEventListener('click',function(){scrollTo({top:0});});
// reveal
var els=d.querySelectorAll('.card,.skill-card,.pillar,.stat,.tl-item,.section h2,.frame,.contact-list li,.form,.section .btn-row,.section .split>div');
els.forEach(function(e,i){e.classList.add('reveal');e.style.transitionDelay=(i%4)*70+'ms';});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(e){io.observe(e);});}else els.forEach(function(e){e.classList.add('in');});
// counters
d.querySelectorAll('[data-count]').forEach(function(b){var to=+b.dataset.count;if(rm)return;b.textContent='0';
new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();var s=performance.now();(function f(now){var p=Math.min((now-s)/1200,1);b.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f);})(s);}}).observe(b);});
// spotlight + tilt
d.querySelectorAll('.card,.skill-card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');});});
if(matchMedia('(hover:hover)').matches&&!rm)d.querySelectorAll('.frame,.photo').forEach(function(f){f.addEventListener('mousemove',function(e){var r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;f.style.transform='perspective(900px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg)';});f.addEventListener('mouseleave',function(){f.style.transform='';});});
// typed
var ty=d.getElementById('typed');
if(ty){var w=['business knowledge into insight.','data into decisions.','ideas into practical solutions.'],wi=0,ci=0,del=false;
if(rm){ty.textContent=w[0];}else(function tick(){var s=w[wi];ci+=del?-1:1;ty.textContent=s.slice(0,ci);var dl=del?40:90;if(!del&&ci===s.length){del=true;dl=1400;}else if(del&&ci===0){del=false;wi=(wi+1)%w.length;dl=300;}setTimeout(tick,dl);})();}
// particle network
d.querySelectorAll('canvas.net').forEach(function(c){var x=c.getContext('2d'),P=[],W,H,m={x:-999,y:-999},vis=true,dpr=Math.min(devicePixelRatio||1,2);
function size(){var r=c.parentNode.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var k=Math.min(90,Math.floor(W*H/14000));P=[];for(var i=0;i<k;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.6+.6,red:Math.random()<.18});}
function draw(){x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
var dx=p.x-m.x,dy=p.y-m.y,dd=dx*dx+dy*dy;if(dd<14000){p.x+=dx*.01;p.y+=dy*.01;}
x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle=p.red?'rgba(255,107,107,.9)':'rgba(255,255,255,.55)';x.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],ax=p.x-q.x,ay=p.y-q.y,ad=ax*ax+ay*ay;if(ad<12000){x.strokeStyle='rgba(120,160,255,'+(.22*(1-ad/12000))+')';x.lineWidth=.7;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}}}
function loop(){if(vis)draw();requestAnimationFrame(loop);}
size();addEventListener('resize',size);
c.parentNode.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;});
c.parentNode.addEventListener('mouseleave',function(){m.x=m.y=-999;});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(c);
if(rm)draw();else loop();});
// lightbox
var lb=d.createElement('div');lb.className='lightbox';lb.innerHTML='<button aria-label="Close preview">&times;</button><img alt="">';d.body.appendChild(lb);
var li=lb.querySelector('img');function close(){lb.classList.remove('open');}
d.querySelectorAll('img[data-zoom]').forEach(function(i){i.tabIndex=0;function op(){li.src=i.src;li.alt=i.alt;lb.classList.add('open');}i.addEventListener('click',op);i.addEventListener('keydown',function(e){if(e.key==='Enter')op();});});
lb.addEventListener('click',close);d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
var f=d.getElementById('contact-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var s=d.getElementById('form-status');
if(!f.checkValidity()){s.textContent='Please fill in all fields with a valid email.';return;}
s.textContent='This is a demo form and does not send messages. Please email bijayasharma144@gmail.com directly.';});
})();
