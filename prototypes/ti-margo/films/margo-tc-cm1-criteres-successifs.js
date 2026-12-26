/* ============================================================
   Série Ti Margo, TRI ET CRITÈRES du CM1 — SHORT 201 : « J'ai perdu mon chat » (micro tri_criteres_successifs), 26/12/2026.
   Série « 16 micros sans vidéo », script § 07 validé par Frédéric le 25/12. Voix : manim/voix/margo-tc-cm1-criteres-successifs-short.json.
   L'avis de recherche de Pompon (noir, un collier, pas de tache blanche), puis quatre cartes de chats : gris avec collier, noir sans
   collier, noir avec collier et tache blanche, noir avec collier tout noir. Trois tris dans l'ordre : ceux qui partent glissent vers
   le bas, hors du tableau, l'un après l'autre. → C. Commentaire : les tris dans un autre ordre (pas de réponse à l'écran).
   Ceinture blanche. Dessins locaux (suffixe Tc201).
   ============================================================ */

/* UN CHAT assis, de face : (x, yBas) le bas ; fourrure 'gris' ou 'noir' ; collier (rouge, grelot) ; tache blanche sur le poitrail */
function chatTc201(c,x,yBas,s=1,{fourrure='noir',collier=false,tache=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const F=fourrure==='gris'?['#868e96','#495057']:['#2b2d31','#000'];
  /* la queue, posée au sol puis relevée sur le côté */
  c.strokeStyle=F[0]; c.lineWidth=16; c.beginPath(); c.moveTo(38,-12); c.quadraticCurveTo(92,-12,84,-70); c.stroke();
  /* le corps et les pattes avant */
  c.fillStyle=F[0]; c.strokeStyle=F[1]; c.lineWidth=3; c.beginPath(); c.ellipse(0,-62,52,62,0,0,7); c.fill(); c.stroke();
  if(tache){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-72,19,25,0,0,7); c.fill(); }
  c.fillStyle=F[0]; for(const px of [-30,10]){ c.beginPath(); c.roundRect(px,-44,20,44,9); c.fill(); c.stroke(); }
  /* la tête */
  c.fillStyle=F[0]; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*42,-152); c.lineTo(sx*34,-202); c.lineTo(sx*8,-180); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#faa2c1'; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*34,-160); c.lineTo(sx*31,-190); c.lineTo(sx*16,-176); c.closePath(); c.fill(); }
  c.fillStyle=F[0]; c.beginPath(); c.arc(0,-140,46,0,7); c.fill(); c.stroke();
  c.fillStyle='#d8f5a2'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*17,-146,10,12,0,0,7); c.fill(); }
  c.fillStyle='#000'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*17,-146,3.5,9,0,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(-6,-128); c.lineTo(6,-128); c.lineTo(0,-121); c.closePath(); c.fill();
  c.strokeStyle=fourrure==='gris'?'#343a40':'#ced4da'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-121); c.quadraticCurveTo(-6,-112,-12,-116); c.moveTo(0,-121); c.quadraticCurveTo(6,-112,12,-116); c.stroke();
  c.beginPath(); for(const sx of [-1,1]) for(const dy of [-4,4]){ c.moveTo(sx*16,-124+dy*.5); c.lineTo(sx*44,-128+dy*2); } c.stroke();
  if(collier){ c.fillStyle='#e03131'; c.strokeStyle='#a61e4d'; c.lineWidth=2; c.beginPath(); c.roundRect(-34,-104,68,13,6); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.beginPath(); c.arc(0,-86,8,0,7); c.fill(); c.stroke(); c.fillStyle='#e67700'; c.fillRect(-1.5,-84,3,5); }
  c.restore(); }
