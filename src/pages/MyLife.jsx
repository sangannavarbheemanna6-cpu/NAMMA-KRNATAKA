import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function MyLife(){
 const nav=useNavigate();
 const [lg,setLg]=useState(()=>localStorage.getItem("nk_lang")||"bi");
 useEffect(()=>{const h=()=>setLg(localStorage.getItem("nk_lang")||"bi");window.addEventListener("langchange",h);return()=>window.removeEventListener("langchange",h)},[]);
 const R=(e,k)=>lg==="en"?e:lg==="kn"?k:e+" | "+k;
 const today=new Date().toISOString().slice(0,10);
 const [tasks,setTasks]=useState(()=>JSON.parse(localStorage.getItem("nk_life_tasks")||"[]"));
 const [task,setTask]=useState("");
 const [money,setMoney]=useState(()=>JSON.parse(localStorage.getItem("nk_life_money")||"[]"));
 const [amt,setAmt]=useState(""); const [note,setNote]=useState("");
 const [water,setWater]=useState(()=>JSON.parse(localStorage.getItem("nk_life_water")||"{}"));
 const [steps,setSteps]=useState(()=>localStorage.getItem("nk_life_steps_"+today)||"");
 const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const addTask=()=>{if(!task.trim())return;const n=[...tasks,{t:task,d:today,done:false}];setTasks(n);save("nk_life_tasks",n);setTask("")};
 const toggle=i=>{const n=tasks.map((x,j)=>j===i?{...x,done:!x.done}:x);setTasks(n);save("nk_life_tasks",n)};
 const addMoney=()=>{if(!amt)return;const n=[...money,{a:Number(amt),n:note,d:today}];setMoney(n);save("nk_life_money",n);setAmt("");setNote("")};
 const total=money.filter(m=>m.d===today).reduce((s,m)=>s+m.a,0);
 const w=water[today]||0;
 const setW=v=>{const n={...water,[today]:Math.max(0,v)};setWater(n);save("nk_life_water",n)};
 const card={background:"linear-gradient(135deg,#fffdf4,#e9f2df)",borderRadius:20,padding:16,marginBottom:14,boxShadow:"0 4px 18px rgba(0,0,0,.08)"};
 const inp={width:"100%",padding:12,borderRadius:12,border:"1px solid #cbd5c0",marginBottom:8};
 const btn={background:"#0b2e1f",color:"#ffd400",padding:"10px 16px",borderRadius:12,fontWeight:700};
 return <div style={{padding:16,maxWidth:720,margin:"0 auto"}}>
  <button onClick={()=>nav(-1)} style={btn}>← {R("Back","ಹಿಂದೆ")}</button>
  <div style={{...card,background:"linear-gradient(135deg,#062417,#14532d)",color:"#fff",marginTop:14}}>
   <h1 style={{fontSize:26,fontWeight:800}}>💡 {R("My Life","ನನ್ನ ಜೀವನ")}</h1>
   <p>{R("Daily use — work, money, health, fitness in one page","ದಿನಾ ಬಳಸಿ — ಕೆಲಸ, ಹಣ, ಆರೋಗ್ಯ, ಫಿಟ್ನೆಸ್ ಒಂದೇ ಪುಟದಲ್ಲಿ")}</p>
  </div>
  <div style={card}><h2>✅ {R("Productivity — Today's Work","ಕೆಲಸ — ಇಂದಿನ ಕೆಲಸ")}</h2>
   <input style={inp} value={task} onChange={e=>setTask(e.target.value)} placeholder={R("Write today's work","ಇಂದಿನ ಕೆಲಸ ಬರೆಯಿರಿ")}/>
   <button style={btn} onClick={addTask}>{R("Add","ಸೇರಿಸಿ")}</button>
   {tasks.filter(t=>t.d===today).map((t,i)=><div key={i} onClick={()=>toggle(tasks.indexOf(t))} style={{padding:10,cursor:"pointer",textDecoration:t.done?"line-through":"none"}}>{t.done?"✅":"⬜"} {t.t}</div>)}
  </div>
  <div style={card}><h2>💰 {R("Money — Today's Expense","ಹಣ — ಇಂದಿನ ಖರ್ಚು")}: ₹{total}</h2>
   <input style={inp} type="number" value={amt} onChange={e=>setAmt(e.target.value)} placeholder="₹"/>
   <input style={inp} value={note} onChange={e=>setNote(e.target.value)} placeholder={R("For what?","ಯಾತಕ್ಕೆ?")}/>
   <button style={btn} onClick={addMoney}>{R("Add Expense","ಖರ್ಚು ಸೇರಿಸಿ")}</button>
   {money.filter(m=>m.d===today).map((m,i)=><div key={i} style={{padding:8}}>₹{m.a} — {m.n}</div>)}
  </div>
  <div style={card}><h2>💧 {R("Health — Water","ಆರೋಗ್ಯ — ನೀರು")}: {w} / 8 {R("glasses","ಗ್ಲಾಸ್")}</h2>
   <button style={btn} onClick={()=>setW(w+1)}>+ {R("Glass","ಗ್ಲಾಸ್")}</button>{" "}
   <button style={btn} onClick={()=>setW(w-1)}>-</button>
  </div>
  <div style={card}><h2>🏃 {R("Fitness — Today's Steps","ಫಿಟ್ನೆಸ್ — ಇಂದಿನ ಹೆಜ್ಜೆ")}</h2>
   <input style={inp} type="number" value={steps} onChange={e=>{setSteps(e.target.value);localStorage.setItem("nk_life_steps_"+today,e.target.value)}} placeholder={R("Steps","ಹೆಜ್ಜೆಗಳು")}/>
   <p>{R("Goal 8000 steps daily","ದಿನಾ 8000 ಹೆಜ್ಜೆ ಗುರಿ")}</p>
  </div>
 </div>
}
