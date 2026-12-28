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
const ANIMALS=[["🐘","Elephant","ಆನೆ"],["🦁","Lion","ಸಿಂಹ"],["🐄","Cow","ಹಸು"],["🐶","Dog","ನಾಯಿ"],["🐱","Cat","ಬೆಕ್ಕು"],["🦚","Peacock","ನವಿಲು"]];
export default function Games(){
 const nav=useNavigate();
 const [lg,setLg]=useState(()=>localStorage.getItem("nk_lang")||"bi");
 useEffect(()=>{const h=()=>setLg(localStorage.getItem("nk_lang")||"bi");window.addEventListener("langchange",h);return()=>window.removeEventListener("langchange",h)},[]);
 const R=(e,k)=>lg==="en"?e:lg==="kn"?k:e+" | "+k;
 const [i,setI]=useState(0); const [score,setScore]=useState(0); const [picked,setPicked]=useState(null);
 const [animal,setAnimal]=useState(null);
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
   <p>{R("I have hands but cannot clap. Who am I?","ನನಗೆ ಕೈಗಳಿವೆ ಆದ್ರೆ ಚಪ್ಪಾಳೆ ಹೊಡೆಯಲ್ಲ. ನಾನು ಯಾರು?")}</p>
   <details><summary style={{fontWeight:800,cursor:"pointer"}}>{R("Show Answer","ಉತ್ತರ ನೋಡಿ")}</summary><p>⏰ {R("Clock","ಗಡಿಯಾರ")}</p></details>
  </div>
 </div>
}
