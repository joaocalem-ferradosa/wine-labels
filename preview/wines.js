const cellar=document.querySelector('.cellar'),scenes=[...document.querySelectorAll('.scene')],rack=[...document.querySelectorAll('.rack img')];
const go=i=>{rack.forEach((r,j)=>{r.classList.toggle('on',i===j);r.classList.toggle('past',j<i)});cellar.style.backgroundColor=scenes[i].dataset.tint};
const eye=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting)go(scenes.indexOf(e.target))}),{rootMargin:'-50% 0px -50% 0px'});
scenes.forEach(s=>eye.observe(s));go(0);cellar.style.backgroundColor='';
