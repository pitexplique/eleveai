/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 09 : « L'étoile de mer » (aire_perimetre_figure), ceinture JAUNE, 24/12/2026.
   Voix : manim/voix/6e-perimetre-figure-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo dessine le contour d'une étoile de mer : 5 branches, côtés de 3 cm ; il compte 5 × 3 = 15 cm… mais chaque branche a DEUX côtés.
   Question → C (5 × 2 = 10 côtés ; 10 × 3 = 30 cm). Ouf : l'étoile retourne dans l'eau. Commentaire : un panneau stop, 8 côtés de 25 cm.
   ⛔ Longueurs JUSTES : 50 px/cm (un côté de l'étoile 3 cm → 150 px), 6 px/cm (le panneau stop, côté 25 cm → 150 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Les 10 sommets d'une étoile à 5 branches (pointe en haut) : centre (cx, cy), rayons R (pointes) et r (creux) */
function smBEtoilePts(cx,cy,R,r){ const p=[]; for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, d=k%2?r:R; p.push([cx+d*Math.cos(a),cy+d*Math.sin(a)]); } return p; }
/* Une étoile de mer : corps orangé, petits points, deux yeux doux au centre */
function smBEtoileMer(c,pts,cx,cy,s=1){ c.save(); c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,236,153,.9)'; for(let k=0;k<10;k+=2){ const [x,y]=pts[k]; for(const v of [.35,.6]){ c.beginPath(); c.arc(cx+(x-cx)*v,cy+(y-cy)*v,7*s,0,7); c.fill(); } }
  for(const ex of [-18,18]){ c.fillStyle='#fff'; c.beginPath(); c.arc(cx+ex*s,cy-6*s,11*s,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(cx+ex*s+2*s,cy-5*s,5.5*s,0,7); c.fill(); }
  c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy+10*s,10*s,.2*Math.PI,.8*Math.PI); c.stroke(); c.restore(); }
/* Une ligne brisée tracée de u = 0 à 1 (fermée) */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* Un point de la ligne brisée fermée, à la part u du tour */
function smBSur(pts,u){ const P=[...pts,pts[0]]; let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*((u%1+1)%1);
  for(let k=1;k<P.length;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay); if(reste<=l){ const v=reste/l; return [ax+(bx-ax)*v,ay+(by-ay)*v]; } reste-=l; } return P[0]; }
/* Un petit trait de codage au milieu du segment */
function smBCode(c,[ax,ay],[bx,by],coul='#ffd43b'){ const mx=(ax+bx)/2, my=(ay+by)/2, l=Math.hypot(bx-ax,by-ay), ux=(bx-ax)/l, uy=(by-ay)/l;
  c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(mx-uy*15,my+ux*15); c.lineTo(mx+uy*15,my-ux*15); c.stroke(); c.restore(); }
