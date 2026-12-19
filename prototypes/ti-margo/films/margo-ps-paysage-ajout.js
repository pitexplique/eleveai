/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 12 : « La valise » (micro ps_pb_ajout), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§11). J'en ajoute un ; même si je ne les vois plus, je sais combien. Mot nouveau : dedans.
   Question : la valise est fermée, combien de doudous dedans ? → la carte ORANGE, à droite (trois doigts) ; la verte en a deux. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

/* un pingouin doudou assis, de face, à la taille d'un doudouMA (≈ 270 × s de haut) */
function pingouinPS(c,x,yBas,s,{lueur=0}={}){ lueurPS(c,x,yBas-120*s,130*s,160*s,lueur); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineWidth=4; c.strokeStyle='#1b1f24';
  const E=(dx,dy,rx,ry,f,a=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(dx,dy,rx,ry,a,0,7); c.fill(); c.stroke(); };
  for(const d of [-1,1]) E(d*30,-8,30,14,'#ff922b');
  for(const d of [-1,1]) E(d*58,-78,18,48,'#343a40',d*-.35);
  E(0,-70,62,72,'#343a40'); E(0,-62,42,58,'#ffffff');
  E(0,-170,56,52,'#343a40'); E(0,-160,38,34,'#ffffff');
  c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(-14,-156); c.lineTo(14,-156); c.lineTo(0,-136); c.closePath(); c.fill(); c.stroke();
  for(const d of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(d*18,-172,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*18+2,-174,2.4,0,7); c.fill(); }
  c.fillStyle='rgba(255,120,150,.45)'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*30,-150,9,6,0,0,7); c.fill(); }
  c.restore(); }
/* un doudou : 0 ours, 1 lapin, 2 pingouin */
function doudouValisePS(c,i,x,yBas,s,l){ if(i===2) pingouinPS(c,x,yBas,s,{lueur:l}); else doudouMA(c,x,yBas,s,['ours','lapin'][i],{lueur:l}); }

