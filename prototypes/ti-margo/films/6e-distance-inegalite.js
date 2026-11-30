/* ============================================================
   Série Distances 6e — ÉPISODE 03 : LE RACCOURCI. Outils : films/6e-commun.js + 6e-distance.js.
   Le goûter est à 50 m tout droit ; le « raccourci » passe par l'arbre : 30 m puis 40 m, 70 m en tout.
   Question : le chemin par l'arbre peut-il être plus court que la ligne droite ? Non, jamais (A).
   Le temps du détour… quelqu'un a mangé le goûter ! Commentaire : AC = 6 m, CB = 9 m, AB au plus ?
   L'ardoise est À L'ÉCHELLE : un vrai triangle 30-40-50 (1 m = 14 px).
   ============================================================ */
const IN_XA=180, IN_XB=880, IN_Y=480, IN_K=14;
const IN_XC=IN_XA+252, IN_YC=IN_Y-336;   /* AC = 30 m, CB = 40 m */

function inMargo(c,x,y,e=1.4){ c.save(); c.translate(x,y); c.scale(e,e);
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-22,-10); c.quadraticCurveTo(-60,-10,-52,-40); c.stroke();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-30,30,30,0,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(s*11,-42,10,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(s*11,-41,5,0,7); c.fill(); }
  c.restore(); }
/* Le goûter : une part de gâteau sur une assiette (mange = 0 → 1 : il disparaît, il reste des miettes) */
function inGouter(c,x,y,z=1,mange=0){ if(z<=0) return; const k=Math.min(1.3,z)*1.3; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#e9ecef'; c.beginPath(); c.ellipse(0,0,62,16,0,0,7); c.fill();
  if(mange<1){ c.globalAlpha=1-mange; c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(-40,-8); c.lineTo(40,-8); c.lineTo(30,-58); c.lineTo(-30,-58); c.closePath(); c.fill();
    c.fillStyle='#f783ac'; c.beginPath(); c.roundRect(-34,-72,68,18,8); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-80,10,0,7); c.fill(); c.globalAlpha=1; }
  if(mange>0){ c.fillStyle='#f59f00'; for(const [a,b] of [[-30,-6],[-8,-10],[14,-4],[34,-9],[0,-2]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); } }
  c.restore(); }
function inArbre(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.3,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#8a5a2b'; c.fillRect(-12,-10,24,60); c.fillStyle='#2f9e44'; for(const [a,b,r] of [[0,-50,42],[-34,-22,30],[34,-22,30]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.restore(); }
/* Un oiseau gourmand (z : pop) */
function inOiseau(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.3,z)*1.3; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,0,34,24,0,0,7); c.fill(); c.beginPath(); c.arc(26,-18,16,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(40,-20); c.lineTo(58,-14); c.lineTo(40,-10); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(30,-22,5,0,7); c.fill(); c.restore(); }
/* Un chemin tracé (u de 0 à 1) le long de points */
function inChemin(c,pts,u,coul,lw=10,tirets=false){ if(u<=0) return; u=Math.min(1,u); let L=0; for(let i=1;i<pts.length;i++) L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  let reste=L*u; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash([20,14]); c.beginPath(); c.moveTo(...pts[0]);
  for(let i=1;i<pts.length&&reste>0;i++){ const [ax,ay]=pts[i-1],[bx,by]=pts[i], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.setLineDash([]); }
function inPoint(pts,u){ let L=0; for(let i=1;i<pts.length;i++) L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); let reste=L*Math.max(0,Math.min(1,u));
  for(let i=1;i<pts.length;i++){ const [ax,ay]=pts[i-1],[bx,by]=pts[i], l=Math.hypot(bx-ax,by-ay); if(reste<=l) return [ax+(bx-ax)*reste/l,ay+(by-ay)*reste/l]; reste-=l; } return pts[pts.length-1]; }

