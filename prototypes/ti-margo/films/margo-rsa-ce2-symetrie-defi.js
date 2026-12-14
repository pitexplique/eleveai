/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 81 : « Les lettres des gradins » (micro ce2_symetrie_defi), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-symetrie-defi-short.json.
   Au stade, les supporters forment « HOURRA » avec de grandes lettres ; le H.
   Q : combien d'axes de symétrie a la lettre H ? A 2, B 0, C 1 → A (plié de gauche à droite, puis de haut en bas : ça se superpose).
   À toi : ton prénom en capitales, quelles lettres ont un axe ? Dessins propres à l'épisode (suffixe Sd81). Ceinture blanche.
   ============================================================ */

/* Le stade : ciel, puis les gradins en marches */
function stadeSd81E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,320);
  for(let k=0,y=120;y<760;k++,y+=88){ c.fillStyle=k%2?'#ced4da':'#adb5bd'; c.fillRect(-200,y,1456,88); c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(-200,y,1456,10); }
  c.fillStyle='#1864ab'; for(let x=-20;x<1080;x+=64) for(let y=150;y<760;y+=88){ c.beginPath(); c.roundRect(x,y+22,40,26,6); c.fill(); } }
/* Un supporter derrière sa lettre : tête au-dessus du carton (y = haut du carton), maillot du club ; bras levés si leve > 0 */
function supporterSd81E(c,x,y,{leve=0,coul='#1971c2',peau='#e0a370',w=140}={}){
  c.fillStyle=coul; c.beginPath(); c.roundRect(x-48,y-30,96,120,22); c.fill();
  c.fillStyle=peau; c.beginPath(); c.arc(x,y-62,34,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y-72,35,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-11,y-62,4.5,0,7); c.arc(x+11,y-62,4.5,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.arc(x,y-54,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* l'écharpe du club */
  c.fillStyle='#fff'; c.fillRect(x-40,y-32,80,14); c.fillStyle='#e03131'; for(let k=-40;k<40;k+=20) c.fillRect(x+k,y-32,10,14);
  if(leve>0){ c.strokeStyle=coul; c.lineWidth=22; c.lineCap='round'; const h=70*leve;
    for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*40,y-20); c.lineTo(x+s*62,y-40-h); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(x+s*62,y-46-h,13,0,7); c.fill(); } } }
