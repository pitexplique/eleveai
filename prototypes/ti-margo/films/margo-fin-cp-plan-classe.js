/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 09 : « Le doudou caché » (micro cp_reperage_quadrillage), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-plan-classe-short.json.
   Le plan d'une chambre vu d'en haut : le lit (contre le mur de droite), l'armoire, la fenêtre, la porte ; une étoile au pied du lit.
   Bonne réponse B (au pied du lit). Commentaire : le plan d'une cour (arbre, banc, marelle), une étoile entre l'arbre et le banc.
   Ceinture blanche. ⛔ Aucun nombre ni coordonnée sur le plan (la marelle est sans chiffres).
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, planRpE, litPlanRpE, armoirePlanRpE, portePlanRpE, fenetrePlanRpE, etoileRpE.
   ============================================================ */
FILMS['plan-classe']=function(outils){
  const DUR={'00-accroche':6.35,'01-question':13.415,'01b-reponse':5.52,'02-commentaire':7.3,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tDoudou=m0('doudou'), tPlan=m0('plan');
  const mq=(w,n=1)=>mot('01-question',w,n), tDapres=mq("D'après"), tOu=mq('où'), tArmoire=mq("l'armoire"), tLit=mq('lit'), tPorte=mq('porte');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tEtoile=mr("L'étoile"), tPied=mr('pied'), tVoila=mr('voilà');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tPlanC=mc('plan'), tOuC=mc('où'), tBallon=mc('ballon'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* le sol d'une pièce vue d'en haut (murs épais) */
  function planRpE(c,PL,{fond='#fff4e6',mur='#495057'}={}){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(PL.x+8,PL.y+8,PL.w,PL.h);
    c.fillStyle=fond; c.fillRect(PL.x,PL.y,PL.w,PL.h); c.strokeStyle=mur; c.lineWidth=14; c.strokeRect(PL.x,PL.y,PL.w,PL.h); }
  /* un lit vu d'en haut : tête en haut */
  function litPlanRpE(c,x,y,w,h,{lueur=0}={}){ if(lueur>0) lueurCP(c,x+w/2,y+h/2,Math.max(w,h)*.7,lueur);
    c.fillStyle='#74c0fc'; c.fillRect(x,y,w,h); c.strokeStyle='#1971c2'; c.lineWidth=5; c.strokeRect(x,y,w,h);
    c.fillStyle='#fff'; c.fillRect(x+w*.12,y+h*.05,w*.76,h*.18); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.strokeRect(x+w*.12,y+h*.05,w*.76,h*.18);
    c.fillStyle='#4dabf7'; c.fillRect(x,y+h*.35,w,h*.65); }
  /* une armoire vue d'en haut, contre le mur du haut */
  function armoirePlanRpE(c,x,y,w,h){ c.fillStyle='#a0522d'; c.fillRect(x,y,w,h); c.strokeStyle='#6b3e1e'; c.lineWidth=5; c.strokeRect(x,y,w,h);
    c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); }
  /* une porte (ouverture dans le mur + battant en quart de disque), sur le mur du bas : de x à x + L */
  function portePlanRpE(c,x,yMur,L){ c.fillStyle='#fff4e6'; c.fillRect(x,yMur-8,L,16);
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x,yMur); c.lineTo(x,yMur-L); c.stroke();
    c.lineWidth=3; c.setLineDash([10,8]); c.beginPath(); c.arc(x,yMur,L,-Math.PI/2,0); c.stroke(); c.setLineDash([]); }
  /* une fenêtre sur un mur vertical (x du mur), de y1 à y2 */
  function fenetrePlanRpE(c,xMur,y1,y2){ c.fillStyle='#a5d8ff'; c.fillRect(xMur-9,y1,18,y2-y1); c.strokeStyle='#1971c2'; c.lineWidth=3; c.strokeRect(xMur-9,y1,18,y2-y1); }
  /* une étoile (la cachette) */
  function etoileRpE(c,x,y,r,{z=1,coul='#fcc419'}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath();
    for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.45:r; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- la scène ---------- */
  const PL={x:150,y:70,w:760,h:560};                    /* la chambre */
  const LIT={x:PL.x+PL.w-250,y:PL.y+7,w:230,h:330};        /* le lit, tête contre le mur du haut, contre le mur de droite (fenêtre) */
  const ET=[LIT.x+LIT.w/2+40,LIT.y+LIT.h+55];          /* l'étoile : au pied du lit, côté fenêtre */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le plan de la cour */
      const C={x:150,y:90,w:760,h:540}; planRpE(c,C,{fond:'#d8f5a2',mur:'#868e96'});
      c.fillStyle='#2f9e44'; c.beginPath(); c.arc(C.x+170,C.y+170,105,0,7); c.fill(); emojiRpE(c,'🌳',C.x+170,C.y+170,150);
      c.fillStyle='#c77d3a'; c.fillRect(C.x+C.w-280,C.y+120,220,70); c.strokeStyle='#6b3e1e'; c.lineWidth=4; for(let k=0;k<4;k++){ c.strokeRect(C.x+C.w-280,C.y+120+k*17.5,220,17.5); }
      c.strokeStyle='#fff'; c.lineWidth=6; [[0,0],[0,1],[-.5,2],[.5,2],[0,3]].forEach(([dx,dy])=>c.strokeRect(C.x+C.w-210+dx*80,C.y+C.h-100-dy*80,80,80));
      etoileRpE(c,C.x+C.w/2+30,C.y+165,50,{z:zoom(T,tPlanC-.2,.4)});
      if(T>=tOuC) ecrire(c,'?',C.x+170,C.y+420,110*zoom(T,tOuC,.5),'#e8590c');
      tab.maj(); return; }
    const enRep=T>=r;
    planRpE(c,PL); fenetrePlanRpE(c,PL.x+PL.w,PL.y+120,PL.y+330);
    armoirePlanRpE(c,PL.x+30,PL.y+7,250,90); portePlanRpE(c,PL.x+60,PL.y+PL.h,140);
    litPlanRpE(c,LIT.x,LIT.y,LIT.w,LIT.h,{lueur:enRep&&T>=tPied?entreE(T,tPied,tPied+.4):0});
    if(T>=q&&T>=tArmoire) ecrire(c,'armoire',PL.x+155,PL.y+150,54*zoom(T,tArmoire,.4),'#212529');
    if(T>=q&&T>=tLit) ecrire(c,'lit',LIT.x+LIT.w/2,LIT.y+LIT.h*.65,50*zoom(T,tLit,.4),'#fff');
    if(T>=q&&T>=tPorte) ecrire(c,'porte',PL.x+270,PL.y+PL.h-60,54*zoom(T,tPorte,.4),'#212529');
    const trouve=enRep&&T>=tVoila?entreE(T,tVoila,tVoila+.5):0;
    if(T>=tDapres) etoileRpE(c,ET[0],ET[1],46,{z:zoom(T,tDapres,.5)*(1-trouve)});
    if(trouve>0){ emojiRpE(c,'🧸',ET[0],ET[1]-10,130,{z:zoom(T,tVoila,.5)}); for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,ET[0]+Math.cos(a)*80*trouve,ET[1]+Math.sin(a)*70*trouve,12,'#ffd43b'); } }
    if(T>=q&&!enRep&&T>=tOu) ecrire(c,'?',PL.x+380,PL.y+330,110*zoom(T,tOu,.5),'#e8590c');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("D'après le plan, où est mon doudou ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('au pied du lit',[mr('au'),tPied,mr('du'),mr('lit')]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="30" width="250" height="145" fill="#fff4e6" stroke="#495057" stroke-width="6"/><rect x="210" y="34" width="70" height="80" fill="#4dabf7"/>`+
    `<rect x="48" y="34" width="70" height="26" fill="#a0522d"/><polygon points="250,128 256,142 271,142 259,151 264,166 250,157 236,166 241,151 229,142 244,142" fill="#fcc419" stroke="#e67700" stroke-width="2"/>`+
    `<text x="130" y="140" font-family="Segoe UI" font-weight="800" font-size="56" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où est<br>mon doudou ?',svg);
  return { clips,FIN,titre:'Le doudou caché',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[["sous l'armoire",tq('A'),tq("l'armoire")],['au pied du lit',tq('B'),tq('lit')],['près de la porte',tq('C'),tq('porte')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tVoila?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