/* UNE CARTE : un chat sur fond de jardin ; lueur (vert), rouge */
function carteTc201(c,x,y,w,h,chat,{z=1,lueur=0,rouge=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(lueur>0||rouge>0){ c.fillStyle=rouge>0?`rgba(255,135,135,${.75*Math.min(1,rouge)})`:`rgba(140,233,154,${.75*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-14,-14,w+28,h+28,26); c.fill(); }
  c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(0,0,w,h,20); c.fill(); c.stroke();
  c.fillStyle='#e3fafc'; c.beginPath(); c.roundRect(12,12,w-24,h-24,14); c.fill();
  c.fillStyle='#b2f2bb'; c.beginPath(); c.roundRect(12,h-74,w-24,62,[0,0,14,14]); c.fill();
  chatTc201(c,w/2-14,h-30,.98,chat); c.restore(); }

FILMS['criteres-successifs']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.71,'01-question':25.605,'01b-reponse':16.05,'02-commentaire':7.65,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:42px!important;min-height:78px;line-height:1.05;margin:5px 2px!important;} #carte .q{font-size:48px!important;} body.repTc201 #carte .q{font-size:44px!important;line-height:1.05;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), tPo0=m0('Pompon'), tNo0=m0('noir'), tCo0=m0('collier'), tTa0=m0('tache');
  const mq=(w,n=1)=>mot('01-question',w,n), tVo=mq('Voici'), tQu=mq('quatre'), tGr=mq('gris'), tN1=mq('noir'), tN2=mq('noir',2), tN3=mq('noir',3), tLe=mq('Lequel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tPr=mr('Premier'), tGrR=mr('gris'), tDe=mr('Deuxième'), tCe=mr('celui'), tVa2=mr("s'en",2), tTr=mr('Troisième'), tBl=mr('blanche'), tRe=mr('reste'), tPoR=mr('Pompon'), tMi=mr('Miaou');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tOr=mc('ordre'), tMe=mc('même'), tRep=mc('Réponds');
  const lettreT=(clip,l)=>{ const W=window.CUES['criteres-successifs'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const finTitre=tJai-.08;
  const VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab', ORANGE='#e67700', ROSE='#c2255c';

  /* quatre cartes en rang : x de 22 à 1034 */
  const CW=232, CH=300, CX=k=>22+k*(CW+28), CY=250;
  const CHATS=[{fourrure:'gris',collier:true},{fourrure:'noir'},{fourrure:'noir',collier:true,tache:true},{fourrure:'noir',collier:true}];
  const APP=[()=>tGr,()=>tN1,()=>tN2,()=>tN3];
  /* les tris de la réponse : la carte part (glisse vers le bas, hors du tableau) à cet instant */
  const DEPART=[()=>tGrR,()=>tVa2,()=>tBl,()=>1e9], ALERTE=[()=>tGrR-.5,()=>tCe,()=>tBl-.6,()=>1e9];
  /* les trois indices de l'avis de recherche, en rang (question, réponse) */
  /* après chaque départ, les cartes qui restent se recentrent (0,7 s) : Pompon finit seul au milieu du tableau */
  const XC=(k,T)=>{ const P=DEPART.map(d=>{ const t=d(); return t>1e8?1:1-douxE(entreE(T,t+1.2,t+1.9)); }); let av=0; for(let j=0;j<k;j++) av+=P[j];
    const W=P.reduce((a,b)=>a+b,0)*(CW+28)-28; return (1056-W)/2+av*(CW+28); };
  const zC=z=>Math.min(1.03,z); /* l'agrandissement d'apparition reste petit : deux cartes voisines ne se touchent jamais */
  const INDICES=[['noir',100,()=>tPr],['un collier',352,()=>tDe],['pas de tache blanche',770,()=>tTr]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : les mêmes chats, les tris dans un autre ordre */
      CHATS.forEach((ch,k)=>carteTc201(c,CX(k),CY,CW,CH,ch,{z:zC(zoom(T,com+.1+k*.12,.4))}));
      if(T>=tOr){ [['pas de tache blanche',300],['un collier',735],['noir',955]].forEach(([s,x],i)=>etiquetteME(c,s,x,80,40,{z:zoom(T,tOr+i*.2,.45),coul:BLEU})); }
      else etiquetteME(c,'dans un autre ordre',528,80,50,{z:zoom(T,com+.6,.45),coul:BLEU});
      if(T>=tRep) etiquetteME(c,`Réponds en commentaire${NBSP}!`,528,630,48,{z:zoom(T,tRep,.45),coul:ROUGE});
      else if(T>=tMe) etiquetteME(c,`le même chat${NBSP}?`,528,630,54,{z:zoom(T,tMe,.45),coul:ORANGE});
      else if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,528,630,58,{z:zoom(T,tToi,.45),coul:ROUGE});
      tab.maj(); return; }
    if(T>=q){ /* la question puis la réponse : les quatre chats ; les trois indices en haut */
      const enR=T>=r;
      INDICES.forEach(([s,x,t])=>etiquetteME(c,s,x,80,40,{z:zoom(T,q+.2,.45),coul:BLEU,lueur:enR&&T>=t()&&T<t()+3.2?1:0}));
      /* une carte qui part glisse vers le bas et disparaît au bord INTÉRIEUR du tableau (jamais sur le cadre en bois) */
      c.save(); c.beginPath(); c.rect(-40,-40,1136,754); c.clip();
      CHATS.forEach((ch,k)=>{ if(T<APP[k]()) return; const dep=enR?DEPART[k]():1e9, y=CY+(800-CY)*douxE(entreE(T,dep,dep+1.2));
        if(y>=760) return;
        carteTc201(c,enR?XC(k,T):CX(k),y,CW,CH,ch,{z:zC(zoom(T,APP[k](),.4)),rouge:enR&&T>=ALERTE[k]()?1:0,lueur:enR&&k===3&&T>=tRe?1:0}); });
      c.restore();
      if(enR&&T>=tPoR) etiquetteME(c,`Pompon${NBSP}!`,XC(3,T)+CW/2,CY+CH+64,48,{z:zoom(T,tPoR,.45),coul:VERT,lueur:1});
      if(enR&&T>=tMi) etiquetteME(c,`Miaou${NBSP}!`,XC(3,T)+CW/2,CY-52,40,{z:zoom(T,tMi,.45),coul:ROSE});
      if(!enR&&T>=tLe) etiquetteME(c,`lequel est Pompon${NBSP}?`,528,630,54,{z:zoom(T,tLe,.45),coul:ORANGE});
      else if(!enR&&T>=tQu) etiquetteME(c,'4 chats',528,630,54,{z:zoom(T,tQu,.45),coul:BLEU});
      tab.maj(); return; }
    /* l'accroche : l'avis de recherche de Pompon */
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(198,28,660,664,18); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(528,56,13,0,7); c.fill();
    ecrire(c,'PERDU',528,150,96,'#c92a2a');
    if(T>=tPo0) etiquetteME(c,'Pompon',528,276,74,{z:zoom(T,tPo0,.45),coul:'#212529'});
    if(T>=tNo0) etiquetteME(c,'noir',528,410,58,{z:zoom(T,tNo0,.45),coul:BLEU});
    if(T>=tCo0) etiquetteME(c,'un collier',528,510,58,{z:zoom(T,tCo0,.45),coul:BLEU});
    if(T>=tTa0) etiquetteME(c,'pas de tache blanche',528,610,54,{z:zoom(T,tTa0,.45),coul:BLEU});
    tab.maj(); }

  const qd=dit('01-question');
  qd.jusque('Lequel'); const phraseQ=[qd(`Lequel est Pompon${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  rd.jusque('Il'); const rep=[rd('Il reste Pompon.')];

  const svg=`<svg width="1024" height="205" viewBox="0 0 610 122">`+
    /* les quatre chats du film, dessinés (gris à collier, noir sans collier, noir à collier et tache blanche, noir à collier), sans halo : la réponse n'est pas donnée */
    [['#868e96',1,0,11],['#212529',0,0,161],['#212529',1,1,311],['#212529',1,0,461]].map(([f,col,ta,x])=>{ const cx=x+70, y=11;
      return `<rect x="${x}" y="${y}" width="140" height="100" rx="16" fill="#e3fafc" stroke="#e67700" stroke-width="5"/><rect x="${x+5}" y="${y+78}" width="130" height="17" fill="#b2f2bb"/>`+
        `<path d="M${cx+22},${y+82} q26,-6 22,-34" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>`+
        `<ellipse cx="${cx}" cy="${y+66}" rx="24" ry="22" fill="${f}"/><rect x="${cx-17}" y="${y+76}" width="10" height="14" rx="4" fill="${f}"/><rect x="${cx+7}" y="${y+76}" width="10" height="14" rx="4" fill="${f}"/>`+
        (ta?`<ellipse cx="${cx}" cy="${y+64}" rx="9" ry="12" fill="#fff"/>`:'')+
        `<path d="M${cx-19},${y+30} l3,-16 l11,10 z M${cx+19},${y+30} l-3,-16 l-11,10 z" fill="${f}"/><circle cx="${cx}" cy="${y+36}" r="19" fill="${f}"/>`+
        `<circle cx="${cx-7}" cy="${y+34}" r="4" fill="#c0eb75"/><circle cx="${cx+7}" cy="${y+34}" r="4" fill="#c0eb75"/><circle cx="${cx-7}" cy="${y+34}" r="1.6" fill="#212529"/><circle cx="${cx+7}" cy="${y+34}" r="1.6" fill="#212529"/><path d="M${cx-2},${y+41} h4 l-2,2 z" fill="#f783ac"/>`+
        (col?`<rect x="${cx-14}" y="${y+50}" width="28" height="5" rx="2" fill="#e03131"/><circle cx="${cx}" cy="${y+58}" r="3.5" fill="#fab005"/>`:''); }).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`J'ai perdu<br>mon chat${NBSP}!`,svg);
  return { clips,FIN,titre:"J'ai perdu mon chat",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le noir sans collier',lettreT('01-question','A')-q,tq('sans',2)],['le noir avec la tache blanche',lettreT('01-question','B')-q,tq('tache',2)],['le noir avec un collier, tout noir',lettreT('01-question','C')-q,tq('tout',2)]],
      tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repTc201',T>=r&&T<com); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tPoR?g.fier():g.montre(); }
      else if(T<f){ T<tRep?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
