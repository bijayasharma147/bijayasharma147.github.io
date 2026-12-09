(function(){
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var tocLinks=[].slice.call(document.querySelectorAll('.toc a'));
  var toc=document.getElementById('toc'),btn=document.getElementById('tocBtn'),scrim=document.getElementById('scrim');
  var dots=document.getElementById('dots');

  slides.forEach(function(s){var a=document.createElement('a');a.href='#'+s.id;a.setAttribute('aria-label',s.id);dots.appendChild(a)});
  var dotLinks=[].slice.call(dots.children);

  function setToc(open){toc.classList.toggle('open',open);scrim.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)}
  btn.addEventListener('click',function(){setToc(!toc.classList.contains('open'))});
  scrim.addEventListener('click',function(){setToc(false)});
  tocLinks.forEach(function(a){a.addEventListener('click',function(){setToc(false)})});

  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var i=slides.indexOf(e.target);
        tocLinks.forEach(function(a,n){a.classList.toggle('active',n===i)});
        dotLinks.forEach(function(a,n){a.classList.toggle('active',n===i)});
      }
    });
  },{threshold:0.55});
  slides.forEach(function(s){io.observe(s)});

  function current(){var y=window.scrollY+window.innerHeight/2;for(var i=0;i<slides.length;i++){if(y>=slides[i].offsetTop&&y<slides[i].offsetTop+slides[i].offsetHeight)return i}return 0}
  var lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img');
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){setToc(false);lb.classList.remove('open');return}
    var i=current(),t=null;
    if(e.key==='ArrowDown'||e.key==='PageDown')t=i+1;
    if(e.key==='ArrowUp'||e.key==='PageUp')t=i-1;
    if(t!==null&&slides[t]){e.preventDefault();slides[t].scrollIntoView({behavior:'smooth'})}
  });

  document.querySelectorAll('details[data-group]').forEach(function(d){
    d.addEventListener('toggle',function(){
      if(d.open)document.querySelectorAll('details[data-group="'+d.dataset.group+'"]').forEach(function(o){if(o!==d)o.open=false});
    });
  });

  document.querySelectorAll('.protected-image').forEach(function(w){
    w.addEventListener('click',function(){var im=w.querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lb.classList.add('open')});
  });
  lb.addEventListener('click',function(){lb.classList.remove('open')});

  document.addEventListener('contextmenu',function(e){if(e.target.closest('.protected-image,.lightbox,.protected-content'))e.preventDefault()});
  document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
  document.addEventListener('copy',function(e){var n=window.getSelection().anchorNode;if(n&&n.parentElement&&n.parentElement.closest('.protected-content'))e.preventDefault()});

  document.getElementById('year').textContent=new Date().getFullYear();
})();
