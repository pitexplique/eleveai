/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 05 : « La gueule du crocodile » (micro ce1_angle_aigu_obtus), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-aigu-obtus-short.json.
   Au zoo, le crocodile ouvre la gueule très grand. Q : sa gueule fait quel angle ? A obtus, B aigu, C droit → A.
   Réponse : l'équerre posée dans la gueule (coin au fond de la gueule, un bord contre la mâchoire du bas) : la mâchoire du haut est plus
   ouverte que l'autre bord, on VOIT le vide (éclairé) : un angle obtus. Commentaire : un livre à peine ouvert ; quel angle ?
   Dessins communs : angleFA, equerreFA (margo-dessins-ce1-figures.js). Ceinture blanche.
   ============================================================ */

/* Le zoo : ciel, colline, palissade de bois, berge de sable et l'eau du bassin */
function zooFa5E(c,T){ const g=c.createLinearGradient(0,0,0,300); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,250); c.quadraticCurveTo(300,150,620,230); c.quadraticCurveTo(860,290,1056,200); c.lineTo(1056,330); c.lineTo(0,330); c.closePath(); c.fill();
  /* la palissade du zoo */
  c.fillStyle='#c08552'; c.fillRect(0,262,1056,16); c.fillRect(0,312,1056,16);
  for(let x=10;x<1056;x+=62){ c.fillStyle='#a5703f'; c.beginPath(); c.moveTo(x,350); c.lineTo(x,236); c.lineTo(x+14,222); c.lineTo(x+28,236); c.lineTo(x+28,350); c.closePath(); c.fill(); }
  /* la berge de sable */
  c.fillStyle='#ffe8a3'; c.fillRect(0,340,1056,380); c.fillStyle='rgba(201,161,90,.35)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*137)%1056,360+(k*61)%120,3,0,7); c.fill(); }
  /* l'eau du bassin, devant */
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(520,540,1056,610); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let k=0;k<6;k++){ const x=80+k*170+Math.sin(T*1.3+k)*14, y=640+(k%2)*36; c.beginPath(); c.moveTo(x,y); c.lineTo(x+70,y); c.stroke(); } }
/* Le fond calme des questions : sable clair et un peu d'eau en bas */
function fondFa5E(c){ c.fillStyle='#fff4d6'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(77,171,247,.35)'; c.fillRect(0,660,1056,60); }

/* Une mâchoire : son bord intérieur va du fond de la gueule S vers « a » degrés (long de L) ; elle est épaisse (w) du côté opposé à l'autre mâchoire (aAutre).
   Dents blanches le long du bord intérieur ; oeil:true = la bosse de l'œil près du fond (mâchoire du haut) ; narine au bout. */
function machoireFa5E(c,S,a,aAutre,L,w,{oeil=false,T=0}={}){ const r=d=>d*Math.PI/180, d=[Math.cos(r(a)),-Math.sin(r(a))], o=[Math.cos(r(aAutre)),-Math.sin(r(aAutre))];
  let n=[-d[1],d[0]]; if(n[0]*o[0]+n[1]*o[1]>0) n=[-n[0],-n[1]];          // n = vers le dehors de la gueule
  const P=(s,t)=>[S[0]+d[0]*s+n[0]*t,S[1]+d[1]*s+n[1]*t];
  // les dents, sous la mâchoire (elles dépassent dans la gueule)
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2;
  for(let k=0;k<8;k++){ const s=L*(.2+.1*k), h=w*(.3-.015*k), b=w*.12; c.beginPath(); c.moveTo(...P(s-b,2)); c.lineTo(...P(s,-h)); c.lineTo(...P(s+b,2)); c.closePath(); c.fill(); c.stroke(); }
  // la mâchoire
  c.fillStyle='#66a80f'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.lineJoin='round';
  c.beginPath(); c.moveTo(...P(-w*.2,0)); c.lineTo(...P(L,0)); c.quadraticCurveTo(...P(L+w*.45,w*.25),...P(L*.9,w*.62)); c.lineTo(...P(L*.3,w*.95));
  c.quadraticCurveTo(...P(-w*.5,w*1.1),...P(-w*.2,0)); c.closePath(); c.fill(); c.stroke();
  // les écailles (petits ronds plus foncés)
  c.fillStyle='rgba(43,138,62,.45)'; for(let k=0;k<7;k++){ const p=P(L*(.18+.1*k),w*(.55+.12*Math.sin(k*1.7))); c.beginPath(); c.arc(p[0],p[1],w*.09,0,7); c.fill(); }
  // la narine, au bout
  c.fillStyle='#2b5a10'; const nr=P(L*.92,w*.32); c.beginPath(); c.ellipse(nr[0],nr[1],w*.07,w*.045,0,0,7); c.fill();
  if(oeil){ const e=P(L*.16,w*1.02), cl=(Math.sin(T*1.1)>.97)?.2:1;
    c.fillStyle='#66a80f'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(e[0],e[1],w*.42,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(e[0],e[1],w*.27,w*.27*cl,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(e[0],e[1],w*.07,w*.2*cl,0,0,7); c.fill(); } }

/* LE CROCODILE : le fond de la gueule en (x, y) (le sommet de l'angle), mâchoire du bas vers aBas, du haut vers aHaut (degrés) ; s = taille.
   Le corps et la queue partent vers la gauche, couchés sur la berge. */
function crocoFa5E(c,x,y,s,aBas,aHaut,{T=0}={}){ const L=380*s, w=92*s;
  // la queue, le corps, les pattes
  c.fillStyle='#5c940d'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
  c.beginPath(); c.moveTo(x-420*s,y+40*s); c.quadraticCurveTo(x-620*s,y+70*s,x-760*s,y+150*s); c.quadraticCurveTo(x-600*s,y+120*s,x-420*s,y+130*s); c.closePath(); c.fill(); c.stroke();
  for(const px of [-160,-400]){ c.beginPath(); c.roundRect(x+(px-30)*s,y+90*s,60*s,90*s,22*s); c.fill(); c.stroke();
    c.fillStyle='#2b8a3e'; for(const k of [-18,0,18]){ c.beginPath(); c.arc(x+(px+k)*s,y+178*s,9*s,0,7); c.fill(); } c.fillStyle='#5c940d'; }
  c.beginPath(); c.ellipse(x-280*s,y+70*s,250*s,82*s,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(x-280*s,y+120*s,200*s,30*s,0,0,7); c.fill();
  c.fillStyle='#2b8a3e'; for(let k=0;k<9;k++){ const px=x-480*s+k*48*s; c.beginPath(); c.moveTo(px-14*s,y+4*s); c.lineTo(px,y-22*s); c.lineTo(px+14*s,y+4*s); c.closePath(); c.fill(); }
  // la joue, au fond de la gueule
  c.fillStyle='#5c940d'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(x-40*s,y+30*s,w*1.05,0,7); c.fill(); c.stroke();
  // le dedans de la gueule, rose
  const r=d=>d*Math.PI/180; let t1=-r(aBas), dd=-r(aHaut)-t1; while(dd>Math.PI) dd-=2*Math.PI; while(dd<-Math.PI) dd+=2*Math.PI;
  if(Math.abs(dd)>.02){ const p1=[x+Math.cos(t1)*L*.9,y+Math.sin(t1)*L*.9], p2=[x+Math.cos(t1+dd)*L*.9,y+Math.sin(t1+dd)*L*.9];
    const g=c.createRadialGradient(x,y,10,x,y,L*.8); g.addColorStop(0,'#a61e4d'); g.addColorStop(.4,'#f06595'); g.addColorStop(1,'#fcc2d7');
    c.fillStyle=g; c.beginPath(); c.moveTo(x,y); c.lineTo(...p1); c.quadraticCurveTo(x+Math.cos(t1+dd/2)*L*.55,y+Math.sin(t1+dd/2)*L*.55,...p2); c.closePath(); c.fill(); }
  machoireFa5E(c,[x,y],aBas,aHaut,L,w,{T});
  machoireFa5E(c,[x,y],aHaut,aBas,L,w,{oeil:true,T}); }

/* Un secteur d'angle éclairé (le VIDE entre deux directions, en degrés), au sommet S */
function videFa5E(c,S,a1,a2,R,l,coul='255,146,43'){ if(!(l>0)) return; const r=d=>-d*Math.PI/180; let t1=r(a1), d=r(a2)-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  c.fillStyle=`rgba(${coul},${.5*Math.min(1,l)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],R,t1,t1+d,d<0); c.closePath(); c.fill();
  c.strokeStyle=`rgba(${coul},${Math.min(1,l)})`; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.arc(S[0],S[1],R,t1,t1+d,d<0); c.stroke(); c.setLineDash([]); }

/* Un livre à peine ouvert, vu de côté : le dos en S, la moitié du bas à plat (vers la droite), celle du haut ouverte de « ouv » degrés */
function livreFa5E(c,S,ouv,{L=480,e=30,z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(...S); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(L*.5,26,L*.55,14,0,0,7); c.fill();
  const pages=(y0)=>{ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(4,y0,L-12,e,4); c.fill(); c.stroke();
    c.strokeStyle='#dee2e6'; for(let y=y0+6;y<y0+e;y+=7){ c.beginPath(); c.moveTo(10,y); c.lineTo(L-12,y); c.stroke(); } };
  // moitié du bas : la couverture, puis ses pages
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-4,0,L+4,16,6); c.fill(); c.stroke();
  pages(-e);
  // moitié du haut : ses pages puis sa couverture, tournées autour du dos (en (0, −30))
  c.save(); c.translate(0,-e); c.rotate(-ouv*Math.PI/180);
  pages(-e); c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-4,-e-16,L+4,16,6); c.fill(); c.stroke();
  c.restore();
  // le dos du livre
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-16,-2*e-12,20,2*e+28,8); c.fill();
  c.restore(); }

FILMS['aigu-obtus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.22,'01-question':12.705,'01b-reponse':7.955,'02-commentaire':9.12,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} body.repFa5 #carte .q{margin-bottom:34px;font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu0=m0('Au'), tCroco0=m0('crocodile'), tOuvre0=m0('ouvre'), tTres0=m0('très'), tGrand0=m0('grand');
  const mq=(w,n=1)=>mot('01-question',w,n), tGueuleQ=mq('gueule'), tQuelQ=mq('quel'), tAngleQ=mq('angle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tGueuleR=mr('gueule'), tOuverteR=mr('ouverte'), tCoinR=mr('coin'), tObtusR=mr('obtus'), tRecule=mr('recule');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tOuvreC=mc('ouvre'), tPeuC=mc('peu'), tQuelC=mc('Quel'), tAngleC=mc('angle'), tFaitC=mc('fait-il'), tDis=mc('Dis-le');
  const finTitre=tAu0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';
  /* le grand crocodile des questions : fond de la gueule en S ; la gueule ouverte de 125° (obtus) */
  const S=[520,485], BAS=-8, HAUT=117;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un livre ouvert un tout petit peu */
      fondFa5E(c);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,90,68*zoom(T,tToiC,.4),'#c92a2a');
      const ouv=24*douxE(entreE(T,tOuvreC,tPeuC+.3)), SL=[230,600];
      if(T>=tOuvreC-.4) livreFa5E(c,SL,ouv,{L:560,e:52,z:zoom(T,tOuvreC-.4,.4)});
      if(T>=tAngleC) angleFA(c,[SL[0],SL[1]-52],0,ouv,{L:1,arc:entreE(T,tAngleC,tAngleC+.4),r:200,sommet:false});
      if(T>=tQuelC) etiquetteME(c,`quel angle${NBSP}?`,770,190,52,{z:zoom(T,tQuelC,.45),coul:'#1c7ed6'});  /* HD3 : la question dite est écrite, comme au short 02 */
      if(T>=tFaitC) rondNombreE(c,'?',860,330,66,{z:zoom(T,tFaitC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question puis la réponse : la gueule ouverte en grand */
      fondFa5E(c); crocoFa5E(c,S[0],S[1],1.05,BAS,HAUT,{T});
      const enR=T>=r;
      if(!enR){
        if(T>=tAngleQ) angleFA(c,S,BAS,HAUT,{L:1,arc:entreE(T,tAngleQ,tAngleQ+.5),r:120,sommet:false});
        if(T>=tQuelQ) rondNombreE(c,'?',860,200,62,{z:zoom(T,tQuelQ,.5),coul:ORANGE});
        tab.maj(); return; }
      /* l'équerre dans la gueule : son coin au fond, un bord contre la mâchoire du bas ; la mâchoire du haut va plus loin : le vide */
      angleFA(c,S,BAS,HAUT,{L:1,arc:1,r:120,sommet:false});
      if(T>=tOuverteR) videFa5E(c,S,BAS+90,HAUT,340,T<tObtusR?1:.6);
      if(T>=tGueuleR-.3) equerreFA(c,S[0],S[1],{a:BAS,sens:1,L1:400,L2:340,z:zoom(T,tGueuleR-.3,.45),lueurCoin:T>=tCoinR&&T<tObtusR?1:0});
      c.fillStyle='#212529'; c.beginPath(); c.arc(S[0],S[1],10,0,7); c.fill();
      if(T>=tOuverteR) etiquetteME(c,'plus ouverte',810,80,48,{z:zoom(T,tOuverteR,.45),coul:ORANGE});
      if(T>=tObtusR) etiquetteME(c,'un angle obtus',800,170,50,{z:zoom(T,tObtusR,.45),coul:ROSE,lueur:T<tRecule?1:0});
      tab.maj(); return; }

    /* l'accroche : au zoo, le crocodile ouvre la gueule… très grand */
    zooFa5E(c,T);
    const ouv=8+112*douxE(entreE(T,tOuvre0,tGrand0+.4));
    crocoFa5E(c,640,470,.78,-6,-6+ouv,{T});
    if(T>=tCroco0) etiquetteME(c,'le crocodile',800,110,50,{z:zoom(T,tCroco0,.45),coul:'#2b8a3e'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Sa gueule fait'),qd(`quel angle${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('La gueule est'),rd('plus ouverte'),rd('que le coin'),rd(`de l'équerre${NBSP}:`),rd('un angle obtus.'),rd(`Je recule${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="0" width="330" height="250" rx="22" fill="#fff4d6"/>`+
    `<path d="M90,200 L150,40 L120,200 Z" fill="#f06595" opacity=".6"/><path d="M90,200 L300,190 L150,40 Z" fill="#f06595" opacity=".6"/>`+
    `<path d="M90,200 L300,190 Q318,212 290,224 L100,236 Q60,236 90,200 Z" fill="#66a80f" stroke="#2b8a3e" stroke-width="7" stroke-linejoin="round"/>`+
    `<path d="M90,200 L150,40 Q140,16 116,24 L46,170 Q40,214 90,200 Z" fill="#66a80f" stroke="#2b8a3e" stroke-width="7" stroke-linejoin="round"/>`+
    `<text x="225" y="140" font-family="Segoe UI" font-weight="900" font-size="72" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quel<br>angle&nbsp;?',miniC);
  return { clips,FIN,titre:'La gueule du crocodile',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un angle obtus',tq('A'),tq('obtus')],['un angle aigu',tq('B'),tq('aigu')],['un angle droit',tq('C'),tq('droit')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();
      /* « Ti Margo recule d'un pas » : au mot « très », un petit pas en arrière (loin du crocodile), jusqu'à la question */
      if(T>=finTitre&&T<q){ const k=douxE(entreE(T,tTres0,tTres0+.45)); scene.x+=.22*k; scene.z+=.35*k; }  /* HD2 : recul en profondeur ; x +0,22 car le geste « oups » écarte le poing gauche jusqu'au bord */
      /* HD3 : au 2e geste « oups » (« Je recule ! »), même recul en profondeur qu'au début : le poing gauche reste loin du bord */
      if(T>=r&&T<com){ const k=douxE(entreE(T,tRecule-.35,tRecule+.1)); scene.x+=.22*k; scene.z+=.35*k; }
      /* la carte de réponse : de l'air entre « Je recule ! » et le choix A */
      document.body?.classList?.toggle('repFa5',T>=r&&T<com);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q){ T>=tTres0?g.oups():g.montre(); }
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tRecule?g.oups():(T>=tA?g.fier():g.montre()); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
