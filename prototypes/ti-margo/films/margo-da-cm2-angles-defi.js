/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 86 : « L'éolienne », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-angles-defi-short.json.
   Trois pales, trois angles égaux qui font un tour : un tour = 4 angles droits, 3 coins de feuille laissent un trou → chaque angle est obtus.
   A droit, B obtus, C aigu → B. À toi : 4 pales bien réparties. Aucun degré écrit. Ceinture blanche. Dessins propres à l'épisode (suffixe DA86) ;
   coin de feuille et contrôles recopiés des dessins partagés de la fille 2.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA86(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA86(c,s,0,0,q,'',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA86(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
function texteDA86(c,s,x,y,taille,coul,trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* Ti Margo en entier, dessiné à plat : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; echarpe = l'écharpe rouge qui flotte au vent (v = phase) */
function margoDA86(c,x,yBas,s,{mains=[[-20,-92],[40,-94]],ouverte=0,echarpe=0,v=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  const pied=(px,py,i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  [[-22,0],[22,0]].forEach(([px,py],i)=>pied(px,py,i));
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  if(echarpe){ c.strokeStyle='#e03131'; c.lineWidth=16; c.beginPath(); c.moveTo(-14,-138); c.quadraticCurveTo(10,-128,34,-138); c.stroke(); c.lineWidth=14; c.beginPath(); c.moveTo(-12,-136); c.quadraticCurveTo(-50,-150+10*Math.sin(v),-90,-140+14*Math.sin(v+1)); c.stroke(); c.strokeStyle='#ffe066'; c.lineWidth=3; c.beginPath(); c.moveTo(-70,-148+12*Math.sin(v+.6)); c.lineTo(-70,-132+12*Math.sin(v+.6)); c.stroke(); }
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+4,ey-3,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+6,ey-6,2.5,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  c.restore(); }
const versDA86=(S,a,L)=>[S[0]+L*Math.cos(a*Math.PI/180),S[1]-L*Math.sin(a*Math.PI/180)];
/* UNE HÉLICE : moyeu en C, pales vers les directions « as » (degrés), longues de L ; axe = un trait fin au milieu de chaque pale (le côté de l'angle) */
function heliceDA86(c,C,as,L,{axe=0,alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.lineJoin='round';
  for(const a of as){ const t=a*Math.PI/180, u=[Math.cos(t),-Math.sin(t)], n=[-u[1],u[0]], P=(s,e)=>[C[0]+u[0]*s+n[0]*e,C[1]+u[1]*s+n[1]*e];
    c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); const e=L/200; c.moveTo(...P(20,-16*e)); c.quadraticCurveTo(...P(L*.4,-32*e),...P(L,-6*e)); c.lineTo(...P(L,4*e)); c.lineTo(...P(20,16*e)); c.closePath(); c.fill(); c.stroke();
    if(axe){ c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(...C); c.lineTo(...P(L,0)); c.stroke(); } }
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(...C,26*Math.max(1,L/220),0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(...C,7,0,7); c.fill(); c.restore(); }
/* Les arcs ÉGAUX entre des pales voisines (même rayon, même couleur, un même petit trait au milieu) */
function arcsEgauxDA86(c,C,as,r,coul='#ffd43b'){ const l=[...as].sort((a,b)=>a-b); c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round';
  l.forEach((a,i)=>{ const b=i+1<l.length?l[i+1]:l[0]+360; c.beginPath(); c.arc(...C,r,-(a+6)*Math.PI/180,-(b-6)*Math.PI/180,true); c.stroke(); const m=(a+b)/2; c.beginPath(); c.moveTo(...versDA86(C,m,r-14)); c.lineTo(...versDA86(C,m,r+14)); c.stroke(); }); }
/* UN COIN DE FEUILLE (recopié de la fille 2) : coin droit en S, un bord vers « a » degrés (long L1), l'autre vers a + 90 × sens (long L2) */
function coinFeuilleDA86(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
function pasDroitDA86(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)<20) throw new Error('angle aigu/obtus trop proche du droit : '+d+'°'); return d; }

FILMS['angles-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.28,'01-question':14.425,'01b-reponse':12.685,'02-commentaire':7.53,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angles-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Cette')-.08;
  const P3=[90,210,330], P4=[45,135,225,315]; pasDroitDA86(90,210); pasDroitDA86(210,330);

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA86(c,T,t,txt,x,y,taille,coul,o);
    if(T<q){ /* la colline et l'éolienne */
      const g=c.createLinearGradient(0,0,0,500); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
      c.fillStyle='#fff'; for(const [x,y] of [[160,110],[420,70]]){ const dx=(T*14)%1200; c.beginPath(); c.ellipse(x+dx-100,y,64,22,0,0,7); c.ellipse(x+dx-60,y-12,40,20,0,0,7); c.fill(); }
      c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,560); c.quadraticCurveTo(420,400,1056,520); c.lineTo(1056,720); c.fill(); c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,640); c.quadraticCurveTo(500,560,1056,650); c.lineTo(1056,720); c.fill();
      const H=[720,248]; c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(H[0]-12,H[1]); c.lineTo(H[0]+12,H[1]); c.lineTo(H[0]+22,480); c.lineTo(H[0]-22,480); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(H[0]-12,H[1]-22,70,40,14); c.fill(); c.stroke();
      const rot=T*70; heliceDA86(c,H,P3.map(a=>a-rot),215);
      margoDA86(c,250,600,1.05,{echarpe:1,v:T*6,mains:[[-40,-120],[70,-170]],ouverte:1});
      et(m0('trois'),'3 pales',300,120,58,BLEU); et(m0('égaux'),['3 angles','égaux'],300,265,52,VERT);
      tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* à toi : 4 pales */
      et(mc('toi'),`À toi${NBSP}!`,XG,70,54,ORANGE); const C=[528,292]; heliceDA86(c,C,P4,250,{axe:1}); if(T>=mc('quatre')) arcsEgauxDA86(c,C,P4,90);
      et(mc('quatre'),'4 pales bien réparties',XG,538,48,BLEU,{maxW:900}); et(mc('comment'),`chaque angle${NBSP}?`,XG,638,52,ROSE,{lueur:1});
      tab.maj(); return; }
    const C=[528,355], L=238, enR=T>=r;
    if(!enR){ heliceDA86(c,C,P3,L,{axe:1}); if(T>=mq('égaux')) arcsEgauxDA86(c,C,P3,95);
      et(mq('complet'),'3 angles égaux = 1 tour',XG,535,46,'#212529',{maxW:900}); et(mq('Comment'),`comment est chaque angle${NBSP}?`,XG,638,52,ROSE,{lueur:1,maxW:900});
      tab.maj(); return; }
    /* la réponse : un tour = 4 angles droits ; 3 coins de feuille laissent un trou */
    const tq=mr('quatre'), t3=mr('trois'), tt=mr('trou'), tc=mr('Chaque');
    if(T>=tq&&T<tc){ c.strokeStyle='#74c0fc'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(C[0]-L,C[1]); c.lineTo(C[0]+L,C[1]); c.moveTo(C[0],C[1]-L); c.lineTo(C[0],C[1]+L); c.stroke(); c.setLineDash([]); }
    if(T>=t3&&T<tc) for(let k=0;k<3;k++) coinFeuilleDA86(c,C,90*k,1,{L1:200,L2:200,z:Math.min(1,(T-t3-k*.35)/.4)});
    if(T>=tt&&T<tc){ c.fillStyle='rgba(255,107,107,.45)'; c.beginPath(); c.moveTo(...C); c.arc(...C,200,Math.PI/2,0,true); c.closePath(); c.fill(); }
    heliceDA86(c,C,P3,L,{axe:1,alpha:T>=t3&&T<tc?.35:1}); if(T>=tc) arcsEgauxDA86(c,C,P3,95);
    if(T>=tq&&T<tc){ /* la croix = 4 angles droits : UN petit carré dans CHAQUE angle, la croix repassée par-dessus pour les séparer */
      for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){ const g=11, t=30, x0=C[0]+sx*g+(sx<0?-t:0), y0=C[1]+sy*g+(sy<0?-t:0); c.fillStyle='rgba(255,201,201,.8)'; c.fillRect(x0,y0,t,t); c.strokeStyle=FA_CODE; c.lineWidth=5; c.lineJoin='miter'; c.strokeRect(x0,y0,t,t); }
      c.strokeStyle='#74c0fc'; c.lineWidth=6; c.lineCap='butt'; c.beginPath(); c.moveTo(C[0]-48,C[1]); c.lineTo(C[0]+48,C[1]); c.moveTo(C[0],C[1]-48); c.lineTo(C[0],C[1]+48); c.stroke(); }
    et(tq,'1 tour = 4 angles droits',XG,60,44,BLEU,{maxW:900});
    if(T<tc) et(tt,'un trou !',875,565,48,ROUGE);
    et(mr('grand'),"plus grand que l'angle droit",XG,535,46,'#212529',{maxW:900}); et(mr('obtus'),'obtus',XG,634,58,VERT,{lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('3 angles égaux font',[mq('Trois'),mq('angles'),mq('égaux'),mq('font')]),phraseE(`1${NBSP}tour complet.`,[mq('un'),mq('complet')]),
    phraseE('Comment est',[mq('Comment'),mq('est')]),phraseE(`chaque angle${NBSP}?`,[mq('chaque'),mq('angle')])];
  const rep=[phraseE('1 tour = 4 angles droits.',[mr('Un'),mr('tour'),mr("c'est"),mr('quatre'),mr('angles'),mr('droits')]),phraseE('Chaque angle est obtus.',[mr('Chaque'),mr('angle'),mr('est',2),mr('obtus')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`L'éolienne&nbsp;:<br>quel angle${NBSP}?`,ardoiseMini([["3 pales","#74c0fc"],["3 angles égaux","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'éolienne",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["droit","obtus","aigu"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
