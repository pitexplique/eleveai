/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 02 : « Le crayon qui part de 2 » (aire_longueur_mesurer), ceinture BLANCHE, 23/12/2026.
   Voix : manim/voix/6e-longueur-mesurer-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo pose son crayon à la graduation 2, lit 15 au bout et croit qu'il mesure 15 cm. Question → A (15 − 2 = 13 cm).
   Ouf : il glisse le crayon jusqu'au zéro, il finit pile à 13. Commentaire : une plume de mouette de 4 à 21.
   ⛔ Règles JUSTES : 60 px/cm (crayon 13 cm → 780 px), 48 px/cm pour la plume (17 cm → 816 px), vrais millimètres.
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* La règle graduée en bois : X(v) = x0 + v × pas (v en cm) ; corps de a à b ; traits des mm, des demi-cm, des cm */
function smARegle(c,{x0,pas,a,b,y,h=90,fs=36,u=1}){ const X=v=>x0+v*pas; if(u<=0) return X;
  c.save(); c.globalAlpha=Math.min(1,u); const g=X(a), w=X(b)-g;
  c.fillStyle='#f4d58d'; c.strokeStyle='#a17a2c'; c.lineWidth=4; c.beginPath(); c.roundRect(g,y,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='#3b2a10'; c.lineCap='butt';
  for(let i=Math.ceil(a*10-1e-9);i<=Math.floor(b*10+1e-9);i++){ const xx=X(i/10); if(xx<g+3||xx>g+w-3) continue; const cm=i%10===0, demi=i%5===0;
    c.lineWidth=cm?4:(demi?3:2); c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+(cm?h*.44:(demi?h*.32:h*.2))); c.stroke(); }
  c.fillStyle='#3b2a10'; c.font=`800 ${fs}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='alphabetic';
  for(let v=Math.ceil(a);v<=Math.floor(b);v++){ const xx=X(v); if(xx-g<fs*.35||g+w-xx<fs*.35) continue; c.fillText(String(v),xx,y+h-10); }
  c.restore(); return X; }
/* Un crayon à papier jaune, couché, de x1 (le bout de la gomme) à x2 (la pointe) ; h = son épaisseur ; (y) = son milieu */
function smACrayon(c,x1,x2,y,h=44){ const L=x2-x1, xg=x1+L*.07, xb=x2-L*.11;
  c.fillStyle='#ffa8a8'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.roundRect(x1,y-h/2,xg-x1+4,h,[10,0,0,10]); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.fillRect(xg,y-h/2,L*.04,h); c.strokeRect(xg,y-h/2,L*.04,h);
  c.fillStyle='#fcc419'; c.strokeStyle='#a35f00'; c.beginPath(); c.rect(xg+L*.04,y-h/2,xb-xg-L*.04,h); c.fill(); c.stroke();
  c.strokeStyle='rgba(163,95,0,.6)'; c.lineWidth=2; for(const k of [-.18,.18]){ c.beginPath(); c.moveTo(xg+L*.04,y+k*h); c.lineTo(xb,y+k*h); c.stroke(); }
  c.fillStyle='#f4d58d'; c.strokeStyle='#a17a2c'; c.lineWidth=3; c.beginPath(); c.moveTo(xb,y-h/2); c.lineTo(x2-L*.025,y-h*.12); c.lineTo(x2-L*.025,y+h*.12); c.lineTo(xb,y+h/2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x2-L*.03,y-h*.15); c.lineTo(x2,y); c.lineTo(x2-L*.03,y+h*.15); c.closePath(); c.fill(); }
/* Une plume de mouette (blanche, bout gris), de x1 (le bout du tuyau) à x2 (la pointe) ; (y) = son axe */
function smAPlume(c,x1,x2,y,h=110){ const L=x2-x1;
  c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(x1+L*.12,y); c.quadraticCurveTo(x1+L*.4,y-h*.62,x2,y-h*.08); c.quadraticCurveTo(x1+L*.45,y+h*.48,x1+L*.12,y); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.moveTo(x1+L*.12,y); c.quadraticCurveTo(x1+L*.4,y-h*.62,x2,y-h*.08); c.quadraticCurveTo(x1+L*.45,y+h*.48,x1+L*.12,y); c.clip();
  c.fillStyle='#868e96'; c.fillRect(x2-L*.22,y-h,L*.22,h*2); c.strokeStyle='rgba(134,142,150,.6)'; c.lineWidth=2;
  for(let k=1;k<14;k++){ const xx=x1+L*(.15+k*.06); c.beginPath(); c.moveTo(xx,y); c.lineTo(xx+L*.05,y-h*.5); c.moveTo(xx,y); c.lineTo(xx+L*.05,y+h*.45); c.stroke(); } c.restore();
  c.strokeStyle='#e9ecef'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y+4); c.lineTo(x2-L*.04,y-h*.06); c.stroke(); }
/* Un trait de lecture en pointillé, de l'objet jusqu'à la règle */
function smALecture(c,x,y1,y2,coul=AL_TOTAL,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,8]);
  c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke(); c.setLineDash([]); c.restore(); }

FILMS['longueur-mesurer']=function(outils){
  const DUR={'00-accroche':12.745,'01-douter':5.38,'02-question':14.59,'02b-reponse':5.935,'03-ouf':5.65,'04-commentaire':11.48,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dou,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici) : le bureau et la plante étaient coupés par les bords ; réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);   /* plante petite, posée au pied du mur, à droite de la queue (relecture : la queue passait devant) */
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(10)-.08, finR=mr(6)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  const KC=60, KP=48, XR=78, YR=330;
  alVerifier(KC,[[(15-2)*KC,13,'crayon 13 cm']],'crayon'); alVerifier(KP,[[(21-4)*KP,17,'plume 17 cm']],'plume');

  /* Le cahier de sciences (en haut à droite) */
  function cahier(c,a=1){ c.save(); c.globalAlpha=a; c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(800,40,200,150,10); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(818,78,164,48,8); c.fill(); ecrire(c,'Sciences',900,103,34,'#1864ab');
    c.fillStyle='#1864ab'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(812,56+k*24,5,0,7); c.fill(); } c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : une plume de mouette de la graduation 4 à la graduation 21 */
      const X=smARegle(c,{x0:72-3*KP,pas:KP,a:2.6,b:22.8,y:YR,h:86,fs:30});
      smAPlume(c,X(4),X(21),235,120);
      if(T>=m4(10)){ smALecture(c,X(4),180,YR,JA,alAp(T,m4(10),.4)); etiqCraie(c,'4',X(4),470,64*alZ(T,m4(10)),JA); }
      if(T>=m4(16)){ smALecture(c,X(21),180,YR,OK,alAp(T,m4(16),.4)); etiqCraie(c,'21',X(21),470,64*alZ(T,m4(16)),OK); }
      if(T>=m4(17)) etiqCraie(c,'la plume : ? cm',650,575,70*alZ(T,m4(17)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le crayon posé à la graduation 2 ; Ti Margo lit 15 et croit 15 cm */
      cahier(c,alAp(T,finTitre,.5));
      const X=smARegle(c,{x0:XR,pas:KC,a:-.6,b:15.9,y:YR,h:90,fs:32,u:alAp(T,finTitre,.5)});
      smACrayon(c,X(2),X(15),262,46);
      if(T>=m0(14)){ smALecture(c,X(2),290,YR,JA,alAp(T,m0(14),.4)); etiqCraie(c,'2',X(2),470,64*alZ(T,m0(14)),JA); }
      if(T>=m0(19)){ smALecture(c,X(15),290,YR,JA,alAp(T,m0(19),.4)); etiqCraie(c,'15',X(15),470,64*alZ(T,m0(19)),JA); }
      if(T>=m0(22)){ const enDoute=T>=dou; c.font='800 76px "Segoe UI"'; const w=c.measureText('15 cm !').width;
        ecrire(c,'15 cm !',730,580,76*alZ(T,m0(22)),enDoute?RO:AL_BLANC); if(enDoute&&T>=m1(1)) alBarreTrait(c,T,m1(1),730,580,w+30); }
      if(T>=m1(7)){ c.strokeStyle=RO; c.lineWidth=7; c.beginPath(); c.arc(X(0),YR+62,22,0,7); c.stroke(); etiqCraie(c,'pas à zéro !',X(0)+150,180,54*alZ(T,m1(7)),RO); }
      if(T>=m1(11)){ c.strokeStyle=JA; c.lineWidth=7; c.beginPath(); c.arc(X(2),470,52,0,7); c.stroke(); } }
    if(T>=finR&&T<com){ /* la réponse au tableau, puis ouf : le crayon glisse jusqu'au zéro, il finit pile à 13 */
      const X=smARegle(c,{x0:XR,pas:KC,a:-.6,b:15.9,y:YR,h:90,fs:32});
      const g=T>=ouf?2*KC*borne01((T-m3(1))/Math.max(.3,m3(5)-m3(1))):0;
      smACrayon(c,X(2)-g,X(15)-g,262,46);
      if(T<ouf){ smALecture(c,X(2),290,YR,JA); smALecture(c,X(15),290,YR,JA);
        rsLigne(c,T,[{s:'15',t:mr(6)},{s:'−',t:mr(7)},{s:'2',t:mr(8)},{s:'=',t:mr(9)},{s:'13 cm',t:mr(9),coul:OK}],620,540,86);
        if(T>=mr(9)) rsCote(c,X(2),X(15),165,'',{u:alAp(T,mr(9),.4),coul:OK}); }
      else { if(T>=m3(5)) smALecture(c,X(0),290,YR,OK,alAp(T,m3(5),.3));
        if(T>=m3(10)){ smALecture(c,X(13),290,YR,OK,alAp(T,m3(10),.3)); etiqCraie(c,'13 ✓',X(13),480,72*alZ(T,m3(10)),OK); }
        if(T>=m3(11)) etiqCraie(c,'Ouf !',730,600,76*alZ(T,m3(11)),OK); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,56,a0('Salut ! Je mesure mon crayon'),a0('pour mon cahier de sciences !')),
    ...suiteDe(dou,60,62,[a0('Ma règle commence à 2.')],[a0('Mon crayon finit à 15.')],[a0('Il mesure 15 centimètres !')]),
    ...suiteDe(q,60,62,[a1('Hum… mon crayon'),a1('ne commence pas à zéro.')],[a1('Il commence à 2 !')])];
  qd('Question !');
  const phraseQ=[qd('Combien mesure vraiment'),qd('mon crayon ?')];
  const tq=k=>mq(k)-q;
  const choix=[['13 cm',tq(6),tq(7)],['15 cm',tq(9),tq(10)],['17 cm',tq(12),tq(13)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('De'); const rep=[dr('De 2 à 15 :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('15 − 2 :'),dr('13 centimètres.')]),
    ...suiteDe(com,60,62,[a3('Je glisse le crayon jusqu’au zéro :'),a3('il finit pile à 13.')],[a3('Ouf !')]),
    ...suiteDe(f,60,60,[a4('À toi : une plume de mouette'),a4('commence à la graduation 4,')],[a4('et finit à la graduation 21.'),a4('Combien mesure-t-elle ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['de 2 à 15'],['? cm','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Mon crayon<br>fait 15 cm ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le crayon qui part de 2',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) — la propriété CSS scale compense */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][0]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dou){ T<m0(22)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(19)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
