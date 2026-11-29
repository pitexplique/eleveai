/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 12 : « Les doigts du cours de danse » (micro ce1_calcul_multiplier_10), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-fois-10-short.json.
   Nous sommes 12, chacun lève ses 10 doigts. Combien de doigts ? Bonne réponse B (120) : dans le tableau c d u,
   la dizaine devient une centaine, les 2 unités deviennent 2 dizaines : 12 × 10 = 120. Commentaire : 37 × 10. Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Le tableau « c d u » : x = le milieu de la colonne d ; cw = la largeur d'une colonne ; yH = la ligne des titres ; h = la hauteur sous les titres */
function tableCduE_10(c,x,yH,cw,h,{lu={}}={}){ const K=['c','d','u'], CO=[CRAIE.r2,CRAIE.r1,CRAIE.r0];
  K.forEach((k,i)=>{ const cx=x+(i-1)*cw, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.35*l})`; c.fillRect(cx-cw/2+4,yH-cw*.32,cw-8,h+cw*.32); }
    ecrire(c,k,cx,yH,cw*.42,CO[i]); });
  c.strokeStyle='rgba(248,249,250,.75)'; c.lineWidth=4; c.beginPath();
  c.moveTo(x-1.5*cw,yH+cw*.3); c.lineTo(x+1.5*cw,yH+cw*.3);
  for(let i=0;i<=3;i++){ c.moveTo(x-1.5*cw+i*cw,yH-cw*.35); c.lineTo(x-1.5*cw+i*cw,yH+h); } c.stroke(); }
/* Un chiffre qui saute d'une colonne à la suivante (de x0 à x1) entre t0 et t1 ; visible dès tApp */
function chiffreSautE_10(c,T,ch,x0,x1,y,t0,t1,taille,coul,tApp=-1){ if(T<tApp) return; const u=douxE(entreE(T,t0,t1));
  ecrire(c,ch,x0+(x1-x0)*u,y-taille*.9*Math.sin(Math.PI*u),taille*(tApp>=0?zoom(T,tApp,.4):1),coul); }
/* Une flèche courbe d'une colonne à la voisine (de xa à xb), au-dessus de y ; u (0 → 1) la trace */
function flecheColE_10(c,xa,xb,y,u,coul){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  for(let s=0;s<=24*u;s++){ const v=s/24; c.lineTo(xa+(xb-xa)*v,y-60*Math.sin(Math.PI*v)); } c.stroke(); c.lineCap='butt';
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y); c.lineTo(xb+16*Math.sign(xa-xb),y-22); c.lineTo(xb+20*Math.sign(xa-xb),y+8); c.closePath(); c.fill(); } }

FILMS['fois-10']=function(outils){
  const DUR={'00-accroche':6.65,'01-question':11.37,'01b-reponse':10.275,'02-commentaire':6.505,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  { const st=document.createElement('style'); st.textContent='#titre{font-size:56px !important;}'; document.head.append(st); } /* « Les doigts du cours de danse » sur une ligne */
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tDanse=m0('danse'), t12_0=m0('douze'), tChacun=m0('Chacun'), tLeve=m0('lève'), t10_0=m0('dix');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), t12=mr('Douze'), tFois=mr('fois'), t10=mr('dix'), tDizaine=mr('dizaine'), tDevient=mr('devient'), tCentaine=mr('centaine'),
    tDeux=mr('deux'), tDeviennent=mr('deviennent'), tDeux2=mr('deux',2), tDizaines=mr('dizaines'), tCent=mr('Cent'), tVingt=mr('vingt');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t37=mc('trente-sept'), tFoisC=mc('fois'), t10C=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;

  /* le cours de danse : 12 enfants en deux rangées, les mains levées */
  function danse(c,T){ c.fillStyle='#5f3dc4'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,420,1056,300);
    c.strokeStyle='rgba(138,90,43,.4)'; c.lineWidth=3; for(let x=0;x<1056;x+=110){ c.beginPath(); c.moveTo(x,420); c.lineTo(x-60,720); c.stroke(); }
    for(let k=0;k<12;k++){ const row=k<6?0:1, i=k%6, x=110+i*167+(row?40:0), y=row?690:430, t=tDanse+k*.06; if(T<t) continue;
      const lu=(k===0&&T>=tChacun&&T<q)?.9:(T>=r&&T>=t12&&T<tFois+.6?.5:0);
      enfantE(c,x,y,1.0,{k,bras:T>=tLeve?Math.min(1,(T-tLeve)/.4):0,T,lueur:lu}); }
    if(T>=q) return; /* pendant la question, la formule « 12 × 10 = ? » remplace les deux étiquettes */
    if(T>=t12_0){ bandeauE(c,350,70,220,104,entreE(T,t12_0-.2,t12_0+.1)); ecrire(c,'12',350,70,86*zoom(T,t12_0,.4),CRAIE.blanc); }
    if(T>=t10_0){ bandeauE(c,700,70,380,104,entreE(T,t10_0-.2,t10_0+.1)); ecrire(c,'10 doigts',700,70,62*zoom(T,t10_0,.4),CRAIE.jaune); } }

  /* la réponse : le tableau c d u */
  const TX=528, CW=200, TY=230, DY=430;
  function tableau(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    tableCduE_10(c,TX,TY,CW,320,{lu:{c:T>=tCentaine&&T<tDeux?.8:0,d:T>=tDizaines&&T<tCent?.8:0}});
    const X={c:TX-CW,d:TX,u:TX+CW};
    flecheColE_10(c,X.d,X.c,DY-100,entreE(T,tDizaine,tDevient+.3),CRAIE.r2);
    flecheColE_10(c,X.u,X.d,DY-100,entreE(T,tDeux,tDeviennent+.3),CRAIE.r1);
    chiffreSautE_10(c,T,'1',X.d,X.c,DY,tDevient,tCentaine+.2,130,T>=tCentaine?CRAIE.r2:CRAIE.blanc);
    chiffreSautE_10(c,T,'2',X.u,X.d,DY,tDeviennent,tDizaines+.2,130,T>=tDizaines?CRAIE.r1:CRAIE.blanc);
    if(T>=tVingt) ecrire(c,'0',X.u,DY,130*zoom(T,tVingt,.4),CRAIE.ok);
    bandeauE(c,528,80,640,110,1);
    formuleM(c,T,528,80,['12','×','10','=',T>=tVingt?'120':'?'],[t12,tFois,t10,t10,T>=tVingt?tCent:t10],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,T>=tVingt?CRAIE.ok:CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      if(T>=t37){ tableCduE_10(c,TX,TY,CW,320); ecrire(c,'3',TX,DY,130*zoom(T,t37,.4),CRAIE.blanc); ecrire(c,'7',TX+CW,DY,130*zoom(T,t37+.1,.4),CRAIE.blanc); }
      bandeauE(c,528,80,640,110,entreE(T,t37-.2,t37+.1));
      formuleM(c,T,528,80,['37','×','10','=','?'],[t37,tFoisC,t10C,t10C+.4,t10C+.4],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }
    if(T>=r&&T>=t12){ tableau(c,T); tab.maj(); return; }
    danse(c,T);
    if(T>=q){ bandeauE(c,528,70,600,104,1); formuleM(c,T,528,70,['12','×','10','=','?'],[q+.1,q+.1,q+.1,q+.1,tQCombien],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de doigts ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];

  poserMiniature(outils,q+1.6,'12 enfants,<br>10 doigts<br>chacun !',ardoiseMini([['12 × 10','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les doigts du cours de danse',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['22',tq('A'),tq('vingt-deux')],['120',tq('B'),tq('vingt')],['102',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('12 × 10 = 120',[t12,tFois,t10,tCent,tCent])],suite:[] },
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
      else if(T<com){ T>=tCent?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
