/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 01 : « Le réveil du matin » (micro ce1_duree_lire_heure_demi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-heure-short.json.
   Mon réveil sonne : grande aiguille sur le 6, petite entre le 7 et le 8 (horlogeDO {h:7, m:30}).
   Bonne réponse A (7 h 30). Commentaire : grande aiguille sur le 12, petite sur le 10. Ceinture blanche.
   ============================================================ */

/* La chambre au petit matin : mur bleu pâle, fenêtre avec le soleil qui se lève, parquet */
function chambreDo1E(c,T,{fenetre=true}={}){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#d0ebff'; for(let x=0;x<1056;x+=66) c.fillRect(x,0,22,560);
  c.fillStyle='#c08552'; c.fillRect(0,560,1056,160); c.strokeStyle='#a0703f'; c.lineWidth=3;
  for(let x=0;x<1056;x+=120){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,720); c.stroke(); }
  if(!fenetre) return;
  const fx=300, fy=40, fw=260, fh=200;
  c.fillStyle='#8a5a2b'; c.fillRect(fx-14,fy-14,fw+28,fh+28);
  const g=c.createLinearGradient(0,fy,0,fy+fh); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#fff3bf'); c.fillStyle=g; c.fillRect(fx,fy,fw,fh);
  c.fillStyle='#ffa94d'; c.beginPath(); c.arc(fx+fw*.62,fy+fh*.78,46,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(fx+fw/2,fy+fh,fw*.7,fh*.22,0,Math.PI,2*Math.PI); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.moveTo(fx,fy+fh/2); c.lineTo(fx+fw,fy+fh/2); c.stroke(); }
/* Le lit : un cadre en bois, l'oreiller, la couette à étoiles toute froissée */
function litDo1E(c,x,yBas,w){ c.fillStyle='#8a5a2b'; c.fillRect(x,yBas-260,30,260); c.fillRect(x+w-30,yBas-170,30,170); c.fillRect(x,yBas-90,w,40);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(x+40,yBas-190,170,70,30); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(x+150,yBas-150);
  c.quadraticCurveTo(x+260,yBas-200,x+w*.62,yBas-150); c.quadraticCurveTo(x+w*.85,yBas-130,x+w-20,yBas-140); c.lineTo(x+w-20,yBas-60); c.lineTo(x+120,yBas-60); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; for(const [dx,dy] of [[.3,-.45],[.5,-.3],[.7,-.42],[.85,-.25],[.42,-.18]]){ etoileDo1E(c,x+w*dx,yBas+dy*240,12); } }
function etoileDo1E(c,x,y,r){ c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); }
/* Le réveil : deux cloches et un marteau sur le dessus, deux pieds ; il tremble quand il sonne (sonne 0 → 1) */
function reveilDo1E(c,x,y,r,opt={},sonne=0,T=0){ const dx=sonne>0?Math.sin(T*55)*r*.035*sonne:0, a=sonne>0?Math.sin(T*55)*.05*sonne:0;
  c.save(); c.translate(x+dx,y); c.rotate(a);
  c.fillStyle='#c92a2a'; c.strokeStyle='#862e2e'; c.lineWidth=Math.max(3,r*.03);
  for(const s of [-1,1]){ c.beginPath(); c.arc(s*r*.62,-r*1.02,r*.32,Math.PI*1.05,Math.PI*1.95+(s>0?0:0)); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(-r*.05,-r*1.32,r*.1,r*.24); c.beginPath(); c.arc(0,-r*1.34,r*.08,0,7); c.fill();
  for(const s of [-1,1]){ c.save(); c.translate(s*r*.72,r*.92); c.rotate(s*.5); c.fillStyle='#862e2e'; c.beginPath(); c.roundRect(-r*.07,0,r*.14,r*.3,r*.05); c.fill(); c.restore(); }
  horlogeDO(c,0,0,r,{coque:'#e03131',...opt});
  if(sonne>.2){ c.strokeStyle=`rgba(230,119,0,${sonne})`; c.lineWidth=r*.04; c.lineCap='round';
    for(const s of [-1,1]) for(let k=0;k<3;k++){ c.beginPath(); c.arc(0,-r*.2,r*(1.35+k*.16),-Math.PI/2+s*.55-.18,-Math.PI/2+s*.55+.18); c.stroke(); } }
  c.restore(); }

FILMS['heure']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.83,'01-question':13.11,'01b-reponse':11.25,'02-commentaire':10.36,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDri0=m0('Driiing'), tReveil0=m0('réveil'), tQuelle0=m0('Quelle');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelleQ=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tGrR=mr('grande'), tSixR=mr('six'), tTrenteR=mr('trente'), tPetR=mr('petite'), tSeptR=mr('sept'), tSept2R=mr('sept',2), tTrente2R=mr('trente',2), tVite=mr('Vite');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tGrC=mc('grande'), tDouzeC=mc('douze'), tPetC=mc('petite'), tDixC=mc('dix'), tQuelC=mc('Quelle'), tDis=mc('Dis-le');
  const finTitre=tDri0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 10 h */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,70,68*zoom(T,tToiC,.4),ROSE);
      horlogeDO(c,528,385,290,{h:10,m:0,lueur:{m:T>=tGrC&&T<tPetC?1:0,h:T>=tPetC?1:0},nb:{12:T>=tDouzeC?1:0,10:T>=tDixC?1:0}});
      if(T>=tQuelC) rondNombreE(c,'?',930,110,62,{z:zoom(T,tQuelC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=r){ /* la réponse : la grande sur le 6 (trente), la petite a passé le 7 */
      chambreDo1E(c,T,{fenetre:false});
      reveilDo1E(c,430,420,230,{h:7,m:30,lueur:{m:T>=tGrR&&T<tPetR?1:0,h:T>=tPetR?1:0},nb:{6:T>=tSixR&&T<tPetR?1:0,7:T>=tSeptR?1:0}});
      if(T>=tTrenteR&&T<tSept2R) etiquetteME(c,'30',880,470,76,{z:zoom(T,tTrenteR,.45),coul:'#e03131'});
      if(T>=tTrente2R) etiquetteME(c,`7${NBSP}h${NBSP}30`,880,600,76,{z:zoom(T,tTrente2R,.45),coul:ROSE,lueur:1});
      if(T>=tVite) ecrire(c,`Vite, l'école${NBSP}!`,528,58,62*zoom(T,tVite,.4),ORANGE);
      tab.maj(); return; }

    if(T>=q){ /* la question : le réveil en grand */
      chambreDo1E(c,T,{fenetre:false});
      reveilDo1E(c,528,410,250,{h:7,m:30});
      if(T>=tQuelleQ) rondNombreE(c,'?',930,110,60,{z:zoom(T,tQuelleQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* la chambre : le lit, la table de nuit, le réveil qui sonne */
    chambreDo1E(c,T);
    litDo1E(c,30,640,560);
    c.fillStyle='#a0703f'; c.fillRect(640,470,240,26); c.fillStyle='#c08552'; c.fillRect(656,496,208,150); c.fillStyle='#8a5a2b'; c.fillRect(740,560,40,10);
    const sonne=T>=tDri0-.1&&T<tQuelle0?1:0;
    reveilDo1E(c,760,360,92,{h:7,m:30,nombres:'quarts'},sonne,T);
    if(T>=tQuelle0) rondNombreE(c,'?',960,110,56,{z:zoom(T,tQuelle0,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle heure indique'),qd('mon réveil ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('La grande aiguille est'),rd('sur le six : trente.'),rd('La petite a passé'),rd('le sept :'),rd('sept heures trente.')];

  const miniC=`<svg width="330" height="330" viewBox="0 0 330 330"><circle cx="165" cy="170" r="150" fill="#e03131"/><circle cx="165" cy="170" r="134" fill="#fffdf5" stroke="#495057" stroke-width="4"/>`+
    [12,3,6,9].map(n=>{ const t=(n%12)/12*2*Math.PI; return `<text x="${(165+Math.sin(t)*100).toFixed(0)}" y="${(170-Math.cos(t)*100+14).toFixed(0)}" font-family="Segoe UI" font-weight="800" font-size="40" fill="#212529" text-anchor="middle">${n}</text>`; }).join('')+
    `<line x1="165" y1="170" x2="165" y2="282" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>`+
    `<line x1="165" y1="170" x2="${(165+Math.sin(7.5/12*2*Math.PI)*68).toFixed(0)}" y2="${(170-Math.cos(7.5/12*2*Math.PI)*68).toFixed(0)}" stroke="#1c7ed6" stroke-width="14" stroke-linecap="round"/><circle cx="165" cy="170" r="10" fill="#343a40"/></svg>`;
  poserMiniature(outils,q-.3,'Quelle heure<br>est-il&nbsp;?',miniC);
  return { clips,FIN,titre:'Le réveil du matin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`7${NBSP}h${NBSP}30`,tq('A'),tq('trente')],[`8${NBSP}h${NBSP}30`,tq('B'),tq('trente',2)],[`6${NBSP}h`,tq('C'),tq('heures',3)]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tTrente2R?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
