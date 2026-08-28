const cfg = (typeof RAKHI !== "undefined") ? RAKHI : {};
document.querySelectorAll("h1 span").forEach(el => el.textContent = cfg.name || "My Sister");
document.querySelector("h2").textContent = cfg.name || "My Sister";
document.querySelector(".message p").textContent = cfg.message || "Happy Raksha Bandhan! 💕";
document.querySelector(".signature strong").textContent = cfg.from || "Your Brother ❤️";
const img = document.querySelector(".photo-frame img");
if (cfg.photo) img.src = cfg.photo;

document.getElementById("openBtn").addEventListener("click", () => {
  document.querySelector(".hero").style.display = "none";
  const surprise = document.getElementById("surprise");
  surprise.classList.add("show");
  window.scrollTo({top:0, behavior:"smooth"});
  burst();
});

function burst(){
  const box = document.getElementById("confetti");
  const symbols = ["💕","💖","✨","🌸","🪷","💝","❤️"];
  for(let i=0;i<55;i++){
    const s=document.createElement("span");
    s.className="confetti-piece";
    s.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    s.style.left=Math.random()*100+"vw";
    s.style.animationDelay=(Math.random()*1.2)+"s";
    s.style.fontSize=(14+Math.random()*18)+"px";
    box.appendChild(s);
    setTimeout(()=>s.remove(),4500);
  }
}
