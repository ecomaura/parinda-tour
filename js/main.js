/* Parinda_tour v1.0.0 */
(function(){
var WA_NUMBER="910000000000"; /* replace: country code + number, digits only */
function wa(t){return "https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(t)}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
var hd=document.querySelector(".hd"),nav=document.getElementById("nav"),b=document.getElementById("burger");
function sc(){hd.classList.toggle("s",scrollY>30)}sc();addEventListener("scroll",sc,{passive:true});
function tog(o){nav.classList.toggle("open",o);b.setAttribute("aria-expanded",o)}
b.addEventListener("click",function(){tog(!nav.classList.contains("open"))});
nav.addEventListener("click",function(e){if(e.target.closest("a"))tog(false)});
addEventListener("keydown",function(e){if(e.key==="Escape")tog(false)});
document.getElementById("yr").textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);var c=e.target.querySelector(".cnt");if(c)count(c)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.setProperty("--d",(i%5)*.07+"s");io.observe(el)});
function count(c){var to=+c.dataset.to,t0=performance.now();(function f(t){var p=Math.min((t-t0)/1400,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString()+(p<1?"":"+");if(p<1)requestAnimationFrame(f)})(t0)}
var fl=document.getElementById("filters");
if(fl)fl.addEventListener("click",function(e){var c=e.target.closest(".chip");if(!c)return;fl.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});c.classList.add("on");
document.querySelectorAll(".pk").forEach(function(p){p.classList.toggle("hide",c.dataset.f!=="all"&&p.dataset.cat!==c.dataset.f)})});
var f=document.getElementById("cform");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f);
var m="Hi Parinda_tour,\nName: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nDestination: "+d.get("dest")+"\nDates: "+d.get("dates")+"\nMessage: "+d.get("msg");window.open(wa(m),"_blank","noopener")});
document.addEventListener("click",function(e){var a=e.target.closest("a[href$='.html']");if(!a||a.target||e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add("out");setTimeout(function(){location.href=a.href},220)});
addEventListener("pageshow",function(e){if(e.persisted)document.body.classList.remove("out")});
})();
