/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 — SHORT 18 : « L'intrus des cartes d'animaux » (micro ce1_tri_critere), 25/12/2026.
   Série « 16 micros sans vidéo », script § 04 validé par Frédéric le 25/12. Voix : manim/voix/margo-sda-ce1-trier-short.json.
   Quatre cartes d'animaux : le chien, le lapin, la poule, le chat (toutes les pattes bien visibles, pour les compter).
   Q : critère = le nombre de pattes ; quel est l'intrus ? A le lapin, B la poule, C le chien → B (2 pattes, les autres 4).
   Commentaire : la vache, le cheval, le canard, le mouton ; avec quel critère le canard est-il l'intrus ? (pas de réponse à l'écran).
   Ceinture blanche. Dessins locaux (suffixe Tr18).
   ============================================================ */

/* Une PATTE : du haut (x, y) vers le bas, longueur L, épaisseur e ; sabot ou pied en bas */
function patteTr18(c,x,y,L,e,coul,{pied=null}={}){ c.fillStyle=coul; c.beginPath(); c.roundRect(x-e/2,y,e,L,e*.4); c.fill();
  if(pied){ c.fillStyle=pied; c.beginPath(); c.roundRect(x-e/2-2,y+L-e*.6,e+4,e*.6,4); c.fill(); } }
