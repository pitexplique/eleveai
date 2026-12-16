/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 04 : « Les kits de basket » (micro entier_diviseurs_communs), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-diviseurs-communs-short.json.
   12 ballons, 16 chasubles, des kits tous pareils. Q : combien de kits, au plus ? A 4, B 2, C 8 → A.
   Réponse : 12 : 1, 2, 3, 4, 6, 12 ; 16 : 1, 2, 4, 8, 16 ; communs 1, 2, 4 entourés dans les deux listes ; 4 kits de 3 ballons et 4 chasubles ;
   ✗ B possible, mais pas le plus ; ✗ C 8 ne divise pas 12. À toi : 18 ballons, 24 chasubles. Dessins propres à l'épisode (suffixe EF04). Ceinture blanche.
   ============================================================ */

/* Une LISTE « 12 : 1, 2, 3 … » dans un carton : items = [[t, 'texte', tRond?], …] ; un nombre dont tRond est passé est entouré */
function listeEF04(c,T,t0,pref,items,x,y,taille,{maxW=1000,coul='#212529',coulRond='#2b8a3e',fond='#fff9db'}={}){ if(T<t0) return; c.save();
  const txt=[pref+'  ',...items.map((it,i)=>it[1]+(i<items.length-1?(it[2]!=null?'  ,  ':',  '):''))];
  c.font=`800 ${taille}px "Segoe UI"`; let ws=txt.map(s=>c.measureText(s).width), W=ws.reduce((a,b)=>a+b,0);
  const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=txt.map(s=>c.measureText(s).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.5; c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  txt.forEach((s,i)=>{ const it=i?items[i-1]:null;
    if(!i){ c.fillStyle='#1c7ed6'; c.fillText(s,xx,y+taille*.04); }
    else if(T>=it[0]){ c.fillStyle=coul; c.fillText(s,xx,y+taille*.04);
      if(it[2]!=null&&T>=it[2]){ const wn=c.measureText(it[1]).width; c.strokeStyle=coulRond; c.lineWidth=5; c.beginPath(); c.ellipse(xx+wn/2,y+taille*.02,wn/2+taille*.22,taille*.6,0,0,7); c.stroke(); } }
    xx+=ws[i]; }); c.restore(); }
/* Le terrain de basket */
function terrainEF04(c){ c.fillStyle='#e3c08d'; c.fillRect(-200,-200,1456,900); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=6;
  c.beginPath(); c.arc(528,760,240,Math.PI,2*Math.PI); c.stroke(); c.beginPath(); c.moveTo(-40,700); c.lineTo(1100,700); c.stroke();
  c.fillStyle='#d1a76a'; for(let x=-40;x<1100;x+=88){ c.fillRect(x,0,3,720); } }
/* Un BALLON de basket, (x, y) = le centre, r = rayon */
function ballonEF04(c,x,y,r){ c.save(); c.fillStyle='#f76707'; c.strokeStyle='#5c2d12'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-r,y); c.lineTo(x+r,y); c.moveTo(x,y-r); c.lineTo(x,y+r); c.stroke();
  c.beginPath(); c.arc(x-r*1.3,y,r*.95,-.75,.75); c.stroke(); c.beginPath(); c.arc(x+r*1.3,y,r*.95,Math.PI-.75,Math.PI+.75); c.stroke(); c.restore(); }
/* Une CHASUBLE (dossard), (x, y) = le centre, h = hauteur */
function chasubleEF04(c,x,y,h,coul='#40c057'){ c.save(); c.translate(x,y); const s=h/60; c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-30); c.lineTo(-8,-30); c.quadraticCurveTo(0,-20,8,-30); c.lineTo(18,-30);
  c.lineTo(22,30); c.lineTo(-22,30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-12,0,24,6); c.restore(); }
/* Un tas : n objets en grille (cols colonnes), coin haut gauche (x, y), pas p */
function grilleEF04(c,n,cols,x,y,p,dessin){ for(let k=0;k<n;k++) dessin(x+(k%cols)*p,y+Math.floor(k/cols)*p); }

