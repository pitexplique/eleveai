/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 07 : « La nappe de la fête » (micro ce1_figure_proprietes), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-proprietes-short.json.
   C'est la fête dans le jardin (guirlande, ballons) : j'étale une nappe carrée (vichy bleu) sur la table. Q : combien d'angles droits a ma nappe carrée ?
   A 4, B 1, C 2 → A. Réponse : un code (petit carré ROUGE, codeFA) se dessine dans chaque coin.
   Commentaire : ma feuille de cahier est un rectangle ; ses deux grands côtés (éclairés) ont-ils la même longueur ?
   Dessins communs : figureFA, rectPtsFA, codeFA. Ceinture blanche.
   ============================================================ */

/* Le jardin de la fête : le ciel, la haie, l'herbe, la guirlande, des ballons */
function jardinFa7E(c,T){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,420);
  c.fillStyle='#69db7c'; for(let x=-40;x<1100;x+=90){ c.beginPath(); c.arc(x,330,70,Math.PI,0); c.fill(); } c.fillRect(0,330,1056,90);
  c.fillStyle='#8ce99a'; c.fillRect(0,400,1056,320); c.fillStyle='rgba(43,138,62,.25)'; for(let k=0;k<40;k++){ const x=(k*137)%1056, y=430+(k*61)%280; c.fillRect(x,y,4,14); }
  guirlandeE(c,0,1056,70,T,16);
  /* les ballons, attachés à la haie (à droite) */
  [[930,170,'#ff6b6b'],[1000,140,'#ffd43b'],[965,215,'#74c0fc']].forEach(([x,y,co],k)=>{ const b=Math.sin(T*1.6+k)*6;
    c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y+b+44); c.lineTo(980,330); c.stroke();
    c.fillStyle=co; c.beginPath(); c.ellipse(x,y+b,34,44,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-10,y+b-14,8,12,-.4,0,7); c.fill(); }); }
/* Le VICHY bleu d'une nappe : un quadrilatère p (haut gauche, haut droit, bas droit, bas gauche), n bandes dans chaque sens */
function vichyFa7E(c,p,n=8){ const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t], P=(s,t)=>L(L(p[0],p[1],s),L(p[3],p[2],s),t);
  const quad=(q)=>{ c.beginPath(); c.moveTo(...q[0]); for(const x of q.slice(1)) c.lineTo(...x); c.closePath(); c.fill(); };
  c.fillStyle='#ffffff'; quad(p); c.fillStyle='rgba(28,126,214,.32)';
  for(let i=0;i<n;i+=2){ const s0=i/n, s1=(i+1)/n; quad([P(s0,0),P(s1,0),P(s1,1),P(s0,1)]); quad([P(0,s0),P(1,s0),P(1,s1),P(0,s1)]); } }
/* La table de la fête vue de face (3/4) et la nappe qu'on étale (u : 0 pliée → 1 étalée) */
function tableFa7E(c,u){ c.fillStyle='#8a5a2b'; for(const x of [360,900]) c.fillRect(x,500,26,190); c.fillStyle='#6f4518'; for(const x of [430,830]) c.fillRect(x,470,20,150);
  c.fillStyle='#c8894e'; c.beginPath(); c.moveTo(410,380); c.lineTo(880,380); c.lineTo(940,490); c.lineTo(340,490); c.closePath(); c.fill();
  c.fillStyle='#a5703f'; c.fillRect(340,490,600,22);
  if(u<=0) return; const v=douxE(Math.min(1,u));
  /* la nappe pousse du bord de devant vers le fond, puis retombe devant */
  const yF=500, yB=yF-(yF-370)*v, kB=(yF-yB)/130;
  const p=[[330+(400-330)*kB,yB],[950-(950-890)*kB,yB],[950,yF],[330,yF]];
  c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(336,yF,620,v*48+6);
  vichyFa7E(c,p,10);
  if(v>.6){ const h=(v-.6)/.4*46; vichyFa7E(c,[[330,yF],[950,yF],[950,yF+h],[330,yF+h]],10); }
  c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(...p[0]); c.lineTo(...p[1]); c.lineTo(...p[2]); c.lineTo(...p[3]); c.closePath(); c.stroke(); }
/* Le fond calme des questions : l'herbe, la table vue d'en haut, la nappe en grand */
function fondFa7E(c){ c.fillStyle='#8ce99a'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(43,138,62,.22)'; for(let k=0;k<60;k++){ const x=(k*137)%1056, y=(k*71)%720; c.fillRect(x,y,4,14); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(220,127,640,600); c.fillStyle='#c8894e'; c.fillRect(208,115,640,600);
  c.strokeStyle='rgba(90,50,20,.25)'; c.lineWidth=3; for(let y=147;y<715;y+=44){ c.beginPath(); c.moveTo(208,y); c.lineTo(848,y); c.stroke(); } }
