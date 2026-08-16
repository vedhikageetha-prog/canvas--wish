
let lastHeart=0;
document.addEventListener("mousemove",e=>{
 const n=Date.now(); if(n-lastHeart<60)return; lastHeart=n;
 const h=document.createElement("div"); h.className="cursor-heart";
 h.style.left=e.clientX+"px"; h.style.top=e.clientY+"px";
 document.body.appendChild(h); setTimeout(()=>h.remove(),1500);
});
