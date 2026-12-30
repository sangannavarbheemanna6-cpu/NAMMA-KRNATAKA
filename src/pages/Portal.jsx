import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
export default function Portal(){
  const [sp]=useSearchParams(); const nav=useNavigate(); const url=sp.get("url")||""; const title=sp.get("t")||"NAMMA KARNATAKA";
  const [html,setHtml]=useState(""); const [err,setErr]=useState(false);
  useEffect(()=>{ let live=true; fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/portal?url="+encodeURIComponent(url)).then(r=>r.text()).then(h=>{if(live)setHtml(h.length<500||h.includes("error code:")?"DIRECT":h);}).catch(()=>live&&setErr(true)); return ()=>{live=false;}; },[url]);
  return <div style={{margin:"12px",background:"#062417",borderRadius:"18px",padding:"12px",minHeight:"80vh"}}>
    <button onClick={()=>nav(-1)} style={{background:"#ffd400",color:"#062417",fontWeight:800,border:"none",borderRadius:"12px",padding:"10px 16px",marginBottom:"12px"}}>← Back | ಹಿಂದೆ</button>
    <div style={{background:"linear-gradient(135deg,#062417,#14532d)",border:"2px solid #ffd400",borderRadius:"18px",padding:"14px",color:"#fff",marginBottom:"12px"}}>
      <div style={{color:"#ffd400",fontWeight:800}}>NAMMA KARNATAKA</div>
      <div style={{fontWeight:700,marginTop:"6px"}}>{title}</div><a href={url} target="_blank" rel="noreferrer" style={{display:"inline-block",marginTop:"10px",background:"#ffd400",color:"#062417",fontWeight:800,padding:"10px 16px",borderRadius:"12px",textDecoration:"none"}}>Login / Arji</a>
    </div>
    {!html&&!err?<div style={{textAlign:"center",padding:"18px",fontWeight:700}}>Loading…</div>:null}
    {err?<div style={{textAlign:"center",padding:"18px",fontWeight:700}}>Information load aglilla, matte try madu</div>:null}
    {html==="DIRECT"?<iframe title={title} src={url} sandbox="allow-scripts allow-forms allow-same-origin allow-popups" style={{width:"100%",height:"78vh",border:"2px solid #ffd400",borderRadius:"18px",background:"#062417"}} />:html?<iframe title={title} srcDoc={html} sandbox="allow-scripts allow-forms allow-same-origin allow-popups" style={{width:"100%",height:"78vh",border:"2px solid #ffd400",borderRadius:"18px",background:"#062417"}} />:null}
  </div>;
}