/* LES ANIMAUX de profil, tournés vers la droite : (x, yBas) le sol sous les pattes, s l'échelle. Les quatre pattes sont séparées et visibles. */
function animalTr18(c,type,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const oeil=(ox,oy,r=5)=>{ c.fillStyle='#212529'; c.beginPath(); c.arc(ox,oy,r,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ox+1.5,oy-1.5,r*.35,0,7); c.fill(); };
  const quatre=(xs,y0,L,e,coul,fonce,pied)=>{ /* pattes du fond (plus foncées, décalées) puis pattes de devant */
    xs.forEach(px=>patteTr18(c,px+e+9,y0,L,e,fonce,{pied})); xs.forEach(px=>patteTr18(c,px,y0,L,e,coul,{pied})); };
  if(type==='chien'){ quatre([-60,30],-62,58,16,'#a0522d','#7a3e1d','#5c2d12');
    c.strokeStyle='#a0522d'; c.lineWidth=13; c.beginPath(); c.moveTo(-70,-92); c.quadraticCurveTo(-100,-120,-92,-150); c.stroke();
    c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(0,-92,78,36,0,0,7); c.fill();
    c.fillStyle='#f4d8b5'; c.beginPath(); c.ellipse(4,-76,44,16,0,0,7); c.fill();
    c.fillStyle='#a0522d'; c.beginPath(); c.arc(78,-128,34,0,7); c.fill(); c.beginPath(); c.ellipse(108,-118,26,17,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(132,-122,8,0,7); c.fill();
    c.fillStyle='#5c2d12'; c.beginPath(); c.ellipse(62,-126,13,30,.25,0,7); c.fill(); oeil(88,-138); }
  else if(type==='lapin'){ quatre([-50,24],-50,44,15,'#ced4da','#a1a8b0','#f1f3f5');
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-6,-82,66,40,0,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(-74,-92,17,0,7); c.fill();
    c.fillStyle='#ced4da'; c.beginPath(); c.arc(62,-112,30,0,7); c.fill();
    [[48,-8],[66,10]].forEach(([ex,r])=>{ c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(ex,-176,12,40,r*.02,0,7); c.fill(); c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(ex,-172,5,28,r*.02,0,7); c.fill(); });
    c.fillStyle='#f06595'; c.beginPath(); c.arc(90,-110,6,0,7); c.fill(); oeil(72,-120); }
  else if(type==='chat'){ quatre([-54,28],-58,54,14,'#f08c00','#c96d00','#f08c00');
    c.strokeStyle='#f08c00'; c.lineWidth=12; c.beginPath(); c.moveTo(-66,-80); c.quadraticCurveTo(-112,-110,-96,-166); c.stroke();
    c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(0,-86,72,30,0,0,7); c.fill();
    c.strokeStyle='#c96d00'; c.lineWidth=7; for(const dx of [-36,-12,12]){ c.beginPath(); c.moveTo(dx,-114); c.lineTo(dx+8,-96); c.stroke(); }
    c.fillStyle='#f08c00'; c.beginPath(); c.arc(74,-118,30,0,7); c.fill();
    c.beginPath(); c.moveTo(52,-136); c.lineTo(58,-172); c.lineTo(76,-146); c.closePath(); c.fill(); c.beginPath(); c.moveTo(80,-146); c.lineTo(98,-170); c.lineTo(100,-134); c.closePath(); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=2; for(const dy of [-6,2]){ c.beginPath(); c.moveTo(96,-110+dy); c.lineTo(124,-114+dy*1.6); c.stroke(); }
    c.fillStyle='#f06595'; c.beginPath(); c.arc(102,-114,5,0,7); c.fill(); oeil(86,-124); }
  else if(type==='vache'){ quatre([-66,34],-70,62,18,'#f8f9fa','#ced4da','#495057');
    c.strokeStyle='#212529'; c.lineWidth=3; c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-104,86,42,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; [[-36,-118,24,16],[16,-96,20,14],[-60,-88,14,11],[42,-126,15,10]].forEach(([a,b,rx,ry])=>{ c.beginPath(); c.ellipse(a,b,rx,ry,.3,0,7); c.fill(); });
    c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(14,-62,16,10,0,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-84,-110); c.quadraticCurveTo(-104,-80,-98,-54); c.stroke();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(96,-130,30,34,.2,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(114,-108,22,16,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.beginPath(); c.moveTo(80,-160); c.lineTo(74,-182); c.lineTo(90,-164); c.fill(); c.beginPath(); c.moveTo(102,-162); c.lineTo(108,-184); c.lineTo(112,-160); c.fill(); oeil(100,-138); }
  else if(type==='cheval'){ quatre([-68,34],-74,82,15,'#8b5a2b','#6b4220','#212529');
    c.strokeStyle='#343a40'; c.lineWidth=12; c.beginPath(); c.moveTo(-78,-112); c.quadraticCurveTo(-104,-80,-96,-40); c.stroke();
    c.fillStyle='#8b5a2b'; c.beginPath(); c.ellipse(-4,-110,84,36,0,0,7); c.fill();
    c.beginPath(); c.moveTo(50,-134); c.lineTo(84,-200); c.lineTo(112,-188); c.lineTo(80,-110); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(108,-186,34,18,.6,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(80,-206); c.lineTo(48,-136); c.lineTo(60,-130); c.lineTo(90,-198); c.closePath(); c.fill();
    c.fillStyle='#8b5a2b'; c.beginPath(); c.moveTo(86,-206); c.lineTo(90,-226); c.lineTo(100,-206); c.fill(); oeil(100,-198,4.5); }
  else if(type==='mouton'){ quatre([-50,22],-58,52,13,'#343a40','#212529','#212529');
    c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3;
    [[-50,-100],[-20,-118],[14,-118],[44,-102],[-40,-72],[0,-70],[34,-74],[-4,-96]].forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,30,0,7); c.fill(); c.stroke(); });
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(80,-108,24,30,.4,0,7); c.fill();
    c.beginPath(); c.ellipse(64,-126,8,16,-1,0,7); c.fill(); oeil(88,-114,4.5); }
  else if(type==='canard'){ c.strokeStyle='#f76707'; c.lineWidth=7; for(const px of [-10,18]){ c.beginPath(); c.moveTo(px,-52); c.lineTo(px,-6); c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(px-4,-6); c.lineTo(px+22,-2); c.lineTo(px-4,2); c.closePath(); c.fill(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-84,62,36,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-58,-90); c.lineTo(-88,-112); c.lineTo(-56,-108); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(-8,-90,34,16,-.2,0,7); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(54,-136,26,0,7); c.fill(); c.stroke(); c.fillRect(38,-124,26,40);
    c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(86,-130,20,9,0,0,7); c.fill(); oeil(62,-142,4.5); }
  c.restore(); }
/* LA POULE (deux pattes) : celle des films CP, un peu plus petite */
const pouleTr18=(c,x,yBas,s=1,{T=0}={})=>pouleE(c,x,yBas,.72*s,{T});
/* UNE CARTE d'animal : (x, y) le coin, w × h ; le dessin, puis le nom en bas */
function carteTr18(c,x,y,w,h,nom,dessin,{z=1,lueur=0,rouge=0,jaune=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(lueur>0||rouge>0||jaune>0){ c.fillStyle=jaune>0?'rgba(255,212,59,.8)':rouge>0?`rgba(255,135,135,${.75*Math.min(1,rouge)})`:`rgba(140,233,154,${.75*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-14,-14,w+28,h+28,26); c.fill(); }
  c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(0,0,w,h,20); c.fill(); c.stroke();
  c.fillStyle='#e3fafc'; c.beginPath(); c.roundRect(12,12,w-24,h-82,14); c.fill();
  c.fillStyle='#b2f2bb'; c.fillRect(12,h-110,w-24,40);
  dessin(w/2,h-92);
  ecrire(c,nom,w/2,h-38,40,'#343a40'); c.restore(); }

FILMS['trier']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.29,'01-question':14.755,'01b-reponse':8.335,'02-commentaire':10.675,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:50px!important;min-height:80px;line-height:1.08;margin:5px 2px!important;} #carte .q{font-size:48px!important;} body.repTr18 #carte .q{font-size:42px!important;line-height:1.05;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRange=m0('range'), tChien0=m0('chien'), tLapin0=m0('lapin'), tPoule0=m0('poule'), tChat0=m0('chat'), tIntrus0=m0('intrus');
  const mq=(w,n=1)=>mot('01-question',w,n), tCrit=mq('critère'), tPattes=mq('pattes'), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tChienR=mr('chien'), tLapinR=mr('lapin'), tChatR=mr('chat'), tQuatre=mr('quatre'), tPouleR=mr('poule'), tDeux=mr('deux'), tIntrusR=mr("l'intrus");
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tVache=mc('vache'), tCheval=mc('cheval'), tCanard=mc('canard'), tMouton=mc('mouton'), tQuelC=mc('quel'), tCanard2=mc('canard',2), tReponds=mc('Réponds');
  const lettreT=(clip,l)=>{ const W=window.CUES['trier'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const finTitre=tRange-.08;
  const VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab', ORANGE='#e67700';

  /* quatre cartes en rang : x de 22 à 1034 */
  const CW=232, CH=330, CX=k=>22+k*(CW+28), CY=190;
  const dessinDe=(c,type)=>(cx,yb)=>type==='poule'?pouleTr18(c,cx,yb,1,{T:0}):animalTr18(c,type,type==='chien'?cx-17:cx-12,yb,type==='cheval'||type==='vache'?.8:type==='chien'?.82:.88);
  const LECON=[['chien','le chien',()=>tChien0],['lapin','le lapin',()=>tLapin0],['poule','la poule',()=>tPoule0],['chat','le chat',()=>tChat0]];
  const TOI=[['vache','la vache',()=>tVache],['cheval','le cheval',()=>tCheval],['canard','le canard',()=>tCanard],['mouton','le mouton',()=>tMouton]];
  const PATTES={chien:'4',lapin:'4',chat:'4',poule:'2'}, TCOMPTE={chien:()=>tChienR,lapin:()=>tLapinR,chat:()=>tChatR,poule:()=>tPouleR};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : la vache, le cheval, le canard, le mouton */
      TOI.forEach(([type,nom,t],k)=>{ if(T<t()) return; carteTr18(c,CX(k),CY,CW,CH,nom,dessinDe(c,type),{z:zoom(T,t(),.4),jaune:type==='canard'&&T>=tCanard2?1:0}); });
      if(T>=tReponds) etiquetteME(c,`Réponds en commentaire${NBSP}!`,528,80,50,{z:zoom(T,tReponds,.45),coul:ROUGE});
      else if(T>=tQuelC) etiquetteME(c,`quel critère${NBSP}?`,528,80,58,{z:zoom(T,tQuelC,.45),coul:ORANGE});
      else if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,528,80,58,{z:zoom(T,tToi,.45),coul:ROUGE});
      if(T>=tCanard2) etiquetteME(c,'?',CX(2)+CW/2,CY+CH+80,60,{z:zoom(T,tCanard2,.45),coul:ORANGE});
      tab.maj(); return; }
    const enR=T>=r;
    LECON.forEach(([type,nom,t],k)=>{ if(T<t()) return;
      const vu=enR&&T>=TCOMPTE[type]();
      carteTr18(c,CX(k),CY,CW,CH,nom,dessinDe(c,type),{z:zoom(T,t(),.4),lueur:vu&&type!=='poule'?1:0,rouge:vu&&type==='poule'?1:0});
      const tN=type==='poule'?tDeux:tQuatre;
      if(enR&&T>=tN) etiquetteME(c,`${PATTES[type]} pattes`,CX(k)+CW/2,CY+CH+62,40,{z:zoom(T,tN,.45),coul:type==='poule'?ROUGE:VERT}); });
    if(enR){ if(T>=tIntrusR) etiquetteME(c,`l'intrus${NBSP}!`,528,80,60,{z:zoom(T,tIntrusR,.45),coul:ROUGE,lueur:1}); else etiquetteME(c,'critère : le nombre de pattes',528,80,50,{coul:BLEU}); }
    else if(T>=q){ if(T>=tQuel) etiquetteME(c,`quel est l'intrus${NBSP}?`,528,80,54,{z:zoom(T,tQuel,.45),coul:ORANGE}); else if(T>=tPattes) etiquetteME(c,'critère : le nombre de pattes',528,80,50,{z:zoom(T,tPattes,.45),coul:BLEU}); else if(T>=tCrit) etiquetteME(c,'le critère',528,80,54,{z:zoom(T,tCrit,.45),coul:BLEU}); }
    else if(T>=tIntrus0) etiquetteME(c,`un intrus${NBSP}!`,528,80,58,{z:zoom(T,tIntrus0,.45),coul:ROUGE});
    else if(T>=tRange+.3) etiquetteME(c,"mes cartes d'animaux",528,80,52,{z:zoom(T,tRange+.3,.45),coul:BLEU});
    tab.maj(); }

  const qd=dit('01-question');
  qd.jusque('Quel'); const phraseQ=[qd(`Quel est l'intrus${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  rd.jusque('La'); const rep=[rd("La poule n'en a"),rd(`que deux${NBSP}: c'est`),rd(`l'intrus${NBSP}!`)];

  const svg=`<svg width="1024" height="205" viewBox="0 0 610 122">`+
    [['🐶',11,11],['🐰',161,11],['🐔',311,11],['🐱',461,11]].map(([e,x,y])=>`<rect x="${x}" y="${y}" width="140" height="100" rx="16" fill="#fff9db" stroke="#e67700" stroke-width="5"/><text x="${x+70}" y="${y+76}" font-size="70" text-anchor="middle">${e}</text>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Quel est<br>l'intrus${NBSP}?`,svg);
  return { clips,FIN,titre:"L'intrus des cartes d'animaux",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le lapin',lettreT('01-question','A')-q,tq('lapin')],['la poule',lettreT('01-question','B')-q,tq('poule')],['le chien',lettreT('01-question','C')-q,tq('chien')]],
      tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repTr18',T>=r&&T<com); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tIntrusR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
