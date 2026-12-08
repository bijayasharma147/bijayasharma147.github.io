(function(){
var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu');});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
var lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<button aria-label="Close preview">&times;</button><img alt="">';document.body.appendChild(lb);
var li=lb.querySelector('img');
function close(){lb.classList.remove('open');}
document.querySelectorAll('img[data-zoom]').forEach(function(i){i.tabIndex=0;
function open(){li.src=i.src;li.alt=i.alt;lb.classList.add('open');}
i.addEventListener('click',open);i.addEventListener('keydown',function(e){if(e.key==='Enter')open();});});
lb.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
var f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('form-status');
if(!f.checkValidity()){s.textContent='Please fill in all fields with a valid email.';return;}
s.textContent='This is a demo form and does not send messages. Please email bijayasharma144@gmail.com directly.';});
})();