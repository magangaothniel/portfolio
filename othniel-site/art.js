// Draws a small illustration into every element with data-art="name".
{
const P='#512888',D='#2b1450',C='#ff5a3c',L='#c9b3ee';
const rnd=seed=>()=>(seed=seed*16807%2147483647)/2147483647;
const art={
ampliscore(){
  let bars='';[60,82,48,90,70].forEach((h,i)=>{bars+=`<rect x="${168+i*14}" y="${196-h*.6}" width="9" height="${h*.6}" rx="2" fill="${i==3?C:P}"/>`});
  return `<rect x="140" y="22" width="120" height="240" rx="20" fill="${D}"/>
  <rect x="148" y="34" width="104" height="230" rx="12" fill="var(--card)"/>
  <rect x="148" y="34" width="104" height="30" rx="12" fill="${P}"/><rect x="148" y="52" width="104" height="12" fill="${P}"/>
  <text x="160" y="54" fill="#fff" style="font:700 11px Inter,sans-serif">Ampliscore</text>
  <circle cx="200" cy="100" r="24" fill="none" stroke="${L}" stroke-width="8"/>
  <circle cx="200" cy="100" r="24" fill="none" stroke="${P}" stroke-width="8" stroke-dasharray="120 151" transform="rotate(-90 200 100)" stroke-linecap="round"/>
  <text x="200" y="104" text-anchor="middle" fill="var(--ink)" style="font:700 11px Inter,sans-serif">GPA</text>${bars}
  <rect x="270" y="70" width="96" height="54" rx="12" fill="var(--card)" stroke="${L}"/>
  <text x="284" y="92" fill="var(--mut)" style="font:600 10px Inter,sans-serif">Predicted grade</text>
  <text x="284" y="114" fill="${C}" style="font:700 20px 'Space Grotesk',sans-serif">A-</text>
  <rect x="38" y="140" width="92" height="46" rx="12" fill="var(--card)" stroke="${L}"/>
  <circle cx="58" cy="163" r="9" fill="${P}"/><rect x="74" y="155" width="44" height="6" rx="3" fill="${L}"/><rect x="74" y="167" width="30" height="6" rx="3" fill="${L}"/>`;
},
graph(){
  const n=[[80,70],[150,40],[250,50],[320,90],[110,170],[200,120],[290,180],[200,200]],e=[[0,1],[1,2],[2,3],[0,5],[1,5],[2,5],[3,6],[4,5],[5,6],[5,7],[4,7],[6,7]];
  return e.map(([a,b])=>`<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${P}" stroke-opacity=".35" stroke-width="2.5"/>`).join('')+
  n.map(([x,y],i)=>i==6?`<circle cx="${x}" cy="${y}" r="24" fill="${C}" opacity=".18"/><circle cx="${x}" cy="${y}" r="14" fill="${C}"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#fff" style="font:700 14px Inter,sans-serif">!</text>`:`<circle cx="${x}" cy="${y}" r="${i==5?18:11}" fill="${i==5?P:'var(--card)'}" stroke="${P}" stroke-width="3"/>`).join('')+
  `<rect x="300" y="196" width="84" height="30" rx="15" fill="var(--card)" stroke="${C}"/><text x="342" y="216" text-anchor="middle" fill="${C}" style="font:700 11px Inter,sans-serif">Rule fired</text>`;
},
anomaly(){
  const r=rnd(7);let d='';
  for(let i=0;i<70;i++){const a=r()*6.28,k=Math.sqrt(-2*Math.log(r()+1e-6))*28;d+=`<circle cx="${(190+Math.cos(a)*k*1.6).toFixed(1)}" cy="${(125+Math.sin(a)*k).toFixed(1)}" r="4.5" fill="${P}" opacity=".7"/>`}
  const o=[[62,48],[340,60],[330,200],[70,205]];
  return `<line x1="30" y1="220" x2="380" y2="220" stroke="var(--mut)" stroke-opacity=".4"/><line x1="30" y1="20" x2="30" y2="220" stroke="var(--mut)" stroke-opacity=".4"/>`+d+
  o.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${C}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="5.5" fill="${C}"/>`).join('')+
  `<rect x="252" y="20" width="118" height="28" rx="14" fill="var(--card)" stroke="${C}"/><text x="311" y="38" text-anchor="middle" fill="${C}" style="font:700 11px Inter,sans-serif">4 anomalies flagged</text>`;
},
aiphoto(){
  const f=(x,tag,col,ok)=>`<g><rect x="${x}" y="40" width="150" height="150" rx="12" fill="var(--card)" stroke="${L}" stroke-width="2"/>
  <rect x="${x+12}" y="52" width="126" height="100" rx="6" fill="${ok?'#d9ccf2':'#ffd9d1'}"/>
  <circle cx="${x+108}" cy="76" r="12" fill="${ok?P:C}" opacity=".8"/>
  <path d="M${x+12} 152 L${x+52} 100 L${x+80} 130 L${x+100} 112 L${x+138} 152Z" fill="${ok?P:C}"/>
  <rect x="${x+12}" y="162" width="70" height="18" rx="9" fill="${col}"/><text x="${x+47}" y="175" text-anchor="middle" fill="#fff" style="font:700 10px Inter,sans-serif">${tag}</text></g>`;
  return f(36,'REAL',P,1)+f(214,'AI-MADE',C,0)+`<text x="200" y="124" text-anchor="middle" fill="var(--mut)" style="font:700 20px 'Space Grotesk',sans-serif">vs</text>`;
},
health(){
  const r=rnd(11);let g='';
  for(let y=0;y<7;y++)for(let x=0;x<12;x++){const v=r(),c=v>.94?C:P;g+=`<rect x="${40+x*27}" y="${30+y*24}" width="23" height="20" rx="4" fill="${c}" opacity="${v>.94?.9:(.15+v*.75).toFixed(2)}"/>`}
  return g+`<text x="40" y="218" fill="var(--mut)" style="font:600 11px Inter,sans-serif">Lower</text><rect x="80" y="209" width="120" height="10" rx="5" fill="${P}" opacity=".6"/><text x="208" y="218" fill="var(--mut)" style="font:600 11px Inter,sans-serif">Higher</text><rect x="268" y="207" width="14" height="14" rx="3" fill="${C}"/><text x="288" y="218" fill="var(--mut)" style="font:600 11px Inter,sans-serif">Disparity</text>`;
},
piggy(){
  return `<ellipse cx="170" cy="150" rx="88" ry="62" fill="${C}"/><circle cx="110" cy="96" r="18" fill="${C}"/><ellipse cx="252" cy="150" rx="20" ry="24" fill="#ff8a70"/>
  <circle cx="246" cy="144" r="4" fill="${D}"/><circle cx="246" cy="158" r="4" fill="${D}"/><circle cx="214" cy="126" r="6" fill="${D}"/>
  <rect x="112" y="200" width="20" height="26" rx="6" fill="#e34a2e"/><rect x="200" y="200" width="20" height="26" rx="6" fill="#e34a2e"/>
  <rect x="146" y="88" width="50" height="8" rx="4" fill="${D}"/><circle cx="171" cy="58" r="18" fill="${P}"/><text x="171" y="64" text-anchor="middle" fill="#fff" style="font:700 16px Inter,sans-serif">$</text>
  <path d="M276 36h92a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12h-62l-18 16v-16h-12a12 12 0 0 1-12-12V48a12 12 0 0 1 12-12z" fill="var(--card)" stroke="${P}" stroke-width="2"/>
  <circle cx="304" cy="68" r="5" fill="${P}"/><circle cx="322" cy="68" r="5" fill="${P}" opacity=".6"/><circle cx="340" cy="68" r="5" fill="${P}" opacity=".3"/>`;
},
gobabygo(){
  return `<rect x="40" y="214" width="320" height="6" rx="3" fill="var(--mut)" opacity=".3"/>
  <path d="M70 180 Q74 130 130 122 L190 120 L222 86 L282 86 Q300 88 304 120 L336 128 Q350 134 348 180Z" fill="${P}"/>
  <path d="M228 94 L276 94 Q288 96 290 118 L210 118Z" fill="#d9ccf2"/>
  <circle cx="124" cy="186" r="28" fill="${D}"/><circle cx="124" cy="186" r="11" fill="${L}"/><circle cx="292" cy="186" r="28" fill="${D}"/><circle cx="292" cy="186" r="11" fill="${L}"/>
  <line x1="196" y1="118" x2="182" y2="82" stroke="${D}" stroke-width="6" stroke-linecap="round"/><circle cx="180" cy="76" r="20" fill="none" stroke="${D}" stroke-width="6"/>
  <circle cx="180" cy="76" r="10" fill="${C}"/><circle cx="180" cy="76" r="22" fill="none" stroke="${C}" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>
  <rect x="40" y="40" width="96" height="26" rx="13" fill="var(--card)" stroke="${C}"/><text x="88" y="57" text-anchor="middle" fill="${C}" style="font:700 11px Inter,sans-serif">Push to go</text>`;
},
terminal(){
  const rows=[[90,P],[150,L],[120,P],[180,L],[100,C]];
  return `<rect x="50" y="28" width="300" height="190" rx="14" fill="${D}"/><rect x="50" y="28" width="300" height="30" rx="14" fill="#3a1f66"/><rect x="50" y="46" width="300" height="12" fill="#3a1f66"/>
  <circle cx="72" cy="43" r="5" fill="${C}"/><circle cx="88" cy="43" r="5" fill="${L}"/><circle cx="104" cy="43" r="5" fill="#fff" opacity=".5"/>`+
  rows.map(([w,c],i)=>`<text x="70" y="${86+i*24}" fill="${L}" style="font:700 13px monospace">$</text><rect x="86" y="${76+i*24}" width="${w}" height="10" rx="5" fill="${c}" opacity="${c==P?1:.8}"/>`).join('')+
  `<circle cx="306" cy="182" r="22" fill="#fff"/><path d="M296 182 l7 7 l14 -15" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
};
document.querySelectorAll('[data-art]').forEach(el=>{
  const f=art[el.dataset.art];if(!f)return;
  el.innerHTML=`<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${el.dataset.label||''}">${f()}</svg>`;
});
}
