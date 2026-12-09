// Click-to-play for Shorts: loads the YouTube player only when a visitor taps (no third-party load until then).
document.addEventListener('click',function(e){var b=e.target.closest('.shortbtn');if(!b)return;
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0&playsinline=1';
f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title='ROOTED Short';b.replaceWith(f);});
