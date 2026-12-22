/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 101 : « La boîte de chocolats » (micro reperage_quadrillage), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-cases-quadrillage-short.json.
   Un chocolat a disparu de la boîte de Ti Margo ; son ouistiti, les joues pleines, se cache derrière le couvercle. La boîte : colonnes A à D, lignes 1 à 3 ; une seule case vide, C1.
   A C1, B D1 (la colonne voisine), C C2 (la ligne voisine) → A. Commentaire : le chocolat en cœur, en B3 (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ra101).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa101(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
const rampeRa101=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa101=u=>u*u*(3-2*u);
const LETRa101='ABCD';

/* UN CHOCOLAT dans sa caissette : (x, y) le centre, r ; coeur = un chocolat en cœur ; vide = la caissette seule */
function chocoRa101(c,x,y,r,{coeur=false,vide=false}={}){ c.save(); c.translate(x,y);
  c.fillStyle='#a47148'; c.strokeStyle='#6f4a2a'; c.lineWidth=3; c.beginPath(); for(let i=0;i<24;i++){ const a=i/24*Math.PI*2, R=r*(i%2?1.12:1.2); c[i?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R); } c.closePath(); c.fill(); c.stroke();
  if(vide){ c.fillStyle='#f1dcb4'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.setLineDash([8,6]); c.beginPath(); c.arc(0,0,r*.92,0,7); c.fill(); c.stroke(); c.setLineDash([]); c.fillStyle='rgba(92,51,23,.8)'; for(const [a,b] of [[-.3,.2],[.25,-.3],[.1,.35]]){ c.beginPath(); c.arc(a*r,b*r,r*.07,0,7); c.fill(); } c.restore(); return; }
  if(coeur){ c.fillStyle='#9c2f2f'; c.strokeStyle='#5c1414'; c.beginPath(); c.moveTo(0,r*.85); c.bezierCurveTo(-r*1.3,-r*.1,-r*.6,-r*1.05,0,-r*.42); c.bezierCurveTo(r*.6,-r*1.05,r*1.3,-r*.1,0,r*.85); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r*.35,-r*.35,r*.16,r*.1,-.6,0,7); c.fill(); }
  else { c.fillStyle='#5c3317'; c.strokeStyle='#3a1f0d'; c.beginPath(); c.arc(0,0,r*.9,0,7); c.fill(); c.stroke(); c.strokeStyle='#c08552'; c.lineWidth=r*.12; c.lineCap='round';
    c.beginPath(); c.moveTo(-r*.5,-r*.1); c.quadraticCurveTo(-r*.25,-r*.45,0,-r*.1); c.quadraticCurveTo(r*.25,r*.25,r*.5,-r*.1); c.stroke(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-r*.35,-r*.45,r*.2,r*.1,-.5,0,7); c.fill(); }
  c.restore(); }

