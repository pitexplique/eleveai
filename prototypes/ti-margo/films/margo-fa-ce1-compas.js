/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 09 : « La lune en papier » (micro ce1_figure_compas), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-compas-short.json.
   À mon bureau, je trace une lune sur une feuille jaune avec mon compas ; ma patte tient une BRANCHE : le compas s'ouvre en tournant,
   le cercle est TORDU (il ne se referme pas, il est bosselé). Q : pourquoi ? A j'ai tourné doucement, B l'écartement a changé,
   C la pointe était au centre → B. Réponse : le tracé tordu se rejoue (les branches s'écartent) ; puis je tiens le compas PAR LE HAUT
   et je recommence : une belle lune ronde. Commentaire : compas écarté de 5 cm ; un point du cercle est à combien du centre ?
   Pas de « rayon » ni de « diamètre ». Dessins communs : compasFA, cercleFA, coteFA. Ceinture blanche.
   ============================================================ */

/* Mon bureau : le mur bleu nuit clair, la fenêtre avec la vraie lune, la table en bois à partir de yB */
function bureauFa9E(c,yB=250){ c.fillStyle='#dbe4ff'; c.fillRect(0,0,1056,yB);
  c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1056;x+=96) c.fillRect(x,0,48,yB);
  /* la fenêtre, la nuit, la lune */
  c.fillStyle='#1c2a5a'; c.fillRect(40,28,200,186); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(170,90,30,0,7); c.fill();
  c.fillStyle='#ffe066'; for(const [x,y] of [[78,60],[110,150],[200,170],[90,110],[214,52]]){ c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
  c.strokeStyle='#ffffff'; c.lineWidth=12; c.strokeRect(40,28,200,186); c.beginPath(); c.moveTo(140,28); c.lineTo(140,214); c.stroke();
  /* la table */
  c.fillStyle='#c08552'; c.fillRect(0,yB,1056,720-yB); c.fillStyle='#a5703f'; c.fillRect(0,yB,1056,14);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=yB+50;y<720;y+=50){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+10,1056,y); c.stroke(); } }
/* La feuille de papier jaune posée sur la table */
function feuilleJauneFa9E(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+9,y+10,w,h); c.fillStyle='#ffec99'; c.fillRect(x,y,w,h);
  c.strokeStyle='#fcc419'; c.lineWidth=3; c.strokeRect(x,y,w,h); }
/* Le fond calme des questions : la table, la grande feuille jaune */
function fondFa9E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=40;y<720;y+=60){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+10,1056,y); c.stroke(); }
  feuilleJauneFa9E(c,170,22,716,684); }
/* Le fond du commentaire : une feuille blanche */
function fondBlancFa9E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(48,32,970,670); c.fillStyle='#fffdf7'; c.fillRect(38,20,970,670); }
/* MA PATTE VERTE (Ti Margo) : une main ronde à 4 doigts en (x, y), l'avant-bras part vers (ax, ay) relatif ; lueur = halo */
function patteFa9E(c,x,y,{ax=-70,ay=90,lueur=0,alpha=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  if(lueur>0) halo_FA(c,x,y,48,lueur);
  c.strokeStyle='#5c940d'; c.lineWidth=34; c.lineCap='round'; c.beginPath(); c.moveTo(x+ax,y+ay); c.lineTo(x,y); c.stroke();
  c.strokeStyle='#82c91e'; c.lineWidth=26; c.beginPath(); c.moveTo(x+ax,y+ay); c.lineTo(x,y); c.stroke();
  c.fillStyle='#82c91e'; c.strokeStyle='#5c940d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,22,0,7); c.fill(); c.stroke();
  for(let k=0;k<4;k++){ const a=-2.4+k*.55, fx=x+Math.cos(a)*24, fy=y+Math.sin(a)*24; c.beginPath(); c.arc(fx,fy,8,0,7); c.fill(); c.stroke(); }
  c.restore(); }
/* LE CERCLE TORDU : le compas s'ouvre pendant le tour (écartement e0 → e0 × 1,27) et la main tremble (bosses) ;
   il part de la droite (0°) et tourne dans le sens des maths ; renvoie l'écartement et l'angle au bout du tracé (u) */
function torduFa9E(u,e0){ const v=Math.min(1,Math.max(0,u)), s=v*v*(3-2*v);
  return {e:e0*(1+.27*s)+10*Math.sin(v*2*Math.PI*5)*Math.min(1,v*6), a:360*v}; }
function traceTorduFa9E(c,cx,cy,e0,u,{trait='#495057',lw=9,lueur=0,alpha=1}={}){ if(!(u>0)) return; const n=Math.round(220*Math.min(1,u));
  const pts=[]; for(let k=0;k<=n;k++){ const {e,a}=torduFa9E(k/220,e0), t=a*Math.PI/180; pts.push([cx+Math.cos(t)*e,cy-Math.sin(t)*e]); }
  c.save(); c.globalAlpha=alpha; c.lineCap='round'; c.lineJoin='round';
  const ch=()=>{ c.beginPath(); c.moveTo(...pts[0]); for(const p of pts) c.lineTo(...p); };
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=lw+22; ch(); c.stroke(); }
  c.strokeStyle=trait; c.lineWidth=lw; ch(); c.stroke(); c.restore(); }
