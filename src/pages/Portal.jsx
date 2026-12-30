import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Portal(){
  const [sp]=useSearchParams(); const nav=useNavigate(); const url=sp.get("url")||""; const title=sp.get("t")||"NAMMA KARNATAKA";
  const [loaded,setLoaded]=useState(false);
  return <div style={{margin:"12px"}}>
    <button onClick={()=>nav(-1)} style={{background:"#ffd400",color:"#062417",fontWeight:800,border:"none",borderRadius:"12px",padding:"10px 16px",marginBottom:"12px"}}>← Back | ಹಿಂದೆ</button>
    <div style={{background:"linear-gradient(135deg,#062417,#14532d)",border:"2px solid #ffd400",borderRadius:"18px",padding:"14px",color:"#fff",marginBottom:"12px"}}>
      <div style={{color:"#ffd400",fontWeight:800}}>NAMMA KARNATAKA</div>
      <div style={{fontWeight:700,marginTop:"6px"}}>{title}</div>
    </div>
    {!loaded?<div style={{textAlign:"center",padding:"18px",fontWeight:700}}>Loading…</div>:null}
    <iframe title={title} src={url} onLoad={()=>setLoaded(true)} style={{width:"100%",height:"75vh",border:"2px solid #ffd400",borderRadius:"18px",background:"#fff"}} />
    <a href={url} target="_blank" rel="noreferrer" style={{display:"block",textAlign:"center",marginTop:"12px",background:"#14532d",color:"#ffd400",fontWeight:800,padding:"14px",borderRadius:"14px",textDecoration:"none"}}>Visit</a>
  </div>;
}
