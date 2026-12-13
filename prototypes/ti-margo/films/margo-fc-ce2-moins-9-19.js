/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 43 : « Les manchots » (micro ce2_calcul_soustraire_9_19), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-moins-9-19-short.json.
   Je compte 75 manchots ; 29 plongent. Combien en reste-t-il ? A 45, B 56, C 46 → C.
   Réponse sur la droite des nombres, bonds orange : 75 − 30 = 45 ; + 1 = 46.
   Commentaire : 63 − 9 = ? Dessins propres à l'épisode (suffixe Fc43). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneFc43E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc43E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* La droite des nombres de a à b graduée de 10 en 10 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc43E(c,X0,X1,Y,a,b,marques,T,taille=50,unite=null){ const G=unite?unite[2]:0, u0=unite?unite[0]:a, u1=unite?unite[1]:a, pas=(X1-X0-G)/((b-a)-(u1-u0));
  const xv=v=>!unite||v<=u0?X0+(v-a)*pas:v>=u1?X0+(u0-a)*pas+G+(v-u1)*pas:X0+(u0-a)*pas+G*(v-u0)/(u1-u0); c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x,Y+18); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+20); c.lineTo(x,Y+20+dy); c.stroke(); }
    ecrire(c,txt,x,Y+50+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
/* pont = bords presque verticaux (grand bond qui en abrite un petit) ; petit = étiquette posée juste au-dessus de son arc */
function bondFc43E(c,xv,Y,va,vb,u,txt,h=80,{pont=false,petit=false}={}){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1, L=Math.abs(xb-xa);
  const forme=s=>{ if(!pont) return 4*s*(1-s); const d=Math.min(s,1-s)*L/25; const k=Math.min(1,d); return k*k*(3-2*k); };
  c.strokeStyle='#f76707'; c.lineWidth=petit?8:7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=120*u;i++){ const s=i/120, x=xa+(xb-xa)*s, y=Y-8-h*forme(s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-26); c.lineTo(xb+4*sg,Y-28); c.closePath(); c.fill(); etiquetteME(c,txt,xm,petit?Y-h-48:Y-h-38,petit?44:46,{coul:'#d9480f'}); } }

/* La banquise : ciel pâle, glace, mer à droite (hGlace = haut de la glace) */
function banquiseFc43E(c,hGlace=300,xMer=1300){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,hGlace+200);
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(-200,hGlace); c.lineTo(120,hGlace-110); c.lineTo(300,hGlace-40); c.lineTo(520,hGlace-150); c.lineTo(760,hGlace); c.fill();
  c.fillStyle='#1971c2'; c.fillRect(-200,hGlace,1456,1000); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3;
  for(let y=hGlace+30;y<hGlace+400;y+=40) for(let x=-40+(y%80);x<1100;x+=140){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+50,y); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-200,hGlace-10); c.lineTo(xMer,hGlace-10); c.lineTo(xMer+30,hGlace+40); c.lineTo(xMer-10,1000); c.lineTo(-200,1000); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=4; c.beginPath(); c.moveTo(-200,hGlace-10); c.lineTo(xMer,hGlace-10); c.stroke(); }
/* Un manchot debout (d = 1 regarde à droite), ou qui plonge (rot) */
function manchotFc43E(c,x,yBas,s=1,rot=0){ c.save(); c.translate(x,yBas); c.rotate(rot); c.scale(s,s);
  c.fillStyle='#f76707'; c.beginPath(); c.ellipse(-14,-4,16,7,0,0,7); c.ellipse(14,-4,16,7,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-70,38,68,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-58,26,52,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-38,-72,10,34,.25,0,7); c.ellipse(38,-72,10,34,-.25,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-11,-112,7,0,7); c.arc(11,-112,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-112,3.5,0,7); c.arc(11,-112,3.5,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-8,-102); c.lineTo(8,-102); c.lineTo(0,-88); c.fill();
  c.restore(); }
