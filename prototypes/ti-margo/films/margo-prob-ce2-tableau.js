/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 07 : « Les glaces du glacier » (micro ce2_probleme_produit_cartesien), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-tableau-short.json.
   4 parfums, 2 sortes de cornets ; une boule, un cornet. Bonne réponse A (8) : le tableau 4 × 2 se remplit, 4 × 2 = 8. B (6) = 4 + 2.
   Commentaire : 3 t-shirts et 3 pantalons, un tableau vide : combien de tenues ? Ceinture blanche.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe7(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
const PARFUMS_7=[['#f783ac','#c2255c'],['#fff3bf','#e0c068'],['#8b5a2b','#5c3d0a'],['#a9e34b','#5c940d']], CORNETS_7=[['#e0a458','#a0612a'],['#5c3d0a','#2b1a05']];
/* Une boule de glace (centre x, y ; r ; parfum p) */
function bouleDe7(c,x,y,r,p,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k); const [f,b]=PARFUMS_7[p];
  c.fillStyle=f; c.strokeStyle=b; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.beginPath(); for(let i=0;i<6;i++){ const a=Math.PI*(.05+i*.18); c.arc(Math.cos(a)*r*.85,Math.sin(a)*r*.85+r*.05,r*.2,0,Math.PI); } c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-r*.35,-r*.4,r*.22,r*.13,-.5,0,7); c.fill(); c.restore(); }
/* Un cornet (pointe en bas : x, yBas ; hauteur h ; sorte s) */
function cornetDe7(c,x,yBas,h,s,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k); const [f,b]=CORNETS_7[s], w=h*.62;
  c.fillStyle=f; c.strokeStyle=b; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(0,0); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle=b; c.lineWidth=2; for(let i=-4;i<=4;i++){ c.beginPath(); c.moveTo(i*h*.16-h*.5,-h); c.lineTo(i*h*.16+h*.5,0); c.moveTo(i*h*.16+h*.5,-h); c.lineTo(i*h*.16-h*.5,0); c.stroke(); } c.restore(); c.restore(); }
/* Une glace : un cornet et une boule */
function glaceDe7(c,x,yBas,h,p,s,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  cornetDe7(c,0,0,h,s); bouleDe7(c,0,-h-h*.18,h*.36,p); c.restore(); }
/* Un bac de glace vu de face (x, y ; w) */
function bacDe7(c,x,y,w,p,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k); const [f,b]=PARFUMS_7[p];
  c.fillStyle=f; c.strokeStyle=b; c.lineWidth=3; c.beginPath(); c.ellipse(0,-w*.2,w*.42,w*.2,0,Math.PI,0); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w*.22,w,w*.42,8); c.fill(); c.stroke(); c.restore(); }
/* Un t-shirt et un pantalon (icônes) */
function tshirtDe7(c,x,y,w,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath();
  c.moveTo(x-w*.25,y-w*.4); c.lineTo(x-w*.5,y-w*.2); c.lineTo(x-w*.38,y); c.lineTo(x-w*.28,y-w*.08); c.lineTo(x-w*.28,y+w*.4); c.lineTo(x+w*.28,y+w*.4); c.lineTo(x+w*.28,y-w*.08); c.lineTo(x+w*.38,y); c.lineTo(x+w*.5,y-w*.2); c.lineTo(x+w*.25,y-w*.4); c.quadraticCurveTo(x,y-w*.25,x-w*.25,y-w*.4); c.fill(); c.stroke(); }
function pantalonDe7(c,x,y,w,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath();
  c.moveTo(x-w*.3,y-w*.45); c.lineTo(x+w*.3,y-w*.45); c.lineTo(x+w*.34,y+w*.45); c.lineTo(x+w*.06,y+w*.45); c.lineTo(x,y-w*.1); c.lineTo(x-w*.06,y+w*.45); c.lineTo(x-w*.34,y+w*.45); c.closePath(); c.fill(); c.stroke(); }
/* Une grille de tableau : nc colonnes, nr lignes (x0, y0 = coin haut gauche des cases) */
function grilleDe7(c,x0,y0,nc,nr,cw,ch,{u=1}={}){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.globalAlpha=u;
  for(let i=0;i<=nc;i++){ c.beginPath(); c.moveTo(x0+i*cw,y0); c.lineTo(x0+i*cw,y0+nr*ch); c.stroke(); }
  for(let j=0;j<=nr;j++){ c.beginPath(); c.moveTo(x0,y0+j*ch); c.lineTo(x0+nc*cw,y0+j*ch); c.stroke(); } c.globalAlpha=1; }

