document.addEventListener('mousemove',e=>{const h=document.createElement('div');h.className='cursor-heart';h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';document.body.appendChild(h);setTimeout(()=>h.remove(),900);});
document.body.classList.add('galaxy-bg');
for(let i=0;i<25;i++){let s=document.createElement('div');s.className='sparkle';s.style.left=Math.random()*100+'vw';s.style.top=Math.random()*100+'vh';document.body.appendChild(s);}
