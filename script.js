/* ====== EDIT THIS PART ====== */
const CONFIG = {
  title: "Our Sky",
  subtitle: "Every moment with you is a star I never want to lose.",
  startDate: "2026-02-10T11:00:00",           // the day your story began
  letterTitle: "For you",
  letter: [
    "Thank you for every laugh, every late call, every ordinary day that turned into something special.",
    "I don’t know what the next stars will be, but I want to find them with you."
  ],
  footer: "Made with love, by Ghaith"
};
// x,y = star position (% of the sky). photo = path to your image, e.g. "img/first-date.jpg" (leave "" for a placeholder)
const MOMENTS = [
  {x:10,y:62,label:"Hello",date:"January 15, 2026",title:"Our first meet",text:"", photo:"", video:""},
  {x:26,y:28,label:"Love",date:"February 10, 2026",title:"The Start of an infinit love",text:"", photo:"", video:""},
  {x:42,y:68,label:"Trip",date:"January 19, 2026",title:"That unforgettable trip",text:"", photo:"", video:""},
  {x:58,y:30,label:"Laughing",date:"Random days",title:"The day we laughed until we cried",text:"", photo:"", video:""},
  {x:74,y:64,label:"Celebration",date:"Our parties",title:"Our best moments partying",text:"", photo:"", video:""},
  {x:90,y:26,label:"Next",date:"Soon",title:"Our next chapter",text:"", photo:"", video:""}
];
/* ============================ */

const $ = id => document.getElementById(id);
document.title = CONFIG.title;
$("title").textContent = CONFIG.title; $("sub").textContent = CONFIG.subtitle;
$("lTitle").textContent = CONFIG.letterTitle; $("foot").textContent = CONFIG.footer;
$("lBody").innerHTML = CONFIG.letter.map(t => t).join("</p><p>");

// counter
const start = new Date(CONFIG.startDate).getTime();
function tick(){
  let diff = Math.max(0, Date.now() - start) / 1000;
  $("d").textContent = Math.floor(diff/86400);
  $("h").textContent = Math.floor(diff%86400/3600);
  $("m").textContent = Math.floor(diff%3600/60);
  $("s").textContent = Math.floor(diff%60);
}
tick(); setInterval(tick, 1000);

// constellation
const sky = $("sky");
$("line").setAttribute("points", MOMENTS.map(m => m.x+","+m.y).join(" "));
const stars = MOMENTS.map((m,i) => {
  const b = document.createElement("button");
  b.className = "star"; b.style.left = m.x+"%"; b.style.top = m.y+"%";
  b.setAttribute("aria-label", m.title);
  b.innerHTML = "<i>"+m.label+"</i>";
  b.onclick = () => show(i);
  sky.appendChild(b); return b;
});
function show(i){
  const m = MOMENTS[i];
  stars.forEach((s,j) => s.classList.toggle("on", i===j));
  $("cDate").textContent = m.date; $("cTitle").textContent = m.title; $("cText").textContent = m.text;
  const p = $("photo"); p.innerHTML = "";
  if (m.video){
    const v = document.createElement("video");
    v.muted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.autoplay = true; v.loop = true; v.preload = "auto";
    v.src = m.video;
    if (m.photo) v.poster = m.photo;
    p.appendChild(v);
    const go = v.play();
    if (go) go.catch(() => { v.controls = true; });  // if the phone still blocks autoplay, show a play button
  } else if (m.photo){
    const im = new Image(); im.src = m.photo; im.alt = m.title; p.appendChild(im);
  } else p.textContent = "Your photo or video goes here";
}
show(0);

// background stars
const cv = $("bg"), cx = cv.getContext("2d"); let pts = [];
function size(){
  cv.width = innerWidth; cv.height = innerHeight;
  pts = Array.from({length: Math.round(innerWidth*innerHeight/9000)}, () => ({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.3+.2,p:Math.random()*6}));
  draw(0);
}
function draw(t){
  cx.clearRect(0,0,cv.width,cv.height);
  for (const s of pts){ cx.globalAlpha = .35 + .35*Math.sin(t/1500 + s.p); cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(s.x,s.y,s.r,0,7); cx.fill(); }
}
addEventListener("resize", size); size();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches){ (function loop(t){ draw(t); requestAnimationFrame(loop); })(0); }
