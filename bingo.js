const DEF=["SNOWMAN","REINDEER","MISTLETOE","ORNAMENT","STOCKING","GINGERBREAD","SLEIGH","TINSEL","WREATH","CAROL","CHIMNEY","PRESENT","SNOWFLAKE","HOLLY","NUTCRACKER","FIREPLACE","COCOA","MITTENS","ICICLE","BELLS","STAR","ANGEL","SANTA","CANDLE","SCARF","SLED","COOKIES","CANDY CANE","TREE","LIGHTS","RIBBON","PENGUIN","POLAR BEAR","NORTH POLE","SNOWBALL","EGGNOG","ELF","POINSETTIA","WINTER","WRAPPING PAPER"];
const $=id=>document.getElementById(id);$("words").value=DEF.join("\n");
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function make(){
  const words=[...new Set($("words").value.split("\n").map(w=>w.trim()).filter(Boolean))];
  let n=Math.max(1,Math.min(200,parseInt($("n").value)||1));
  if(words.length<24){$("msg").textContent="Please enter at least 24 different words.";return}
  const seen=new Set(),cards=[];let tries=0;
  while(cards.length<n&&tries<n*50){tries++;const c=shuffle(words).slice(0,24);const key=c.slice().sort().join("|");if(seen.has(key))continue;seen.add(key);c.splice(12,0,"FREE");cards.push(c)}
  $("msg").textContent=`Made ${cards.length} unique cards. Click Print (2 per page).`;
  $("cards").innerHTML=cards.map((c,i)=>`<div class="card"><h3><span>N</span><span>O</span><span>E</span><span>L</span><span>S</span></h3><div class="grid">${c.map(w=>`<div class="${w==="FREE"?"free":""}">${esc(w)}</div>`).join("")}</div><div class="num">Card #${i+1}</div></div>`).join("");
  $("caller").innerHTML="<h2>Caller's list</h2><p>"+words.slice().sort().map(esc).join(" · ")+"</p>";
  window.__cards=cards;
}
$("go").onclick=make;make();