/* LA BOÎTE vue du dessus, en quadrillage : G = {x, y, s, cols, rows} ; vides = ['C1'] ; coeur = 'B3' ; colonne {i, u}, ligne {j, u} ; lueurL, lueurN ; croix {'D1': u} = case fausse en tirets */
function boiteRa101(c,G,{vides=[],coeur=null,colonne=null,ligne=null,lueurL={},lueurN={},croix={},noms=true}={}){ const {x,y,s,cols,rows}=G, W=cols*s, H=rows*s, cXY=(i,j)=>[x+(i+.5)*s,y+(rows-j+.5)*s];
  c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(x-14,y-14,W+40,H+40); c.fillStyle='#7b3f1d'; c.fillRect(x-22,y-22,W+44,H+44); c.fillStyle='#f3d9a4'; c.fillRect(x,y,W,H);
  if(colonne&&colonne.u>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,colonne.u)})`; c.fillRect(x+colonne.i*s,y,s,H); }
  if(ligne&&ligne.u>0){ c.fillStyle=`rgba(116,192,252,${.6*Math.min(1,ligne.u)})`; c.fillRect(x,y+(rows-ligne.j)*s,W,s); }
  c.strokeStyle='#b8894f'; c.lineWidth=5; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+H); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+W,y+j*s); c.stroke(); }
  for(let i=0;i<cols;i++) for(let j=1;j<=rows;j++){ const n=LETRa101[i]+j, [a,b]=cXY(i,j); chocoRa101(c,a,b,s*.32,{vide:vides.includes(n),coeur:n===coeur}); }
  for(const [n,u] of Object.entries(croix)){ if(!(u>0)) continue; const [a,b]=cXY(LETRa101.indexOf(n[0]),+n.slice(1)); c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=6; c.setLineDash([12,8]); c.strokeRect(a-s/2+6,b-s/2+6,s-12,s-12); c.restore(); }
  const t=Math.round(s*.46); if(!noms) return cXY;
  for(let i=0;i<cols;i++){ const l=Math.min(1,lueurL[i]||0), px=x+(i+.5)*s, py=y+H+22+t*.8; haloRSA(c,px,py,t*.85,l); texteRSA(c,LETRa101[i],px,py,t*(1+.25*l),l>.5?'#ffd43b':'#ffffff'); }
  for(let j=1;j<=rows;j++){ const l=Math.min(1,lueurN[j]||0), px=x-22-t*.8, py=y+(rows-j+.5)*s; haloRSA(c,px,py,t*.85,l); texteRSA(c,String(j),px,py,t*(1+.25*l),l>.5?'#ffd43b':'#ffffff'); }
  return cXY; }

/* LE OUISTITI : (x, y) le centre de la tête, s ; grandes touffes blanches aux oreilles, tache blanche au front, queue annelée ;
   joues = joues gonflées ; choco = 0 → 1 : du chocolat autour de la bouche, puis jusqu'aux oreilles (2) ; corps:false = la tête et les mains seules (derrière le couvercle) */
function ouistitiRa101(c,x,y,s,T=0,{joues=true,choco=0,corps=true}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  if(corps){ c.strokeStyle='#5f5346'; c.lineWidth=16; c.beginPath(); c.moveTo(30,150); c.bezierCurveTo(130,170,150,60,110,20+Math.sin(T*1.5)*8); c.stroke();
    c.strokeStyle='#d8cbb8'; c.lineWidth=16; c.setLineDash([10,14]); c.beginPath(); c.moveTo(30,150); c.bezierCurveTo(130,170,150,60,110,20+Math.sin(T*1.5)*8); c.stroke(); c.setLineDash([]);
    c.fillStyle='#7a6b5a'; c.strokeStyle='#3d342a'; c.lineWidth=3; c.beginPath(); c.ellipse(0,110,52,70,0,0,7); c.fill(); c.stroke(); c.fillStyle='#a89a86'; c.beginPath(); c.ellipse(0,120,30,46,0,0,7); c.fill();
    c.fillStyle='#3d342a'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,176,20,11,0,0,7); c.fill(); } }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=2; for(const sg of [-1,1]){ for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(sg*(56+k*4),-6+(k-2)*10,26,12,sg*(.3*(k-2)),0,7); c.fill(); } }
  c.fillStyle='#5f5346'; c.strokeStyle='#3d342a'; c.lineWidth=3; c.beginPath(); c.arc(0,0,52,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-12,-48); c.lineTo(12,-48); c.lineTo(0,-24); c.closePath(); c.fill();
  c.fillStyle='#c9a47a'; c.beginPath(); c.ellipse(0,10,34,36,0,0,7); c.fill();
  for(const sg of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(sg*15,-2,11,0,7); c.fill(); c.fillStyle='#3b1f0b'; c.beginPath(); c.arc(sg*15,-1,7.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*15+2,-4,2.5,0,7); c.fill(); }
  c.fillStyle='#3d342a'; c.beginPath(); c.ellipse(0,16,5,3.5,0,0,7); c.fill();
  if(joues){ c.fillStyle='#c9a47a'; c.strokeStyle='#8a6a48'; c.lineWidth=2; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*26,28,17,0,7); c.fill(); c.stroke(); } c.strokeStyle='#3d342a'; c.lineWidth=3; c.beginPath(); c.moveTo(-8,32); c.lineTo(8,32); c.stroke(); }
  if(choco>0){ c.fillStyle='#5c3317'; c.globalAlpha=Math.min(1,choco); for(const [a,b,r] of [[-14,38,7],[10,40,8],[22,30,6],[-24,24,5]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
    if(choco>1){ c.globalAlpha=Math.min(1,choco-1); for(const [a,b,r] of [[-60,-14,9],[64,-8,10],[-70,6,7],[58,14,8],[-30,-30,6],[34,-26,7]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } c.globalAlpha=1; }
  c.restore(); }

/* LA CUISINE de l'accroche : mur, carrelage, table */
function cuisineRa101(c){ c.fillStyle='#fff4e6'; c.fillRect(-50,-50,1160,830); c.strokeStyle='#ffd8a8'; c.lineWidth=3; for(let x=-40;x<1100;x+=80){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x,430); c.stroke(); } for(let y=30;y<430;y+=80){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); }
  c.fillStyle='#b07d45'; c.fillRect(-50,430,1160,360); c.fillStyle='#8a5a2b'; c.fillRect(-50,430,1160,16); }
/* LES BRAS CROISÉS de Ti Margo, par-dessus son ventre : (x, yBas, s) comme margoRa101 */
function brasCroisesRa101(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=14; c.beginPath(); c.moveTo(-30,-122); c.lineTo(52,-92); c.stroke();
  c.strokeStyle='#7cc242'; c.beginPath(); c.moveTo(58,-124); c.lineTo(-24,-94); c.stroke(); c.restore(); }

FILMS['cases-quadrillage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.025, '01-question':12.925, '01b-reponse':13.935, '02-commentaire':6.49, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cases-quadrillage'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Un')-.08, tCh=m0('chocolat'), tBo=m0('boîte'), tOu=m0('ouistiti'), tCs=m0('chose');
  const tSe=mq('seule'), tVi=mq('vide'), tLq=mq('Laquelle');
  const tCo=mr('Colonne'), tC=mr('C'), tLi=mr('ligne'), tUn=mr('un'), tUn2=mr('un',2), LB=lettreT('01b-reponse','B'), tDe=mr('décalé'), tCo2=mr('colonne',2), LC=mr('C',3), tLi2=mr('ligne',2), tQu=mr('Quant'), tCh2=mr('chocolat'), tOr=mr('oreilles');
  const cCh=mc('chocolat'), cCo=mc('cœur');
  const G={x:248,y:140,s:140,cols:4,rows:3};
  const gR=T=>{ const k=douxRa101(rampeRa101(T,LB-.12,.35)), s=140+(100-140)*k; return {x:528-2*s-120*k,y:140+(118-140)*k,s,cols:4,rows:3}; }; /* à l'arrivée des pièges, la boîte rapetisse et se pousse à gauche ; le ouistiti à droite */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la boîte ouverte, le ouistiti derrière le couvercle, Ti Margo bras croisés */
      cuisineRa101(c); c.fillStyle='#9c4f22'; c.strokeStyle='#5c2d12'; c.lineWidth=5; c.beginPath(); c.moveTo(380,430); c.lineTo(420,170); c.lineTo(900,170); c.lineTo(860,430); c.closePath(); c.fill(); c.stroke(); /* le couvercle, debout derrière */
      ecrire(c,'♥',640,300,120,'#e03131');
      ouistitiRa101(c,880,190,1.05,T,{corps:false,joues:true,choco:T>=tOu?rampeRa101(T,tOu,.5):0}); c.fillStyle='#3d342a'; for(const a of [830,925]){ c.beginPath(); c.ellipse(a,176,18,12,0,0,7); c.fill(); }
      boiteRa101(c,{x:420,y:440,s:90,cols:4,rows:3},{vides:['C1'],noms:false}); c.fillStyle='#b07d45'; c.fillRect(-50,758,1160,40);
      margoRa101(c,140,700,1.15,{guidon:true}); brasCroisesRa101(c,140,700,1.15);
      et(c,T,finTitre+.08,T<tBo?'un chocolat':'un chocolat a disparu',528,78,64,BLEU);
      if(T>=tOu) et(c,T,tOu,'mon ouistiti',880,330,58,ORANGE); if(T>=tCs) ecrire(c,'?',990,110,110*Math.min(1.1,zoom(T,tCs,.4)),'#e8590c'); }
    else if(T>=com){ /* à toi : le chocolat en cœur */
      ardoise(c); if(T<mc('quelle')) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else if(T<cCo) et(c,T,mc('quelle'),`quelle case${NBSP}?`,528,72,66,ORANGE); else et(c,T,cCo,`le cœur${NBSP}: ?`,528,72,66,VERT); const cXY=boiteRa101(c,G,{coeur:'B3'});
      if(T>=cCo){ const [a,b]=cXY(1,3); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.arc(a,b,G.s*.48*Math.min(1.1,zoom(T,cCo,.4)),0,7); c.stroke(); } }
    else if(T>=LB-.12){ /* les pièges, et le ouistiti barbouillé */
      ardoise(c); const g=gR(T); boiteRa101(c,g,{vides:['C1'],colonne:{i:2,u:1},ligne:{j:1,u:1},lueurL:{2:1},lueurN:{1:1},croix:{D1:rampeRa101(T,LB,.3),C2:rampeRa101(T,LC,.3)}});
      et(c,T,r+.1,`la case C1${NBSP}!`,g.x+2*g.s,72,64,OK);
      if(T>=tQu) ouistitiRa101(c,900,290,.95,T,{joues:false,choco:1+rampeRa101(T,tCh2,.6)}); if(T>=tOr) et(c,T,tOr,'jusqu’aux oreilles',860,188,46,ORANGE);
      piegeTA(c,T,'B',90,560,['la colonne voisine'],LB,tDe,tCo2,{taille:62,r:40,maxW:640}); piegeTA(c,T,'C',90,665,['la ligne voisine'],LC,tLi2,tLi2+.4,{taille:62,r:40,maxW:640}); }
    else if(T>=r){ /* la colonne C, puis la ligne 1 : C1 */
      ardoise(c); boiteRa101(c,G,{vides:['C1'],colonne:{i:2,u:rampeRa101(T,tCo,.4)},lueurL:{2:rampeRa101(T,tC,.3)},ligne:{j:1,u:rampeRa101(T,tLi,.4)},lueurN:{1:rampeRa101(T,tUn,.3)}});
      if(T<tC) et(c,T,tCo,'la colonne',528,72,62,BLEU); else if(T<tUn) et(c,T,tC,`la colonne${NBSP}: C`,528,72,62,BLEU); else if(T<tUn2) et(c,T,tUn,`la ligne${NBSP}: 1`,528,72,62,BLEU); else et(c,T,tUn2,`la case C1${NBSP}!`,528,72,64,OK); }
    else { /* une seule case vide : laquelle ? */
      ardoise(c); boiteRa101(c,G,{vides:['C1']}); if(T<tLq) et(c,T,tSe,'une seule case vide',528,72,62,BLEU); else et(c,T,tLq,`la case vide${NBSP}: ?`,528,72,64,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Une seule case est vide.',mq('Une'),tSe,mq('case'),mq('est'),tVi),ph(`Laquelle${NBSP}?`,tLq)],pause:pauseQ,
    choix:[['C1','un'],['D1','un',2],['C2','deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('La case C1',mr('la'),mr('case'),tUn2)],suite:[] };
  poserMiniature(outils,q+4.2,'La boîte<br>de chocolats',ardoiseMini([['Une case vide :','#ffd43b'],['laquelle ?']],560,310));
  return { clips,FIN,titre:"La boîte de chocolats",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
