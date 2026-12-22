/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 104 : « L'âne et la carotte » (micro reperage_deplacement), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-deplacement-short.json.
   Sur un chemin de campagne, Ti Margo, sur son âne gris, tend une carotte au bout d'un bâton ; l'âne recule. L'âne en (6 ; 4) recule de 3 carreaux vers la gauche : 6 − 3 = 3, la hauteur reste 4 → (3 ; 4).
   A (6 ; 1) descend, B (3 ; 4), C (9 ; 4) part vers la droite → B. Commentaire : de (3 ; 4), il monte de 2 (non dit). Une flèche par carreau, comptée.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ra104).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa104(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeRa104=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa104=u=>u*u*(3-2*u);
const NBRa104=' ', cpRa104=(i,j)=>`(${i}${NBRa104};${NBRa104}${j})`;
const DIRRa104={d:[1,0],g:[-1,0],h:[0,1],b:[0,-1]};

/* LE PLAN : feuille vert pâle, quadrillage, graduations depuis 0 ; renvoie R.xy(i, j) */
function planRa104(c,G,o={}){ const t=Math.round(G.s*.42); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  c.fillStyle='#ebfbee'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  return quadrillageRSA(c,G,{fond:'#ebfbee',trait:'#8ce99a',lw:3,texteDepart:'',depart:0,...o}); }
/* LES PAS : n flèches d'UN carreau, depuis le nœud (i, j), vers dir ; u = flèches tracées (réel) ; numéros 1, 2, 3 */
function pasRa104(c,R,i,j,dir,n,u,{coul='#e8590c',taille=34,lw=9}={}){ const [di,dj]=DIRRa104[dir];
  for(let k=0;k<n;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const [a,b]=R.xy(i+di*k,j+dj*k), [m,n2]=R.xy(i+di*(k+1),j+dj*(k+1)), e=.16;
    flecheRD(c,a+(m-a)*e,b+(n2-b)*e,a+(m-a)*(1-e),b+(n2-b)*(1-e),{u:v,coul,lw});
    if(v>=.7){ const cx=(a+m)/2+(dj?28:0), cy=(b+n2)/2+(di?40:0); c.fillStyle='#fff'; c.beginPath(); c.arc(cx,cy,taille*.62,0,7); c.fill(); texteRSA(c,String(k+1),cx,cy+2,taille,coul); } } }
function fauxRa104(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=6; c.setLineDash([10,7]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
/* LA TÊTE DE L'ÂNE dans un disque blanc, posée sur un nœud : (x, y) le nœud ; r ; z ; lueur */
function pionAneRa104(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*1.5,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); const u=r/40; c.scale(u,u);
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=2.5; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*14,-24,7,18,sg*.35,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(0,0,20,24,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(0,14,14,11,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*8,-4,3.5,0,7); c.fill(); c.beginPath(); c.arc(sg*5,15,2,0,7); c.fill(); } c.restore();
  c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(x,y+r*.82,5,0,7); c.fill(); c.stroke(); }
/* LA CAROTTE */
function carotteRa104(c,x,y,s,a=.4){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#fd7e14'; c.strokeStyle='#c25400'; c.lineWidth=2; c.beginPath(); c.moveTo(-9,0); c.lineTo(9,0); c.lineTo(0,46); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.lineCap='round'; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(0,0); c.lineTo(d,-18); c.stroke(); } c.restore(); }
/* L'ÂNE GRIS, de profil vers la droite : (x, yBas), s ; grandes oreilles, crinière sombre, museau blanc, queue à houppe ; T : il agite la queue */
function aneRa104(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const G='#868e96', N='#495057';
  c.strokeStyle=N; c.lineWidth=6; c.beginPath(); c.moveTo(-110,-150); c.quadraticCurveTo(-140,-110,-136+Math.sin(T*3)*8,-70); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-136+Math.sin(T*3)*8,-62,8,14,0,0,7); c.fill();
  c.strokeStyle=G; c.lineWidth=20; for(const a of [-80,-50,60,86]){ c.beginPath(); c.moveTo(a,-110); c.lineTo(a+(a>0?4:-4),0); c.stroke(); } c.strokeStyle='#343a40'; c.lineWidth=20; for(const a of [-84,-54,64,90]){ c.beginPath(); c.moveTo(a,-10); c.lineTo(a,0); c.stroke(); }
  c.fillStyle=G; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.ellipse(0,-150,120,58,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-118,80,22,0,0,7); c.fill();
  c.fillStyle=G; c.beginPath(); c.moveTo(80,-180); c.quadraticCurveTo(110,-250,140,-270); c.lineTo(190,-230); c.quadraticCurveTo(140,-200,120,-140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(84,-190); c.quadraticCurveTo(108,-256,138,-276); c.lineTo(132,-260); c.quadraticCurveTo(110,-240,96,-184); c.closePath(); c.fill();
  c.fillStyle=G; c.beginPath(); c.ellipse(170,-250,44,30,.5,0,7); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(198,-232,20,16,.5,0,7); c.fill(); c.stroke();
  for(const a of [-.2,.25]){ c.save(); c.translate(150,-272); c.rotate(a); c.fillStyle=G; c.beginPath(); c.ellipse(0,-40,12,42,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-40,6,30,0,0,7); c.fill(); c.restore(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(168,-258,5,0,7); c.fill(); c.beginPath(); c.arc(206,-234,3,0,7); c.fill(); c.restore(); }
/* LE CHEMIN DE CAMPAGNE : ciel, collines, herbe, chemin de terre */
function campagneRa104(c){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(-50,360); c.quadraticCurveTo(300,260,600,340); c.quadraticCurveTo(860,400,1110,300); c.lineTo(1110,800); c.lineTo(-50,800); c.closePath(); c.fill();
  c.fillStyle='#51cf66'; c.fillRect(-50,470,1160,330); c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(-50,600); c.quadraticCurveTo(500,560,1110,610); c.lineTo(1110,730); c.quadraticCurveTo(500,700,-50,740); c.closePath(); c.fill();
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(920,110,50,0,7); c.fill(); }

FILMS['deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.88, '01-question':18.055, '01b-reponse':16.785, '02-commentaire':7.905, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['deplacement'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Mon')-.08, tAn=m0('âne'), tTe=m0('têtu'), tAv=m0("d'avancer"), tRc=m0('recule');
  const tSiQ=mq('six'), tQuQ=mq('quatre'), tRcQ=mq('recule'), tTrQ=mq('trois'), tGaQ=mq('gauche'), tOuQ=mq('Où');
  const tGa=mr('gauche'), tDi=mr('diminue'), tSi=mr('six'), tMo=mr('moins'), tTr=mr('trois'), tTr2=mr('trois',2), tHt=mr('hauteur'), tQu=mr('quatre'), tTr3=mr('trois',3), tQu2=mr('quatre',2), LA=lettreT('01b-reponse','A'), tDe=mr('descend'), LC=lettreT('01b-reponse','C'), tDr=mr('droite'), tAl=mr('voulais');
  const cQu=mc('quatre'), cMo=mc('monte'), cDe=mc('deux'), cOu=mc('Où');
  const G={x:176,y:150,s:84,cols:9,rows:5};
  const gR=T=>{ const k=douxRa104(rampeRa104(T,LA-.12,.35)), s=84+(62-84)*k; return {x:176+(258-176)*k,y:150+(124-150)*k,s,cols:9,rows:5}; };
  const lerp=(p,q,v)=>[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo sur son âne, la carotte au bout du bâton ; l'âne recule */
      campagneRa104(c); const x=600-(T>=tRc?Math.min(1,(T-tRc)/1.2)*90:0); aneRa104(c,x,660,1.15,T); margoRa104(c,x-10,660-205*1.15+6,.85);
      const hx=x-10+70*.85, hy=660-205*1.15+6-140*.85; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+300,hy-60); c.stroke();
      c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(hx+300,hy-60); c.lineTo(hx+300,hy+10); c.stroke(); carotteRa104(c,hx+300,hy+6,1.3,0);
      et(c,T,finTitre+.08,'mon âne',528,78,66,BLEU); if(T>=tTe&&T<tAv) et(c,T,tTe,'un peu têtu',300,200,58,ORANGE);
      if(T>=tAv&&T<tRc) et(c,T,tAv,'avance !',300,200,62,VERT); if(T>=tRc){ et(c,T,tRc,'il recule !',300,200,62,ROSE); flecheRD(c,x-140,560,x-300,560,{coul:'#e03131',lw:12,u:rampeRa104(T,tRc,.5)}); } }
    else if(T>=com){ /* à toi : de (3 ; 4), il monte de 2 */
      ardoise(c); const R=planRa104(c,G); const [x,y]=R.xy(3,4); pionAneRa104(c,x,y,36);
      if(T>=cDe){ carteFlecheRD(c,x+116,y-10,70,'h',{z:zoom(T,cDe,.35)}); ecrire(c,'2',x+176,y-8,56*Math.min(1,zoom(T,cDe,.35)),'#1864ab'); }
      if(T<cQu) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else if(T<cMo) et(c,T,cQu,`l’âne${NBSP}: ${cpRa104(3,4)}`,528,72,62,BLEU); else if(T<cOu) et(c,T,cMo,'il monte de 2',528,72,62,BLEU); else et(c,T,cOu,`où est-il${NBSP}?`,528,72,64,VERT); }
    else if(T>=LA-.12){ /* les pièges */
      ardoise(c); const g=gR(T), R=planRa104(c,g); pasRa104(c,R,6,4,'g',3,3,{taille:28,lw:8}); const [x,y]=R.xy(3,4); pionAneRa104(c,x,y,g.s*.38,{lueur:1});
      et(c,T,r+.1,`${cpRa104(3,4)}${NBSP}!`,528,72,64,OK);
      if(T>=LA){ const [a,b]=R.xy(6,1); fauxRa104(c,a,b,g.s*.36,rampeRa104(T,LA,.3)); marqueFA(c,a,b,false,{s:28,u:rampeRa104(T,tDe,.4)}); }
      if(T>=LC){ const [a,b]=R.xy(9,4); fauxRa104(c,a,b,g.s*.36,rampeRa104(T,LC,.3)); carotteRa104(c,a+14,b-40,.8); marqueFA(c,a,b,false,{s:28,u:rampeRa104(T,tDr,.4)}); }
      piegeTA(c,T,'A',90,575,['vers le bas'],LA,tDe,tDe+.5,{taille:58,r:38,maxW:640}); piegeTA(c,T,'C',90,670,['vers la droite'],LC,tDr,tAl,{taille:58,r:38,maxW:640}); }
    else if(T>=r){ /* 3 pas vers la gauche : 6 − 3 = 3 ; la hauteur reste 4 */
      ardoise(c); const R=planRa104(c,G); const u=3*rampeRa104(T,tGa,1.4); pasRa104(c,R,6,4,'g',3,u); const p=lerp(R.xy(6,4),R.xy(3,4),u/3); pionAneRa104(c,p[0],p[1],36,{lueur:rampeRa104(T,tQu2,.4)});
      if(T<tDi) et(c,T,tGa,'vers la gauche',528,72,62,ORANGE); else if(T<tSi) et(c,T,tDi,'le 1er nombre diminue',528,72,58,ORANGE);
      else if(T<tHt) ligneTA(c,T,528,72,[['6',tSi,'#ffa94d'],['−',tMo],['3',tTr,'#ffa94d'],['=',tTr2],['3',tTr2,OK]],80,{maxW:600});
      else if(T<tTr3) et(c,T,tHt,`la hauteur reste 4`,528,72,62,BLEU); else et(c,T,tTr3,`${cpRa104(3,4)}${NBSP}!`,528,72,66,OK); }
    else { /* l'âne en (6 ; 4) ; il recule de 3 vers la gauche */
      ardoise(c); const R=planRa104(c,G); const [x,y]=R.xy(6,4); pionAneRa104(c,x,y,36,{z:zoom(T,q+.3,.35)});
      if(T>=tGaQ){ carteFlecheRD(c,900,72,80,'g',{z:zoom(T,tGaQ,.35),coul:'#e8590c'}); ecrire(c,'3',975,74,62*Math.min(1,zoom(T,tGaQ,.35)),'#ffa94d'); }
      if(T<tQuQ) et(c,T,tSiQ,'l’âne',528,72,62,BLEU); else if(T<tGaQ) et(c,T,tQuQ,`l’âne${NBSP}: ${cpRa104(6,4)}`,528,72,62,BLEU); else if(T<tOuQ) et(c,T,tGaQ,'3 carreaux vers la gauche',528,72,58,ORANGE); else et(c,T,tOuQ,`où est-il${NBSP}?`,528,72,64,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`En (6${NBSP};${NBSP}4), il recule de 3`,mq('en'),tQuQ,mq('il',2),tRcQ,mq('de'),tTrQ),ph('vers la gauche.',mq('vers'),mq('la'),tGaQ),ph(`Où${NBSP}est\u2011il${NBSP}?`,tOuQ)],pause:pauseQ,
    choix:[['(6 ; 1)','un'],['(3 ; 4)','quatre',2],['(9 ; 4)','quatre',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`(3${NBSP};${NBSP}4)`,tTr3)],suite:[] };
  poserMiniature(outils,q+6.2,'L’âne<br>et la carotte',ardoiseMini([['En (6 ; 4), il recule','#ffd43b'],['de 3 à gauche : où ?']],560,310));
  return { clips,FIN,titre:"L'âne et la carotte",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