FILMS['inegalite']=function(outils){
  const DUR={'00-accroche':9.99,'01-calculer':6.68,'02-question':16.02,'02b-reponse':9.05,'03-ouf':4.46,'04-commentaire':10.47,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'02-question':3.3,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cal,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortDS();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA span,#cB span,#cC span{font-size:50px;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-calculer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k);
  const tGout=m0(1), t50=m0(4), t50m=m0(5), tDroit=m0(6), tMais=m0(8), tRacc=m0(12), t30=m0(13), t30m=m0(14), tArbre=m0(16), t40=m0(18), t40m=m0(19), tGout2=m0(21);
  const c30=m1(0), cPlus=m1(1), c40=m1(2), c70=m1(3), c70m=m1(4), cLong=m1(9);
  const tA=mr(1), rLigne=mr(3), r30=mr(11), rPlus=mr(12), r40=mr(13), r70=mr(14), rCest=mr(15), r50=mr(18);
  const oTemps=m3(1), oDet=m3(5), oQuel=m3(6), oMange=m3(8);
  const k6=m4(5), k6m=m4(6), k9=m4(11), k9m=m4(12), kGrande=m4(17), kAB=m4(21), tRep=m4(23);
  const finTitre=tMais-.08, finR=r30-.08;
  const PA=[IN_XA,IN_Y], PB=[IN_XB,IN_Y], PC=[IN_XC,IN_YC];

  /* la scène commune : Ti Margo (A), le goûter (B), l'arbre (C) ; la ligne droite verte, le raccourci orange */
  function scene_(c,T,{droit=1,ac=1,cb=1,margo=true,gouter=1,mange=0,arbre=1,cotes=true}={}){
    if(arbre>0) inArbre(c,IN_XC,IN_YC-10,arbre);
    inChemin(c,[PA,PB],droit,DS_LONG,10,true);
    inChemin(c,[PA,PC],ac,CRAIE.ret,10); if(ac>=1) inChemin(c,[PC,PB],cb,CRAIE.ret,10);
    if(cotes){ if(droit>=1&&T>=t50) ecrire(c,T>=t50m?'50 m':'50',640,IN_Y-40,62,DS_LONG);
      if(ac>=1&&T>=t30) ecrire(c,T>=t30m?'30 m':'30',IN_XA+70,(IN_Y+IN_YC)/2-30,60,CRAIE.ret);
      if(cb>=1&&T>=t40) ecrire(c,T>=t40m?'40 m':'40',(IN_XC+IN_XB)/2+90,(IN_YC+IN_Y)/2-40,60,CRAIE.ret); }
    inGouter(c,IN_XB,IN_Y,gouter,mange); if(margo) inMargo(c,IN_XA,IN_Y+6); }

  function dessiner(T){ const c=tab.c; tab.effacer(); const W=tab.W;
    if(T>=com){ /* le commentaire : AC = 6, CB = 9 ; AB au plus ? */
      const a=[150,420], cc=[420,190], b=[900,420];
      inChemin(c,[a,cc,b],1,CRAIE.ret,10); dsPoint(c,...a,'A'); dsPoint(c,...b,'B'); dsPoint(c,...cc,'C',CRAIE.blanc,1,78,-60);
      if(T>=k6) ecrire(c,T>=k6m?'6 m':'6',200,270,62,CRAIE.ret);
      if(T>=k9) ecrire(c,T>=k9m?'9 m':'9',730,270,62,CRAIE.ret);
      if(T>=kGrande) inChemin(c,[a,b],Math.min(1,(T-kGrande)/.6),DS_LONG,8,true);
      if(T>=kAB) ecrire(c,'AB = ?',W/2+150,490,70*zoom(T,kAB,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=ouf){ /* le détour… et le goûter disparaît */
      const u=(T-oTemps)/(oDet+.6-oTemps), p=inPoint([PA,PC,PB],u);
      scene_(c,T,{margo:false,mange:T>=oMange?Math.min(1,(T-oMange)/.5):0});
      inMargo(c,p[0],p[1]+6);
      if(T>=oQuel) inOiseau(c,IN_XB+30,IN_Y-150,zoom(T,oQuel,.5));
      tab.maj(); return; }
    if(T>=finR){ /* la réponse : 30 + 40 = 70, plus que 50 */
      scene_(c,T);
      dsProg(c,[[r30,'30'],[rPlus,'30 +'],[r40,'30 + 40'],[r70,'30 + 40 = 70']],T,785,95,62,CRAIE.ret);
      if(T>=rCest) dsProg(c,[[rCest,'c’est plus'],[r50,'c’est plus que 50 !']],T,W/2+60,560,60,CRAIE.faux);
      tab.maj(); return; }
    if(T>=cal){ /* 30 + 40… 70 m : plus long ? */
      scene_(c,T);
      dsProg(c,[[c30,'30'],[cPlus,'30 +'],[c40,'30 + 40'],[c70,'30 + 40 = 70'],[c70m,'30 + 40 = 70 m']],T,785,95,62,CRAIE.ret);
      if(T>=cLong) ecrire(c,'plus long ?',W/2+120,560,70*zoom(T,cLong,.4),CRAIE.faux);
      tab.maj(); return; }
    /* l'accroche : le goûter tout droit, puis le raccourci par l'arbre */
    scene_(c,T,{droit:T>=tDroit?(T-tDroit)/.6:0,ac:T>=t30?(T-t30)/(tArbre-t30):0,cb:T>=t40?(T-t40)/(tGout2-t40):0,
      gouter:T>=tGout?zoom(T,tGout,.4):0,arbre:T>=tRacc?zoom(T,tRacc,.4):0});
    tab.maj();
  }

  const a0=dit('00-accroche'), qd=dit('02-question');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Le goûter est'),dsP(m0,'à 50 mètres, tout droit.',[3,4,5,6,7])),
    ...suiteDe(cal,60,62,[dsP(m0,'Mais je connais un raccourci :',[8,9,10,11,12,12])],[dsP(m0,'30 mètres jusqu’à l’arbre,',[13,14,15,16]),dsP(m0,'puis 40 mètres jusqu’au goûter.',[17,18,19,20,21])]),
    ...suiteDe(q,60,62,[dsP(m1,'30 + 40… 70 mètres.',[0,1,2,3,4])],[dsP(m1,'Mon raccourci est plus long ?',[5,6,7,8,9])]),
    ...suiteDe(ouf,60,62,[dsP(mr,'30 + 40 = 70 :',[11,12,13,14,14,14])],[dsP(mr,'c’est plus que 50.',[15,16,17,18])]),
    ...suiteDe(com,60,62,[dsP(m3,'Le temps de faire mon détour…',[0,1,2,3,4,5])],[dsP(m3,'quelqu’un a mangé mon goûter !',[6,7,8,9,10,10])]),
    ...suiteDe(f,60,60,[dsP(m4,'À toi : AC = 6 mètres',[0,1,1,2,4,5,6]),dsP(m4,'et CB = 9 mètres.',[7,8,10,11,12])],
      [dsP(m4,'Quelle est la plus grande',[13,14,15,16,17]),dsP(m4,'longueur possible pour AB ?',[18,19,20,21,22])],[dsP(m4,'Réponds en commentaire !',[23,24,25,25])])
  ];
  qd('Question !');
  const phraseQ=[qd('Le chemin par l’arbre'),qd('peut-il être plus court'),qd('que la ligne droite ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=dsP(mr,'La ligne droite est toujours le plus court chemin.',[2,3,4,5,6,7,8,9,10]);
  const tq=k=>mq(k)-q;
  const choix=[['non, jamais',tq(13),tq(14)],['oui, si l’arbre est loin',tq(16),tq(17)],['oui, quelquefois',tq(22),tq(23)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="45" y1="200" x2="285" y2="200" stroke="#8ce99a" stroke-width="7" stroke-dasharray="16 10"/>`+
    `<polyline points="45,200 130,70 285,200" fill="none" stroke="#ff922b" stroke-width="7" stroke-linejoin="round"/>`+
    `<circle cx="130" cy="52" r="22" fill="#2f9e44"/>`+
    `<text x="62" y="120" font-family="Segoe UI" font-weight="800" font-size="32" fill="#ff922b" text-anchor="middle">30</text><text x="236" y="120" font-family="Segoe UI" font-weight="800" font-size="32" fill="#ff922b" text-anchor="middle">40</text>`+
    `<text x="165" y="238" font-family="Segoe UI" font-weight="800" font-size="32" fill="#8ce99a" text-anchor="middle">50</text></svg>`;
  poserMiniature(outils,acc+1,'Le raccourci<br>est-il plus court ?',mini);
  return { clips,FIN,titre:'Le raccourci',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cal,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cal){ T<tRacc?g.ouvre():g.fier(); }
      else if(T<q){ T<cLong?g.montre():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oQuel?g.montre():g.oups(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