FILMS['diviseurs-communs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.27,'01-question':11.76,'01b-reponse':16.07,'02-commentaire':7.71,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJai0=m0("J'ai"), t120=m0('douze'), t160=m0('seize'), tKits0=m0('kits');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tDivs=mr('diviseurs'), tU=mr('un'), tD=mr('deux'), tQ=mr('quatre'), tGrand=mr('grand'), tQ4=mr('quatre',2), tKits=mr('kits'),
    tTrois=mr('trois'), tQ4c=mr('quatre',4), tChas=mr('chasubles'), tB=mr('B'), tEt=mr('Et');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t18C=mc('dix-huit'), t24C=mc('vingt-quatre'), tCombienC=mc('combien'), tRepondsC=mc('Réponds');
  const finTitre=tJai0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const XG=528, CH=['#40c057','#fab005','#4dabf7','#e64980'];
  const ballons=(n,x,y,cols,p,r)=>grilleEF04(c0,n,cols,x,y,p,(a,b)=>ballonEF04(c0,a,b,r));
  let c0=null;

  function dessiner(T){ const c=tab.c; c0=c; tab.effacer(); terrainEF04(c);
    if(T>=com){ /* à toi : 18 ballons, 24 chasubles */
      if(T>=t18C){ ballons(18,90,250,6,62,24); etiquetteME(c,'18 ballons',250,170,50,{z:zoom(T,t18C,.45),coul:ORANGE}); }
      if(T>=t24C){ grilleEF04(c,24,6,600,250,64,(a,b)=>chasubleEF04(c,a,b,52,CH[Math.round(a+b)%4])); etiquetteME(c,'24 chasubles',760,170,50,{z:zoom(T,t24C,.45),coul:VERT}); }
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,XG,70,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tCombienC) etiquetteME(c,`combien de kits, au plus${NBSP}?`,XG,640,50,{z:zoom(T,tCombienC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    if(T<r){ /* l'accroche et la question : 12 ballons, 16 chasubles */
      if(T>=t120){ ballons(12,90,290,4,82,30); etiquetteME(c,'12 ballons',210,170,56,{z:zoom(T,t120,.45),coul:ORANGE}); }
      if(T>=t160){ grilleEF04(c,16,4,640,280,84,(a,b)=>chasubleEF04(c,a,b,64,CH[Math.round(a/84+b/84)%4])); etiquetteME(c,'16 chasubles',766,170,56,{z:zoom(T,t160,.45),coul:VERT}); }
      if(T<q){ if(T>=tKits0) etiquetteME(c,'des kits tous pareils',XG,650,50,{z:zoom(T,tKits0,.45),coul:BLEU}); }
      else if(T>=tCombienQ) etiquetteME(c,`combien de kits, au plus${NBSP}?`,XG,650,50,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : les deux listes, les communs entourés ; 4 kits de 3 ballons et 4 chasubles */
    listeEF04(c,T,tDivs,'12 :',[[tDivs,'1',tU],[tDivs,'2',tD],[tDivs,'3'],[tDivs,'4',tQ],[tDivs,'6'],[tDivs,'12']],XG,75,52);
    listeEF04(c,T,tDivs,'16 :',[[tDivs,'1',tU],[tDivs,'2',tD],[tDivs,'4',tQ],[tDivs,'8'],[tDivs,'16']],XG,168,52);
    if(T>=tQ4){ const n=Math.min(4,1+Math.floor((T-tQ4)/.25));
      for(let k=0;k<n;k++){ const x0=40+k*252; c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.roundRect(x0,232,226,178,18); c.fill();
        if(T>=tTrois) for(let i=0;i<3;i++) ballonEF04(c,x0+44+i*68,275,24);
        if(T>=tQ4c) for(let i=0;i<4;i++) chasubleEF04(c,x0+30+i*55,360,52,CH[i]); } }
    const lu=T>=tChas&&T<tB?1:0; if(T>=tKits) etiquetteME(c,'4 kits',155,470,42,{z:zoom(T,tKits,.45),coul:VERT,lueur:lu});
    if(T>=tTrois) etiquetteME(c,'3 ballons',384,470,42,{z:zoom(T,tTrois,.45),coul:ORANGE,lueur:lu});
    if(T>=tQ4c) etiquetteME(c,'4 chasubles',670,470,42,{z:zoom(T,tQ4c,.45),coul:BLEU,lueur:lu});
    if(T>=tB) etiquetteME(c,'✗ B : possible, mais pas le plus',XG,565,38,{z:zoom(T,tB,.45),coul:ROUGE});
    if(T>=tEt) etiquetteME(c,'✗ C : 8 ne divise pas 12',XG,645,38,{z:zoom(T,tEt,.45),coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de kits,'),qd(`au plus${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('communs : 1, 2, 4',[mr('communs'),mr('communs'),tU,tD,tQ]),phraseE(`4 kits${NBSP}!`,[tQ4,tKits])];

  poserMiniature(outils,q-.3,`Combien<br>de kits${NBSP}?`,ardoiseMini([['12 ballons','#ffd43b'],['16 chasubles']]));
  return { clips,FIN,titre:'Les kits de basket',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['2',tq('B'),tq('deux')],['8',tq('C'),tq('huit')]],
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
      else if(T<com){ (T>=tChas&&T<tB)?g.fier():g.montre(); }
      else if(T<f){ T<tRepondsC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
