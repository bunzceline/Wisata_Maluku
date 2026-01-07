(function(){
    const imgs = Array.from(document.querySelectorAll('.gallery img'));
    if(!imgs.length) return;
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-hidden','true');
    lightbox.innerHTML = '<div class="lightbox-content" role="dialog" aria-modal="true"><button class="btn close" aria-label="Close">✕</button><button class="btn prev" aria-label="Previous">‹</button><img class="lightbox-img" src="" alt="" /><button class="btn next" aria-label="Next">›</button></div>';
    document.body.appendChild(lightbox);
    const lbImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.close');
    const prevBtn = lightbox.querySelector('.prev');
    const nextBtn = lightbox.querySelector('.next');
    let index = 0;
    function open(i){
      index = i;
      lbImg.src = imgs[index].dataset.large || imgs[index].src;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
      lbImg.focus && lbImg.focus();
    }
    function close(){
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
      lbImg.src = '';
    }
    imgs.forEach((img,i)=>{
      img.setAttribute('data-index',i);
      img.style.cursor = 'zoom-in';
      img.addEventListener('click',()=>open(i));
    });
    closeBtn.addEventListener('click',close);
    lightbox.addEventListener('click',(e)=>{ if(e.target === lightbox) close(); });
    prevBtn.addEventListener('click',(e)=>{ e.stopPropagation(); index = (index-1+imgs.length)%imgs.length; lbImg.src = imgs[index].dataset.large || imgs[index].src; });
    nextBtn.addEventListener('click',(e)=>{ e.stopPropagation(); index = (index+1)%imgs.length; lbImg.src = imgs[index].dataset.large || imgs[index].src; });
    document.addEventListener('keydown',(e)=>{ if(!lightbox.classList.contains('open')) return; if(e.key === 'Escape') close(); if(e.key === 'ArrowLeft') prevBtn.click(); if(e.key === 'ArrowRight') nextBtn.click(); });
  })();

  document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('nav');
    function updateNav() {
        if (window.scrollY > 350) {
            nav.classList.add('color');
        } else {
            nav.classList.remove('color');
        }
    }
    window.addEventListener('scroll', updateNav);
    updateNav(); // set initial state
});