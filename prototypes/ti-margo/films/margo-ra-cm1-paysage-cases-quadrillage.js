/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 101 : « L'épave de l'archéologue sous-marine » (micro reperage_quadrillage), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-cases-quadrillage-paysage.json.
   Olympe, archéologue sous-marine (combinaison, masque, bouteille, palmes), tend des cordes au-dessus d'une épave : un quadrillage. Colonnes A à E (lettres), lignes 1 à 4 (nombres).
   L'ancre en B3 : la colonne, puis la ligne. Q1 : les amphores en D2 ; A D3 (la ligne voisine), B C2 (la colonne voisine), C D2 → C.
   Q2 : l'ancre en B3, même ligne ? A le canon en D4 (ligne 4), B le coffre en E3, C la cloche en B1 (même colonne) → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ra101P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa101P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisRa101P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeRa101P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa101P=u=>u*u*(3-2*u);
const LETRa101P='ABCDE';

/* LA COQUE de l'épave vue du dessus : (cx, cy) le centre, a = demi-longueur, b = demi-largeur ; bordages, une planche cassée, du sable dessus */
function coqueRa101P(c,cx,cy,a,b){ c.save(); const P=()=>{ c.beginPath(); c.moveTo(cx-a,cy+b*.1); c.bezierCurveTo(cx-a*.75,cy-b*1.12,cx+a*.45,cy-b*1.12,cx+a,cy); c.bezierCurveTo(cx+a*.45,cy+b*1.12,cx-a*.75,cy+b*1.12,cx-a,cy+b*.1); c.closePath(); };
  P(); c.fillStyle='#8a5a2b'; c.fill(); c.save(); P(); c.clip(); c.strokeStyle='#6b4420'; c.lineWidth=3; for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(cx-a,cy+k*b*.3); c.lineTo(cx+a,cy+k*b*.3); c.stroke(); }
  c.lineWidth=4; for(const k of [-.55,-.1,.35,.7]){ c.beginPath(); c.moveTo(cx+k*a,cy-b*1.2); c.lineTo(cx+k*a,cy+b*1.2); c.stroke(); }
  c.fillStyle='rgba(233,216,166,.75)'; c.beginPath(); c.ellipse(cx+a*.62,cy+b*.62,a*.28,b*.4,.3,0,7); c.fill(); c.beginPath(); c.ellipse(cx-a*.7,cy-b*.55,a*.2,b*.3,-.4,0,7); c.fill(); c.restore();
  P(); c.strokeStyle='#4a2f12'; c.lineWidth=6; c.stroke(); c.restore(); }

/* LE FOND DE FOUILLE quadrillé de cordes : G = {x, y, s, cols, rows} ; colonnes A, B, C… dessous, lignes 1, 2, 3… à gauche (1 en bas) ;
   lettres, nombres : 0 → 1 (apparition) ; colonne {i, u} / ligne {j, u} : bande éclairée ; lueurL {i: u}, lueurN {j: u} ; cases {'D3': {coul, a, tirets, u}}.
   Renvoie cXY(i, j) = le centre de la case colonne i (0 = A), ligne j (1 = en bas). */