FILMS['tableau']=function(outils){
  const DUR={'00-accroche':8.185,'01-question':11.675,'01b-reponse':9.715,'02-commentaire':9.76,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tChez=m0('Chez'), tQuatre0=m0('quatre'), tDeux0=m0('deux'), tBoule=m0('boule'), tCornet0=m0('cornet');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tQuatreR=mr('Quatre'), tParfums=mr('parfums'), tDeuxR=mr('deux'), tCornets=mr('cornets'), t4r=mr('Quatre',2), tFois=mr('fois'), t2r=mr('deux',2), t8r=mr('huit'), tB=mr('B'), tPlusB=mr('plus');
  const mc=w=>mot('02-commentaire',w), tTshirts=mc('t-shirts'), tPantalons=mc('pantalons'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tChez-.08;

  const GX=250, GY=230, CW=190, CH=170;
  function tableauGlaces(c,T){
    for(let i=0;i<4;i++) bouleDe7(c,GX+CW*(i+.5),GY-60,56,i);
    for(let j=0;j<2;j++) cornetDe7(c,GX-85,GY+CH*(j+.5)+66,130,j);
    grilleDe7(c,GX,GY,4,2,CW,CH);
    if(T>=r){
      if(T>=tParfums&&T<tCornets+.6){ c.fillStyle='rgba(255,212,59,.22)'; c.fillRect(GX,GY-110,4*CW,104); }
      if(T>=tCornets&&T<t4r){ c.fillStyle='rgba(255,212,59,.22)'; c.fillRect(GX-150,GY,144,2*CH); }
      for(let j=0;j<2;j++) for(let i=0;i<4;i++){ const t=tQuatreR+.2+(j*4+i)*.32; if(T>=t) glaceDe7(c,GX+CW*(i+.5),GY+CH*(j+.5)+62,96,i,j,{z:zoom(T,t,.4)}); }
    }
  }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 3 t-shirts × 3 pantalons : un tableau vide */
      const X=300, Y=230, W=200, H=140, TS=['#ff6b6b','#4dabf7','#fcc419'], PA=['#1864ab','#495057','#8a5a2b'];
      if(T>=tTshirts) for(let i=0;i<3;i++) tshirtDe7(c,X+W*(i+.5),Y-66,118,TS[i]);
      if(T>=tPantalons) for(let j=0;j<3;j++) pantalonDe7(c,X-90,Y+H*(j+.5),112,PA[j]);
      if(T>=tTshirts) pastilleDe7(c,'3 t-shirts',250,70,76,{z:zoom(T,tTshirts,.5)});
      if(T>=tPantalons){ grilleDe7(c,X,Y,3,3,W,H,{u:entreE(T,tPantalons,tPantalons+.5)}); pastilleDe7(c,'3 pantalons',270,670,76,{z:zoom(T,tPantalons,.5)}); }
      if(T>=tCombienC) ecrire(c,'?',X+1.5*W,Y+1.5*H,150*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T<q){ /* le comptoir du glacier */
      c.fillStyle='#e3fafc'; c.fillRect(0,0,1056,720); c.fillStyle='#f783ac'; for(let i=0;i<11;i++){ c.fillStyle=i%2?'#fff':'#f783ac'; c.beginPath(); c.moveTo(i*100,0); c.lineTo(i*100+100,0); c.lineTo(i*100+50,70); c.closePath(); c.fill(); }
      c.fillStyle='#74c0fc'; c.fillRect(0,330,1056,390); c.fillStyle='#1c7ed6'; c.fillRect(0,320,1056,24);
      for(let i=0;i<4;i++){ const t=tQuatre0+i*.15; if(T>=t) bacDe7(c,170+i*240,300,200,i,{z:zoom(T,t,.4)}); }
      if(T>=tQuatre0) pastilleDe7(c,'4 parfums',300,140,90,{z:zoom(T,tQuatre0,.5)});
      for(let j=0;j<2;j++){ const t=tDeux0+j*.2; if(T>=t){ for(let k=0;k<3;k++) cornetDe7(c,140+j*300+k*44,620-k*6,140,j,{z:zoom(T,t,.4)}); } }
      if(T>=tDeux0) pastilleDe7(c,'2 cornets',300,440,90,{z:zoom(T,tDeux0,.5),coul:CRAIE.ok});
      if(T>=tBoule){ const z=zoom(T,tBoule,.4); cornetDe7(c,860,640,150,0,{z:T>=tCornet0?1:0}); bouleDe7(c,860,640-178,54,0,{z}); }
      if(T>=tBoule) pastilleDe7(c,'1 boule, 1 cornet',700,240,64,{z:zoom(T,tBoule,.5)});
      tab.maj(); return; }
    tableauGlaces(c,T);
    if(T<r){ if(T>=tQCombien) ecrire(c,'?',GX+2*CW,GY+CH,150*zoom(T,tQCombien,.5),'#e67700'); }
    else {
      if(T>=t4r){ bandeauE(c,400,650,500,110,entreE(T,t4r-.2,t4r+.1)); formuleE(c,T,400,650,['4','×','2','=','8'],[t4r,tFois,t2r,t8r,t8r],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tPlusB){ ecrire(c,'4 + 2',850,650,64,CRAIE.gris); croixE(c,850,650,140,entreE(T,tPlusB+.3,tPlusB+.7)); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de glaces différentes ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 × 2 = 8',[t4r,tFois,t2r,t8r,t8r]);

  poserMiniature(outils,q-.3,'Toutes les<br>façons',ardoiseMini([['4 parfums','#ffd43b'],['2 cornets'],['?']]));
  return { clips,FIN,titre:'Les glaces du glacier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['8',tq('A'),tq('huit')],['6',tq('B'),tq('six')],['2',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=t8r?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