FILMS['ajout']=function(outils){
  const DUR={'00-accroche':7.014,'01-deux':7.286,'02-ajouter':6.691,'03-question':8.539,'03b-reponse':11.138,'04-jeu':16.393};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,deu,ajo,q,r,jeu]=K.t;
    const m1=m('01-deux'), tD=[m1('doudou',1),m1('doudou',2)], tDeux=m1('deux');
  const m2=m('02-ajouter'), tP=m2('doudou'), tFerme=m2('ferme'), tClic=m2('Clic');
  const mq=m('03-question'), tFermee=mq('fermee'), tComb=mq('Combien');
  const mr=m('03b-reponse'), tOuvre=mr('ouvre'), tRD=mr('Deux'), tRE=mr('encore'), tRT=mr('trois'), tTd=mr('Trois'), tCarte=mr('carte');
  const mj=m('04-jeu'), tJ=[mj('mets'),mj('doudous',1),mj('doudou',1)], tJF=mj('Ferme'), tJC=mj('Combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#dff3ee'); g.addColorStop(1,'#c9e9e1'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    /* le soubassement en bois */
    c.fillStyle='#b9dccf'; c.fillRect(0,560,1920,220); c.fillStyle='#8fbfae'; c.fillRect(0,552,1920,14);
    c.strokeStyle='rgba(90,140,120,.35)'; c.lineWidth=4; for(let x=60;x<1920;x+=160){ c.beginPath(); c.roundRect(x,590,120,160,10); c.stroke(); }
    /* le porte-manteau et trois manteaux, en haut à gauche */
    c.fillStyle='#a0703f'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.roundRect(40,58,520,26,8); c.fill(); c.stroke();
    [[130,'#e64980'],[300,'#fab005'],[470,'#4c6ef5']].forEach(([x,co])=>{ crochetMA(c,x,72); manteauMA(c,x+6,96,.92,co); });
    /* un petit tableau, en haut à droite */
    c.fillStyle='#fff'; c.strokeStyle='#c99a5b'; c.lineWidth=12; c.beginPath(); c.roundRect(1520,110,220,150,8); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1590,170,26,0,7); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(1530,250); c.quadraticCurveTo(1630,170,1730,250); c.fill();
    /* le sol en carreaux */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#e9d8c4'); g.addColorStop(1,'#cfb79b'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(140,110,80,.3)'; c.lineWidth=4; for(let y=830;y<1080;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.25,1080); c.stroke(); }
    c.fillStyle='#8fbfae'; c.fillRect(0,772,1920,12);
    /* le paillasson */
    c.fillStyle='#c2853f'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(160,960,300,70,14); c.fill(); c.stroke(); }

  /* LA VALISE, vue de face : base (devant 790 → 900), couvercle dressé derrière (charnière à 750) ; fermée = 520 → 900 */
  const VX=890, VW=600, VB=900, HY=750, YF=520;
  const valTrace=c=>c.roundRect(VX-VW/2-14,YF-60,VW+28,VB-YF+74,40);
  function valiseDerriere(c,ouv){ if(ouv<=0) return; const h=400*ouv;
    c.fillStyle='#1864ab'; c.strokeStyle='#0b3d6e'; c.lineWidth=7; c.beginPath(); c.roundRect(VX-VW/2,HY-h,VW,h+10,[30,30,6,6]); c.fill(); c.stroke();
    if(h>40){ c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(VX-VW/2+26,HY-h+24,VW-52,h-24,[18,18,4,4]); c.fill();
      c.save(); c.beginPath(); c.roundRect(VX-VW/2+26,HY-h+24,VW-52,h-24,[18,18,4,4]); c.clip(); c.fillStyle='rgba(116,192,252,.45)';
      for(let x=VX-VW/2;x<VX+VW/2;x+=60) c.fillRect(x,HY-h,26,h); c.restore(); }
    c.fillStyle='#0b3d6e'; c.fillRect(VX-VW/2,HY,VW,44); }
  function sangles(c,y0,y1){ c.fillStyle='#ffd43b'; c.strokeStyle='#c99a06'; c.lineWidth=4; for(const dx of [-150,150]){ c.beginPath(); c.roundRect(VX+dx-22,y0,44,y1-y0,6); c.fill(); c.stroke(); } }
  function valiseDevant(c,ferme){ c.lineJoin='round'; c.fillStyle='#339af0'; c.strokeStyle='#0b3d6e'; c.lineWidth=7;
    c.beginPath(); c.roundRect(VX-VW/2,790,VW,VB-790,[6,6,30,30]); c.fill(); c.stroke(); sangles(c,790,VB);
    if(ferme>0){ const k=douxE(Math.min(1,ferme)), yT=YF-160*(1-k); c.save(); c.globalAlpha=Math.min(1,ferme/.25);
      c.fillStyle='#339af0'; c.strokeStyle='#0b3d6e'; c.lineWidth=7; c.beginPath(); c.roundRect(VX-VW/2,yT,VW,794-yT,[30,30,6,6]); c.fill(); c.stroke(); sangles(c,yT,794);
      c.strokeStyle='#0b3d6e'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(VX-70,yT); c.lineTo(VX-70,yT-46); c.lineTo(VX+70,yT-46); c.lineTo(VX+70,yT); c.stroke(); c.lineCap='butt';
      c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(VX-26,774,52,40,8); c.fill(); c.stroke(); c.restore(); }
    ombrePS(c,VX,VB+8,VW*.55,22,.3); }
  /* les trois places dans la valise, et les trois places d'attente par terre (à droite) */
  const DANS=[[725,860,1.2],[890,860,1.2],[1055,860,1.2]], ATT=[[1440,945,1.15],[1630,945,1.15],[1820,945,1.15]];
  const saut=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-240*Math.sin(Math.PI*v),a[2]+(b[2]-a[2])*v]; };
  /* un « clic » : une petite étoile jaune */
  function clicPS(c,x,y,l){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l); c.translate(x,y); c.scale(.6+.6*l,.6+.6*l); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5;
    c.beginPath(); for(let k=0;k<10;k++){ const a=k*Math.PI/5-Math.PI/2, rr=k%2?26:62; c.lineTo(rr*Math.cos(a),rr*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* une grande carte de couleur avec une main dessinée ; doigts = la lumière de chaque doigt levé */
  const CV=[1440,560,'#69db7c','#2b8a3e',2], CO=[1770,560,'#ffa94d','#d9480f',3], WC=290, HC=470;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.4, hx=x+46, hy=y+HC/2-82, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,60,60,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* le gros sac du jeu : ouvert (les doudous dépassent) ou fermé par son cordon */
  const SX=900, SB=930;
  function sacDerriere(c){ c.fillStyle='#e8c99b'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.ellipse(SX,640,250,40,0,0,7); c.fill(); c.stroke(); }
  function sacDevant(c,ferme){ c.lineJoin='round'; c.fillStyle='#f3d9b1'; c.strokeStyle='#8a5a2b'; c.lineWidth=7;
    c.beginPath(); c.moveTo(SX-250,640); c.quadraticCurveTo(SX-300,SB-20,SX-200,SB); c.lineTo(SX+200,SB); c.quadraticCurveTo(SX+300,SB-20,SX+250,640); c.quadraticCurveTo(SX,700,SX-250,640); c.fill(); c.stroke();
    c.fillStyle='rgba(138,90,43,.15)'; for(const dx of [-120,0,120]){ c.beginPath(); c.arc(SX+dx,800,26,0,7); c.fill(); }
    if(ferme>0){ const k=douxE(Math.min(1,ferme)); c.save(); c.globalAlpha=Math.min(1,ferme*1.5);
      c.fillStyle='#f3d9b1'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(SX-250,660); c.quadraticCurveTo(SX-200,560-60*k,SX-40,470+60*(1-k)); c.lineTo(SX+40,470+60*(1-k)); c.quadraticCurveTo(SX+200,560-60*k,SX+250,660); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#e03131'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(SX-50,500); c.lineTo(SX+50,500); c.moveTo(SX+30,500); c.quadraticCurveTo(SX+80,540,SX+70,580); c.stroke(); c.lineCap='butt'; c.restore(); }
    ombrePS(c,SX,SB+8,300,22,.3); }
  const SAC=[[770,770,1.15],[1030,770,1.15],[900,740,1.15]], JATT=[[1430,950,1.15],[1620,950,1.15],[1810,950,1.15]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ const ferme=entreE(T,tJF-.1,tJF+.9), lC=luPS(T,tJC-.2);
      sacDerriere(fond);
      [0,1,2].forEach(i=>{ const u=entreE(T,tJ[i]-.1,tJ[i]+.8); if(u<1) return; if(ferme>=.98) return; doudouValisePS(fond,i,...SAC[i],0); });
      if(ferme>0) lueurPS(fond,SX,720,380,300,lC); sacDevant(fond,ferme);
      [0,1,2].forEach(i=>{ const u=entreE(T,tJ[i]-.1,tJ[i]+.8); if(u>=1) return; doudouValisePS(fond,i,...saut(JATT[i],SAC[i],u),0); }); }
    else if(T>=q){ const enR=T>=r, ouv=enR?entreE(T,tOuvre+.2,tOuvre+.9):0, ferme=enR?1-entreE(T,tOuvre-.1,tOuvre+.15):1;
      const lD=i=>enR?Math.max(i<2?luPS(T,tRD-.1,tRE-.4):luPS(T,tRE-.1,tRT-.4),luPS(T,tRT-.1)):0;
      haloPS(fond,carteTrace(CO[0],CO[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CV[0],CV[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
      if(!enR) haloPS(fond,valTrace,luPS(T,tFermee-.3,tComb+1.6)*.8);
      valiseDerriere(fond,ouv); if(enR) DANS.forEach((p,i)=>doudouValisePS(fond,i,...p,lD(i))); valiseDevant(fond,ferme);
      const zc=entreE(T,tComb-.4,tComb+.4);
      cartePS(fond,CV,zc); cartePS(fond,CO,zc,enR?[0,1,2].map(i=>luPS(T,tTd-.1+.25*i)):[]); }
    else { const ferme=T>=ajo?entreE(T,tFerme+.5,tClic-.05):0, ouv=T>=ajo?1-entreE(T,tFerme-.1,tFerme+.7):1;
      const tA=[tD[0],tD[1],tP], uI=i=>entreE(T,tA[i]-.7,tA[i]+.2);
      const lD=i=>i<2?Math.max(luPS(T,tA[i]-.1,tA[i]+1.1),luPS(T,tDeux-.1,ajo-.3)):luPS(T,tP-.1,tP+1.1);
      valiseDerriere(fond,ouv);
      if(ferme<.98) [0,1,2].forEach(i=>{ if(uI(i)>=1) doudouValisePS(fond,i,...DANS[i],lD(i)); });
      valiseDevant(fond,ferme);
      [0,1,2].forEach(i=>{ const u=uI(i); if(u>=1) return; doudouValisePS(fond,i,...saut(ATT[i],DANS[i],u),0); });
      clicPS(dev,VX,500,luPS(T,tClic-.1,tClic+.9,.25)); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1780,330,.9);
    K.nuit(T); }

  miniPS(tRT+.6,'Deux, et encore un :<br>ça fait <span style="color:#d9480f">trois</span> !',{y:22,fs:76,x:640,w:1220});
  const f=K.film({ titre:'La valise', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<deu) g.montre();
      else if(T<q) [tD[0],tD[1],tP].some(t=>T>=t-.7&&T<t+.3)?g.donne():(T>=tFerme-.2&&T<tClic+.4?g.donne():g.regarde());
      else if(T<r) T<K.fin('03-question')?(T<tComb?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
