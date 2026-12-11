/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 07 : « Le dossard mystère »
   (micro ce2_entier_defi), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-nombre-defi-short.json.
   Pour la course, je fabrique mon dossard avec 1, 9, 2, 6 : le plus petit nombre ? A 1 269, B 9 621, C 1 296 → A.
   Réponse : le plus petit chiffre à gauche : 1, 2, 6, 9 → 1 269. Commentaire : le plus grand avec 4, 0, 9, 1 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Na07).
   ============================================================ */

/* Une tuile-chiffre (carton de course) : (x, y) = centre, s = côté */
function tuileNa07(c,x,y,s,ch,{lueur=0,coul='#c2255c'}={}){ c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-s*.62,y-s*.62,s*1.24,s*1.24,s*.2); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,s*.04); c.beginPath(); c.roundRect(x-s/2,y-s/2,s,s,s*.14); c.fill(); c.stroke();
  ecrire(c,String(ch),x,y+s*.04,s*.78,coul); c.restore(); }
/* Le dossard : (x, y) = centre, w ; nombre (ou rien) */
function dossardNa07(c,x,y,w,txt,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); const h=w*.56;
  if(lueur>0){ c.fillStyle=`rgba(105,219,124,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-16,-h/2-16,w+32,h+32,26); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,18); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.fillRect(-w/2+4,-h/2+4,w-8,h*.18);
  c.fillStyle='#868e96'; for(const [px,py] of [[-w/2+22,-h/2+22],[w/2-22,-h/2+22],[-w/2+22,h/2-22],[w/2-22,h/2-22]]){ c.beginPath(); c.arc(px,py,7,0,7); c.fill(); }
  if(txt) ecrire(c,txt,0,h*.08,h*.55,'#212529');
  c.restore(); }
/* Le départ : ciel, gradins, piste et arche « DÉPART » */
function departNa07(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,330,1056,390);
  c.fillStyle='#e8590c'; c.fillRect(0,500,1056,220); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; for(const y of [560,620,680]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#fff'; c.fillRect(30,40,24,460); c.fillRect(1002,40,24,460); c.fillStyle='#c92a2a'; c.fillRect(30,40,996,70); ecrire(c,'DÉPART',528,78,52,'#fff'); }

FILMS['nombre-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.52,'01-question':17.345,'01b-reponse':10.635,'02-commentaire':7.28,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  /* le pot de plante de la classe, coupé au bord droit derrière la carte : retiré (relecture HD de la mère) */
  try{ scene3d.children.forEach(o=>{ if(Math.abs(o.position.x-3.1)<.05&&Math.abs(o.position.z+2.2)<.05) o.visible=false; }); }catch(e){}
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSalut0=m0('Pour'), tDossard0=m0('dossard'), tCh0=[m0('un'),m0('neuf'),m0('deux'),m0('six')], tPetit0=m0('petit');
  const mq=(w,n=1)=>mot('01-question',w,n), tPetitQ=mq('petit');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tGauche=mr('gauche'), tR=[mr('un'),mr('deux'),mr('six'),mr('neuf')], tMille=mr('mille');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tGrandC=mc('grand'), tChC=[mc('quatre'),mc('zéro'),mc('neuf'),mc('un')];
  const finTitre=tSalut0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e';
  const lerp=(a,b,u)=>a+(b-a)*u, X=i=>228+i*200;

  function dessiner(T){ const c=tab.c; tab.effacer();
    departNa07(c);
    if(T>=com){ /* à toi : 4, 0, 9, 1 — le plus grand ? */
      ['4','0','9','1'].forEach((s,i)=>{ if(T>=tChC[i]) tuileNa07(c,X(i),470,170*zoom(T,tChC[i],.4),s,{coul:'#1c7ed6'}); });
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,180,64,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tGrandC) etiquetteME(c,`le plus grand${NBSP}?`,528,290,62,{z:zoom(T,tGrandC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    const ch=['1','9','2','6'], slot=[0,3,1,2], enR=T>=r;
    /* le dossard : vide, puis « 1 269 » à la réponse */
    if(T>=tDossard0) dossardNa07(c,528,235,440,enR&&T>=tMille?N('1 269'):'',{z:zoom(T,tDossard0,.45),lueur:enR&&T>=tMille?1:0});
    ch.forEach((s,i)=>{ if(T<tCh0[i]) return; const ti=tR[slot[i]], u=enR?entreE(T,ti,ti+.6):0;
      tuileNa07(c,lerp(X(i),X(slot[i]),u),570-Math.sin(u*Math.PI)*30,150*zoom(T,tCh0[i],.4),s,{lueur:(enR&&u>0&&u<1)||(!enR&&T<q&&T<tCh0[i]+.8)?1:0}); });
    if(T<q){ if(T>=tPetit0) etiquetteME(c,'le plus petit',528,415,56,{z:zoom(T,tPetit0,.45),coul:ROSE,lueur:1}); }
    else if(!enR){ if(T>=tPetitQ) etiquetteME(c,`le plus petit${NBSP}?`,528,415,56,{z:zoom(T,tPetitQ,.45),coul:ROSE,lueur:1}); }
    else if(T>=tGauche&&T<tMille) etiquetteME(c,'le plus petit chiffre à gauche',528,415,46,{z:zoom(T,tGauche,.45),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel est le plus petit'),qd('nombre avec un, neuf,'),qd(`deux et six${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('Pour le plus petit,'),rd('je mets le plus petit'),rd(`chiffre à gauche${NBSP}:`),phraseE('1, 2, 6, 9.',tR)]; rd.saute(4);
  rep.push(phraseE(N('1 269')+NBSP+'!',[tMille]));

  poserMiniature(outils,q-.3,'Le plus petit&nbsp;?',ardoiseMini([['1 9 2 6','#ffd43b'],['plus petit ?']]));
  return { clips,FIN,titre:'Le dossard mystère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[N('1 269'),tq('A'),tq('soixante-neuf')],[N('9 621'),tq('B'),tq('un',2)],[N('1 296'),tq('C'),tq('quatre-vingt-seize')]],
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
      else if(T<com){ T>=tMille?g.fier():g.montre(); }
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
