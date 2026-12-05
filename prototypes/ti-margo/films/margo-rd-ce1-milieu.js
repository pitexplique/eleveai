/* ============================================================
   Série Ti Margo, repérage + droites CE1 — SHORT 12 : « Le ruban partagé » (micro ce1_droite_milieu), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-milieu-short.json.
   Je partage mon ruban avec ma petite sœur. Plié un bout pile sur l'autre, puis rouvert : A près d'un bout, B un peu à côté du pli, C sur le pli.
   Bonne réponse C : je coupe sur le pli, deux morceaux pareils. Commentaire : un segment de 6 cm, son milieu ? Ceinture blanche.
   ============================================================ */

/* La chambre : mur jaune pâle, plancher */
function chambreRd12E(c){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#fff3bf'; for(let x=0;x<1056;x+=70) c.fillRect(x,0,26,560);
  c.fillStyle='#c08552'; c.fillRect(0,560,1056,160); c.strokeStyle='#a0703f'; c.lineWidth=3; for(let x=0;x<1100;x+=120){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,720); c.stroke(); } }
/* Ma petite sœur : un petit margouillat vert, gros yeux, un nœud rose ; (x, yBas) = les pieds ; elle tend la main droite (vers la gauche de l'écran) */
function soeurRd12E(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#69db7c', VF='#2b8a3e';
  c.strokeStyle=VF; c.fillStyle=V; c.lineWidth=4;
  c.beginPath(); c.moveTo(30,-40); c.quadraticCurveTo(110,-30+6*Math.sin(T*3),120,-90); c.quadraticCurveTo(100,-40,30,-20); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-80,46,70,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(0,-70,28,48,0,0,7); c.fill();
  c.fillStyle=V; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*24,-8,18,10,0,0,7); c.fill(); c.stroke(); }
  c.lineWidth=14; c.strokeStyle=V; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-110); c.lineTo(-80,-118); c.stroke(); c.beginPath(); c.moveTo(34,-110); c.lineTo(56,-80); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-180,52,44,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(sx*22,-196,17,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx*22-3,-194,8,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.arc(0,-168,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#f06595'; c.beginPath(); c.moveTo(20,-222); c.lineTo(52,-240); c.lineTo(50,-206); c.closePath(); c.moveTo(20,-222); c.lineTo(-10,-244); c.lineTo(-8,-206); c.closePath(); c.fill();
  c.beginPath(); c.arc(20,-222,8,0,7); c.fill();
  c.restore(); }
/* Un ruban rouge à plat de x1 à x2, centré sur y (h = la hauteur) ; pli = un pli marqué à x (pointillés), lueur sur le pli */
function rubanRd12E(c,x1,x2,y,h=64,{pli=null,lueurPli=0,coul='#e03131'}={}){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(Math.min(x1,x2)+6,y-h/2+8,Math.abs(x2-x1),h);
  c.fillStyle=coul; c.fillRect(Math.min(x1,x2),y-h/2,Math.abs(x2-x1),h); c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(Math.min(x1,x2),y-h/2+8,Math.abs(x2-x1),10);
  if(pli!=null){ halo_RD(c,pli,y,h*.9,lueurPli); pliRd12E(c,pli,y,h); } }
/* 05/12 (2e relecture HD) : le pli, bien visible projeté = une bande claire + une ombre, sur toute la hauteur du ruban */
function pliRd12E(c,x,y,h){ c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-16,y-h/2,16,h); c.fillStyle='rgba(73,10,10,.55)'; c.fillRect(x,y-h/2,11,h);
  c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(x-3,y-h/2,3,h); }
/* Une marque de coupe : un petit trait SOUS le ruban, la lettre dessous */
function marqueRd12E(c,L,x,yBasRuban,{ok=0}={}){ c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBasRuban+8); c.lineTo(x,yBasRuban+34); c.stroke(); c.lineCap='butt';
  lettreRd12E(c,L,x,yBasRuban+82,{ok}); }