function fouilleRa101P(c,G,{lettres=1,nombres=1,colonne=null,ligne=null,lueurL={},lueurN={},cases={},z=1}={}){
  const {x,y,s,cols,rows}=G, W=cols*s, H=rows*s, cXY=(i,j)=>[x+(i+.5)*s,y+(rows-j+.5)*s];
  if(z<=0) return cXY; const k=Math.min(1.06,z), cx=x+W/2, cy=y+H/2; c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(x+8,y+8,W,H); c.fillStyle='#e9d8a6'; c.fillRect(x,y,W,H);
  c.strokeStyle='rgba(176,137,72,.35)'; c.lineWidth=3; for(let n=0;n<rows*2;n++){ const yy=y+(n+.5)*H/(rows*2); c.beginPath(); c.moveTo(x+6,yy); c.quadraticCurveTo(cx,yy-8,x+W-6,yy); c.stroke(); }
  coqueRa101P(c,cx,cy,W*.46,H*.4);
  for(const [n,v] of Object.entries(cases)){ const i=LETRa101P.indexOf(n[0]), j=+n.slice(1), u=Math.min(1,v.u??1); if(i<0||u<=0) continue; const [a,b]=cXY(i,j);
    c.save(); c.globalAlpha=u*(v.a??.6); c.fillStyle=v.coul||'#ffa94d'; c.fillRect(a-s/2+3,b-s/2+3,s-6,s-6); c.restore();
    if(v.tirets){ c.save(); c.globalAlpha=u; c.strokeStyle=v.tirets; c.lineWidth=5; c.setLineDash([10,7]); c.strokeRect(a-s/2+6,b-s/2+6,s-12,s-12); c.restore(); } }
  if(colonne&&colonne.u>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,colonne.u)})`; c.fillRect(x+colonne.i*s,y,s,H); }
  if(ligne&&ligne.u>0){ c.fillStyle=`rgba(116,192,252,${.55*Math.min(1,ligne.u)})`; c.fillRect(x,y+(rows-ligne.j)*s,W,s); }
  c.lineCap='round'; for(const [coul,lw] of [['#7a5c2e',8],['#f4e7c1',4]]){ c.strokeStyle=coul; c.lineWidth=lw;
    for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+H); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+W,y+j*s); c.stroke(); } }
  const t=Math.round(s*.5);
  if(lettres>0){ c.globalAlpha=Math.min(1,lettres); for(let i=0;i<cols;i++){ const l=Math.min(1,lueurL[i]||0), px=x+(i+.5)*s, py=y+H+t*.95; haloRSA(c,px,py,t*.85,l); texteRSA(c,LETRa101P[i],px,py,t*(1+.25*l),l>.5?'#ffd43b':'#ffffff'); } c.globalAlpha=1; }
  if(nombres>0){ c.globalAlpha=Math.min(1,nombres); for(let j=1;j<=rows;j++){ const l=Math.min(1,lueurN[j]||0), px=x-t*.95, py=y+(rows-j+.5)*s; haloRSA(c,px,py,t*.85,l); texteRSA(c,String(j),px,py,t*(1+.25*l),l>.5?'#ffd43b':'#ffffff'); } c.globalAlpha=1; }
  c.restore(); return cXY; }

/* LES OBJETS de l'épave, vus du dessus, dans une case : (x, y) le centre, r ≈ la demi-taille ; lueur = halo jaune ; z = apparition */
function objetRa101P(c,type,x,y,r,{lueur=0,z=1,rouge=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.12,z)*r/40; c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,46,0,7); c.fill(); }
  if(rouge>0){ c.strokeStyle=`rgba(250,82,82,${Math.min(1,rouge)})`; c.lineWidth=6; c.beginPath(); c.arc(0,0,44,0,7); c.stroke(); }
  if(type==='ancre'){ for(const [coul,lw] of [['#f8f9fa',13],['#343a40',8]]){ c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.arc(0,-29,7,0,7); c.moveTo(0,-22); c.lineTo(0,30); c.moveTo(-17,-12); c.lineTo(17,-12); c.stroke();
      c.beginPath(); c.arc(0,6,26,.12*Math.PI,.88*Math.PI); c.stroke(); }
    c.fillStyle='#343a40'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*25,16); c.lineTo(sg*34,4); c.lineTo(sg*16,10); c.closePath(); c.fill(); } }
  else if(type==='amphores'){ for(const [dx,dy,a] of [[-14,2,-.22],[15,0,.25]]){ c.save(); c.translate(dx,dy); c.rotate(a); c.fillStyle='#d9480f'; c.strokeStyle='#7c2d12'; c.lineWidth=3;
      c.beginPath(); c.ellipse(0,6,12,21,0,0,7); c.fill(); c.stroke(); c.fillRect(-5,-24,10,12); c.strokeRect(-5,-24,10,12); c.beginPath(); c.roundRect(-8,-30,16,7,3); c.fill(); c.stroke();
      c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*5,-20); c.quadraticCurveTo(sg*14,-20,sg*10,-8); c.stroke(); }
      c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-5,-2); c.lineTo(-6,14); c.stroke(); c.restore(); } }
  else if(type==='cloche'){ c.fillStyle='#f59f00'; c.strokeStyle='#8f5b00'; c.lineWidth=4; c.beginPath(); c.moveTo(-24,20); c.quadraticCurveTo(-20,-4,-14,-16); c.quadraticCurveTo(0,-32,14,-16); c.quadraticCurveTo(20,-4,24,20); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,20,26,6,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-29,6,0,7); c.stroke(); c.fillStyle='#8f5b00'; c.beginPath(); c.arc(0,25,6,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,-10); c.quadraticCurveTo(-14,4,-15,14); c.stroke(); }
  else if(type==='canon'){ c.rotate(-.12); c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f12'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-16,34,32,4); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.strokeStyle='#f8f9fa'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-34,-11); c.lineTo(34,-7); c.lineTo(34,7); c.lineTo(-34,11); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(-36,0,8,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; for(const a of [-14,8,26]){ c.beginPath(); c.moveTo(a,-9); c.lineTo(a,9); c.stroke(); } }
  else if(type==='coffre'){ c.fillStyle='#a0522d'; c.strokeStyle='#4a2f12'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-20,60,42,5); c.fill(); c.stroke(); c.fillStyle='#7a3e12'; c.fillRect(-30,-20,60,12); c.strokeRect(-30,-20,60,12);
    c.fillStyle='#ffd43b'; c.fillRect(-18,-20,7,42); c.fillRect(11,-20,7,42); c.beginPath(); c.roundRect(-6,-10,12,13,3); c.fill(); c.stroke();
    for(const [a,b] of [[30,24],[38,18],[34,30]]){ c.fillStyle='#ffd43b'; c.strokeStyle='#b8860b'; c.lineWidth=2; c.beginPath(); c.arc(a,b,5,0,7); c.fill(); c.stroke(); } }
  c.restore(); }
/* le centre de la case 'D3' dans un quadrillage G */
const caseXYRa101P=(G,n)=>[G.x+(LETRa101P.indexOf(n[0])+.5)*G.s,G.y+(G.rows-(+n.slice(1))+.5)*G.s];

/* OLYMPE, archéologue sous-marine : combinaison noire à bandes cyan, masque, détendeur, bouteille jaune, palmes ; ardoise blanche à la main gauche (texte) */
function olympeRa101P(c,x,yBas,s,T=0,{ardoise=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fab005'; c.strokeStyle='#a87800'; c.lineWidth=4;
  c.beginPath(); c.roundRect(34,-430,46,178,18); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(48,-452,18,24); c.restore();
  persoRa101P(c,x,yBas,s,{haut:'#212529',bas:'#212529',peau:'#e0ac69',cheveux:'#5c3a1e',coupe:'long',bottes:'#212529',brasG:[[-96,-300],[-92,-236]],brasD:[[92,-296],[66,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#22b8cf'; c.lineWidth=8; c.beginPath(); c.moveTo(-54,-392); c.lineTo(-54,-200); c.moveTo(54,-392); c.lineTo(54,-200); c.moveTo(-40,-200); c.lineTo(-40,-30); c.moveTo(40,-200); c.lineTo(40,-30); c.stroke();
  c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#fa5252'; c.lineWidth=6; c.beginPath(); c.roundRect(-34,-484,68,32,12); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-34,-470); c.lineTo(-44,-472); c.moveTo(34,-470); c.lineTo(44,-472); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(0,-444,10,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(8,-440); c.quadraticCurveTo(52,-432,58,-452); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#a87800'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*4,-6); c.lineTo(sg*60,-6); c.lineTo(sg*74,30); c.lineTo(sg*-2,30); c.closePath(); c.fill(); c.stroke(); }
  if(ardoise){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-190,-300,124,92,10); c.fill(); c.stroke(); ecrire(c,ardoise,-128,-252,54,'#1864ab'); }
  for(let i=0;i<4;i++){ const v=(T*.6+i*.25)%1; c.strokeStyle=`rgba(255,255,255,${.7*(1-v)})`; c.lineWidth=3; c.beginPath(); c.arc(60+Math.sin(i*2+T)*8,-470-v*260,6+i*2,0,7); c.stroke(); }
  c.restore(); }

/* LA PIEUVRE qui sort d'une amphore couchée sur le sable : (x, y) le centre de l'amphore, s ; elle sort la tête au fil de u */
function pieuvreRa101P(c,x,y,s,T,u=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
  const hx=-78+(1-u)*40, hy=-12;
  c.strokeStyle='#e8590c'; c.lineWidth=13; for(let i=0;i<4;i++){ const a=Math.sin(T*1.6+i)*.25; c.beginPath(); c.moveTo(hx-10+i*8,hy+26); c.quadraticCurveTo(hx-40-i*14,hy+50+i*6,hx-56-i*10+Math.cos(T+i)*6,hy+30+i*10+a*20); c.stroke(); }
  c.fillStyle='#e8590c'; c.strokeStyle='#a33d07'; c.lineWidth=3; c.beginPath(); c.ellipse(hx,hy-14,34,40,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc078'; for(const [a,b] of [[hx-14,hy-30],[hx+4,hy-40],[hx-4,hy-10]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); }
  for(const ex of [hx-16,hx+12]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(ex,hy+6,9,10,0,0,7); c.fill(); c.fillStyle='#212529'; c.fillRect(ex-6,hy+4,12,4); }
  c.fillStyle='#d9480f'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.ellipse(20,0,64,38,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-16,30,32,6); c.fill(); c.stroke();
  c.lineWidth=6; c.beginPath(); c.moveTo(-36,-14); c.quadraticCurveTo(-30,-40,-6,-30); c.stroke(); c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(30,-30,60,-14); c.stroke();
  c.restore(); }

/* L'ÉPAVE vue de côté, posée dans le sable : (cx, yBas) ; cordes : les cordes tendues au-dessus, tracées au fil de u */
function epaveRa101P(c,cx,yBas,u=0){ c.save(); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#5c3a17'; c.lineWidth=18; c.beginPath(); c.moveTo(cx-40,yBas-120); c.lineTo(cx+60,yBas-330); c.stroke(); c.lineWidth=10; c.beginPath(); c.moveTo(cx+20,yBas-250); c.lineTo(cx+110,yBas-220); c.stroke();
  c.fillStyle='#6b4420'; c.strokeStyle='#3d2610'; c.lineWidth=6; c.beginPath(); c.moveTo(cx-280,yBas-60); c.lineTo(cx-250,yBas-170); c.lineTo(cx+180,yBas-150); c.quadraticCurveTo(cx+270,yBas-170,cx+300,yBas-230); c.quadraticCurveTo(cx+290,yBas-80,cx+200,yBas-10); c.lineTo(cx-260,yBas-10); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#4a2f12'; c.lineWidth=3; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(cx-300,yBas-150+k*24); c.lineTo(cx+320,yBas-160+k*28); c.stroke(); } c.restore();
  c.fillStyle='#0b3d5c'; c.beginPath(); c.moveTo(cx-120,yBas-150); c.lineTo(cx-60,yBas-110); c.lineTo(cx-90,yBas-60); c.lineTo(cx-150,yBas-100); c.closePath(); c.fill();
  for(const a of [cx+40,cx+130]){ c.fillStyle='#3d2610'; c.beginPath(); c.arc(a,yBas-100,16,0,7); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=4; c.stroke(); }
  if(u>0){ const X0=cx-300, X1=cx+320, Y0=yBas-300, Y1=yBas-20; c.fillStyle='#c0a77a'; for(const a of [X0,X1]){ c.fillRect(a-6,Y0-20,12,Y1-Y0+40); }
    c.strokeStyle='#f4e7c1'; c.lineWidth=4; const v=Math.min(1,u);
    for(let k=0;k<=4;k++){ const yy=Y0+k*(Y1-Y0)/4; c.beginPath(); c.moveTo(X0,yy); c.lineTo(X0+(X1-X0)*v,yy); c.stroke(); }
    if(u>1) for(let k=0;k<=5;k++){ const xx=X0+k*(X1-X0)/5; c.beginPath(); c.moveTo(xx,Y0); c.lineTo(xx,Y0+(Y1-Y0)*Math.min(1,u-1)); c.stroke(); } }
  c.restore(); }

/* LA MER : du bleu, des rayons de lumière, des bulles ; sable:true = le fond de sable et des algues (l'accroche) */
function merRa101P(c,T,{sable=false}={}){ c.fillStyle='#0b4f6c'; c.fillRect(-140,-60,1340,860); c.fillStyle='rgba(21,170,191,.13)'; for(const h of [140,240,340]) c.fillRect(-140,-60,1340,h);
  c.fillStyle='rgba(255,255,255,.06)'; for(const a of [-40,300,700,1000]){ c.beginPath(); c.moveTo(a,-60); c.lineTo(a+120,-60); c.lineTo(a+260,800); c.lineTo(a+60,800); c.closePath(); c.fill(); }
  for(let i=0;i<14;i++){ const x=-90+(i*173)%1220, y=760-((T*24+i*97)%820), r=3+(i%3)*2; c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
  if(sable){ c.strokeStyle='#2b8a3e'; c.lineWidth=10; c.lineCap='round'; for(const [a,h] of [[-60,170],[-20,120],[860,150],[1100,190],[1130,120]]){ c.beginPath(); c.moveTo(a,640); c.quadraticCurveTo(a+Math.sin(T*1.3+a)*24,640-h/2,a+Math.sin(T*1.1+a)*14,640-h); c.stroke(); }
    c.fillStyle='#e9d8a6'; c.beginPath(); c.moveTo(-140,620); c.quadraticCurveTo(250,590,560,625); c.quadraticCurveTo(880,655,1200,610); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
    c.fillStyle='#868e96'; c.beginPath(); c.ellipse(780,660,60,24,0,0,7); c.fill(); } }

FILMS['cases-quadrillage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.82, '01-colonnes':10.57, '02-lire':9.19, '03-ordre':8.225, '04-question':11.505, '04b-reponse':15.455, '05-question':17.7, '05b-reponse':14.295, '06-appris':8.475, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cases-quadrillage'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Olympe')-.08, tAr=m0('archéologue'), tBa=m0('bateau'), tTe=m0('tend'), tCo=m0('cordes'), tQd=m0('quadrillage');
  const tCol=m1('colonnes'), tLe1=m1('lettre'), tLi1=m1('lignes'), tNb1=m1('nombre'), tCa1=m1('case');
  const tAn=m2("l'ancre"), tCo2=m2('colonne'), tB2=m2('B'), tLi2=m2('ligne'), tTr2=m2('trois'), tTr22=m2('trois',2);
  const tLe3=m3('lettre'), tNb3=m3('nombre'), tCm=m3('Comme'), tBc=m3('case'), tTb=m3('trouble');
  const tAm=mq1('amphores');
  const tCoR=mr1('colonne'), tDR=mr1('D'), tLiR=mr1('ligne'), tDeR=mr1('deux'), tD2R=mr1('D',2), LA1=lettreT('04b-reponse','A'), tTrA=mr1('trompe'), tLiA=mr1('ligne',2), LB1=lettreT('04b-reponse','B'), tTrB=mr1('trompe',2), tCoB=mr1('colonne',2);
  const tAn2=mq2("l'ancre"), tTr5=mq2('trois'), tLi5=mq2('ligne');
  const tLiS=mr2('ligne'), tTrS=mr2('trois'), tCf=mr2('coffre'), tCn=mr2('canon'), tQu=mr2('quatre'), tCl=mr2('cloche'), tCoS=mr2('colonne'), tLiS3=mr2('ligne',3);
  const tA1=mA('La'), tA2=mA('La',2), tA3=mA('Et');
  const GL={x:190,y:112,s:110,cols:5,rows:4}, GQ={x:-16,y:116,s:98,cols:5,rows:4}, rL=50, rQ=44;
  const OBJ2={ancre:'B3',cloche:'B1',canon:'D4',coffre:'E3'};
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      merRa101P(c,T); apprisRa101P(c,T,1,-30,200,['la colonne : une lettre'],tA1,{taille:62,coul:'#ffd43b'});
      apprisRa101P(c,T,2,-30,350,['la ligne : un nombre'],tA2,{taille:62,coul:'#74c0fc'});
      apprisRa101P(c,T,3,-30,500,['la case : la lettre,','puis le nombre'],tA3,{taille:62}); }
    else if(T>=r2){ /* la ligne 3 : l'ancre et le coffre */
      merRa101P(c,T); const cXY=fouilleRa101P(c,GQ,{ligne:{j:3,u:rampeRa101P(T,tLiS,.4)},lueurN:{3:rampeRa101P(T,tTrS,.3)},colonne:{i:1,u:.6*rampeRa101P(T,tCoS,.4)}});
      for(const [o,n] of Object.entries(OBJ2)){ const [x,y]=caseXYRa101P(GQ,n); objetRa101P(c,o,x,y,rQ,{lueur:o==='coffre'?rampeRa101P(T,tCf,.4):o==='ancre'?.5:0,rouge:o==='canon'?rampeRa101P(T,tQu,.3):o==='cloche'?rampeRa101P(T,tCoS,.3):0}); }
      if(T>=tCf){ const [x,y]=caseXYRa101P(GQ,'E3'); marqueFA(c,x+30,y-30,true,{s:36,u:rampeRa101P(T,tCf+.2,.4)}); }
      if(T<tTrS) et(c,T,tLiS,'même ligne',200,62,56,BLEU); else if(T<tCf) et(c,T,tTrS,`même nombre${NBSP}: 3`,200,62,56,BLEU); else et(c,T,tCf,`le coffre${NBSP}!`,200,62,58,OK);
      piegeTA(c,T,'A',-54,628,['ligne 4'],tCn,tQu,tQu+.4,{taille:46,r:26}); piegeTA(c,T,'C',-54,696,['même colonne'],tCl,tCoS,tLiS3,{taille:46,r:26}); }
    else if(T>=q2){ /* l'ancre en B3 : quel objet sur la même ligne ? */
      merRa101P(c,T); fouilleRa101P(c,GQ); for(const [o,n] of Object.entries(OBJ2)){ const [x,y]=caseXYRa101P(GQ,n); objetRa101P(c,o,x,y,rQ,{lueur:o==='ancre'?.6*rampeRa101P(T,tAn2,.4):0}); }
      if(T<tTr5) et(c,T,tAn2,'l’ancre',200,62,56,BLEU); else if(T<tLi5) et(c,T,tTr5,`l’ancre${NBSP}: B3`,200,62,56,BLEU); else et(c,T,tLi5,`même ligne${NBSP}: ?`,200,62,56,ORANGE); }
    else if(T>=r1){ /* la colonne D, puis la ligne 2 : D2 */
      merRa101P(c,T); fouilleRa101P(c,GQ,{colonne:{i:3,u:rampeRa101P(T,tCoR,.4)},lueurL:{3:rampeRa101P(T,tDR,.3)},ligne:{j:2,u:rampeRa101P(T,tLiR,.4)},lueurN:{2:rampeRa101P(T,tDeR,.3)},
        cases:{D3:{coul:'#fa5252',a:.25,tirets:'#fa5252',u:rampeRa101P(T,LA1,.3)},C2:{coul:'#fa5252',a:.25,tirets:'#fa5252',u:rampeRa101P(T,LB1,.3)}}});
      const [x,y]=caseXYRa101P(GQ,'D2'); objetRa101P(c,'amphores',x,y,rQ,{lueur:rampeRa101P(T,tD2R,.4)});
      if(T>=LA1){ const [a,b]=caseXYRa101P(GQ,'D3'); marqueFA(c,a,b,false,{s:34,u:rampeRa101P(T,tTrA,.4)}); } if(T>=LB1){ const [a,b]=caseXYRa101P(GQ,'C2'); marqueFA(c,a,b,false,{s:34,u:rampeRa101P(T,tTrB,.4)}); }
      if(T<tDR) et(c,T,tCoR,'la colonne',200,62,56,BLEU); else if(T<tDeR) et(c,T,tDR,`la colonne${NBSP}: D`,200,62,56,BLEU); else if(T<tD2R) et(c,T,tDeR,`la ligne${NBSP}: 2`,200,62,56,BLEU); else et(c,T,tD2R,`en D2${NBSP}!`,200,62,58,OK);
      piegeTA(c,T,'A',-54,628,['la ligne voisine'],LA1,tTrA,tLiA,{taille:46,r:26}); piegeTA(c,T,'B',-54,696,['la colonne voisine'],LB1,tTrB,tCoB,{taille:46,r:26}); }
    else if(T>=q1){ /* où sont les amphores ? */
      merRa101P(c,T); fouilleRa101P(c,GQ); if(T>=tAm){ const [x,y]=caseXYRa101P(GQ,'D2'); objetRa101P(c,'amphores',x,y,rQ,{z:zoom(T,tAm,.35)}); }
      if(T>=tAm) et(c,T,tAm,`les amphores${NBSP}: ?`,200,62,56,ORANGE); }
    else if(T>=l3){ /* d'abord la lettre, ensuite le nombre ; l'ardoise d'Olympe */
      merRa101P(c,T); olympeRa101P(c,1000,660,.74,T,{ardoise:T>=tCm?'B3':null});
      if(T>=tLe3){ ecrire(c,'B',160,280,220*Math.min(1,zoom(T,tLe3,.4)),'#ffd43b'); et(c,T,tLe3,'1. la lettre',160,460,50,BLEU); }
      if(T>=tNb3){ ecrire(c,'3',600,280,220*Math.min(1,zoom(T,tNb3,.4)),'#74c0fc'); et(c,T,tNb3,'2. le nombre',600,460,50,VERT); }
      if(T>=tBc) et(c,T,tBc,'la bonne case',380,600,54,OK);
      if(T>=tTb){ c.fillStyle=`rgba(102,120,70,${.35*rampeRa101P(T,tTb,.8)})`; c.fillRect(-140,-60,1340,860); }
      et(c,T,l3+.1,'d’abord la lettre, ensuite le nombre',470,62,54,ORANGE); }
    else if(T>=l2){ /* l'ancre : la colonne B, puis la ligne 3 */
      merRa101P(c,T); olympeRa101P(c,960,660,.72,T); const cXY=fouilleRa101P(c,GL,{colonne:{i:1,u:rampeRa101P(T,tCo2,.4)},lueurL:{1:rampeRa101P(T,tB2,.3)},ligne:{j:3,u:rampeRa101P(T,tLi2,.4)},lueurN:{3:rampeRa101P(T,tTr2,.3)}});
      const [x,y]=caseXYRa101P(GL,'B3'); objetRa101P(c,'ancre',x,y,rL,{z:zoom(T,tAn,.35),lueur:rampeRa101P(T,tTr22,.4)});
      if(T<tCo2) et(c,T,tAn,`où est l’ancre${NBSP}?`,465,62,56,ORANGE); else if(T<tB2) et(c,T,tCo2,'sa colonne',465,62,56,BLEU); else if(T<tLi2) et(c,T,tB2,`sa colonne${NBSP}: B`,465,62,56,BLEU);
      else if(T<tTr2) et(c,T,tLi2,'sa ligne',465,62,56,BLEU); else if(T<tTr22) et(c,T,tTr2,`sa ligne${NBSP}: 3`,465,62,56,BLEU); else et(c,T,tTr22,`la case B3${NBSP}!`,465,62,60,OK); }
    else if(T>=l1){ /* les colonnes ont une lettre, les lignes un nombre ; une case */
      merRa101P(c,T); olympeRa101P(c,960,660,.72,T); fouilleRa101P(c,GL,{z:zoom(T,l1,.4),lettres:rampeRa101P(T,tLe1,.5),nombres:rampeRa101P(T,tNb1,.5),colonne:{i:2,u:T<tLi1?rampeRa101P(T,tCol,.4):0},ligne:{j:2,u:T>=tLi1&&T<tCa1?rampeRa101P(T,tLi1,.4):0},
        cases:{C2:{coul:'#ff922b',a:.7,u:rampeRa101P(T,tCa1,.4)}}});
      if(T>=tCol&&T<tLi1){ const xm=GL.x+2.5*GL.s; flecheRD(c,xm,GL.y+GL.s*2,xm,GL.y+20,{coul:'#e8590c',lw:9,u:rampeRa101P(T,m1('montent'),.4)}); flecheRD(c,xm,GL.y+GL.s*2,xm,GL.y+GL.rows*GL.s-20,{coul:'#e8590c',lw:9,u:rampeRa101P(T,m1('descendent'),.4)}); }
      if(T>=tLi1&&T<tCa1){ const ym=GL.y+2.5*GL.s; flecheRD(c,GL.x+GL.s*2.5,ym,GL.x+20,ym,{coul:'#1864ab',lw:9,u:rampeRa101P(T,m1('gauche'),.4)}); flecheRD(c,GL.x+GL.s*2.5,ym,GL.x+GL.cols*GL.s-20,ym,{coul:'#1864ab',lw:9,u:rampeRa101P(T,m1('droite'),.4)}); }
      if(T<tLe1) et(c,T,tCol,'les colonnes',465,62,58,ORANGE); else if(T<tLi1) et(c,T,tLe1,`une colonne${NBSP}: une lettre`,465,62,56,ORANGE);
      else if(T<tNb1) et(c,T,tLi1,'les lignes',465,62,58,BLEU); else if(T<tCa1) et(c,T,tNb1,`une ligne${NBSP}: un nombre`,465,62,56,BLEU); else et(c,T,tCa1,'une case',465,62,60,OK); }
    else { /* l'accroche : le fond de la mer, l'épave, Olympe, la pieuvre */
      merRa101P(c,T,{sable:true}); epaveRa101P(c,560,640,rampeRa101P(T,tTe,1.2)*2); pieuvreRa101P(c,1010,660,1.05,T,rampeRa101P(T,1,1.5)); olympeRa101P(c,90,650,.8,T);
      et(c,T,finTitre+.08,'Olympe',90,62,58,BLEU);
      if(T<tBa) et(c,T,tAr,'archéologue sous-marine',620,62,54,VERT); else if(T<tCo) et(c,T,tBa,'un très vieux bateau',620,62,54,VERT); else if(T<tQd) et(c,T,tCo,'des cordes tendues',620,62,54,ORANGE); else et(c,T,tQd,`un quadrillage${NBSP}!`,620,62,58,OK); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`Où sont les amphores${NBSP}?`,mq1('Où'),mq1('sont'),mq1('les'),tAm)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['D3','trois'],['C2','deux'],['D2','deux',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`En D2${NBSP}!`,mr1('en'),tD2R)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Quel objet est sur',mq2('Quel'),mq2('objet'),mq2('est',2),mq2('sur')),ph(`la même ligne${NBSP}?`,mq2('la'),mq2('même'),tLi5)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Le canon, en\u00a0D4','quatre'],['Le coffre, en\u00a0E3','trois',2],['La cloche, en\u00a0B1','un']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('Le coffre',mr2('le'),tCf)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+8.6,'Se repérer<br>sur un quadrillage');
  return { clips,FIN,titre:"L'épave de l'archéologue sous-marine",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
