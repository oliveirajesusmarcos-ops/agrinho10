function responder(certo){
  const r=document.getElementById('resultado');
  r.textContent=certo?'✅ Correto! A rotação de culturas ajuda a conservar o solo.':'❌ Não foi dessa vez. Queimadas prejudicam o solo e o meio ambiente.';
}
const cards=document.querySelectorAll('.cards article');
window.addEventListener('scroll',()=>{cards.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight-80){c.style.opacity=1;c.style.transform='translateY(0)'}})});
cards.forEach(c=>{c.style.opacity=.15;c.style.transform='translateY(30px)';c.style.transition='.6s'});
