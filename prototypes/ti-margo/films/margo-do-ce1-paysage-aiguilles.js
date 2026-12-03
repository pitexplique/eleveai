/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 02 : « La pendule du réparateur de vélos » (micro ce1_duree_positionner_aiguilles), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-aiguilles-paysage.json.
   Karim, le réparateur de vélos (casquette, salopette bleue, pompe à la main), remet les aiguilles de sa pendule.
   D'abord la grande (12, 3, 6 ou 9), puis la petite, qui avance doucement : 9 h, 9 h 30 (à mi-chemin entre 9 et 10), 9 h 15, 9 h 45.
   Questions : 2 h → C (B : aiguilles échangées) ; 7 h 30, où va la petite ? → A (entre le 7 et le 8).
   Questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* L'atelier : mur de planches gris-bleu, établi, sol en béton ; des roues de vélo accrochées */
function atelierDo2PE(c,{roues=true}={}){ c.fillStyle='#dee2e6'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='#ced4da'; c.lineWidth=4; for(let x=-170;x<1230;x+=90){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,640); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(-170,640,1396,120); c.fillStyle='#adb5bd'; c.fillRect(-170,640,1396,8);
  if(!roues) return;
  for(const [x,y,r] of [[470,150,92],[690,130,80],[880,170,96]]){ c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-r-20); c.lineTo(x,y-r); c.stroke(); roueDo2PE(c,x,y,r); } }
/* Une roue de vélo : pneu noir, jante grise, rayons */
function roueDo2PE(c,x,y,r){ c.strokeStyle='#212529'; c.lineWidth=r*.16; c.beginPath(); c.arc(x,y,r*.92,0,7); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=r*.05; c.beginPath(); c.arc(x,y,r*.8,0,7); c.stroke();
  c.lineWidth=1.8; c.strokeStyle='#868e96'; for(let k=0;k<16;k++){ const a=k/16*2*Math.PI; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.1,0,7); c.fill(); }
/* Karim, le réparateur de vélos : casquette rouge, barbe courte, salopette bleue sur t-shirt jaune, une pompe dans la main ; (x, yBas) = les pieds */
function karimDo2PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#9c6644';
  c.fillStyle='#1864ab'; c.fillRect(-30,-140,26,130); c.fillRect(4,-140,26,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-38,-18,36,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  const hd=[92,-150+5*Math.sin(T*2)];
  c.strokeStyle='#fcc419'; c.lineWidth=18; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-40,-235); c.lineTo(-74,-180); c.lineTo(-46,-140); c.stroke();
  c.beginPath(); c.moveTo(40,-235); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.strokeStyle='#e8a800'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-256,92,150,16); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(-38,-200,76,170,10); c.fill(); c.stroke();
  c.fillStyle='#1864ab'; c.fillRect(-28,-256,10,60); c.fillRect(18,-256,10,60); c.fillStyle='#fab005'; c.beginPath(); c.arc(-23,-200,5,0,7); c.arc(23,-200,5,0,7); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-20,-150,40,28,4); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-290,36,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-280,36,.1*Math.PI,.9*Math.PI); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(0,-276,22,12,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-298,38,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-4,-304,58,12,6); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*13,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-276,10,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-46,-140,12,0,7); c.fill();
  /* la pompe à vélo, tenue debout */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(hd[0]-11,hd[1]-10,22,140,6); c.fill(); c.fillStyle='#495057'; c.fillRect(hd[0]-30,hd[1]+128,60,10);
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(hd[0],hd[1]-10); c.lineTo(hd[0],hd[1]-40); c.stroke(); c.fillStyle='#212529'; c.fillRect(hd[0]-26,hd[1]-48,52,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo2PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }
/* La petite pendule des cartes (svg) : aiguilles en « nombres du cadran » */
function svgPenduleDo2PE(nh,nm,s=78){ const P=(n,l)=>{ const t=(n%12)/12*2*Math.PI; return [(40+Math.sin(t)*l).toFixed(1),(40-Math.cos(t)*l).toFixed(1)]; };
  const [hx,hy]=P(nh,17), [mx,my]=P(nm,29);
  return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" style="vertical-align:middle"><circle cx="40" cy="40" r="38" fill="#5c3d1e"/><circle cx="40" cy="40" r="33" fill="#fffdf5" stroke="#495057" stroke-width="2"/>`+
    [12,3,6,9].map(n=>{ const [x,y]=P(n,25); return `<text x="${x}" y="${(+y+4.5).toFixed(1)}" font-family="Segoe UI" font-weight="800" font-size="12" fill="#212529" text-anchor="middle">${n}</text>`; }).join('')+
    `<line x1="40" y1="40" x2="${mx}" y2="${my}" stroke="#e03131" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="40" x2="${hx}" y2="${hy}" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="40" r="4" fill="#343a40"/></svg>`; }

