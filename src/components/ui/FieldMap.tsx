"use client";
import { useState } from "react";
import Image from "next/image";

const sites = [
  { city: "Pemba", province: "Cabo Delgado", x: 210, y: 66, days: [35,48,41,64,71,67,86], valid: 396 },
  { city: "Beira", province: "Sofala", x: 105, y: 203, days: [24,38,52,44,73,55,62], valid: 320 },
  { city: "Maputo", province: "Maputo", x: 59, y: 325, days: [55,61,47,76,70,85,94], valid: 471 },
];
export default function FieldMap() {
  const [index,setIndex] = useState(0);
  const site = sites[index];
  const total = site.days.reduce((sum,n)=>sum+n,0);
  const curve = site.days.map((n,i)=>[i*32,102-n].join(",")).join(" ");
  return <div className="nv-panel" role="group" aria-label="Monitoria de campo">
    <div className="nv-top"><strong><span aria-hidden="true">◈</span> Monitoria de campo</strong><span>Dados simulados</span></div>
    <div className="nv-display">
      <div className="nv-geo">
        <Image src="/mozambique.svg" alt="Mapa de Moçambique" width={240} height={350} priority unoptimized />
        {sites.map((item,i)=><button key={item.city} type="button" aria-pressed={i===index}
          style={{left:item.x/2.4+"%",top:item.y/3.5+"%"}} onClick={()=>setIndex(i)}>
          <i aria-hidden="true"/>{item.city}
        </button>)}
      </div>
      <div className="nv-reading" aria-live="polite" aria-atomic="true">
        <h2>{site.province}</h2>
        <p>Questionários</p><strong>{total}</strong>
        <p>Validados</p><strong>{Math.round(site.valid/total*100)}%</strong>
        <div className="nv-chart" key={site.city}>
          <svg viewBox="-4 0 200 106" role="img" aria-label={site.days.join(" · ")}>
            <defs><linearGradient id="nv-fill" x2="0" y2="1"><stop stopColor="#63f4cd" stopOpacity=".42"/><stop offset="1" stopColor="#63f4cd" stopOpacity="0"/></linearGradient></defs>
            <path d="M0 25H192M0 55H192M0 85H192" stroke="#294650" strokeDasharray="3 4"/>
            <polygon fill="url(#nv-fill)" points={"0,104 "+curve+" 192,104"}/>
            <polyline points={curve} stroke="#64f5c4" fill="none" strokeWidth="3" strokeLinejoin="round"/>
            {site.days.map((n,i)=><circle key={i} cx={i*32} cy={102-n} r="3.6" fill="#afffe7"/>)}
          </svg>
          <p>Recolhas por dia · 7 dias</p>
        </div>
      </div>
    </div>
    <div className="nv-bottom"><span>Seleccione uma cidade no mapa</span><span aria-hidden="true">MZ / 0{index+1}</span></div>
  </div>;
}
