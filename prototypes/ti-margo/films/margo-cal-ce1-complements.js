/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 10 : « La course de cent mètres » (micro ce1_calcul_complements_100), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-complements-short.json.
   J'ai couru 82 m du 100 m. Combien encore ? Bonne réponse C (18) : 82 → 90, 8 ; 90 → 100, 10 ; 8 + 10 = 18.
   Commentaire : de 55 à 100. Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un bond (arc) sur une droite, de xa à xb, à la hauteur y ; u (0 → 1) le trace ; txt écrit au sommet */
function bondE_cp(c,xa,xb,y,h,u,coul,txt='',tz=1){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let s=0;s<=30*u;s++){ const v=s/30; c.lineTo(xa+(xb-xa)*v,y-h*Math.sin(Math.PI*v)); } c.stroke(); c.lineCap='butt';
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb-16,y-26); c.lineTo(xb+10,y-24); c.closePath(); c.fill(); }
  if(txt&&tz>0) rondNombreE(c,txt,(xa+xb)/2,y-h-8,40,{z:tz,coul}); }
/* Pastille à 3 chiffres : chiffres plus petits pour tenir dans le rond */
function rond3(c,txt,x,y,r,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(33,37,41,.75)'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  ecrire(c,txt,0,r*.06,r*.88,coul); c.restore(); }

/* La droite graduée (copie locale de droiteE) ; sans = les nombres qu'on n'écrit pas (ils colleraient à un voisin) */
function droiteE_cmp(c,x0,dx,y,n0,n1,{hi={},z=1,pas=1,taille=46,sans=[]}={}){ const X=n=>x0+(n-n0)*dx; if(z<=0) return X;
  c.globalAlpha=Math.min(1,z); c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(X(n0)-30,y); c.lineTo(X(n1)+30,y); c.stroke();
  for(let n=n0;n<=n1;n++){ c.beginPath(); c.moveTo(X(n),y-14); c.lineTo(X(n),y+14); c.stroke();
    if(((n-n0)%pas===0||n===n1||hi[n])&&!sans.includes(n)) ecrire(c,String(n),X(n),y+44,taille,hi[n]||CRAIE.blanc); }
  c.globalAlpha=1; return X; }

FILMS['complements']=function(outils){
  const DUR={'00-accroche':6.605,'01-question':12.145,'01b-reponse':11.16,'02-commentaire':7.79,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tCent0=m0('cent'), t82_0=m0('quatre-vingt-deux');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien'), tEncore=mq('encore');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), t82=mr('quatre-vingt-deux'), t90=mr('quatre-vingt-dix'), t8=mr('huit'),
    t90b=mr('quatre-vingt-dix',2), t100=mr('cent'), t10=mr('dix'), tH=mr('huit',2), tP=mr('plus'), t10b=mr('dix',2), t18=mr('dix-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t55=mc('cinquante-cinq'), tA=mc('à',2), t100c=mc('cent'), tManque=mc('manque'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tJe-.08;

  /* le stade : pelouse, piste rouge, la droite des mètres (80 → 100) dessous */
  const X=n=>128+(n-80)*40, PY=540;
  function stade(c,T){ c.fillStyle='#2b8a3e'; c.fillRect(0,0,1056,720); c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,130);
    c.fillStyle='#c0583a'; c.fillRect(0,400,1056,170); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4;
    for(const y of [400,457,514,570]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<8;k++) c.fillRect(X(100)-4+(k%2)*8,400+k*21,8,21);
    droiteE_cmp(c,X(80),40,630,80,100,{pas:10,taille:56,sans:[80],hi:{82:CRAIE.jaune,90:CRAIE.r1,100:CRAIE.ok}}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      if(T>=t55){ const Xc=droiteE_cmp(c,128,16,470,50,100,{pas:10,taille:54,sans:[50,60],hi:{55:CRAIE.jaune,100:CRAIE.ok},z:zoom(T,t55,.4)});
        rondNombreE(c,'55',Xc(55),360,48,{z:zoom(T,t55,.5)}); if(T>=t100c) rond3(c,'100',Xc(100),342,58,{z:zoom(T,t100c,.5),coul:CRAIE.ok});
        if(T>=tCombienC) bondE_cp(c,Xc(55),Xc(100),440,150,entreE(T,tCombienC,tCombienC+.6),CRAIE.jaune,'?',zoom(T,tCombienC+.6,.5)); }
      bandeauE(c,528,80,640,110,entreE(T,t55-.2,t55+.1));
      formuleM(c,T,528,80,['55','→','100',':','?'],[t55,tA,t100c,tManque,tCombienC],86,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }
    stade(c,T); const rep=T>=r;
    if(T>=tCent0){ drapeauE(c,X(100)+40,560,300); bandeauE(c,X(100)-10,190,210,84,entreE(T,tCent0-.2,tCent0+.1)); ecrire(c,'100 m',X(100)-10,190,62*zoom(T,tCent0,.4),CRAIE.ok); }
    if(T>=t82_0){ enfantE(c,X(82),520,1.1,{k:3,bras:rep&&T>=t18?1:0,T});
      bandeauE(c,X(82),220,190,84,entreE(T,t82_0-.2,t82_0+.1)); ecrire(c,'82 m',X(82),220,62*zoom(T,t82_0,.4),CRAIE.jaune); }
    if(rep){ bondE_cp(c,X(82),X(90),400,110,entreE(T,t82,t90),CRAIE.r1,'8',zoom(T,t8,.5));
      bondE_cp(c,X(90),X(100),400,140,entreE(T,t90b,t100),CRAIE.r0,'10',zoom(T,t10,.5)); }
    else if(T>=tQCombien) bondE_cp(c,X(82),X(100),400,150,entreE(T,tQCombien,tEncore+.3),CRAIE.jaune,'?',zoom(T,tEncore+.3,.5));
    if(T>=q){ bandeauE(c,528,70,620,104,1);
      if(!rep||T<tH) formuleM(c,T,528,70,['82','→','100',':','?'],[q+.1,q+.1,q+.1,q+.1,tQCombien],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      else formuleM(c,T,528,70,['8','+','10','=','18'],[tH,tP,t10b,t18,t18],86,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de mètres encore ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];

  poserMiniature(outils,q+1.6,'82 m,<br>encore<br>combien ?',ardoiseMini([['82 → 100','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'La course de cent mètres',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['28',tq('A'),tq('vingt-huit')],['8',tq('B'),tq('huit')],['18',tq('C'),tq('dix-huit')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[phraseE('8 + 10 = 18',[tH,tP,t10b,t18,t18])],suite:[] },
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
      else if(T<com){ T>=t18?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
