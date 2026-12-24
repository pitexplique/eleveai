/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 65 : « Les sièges du cinéma » (micro gs_rang_bande_20), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 65. Voix : manim/voix/margo-gs-bande-20-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans une salle de cinéma vue de face (on regarde les sièges, la cabine de projection est au fond, en haut).
   Lola, ouvreuse (veste bordeaux, calot, lampe de poche toujours tenue à hauteur de la hanche, jamais près de son visage ; ses bras partent des épaules).
   Chaque siège porte une plaque (bleu nuit, bord doré) posée sur le haut du dossier. ⛔ Un chiffre n'apparaît QUE quand la voix le dit :
   à l'accroche les plaques sont vides ; en 01 chaque numéro de 11 à 20 arrive à son mot (la lampe de Lola passe de siège en siège, le faisceau
   est dessiné SOUS les plaques : il ne teinte jamais un numéro) ; en 02 le 1 puis le 4 de « 14 » brillent aux mots « un », « quatre » (idem 16).
   Q1 : sièges 14, 15, (vide), 17, 18 ; la plaque est tombée par terre, face cachée ; trois cartes pendues A 6, B 16, C 18 (chiffre à son mot) → B ;
        Lola va la ramasser, la retourne au mot « seize » et la recolle sur le siège vide.
   Q2 : Ti Margo tient son billet (« 19 » au mot dix-neuf) ; trois grands sièges A rouge 9, B bleu 20, C vert 19 (les numéros arrivent au mot « chiffres ») → C ;
        puis on voit Ti Margo assis sur le siège vert, la salle s'éteint, la cabine s'allume : le film commence.
   05 : la rangée de 11 à 20, Ti Margo pouce levé.  Ceinture jaune (« pour aller plus loin »). Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! ».
   ============================================================ */