FILMS['aiguilles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.445,'01-pile':7.345,'02-demie':9.29,'03-quarts':7.775,'04-question':10.64,'04b-reponse':9.32,
    '05-question':16.69,'05b-reponse':8.89,'06-appris':10.405,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pile':1.2,'02-demie':1.2,'03-quarts':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pi,de,qu,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:118px;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;} #carte .choix svg{width:112px;height:112px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKarim0=m0('Karim'), tPendule0=m0('pendule'), tAig0=m0('aiguilles');
  const m1=(w,n=1)=>mot('01-pile',w,n), tNeuf1=m1('neuf'), tHeu1=m1('heures'), tGr1=m1('grande'), tDouze1=m1('douze'), tPet1=m1('petite'), tNeufB1=m1('neuf',2);
  const m2=(w,n=1)=>mot('02-demie',w,n), tTrente2=m2('trente'), tGr2=m2('grande'), tSix2=m2('six'), tAvance2=m2('avance'), tMi2=m2('mi-chemin'), tNeuf2=m2('neuf',2), tDix2=m2('dix');
  const m3=(w,n=1)=>mot('03-quarts',w,n), tQuinze3=m3('quinze'), tGr3=m3('grande'), tTrois3=m3('trois'), tQc3=m3('quarante-cinq'), tNeufC3=m3('neuf',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ1=mq1('deux'), tQuelQ1=mq1('Quelle'), tAQ1=mq1('A'), tBQ1=mq1('B'), tCQ1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tGr1r=mr1('grande'), tDouze1r=mr1('douze'), tPet1r=mr1('petite'), tDeux1r=mr1('deux'), tB1r=mr1('B'), tEch1r=mr1('échangées');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTrenteQ2=mq2('trente'), tGrQ2=mq2('grande'), tSixQ2=mq2('six'), tOuQ2=mq2('Où');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tApres2r=mr2('Après'), tAvance2r=mr2('avance'), tHuit2r=mr2('huit'), tTrente2r=mr2('trente'), tMilieu2r=mr2('milieu'), tSept2r=mr2('sept');
  const mA=(w,n=1)=>mot('06-appris',w,n), tGrA=mA('grande'), tDouzeA=mA('douze'), tTroisA=mA('trois'), tSixA=mA('six'), tNeufA=mA('neuf'), tPetA=mA('petite'), tAvA=mA('avance');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#e03131', FONCE='#212529';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;
  const PEND={coque:'#5c3d1e'};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      ligneDo2PE(c,[['d\'abord la grande',tGrA,'#ff8787']],528,170,70,T);
      ligneDo2PE(c,[['12',tDouzeA,CRAIE.jaune],[',  3',tTroisA,CRAIE.jaune],[',  6',tSixA,CRAIE.jaune],['  ou  9',tNeufA,CRAIE.jaune]],528,280,84,T);
      ligneDo2PE(c,[['puis la petite,',tPetA,'#74c0fc']],528,430,70,T);
      ligneDo2PE(c,[['qui avance vers l\'heure suivante',tAvA,'#74c0fc']],528,530,60,T);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 7 h 30, où va la petite aiguille ? */
      atelierDo2PE(c,{roues:false}); const enR=T>=r2;
      const v=enR?douxE(entreE(T,tAvance2r,tMilieu2r)):0;
      horlogeDO(c,175,335,210,{...PEND,nh:enR?7+.5*v:7,nm:6,vis:{h:enR&&T>=tApres2r?Math.min(1,(T-tApres2r)/.5):0},
        lueur:{m:!enR&&T>=tGrQ2?1:0,h:enR?1:0},nb:{6:!enR&&T>=tSixQ2?1:0,7:enR&&T>=tSept2r&&T<tHuit2r?1:0,8:enR&&T>=tHuit2r?1:0}});
      if(T>=tTrenteQ2) etiquetteME(c,H(7,30),175,62,70,{z:zoom(T,tTrenteQ2,.45),coul:ROSE,lueur:enR&&T>=tTrente2r?1:0});
      if(!enR&&T>=tOuQ2) rondNombreE(c,'?',175,632,46,{z:zoom(T,tOuQ2,.5),coul:ORANGE});
      if(enR&&T>=tMilieu2r) etiquetteME(c,'au milieu',175,632,52,{z:zoom(T,tMilieu2r,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 2 h, trois pendules A B C */
      atelierDo2PE(c,{roues:false}); const enR=T>=r1;
      const POS=[[45,195],[345,195],[200,495]];
      if(T>=tDeuxQ1) etiquetteME(c,H(2),420,495,70,{z:zoom(T,tDeuxQ1,.45),coul:ROSE});
      [{h:2,m:30},{nh:12,nm:2},{h:2,m:0}].forEach((o,k)=>{ const [x,y]=POS[k], t=[tAQ1,tBQ1,tCQ1][k];
        const bon=k===2&&enR&&T>=tC1; if(bon){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(x,y,140,0,7); c.fill(); }
        const cl=k===1&&enR&&T>=tB1r?(Math.sin((T-tB1r)*9)>0?1:0):0;
        const lu=k===2&&enR&&T<tB1r?{m:T>=tGr1r&&T<tPet1r?1:0,h:T>=tPet1r?1:0}:{m:cl,h:cl};
        horlogeDO(c,x,y,115,{...PEND,...o,lueur:lu,nb:k===2&&enR&&T<tB1r?{12:T>=tDouze1r&&T<tPet1r?1:0,2:T>=tDeux1r?1:0}:{}});
        const [lx,ly]=k<2?[x,y+160]:[x-170,y];
        if(T>=t-.1) ecrire(c,['A','B','C'][k],lx,ly,64*(T>=t?zoom(T,t,.4):1),FONCE); });
      if(enR&&T>=tEch1r) etiquetteME(c,'échangées',345,40,44,{z:zoom(T,tEch1r,.45),coul:ORANGE});
      if(!enR&&T>=tQuelQ1) rondNombreE(c,'?',420,640,46,{z:zoom(T,tQuelQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=qu){ /* les quarts : 9 h 15 et 9 h 45 */
      atelierDo2PE(c,{roues:false});
      const u=douxE(entreE(T,tGr3,tTrois3));
      horlogeDO(c,200,255,190,{...PEND,nh:9+.25*u,nm:3*u+12*(1-u),lueur:{m:T<tQc3?1:0},nb:{3:T>=tTrois3&&T<tQc3?1:0}});
      if(T>=tQuinze3) ecrire(c,H(9,15),200,540,80*zoom(T,tQuinze3,.4),ROSE);
      if(T>=tQc3-.2){ const v=douxE(entreE(T,tQc3,tNeufC3));
        horlogeDO(c,850,255,190,{...PEND,nh:9+.75*v,nm:12-3*v,z:zoom(T,tQc3-.2,.45),lueur:{m:1},nb:{9:T>=tNeufC3?1:0}});
        ecrire(c,H(9,45),850,540,80*zoom(T,tQc3,.4),ROSE); }
      tab.maj(); return; }

    if(T>=de){ /* la demie : 9 h 30, la grande va sur le 6, la petite avance à mi-chemin */
      atelierDo2PE(c,{roues:false});
      const u=douxE(entreE(T,tGr2,tSix2)), v=douxE(entreE(T,tAvance2,tMi2+.4));
      horlogeDO(c,420,345,255,{...PEND,nh:9+.5*v,nm:(12+6*u)%12,lueur:{m:T>=tGr2&&T<tAvance2?1:0,h:T>=tAvance2?1:0},nb:{6:T>=tSix2&&T<tAvance2?1:0,9:T>=tNeuf2?1:0,10:T>=tDix2?1:0}});
      if(T>=tTrente2) etiquetteME(c,H(9,30),960,110,80,{z:zoom(T,tTrente2,.45),coul:ROSE});
      if(T>=tMi2) etiquetteME(c,'à mi-chemin',930,560,54,{z:zoom(T,tMi2,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=pi){ /* l'heure pile : 9 h ; d'abord la grande, puis la petite */
      atelierDo2PE(c,{roues:false});
      const vm=entreE(T,tGr1,tDouze1), vh=entreE(T,tPet1,tNeufB1);
      horlogeDO(c,420,345,255,{...PEND,h:9,m:0,vis:{m:vm,h:vh},lueur:{m:T>=tGr1&&T<tPet1?1:0,h:T>=tPet1?1:0},nb:{12:T>=tDouze1&&T<tPet1?1:0,9:T>=tNeufB1?1:0}});
      if(T>=tHeu1) etiquetteME(c,H(9),960,110,90,{z:zoom(T,tHeu1,.45),coul:ROSE});
      if(T>=tGr1) etiquetteME(c,'d\'abord la grande',930,330,46,{z:zoom(T,tGr1,.45),coul:ROUGE});
      if(T>=tPet1) etiquetteME(c,'puis la petite',930,450,46,{z:zoom(T,tPet1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'atelier de Karim : les roues au mur, la pendule sans aiguilles */
    atelierDo2PE(c);
    c.fillStyle='#495057'; c.fillRect(380,520,700,24); c.fillStyle='#343a40'; c.fillRect(400,544,24,96); c.fillRect(1036,544,24,96);
    roueDo2PE(c,560,440,80);
    if(T>=tPendule0-.3) horlogeDO(c,880,370,120,{...PEND,nh:0,nm:0,vis:{h:0,m:0},z:zoom(T,tPendule0-.3,.45)});
    if(T>=tAig0) rondNombreE(c,'?',880,370,44,{z:zoom(T,tAig0,.5),coul:ORANGE});
    karimDo2PE(c,130,700,1.8,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Karim veut'),qa('deux heures.'),qa('Quelle pendule'),qa('est bien réglée ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Pour sept'),qb('heures trente,'),qb('la grande aiguille'),qb('est sur le six.'),qb('Où va la petite ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgPenduleDo2PE(2.5,6),tqa('A'),tqa('A')],[svgPenduleDo2PE(12,2),tqa('B'),tqa('B')],[svgPenduleDo2PE(2,12),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('La grande aiguille'),ra('sur le douze,'),ra('la petite sur le deux.'),ra('Sur la B,'),ra('les aiguilles'),ra('sont échangées !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`entre le 7<br>et le 8`,tqb('A'),tqb('huit')],[`sur le 7`,tqb('B'),tqb('sept',3)],[`entre le 6<br>et le 7`,tqb('C'),tqb('sept',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Après sept heures,'),rb('la petite aiguille'),rb('avance vers le huit.'),rb('À sept heures trente,'),rb('elle est au milieu.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-demie')-.3,'Placer<br>les aiguilles');
  return { clips,FIN,titre:'La pendule du réparateur de vélos',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pi,de,qu,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
