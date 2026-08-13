document.addEventListener("DOMContentLoaded",()=>{
  const cta=document.getElementById("storeCta");
  if(!cta) return;
  // CTA configurable: cambia esta URL por la URL real de tu tienda.
  const storeUrl="../index.html";
  cta.href=storeUrl;
  cta.addEventListener("click",()=>console.log("CTA email 1: navegación hacia la tienda"));
});