FILMS['bande-20']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.605,'01-lire':14.15,'02-ecrire':14.61,'03-question':18.27,'03b-reponse':14.205,'04-question':19.555,'04b-reponse':16.725,'05-appris':11.03,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-lire':1.4,'02-ecrire':1.4,'03-question':10.4,'03b-reponse':1.8,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const NOMS=['onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt'];
  const m0=m('00-accroche'), tLola0=m0('Lola'), tOuv0=m0('ouvreuse'), tAide0=m0('aide'), tSie0=m0('siège'), tSie0b=m0('siège',2), tNum0=m0('numéro'), tNomb0=m0('nombres');
  const m1=m('01-lire'), tRang1=m1('rangée'), t1=NOMS.map(w=>m1(w)), tPla1=m1('place'), tSui1=m1('suivant'), tApr1=m1('après');
  const m2=m('02-ecrire'), tQua2=m2('quatorze'), tUn2a=m2('un'), tQuat2=m2('quatre'), tSei2=m2('seize'), tUn2b=m2('un',2), tSix2=m2('six'), tOnze2=m2('onze'), tDn2=m2('dix-neuf'), tUn2c=m2('un',3);
  const mq=m('03-question'), tTomQ=mq('tombé'), tSieQ=mq('siège'), tEntQ=mq('entre'), tQuiQ=mq('quinze'), tDsQ=mq('dix-sept'), tSieQb=mq('siège',2), tRanQ=mq('rangée'), cq1=[mq('six'),mq('seize'),mq('dix-huit')];
  const mr=m('03b-reponse'), tQuiR=mr('quinze'), tSeiR=mr('seize'), tDsR=mr('dix-sept'), tSieR=mr('siège'), tVidR=mr('vide'), tSeiR2=mr('seize',2), tSixR=mr('six'), tManR=mr('manque'), tUnR=mr('un',2), tDhR=mr('dix-huit'), tDsR2=mr('dix-sept',2);
  const mq2=m('04-question'), tBilQ=mq2('billet'), tDnQ=mq2('dix-neuf'), tDnQb=mq2('dix-neuf',2), tSieQ2=mq2('siège'), tChiQ=mq2('chiffres'), cq2=[mq2('rouge'),mq2('bleu'),mq2('vert')];
  const ms=m('04b-reponse'), tDnS=ms('dix-neuf'), tUnS=ms('un'), tNeufS=ms('neuf'), tVerS=ms('vert'), tRouS=ms('rouge'), tNeufS2=ms('neuf',2), tBleS=ms('bleu'), tVinS=ms('vingt'), tChut=ms('chut'), tFilm=ms('film'), tCom=ms('commence');
  const mA=m('05-appris'), tOnzeA=mA('onze'), tVinA=mA('vingt'), tPlaA=mA('place'), tOnzeA2=mA('onze',2), tDnA=mA('dix-neuf'), tUnA=mA('un'), tApresA=mA("d'après");
  const finTitre=tLola0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, cl01=v=>Math.min(1,Math.max(0,v));
  const CUT2=tChut-.45;   /* la dernière image de la réponse 2 : Ti Margo assis sur le siège vert (la carte s'en va) */

  /* ---------- les outils de dessin (suffixe B) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* piste : [[t, v1, v2…], …] → les valeurs à l'instant T (doux entre deux étapes) */
  const piste=(T,P)=>{ if(T<=P[0][0]) return P[0].slice(1); for(let i=1;i<P.length;i++) if(T<P[i][0]){ const u=douxE((T-P[i-1][0])/(P[i][0]-P[i-1][0])); return P[i].slice(1).map((v,k)=>mel(P[i-1][k+1],v,u)); } return P[P.length-1].slice(1); };
  /* un coude ou un genou : de A vers B, deux segments L1, L2 ; side = +1 il part vers la droite de l'écran, -1 vers la gauche */
  function ikB(ax,ay,bx,by,L1,L2,side){ const dx=bx-ax, dy=by-ay, d=Math.hypot(dx,dy)||1, dd=Math.max(Math.abs(L1-L2)+1,Math.min(L1+L2-1,d)), a=Math.atan2(dy,dx), cA=Math.acos(Math.max(-1,Math.min(1,(L1*L1+dd*dd-L2*L2)/(2*L1*dd))));
    const E=[a+cA,a-cA].map(e=>[ax+Math.cos(e)*L1,ay+Math.sin(e)*L1]).sort((p,q)=>side*(q[0]-p[0])||q[1]-p[1]); return [E[0],[ax+dx*dd/d,ay+dy*dd/d]]; }

  /* ---------- les chiffres : chacun à sa place, chacun peut briller (dl = [l du 1er, l du 2e]) ---------- */
  function chiffresB(c,n,fs,{coul='#fff',vif='#ffd43b',dl=[],dx=0}={}){ const s=String(n); c.save(); c.font=`900 ${Math.round(fs)}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='alphabetic';
    const W=[...s].map(ch=>c.measureText(ch).width), kern=-.03*fs, tot=W.reduce((a,b)=>a+b,0)+kern*(s.length-1), M=c.measureText(s), y=(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2;
    let x=-tot/2+dx; [...s].forEach((ch,i)=>{ const L=Math.min(1,dl[i]||0), k=1+.14*L; c.save(); c.translate(x+W[i]/2,y-fs*.36); c.scale(k,k); c.translate(0,fs*.36);
      c.fillStyle=coul; c.fillText(ch,-W[i]/2,0); if(L>.02){ c.globalAlpha=L; c.shadowColor='#ff9f1c'; c.shadowBlur=28; c.fillStyle=vif; c.fillText(ch,-W[i]/2,0); c.shadowBlur=0; c.fillText(ch,-W[i]/2,0); } c.restore(); x+=W[i]+kern; }); c.restore(); }
  /* le « 1 » en pointillés (celui qui manque devant 6) */
  function fantomeB(c,x,y,fs,a){ if(a<=.02) return; c.save(); c.globalAlpha=a; c.font=`900 ${Math.round(fs)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='alphabetic'; const M=c.measureText('1'); c.setLineDash([10,7]); c.lineWidth=5; c.strokeStyle='#ffd43b'; c.strokeText('1',x,y+(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2); c.restore(); }

  /* ---------- une plaque de siège (bleu nuit, bord doré) ; vide = le support sans plaque ; dos = la plaque vue de dos (grise, deux vis) ---------- */
  const PL_F='#1d2b53', PL_OR='#e0b23c', PL_ORB='#7a5a00';
  function plaqueB(c,cx,cy,pw,ph,{n=null,dz=1,l=0,dl=[],vide=false,dos=false,sx=1,a=0,dx=0}={}){ c.save(); c.translate(cx,cy); c.rotate(a);
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.roundRect(-pw*Math.abs(sx)/2-8,-ph/2-8,pw*Math.abs(sx)+16,ph+16,14); c.stroke(); c.restore(); }
    c.scale(Math.max(.02,Math.abs(sx)),1);
    if(vide){ forme(c,'#2b2d31','#111',4,boite(-pw/2,-ph/2,pw,ph,10)); c.setLineDash([12,9]); forme(c,null,PL_OR,4,boite(-pw/2+9,-ph/2+9,pw-18,ph-18,6)); c.setLineDash([]); for(const g of [-1,1]) forme(c,'#868e96','#111',2,ell(g*pw*.36,0,5)); c.restore(); return; }
    forme(c,dos?'#adb5bd':PL_OR,dos?'#495057':PL_ORB,4,boite(-pw/2,-ph/2,pw,ph,12));
    forme(c,dos?'#868e96':PL_F,dos?'#495057':'#0d1530',3,boite(-pw/2+7,-ph/2+7,pw-14,ph-14,8));
    if(dos){ for(const g of [-1,1]) forme(c,'#dee2e6','#343a40',2,ell(g*pw*.3,0,6)); c.strokeStyle='#6c757d'; c.lineWidth=3; c.beginPath(); c.moveTo(-pw*.16,0); c.lineTo(pw*.16,0); c.stroke(); }
    else if(n!==null&&dz>0){ c.save(); c.scale(Math.min(1.25,dz),Math.min(1.25,dz)); chiffresB(c,n,ph*.72,{dl,dx}); c.restore(); }
    c.restore(); }
  /* la taille de la plaque d'un siège de largeur w */
  const dimP=w=>{ const pw=Math.min(.88*w,200); return [pw,pw*.62]; };

  /* ---------- un siège de cinéma vu de face : (x, yb) = le milieu du pied, posé sur la marche ; renvoie le haut du dossier et le centre de sa plaque ---------- */
  const ROUGE=['#c92a2a','#e03131','#6e0d0d'], QC={rouge:['#e03131','#ff6b6b','#8f1111'],bleu:['#1c7ed6','#4dabf7','#0b3f7a'],vert:['#2f9e44','#51cf66','#1b5e20']};
  const geoS=(x,yb,w)=>{ const yc=yb-.2*w-.34*w, yt=yc-.95*w+.06*w, [pw,ph]=dimP(w); return {yc,yt,px:x,py:yt-7-ph/2,pw,ph}; };
  function siegeB(c,x,yb,w,C=ROUGE,{l=0}={}){ const {yc,yt,py,ph}=geoS(x,yb,w), hb=.2*w, hc=.34*w;
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(x-w/2-8,yt-8,w+16,yb-yt+16,22); c.stroke(); c.restore(); }
    forme(c,'#343a40','#111',4,d=>{ d.moveTo(x-.2*w,yb-hb); d.lineTo(x+.2*w,yb-hb); d.lineTo(x+.28*w,yb); d.lineTo(x-.28*w,yb); d.closePath(); });
    /* le support de la plaque : deux petites tiges dorées */
    c.strokeStyle=PL_ORB; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*.2*w,yt+4); c.lineTo(x+g*.2*w,py+ph/2-4); c.stroke(); }
    forme(c,C[0],C[2],5,boite(x-.42*w,yt,.84*w,yc-yt+.08*w,.16*w));
    c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=4; for(const u of [-.14,.14]){ c.beginPath(); c.moveTo(x+u*w,yt+.14*w); c.lineTo(x+u*w,yc-.04*w); c.stroke(); }
    forme(c,'rgba(255,255,255,.16)',null,0,boite(x-.34*w,yt+.07*w,.16*w,.46*w,.07*w));
    for(const g of [-1,1]) forme(c,'#2b2d31','#0b0b0c',4,boite(g>0?x+.38*w:x-.5*w,yc-.3*w,.12*w,.3*w+hc+.02*w,.05*w));
    forme(c,C[1],C[2],5,boite(x-.4*w,yc,.8*w,hc,.1*w)); forme(c,'rgba(255,255,255,.18)',null,0,boite(x-.32*w,yc+.05*w,.64*w,.07*w,.03*w)); }

  /* ---------- Lola, ouvreuse, vue de face : pieds en (x, y), échelle s (s = 1 → 460 px de haut) ----------
     k = accroupie (0 → 1), pas = la phase de la marche (null = debout), hd / hg = la main à droite / à gauche de l'écran (pixels),
     lampe = {cote : -1 gauche, +1 droite de l'écran, a : la direction du faisceau, on}, coucou = la main droite salue (par l'extérieur), tenu(c) = ce qu'elle tient (dessiné sous ses bras). */
  const PEAU_L='#c68642', PEAU_LB='#6b3d1a', VESTE='#a61e4d', VESTE_B='#5c0f2a', OR='#f2c14e', OR_B='#9c6b00';
  function corpsL(o){ const {x,y,s=1,k=0,pas=null,T=0}=o, marche=pas!==null, bob=marche?-7*Math.abs(Math.cos(pas)):1.4*Math.sin(T*2.1), hip=-205+118*k+bob; return {P:(u,v)=>[x+u*s,y+v*s],hip,dy:hip+205,marche}; }
  function mainL(o,g){ const {s=1}=o, {P,dy}=corpsL(o), Sh=P(g*48,-332+dy), H=(g>0?o.hd:o.hg)||P(g*62,-196+dy); return ikB(Sh[0],Sh[1],H[0],H[1],82*s,78*s,g).concat([Sh]); }
  /* le bout de la lampe (d'où part le faisceau) */
  function lentilleL(o){ if(!o.lampe) return null; const [,Hh]=mainL(o,o.lampe.cote), s=o.s||1, a=o.lampe.a; return [Hh[0]+Math.cos(a)*46*s,Hh[1]+Math.sin(a)*46*s]; }
  function lolaB(c,o){ const {s=1,k=0,pas=null,lampe=null,tenu=null}=o, {P,hip,dy,marche}=corpsL(o), sn=marche?Math.sin(pas):0;
    c.save(); c.lineJoin='round';
    /* les jambes (pantalon noir), les chaussures */
    for(const g of [-1,1]){ const lift=marche?Math.max(0,g*sn)*26:0, H0=P(g*22,hip), A=P(g*(26+24*k),-18-lift), [Kn,An]=ikB(H0[0],H0[1],A[0],A[1],100*s,98*s,g);
      c.lineCap='round'; for(const [col,w] of [['#0b0c0e',36],['#2b3036',28]]){ c.strokeStyle=col; c.lineWidth=w*s; c.beginPath(); c.moveTo(...H0); c.lineTo(...Kn); c.lineTo(...An); c.stroke(); }
      forme(c,'#16181b','#000',3,ell(An[0]+g*7*s,An[1]+9*s,25*s,12*s)); forme(c,'rgba(255,255,255,.25)',null,0,ell(An[0]+g*7*s-6*s,An[1]+5*s,9*s,3*s)); }
    /* la veste bordeaux, la chemise blanche, le nœud, les boutons dorés, le badge */
    forme(c,VESTE,VESTE_B,4*s,d=>{ d.moveTo(...P(-44,-346+dy)); d.quadraticCurveTo(...P(-60,-342+dy),...P(-60,-318+dy)); d.lineTo(...P(-57,hip+22)); d.lineTo(...P(57,hip+22)); d.lineTo(...P(60,-318+dy)); d.quadraticCurveTo(...P(60,-342+dy),...P(44,-346+dy)); d.closePath(); });
    forme(c,'#fff','#ced4da',2*s,d=>{ d.moveTo(...P(-21,-346+dy)); d.lineTo(...P(0,-288+dy)); d.lineTo(...P(21,-346+dy)); d.closePath(); });
    forme(c,'#212529',null,0,d=>{ d.moveTo(...P(0,-334+dy)); d.lineTo(...P(-15,-343+dy)); d.lineTo(...P(-15,-325+dy)); d.closePath(); d.moveTo(...P(0,-334+dy)); d.lineTo(...P(15,-343+dy)); d.lineTo(...P(15,-325+dy)); d.closePath(); });
    for(const v of [-268,-236,-204]) forme(c,OR,OR_B,2*s,ell(...P(0,v+dy),5.5*s));
    forme(c,OR,OR_B,2*s,boite(...P(20,-306+dy),26*s,13*s,3*s)); c.strokeStyle=OR; c.lineWidth=4*s; c.beginPath(); c.moveTo(...P(-56,hip+12)); c.lineTo(...P(56,hip+12)); c.stroke();
    /* la tête : cou, chignon, oreilles, visage, frange, calot */
    const [hx,hy]=P(0,-398+dy), r=40*s;
    forme(c,PEAU_L,PEAU_LB,3*s,boite(...P(-9,-364+dy),18*s,22*s,4*s));
    forme(c,'#1a1110',null,0,ell(...P(0,-443+dy),24*s,19*s));
    for(const g of [-1,1]){ forme(c,PEAU_L,PEAU_LB,2.5*s,ell(...P(g*40,-396+dy),7*s,10*s)); forme(c,OR,OR_B,1.5*s,ell(...P(g*41,-383+dy),3.5*s)); }
    forme(c,PEAU_L,PEAU_LB,3*s,ell(hx,hy,r,r*1.05));
    forme(c,'#1a1110',null,0,d=>{ d.moveTo(...P(-41,-394+dy)); d.quadraticCurveTo(...P(-45,-447+dy),...P(0,-445+dy)); d.quadraticCurveTo(...P(45,-447+dy),...P(41,-394+dy)); d.quadraticCurveTo(...P(30,-421+dy),...P(0,-419+dy)); d.quadraticCurveTo(...P(-26,-421+dy),...P(-41,-394+dy)); d.closePath(); });
    forme(c,VESTE,VESTE_B,3*s,boite(...P(-25,-463+dy),50*s,19*s,5*s)); forme(c,OR,null,0,boite(...P(-25,-449+dy),50*s,4*s,1));
    for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2*s,ell(...P(g*14,-400+dy),8*s,9.5*s)); forme(c,'#2b1a10',null,0,ell(...P(g*14+1,-399+dy),5.2*s)); forme(c,'#fff',null,0,ell(...P(g*14+3,-402+dy),1.8*s)); }
    c.strokeStyle='#1a1110'; c.lineWidth=3.5*s; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(...P(g*7,-414+dy)); c.quadraticCurveTo(...P(g*15,-419+dy),...P(g*23,-414+dy)); c.stroke(); }
    forme(c,'#9c5f2c',null,0,ell(...P(0,-386+dy),5*s,4*s)); for(const g of [-1,1]) forme(c,'rgba(255,110,110,.35)',null,0,ell(...P(g*24,-381+dy),8*s,5*s));
    forme(c,'#fff','#8f1d2c',3*s,d=>{ d.moveTo(...P(-13,-374+dy)); d.quadraticCurveTo(...P(0,-360+dy),...P(13,-374+dy)); d.closePath(); });
    if(tenu) tenu(c);
    /* les bras : de l'épaule vers l'extérieur, manches bordeaux ; la lampe dans une main */
    for(const g of [-1,1]){ const [E,Hh,Sh]=mainL(o,g);
      c.lineCap='round'; for(const [col,w] of [[VESTE_B,31],[VESTE,23]]){ c.strokeStyle=col; c.lineWidth=w*s; c.beginPath(); c.moveTo(...Sh); c.lineTo(...E); c.lineTo(...Hh); c.stroke(); }
      if(lampe&&lampe.cote===g){ c.save(); c.translate(...Hh); c.rotate(lampe.a); forme(c,'#343a40','#0b0b0c',3*s,boite(-24*s,-11*s,58*s,22*s,6*s)); forme(c,'#495057','#0b0b0c',3*s,boite(28*s,-15*s,14*s,30*s,4*s));
        forme(c,lampe.on>.05?'#fff9db':'#ced4da','#0b0b0c',2*s,ell(42*s,0,4*s,12*s)); c.restore(); }
      forme(c,PEAU_L,PEAU_LB,3*s,ell(...Hh,13.5*s,13.5*s)); }
    c.restore(); return {tete:[hx,hy,r]}; }
  /* le faisceau de la lampe : un cône pâle et une tache de lumière (dessiné SOUS les plaques) */
  function faisceauB(c,L,cible,on,w1=120){ if(!L||on<=.02) return; const [lx,ly]=L, [tx,ty]=cible, a=Math.atan2(ty-ly,tx-lx), nx=-Math.sin(a), ny=Math.cos(a), w0=10;
    c.save(); c.globalAlpha=Math.min(1,on); const g=c.createLinearGradient(lx,ly,tx,ty); g.addColorStop(0,'rgba(255,247,205,.55)'); g.addColorStop(1,'rgba(255,247,205,.14)'); c.fillStyle=g;
    c.beginPath(); c.moveTo(lx+nx*w0,ly+ny*w0); c.lineTo(tx+nx*w1/2,ty+ny*w1/2); c.lineTo(tx-nx*w1/2,ty-ny*w1/2); c.lineTo(lx-nx*w0,ly-ny*w0); c.closePath(); c.fill();
    const rg=c.createRadialGradient(tx,ty,0,tx,ty,w1*.62); rg.addColorStop(0,'rgba(255,250,220,.62)'); rg.addColorStop(1,'rgba(255,250,220,0)'); c.fillStyle=rg; c.beginPath(); c.ellipse(tx,ty,w1*.62,w1*.4,0,0,7); c.fill(); c.restore(); }
  const angle=(L,cible)=>Math.atan2(cible[1]-L[1],cible[0]-L[0]);

  /* ---------- le décor : le mur de velours, les rideaux, la cabine de projection (en haut, au fond) ; la marche et la moquette ---------- */
  const CAB=[1150,96];
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#6b1730'); g.addColorStop(1,'#3a0d1c'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    for(let x=0;x<1920;x+=64){ g=c.createLinearGradient(x,0,x+64,0); g.addColorStop(0,'rgba(0,0,0,.12)'); g.addColorStop(.5,'rgba(255,255,255,.05)'); g.addColorStop(1,'rgba(0,0,0,.12)'); c.fillStyle=g; c.fillRect(x,0,64,1080); }
    c.fillStyle='#2a0a14'; c.fillRect(0,0,1920,22);
    /* les rideaux rouges des côtés */ for(const [x0,sg] of [[0,1],[1920,-1]]){ for(let i=0;i<4;i++){ const xa=x0+sg*i*20; g=c.createLinearGradient(xa,0,xa+sg*24,0); g.addColorStop(0,'#c92a2a'); g.addColorStop(1,'#7a1010'); c.fillStyle=g; c.fillRect(Math.min(xa,xa+sg*24),0,24,1080); } }
    /* la cabine : une petite fenêtre noire, le projecteur et sa lentille */ forme(c,'#141018','#0b0b0c',5,boite(CAB[0]-88,CAB[1]-44,176,88,10)); forme(c,'#2b2d31','#0b0b0c',3,boite(CAB[0]-56,CAB[1]-20,84,44,6)); forme(c,'#495057','#0b0b0c',3,ell(CAB[0]+40,CAB[1]+2,18)); forme(c,'#868e96',null,0,ell(CAB[0]+40,CAB[1]+2,9)); },true);
  /* la marche (les sièges sont posés dessus) et la moquette, avec des petites lumières de couloir */
  function solB(c,yb){ forme(c,'#5a3d6e',null,0,boite(-10,yb-6,1940,20,4)); let g=c.createLinearGradient(0,yb+14,0,yb+62); g.addColorStop(0,'#2c1d3c'); g.addColorStop(1,'#1f1430'); c.fillStyle=g; c.fillRect(0,yb+14,1920,48);
    for(let x=110;x<1920;x+=260){ forme(c,'rgba(255,214,102,.35)',null,0,ell(x,yb+38,16,8)); forme(c,'#ffe08a','#b8860b',2,ell(x,yb+38,6,4)); }
    g=c.createLinearGradient(0,yb+62,0,1080); g.addColorStop(0,'#3d2752'); g.addColorStop(1,'#24152f'); c.fillStyle=g; c.fillRect(0,yb+62,1920,1080-yb-62);
    c.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<120;i++){ const x=(i*397)%1920, y=yb+80+(i*263)%Math.max(20,1000-yb); c.beginPath(); c.arc(x,y,3,0,7); c.fill(); } }
  /* une rangée : sièges (avec leurs halos), faisceau, puis plaques */
  function rangeeB(c,R,T,{lumS=()=>0,faisceau=null,plaque=()=>({})}={}){ R.xs.forEach((x,i)=>siegeB(c,x,R.yb,R.w,R.coul?R.coul[i]:ROUGE,{l:lumS(i)}));
    if(faisceau) faisceau(c);
    R.xs.forEach((x,i)=>{ const G=geoS(x,R.yb,R.w), o=plaque(i); if(o===null) return; plaqueB(c,G.px,G.py,G.pw,G.ph,o); }); }

  /* ---------- 00 et la fin : la rangée aux plaques vides (les numéros sont cachés), Ti Margo à gauche, Lola à droite ---------- */
  const RA={xs:[470,615,760,905,1050,1195,1340],yb:820,w:135}, LA={x:1660,y:1058,s:1.3};
  function accroche(c,T,fin=false){ MUR(c); solB(c,RA.yb);
    const lS=fin?0:Math.max(lumGF(T,tSie0b-.1,tSie0b+1),lumGF(T,tSie0-.1,tSie0+.9)), lP=fin?0:lumGF(T,tNum0-.1,tNum0+1.3);
    /* Lola allume sa lampe : « elle aide chacun à trouver son siège » ; le faisceau se pose sur un siège, puis sur le sol */
    const on=fin?0:lumGF(T,tOuv0+.2,tNomb0,.4,.4), cib=fin?[1500,1030]:piste(T,[[tAide0-.2,1520,1030],[tAide0+.6,RA.xs[5],geoS(0,RA.yb,RA.w).yc+20],[tSie0+1.2,RA.xs[5],geoS(0,RA.yb,RA.w).yc+20],[tSie0+2,1500,1030]]);
    const co=fin?lumGF(T,f+.2,1e9,.4):lumGF(T,tLola0-.15,tLola0+1.3,.35,.35), wave=Math.sin(T*9)*14*co, Sh=[LA.x+48*LA.s,LA.y-332*LA.s];
    const o={...LA,T,hd:co>0?[mel(LA.x+64*LA.s,Sh[0]+80*LA.s+wave,co),mel(LA.y-196*LA.s,Sh[1]-118*LA.s,co)]:null,hg:[LA.x-118*LA.s,LA.y-206*LA.s],lampe:{cote:-1,a:0,on}};
    const L0=lentilleL({...o,lampe:{cote:-1,a:PI*.7}}); o.lampe.a=angle(L0,cib);
    rangeeB(c,RA,T,{lumS:()=>lS,faisceau:d=>faisceauB(d,lentilleL(o),cib,on,110),plaque:()=>({l:lP})});
    lolaB(c,o); }

  /* ---------- 01 et 02 : la rangée de 11 à 20 ; Lola au bout de la rangée, à droite ---------- */
  const R10={xs:NOMS.map((_,i)=>110+155*i),yb:840,w:150}, L10={x:1750,y:1058,s:1.1}, G10=R10.xs.map(x=>geoS(x,R10.yb,R10.w));
  const yDos10=G10[0].yc-.45*R10.w;
  function arcB(c,x0,x1,y,u){ if(u<=.02) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; c.shadowColor='#ff9f1c'; c.shadowBlur=12;
    c.beginPath(); c.moveTo(x0+18,y); c.quadraticCurveTo((x0+x1)/2,y-56,x1-18,y); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x1-18,y+3); c.lineTo(x1-36,y-14); c.lineTo(x1-12,y-18); c.closePath(); c.fill(); c.restore(); }
  function lire(c,T){ MUR(c); solB(c,R10.yb);
    const tous=Math.max(lumGF(T,tRang1-.1,tRang1+1),lumGF(T,tPla1-.1,tPla1+1.1));
    const K1=[[s1+.15,R10.xs[9]],[s1+1.55,R10.xs[0]],...t1.slice(1).flatMap((t,i)=>[[t-.36,R10.xs[i]],[t-.06,R10.xs[i+1]]])], [xc]=piste(T,K1), cib=[xc,yDos10];
    const o={...L10,T,lampe:{cote:-1,a:PI,on:lumGF(T,s1,1e9,.4)},hg:[L10.x-97,L10.y-372]}, L0=lentilleL(o); o.lampe.a=angle(L0,cib);
    rangeeB(c,R10,T,{faisceau:d=>faisceauB(d,lentilleL(o),cib,o.lampe.on,100),plaque:i=>({n:T>=t1[i]?11+i:null,dz:zoom(T,t1[i],.3),l:Math.max(tous,lumGF(T,t1[i]-.08,t1[i]+.75))})});
    /* « le suivant vient juste après » : une petite flèche d'or saute de plaque en plaque */
    for(let i=0;i<9;i++){ const t=mel(tSui1,tApr1+.25,i/8); arcB(c,R10.xs[i],R10.xs[i+1],G10[0].py-G10[0].ph/2-8,lumGF(T,t,1e9,.25)); }
    lolaB(c,o); }
  /* 02 : la plaque 14, puis 16, monte et grossit au-dessus de son siège ; ses deux chiffres brillent l'un après l'autre */
  const GROS=3.1;
  function ecrire(c,T){ MUR(c); solB(c,R10.yb);
    const o={...L10,T,lampe:{cote:-1,a:PI*.62,on:.85},hg:[L10.x-92,L10.y-262]}, cibE=[L10.x-260,1040]; o.lampe.a=angle(lentilleL(o),cibE); const L=lentilleL(o);
    const u14=passe(T,tQua2-.05,tQua2+.55)*(1-passe(T,tSei2-.7,tSei2-.15)), u16=passe(T,tSei2-.05,tSei2+.55)*(1-passe(T,tOnze2-.85,tOnze2-.25));
    const dl14=[lumGF(T,tUn2a-.08,tQuat2-.2),lumGF(T,tQuat2-.08,tSei2-.8)], dl16=[lumGF(T,tUn2b-.08,tSix2-.2),lumGF(T,tSix2-.08,tOnze2-.9)];
    const rip=i=>lumGF(T,mel(tOnze2,tDn2,i/8)-.08,tDn2+1.1), un1=lumGF(T,tUn2c-.08,1e9,.25);
    rangeeB(c,R10,T,{faisceau:d=>faisceauB(d,L,cibE,.85,110),plaque:i=>({n:11+i,l:Math.max(i===3?lumGF(T,tQua2-.1,tSei2-.6):0,i===5?lumGF(T,tSei2-.1,tOnze2-.8):0,i<9?rip(i):0),dl:i<9?[un1]:[]})});
    lolaB(c,o);
    for(const [i,u,dl] of [[3,u14,dl14],[5,u16,dl16]]){ if(u<=.01) continue; const G=G10[i], k=mel(1,GROS,Math.pow(u,1.5)); plaqueB(c,G.px,mel(G.py,250,u),G.pw*k,G.ph*k,{n:11+i,dl,l:u*.6}); } }

  /* ---------- Q1 : sièges 14, 15, (vide), 17, 18 ; trois cartes pendues en haut ; Lola à droite ---------- */
  const RQ={xs:[120,320,520,720,920],yb:860,w:185}, GQ=RQ.xs.map(x=>geoS(x,RQ.yb,RQ.w)), NQ=[14,15,16,17,18], IV=2;
  const CARTE={w:240,h:150}, XC=[220,540,860], YCa=150, RAIL=34;
  const ANC1=XC.map(x=>({type:'rectangle',x,y:YCa,t:CARTE.w,r:CARTE.w/CARTE.h})), OP={dirs:[PI/2,PI/2,PI/2]};
  /* une carte pendue au rail par deux cordes ; n = son chiffre (à son mot) ; manque = « il manque le un devant » (le 6 glisse, une case vide) ; fantome = le 1 en pointillés */
  function carteB(c,x,y,n,{z=1,l=0,pale=0,manque=0,fantome=0}={}){ if(z<=0) return; const {w,h}=CARTE;
    c.save(); c.globalAlpha*=1-.5*pale; c.strokeStyle='#d4a72c'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.3,RAIL); c.lineTo(x+g*w*.3,y-h/2+10); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z); c.scale(k,k); plaqueB(c,0,0,w,h,{n,l,dx:manque*40});
    if(manque>.02){ c.save(); c.globalAlpha*=manque; c.setLineDash([10,8]); forme(c,'rgba(255,212,59,.12)','#ffd43b',4,boite(-w/2+22,-h/2+20,78,h-40,8)); c.restore(); fantomeB(c,-w/2+61,0,h*.72,fantome); }
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*w*.3,-h/2+10,5)); c.restore(); }
  function cartes(c,T,enR){ const [,,L,tOk]=K.Qs[0];
    [6,16,18].forEach((n,k)=>{ const ok=enR&&k===1?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==1?passe(T,tOk,tOk+.3):0;
      const l=enR?Math.max(ok,k===0?lumGF(T,tSixR-.1,tSixR+1.2):0,k===2?lumGF(T,tDhR-.1,tDhR+1.2):0):lumGF(T,cq1[k]-.08,cq1[k]+1.05);
      carteB(c,XC[k],YCa,T>=cq1[k]?n:null,{z:T<L[k]?0:zoom(T,L[k],.3),l,pale,manque:enR&&k===0?passe(T,tManR-.25,tManR+.15):0,fantome:enR&&k===0?passe(T,tUnR-.1,tUnR+.2):0}); });
    K.pastilles(c,T,0,ANC1,OP); }
  /* la plaque tombée : à plat sur la moquette, face cachée, devant le siège vide */
  const SOL16=[505,990];
  function plaqueSolB(c,x,y,pw,ph,l=0){ c.save(); c.translate(x,y); forme(c,'rgba(0,0,0,.3)',null,0,ell(4,8,pw*.55,ph*.2)); c.scale(1.12,.46); plaqueB(c,0,0,pw,ph,{dos:true,l}); c.restore(); }
  /* Lola : sa place dans la réponse (marche, s'accroupit, ramasse, se relève, retourne la plaque au mot « seize », la recolle, repart) */
  const LQ={x:1120,y:1054,s:.95}, XR=365;   /* 365 : la tête de Lola reste à 40 px au moins de la plaque recollée */
  const tW0=r1+.15, tW1=tQuiR-.4, tK1=tQuiR-.05, tPrise=tQuiR+.05, tDebout=tSeiR-.18, tF0=tSeiR-.14, tF1=tSeiR+.14, tColle=tSeiR+.62, tLache=tColle+.4, tW2=tDsR+.45, tW3=tW2+1.2;
  function lolaQ1(T,enR){ const base={...LQ,T,lampe:{cote:-1,a:0,on:.8}}; let o, plaque=null;
    if(!enR||T<tW0||T>=tW3){ const x=enR&&T>=tW3?LQ.x:LQ.x; o={...base,x}; }
    else if(T<tW1||T>=tW2){ const x=T<tW1?mel(LQ.x,XR,douxE((T-tW0)/(tW1-tW0))):mel(XR,LQ.x,douxE((T-tW2)/(tW3-tW2))); o={...base,x,pas:(T-tW0)*9.5}; }
    else { const k=T<tPrise?passe(T,tW1,tK1):1-passe(T,tPrise+.05,tDebout), Pm=corpsL({...base,x:XR,k}).P;
      /* la main droite (à droite de l'écran) : descend vers la plaque, la tient, la monte, la recolle, revient */
      const repos=Pm(62,-196+(-205+118*k+205)), sol=[SOL16[0]-60,SOL16[1]-4], uc=cl01((T-tPrise)/(tDebout-tPrise)), cote=[mel(sol[0],XR+192,douxE(uc)),mel(sol[1],812,uc)];
      const G=GQ[IV], colle=[G.px-10,G.py+G.ph/2+12];
      /* la plaque monte À DROITE de sa tête (bord à 40 px au moins du visage et du calot), puis glisse sur son support, au-dessus du calot */
      const monte=[[tF1,XR+194,812-G.ph/2-12],[mel(tF1,tColle,.6),535,600],[tColle,G.px,G.py]], pc=piste(T,monte);
      let hd;
      if(T<tPrise) hd=[mel(repos[0],sol[0],passe(T,tW1+.05,tK1)),mel(repos[1],sol[1],passe(T,tW1+.05,tK1))];
      else if(T<tDebout) hd=cote;
      else if(T<tF1) hd=[XR+192,812];
      else if(T<tColle) hd=[pc[0]-10,pc[1]+G.ph/2+12];
      else if(T<tLache) hd=colle;
      else { const u=passe(T,tLache,tLache+.4); hd=[mel(colle[0],repos[0],u),mel(colle[1],repos[1],u)]; }
      o={...base,x:XR,k,hd};
      if(T>=tPrise&&T<tColle){ /* la plaque suit la main : à plat (dos) → debout (dos) → retournée (face, « 16 ») → montée sur le support */
        const dr=passe(T,tPrise,tDebout), fl=entreE(T,tF0,tF1), sx=Math.cos(PI*fl), face=fl>=.5;
        const cx=T>=tF1?pc[0]:hd[0]+mel(60,2,dr), cy=T>=tF1?pc[1]:hd[1]+mel(2,-G.ph/2-12,dr);
        plaque={x:cx,y:cy,sx,face,plat:1-dr}; } }
    return {o,plaque}; }
  function question1(c,T,enR){ MUR(c); solB(c,RQ.yb);
    const vide=!enR||T<tColle, lV=enR?Math.max(lumGF(T,tSieR-.1,tVidR+.8)):Math.max(lumGF(T,tSieQ-.1,tSieQ+1),lumGF(T,tEntQ-.1,tEntQ+.7),lumGF(T,tSieQb-.1,tSieQb+1));
    const rip=i=>lumGF(T,mel(tRanQ,tRanQ+.9,i/4)-.08,mel(tRanQ,tRanQ+.9,i/4)+.6);
    const lP=i=>enR?Math.max(i===1?lumGF(T,tQuiR-.08,tQuiR+.75):0,i===IV?Math.max(lumGF(T,tSeiR2-.1,tSeiR2+1.2),lumGF(T,tColle,tColle+.5)):0,i===3?Math.max(lumGF(T,tDsR-.08,tDsR+.75),lumGF(T,tDsR2-.1,tDsR2+1.1)):0,i===4?lumGF(T,tDhR-.1,tDhR+1.2):0)
      :Math.max(i===1?lumGF(T,tQuiQ-.08,tQuiQ+.8):0,i===3?lumGF(T,tDsQ-.08,tDsQ+.8):0,rip(i));
    const {o,plaque}=lolaQ1(T,enR), cib=[o.x-150*o.s,1040]; o.lampe.a=angle(lentilleL({...o,lampe:{...o.lampe,a:PI*.7}}),cib);
    rangeeB(c,RQ,T,{lumS:i=>i===IV?lV:0,faisceau:d=>faisceauB(d,lentilleL(o),cib,.8,100),plaque:i=>i===IV&&vide?{vide:true,l:lV}:{n:NQ[i],l:lP(i)}});
    if(!enR||T<tPrise) plaqueSolB(c,...SOL16,GQ[IV].pw,GQ[IV].ph,enR?0:lumGF(T,tTomQ-.1,tTomQ+1));
    /* « dix-huit vient après dix-sept » : une flèche d'or de 17 à 18 */
    if(enR) arcB(c,RQ.xs[3],RQ.xs[4],GQ[0].py-GQ[0].ph/2-8,lumGF(T,tDsR2+.1,1e9,.3));
    const G=GQ[IV], tenu=plaque?d=>{ if(plaque.plat>.02){ d.save(); d.translate(plaque.x,plaque.y); d.scale(1,mel(1,.3,plaque.plat)); plaqueB(d,0,0,G.pw,G.ph,{dos:true}); d.restore(); }
      else plaqueB(d,plaque.x,plaque.y,G.pw,G.ph,plaque.face?{n:16,sx:plaque.sx,l:lumGF(T,tSeiR-.05,tSeiR+.8)}:{dos:true,sx:plaque.sx}); }:null;
    lolaB(c,{...o,tenu});
    if(plaque&&plaque.plat<=.02) tenu(c);   /* (23/12) la plaque debout repeinte PAR-DESSUS l'avant-bras de Lola : il ne cache jamais le « 1 » de 16 */
    cartes(c,T,enR); }

  /* ---------- Q2 : trois grands sièges A rouge 9, B bleu 20, C vert 19 ; Ti Margo à gauche avec son billet ; Lola à droite ---------- */
  const R2={xs:[580,770,960],yb:880,w:170,coul:[QC.rouge,QC.bleu,QC.vert]}, G2=R2.xs.map(x=>geoS(x,R2.yb,R2.w)), N2=[9,20,19], L2={x:1170,y:1056,s:.88};   /* Lola entre l'accoudoir du siège vert et la carte, à 30 px au moins de l'un et de l'autre */
  const ANC2=R2.xs.map((x,i)=>{ const yt=G2[i].yt, h=R2.yb-yt; return {type:'rectangle',x,y:yt+h/2,t:R2.w,r:R2.w/h}; });
  const TMq={x:250,sol:1060,ech:125,ry:.22}, BIL=[95,880];
  /* le billet de Ti Margo (rose, bords crantés) ; « 19 » à son mot */
  function billetB(c,x,y,{n=null,dz=1,l=0,dl=[]}={}){ c.save(); c.translate(x,y); c.rotate(-.08);
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.strokeRect(-62,-38,124,76); c.restore(); }
    forme(c,'#ffc9c9','#c92a2a',4,d=>{ d.moveTo(-58,-34); d.lineTo(58,-34); d.arc(58,0,9,-PI/2,PI/2,true); d.lineTo(58,34); d.lineTo(-58,34); d.arc(-58,0,9,PI/2,-PI/2,true); d.closePath(); });
    c.setLineDash([6,6]); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(30,-30); c.lineTo(30,30); c.stroke(); c.setLineDash([]);
    if(n!==null&&dz>0){ c.save(); c.translate(-12,0); c.scale(Math.min(1.25,dz),Math.min(1.25,dz)); chiffresB(c,n,52,{coul:'#7a1010',vif:'#ff922b',dl}); c.restore(); }
    c.restore(); }
  function question2(c,T,enR){ MUR(c); solB(c,R2.yb);
    const lS=i=>enR?Math.max(i===2?lumGF(T,K.Qs[1][3]-.05,1e9,.3)*.55:0,i===2?lumGF(T,tVerS-.1,tVerS+1.3):0,i===0?lumGF(T,tRouS-.1,tRouS+1.4):0,i===1?lumGF(T,tBleS-.1,tBleS+1.4):0)
      :Math.max(lumGF(T,tSieQ2-.1,tSieQ2+.8),lumGF(T,cq2[i]-.08,cq2[i]+1.05));
    const nums=enR||T>=tChiQ, dz=enR?1:zoom(T,tChiQ,.3), lC=enR?0:lumGF(T,tChiQ-.08,tChiQ+.9);
    const dl=i=>enR?(i===2?[Math.max(lumGF(T,tUnS-.08,tNeufS-.2)),lumGF(T,tNeufS-.08,tNeufS+1.2)]:i===0?[lumGF(T,tNeufS2-.08,tNeufS2+1.2)]:[lumGF(T,tVinS-.08,tVinS+1.2),lumGF(T,tVinS-.08,tVinS+1.2)]):[];
    const lP=i=>enR?(i===2?lumGF(T,tDnS-.1,tDnS+.9):0):lC;
    const on=enR?1-passe(T,tChut-.6,tChut-.1):.85, cib=enR?piste(T,[[tVerS-.5,L2.x-40,1040],[tVerS-.05,R2.xs[2],G2[2].yc+28],[CUT2,R2.xs[2],G2[2].yc+28]]):[L2.x-40,1040];
    const o={...L2,T,lampe:{cote:-1,a:0,on},hd:[L2.x+50*L2.s,L2.y-192*L2.s],hg:[L2.x-50*L2.s,L2.y-192*L2.s]}, L=lentilleL({...o,lampe:{cote:-1,a:PI*.7}}); o.lampe.a=angle(L,cib);   /* les bras le long du corps : loin de l'accoudoir et de la carte */
    rangeeB(c,R2,T,{lumS:lS,faisceau:d=>faisceauB(d,lentilleL(o),cib,on,110),plaque:i=>({n:nums?N2[i]:null,dz,l:lP(i),dl:dl(i)})});
    lolaB(c,o);
    /* le billet, dans la main gauche de Ti Margo */
    const lb=enR?Math.max(lumGF(T,tDnS-.1,tDnS+.9),lumGF(T,tUnS-.1,tNeufS+1)):Math.max(lumGF(T,tBilQ-.1,tBilQ+.9),lumGF(T,tDnQb-.1,tDnQb+.9));
    billetB(c,...BIL,{n:enR||T>=tDnQ?19:null,dz:enR?1:zoom(T,tDnQ,.3),l:lb,dl:enR?[lumGF(T,tUnS-.08,tNeufS-.2),lumGF(T,tNeufS-.08,tNeufS+1.2)]:[]});
    K.pastilles(c,T,1,ANC2,OP); }
  /* la fin de la réponse 2 : plus près ; Ti Margo assis sur le siège vert ; « Chut » : la salle s'éteint, la cabine s'allume, le film commence */
  const RF={xs:[560,900,1240],yb:900,w:300,coul:[QC.rouge,QC.bleu,QC.vert]}, GF=RF.xs.map(x=>geoS(x,RF.yb,RF.w)), LF={x:1610,y:1058,s:1.12};
  const TMs={x:RF.xs[2],sol:868,ech:125,ry:0};   /* 868 : ses orteils restent cachés derrière le pied du siège */
  /* l'avant du siège vert (pied, accoudoirs, coussin) sur une toile PAR-DESSUS Ti Margo : il est assis DANS le siège (comme le fauteuil du film « durée ») */
  const AVc=document.createElement('canvas'); AVc.width=LARGEUR; AVc.height=HAUTEUR; AVc.style.cssText='position:fixed;left:0;top:0;z-index:2;pointer-events:none;'; document.body.append(AVc); const av=AVc.getContext('2d');
  let devantT=null; const rendu0=renderer.render.bind(renderer);
  renderer.render=function(s,cm){ rendu0(s,cm); av.clearRect(0,0,LARGEUR,HAUTEUR); if(!window.MINI&&devantT!==null) devantB(av,devantT); };
  function devantB(c,T){ const x=RF.xs[2], yb=RF.yb, w=RF.w, C=QC.vert, {yc}=geoS(x,yb,w), hb=.2*w, hc=.34*w;
    forme(c,'#343a40','#111',4,d=>{ d.moveTo(x-.2*w,yb-hb); d.lineTo(x+.2*w,yb-hb); d.lineTo(x+.28*w,yb); d.lineTo(x-.28*w,yb); d.closePath(); });
    for(const g of [-1,1]) forme(c,'#2b2d31','#0b0b0c',4,boite(g>0?x+.38*w:x-.5*w,yc-.3*w,.12*w,.3*w+hc+.02*w,.05*w));
    forme(c,C[1],C[2],5,boite(x-.4*w,yc,.8*w,hc,.1*w)); forme(c,'rgba(255,255,255,.18)',null,0,boite(x-.32*w,yc+.05*w,.64*w,.07*w,.03*w));
    /* la même nuit et la même lumière que le décor, seulement sur ce qui vient d'être dessiné */
    const nuit=passe(T,tChut-.05,tChut+.7), pr=passe(T,tFilm-.1,tCom+.1), fl=1+.08*Math.sin(T*23)+.05*Math.sin(T*37);
    c.save(); c.globalCompositeOperation='source-atop'; if(nuit>.01){ c.fillStyle=`rgba(8,6,22,${.62*nuit})`; c.fillRect(0,0,LARGEUR,HAUTEUR); }
    if(pr>.01){ c.globalAlpha=pr; const rg=c.createRadialGradient(960,1250,100,960,1250,1100); rg.addColorStop(0,`rgba(170,205,255,${.32*fl})`); rg.addColorStop(1,'rgba(170,205,255,0)'); c.fillStyle=rg; c.fillRect(0,0,LARGEUR,HAUTEUR); } c.restore();
    /* sous le coussin, de part et d'autre du pied : le décor par-dessus (les orteils de Ti Margo restent cachés derrière le siège) */
    const ys=yc+hc-2, yf=yb+14; c.save(); c.beginPath(); c.rect(x-.37*w,ys,.74*w,yf-ys); c.moveTo(x-.2*w,yb-hb); c.lineTo(x+.2*w,yb-hb); c.lineTo(x+.28*w,yb); c.lineTo(x-.28*w,yb); c.closePath(); c.clip('evenodd');
    MUR(c); solB(c,yb); nuitFilmB(c,T); c.restore(); }
  function filmB(c,T){ MUR(c); solB(c,RF.yb);
    rangeeB(c,RF,T,{plaque:i=>({n:N2[i]})});
    lolaB(c,{...LF,T,lampe:{cote:-1,a:PI*.62,on:0}}); nuitFilmB(c,T); }
  /* la nuit de la salle, la cabine qui s'allume, le faisceau du projecteur (sur le décor, et sur le cache sous le siège vert) */
  function nuitFilmB(c,T){ const nuit=passe(T,tChut-.05,tChut+.7), pr=passe(T,tFilm-.1,tCom+.1), fl=1+.08*Math.sin(T*23)+.05*Math.sin(T*37);
    if(nuit>.01){ c.fillStyle=`rgba(8,6,22,${.62*nuit})`; c.fillRect(0,0,1920,1080); }
    if(pr>.01){ c.save(); c.globalAlpha=pr; /* la fenêtre de la cabine s'allume ; le faisceau du projecteur vient vers nous, au-dessus des têtes */
      forme(c,'#fff3bf',null,0,ell(CAB[0]+40,CAB[1]+2,12)); const L=[CAB[0]+40,CAB[1]+2], g=c.createLinearGradient(L[0],L[1],L[0]-260,1080); g.addColorStop(0,`rgba(255,250,225,${.5*fl})`); g.addColorStop(1,'rgba(200,225,255,.06)'); c.fillStyle=g;
      c.beginPath(); c.moveTo(L[0]-8,L[1]-8); c.lineTo(L[0]+8,L[1]+8); c.lineTo(L[0]+380,1080); c.lineTo(L[0]-900,1080); c.closePath(); c.fill();
      /* la lumière de l'écran (derrière nous) qui danse sur les sièges */ const rg=c.createRadialGradient(960,1250,100,960,1250,1100); rg.addColorStop(0,`rgba(170,205,255,${.32*fl})`); rg.addColorStop(1,'rgba(170,205,255,0)'); c.fillStyle=rg; c.fillRect(0,0,1920,1080); c.restore(); } }

  /* ---------- 05 : la rangée de 11 à 20 ; Ti Margo, pouce levé, à droite ---------- */
  const R5={xs:NOMS.map((_,i)=>92+133*i),yb:860,w:126}, G5=R5.xs.map(x=>geoS(x,R5.yb,R5.w));
  const TM5={x:1630,sol:1050,ech:165,ry:-.08}, MAINS5=[[1630-175,740],[1630+235,575]];   /* le pouce levé écarté et plus bas : à plus de 40 px de l'œil */
  function appris(c,T){ MUR(c); solB(c,R5.yb);
    const tA=i=>mel(tOnzeA,tVinA,i/9), tous=lumGF(T,tPlaA-.6,tPlaA+.9), rip=i=>lumGF(T,mel(tOnzeA2,tDnA,i/8)-.08,tDnA+.9);
    rangeeB(c,R5,T,{plaque:i=>({n:T>=tA(i)?11+i:null,dz:zoom(T,tA(i),.3),l:Math.max(lumGF(T,tA(i)-.05,tA(i)+.6),tous,i<9?rip(i):0),dl:i<9?[lumGF(T,tUnA-.08,tApresA-.15),lumGF(T,tApresA-.08,1e9)]:[]})}); }

  /* ---------- Ti Margo : où il est, ses gestes LOCAUX (la main toujours à plus de 40 px de la tête) ---------- */
  const TM={salle:{x:250,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=CUT2) return TMs; if(T>=q2) return TMq; if(T>=s1) return TM.cache; return TM.salle; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=CUT2) filmB(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s2) ecrire(c,T); else if(T>=s1) lire(c,T); else accroche(c,T); }
  /* une main (d = la droite, à droite de l'écran ; g = la gauche) au pixel (px, py) */
  function mainVers(P,cote,[px,py],{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=cote, k=1;
    for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } const my=(Y+(HAUTEUR/2-py)/ech*k)/tl;
    if(cote>0){ P.md.set(mx,my,mz); P.cd.set(.45+mx*.45,(my+1.62)/2,.2); } else { P.mg.set(mx,my,mz); P.cg.set(-.45+mx*.45,(my+1.62)/2,.2); } }
  const gestesB=(P,T)=>({
    ouvre(){ P.gesteD='ouverte'; P.md.set(1.05,1.92+Math.sin(T*3)*.05,.5); P.cd.set(.82,1.5,.2); P.tetY=.08+Math.sin(T*1.7)*.07; },
    montre(){ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; },
    fier(){ P.gesteD='pouce'; P.md.set(1.3,2.2+Math.sin(T*4)*.04,.45); P.cd.set(.95,1.68,.14);   /* fier LOCAL validé (pouce à 72 px au moins de la tête) */ P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; },
    salut(t,d=1.4){ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; },   /* salut LOCAL validé */
    reflechit(){ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; } });
  function geste(P,T){
    if(T>=ap&&T<f){ mainVers(P,-1,MAINS5[0],TM5); mainVers(P,1,MAINS5[1],TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; }
    if(T>=CUT2&&T<ap){ /* assis : les fesses sur le coussin, les pieds qui pendent devant, les mains sur les genoux */
      const G=GF[2], ya=G.yc-.3*RF.w-14; mainVers(P,-1,[RF.xs[2]-.44*RF.w,ya],TMs); mainVers(P,1,[RF.xs[2]+.44*RF.w,ya],TMs); P.gesteD='ouverte';
      P.regY=.1; if(T>=tChut-.1){ P.tetX=-.08; P.jaw=.36; } return true; }
    if(T>=q2&&T<CUT2){ /* il tient son billet dans la main gauche (à gauche de l'écran), loin de sa tête ; la main droite pend */
      mainVers(P,-1,[BIL[0],BIL[1]-40],TMq); P.gesteD='ouverte'; P.md.set(.86,1.85,.3); P.cd.set(.7,1.5,.12); P.regX=.2; P.regY=.2; return true; }
    return false; }
  const qs=[[q1,r1,K.fin('03b-reponse')+.8],[q2,r2,CUT2]];
  function jouer(P,T,cam){ const g=Object.assign(gestes(P,T),gestesB(P,T)), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(!!pl); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    if(pl) camPleinGF(cam,pl); else camPaysageE(cam,{gros:false,fin:false});
    devantT=T>=CUT2&&T<ap?T:null; dessiner(T);
    /* la salle s'éteint : Ti Margo (assis dans le siège vert) s'assombrit comme le décor, la lumière du film l'éclaire un peu */
    { const nu=!window.MINI&&T>=CUT2&&T<ap?passe(T,tChut-.05,tChut+.7):0, pr=nu>0?passe(T,tFilm-.1,tCom+.1):0; renderer.domElement.style.filter=nu>.005?`brightness(${(1-.62*nu+.12*pr).toFixed(3)})`:''; }
    scene.cacherOmbre=T>=CUT2&&T<ap;   /* assis dans le siège : pas d'ombre au sol (elle débordait, pâle, de part et d'autre du pied) */
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(geste(P,T)){ } else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } }

  /* ---------- la carte : les mêmes plaques, les mêmes sièges ---------- */
  const plaqueSvg=n=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="30" y="24" width="270" height="174" rx="16" fill="${PL_OR}" stroke="${PL_ORB}" stroke-width="5"/><rect x="40" y="34" width="250" height="154" rx="10" fill="${PL_F}" stroke="#0d1530" stroke-width="3"/><text x="165" y="114" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="900" font-size="120" fill="#fff">${n}</text></svg>`;
  const siegeSvg=(C,n)=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="125" y="78" width="6" height="16" fill="${PL_ORB}"/><rect x="199" y="78" width="6" height="16" fill="${PL_ORB}"/><rect x="105" y="4" width="120" height="76" rx="10" fill="${PL_OR}" stroke="${PL_ORB}" stroke-width="4"/><rect x="111" y="10" width="108" height="64" rx="7" fill="${PL_F}"/><text x="165" y="44" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="900" font-size="54" fill="#fff">${n}</text>`
    +`<rect x="100" y="90" width="130" height="92" rx="22" fill="${C[0]}" stroke="${C[2]}" stroke-width="5"/><rect x="82" y="132" width="20" height="76" rx="6" fill="#2b2d31" stroke="#0b0b0c" stroke-width="3"/><rect x="228" y="132" width="20" height="76" rx="6" fill="#2b2d31" stroke="#0b0b0c" stroke-width="3"/><rect x="102" y="170" width="126" height="48" rx="14" fill="${C[1]}" stroke="${C[2]}" stroke-width="5"/></svg>`;
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:qs[0][2],choix:[6,16,18].map((n,i)=>[plaqueSvg(n),cq1[i]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:CUT2,choix:[[QC.rouge,9],[QC.bleu,20],[QC.vert,19]].map(([C,n],i)=>[siegeSvg(C,n),cq2[i]])})];
  /* la miniature : les sièges 14, 15, (vide), 17, 18, la plaque par terre, et un « ? » (aucune réponse) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-10,-450); c.scale(.98,.98); MUR(c); solB(c,RQ.yb);
    rangeeB(c,RQ,0,{plaque:i=>i===IV?{vide:true}:{n:NQ[i]}}); plaqueSolB(c,...SOL16,GQ[IV].pw,GQ[IV].ph); c.restore(); demandeCT(c,505,90,62,1); }
  miniPaysageGS(outils,s1+.5,`Quel numéro${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les sièges du cinéma',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,CUT2,ap,f],question:questions[0],questions,jouer };
};