/* La feuille de cahier (portrait), lignes bleues et marge rouge ; posée sur le bureau en bois */
function cahierFa7E(c,x,y,w,h){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3;
  for(let yy=40;yy<720;yy+=60){ c.beginPath(); c.moveTo(0,yy); c.quadraticCurveTo(528,yy+10,1056,yy); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#fffdf7'; c.fillRect(x,y,w,h);
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y+50;yy<y+h-10;yy+=26){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
  c.strokeStyle='rgba(224,49,49,.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(x+60,y); c.lineTo(x+60,y+h); c.stroke(); }

FILMS['proprietes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.125,'01-question':11.85,'01b-reponse':7.145,'02-commentaire':10.635,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} body.repFa7 #carte .q{margin-bottom:36px;font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCest0=m0("C'est"), tFete0=m0('fête'), tEtale0=m0("J'étale"), tCarree0=m0('carrée');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tQuatreR=mr('quatre'), tUnR=mr('un',2), tChaqueR=mr('chaque'), tVive=mr('vive');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tRectC=mc('rectangle'), tDeuxC=mc('deux'), tMemeC=mc('même'), tDis=mc('Dis-le');
  const finTitre=tCest0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  /* la nappe des questions : côté 540, de (258, 150) à (798, 690) ; les coins dans l'ordre du tour (haut gauche, haut droit, bas droit, bas gauche) */
  const NX=258, NY=150, NC=540, NAPPE=rectPtsFA(NX,NY,NC,NC);
  const coin=(pts,i)=>[pts[i],pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]];
  const tCodes=[0,1,2,3].map(i=>tQuatreR+.05+i*.36);
  /* la feuille de cahier du commentaire (portrait) */
  const FX=350, FY=110, FW=340, FH=540, FEUILLE=rectPtsFA(FX,FY,FW,FH);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la feuille de cahier, ses deux grands côtés éclairés */
      cahierFa7E(c,FX,FY,FW,FH); const l=T>=tDeuxC?Math.min(1,(T-tDeuxC)*3):0;
      figureFA(c,FEUILLE,{coul:null,trait:'#495057',lw:6,ombre:false,lueurCotes:{1:l,3:l}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,170,95,58,{z:zoom(T,tToiC,.45),coul:'#c92a2a'});
      if(T>=tRectC) etiquetteME(c,'un rectangle',875,250,43,{z:zoom(T,tRectC,.45),coul:'#2b8a3e'});
      if(T>=tDeuxC) etiquetteME(c,'2 grands côtés',875,370,39,{z:zoom(T,tDeuxC,.45),coul:BLEU});
      if(T>=tMemeC) rondNombreE(c,'?',880,510,62,{z:zoom(T,tMemeC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la nappe en grand, vue d'en haut ; à la réponse, un code dans chaque coin */
      fondFa7E(c); const enR=T>=r;
      c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(NX+9,NY+10,NC,NC); vichyFa7E(c,NAPPE,10);
      const gl=enR&&T>=tChaqueR&&T<tChaqueR+1.2?1:0;
      figureFA(c,NAPPE,{coul:null,trait:'#1864ab',lw:10,ombre:false,lueurSommets:gl?{0:.6,1:.6,2:.6,3:.6}:{}});
      if(enR) tCodes.forEach((t,i)=>{ if(T>=t-.05){ const [S,P,Q]=coin(NAPPE,i); codeFA(c,S,P,Q,{t:74,lw:9,u:entreE(T,t-.05,t+.35),lueur:(T<t+.8||gl)?1:0}); } });
      if(!enR&&T>=tCombienQ) rondNombreE(c,'?',920,130,62,{z:zoom(T,tCombienQ,.5),coul:ORANGE});
      if(enR&&T>=tQuatreR) etiquetteME(c,'4 angles droits',528,72,50,{z:zoom(T,tQuatreR,.45),coul:ROSE});
      if(enR&&T>=tUnR) etiquetteME(c,'un dans chaque coin',528,420,44,{z:zoom(T,tUnR,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    /* l'accroche : le jardin de la fête ; j'étale la nappe carrée sur la table */
    if(T<finTitre){ tab.maj(); return; }
    jardinFa7E(c,T); tableFa7E(c,entreE(T,tEtale0,tCarree0+.6));
    if(T>=tFete0&&T<tEtale0) etiquetteME(c,`C'est la fête${NBSP}!`,600,190,56,{z:zoom(T,tFete0,.45),coul:'#c2255c'});
    if(T>=tCarree0) etiquetteME(c,'une nappe carrée',620,200,54,{z:zoom(T,tCarree0,.45),coul:BLEU});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien'),qd(`d'angles droits`),qd(`a ma nappe carrée${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('Un carré a'),rd('quatre angles droits,'),rd('un dans chaque coin.')];

  const miniC=`<svg width="330" height="280" viewBox="0 0 330 280"><rect width="330" height="280" rx="24" fill="#8ce99a"/>`+
    `<rect x="40" y="50" width="190" height="190" fill="#fff" stroke="#1864ab" stroke-width="10"/>`+
    `<g fill="rgba(28,126,214,.32)"><rect x="40" y="50" width="38" height="190"/><rect x="116" y="50" width="38" height="190"/><rect x="192" y="50" width="38" height="190"/>`+
    `<rect x="40" y="50" width="190" height="38"/><rect x="40" y="126" width="190" height="38"/><rect x="40" y="202" width="190" height="38"/></g>`+
    `<path d="M40,206 L74,206 L74,240" fill="rgba(255,201,201,.8)" stroke="#e03131" stroke-width="7"/>`+
    `<text x="285" y="175" font-family="Segoe UI" font-weight="900" font-size="100" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>d'angles droits&nbsp;?`,miniC);
  return { clips,FIN,titre:'La nappe de la fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['1',tq('B'),tq('un')],['2',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); document.body?.classList?.toggle('repFa7',T>=r&&T<com); /* carte de réponse : air au choix A */
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tVive?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