/* Le ruban qui se plie : la moitié droite (de xp à x2) se rabat sur la gauche ; u (0 → 1) = pliée */
function rubanPlieRd12E(c,x1,x2,y,h,u){ const xp=(x1+x2)/2, L=x2-xp, k=Math.cos(Math.PI*Math.min(1,u));
  rubanRd12E(c,x1,xp,y,h); const xe=xp+L*k; c.fillStyle=k>=0?'#e03131':'#a51d1d'; c.fillRect(Math.min(xp,xe),y-h/2-(k<0?6:0),Math.abs(xe-xp),h);
  if(k<0){ c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(Math.min(xp,xe),y-h/2-6,Math.abs(xe-xp),h); } }
/* Une paire de ciseaux ouverte (o = 1) ou fermée (o = 0), pointes vers le bas, la pointe en (x, y) */
function ciseauxRd12E(c,x,y,s=1,o=1){ c.save(); c.translate(x,y); c.scale(s,s); const a=.28*o;
  for(const sg of [-1,1]){ c.save(); c.rotate(sg*a); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(sg*9,-90); c.lineTo(-sg*5,-90); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle=sg<0?'#1c7ed6':'#e64980'; c.lineWidth=10; c.beginPath(); c.ellipse(sg*16,-125,16,24,sg*.3,0,7); c.stroke(); c.restore(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(0,-90,5,0,7); c.fill(); c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd12E(c,L,x,y,{ok=0,r=34}={}){ halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }

FILMS['milieu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.4,'01-question':12.625,'01b-reponse':9.03,'02-commentaire':10.05,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tRuban0=m0('ruban'), tSoeur0=m0('sœur'), tPareils0=m0('pareils');
  const mq=(w,n=1)=>mot('01-question',w,n), tPlie=mq('plié'), tAutre=mq("l'autre"), tPuis=mq('puis'), tRouv=mq('rouvert'), tCoupeQ=mq('coupe'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tCoupe=mr('coupe'), tPli=mr('pli'), tMilieu=mr('milieu'), tDeux=mr('Deux'), tPareils=mr('pareils'), tSoeurR=mr('sœur'), tMoi=mr('moi');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSegC=mc('segment'), tSix=mc('six'), tMilC=mc('milieu'), tDis=mc('Dis-le');
  const finTitre=tJe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  const X1=150, X2=910, XP=530, Y=300, H=70, MA=215, MB=725;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un segment de 6 cm, son milieu ? */
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,80,64*zoom(T,tToiC,.4),CRAIE.jaune);
      if(T>=tSegC) segmentRD(c,200,380,860,380,{coul:CRAIE.blanc,lw:10,u:entreE(T,tSegC,tSegC+.5)});
      if(T>=tSix) etiquetteME(c,`6${NBSP}cm`,530,250,72,{z:zoom(T,tSix,.45),coul:ROSE});
      if(T>=tMilC){ pointRD(c,530,380,{r:20,coul:CRAIE.jaune,z:zoom(T,tMilC,.5)}); rondNombreE(c,'?',365,500,48,{z:zoom(T,tMilC+.3,.5),coul:ORANGE}); rondNombreE(c,'?',695,500,48,{z:zoom(T,tMilC+.3,.5),coul:ORANGE}); }
      tab.maj(); return; }

    chambreRd12E(c);
    if(T>=r){ /* je coupe sur le pli : deux morceaux pareils */
      const v=douxE(entreE(T,tDeux-.3,tDeux+.6));
      if(T<tDeux-.3){ rubanRd12E(c,X1,X2,Y,H,{pli:XP,lueurPli:T>=tPli?1:0}); marqueRd12E(c,'C',XP,Y+H/2,{ok:T>=tC?1:0});
        if(T>=tCoupe-.5) ciseauxRd12E(c,XP,Y+(T>=tCoupe?H/2:-20),1,T>=tCoupe?Math.max(0,1-(T-tCoupe)*3)*1:1);
        if(T>=tMilieu) etiquetteME(c,'le milieu',XP,110,64,{z:zoom(T,tMilieu,.45),coul:ROSE,lueur:1}); }
      else { /* les deux morceaux, l'un sous l'autre */
        const y1=Y-60*v, y2=Y+90*v, xb=XP+(X1-XP)*v;
        rubanRd12E(c,X1,XP,y1,H); rubanRd12E(c,xb,xb+(XP-X1),y2,H,{coul:'#e8590c'});
        if(T>=tPareils){ c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.setLineDash([10,8]); for(const x of [X1,XP]){ c.beginPath(); c.moveTo(x,y1-H/2-20); c.lineTo(x,y2+H/2+20); c.stroke(); } c.setLineDash([]);
          etiquetteME(c,`pareils${NBSP}!`,780,Y+15,60,{z:zoom(T,tPareils,.45),coul:'#2b8a3e',lueur:1}); }
        if(T>=tSoeurR) soeurRd12E(c,900,690,.9,{T});
        if(T>=tSoeurR) ecrire(c,'ma sœur',340,y1-84,62*zoom(T,tSoeurR,.4),ROSE);
        if(T>=tMoi) ecrire(c,'moi',340,y2+94,62*zoom(T,tMoi,.4),'#1864ab'); }
      tab.maj(); return; }

    if(T>=q){ /* plié un bout pile sur l'autre, puis rouvert ; trois marques */
      const u=T<tRouv-.3?douxE(entreE(T,tPlie,tAutre+.3)):1-douxE(entreE(T,tRouv-.3,tRouv+.6));
      if(u>0.001) rubanPlieRd12E(c,X1,X2,Y,H,u); else rubanRd12E(c,X1,X2,Y,H,{pli:T>=tRouv?XP:null});
      if(T>=tCoupeQ-.3) for(const [x,L] of [[MA,'A'],[MB,'B'],[XP,'C']]) marqueRd12E(c,L,x,Y+H/2);
      if(T>=tCoupeQ) ciseauxRd12E(c,940,600,.9,1);
      tab.maj(); return; }

    /* le ruban entre ma petite sœur et moi */
    if(T>=tRuban0-.2) rubanRd12E(c,120,760,470,H);
    if(T>=tSoeur0-.2) soeurRd12E(c,860,612,1.2,{T});
    ciseauxRd12E(c,620,260,1,.6);
    if(T>=tPareils0) etiquetteME(c,'2 morceaux pareils',440,90,58,{z:zoom(T,tPareils0,.45),coul:ROSE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("J'ai plié mon ruban,"),qd("un bout pile sur l'autre,"),qd("puis je l'ai rouvert."),qd(`Où je coupe${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd(`Je coupe sur le pli${NBSP}:`),rd("c'est le milieu."),rd('Deux morceaux pareils,'),rd('un pour ma sœur,'),rd(`un pour moi${NBSP}!`)];
  const sv=x=>`<svg width="220" height="64" viewBox="0 0 150 44" style="vertical-align:middle"><rect x="5" y="12" width="140" height="20" fill="#e03131"/><line x1="75" y1="12" x2="75" y2="32" stroke="#490a0a" stroke-width="2" stroke-dasharray="4 3"/><line x1="${x}" y1="4" x2="${x}" y2="40" stroke="#212529" stroke-width="4"/></svg>`;
  const miniC=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="15" y="70" width="300" height="60" fill="#e03131"/><line x1="165" y1="60" x2="165" y2="140" stroke="#ffd43b" stroke-width="8" stroke-dasharray="12 8"/><text x="165" y="45" font-family="Segoe UI" font-weight="900" font-size="44" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où est<br>le milieu&nbsp;?',miniC);
  return { clips,FIN,titre:'Le ruban partagé',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[sv(14),tq('A'),tq('A')],[sv(111),tq('B'),tq('B')],[sv(75),tq('C'),tq('C')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tMilieu?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