/* La lune ronde : remplissage crème et trois cratères, dans le cercle (cx, cy, r) ; v = apparition */
function luneFa9E(c,cx,cy,r,v){ if(!(v>0)) return; c.save(); c.globalAlpha=Math.min(1,v);
  c.fillStyle='#fff9db'; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill();
  c.fillStyle='rgba(250,176,5,.28)'; for(const [dx,dy,rr] of [[-.35,-.25,.2],[.3,.15,.15],[-.05,.45,.11],[.4,-.4,.09]]){ c.beginPath(); c.arc(cx+dx*r,cy+dy*r,rr*r,0,7); c.fill(); }
  c.restore(); }

FILMS['compas']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.51,'01-question':14.8,'01b-reponse':9.585,'02-commentaire':11.385,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;font-size:54px;line-height:1.05;} #carte.repFa9 .q{font-size:40px!important;margin-bottom:36px;} #carte.repFa9 #pause{display:none;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tTrace0=m0('trace'), tLune0=m0('lune'), tCompas0=m0('compas'), tOups0=m0('Oups'), tTordu0=m0('tordu');
  const mq=(w,n=1)=>mot('01-question',w,n), tPourquoiQ=mq('Pourquoi');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tMonR=mr('Mon'), tOuvertR=mr('ouvert'), tTraceR=mr('tracé'), tJeR=mr('Je'), tTiensR=mr('tiens'), tHautR=mr('haut'),
    tRecomR=mr('recommence'), tBelleR=mr('belle'), tRondeR=mr('ronde');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCompasC=mc('compas'), tCinqC=mc('cinq'), tUnC=mc('Un'), tPointC=mc('point'), tCercleC=mc('cercle'),
    tCombienC=mc('combien'), tCentreC=mc('centre'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', ROUGE='#c92a2a', VERT='#2b8a3e';
  /* la lune : centre (528, 470) ; écartement du début 180 (le tordu finit vers 229) */
  const CX=528, CY=468, E0=188, HC=150;
  /* le compas pendant le tracé tordu : la patte tient la branche de la mine (elle l'écarte) */
  function compasTordu(c,u,{lueurMine=0,patte=true}={}){ const {e,a}=torduFa9E(u,E0);
    const K=compasFA(c,CX,CY,e,{a,h:HC,lueurMine});
    if(patte){ const px=K.tx+(K.mx-K.tx)*.55, py=K.ty+(K.my-K.ty)*.55; patteFa9E(c,px,py,{ax:K.mx>CX?70:-70,ay:80}); }
    return K; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le compas écarté de 5 cm, le cercle, un point du cercle, « ? » jusqu'au centre */
      fondBlancFa9E(c); const OX=528, OY=440, E=220, aP=125, P=[OX+Math.cos(aP*Math.PI/180)*E,OY-Math.sin(aP*Math.PI/180)*E];
      if(T>=tUnC) cercleFA(c,OX,OY,E,{trait:'#1864ab',lw:8,u:entreE(T,tUnC,tPointC+.5),depart:0,centre:true,lueurCentre:T>=tCentreC?1:0});
      if(T>=tCompasC){ const z=zoom(T,tCompasC,.45); c.save(); c.globalAlpha=T>=tCombienC?.55:1; compasFA(c,OX,OY,E,{a:0,h:160,z}); c.restore(); }
      if(T>=tCinqC) coteFA(c,OX,OY,OX+E,OY,`5${NBSP}cm`,{dec:-56,taille:62,vis:zoom(T,tCinqC,.45),coul:ROSE});
      if(T>=tCercleC){ const v=zoom(T,tCercleC,.4); halo_FA(c,...P,34,T<tCombienC?1:0); c.fillStyle=ROUGE; c.beginPath(); c.arc(P[0],P[1],13*Math.min(1.1,v),0,7); c.fill(); }
      if(T>=tCombienC){ const v=entreE(T,tCombienC,tCombienC+.5); c.save(); c.setLineDash([16,12]); c.strokeStyle=ORANGE; c.lineWidth=8; c.lineCap='round';
        c.beginPath(); c.moveTo(OX,OY); c.lineTo(OX+(P[0]-OX)*v,OY+(P[1]-OY)*v); c.stroke(); c.restore();
        rondNombreE(c,'?',(OX+P[0])/2-62,(OY+P[1])/2+42,46,{z:zoom(T,tCombienC+.3,.5),coul:ORANGE}); }
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,90,58,{z:zoom(T,tToiC,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    if(T>=r){ /* la réponse : le tracé tordu se rejoue (le compas s'ouvre), puis je le tiens par le haut : une belle lune ronde */
      fondFa9E(c);
      if(T<tJeR){ const u=entreE(T,tMonR,tTraceR+.4);
        traceTorduFa9E(c,CX,CY,E0,T<tMonR?1:u,{lueur:T>=tTraceR+.4?.8:0});
        compasTordu(c,T<tMonR?0:u,{lueurMine:T>=tOuvertR?1:0});
        if(T>=tOuvertR) etiquetteME(c,`mon compas s'est ouvert${NBSP}!`,528,58,50,{z:zoom(T,tOuvertR,.45),coul:ROUGE});
        tab.maj(); return; }
      const fade=1-entreE(T,tJeR,tJeR+.6);
      if(fade>0) traceTorduFa9E(c,CX,CY,E0,1,{alpha:fade*.8});
      const u=entreE(T,tRecomR,tLune()), a=360*u;
      luneFa9E(c,CX,CY,E0,T>=tBelleR?entreE(T,tBelleR,tBelleR+.5):0);
      cercleFA(c,CX,CY,E0,{trait:'#1864ab',lw:9,u,depart:0,lueur:T>=tRondeR?1:0});
      const K=compasFA(c,CX,CY,E0,{a,h:HC,z:zoom(T,tJeR,.4),lueurPointe:T>=tJeR&&T<tTiensR?1:0});
      patteFa9E(c,K.tx,K.ty-40,{ax:-60,ay:-70,lueur:T>=tHautR&&T<tRecomR+.4?1:0,alpha:T>=tTiensR-.2?entreE(T,tTiensR-.2,tTiensR+.2):0});
      if(T>=tHautR&&T<tBelleR) etiquetteME(c,'par le haut',850,90,48,{z:zoom(T,tHautR,.45),coul:VERT});
      if(T>=tBelleR) etiquetteME(c,`une belle lune ronde${NBSP}!`,528,58,50,{z:zoom(T,tBelleR,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=q){ /* le cercle tordu en grand */
      fondFa9E(c); const zq=zoom(T,q+.1,.45);
      c.save(); c.translate(CX,CY); c.scale(Math.min(1.06,zq),Math.min(1.06,zq)); c.translate(-CX,-CY);
      traceTorduFa9E(c,CX,CY,E0,1,{lw:10}); c.fillStyle='#212529'; c.beginPath(); c.arc(CX,CY,9,0,7); c.fill(); c.restore();
      if(T>=tPourquoiQ) rondNombreE(c,'?',950,110,66,{z:zoom(T,tPourquoiQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : mon bureau, la feuille jaune ; je trace la lune, ma patte tient une branche : le cercle se tord */
    if(T<finTitre){ tab.maj(); return; }
    bureauFa9E(c,250); feuilleJauneFa9E(c,250,210,556,505);
    const u=entreE(T,tTrace0,tOups0-.15);
    traceTorduFa9E(c,CX,CY,E0,u,{lueur:T>=tTordu0?1:0});
    if(T>=tTrace0-.3){ c.save(); c.globalAlpha=entreE(T,tTrace0-.3,tTrace0); compasTordu(c,u); c.restore(); }
    if(T>=tLune0&&T<tOups0) etiquetteME(c,'une lune',865,80,48,{z:zoom(T,tLune0,.45),coul:'#e67700'});
    if(T>=tCompas0&&T<tOups0) etiquetteME(c,'mon compas',865,170,42,{z:zoom(T,tCompas0,.45),coul:'#495057'});
    if(T>=tOups0) etiquetteME(c,`Oups${NBSP}!`,865,80,62,{z:zoom(T,tOups0,.45),coul:ROUGE});
    if(T>=tTordu0) etiquetteME(c,'tout tordu',865,175,44,{z:zoom(T,tTordu0,.45),coul:ROUGE});
    tab.maj();
  }
  function tLune(){ return tBelleR-.1; }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Pourquoi mon cercle'),qd(`est-il tordu${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd(`Mon compas s'est ouvert`),rd('pendant le tracé.'),rd('Je le tiens par le haut,'),rd(`et je recommence${NBSP}:`),rd(`une belle lune ronde${NBSP}!`)];

  /* miniature : le cercle tordu et « ? » */
  const tor=[]; for(let k=0;k<=120;k++){ const {e,a}=torduFa9E(k/120,80), t=a*Math.PI/180; tor.push(`${(130+Math.cos(t)*e).toFixed(1)},${(150-Math.sin(t)*e).toFixed(1)}`); }
  const miniC=`<svg width="330" height="280" viewBox="0 0 330 280"><rect width="330" height="280" rx="24" fill="#ffec99"/>`+
    `<polyline points="${tor.join(' ')}" fill="none" stroke="#495057" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`+
    `<circle cx="130" cy="150" r="7" fill="#212529"/>`+
    `<text x="285" y="175" font-family="Segoe UI" font-weight="900" font-size="100" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Pourquoi<br>est-il tordu&nbsp;?',miniC);
  return { clips,FIN,titre:'La lune en papier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`j'ai tourné<br>doucement`,tq('A'),tq('doucement')],[`l'écartement<br>a changé`,tq('B'),tq('changé')],[`la pointe était<br>au centre`,tq('C'),tq('centre')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      outils.carte.classList.toggle('repFa9',T>=r&&T<com);   /* réponse en 40 px : « Mon compas s'est ouvert » sans mot seul */
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tBelleR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