/* Un panneau stop : octogone rouge, bord blanc, « STOP » ; centre (cx, cy), côté a */
function smBStop(c,cx,cy,a){ const R=a/(2*Math.sin(Math.PI/8)), p=[]; for(let k=0;k<8;k++){ const t=Math.PI/8+k*Math.PI/4; p.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]); }
  c.save(); c.fillStyle='#e03131'; c.strokeStyle='#f8f9fa'; c.lineWidth=12; c.lineJoin='round'; c.beginPath(); p.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.font=`900 ${a*.62}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('STOP',cx,cy+4); c.restore(); return p; }

FILMS['perimetre-figure']=function(outils){
  const DUR={'00-accroche':13.945,'01-douter':7.2,'02-question':17.365,'02b-reponse':9.01,'03-ouf':5.185,'04-commentaire':9.475,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dou,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(9)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  /* l'étoile : côté (pointe → creux) de 3 cm = 120 px, rayons R et r = R / 2 */
  const KE=50, cote=3*KE, R=cote/Math.sqrt(1.25-Math.cos(Math.PI/5)), rr=R/2, CX=528, CY=290, E=smBEtoilePts(CX,CY,R,rr);
  const KS=6;
  alVerifier(KE,[[Math.hypot(E[1][0]-E[0][0],E[1][1]-E[0][1]),3,'côté de l’étoile 3 cm']],'étoile'); alVerifier(KS,[[150,25,'stop 25 cm']],'stop');
  const lisse=u=>u*u*(3-2*u);
  /* le milieu d'un côté, poussé vers l'extérieur de d px */
  const normale=(i,d)=>{ const [ax,ay]=E[i],[bx,by]=E[(i+1)%10], mx=(ax+bx)/2, my=(ay+by)/2, l=Math.hypot(bx-ax,by-ay); let nx=(by-ay)/l, ny=-(bx-ax)/l; if(nx*(mx-CX)+ny*(my-CY)<0){ nx=-nx; ny=-ny; } return [mx+nx*d,my+ny*d]; };
  const dehors=(i,d)=>{ const [ax,ay]=E[i],[bx,by]=E[(i+1)%10], mx=(ax+bx)/2, my=(ay+by)/2, l=Math.hypot(mx-CX,my-CY); return [mx+(mx-CX)/l*d,my+(my-CY)/l*d]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un panneau stop, 8 côtés égaux de 25 cm */
      const p=smBStop(c,528,330,25*KS);
      if(T>=m4(8)) for(let k=0;k<8;k++) smBCode(c,p[k],p[(k+1)%8],JA);
      if(T>=m4(10)){ const [ax,ay]=p[5],[bx,by]=p[6]; etiqCraie(c,'25 cm',(ax+bx)/2,(ay+by)/2-48,54*alZ(T,m4(10)),JA,'rgba(0,0,0,0)'); }
      if(T>=m4(15)) etiqCraie(c,'périmètre : ? cm',760,600,58*alZ(T,m4(15)),AL_BLANC);
      tab.maj(); return; }
    if(T>=ouf){ /* ouf : l'étoile retourne dans l'eau */
      const u=lisse(borne01((T-m3(1))/Math.max(.4,m3(7)-m3(1)))), dy=u*210, dx=u*60;
      c.fillStyle='rgba(77,171,247,.55)'; c.fillRect(0,470,1200,400);
      c.strokeStyle='#d0ebff'; c.lineWidth=5; c.beginPath(); for(let x=0;x<=1200;x+=20) c.lineTo(x,470+Math.sin(x/40+T*3)*8); c.stroke();
      const P=E.map(([x,y])=>[x+dx,y+dy]); smBEtoileMer(c,P,CX+dx,CY+dy);
      etiqCraie(c,'30 cm ✓',528,70,64,OK);
      if(T>=m3(8)) etiqCraie(c,'merci !',890,300,60*alZ(T,m3(8)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finR&&T<ouf){ /* la réponse : 10 côtés, 10 × 3 = 30 cm */
      smBEtoileMer(c,E,CX,CY); smBPoly(c,E,1,TOUR,9);
      for(let i=0;i<10;i++){ smBCode(c,E[i],E[(i+1)%10],JA); const [x,y]=normale(i,64); etiqCraie(c,String(i+1),x,y,44*alZ(T,finR+i*.12),AL_BLANC,'rgba(0,0,0,0)'); }
      rsLigne(c,T,[{s:'10',t:mr(9)},{s:'×',t:mr(10)},{s:'3',t:mr(11)},{s:'=',t:mr(12)},{s:'30 cm',t:mr(12),coul:OK}],600,600,66);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le contour, 5 branches, 3 cm ; le faux calcul 5 × 3 ; le doigt qui suit le contour */
      smBEtoileMer(c,E,CX,CY);
      smBPoly(c,E,lisse(borne01((T-m0(10))/1.6)),TOUR,9);
      if(T>=m0(11)) for(let k=0;k<5;k++){ const [x,y]=E[2*k], l=Math.hypot(x-CX,y-CY); etiqCraie(c,String(k+1),x+(x-CX)/l*44,y+(y-CY)/l*44,42*alZ(T,m0(11)+k*.12),AL_BLANC); }
      if(T>=m0(17)){ for(let i=0;i<10;i++) smBCode(c,E[i],E[(i+1)%10],JA); }
      if(T>=m0(17)&&T<dou){ const x=CX+R+40, y=CY+50; etiqCraie(c,'3 cm',x,y,48*alZ(T,m0(17)),JA,'rgba(0,0,0,0)'); }
      /* « 5 fois » : Ti Margo ne compte qu'un côté par branche (celui qui descend de la pointe vers la droite) */
      if(T>=m0(19)&&T<dou) for(let k=0;k<5;k++) smBPoly(c,[E[2*k],E[2*k+1]],1,'#ffd43b',13,false);
      if(T>=m0(19)) rsLigne(c,T,[{s:'5',t:m0(19)},{s:'×',t:m0(20)},{s:'3',t:m0(21)},{s:'=',t:m0(22)},{s:'15 cm',t:m0(22),coul:T>=dou?RO:JA},{s:'?',t:T>=m1(11)?m1(11):1e9,coul:RO}],600,600,62);
      if(T>=dou){ /* le doigt suit le contour ; une branche : un côté pour monter, un pour descendre */
        const u=borne01((T-m1(4))/Math.max(.5,m1(18)-m1(4)));
        if(T>=m1(9)){ smBPoly(c,[E[9],E[0]],1,OK,13,false); smBPoly(c,[E[0],E[1]],1,'#ff6b6b',13,false); }
        if(T>=m1(4)&&u<1){ const [x,y]=smBSur(E,.95+u); c.fillStyle='#94d82d'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); c.stroke(); }
        if(T>=m1(15)) etiqCraie(c,'monter',CX-150,CY-R+10,46*alZ(T,m1(15)),OK);
        if(T>=m1(18)) etiqCraie(c,'descendre',CX+170,CY-R+10,46*alZ(T,m1(18)),'#ff6b6b'); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! J’ai trouvé'),a0('une étoile de mer !')),
    ...suiteDe(dou,60,62,[a0('Je dessine son contour :'),a0('5 branches,')],[a0('et chaque côté mesure'),a0('3 centimètres.')],[a0('5 fois 3 :'),a0('15 centimètres de tour !')]),
    ...suiteDe(q,60,62,[a1('Hum… je suis le contour'),a1('avec mon doigt :')],[a1('chaque branche a deux côtés,')],[a1('un pour monter,'),a1('un pour descendre !')])];
  qd('Question !');
  const phraseQ=[qd('Tous les côtés sont codés pareil.'),qd('Quel est le périmètre'),qd('de l’étoile ?')];
  const tq=k=>mq(k)-q;
  const choix=[['15 cm',tq(13),tq(14)],['18 cm',tq(16),tq(17)],['30 cm',tq(19),tq(20)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('5'); const rep=[dr('5 branches, 2 côtés chacune :'),dr('10 côtés.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('10 fois 3 :'),dr('30 centimètres.')]),
    ...suiteDe(com,60,62,[a3('Je remets mon étoile de mer'),a3('dans l’eau.')],[a3('Merci pour la leçon !')]),
    ...suiteDe(f,60,60,[a4('À toi : un panneau stop a 8 côtés'),a4('égaux de 25 centimètres.')],[a4('Quel est son périmètre ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['5 branches de 3 cm'],['le tour : ? cm','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Une étoile de mer :<br>quel tour ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'L’étoile de mer',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][2]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dou){ T<m0(19)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(16)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
