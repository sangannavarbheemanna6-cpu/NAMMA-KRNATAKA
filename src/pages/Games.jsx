import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const QUIZ=[
 {q:["Capital of Karnataka?","ಕರ್ನಾಟಕದ ರಾಜಧಾನಿ?"],o:["Mysuru","Bengaluru","Hubballi","Mangaluru"],a:1},
 {q:["Which is Karnataka state animal?","ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪ್ರಾಣಿ?"],o:["Tiger","Elephant","Lion","Deer"],a:1},
 {q:["Jog Falls is in which river?","ಜೋಗ ಜಲಪಾತ ಯಾವ ನದಿ?"],o:["Kaveri","Sharavati","Krishna","Tungabhadra"],a:1},
 {q:["Hampi is in which district?","ಹಂಪಿ ಯಾವ ಜಿಲ್ಲೆ?"],o:["Ballari","Vijayanagara","Koppal","Raichur"],a:1},
 {q:["Karnataka Rajyotsava day?","ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ ದಿನ?"],o:["Nov 1","Aug 15","Jan 26","Dec 25"],a:0},
 {q:["Which crop is called golden crop?","ಚಿನ್ನದ ಬೆಳೆ ಯಾವುದು?"],o:["Ragi","Jute","Cotton","Maize"],a:1},
 {q:["5 + 7 = ?","5 + 7 = ?"],o:["10","11","12","13"],a:2},
 {q:["Colour of sky?","ಆಕಾಶದ ಬಣ್ಣ?"],o:["Red","Blue","Green","Yellow"],a:1},
 {q:["Which animal gives milk?","ಹಾಲು ಕೊಡುವ ಪ್ರಾಣಿ?"],o:["Dog","Cat","Cow","Horse"],a:2},
 {q:["Mysuru Palace is famous for?","ಮೈಸೂರು ಅರಮನೆ ಪ್ರಸಿದ್ಧ?"],o:["Dasara","Holi","Onam","Pongal"],a:0},
];
const RIDDLES=[["I have hands but cannot clap. Who am I?","ನನಗೆ ಕೈಗಳಿವೆ ಆದ್ರೆ ಚಪ್ಪಾಳೆ ಹೊಡೆಯಲ್ಲ. ನಾನು ಯಾರು?","⏰ Clock | ಗಡಿಯಾರ"],["What has a neck but no head?","ಕುತ್ತಿಗೆ ಇದೆ ತಲೆ ಇಲ್ಲ. ಏನು?","🍾 Bottle | ಬಾಟಲಿ"],["What gets wet while drying?","ಒಣಗಿಸುವಾಗ ಒದ್ದೆ ಆಗುವುದು?","🧺 Towel | ಟವೆಲ್"],["What has teeth but cannot bite?","ಹಲ್ಲು ಇದೆ ಕಚ್ಚಲ್ಲ. ಏನು?","🪮 Comb | ಬಾಚಣಿಗೆ"],["What runs but never walks?","ಓಡುತ್ತದೆ ನಡೆಯಲ್ಲ. ಏನು?","💧 Water | ನೀರು"]];
const ANIMALS=[["🐘","Elephant","ಆನೆ"],["🦁","Lion","ಸಿಂಹ"],["🐄","Cow","ಹಸು"],["🐶","Dog","ನಾಯಿ"],["🐱","Cat","ಬೆಕ್ಕು"],["🦚","Peacock","ನವಿಲು"]];
export default function Games(){
 const nav=useNavigate();
 const [lg,setLg]=useState(()=>localStorage.getItem("nk_lang")||"bi");
 useEffect(()=>{const h=()=>setLg(localStorage.getItem("nk_lang")||"bi");window.addEventListener("langchange",h);return()=>window.removeEventListener("langchange",h)},[]);
 const R=(e,k)=>lg==="en"?e:lg==="kn"?k:e+" | "+k;
 const [i,setI]=useState(()=>Math.floor(Math.random()*10)); const [score,setScore]=useState(0); const [picked,setPicked]=useState(null);
 const [animal,setAnimal]=useState(null); const [pos,setPos]=useState(0); const [dice,setDice]=useState(null); const [jel,setJel]=useState(()=>Array.from({length:36},()=>["🍬","🍭","🧁","🍩","🍪"][Math.floor(Math.random()*5)])); const [sel,setSel]=useState(null); const [rid,setRid]=useState(()=>Math.floor(Math.random()*5)); const [col,setCol]=useState(null);
 const q=QUIZ[i%QUIZ.length];
 const pick=j=>{if(picked!==null)return;setPicked(j);if(j===q.a)setScore(s=>s+1)};
 const next=()=>{setPicked(null);setI(v=>v+1)};
 const card={background:"linear-gradient(135deg,#fffdf4,#e9f2df)",borderRadius:20,padding:18,marginBottom:14,boxShadow:"0 4px 18px rgba(0,0,0,.08)"};
 const btn={background:"#0b2e1f",color:"#ffd400",padding:"12px 18px",borderRadius:14,fontWeight:800,width:"100%",marginTop:8};
 return <div style={{padding:16,maxWidth:720,margin:"0 auto"}}>
  <button onClick={()=>nav(-1)} style={{...btn,width:"auto"}}>← {R("Back","ಹಿಂದೆ")}</button>
  <div style={{...card,background:"linear-gradient(135deg,#062417,#b91c1c)",color:"#fff",marginTop:14,textAlign:"center"}}>
   <h1 style={{fontSize:30,fontWeight:900}}>🎮 {R("Games","ಆಟಗಳು")}</h1>
   <p>{R("Children to young — daily entertainment","ಮಕ್ಕಳಿಂದ ಯುವಕರವರೆಗೆ — ದಿನಾ ಮನರಂಜನೆ")}</p>
   <p style={{fontSize:22}}>🏆 {R("Score","ಅಂಕ")}: {score}</p>
  </div>
  <div style={card}><h2>🧠 {R("Daily Quiz","ದಿನಾ ಕ್ವಿಜ್")}</h2>
   <p style={{fontSize:20,fontWeight:700}}>{R(q.q[0],q.q[1])}</p>
   {q.o.map((o,j)=><button key={j} onClick={()=>pick(j)} style={{...btn,background:picked===null?"#14532d":j===q.a?"#15803d":j===picked?"#b91c1c":"#14532d",color:"#fff"}}>{o}</button>)}
   {picked!==null&&<button onClick={next} style={btn}>{R("Next Question","ಮುಂದಿನ ಪ್ರಶ್ನೆ")} →</button>}
  </div>
  <div style={card}><h2>👶 {R("Kids — Tap Animal","ಮಕ್ಕಳು — ಪ್ರಾಣಿ ಒತ್ತಿ")}</h2>
   <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
   {ANIMALS.map((a,j)=><button key={j} onClick={()=>setAnimal(a)} style={{fontSize:44,padding:14,borderRadius:16,background:"#fff",border:"2px solid #ffd400"}}>{a[0]}</button>)}
   </div>
   {animal&&<p style={{fontSize:24,textAlign:"center",fontWeight:800}}>{animal[0]} {R(animal[1],animal[2])}</p>}
  </div>
  <div style={card}><h2>💡 {R("Riddle","ಒಗಟು")}</h2>
   <p style={{fontSize:18}}>{R(RIDDLES[rid%RIDDLES.length][0],RIDDLES[rid%RIDDLES.length][1])}</p>
   <details key={rid}><summary style={{fontWeight:800,cursor:"pointer"}}>{R("Show Answer","ಉತ್ತರ ನೋಡಿ")}</summary><p>{RIDDLES[rid%RIDDLES.length][2]}</p></details>
   <button onClick={()=>setRid(v=>v+1)} style={btn}>{R("Next Riddle","ಮುಂದಿನ ಒಗಟು")} →</button>
  </div>
  <div style={card}><h2>🎨 {R("Kids — Colours","ಮಕ್ಕಳು — ಬಣ್ಣಗಳು")}</h2>
   <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
   {[["🔴","Red","ಕೆಂಪು"],["🔵","Blue","ನೀಲಿ"],["🟢","Green","ಹಸಿರು"],["🟡","Yellow","ಹಳದಿ"],["🟠","Orange","ಕಿತ್ತಳೆ"],["🟣","Purple","ನೇರಳೆ"]].map((c,j)=><button key={j} onClick={()=>setCol(c)} style={{fontSize:40,padding:12,borderRadius:16,background:"#fff",border:"2px solid #ffd400"}}>{c[0]}</button>)}
   </div>
   {col&&<p style={{fontSize:24,textAlign:"center",fontWeight:800}}>{col[0]} {R(col[1],col[2])}</p>}
  </div>
  <div style={card}><h2>🔢 {R("Kids — Numbers","ಮಕ್ಕಳು — ಸಂಖ್ಯೆಗಳು")}</h2>
   <p style={{fontSize:28,textAlign:"center",fontWeight:900}}>1 2 3 4 5 6 7 8 9 10</p>
   <p style={{textAlign:"center"}}>{R("Count with family daily","ದಿನಾ ಕುಟುಂಬದ ಜೊತೆ ಎಣಿಸಿ")}</p>
  </div>
  <div style={card}><h2>🎯 {R("Tap Fast Game","ಬೇಗ ಒತ್ತಿ ಆಟ")}</h2>
   <p>{R("Tap the star as many times in 10 seconds","10 ಸೆಕೆಂಡಲ್ಲಿ ಸ್ಟಾರ್ ಎಷ್ಟು ಸಲ ಒತ್ತಿ")}</p>
   <button onClick={()=>setScore(s=>s+1)} style={{fontSize:60,width:"100%",padding:20,borderRadius:20,background:"#fff",border:"3px solid #ffd400"}}>⭐</button>
  </div>
  <div style={card}><h2>🏆 {R("Daily Challenge","ದಿನಾ ಸವಾಲು")}</h2>
   <p>{R("Score 5 in quiz today and share with family","ಇಂದು ಕ್ವಿಜಲ್ಲಿ 5 ಅಂಕ ತಗೊಂಡು ಕುಟುಂಬಕ್ಕೆ ಹೇಳಿ")}</p>
  </div>
  <div style={card}><h2>🍬 {R("Jalebi Match Game","ಜಲೇಬಿ ಮ್ಯಾಚ್ ಆಟ")}</h2>
   <p>{R("Tap two same sweets side by side to score","ಪಕ್ಕದ ಒಂದೇ ಸಿಹಿ ಎರಡು ಒತ್ತಿ ಅಂಕ ತಗೊಳ್ಳಿ")}</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
   {jel.map((s,j)=><button key={j} onClick={()=>{if(sel===null)setSel(j);else{if(jel[sel]===s&&Math.abs(sel-j)<=6){setScore(v=>v+2);const n=[...jel];n[sel]=n[j]=["🍬","🍭","🧁","🍩","🍪"][Math.floor(Math.random()*5)];setJel(n)}setSel(null)}}} style={{fontSize:28,padding:10,borderRadius:12,background:sel===j?"#ffd400":"#fff",border:"2px solid #f59e0b"}}>{s}</button>)}
   </div>
  </div>
  <div style={card}><h2>🐍 {R("Snake & Ladder","ಹಾವು ಏಣಿ")}</h2>
   <p style={{fontSize:20}}>{R("Your position","ನಿಮ್ಮ ಸ್ಥಾನ")}: {pos} / 100 {dice?"🎲 "+dice:""}</p>
   <div style={{height:18,background:"#e5e7eb",borderRadius:10}}><div style={{height:18,width:pos+"%",background:"#15803d",borderRadius:10}}></div></div>
   <button style={btn} onClick={()=>{const d=1+Math.floor(Math.random()*6);setDice(d);let n=Math.min(100,pos+d);const lad={4:25,13:46,33:49,50:69,62:81,74:92};const snk={27:5,40:3,54:31,76:58,89:53,99:41};if(lad[n])n=lad[n];if(snk[n])n=snk[n];setPos(n);if(n===100)setScore(s=>s+10)}}>🎲 {R("Roll Dice","ದಾಳ ಹಾಕಿ")}</button>
   {pos===100&&<p style={{fontSize:22,fontWeight:900}}>🏆 {R("You Win!","ನೀವು ಗೆದ್ದಿರಿ!")}</p>}
  </div>
 </div>
}