/* Ti Margo en petit (margouillat vert), emmitouflé : bonnet rouge, écharpe */
function margoFc43E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,0,60,12,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-18,-60,14,60,6); c.roundRect(4,-60,14,60,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-40,-152,80,100,26); c.fill();
  c.strokeStyle='#1864ab'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-32,-130); c.lineTo(-52,-92); c.moveTo(32,-130); c.lineTo(52,-92); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(-54,-88,10,0,7); c.arc(54,-88,10,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-38,-158,76,20,10); c.fill(); c.fillRect(14,-148,18,46);
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-200,40,Math.PI,0); c.fill(); c.fillStyle='#fff'; c.fillRect(-42,-206,84,14); c.beginPath(); c.arc(0,-246,12,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-180,11,0,7); c.arc(15,-180,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-179,6,0,7); c.arc(15,-179,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-168,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['moins-9-19']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.46,'01-question':16.29,'01b-reponse':7.825,'02-commentaire':6.025,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSur0=m0('Sur'), tBanquise0=m0('banquise'), t75_0=m0('soixante-quinze');
  const mq=(w,k=1)=>mot('01-question',w,k), t29Q=mq('Vingt-neuf'), tPlongentQ=mq('plongent'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), t75R=mr('Soixante-quinze'), tMoinsR=mr('moins'), t30R=mr('trente'), t45R=mr('quarante-cinq'), tPlusR=mr('plus'), t1R=mr('un'), t46R=mr('quarante-six'), tManchotsR=mr('manchots');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t63C=mc('soixante-trois'), tMoinsC=mc('moins'), t9C=mc('neuf'), tReponds=mc('Réponds');
  const finTitre=tSur0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;
  const X0=110, X1=950, Y=545;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 63 − 9 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc43E(c,T,528,360,[['63',t63C,JA],['−',tMoinsC,BL],['9',t9C,JA],['=',t9C+.4,BL],['?',t9C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : la banquise, les manchots en rang, Ti Margo emmitouflé */
      banquiseFc43E(c,300);
      for(let i=0;i<6;i++) manchotFc43E(c,350+i*115,470+(i%2)*40,1.05);
      margoFc43E(c,130,520,1.2);
      if(T>=tBanquise0){ bandeauFc43E(c,528,62,560,96); ligneFc43E(c,T,528,64,[['la banquise',tBanquise0,BL]],58,520); }
      if(T>=t75_0) etiquetteME(c,'75 manchots',640,210,72,{z:zoom(T,t75_0,.45),coul:'#1864ab'});
      tab.maj(); return; }
    /* question et réponse : le haut = la banquise (bande), le bas = la droite des nombres */
    banquiseFc43E(c,250,700);
    for(let i=0;i<4;i++) manchotFc43E(c,260+i*110,262,.6);
    margoFc43E(c,110,330,.75);
    if(!enR&&T>=t29Q){ /* les plongeurs : du bord de la glace vers la mer */
      const u=Math.min(1,entreE(T,tPlongentQ,tPlongentQ+1.2));
      for(let i=0;i<3;i++){ const x=740+i*95+u*30, y=230+u*70*(1+i*.2); manchotFc43E(c,x,y,.6,u*1.9); }
      etiquetteME(c,'− 29 manchots',820,130,52,{z:zoom(T,t29Q,.45),coul:'#e67700'}); }
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,340,940,350,26); c.fill();
    const marques=[[75,'75','#1864ab',q]]; if(enR){ marques.push([45,'45','#d9480f',t45R]); marques.push([46,'46','#2b8a3e',t46R]); }
    const xv=droiteFc43E(c,X0,X1,Y,42,78,marques,T,50,[45,46,170]);
    if(!enR){ if(T>=t29Q){ bandeauFc43E(c,528,62,640,96); ligneFc43E(c,T,528,64,[['75',t29Q,'#74c0fc'],['−',t29Q,BL],['29',t29Q,JA],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,600); } }
    else { bondFc43E(c,xv,Y,75,45,entreE(T,tMoinsR,t30R+.4),'− 30',130,{pont:true}); bondFc43E(c,xv,Y,45,46,entreE(T,tPlusR,t1R+.3),'+ 1',38,{petit:true});
      if(T>=t75R) bandeauFc43E(c,528,62,760,96);
      ligneFc43E(c,T,528,64,[['75',t75R,'#74c0fc'],['−',tMoinsR,'#ffa94d'],['30',t30R,'#ffa94d'],['+',tPlusR,'#ffa94d'],['1',t1R,'#ffa94d'],['=',t46R,BL],['46',t46R,OK]],64,720);
      if(T>=t46R){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(198,632,660,48,24); c.fill(); ligneFc43E(c,T,528,656,[['75',t46R,BL],['−',t46R,BL],['29',t46R,JA],['=',t46R,BL],['46',t46R,OK],['manchots',tManchotsR,BL]],42,620); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Vingt-neuf manchots'),qd('plongent. Combien'),qd('en reste-t-il'),qd(`sur la glace${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('75 − 30 + 1 = 46',[t75R,tMoinsR,t30R,tPlusR,t1R,t46R,t46R])];

  poserMiniature(outils,tCombienQ+.5,`75 − 29${NBSP}?`,ardoiseMini([['75 manchots','#ffd43b'],['− 29'],['combien ?']]));
  return { clips,FIN,titre:'Les manchots',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['45',tq('A'),tq('quarante-cinq')],['56',tq('B'),tq('cinquante-six')],['46',tq('C'),tq('quarante-six')]],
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
      else if(T<com){ T>=t46R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