/* Un carton blanc avec une grande lettre capitale ; (x, y) = haut gauche ; mains du supporter aux coins du haut */
function cartonSd81E(c,x,y,w,h,lettre,{lueur=0,z=1,mains=true,peau='#e0a370'}={}){ const k=Math.min(1.15,z);
  c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-16,-16,w+32,h+32,22); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(6,8,w,h,14); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
  c.fillStyle='#1864ab'; c.font=`900 ${Math.round(h*.72)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lettre,w/2,h/2+h*.04);
  if(mains){ c.fillStyle=peau; for(const X of [14,w-14]){ c.beginPath(); c.arc(X,6,14,0,7); c.fill(); } }
  c.restore(); }
/* Le grand H dessiné en barres (exactement symétrique) : centre (cx, cy), hauteur H, largeur L, épaisseur e */
function grandHSd81E(c,cx,cy,{H=300,L=240,e=64,coul='#1864ab'}={}){ c.fillStyle=coul;
  c.fillRect(cx-L/2,cy-H/2,e,H); c.fillRect(cx+L/2-e,cy-H/2,e,H); c.fillRect(cx-L/2+e-2,cy-e/2,L-2*e+4,e); }
/* Le pliage le long d'un axe HORIZONTAL y = cy : on tourne le repère d'un quart de tour et on réutilise pliageRSA */
function pliageHorizSd81(c,cx,cy,dessin,{p=0}={}){ c.save(); c.translate(cx,cy); c.rotate(Math.PI/2); c.translate(-cx,-cy);
  pliageRSA(c,cx,k=>{ k.save(); k.translate(cx,cy); k.rotate(-Math.PI/2); k.translate(-cx,-cy); dessin(k); k.restore(); },{p,cote:'droite'});
  c.restore(); }

FILMS['symetrie-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.97,'01-question':12.135,'01b-reponse':9.815,'02-commentaire':8.48,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tStade0=m0('stade'), tSupp0=m0('supporters'), tLettres0=m0('lettres'), tH0=m0('H');
  const mq=(w,k=1)=>mot('01-question',w,k), tAxesQ=mq("d'axes");
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tPlie=mr('plie'), tMarche1=mr('marche'), tEt=mr('Et'), tHaut=mr('haut'), tMarche2=mr('marche',2), tDeux=mr('Deux'), tAxesR=mr('axes');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCapC=mc('capitales'), tAxeC=mc('axe'), tReponds=mc('Réponds');
  const finTitre=tStade0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700';
  const CX=528, CY=330, HH=300, HL=240;
  const H=k=>grandHSd81E(k,CX,CY,{H:HH,L:HL});
  const cartonBlanc=c=>{ c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(CX-210+8,CY-215+10,420,430,26); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(CX-210,CY-215,420,430,26); c.fill(); c.stroke(); };
  const couls=['#1971c2','#e03131','#2f9e44','#f08c00','#7048e8','#1971c2'], peaux=['#e0a370','#8d5524','#f1c27d','#c68642','#e0a370','#8d5524'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    stadeSd81E(c);
    if(T>=com){ /* à toi : des lettres capitales sur les gradins ; « axe ? » */
      const L='LUCAS', w=150, h=180, g=24, x0=(1056-(5*w+4*g))/2;
      [...L].forEach((l,k)=>{ const x=x0+k*(w+g); supporterSd81E(c,x+w/2,300,{coul:couls[k],peau:peaux[k]}); cartonSd81E(c,x,300,w,h,l,{peau:peaux[k]}); });
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tCapC) etiquetteME(c,'en capitales',528,560,52,{z:zoom(T,tCapC,.45),coul:BLEU});
      if(T>=tAxeC) etiquetteME(c,`axe${NBSP}?`,528,660,58,{z:zoom(T,tAxeC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* le grand H sur son carton ; en réponse : plié de gauche à droite, puis de haut en bas */
      cartonBlanc(c);
      if(T<r){ H(c); if(T>=tAxesQ) etiquetteME(c,`combien d'axes${NBSP}?`,528,640,54,{z:zoom(T,tAxesQ,.45),coul:ROSE}); tab.maj(); return; }
      const fin1=tEt+.5, p1=T<tEt?douxE(entreE(T,tPlie,tPlie+1.4)):1-douxE(entreE(T,tEt,fin1));
      const p2=T<tDeux?douxE(entreE(T,tHaut,tHaut+1.2)):1-douxE(entreE(T,tDeux,tDeux+.5));
      if(T<tHaut) pliageRSA(c,CX,H,{p:p1,cote:'droite'}); else pliageHorizSd81(c,CX,CY,H,{p:p2});
      const lv=T>=tDeux?1:0;
      if(T>=tPlie) axeRSA(c,CX,CY-200,CX,CY+200,{u:entreE(T,tPlie,tPlie+.5),lueur:lv});
      if(T>=tHaut) axeRSA(c,CX-195,CY,CX+195,CY,{u:entreE(T,tHaut,tHaut+.5),lueur:lv});
      if(T>=tMarche1&&T<tHaut) etiquetteME(c,'✓ ça marche',528,640,50,{z:zoom(T,tMarche1,.45),coul:VERT});
      if(T>=tMarche2&&T<tDeux) etiquetteME(c,'✓ ça marche aussi',528,640,50,{z:zoom(T,tMarche2,.45),coul:VERT});
      if(T>=tDeux){ etiquetteME(c,'2 axes',528,645,62,{z:zoom(T,tDeux,.45),coul:VERT,lueur:1});
        const l=douxE(entreE(T,tAxesR,tAxesR+.5)); supporterSd81E(c,150,600,{leve:l,coul:'#1971c2'}); supporterSd81E(c,906,600,{leve:l,coul:'#e03131',peau:'#8d5524'}); }
      tab.maj(); return; }

    /* l'accroche : HOURRA sur les gradins ; le H s'éclaire */
    const L='HOURRA', w=140, h=170, g=20, x0=(1056-(6*w+5*g))/2;
    [...L].forEach((l,k)=>{ const x=x0+k*(w+g), estH=k===0&&T>=tH0; supporterSd81E(c,x+w/2,260,{coul:couls[k],peau:peaux[k]});
      cartonSd81E(c,x,260,w,h,l,{peau:peaux[k],lueur:estH?1:0,z:estH?zoom(T,tH0,.6)*1.0:1}); });
    if(T>=tSupp0) etiquetteME(c,'des supporters',528,70,54,{z:zoom(T,tSupp0,.45),coul:BLEU});
    if(T>=tLettres0) etiquetteME(c,'de grandes lettres',528,560,54,{z:zoom(T,tLettres0,.45),coul:ORANGE,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Combien d'axes"),qd('de symétrie a'),qd(`la lettre H${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('2 axes',[tDeux,tAxesR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#adb5bd"/><rect x="60" y="30" width="210" height="240" rx="18" fill="#fff" stroke="#495057" stroke-width="5"/>`+
    `<rect x="105" y="70" width="34" height="160" fill="#1864ab"/><rect x="191" y="70" width="34" height="160" fill="#1864ab"/><rect x="137" y="133" width="56" height="34" fill="#1864ab"/>`+
    `<text x="290" y="70" font-family="Segoe UI" font-weight="900" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>d'axes${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les lettres des gradins',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A',2),tq('deux')],['0',tq('B'),tq('zéro')],['1',tq('C'),tq('un')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tDeux?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
