/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 40 : « Les pizzas de la livreuse » (notion « Se repérer dans l'espace », micro gs_espace_gauche_droite), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-gauche-droite-paysage.json.
   Tout le film en PLEIN ÉCRAN : une petite ville, le soir. Salomé, son vélo, la pizza, la clé et le sac sont en 3D, dans le style de Ti Margo :
   on les voit vraiment DE DOS, et le vélo tourne vraiment. Trois couches : le décor (K.fond), la 3D, et DES (pastilles, vapeur, battant de la porte).
   Dès qu'on parle de gauche ou de droite, Salomé et Ti Margo sont DE DOS : leur droite = la droite de l'écran. Gant ROUGE = main droite, gant BLEU = main gauche.
   Dans leur repère à eux (ils regardent vers +z), la main droite est du côté x < 0 : de dos (ry = PI), elle passe à droite de l'écran.
   Q1 : qu'est-ce qu'elle tient dans sa main gauche ? A la pizza, B la clé, C le sac → A.
   Q2 : elle tourne à droite, devant quelle maison ? A la jaune (à gauche), B la bleue (tout droit), C la verte (à droite) → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['gauche-droite']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.38,'01-mains':18.04,'02-tourne':10.28,'03-question':16.92,'03b-reponse':12.34,'04-question':19.875,'04b-reponse':17.76,'05-appris':10.4,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-mains':1.5,'02-tourne':1.6,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':1.9,'05-appris':2.2});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tSal=m0('Salomé'), tPiz=m0('pizzas'), tVel=m0('vélo'), tPour=m0('Pour'), tOnA=m0('On');
  const m1=m('01-mains'), tDerr=m1('derrière'), tL1=m1('lève'), tRouge=m1('rouge'), tT1=m1('lève',2), tMeme=m1('même'), tMaint=m1('Maintenant'), tL2=m1('lève',3), tBleu=m1('bleu'), tT2=m1('lève',4);
  const m2=m('02-tourne'), tTd=m2('tend'), tTourD=m2('tourne'), tEt=m2('Et'), tTg=m2('tend',2), tTourG=m2('tourne',2);
  const mq=m('03-question'), cq1=['pizza','clé','sac'].map(w=>mq(w));
  const mr=m('03b-reponse'), tJeG=mr('lève'), tSaR=mr('Salomé'), tPiR=mr('pizza'), tCleR=mr('clé'), tSacR=mr('sac');
  const mq2=m('04-question'), cq2=['jaune','bleue','verte'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tTendR=ms('tends'), tTourR=ms('tourne'), tVerR=ms('verte'), tJauR=ms('jaune'), tBleR=ms('bleue'), tDing=ms('Ding'), tDong=ms('dong'), tBon=ms('Bon'), tPl=tDing-.35;
  const mA=m('05-appris'), tDrA=mA('droite'), tGaA=mA('gauche'), tMaD=mA('droite',2), tMaG=mA('gauche',2), tPouce=ap+DUR['05-appris']+.35;
  const finTitre=tSal-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, melP=(p,q,u)=>p.map((v,i)=>mel(v,q[i],u));

  /* ============ la 3D (suffixe PZ) ============ */
  const TR=contour(.018,0x2b1a12), TRF=contour(.009,0x2b1a12), v3=(x,y,z)=>new THREE.Vector3(x,y,z), boite=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,5,r), groupe=(p,...pos)=>{ const g=new THREE.Group(); p.add(g); if(pos.length) g.position.set(...pos); return g; };
  const MAT={peau:toon(0xc98a52),veste:toon(0x12a5b8),vesteF:toon(0x0b7285),pant:toon(0x364a7d),chauss:toon(0xf8f9fa),chev:toon(0x3b2116),casque:toon(0xffd43b),casqueF:toon(0xf08c00),gris:toon(0xe9ecef),sac:toon(0xe8590c),sacF:toon(0xb23c00),noir:toon(0x23272e),acier:toon(0x9aa5b1),cadre:toon(0xc2255c),
    carton:toon(0xf1d3a1),croute:toon(0xd98e3f),fromage:toon(0xffd76a),tomate:toon(0xe03131),olive:toon(0x2b8a3e),or:toon(0xffc922),joue:toon(0xef8f7a),feu:toon(0xff3b3b)};
  const ROUGE_PZ=0xe8202a, BLEU_PZ=0x1f6fe5;
  function barre(p,a,b,r,mat){ const A=v3(...a), B=v3(...b), L=A.distanceTo(B), k=piece(p,new THREE.CylinderGeometry(r,r,L,12),mat,null,TRF); k.position.copy(A).add(B).multiplyScalar(.5); k.quaternion.setFromUnitVectors(v3(0,1,0),B.sub(A).normalize()); return k; }
  /* une main : ouverte (paume, quatre doigts, le pouce vers le corps) ou fermée ; cote = le signe de x dans le repère de la personne */
  function mainPZ(p,cote){ const g=groupe(p), mat=toon(0xc98a52), poignet=toon(0x12a5b8), o=groupe(g), q=groupe(g); const poi=piece(g,new THREE.CylinderGeometry(.15,.165,.17,16),poignet,[0,-.14,0],TR);
    piece(o,ell(.155,.18,.095),mat,[0,.05,0],TR); for(let i=0;i<4;i++){ const d=groupe(o,-.108+.072*i,.17,0), geo=new THREE.CapsuleGeometry(.05,.16-.02*Math.abs(i-1.5),5,12); geo.translate(0,.09,0); d.rotation.z=(1.5-i)*.17; piece(d,geo,mat,null,TR); }
    const d=groupe(o,-cote*.12,.0,0), gp=new THREE.CapsuleGeometry(.056,.13,5,12); gp.translate(0,.1,0); d.rotation.z=cote*.95; piece(d,gp,mat,null,TR); piece(q,ell(.17,.16,.16),mat,[0,.03,0],TR); return {g,o,q,mat,poignet,poi}; }
  /* une personne debout, haute de 3,95 ; elle regarde vers +z */
  function personnePZ({veste=MAT.veste,vesteF=MAT.vesteF,peau=MAT.peau,chev=MAT.chev,casque=true,pant=MAT.pant}={}){ const ext=groupe(scene3d), G=groupe(ext);
    piece(G,ell(.4,.32,.27),pant,[0,1.76,0],TR); piece(G,boite(.86,1.22,.5,.22),veste,[0,2.32,0],TR); for(const [y,h,k] of [[2.04,.105,MAT.gris],[2.17,.055,vesteF]]) piece(G,boite(.876,1.22,.516,.22).scale(1,h,1),k,[0,y,0],null);   /* les bandes suivent la rondeur de la veste */
    piece(G,new THREE.CylinderGeometry(.13,.15,.3,16),peau,[0,3.0,0],TRF); piece(G,new THREE.TorusGeometry(.19,.07,10,24).rotateX(PI/2),vesteF,[0,2.92,0],TRF);
    const T=groupe(G,0,3.38,0); piece(T,ell(.37,.42,.37),peau,null,TR); for(const s of [-1,1]) piece(T,ell(.07,.1,.06),peau,[s*.37,-.04,0],TRF);
    piece(T,ell(.41,.38,.35),chev,[0,-.04,-.11],TR); for(const s of [-1,1]){ for(let i=0;i<3;i++) piece(T,ell(.115-.012*i,.12,.11-.01*i),chev,[s*(.33+.03*i),-.3-.17*i,-.12],TRF); piece(T,ell(.08,.05,.08),MAT.cadre,[s*.395,-.74,-.12],TRF); piece(T,ell(.06,.08,.06),chev,[s*.4,-.83,-.12],TRF); }
    if(casque){ const hg=new THREE.SphereGeometry(1,36,20,0,PI*2,0,PI*.52).scale(.48,.44,.52); piece(T,hg,MAT.casque,[0,.1,-.02],TR); piece(T,new THREE.TorusGeometry(.475,.04,10,40).rotateX(PI/2).scale(1,1,1.08),MAT.casqueF,[0,.09,-.02],TRF);
      for(const x of [-.24,0,.24]){ const a=new Tube(T,()=>.035,MAT.casqueF,{seg:18,rad:8,trait:null}), P=[]; for(let i=0;i<=8;i++){ const u=-1.2+i*.3, k=Math.sqrt(1-(x/.48)**2); P.push(v3(x,.1+.445*k*Math.cos(u),-.02+.525*k*Math.sin(u))); } a.maj(P); }
      for(const s of [-1,1]){ const a=new Tube(T,()=>.022,MAT.noir,{seg:10,rad:6,trait:null}); a.maj([v3(s*.39,.06,.1),v3(s*.36,-.2,.16),v3(s*.16,-.41,.2)]); } }
    else piece(T,new THREE.SphereGeometry(1,36,20,0,PI*2,0,PI*.46).scale(.42,.47,.42),chev,[0,.02,-.03],TR);
    for(const s of [-1,1]){ piece(T,ell(.058,.082,.03),MAT.noir,[s*.135,.0,.345],null); piece(T,ell(.02,.026,.02),MAT.chauss,[s*.135-.018,.03,.372],null); piece(T,ell(.075,.048,.03),MAT.joue,[s*.235,-.14,.275],null); }
    piece(T,ell(.045,.042,.05),peau,[0,-.08,.37],TRF); { const a=new Tube(T,()=>.02,MAT.noir,{seg:12,rad:6,trait:null}); a.maj([v3(-.14,-.17,.325),v3(-.07,-.225,.335),v3(0,-.24,.34),v3(.07,-.225,.335),v3(.14,-.17,.325)]); }
    /* le sac de livraison, avec ses bretelles */
    const sacG=groupe(G,0,2.3,-.52); sacPZ(sacG); for(const s of [-1,1]){ const a=new Tube(sacG,()=>.05,MAT.sacF,{seg:14,rad:8,trait:TRF}); a.maj([v3(s*.25,.5,.2),v3(s*.27,.68,.5),v3(s*.29,.42,.8),v3(s*.33,-.1,.78),v3(s*.4,-.42,.5)]); }
    const bras={}, jambes=[]; for(const [n,s] of [['d',-1],['g',1]]){ bras[n]={t:new Tube(G,u=>.145-.02*u,veste,{seg:18,rad:12,trait:TR}),m:mainPZ(G,s),s}; const pd=groupe(G); piece(pd,ell(.15,.11,.26),MAT.chauss,[0,.1,.07],TR); piece(pd,ell(.155,.05,.27),MAT.sacF,[0,.045,.07],null); jambes.push({t:new Tube(G,u=>.18-.05*u,pant,{seg:18,rad:12,trait:TR}),pd,s}); }
    return {ext,G,T,sacG,bras,jambes,
      /* d, g = [main, coude, angle de la main, ouverte ?] ; gants ; pieds = [[x, y, z] droit, gauche] ; sac */
      maj({d=REPOS.d,g=REPOS.g,gants=true,pieds=[[-.23,0,0],[.23,0,0]],genou=.06,sac=false,tetY=0,tetZ=0}={}){ sacG.visible=sac; T.rotation.set(0,tetY,tetZ);
        for(const [n,P] of [['d',d],['g',g]]){ const b=bras[n], [p,k,rz,ouv]=P, e=v3(b.s*.36,2.72,0), M=v3(...p), C=v3(...k), av=!ouv&&M.z>.5; b.t.maj([e,e.clone().lerp(C,.55),C,C.clone().lerp(M,.55),av?M.clone().add(v3(0,0,-.08)):M.clone().add(v3(Math.sin(rz)*.12,-Math.cos(rz)*.12,0))]); b.m.poi.visible=!av; b.m.g.position.copy(M); b.m.g.rotation.set(0,0,rz); b.m.o.visible=!!ouv; b.m.q.visible=!ouv;
          b.m.mat.color.set(gants?(n==='d'?ROUGE_PZ:BLEU_PZ):peau.color); b.m.poignet.color.set(gants?(n==='d'?0xa5121a:0x124a9e):veste.color); }
        jambes.forEach((j,i)=>{ const [x,y,z]=pieds[i], h=v3(j.s*.2,1.68,0), c=v3(x,y+.2,z), k=h.clone().lerp(c,.5); k.z+=genou; j.t.maj([h,h.clone().lerp(k,.6),k,k.clone().lerp(c,.6),c]); j.pd.position.set(x,y,z); }); } }; }
  function sacPZ(p){ piece(p,boite(1,1.08,.52,.1),MAT.sac,null,TR); piece(p,boite(1.02,.26,.56,.08),MAT.sacF,[0,.44,0],TRF); piece(p,boite(.68,.4,.1,.05),MAT.sacF,[0,-.24,-.28],TRF); piece(p,boite(.8,.075,.03,.012),MAT.gris,[0,.16,-.268],null); const a=new Tube(p,()=>.04,MAT.noir,{seg:14,rad:8,trait:TRF}); a.maj([v3(-.16,.55,0),v3(-.13,.72,0),v3(.13,.72,0),v3(.16,.55,0)]); }
  /* la pizza dans sa boîte ouverte : à plat, on la voit d'en haut (+y) */
  function pizzaPZ(p){ const g=groupe(p); piece(g,boite(1.36,.1,1.36,.04),MAT.carton,null,TR); for(const [x,z,w,d] of [[0,.66,1.36,.05],[0,-.66,1.36,.05],[.66,0,.05,1.36],[-.66,0,.05,1.36]]) piece(g,boite(w,.17,d,.02),MAT.carton,[x,.07,z],TRF);
    piece(g,new THREE.CylinderGeometry(.58,.58,.1,40),MAT.croute,[0,.1,0],TRF); piece(g,new THREE.CylinderGeometry(.5,.5,.1,40),MAT.fromage,[0,.118,0],null);
    for(const [r,a] of [[.33,.3],[.33,1.56],[.33,2.82],[.33,4.07],[.33,5.33],[0,0]]) piece(g,new THREE.CylinderGeometry(.115,.115,.04,20),MAT.tomate,[r*Math.cos(a),.175,r*Math.sin(a)],TRF); for(const [r,a] of [[.2,.95],[.2,3.4],[.42,2.2],[.42,4.7],[.42,.93]]) piece(g,ell(.05,.03,.035),MAT.olive,[r*Math.cos(a),.18,r*Math.sin(a)],null); return g; }
  function clePZ(p){ const g=groupe(p); piece(g,new THREE.TorusGeometry(.25,.085,12,32),MAT.or,[0,.62,0],TR); piece(g,new THREE.CylinderGeometry(.075,.075,1.0,14),MAT.or,[0,-.12,0],TR); for(const [y,l] of [[-.52,.25],[-.32,.18]]) piece(g,boite(l,.13,.12,.03),MAT.or,[.05+l/2,y,0],TR); return g; }
  /* le vélo, l'avant vers +z, une grosse caisse à l'arrière */
  function veloPZ(){ const ext=groupe(scene3d), G=groupe(ext), roues=[]; for(const z of [-1.0,1.2]){ const r=groupe(G,0,.7,z); piece(r,new THREE.TorusGeometry(.61,.08,12,40).rotateY(PI/2),MAT.noir,null,null); for(let i=0;i<5;i++){ const a=i*PI/5; barre(r,[0,.58*Math.cos(a),.58*Math.sin(a)],[0,-.58*Math.cos(a),-.58*Math.sin(a)],.014,MAT.gris); } piece(r,new THREE.CylinderGeometry(.07,.07,.2,12).rotateZ(PI/2),MAT.acier,null,TRF); roues.push(r); }
    const b=(a,q,r=.055,k=MAT.cadre)=>barre(G,a,q,r,k); b([0,.72,0],[0,1.6,-.34]); b([0,.72,0],[0,1.5,.86]); b([0,1.42,-.27],[0,1.62,.84]); for(const s of [-1,1]){ b([s*.1,.7,-1],[0,.72,0],.035); b([s*.1,.7,-1],[0,1.45,-.3],.035); b([s*.1,.7,1.2],[s*.08,1.4,.93],.04); } b([0,1.35,.95],[0,2.02,.7],.05,MAT.acier); b([-.78,2.03,.62],[.78,2.03,.62],.045,MAT.acier); for(const s of [-1,1]) b([s*.6,2.03,.62],[s*.92,2.03,.62],.065,MAT.noir);
    piece(G,ell(.17,.075,.27),MAT.noir,[0,1.64,-.36],TRF); piece(G,new THREE.CylinderGeometry(.17,.17,.05,20).rotateZ(PI/2),MAT.acier,[-.1,.72,0],TRF); for(const s of [-1,1]) b([s*.3,1.38,-1.7],[s*.3,1.38,-.55],.03,MAT.acier); for(const s of [-1,1]) b([s*.12,.7,-1],[s*.3,1.38,-1.25],.03,MAT.acier);
    const cs=groupe(G,0,1.82,-1.27); piece(cs,boite(1.24,.84,1.04,.08),MAT.sac,null,TR); piece(cs,boite(1.29,.15,1.09,.05),MAT.sacF,[0,.41,0],TRF); piece(cs,boite(1.0,.08,.03,.012),MAT.gris,[0,.16,-.52],null); piece(cs,boite(.03,.08,.8,.012),MAT.gris,[.62,.16,0],null); piece(cs,boite(.03,.08,.8,.012),MAT.gris,[-.62,.16,0],null); piece(cs,boite(.3,.13,.06,.03),MAT.feu,[0,-.2,-.53],TRF);
    /* le pédalier : deux manivelles opposées */
    const ped=groupe(G,0,.72,0); for(const s of [-1,1]){ barre(ped,[s*.16,0,0],[s*.16,0,s*.3],.03,MAT.acier); piece(ped,boite(.22,.05,.16,.02),MAT.noir,[s*.27,0,s*.3],TRF); } return {ext,G,roues,ped}; }

  const REPOS={d:[[-.66,1.66,.06],[-.62,2.2,-.06],PI-.12,1],g:[[.66,1.66,.06],[.62,2.2,-.06],-PI+.12,1]}, LEVE={d:[[-.82,3.78,0],[-.86,3.05,0],.1,1],g:[[.82,3.78,0],[.86,3.05,0],-.1,1]}, TEND={d:[[-1.56,2.82,0],[-.95,2.72,0],PI/2,1],g:[[1.56,2.82,0],[.95,2.72,0],-PI/2,1]};
  const poseP=(a,b,u)=>[melP(a[0],b[0],u),melP(a[1],b[1],u),mel(a[2],b[2],u),u>.5?b[3]:a[3]];
  /* bras au passage : on lève par le côté, jamais à travers le corps */
  const monte=(n,u,H=LEVE)=>u<.5?poseP(REPOS[n],TEND[n],u*2):poseP(TEND[n],H[n],u*2-1);

  const S=personnePZ(), V=veloPZ(), CLI=personnePZ({veste:toon(0x9775fa),vesteF:toon(0x6741d9),peau:toon(0xf2c49b),chev:toon(0xc2571a),casque:false,pant:toon(0x5c4a3d)}), PIZ=pizzaPZ(scene3d), CLE=clePZ(scene3d);
  const NOTRES=[S.ext,V.ext,CLI.ext,PIZ,CLE], cacher=()=>NOTRES.forEach(o=>o.visible=false);
  let PLA=null;   /* le cadrage de la scène en cours : {sol, ech} */
  /* un personnage loin du milieu serait vu un peu de côté : on le tourne pour que PI soit VRAIMENT de dos, où qu'il soit dans l'image */
  const versCam=px=>-Math.atan((px-960)/(HAUTEUR/(2*Math.tan(PI/9))));
  /* poser un groupe : ses pieds au pixel (px, py), e = pixels par unité, ry = où il regarde (0 vers nous, PI de dos), tilt = vu d'un peu plus haut */
  function poser(o,px,py,e,ry=0,{tilt=0,lean=0,z=0}={}){ const {sol,ech}=PLA; o.ext.visible=true; o.ext.position.set((px-960)/ech,(sol-py)/ech,z); o.ext.scale.setScalar(e/ech); o.ext.rotation.set(tilt,0,lean); o.G.rotation.set(0,ry+versCam(px),0); }
  function poserObjet(o,px,py,e,rx=0,ry=0,rz=0,z=0){ const {sol,ech}=PLA; o.visible=true; o.position.set((px-960)/ech,(sol-py)/ech,z); o.scale.setScalar(e/ech); o.rotation.set(rx,ry,rz); }
  /* Salomé pédale : bd, bg = le bras droit, le bras gauche, 0 sur le guidon, 1 tendu ; dist = le chemin parcouru */
  const GUIDON={d:[[-.76,2.06,.98],[-.84,2.3,.5],.9,0],g:[[.76,2.06,.98],[.84,2.3,.5],-.9,0]};
  function rouler(px,py,e,ry,{bd=0,bg=0,dist=0,lean=0,tilt=.2}={}){ poser(V,px,py,e,ry,{tilt,lean}); ry+=versCam(px); V.roues.forEach(r=>r.rotation.x=dist/.68); const a=dist*1.1; V.ped.rotation.x=a; const pied=s=>[s*.27,.74-s*.3*Math.sin(a),s*.3*Math.cos(a)+.3];
    S.ext.visible=true; S.ext.position.copy(V.ext.position); S.ext.scale.copy(V.ext.scale); S.ext.rotation.copy(V.ext.rotation); S.G.rotation.set(0,ry,0); S.G.position.set(Math.sin(ry)*-.36,0,Math.cos(ry)*-.36);
    S.maj({d:poseP(GUIDON.d,TEND.d,bd),g:poseP(GUIDON.g,TEND.g,bg),pieds:[pied(-1),pied(1)],genou:.42}); }
  const debout=(px,py,e,ry,p)=>{ S.G.position.set(0,0,0); poser(S,px,py,e,ry); S.maj(p); };
  /* Ti Margo de dos, ses deux mains : d, g = 0 en bas, 1 levée ; tend = le bras droit tendu sur le côté. Sa main droite (P.mg) est à droite de l'écran quand il est de dos. */
  let mainOuv=null; const pM0=poserMain; poserMain=function(M,nom,k){ if(M===mainG&&mainOuv!==null){ pM0(M,'ouverte',k); M.pouce.position.set(-.13,-.01,.03); M.pouce.rotation.z=-1; M.g.rotation.z=.1+mainOuv; return; } pM0(M,nom,k); };
  const BAS_TM=[[.74,1.24,.1],[.74,1.72,-.02]], HAUT_TM=[[.92,2.98,.12],[.92,2.05,0]], COTE_TM=[[1.42,2.2,.1],[.86,2.12,0]];
  function mainsDos(P,{d=0,g=0,tend=0}){ const pose=(u,t)=>{ const h=t>0?[melP(BAS_TM[0],COTE_TM[0],t),melP(BAS_TM[1],COTE_TM[1],t)]:u<.5?[melP(BAS_TM[0],COTE_TM[0],u*2),melP(BAS_TM[1],COTE_TM[1],u*2)]:[melP(COTE_TM[0],HAUT_TM[0],u*2-1),melP(COTE_TM[1],HAUT_TM[1],u*2-1)]; return [h,t>0?PI*(1-t)+PI/2*t:PI*(1-u)]; };
    const [a,ra]=pose(d,tend), [b,rb]=pose(g,0); P.mg.set(-a[0][0],a[0][1],a[0][2]); P.cg.set(-a[1][0],a[1][1],a[1][2]); mainOuv=ra; P.gesteD='ouverte'; P.md.set(...b[0]); P.cd.set(...b[1]); P.tourneD=-rb; P.tetY=0; P.tetZ=0; P.ty=0; }

  /* ---------- la couche de dessus : au-dessus de la 3D, sous la carte ---------- */
  const DES=document.createElement('canvas'); DES.pleinGF=true; DES.width=LARGEUR; DES.height=HAUTEUR; DES.style.cssText='position:fixed;left:0;top:0;z-index:3;'; document.body.append(DES); const D=DES.getContext('2d');
  function haloPZ(c,x,y,r,l,k='255,214,64'){ if(l<=0) return; const g=c.createRadialGradient(x,y,r*.2,x,y,r); g.addColorStop(0,`rgba(${k},${.95*l})`); g.addColorStop(.55,`rgba(${k},${.55*l})`); g.addColorStop(1,`rgba(${k},0)`); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  function raysPZ(c,x,y,r,l,T,k='#fff'){ if(l<=0) return; c.save(); c.strokeStyle=k; c.globalAlpha=l; c.lineWidth=9; c.lineCap='round'; for(let i=0;i<9;i++){ const a=i*PI*2/9+T*.35, d=r+8*Math.sin(T*5); c.beginPath(); c.moveTo(x+d*Math.cos(a),y+d*Math.sin(a)); c.lineTo(x+(d+26)*Math.cos(a),y+(d+26)*Math.sin(a)); c.stroke(); } c.restore(); }
  function vapeurPZ(c,x,y,T,l=1,s=1){ if(l<=0) return; c.save(); c.lineCap='round'; for(let i=-1;i<=1;i++){ const u=(T*.55+i*.33+1)%1; c.strokeStyle=`rgba(255,255,255,${.85*l*Math.sin(u*PI)})`; c.lineWidth=15*s; const x0=x+i*56*s, y0=y-u*70*s; c.beginPath(); c.moveTo(x0,y0); c.bezierCurveTo(x0+26*s,y0-26*s,x0-26*s,y0-54*s,x0,y0-84*s); c.stroke(); } c.restore(); }

  /* ============ les décors ============ */
  const ciel=(c,h)=>{ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#4a3a8c'); g.addColorStop(.55,'#d46a8b'); g.addColorStop(1,'#ffc27a'); c.fillStyle=g; c.fillRect(0,0,1920,h); };
  const etoilesPZ=(c,h)=>{ for(let k=0;k<34;k++){ const x=(k*k*173+k*317+60)%1920, y=20+(k*k*61+k*89)%h; c.fillStyle=`rgba(255,250,220,${.55+.4*((k*7)%5)/5})`; c.beginPath(); c.arc(x,y,2.5+k%3,0,7); c.fill(); } };
  const lunePZ=(c,x,y,r)=>{ c.save(); c.shadowColor='#fff3bf'; c.shadowBlur=50; c.fillStyle='#fff6d0'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); };
  /* une maison de face : (x, b) = le milieu du bas ; w = sa largeur ; haute de 1,24 w */
  const MAIS={jaune:['#ffd43b','#c77700','#7a4a00'],bleue:['#3b8ef0','#0b4a8f','#062b57'],verte:['#40c057','#1b6e2d','#0f431b']};
  function maisonPZ(c,x,b,w,nom,{lueur=0,porte=0,ep=6}={}){ const [mur,toit,trait]=MAIS[nom], h=w*.74, H=w*.5; c.save(); c.translate(x,b); c.lineJoin='round';
    const corps=()=>{ c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w/2,-h); c.lineTo(-w*.6,-h); c.lineTo(0,-h-H); c.lineTo(w*.6,-h); c.lineTo(w/2,-h); c.lineTo(w/2,0); c.closePath(); };
    if(lueur>0){ c.save(); c.globalAlpha=lueur; c.shadowColor='#fff3a0'; c.shadowBlur=60; c.strokeStyle='#fff3a0'; c.lineWidth=ep*3.4; corps(); c.stroke(); c.stroke(); c.restore(); }
    c.strokeStyle=trait; c.lineWidth=ep; c.fillStyle='#a5452f'; c.beginPath(); c.rect(w*.24,-h-H*.86,w*.13,H*.6); c.fill(); c.stroke();
    c.fillStyle=mur; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke(); c.fillStyle=toit; c.beginPath(); c.moveTo(-w*.6,-h+2); c.lineTo(0,-h-H); c.lineTo(w*.6,-h+2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(0,-h-H*.36,w*.085,0,7); c.fill(); c.stroke();
    for(const s of [-1,1]){ const u=s*w*.31-w*.1; c.fillStyle='#fff3bf'; c.beginPath(); c.rect(u,-h*.76,w*.2,h*.36); c.fill(); c.stroke(); c.lineWidth=ep*.6; c.beginPath(); c.moveTo(u+w*.1,-h*.76); c.lineTo(u+w*.1,-h*.4); c.moveTo(u,-h*.58); c.lineTo(u+w*.2,-h*.58); c.stroke(); c.lineWidth=ep; }
    c.fillStyle=porte>0?'#fff3bf':'#8a4b25'; c.beginPath(); c.roundRect(-w*.115,-h*.62,w*.23,h*.62,[w*.1,w*.1,0,0]); c.fill(); c.stroke(); if(!porte){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(w*.065,-h*.28,w*.016,0,7); c.fill(); } c.restore(); }
  const arbrePZ=(c,x,b,s)=>{ c.fillStyle='#6b3f22'; c.strokeStyle='#3d2412'; c.lineWidth=5; c.beginPath(); c.rect(x-11*s,b-80*s,22*s,80*s); c.fill(); c.stroke(); c.fillStyle='#3f8f55'; c.strokeStyle='#1d4d2b'; c.beginPath(); for(const [dx,dy,r] of [[0,-150,58],[-42,-108,44],[42,-108,44]]){ c.moveTo(x+(dx+r)*s,b+dy*s); c.arc(x+dx*s,b+dy*s,r*s,0,7); } c.stroke(); c.fill(); };
  const lampePZ=(c,x,b,h)=>{ c.strokeStyle='#2b2f3a'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x,b); c.lineTo(x,b-h); c.stroke(); haloPZ(c,x,b-h-26,130,.7,'255,232,150'); c.fillStyle='#fff3bf'; c.lineWidth=6; c.beginPath(); c.arc(x,b-h-26,30,0,7); c.fill(); c.stroke(); };
  /* la rue, de face : accroche, 01 et fin ; des façades aux couleurs qui ne servent pas aux questions */
  const RUE=decorGF(c=>{ ciel(c,800); etoilesPZ(c,300); lunePZ(c,1700,120,52);
    const F=[[-60,330,'#f4a3b8',430,'#9c3d5c'],[270,300,'#ffe8cc',500,'#a3532b'],[570,350,'#c5b3f5',400,'#5f3dc4'],[920,300,'#ffd8a8',520,'#a3532b'],[1220,340,'#f7b7a3',440,'#a83e3e'],[1560,400,'#e3d0f7',480,'#6b4bb8']];
    for(const [x,w,mur,h,toit] of F){ c.strokeStyle='#4a2c3a'; c.lineWidth=5; c.fillStyle=mur; c.beginPath(); c.rect(x,780-h,w,h); c.fill(); c.stroke(); c.fillStyle=toit; c.beginPath(); c.moveTo(x-18,780-h); c.lineTo(x+w*.5,780-h-120); c.lineTo(x+w+18,780-h); c.closePath(); c.fill(); c.stroke();
      const n=w>320?3:2, pas=w/n; for(let i=0;i<n;i++) for(let j=0;j<2;j++){ const u=x+pas*(i+.5)-38, v=780-h+50+j*150; c.fillStyle=(i+j+w)%3?'#fff0a8':'#7e8bb8'; c.beginPath(); c.roundRect(u,v,76,96,8); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(u+38,v); c.lineTo(u+38,v+96); c.moveTo(u,v+48); c.lineTo(u+76,v+48); c.stroke(); c.lineWidth=5; } }
    c.fillStyle='#c9b6a6'; c.fillRect(0,770,1920,120); c.fillStyle='#8f7b70'; c.fillRect(0,878,1920,16); c.strokeStyle='rgba(90,60,50,.35)'; c.lineWidth=4; for(let x=40;x<1920;x+=150){ c.beginPath(); c.moveTo(x,772); c.lineTo(x-30,878); c.stroke(); } const g=c.createLinearGradient(0,890,0,1080); g.addColorStop(0,'#5d6275'); g.addColorStop(1,'#7c8297'); c.fillStyle=g; c.fillRect(0,894,1920,186); c.fillStyle='rgba(255,255,255,.75)'; for(let x=-40;x<1920;x+=260) c.fillRect(x,1046,150,13);
    lampePZ(c,90,800,470); lampePZ(c,1860,800,470); },true);

  /* le croisement vu de derrière le vélo. cx = le milieu du chemin ; BANDE = le chemin qui traverse [haut, bas] */
  const HORI=430, BANDE=[690,868], demi=y=>330*(y-330)/750;
  const CARREF=cx=>decorGF(c=>{ ciel(c,HORI+40); etoilesPZ(c,170); for(let k=0;k<15;k++){ const x=k*138-20, h=60+(k*53)%90; c.fillStyle='#7a4b86'; c.fillRect(x,HORI+30-h,112,h); c.beginPath(); c.moveTo(x-8,HORI+30-h); c.lineTo(x+56,HORI-10-h); c.lineTo(x+120,HORI+30-h); c.fill(); c.fillStyle='#ffdf8e'; c.fillRect(x+30,HORI+48-h,18,22); c.fillRect(x+66,HORI+48-h,18,22); }
    let g=c.createLinearGradient(0,HORI,0,1080); g.addColorStop(0,'#5f9b58'); g.addColorStop(1,'#83c06a'); c.fillStyle=g; c.fillRect(0,HORI+28,1920,1080); c.strokeStyle='rgba(35,90,45,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*173)%1920, y=HORI+60+(k*97)%560; c.beginPath(); c.moveTo(x,y); c.lineTo(x-7,y-16); c.moveTo(x,y); c.lineTo(x+7,y-16); c.stroke(); }
    const [a,b]=BANDE, Y0=505, route=()=>{ c.beginPath(); c.moveTo(cx-demi(1080),1080); c.lineTo(cx-demi(b)-34,b); c.lineTo(-20,b); c.lineTo(-20,a); c.lineTo(cx-demi(a)-14,a); c.lineTo(cx-demi(Y0),Y0); c.lineTo(cx+demi(Y0),Y0); c.lineTo(cx+demi(a)+14,a); c.lineTo(1940,a); c.lineTo(1940,b); c.lineTo(cx+demi(b)+34,b); c.lineTo(cx+demi(1080),1080); c.closePath(); };
    c.lineJoin='round'; c.strokeStyle='#e8dccb'; c.lineWidth=22; route(); c.stroke(); g=c.createLinearGradient(0,Y0,0,1080); g.addColorStop(0,'#5d6275'); g.addColorStop(1,'#7c8297'); c.fillStyle=g; route(); c.fill();
    c.fillStyle='rgba(255,255,255,.85)'; for(const [y,h] of [[925,52],[1020,60],[640,26],[590,20],[548,15]]){ const w0=demi(y)*.07, w1=demi(y+h)*.07; c.beginPath(); c.moveTo(cx-w0,y); c.lineTo(cx+w0,y); c.lineTo(cx+w1,y+h); c.lineTo(cx-w1,y+h); c.closePath(); c.fill(); } for(let k=0;k<12;k++) for(const s of [-1,1]) c.fillRect(cx+s*(300+k*150)-42,775,84,12); },true);
  const CX2=960, CXQ=640, C2=CARREF(CX2), CQ=CARREF(CXQ), decor2=c=>{ C2(c); arbrePZ(c,250,650,1.15); arbrePZ(c,470,620,.8); arbrePZ(c,1450,620,.8); arbrePZ(c,1690,650,1.15); };
  const LARG=236, MQ=[[186,684,'jaune'],[CXQ,512,'bleue'],[1088,684,'verte']];
  function decorQ(c,T,l=[0,0,0]){ CQ(c); MQ.forEach(([x,b,n],i)=>maisonPZ(c,x,b,LARG*(1+.05*l[i]),n,{lueur:l[i]})); }
  /* où est le vélo : il monte, il tourne vraiment du côté s (+1 à droite, -1 à gauche), il file ; d = la distance en pixels */
  function trajet(cx,s,d,{y0=1000,yT=812,R=110,e0=165,e1=138}={}){ const L1=y0-yT-R, La=R*PI/2; let x=cx,y=y0-d,ry=PI,k=0; if(d>L1){ const a=Math.min(1,(d-L1)/La)*PI/2; x=cx+s*R*(1-Math.cos(a)); y=yT+R-R*Math.sin(a); ry=PI-s*a; k=Math.sin(Math.min(1,(d-L1)/La)*PI); if(d>L1+La) x+=s*(d-L1-La); } return {x,y,ry,e:mel(e0,e1,Math.min(1,Math.max(0,(y0-y)/(y0-yT)))),lean:-s*.13*k}; }
  const ombreV=(c,p)=>{ c.fillStyle='rgba(20,20,45,.32)'; c.beginPath(); const a=Math.abs(Math.sin(p.ry)); c.ellipse(p.x,p.y+6,p.e*(.55+1.1*a),p.e*(.46-.24*a),0,0,7); c.fill(); };
  const ombreD=(c,x,y,e)=>{ c.fillStyle='rgba(30,20,50,.3)'; c.beginPath(); c.ellipse(x,y+3,e*.62,e*.12,0,0,7); c.fill(); };

  /* ============ les scènes ============ */
  const TM={rue:{x:330,sol:1010,ech:188,ry:.14},mains:{x:640,sol:1022,ech:222,ry:PI},cache:{x:-3000,sol:1022,ech:182,ry:0},q1:{x:258,sol:1040,ech:109,ry:PI},q2:{x:222,sol:1050,ech:92,ry:PI}};
  function plein(T){ const p=cadreT(T); return T>=s1&&T<tPl?{...p,ry:p.ry+versCam(p.x)*p.ry/PI}:p; }
  function cadreT(T){ if(T<s1){ const u=passe(T,.05,1.45); return {...TM.rue,x:mel(-330,TM.rue.x,u),ry:mel(1.1,TM.rue.ry,passe(T,1.0,1.6))}; } if(T<s2) return {...TM.mains,ry:PI*passe(T,tDerr-.55,tDerr+.55)}; if(T<q1) return TM.cache; if(T<q2) return TM.q1; if(T<tPl) return TM.q2; if(T<ap) return TM.rue; if(T<tPouce) return TM.cache; return TM.rue; }

  const TIENT2={d:[[-.7,2.06,.72],[-.78,2.02,.3],.5,0],g:[[.7,2.06,.72],[.78,2.02,.3],-.5,0]};
  function bullePZ(c,T){ const z=zoom(T,tPour,.4)*(T>tOnA-.5?1-passe(T,tOnA-.5,tOnA-.15):1); if(z<=0) return; c.save(); c.fillStyle='#fff'; c.strokeStyle='#17452a'; c.lineWidth=6; for(const [x,y,r] of [[1128,322,13],[1172,288,20]]){ c.beginPath(); c.arc(x,y,r*z,0,7); c.fill(); c.stroke(); } c.translate(1420,206); c.scale(z,z); c.beginPath(); c.ellipse(0,0,232,172,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#7c8297'; c.lineWidth=58; c.lineCap='butt'; c.beginPath(); c.moveTo(-150,6); c.lineTo(150,6); c.moveTo(0,132); c.lineTo(0,-112); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=5; c.setLineDash([16,13]); c.beginPath(); c.moveTo(-150,6); c.lineTo(150,6); c.moveTo(0,132); c.lineTo(0,-112); c.stroke(); c.setLineDash([]);
    c.fillStyle='#fff'; c.strokeStyle='#c2255c'; c.lineWidth=8; c.beginPath(); c.arc(0,6,56,0,7); c.fill(); c.stroke(); c.fillStyle='#c2255c'; c.font=`900 88px ${getComputedStyle(document.body).fontFamily}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('?',0,12); c.restore(); }
  const SX=960, SE=176;
  function rue(c,T){ RUE(c); const fin=T>=tPouce, lv=fin?0:lumGF(T,tVel,tVel+1.1); haloPZ(c,1500,790,380,lv); ombreD(c,SX,1010,SE); c.fillStyle='rgba(30,20,50,.3)'; c.beginPath(); c.ellipse(1490,1012,330,20,0,0,7); c.fill();
    poser(V,1490,1010,170,PI/2+.32,{tilt:.05}); V.roues.forEach(r=>r.rotation.x=0); V.ped.rotation.x=.5;
    if(fin){ const u=passe(T,f-.1,f+.4); debout(SX,1010,SE,0,{gants:false,d:monte('d',u),g:REPOS.g,tetZ:.05*Math.sin(T*2)}); if(u>.9) S.bras.d.m.g.rotation.z=.1+.35*Math.sin(T*10); return; }
    haloPZ(c,SX,640,260,lumGF(T,tPiz-.2,tVel-.3)); debout(SX,1010,SE,0,{...TIENT2,gants:false,tetZ:.05*Math.sin(T*1.6),tetY:-.12}); poserObjet(PIZ,SX,1010-2.12*SE,SE,.62,0,0,.62*SE/PLA.ech); vapeurPZ(D,SX,596,T,.7+.3*lumGF(T,tPiz-.2,tVel),.52); bullePZ(c,T); }

  const SM=1290, EM=212, H1=[SM+.82*EM,1022-3.86*EM], HG1=[SM-.82*EM,H1[1]], E9=222*.9, TH=[640+.92*E9,1022-3.02*E9], TG=[640-.92*E9,TH[1]];
  function mains(c,T){ RUE(c); ombreD(c,SM,1020,EM); const d=passe(T,tL1-.1,tL1+.75)*(1-passe(T,tMaint-.05,tMaint+.65)), g=passe(T,tL2-.1,tL2+.75), ro='255,120,120', bl='120,190,255';
    const lr=Math.max(lumGF(T,tRouge-.1,tT1-.3),lumGF(T,tMeme-.2,tMaint-.1)), l2=lumGF(T,tMeme-.2,tMaint-.1), lb=lumGF(T,tBleu-.1,tT2-.3), l3=lumGF(T,tT2+.8,s2); haloPZ(c,...H1,170,lr,ro); raysPZ(c,...H1,96,lr,T); haloPZ(c,...TH,170,l2,ro); raysPZ(c,...TH,88,l2,T);
    haloPZ(c,...HG1,170,Math.max(lb,l3),bl); raysPZ(c,...HG1,96,Math.max(lb,l3),T); haloPZ(c,...TG,170,l3,bl); raysPZ(c,...TG,88,l3,T); debout(SM,1022,EM,PI,{d:monte('d',d),g:monte('g',g)}); }

  function tourne(c,T){ decor2(c); const une=T<tEt-.1, s=une?1:-1, t0=une?s2-.6:tEt-.05, t1=une?tTd-.15:tTg-.35, tT=(une?tTourD:tTourG)-.15, tB=une?tTd:tTg; const arr=1-passe(T,t0,t1), dt=Math.max(0,T-tT), dd=640*dt*dt/(dt+.45);
    const p=trajet(CX2,s,-arr*560+dd), b=passe(T,tB-.1,tB+.55)*(1-passe(T,tT+.55,tT+1.0)); ombreV(c,p); if(dd<60) haloPZ(c,p.x+s*1.56*p.e,p.y-2.9*p.e,140,lumGF(T,tB+.5,tT+.3),s>0?'255,120,120':'120,190,255');
    rouler(p.x,p.y,p.e,p.ry,{bd:s>0?b:0,bg:s<0?b:0,dist:(dd-arr*560)/p.e,lean:p.lean}); }

  /* Q1 : Salomé de dos, sans gants */
  const SQ=822, EQ=212, YQ=1046, PG={g:[[.9,2.02,-.5],[.86,1.92,.0],-1.1,0],d:[[-1.12,2.36,-.1],[-.72,2.08,.06],1.1,0]}, ptF=(x,y,r=40)=>({type:'disque',t:0,x:x-Math.cos(-2.2)*(r+9+14*1.05),y:y-Math.sin(-2.2)*(r+9+14*1.05)});
  const PIXP=[SQ-1.5*EQ,YQ-2.42*EQ], PIXK=[SQ+1.12*EQ,YQ-2.36*EQ], PASTQ=[ptF(PIXP[0]-96,PIXP[1]-196),ptF(PIXK[0]+94,PIXK[1]-150),ptF(SQ,YQ-2.52*EQ)];
  function objets(l=[0,0,0]){ poserObjet(PIZ,...PIXP,EQ*.98*(1+.06*l[0]),1.0,0,0,.25); poserObjet(CLE,PIXK[0],PIXK[1],EQ*1.12*(1+.06*l[1]),0,0,-.06,.06); S.sacG.scale.setScalar(1+.05*l[2]); }
  function scene3(c,T){ RUE(c); c.fillStyle='rgba(38,26,70,.28)'; c.fillRect(0,0,1920,1080); ombreD(c,SQ,YQ,EQ); const enR=T>=r1, l=[0,1,2].map(i=>enR?0:lumGF(T,cq1[i],cq1[i]+1.1));
    if(enR){ const lT=lumGF(T,tJeG+.6,tPiR+.9); l[0]=lumGF(T,tSaR,tCleR-.3); l[1]=lumGF(T,tCleR,tSacR-.4); l[2]=lumGF(T,tSacR); const m=TM.q1, e=m.ech*.9, hx=m.x-.92*e, hy=m.sol-3.02*e; haloPZ(c,hx,hy,112,lT); raysPZ(c,hx,hy,56,lT,T); }
    haloPZ(c,...PIXP,290,l[0]*.9); haloPZ(c,PIXK[0],PIXK[1]-30,240,l[1]*.95); debout(SQ,YQ,EQ,PI,{d:PG.d,g:PG.g,gants:false,sac:true}); objets(l);
    if(l[2]>0){ D.save(); D.globalAlpha=l[2]; D.strokeStyle='#ffd43b'; D.shadowColor='#ffb700'; D.shadowBlur=30; D.lineWidth=12; D.beginPath(); D.roundRect(SQ-.6*EQ,YQ-2.98*EQ,1.2*EQ,1.28*EQ,26); D.stroke(); D.restore(); }
    vapeurPZ(D,PIXP[0],PIXP[1]-150,T,.8,.7); K.pastilles(D,T,0,PASTQ,{r:40}); }

  /* Q2 */
  const PASTM=[ptF(MQ[0][0]-92,MQ[0][1]-268),ptF(MQ[1][0]-158,MQ[1][1]-196),ptF(MQ[2][0]+82,MQ[2][1]-268)], QT={y0:1010,yT:806,R:95,e0:118,e1:98}, XARR=905;
  function scene4(c,T){ const enR=T>=r2, l=[0,1,2].map(i=>enR?0:lumGF(T,cq2[i],cq2[i]+1.1)); if(enR){ l[0]=lumGF(T,tJauR,tBleR-.6); l[1]=lumGF(T,tBleR); l[2]=lumGF(T,tVerR,tJauR-.5); } decorQ(c,T,l);
    const arr=enR?0:1-passe(T,q2+.3,q2+2.9), Lt=(1010-806-95)+95*PI/2+(XARR-CXQ-95), dd=enR?Lt*passe(T,tTourR-.15,tVerR-.1):0, p=trajet(CXQ,1,-arr*260+dd,QT), b=enR?passe(T,tTendR+.1,tTendR+.75)*(1-passe(T,tTourR+.35,tTourR+.85)):0;
    if(enR){ const m=TM.q2, e=m.ech*.9, lt=lumGF(T,tTendR+.6,tTourR-.4); haloPZ(c,m.x+1.42*e,m.sol-2.25*e,96,lt); haloPZ(c,p.x+1.56*p.e,p.y-2.9*p.e,105,lt,'255,120,120'); }
    ombreV(c,p); rouler(p.x,p.y,p.e,p.ry,{bd:b,dist:(dd-arr*260)/p.e,lean:p.lean}); K.pastilles(D,T,1,PASTM,{r:40}); }

  /* la porte de la maison verte, en grand */
  const PX=1380, FACADE=decorGF(c=>{ c.fillStyle='#40c057'; c.fillRect(0,0,1920,880); c.strokeStyle='rgba(15,67,27,.32)'; c.lineWidth=5; for(let y=70;y<880;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } c.fillStyle='#1b6e2d'; c.fillRect(0,0,1920,56); c.fillStyle='#0f431b'; c.fillRect(0,56,1920,9);
    for(const x of [150,1666]){ haloPZ(c,x+105,330,260,.5,'255,240,170'); c.fillStyle='#fff3bf'; c.strokeStyle='#0f431b'; c.lineWidth=11; c.beginPath(); c.roundRect(x,190,210,290,14); c.fill(); c.stroke(); c.lineWidth=7; c.beginPath(); c.moveTo(x+105,190); c.lineTo(x+105,480); c.moveTo(x,335); c.lineTo(x+210,335); c.stroke(); c.fillStyle='#a5452f'; c.beginPath(); c.roundRect(x-14,488,238,44,8); c.fill(); c.stroke(); for(let k=0;k<5;k++){ c.fillStyle=['#ff8fc0','#ffffff','#ffd43b'][k%3]; c.beginPath(); c.arc(x+16+k*45,474,21,0,7); c.fill(); c.lineWidth=4; c.stroke(); c.lineWidth=7; } }
    c.fillStyle='#d9c8b6'; c.fillRect(0,880,1920,200); c.fillStyle='#8f7b70'; c.fillRect(0,872,1920,14); c.strokeStyle='rgba(90,60,50,.35)'; c.lineWidth=4; for(let x=60;x<2100;x+=190){ c.beginPath(); c.moveTo(x,888); c.lineTo(x-70,1080); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='#0f431b'; c.lineWidth=9; c.beginPath(); c.roundRect(PX-212,96,424,892,[30,30,0,0]); c.fill(); c.stroke(); const g=c.createLinearGradient(0,130,0,980); g.addColorStop(0,'#ffe9a8'); g.addColorStop(1,'#ffc96b'); c.fillStyle=g; c.beginPath(); c.roundRect(PX-180,128,360,860,[20,20,0,0]); c.fill(); c.stroke(); c.fillStyle='#a9744f'; c.beginPath(); c.rect(PX-232,984,464,34); c.fill(); c.stroke();
    /* la sonnette */ c.fillStyle='#fff3bf'; c.lineWidth=7; c.beginPath(); c.roundRect(PX-300,356,58,86,12); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.arc(PX-271,399,17,0,7); c.fill(); c.lineWidth=5; c.stroke(); },true);
  function scenePorte(c,T){ FACADE(c); const o=passe(T,tDong+.25,tDong+1.05), sx=880, e=196, pb=o>.6?passe(T,tDong+.8,tBon+.1):0;
    for(const t of [tDing,tDong]){ const u=(T-t)/.55; if(u>0&&u<1){ c.strokeStyle='#ffd43b'; c.lineCap='round'; c.lineWidth=11*(1-u*.6); for(let i=0;i<8;i++){ const a=i*PI/4+.2, r=50+u*34; c.beginPath(); c.moveTo(PX-271+r*Math.cos(a),399+r*Math.sin(a)); c.lineTo(PX-271+(r+20)*Math.cos(a),399+(r+20)*Math.sin(a)); c.stroke(); } } }
    ombreD(c,sx,1024,e); /* elle est tournée vers la porte, la boîte à bout de bras */
    const bx=1040+104*pb, by=1024-2.3*e; debout(sx,1024,e,.92,{gants:false,d:[[-.74+.32*pb,2.12,.9+.42*pb],[-.78+.18*pb,2.05,.3+.3*pb],.4,0],g:[[.5,2.12,.86+.4*pb],[.66,2.05,.4+.2*pb],-.4,0]}); poserObjet(PIZ,bx,by,e*.86,.6,0,0,.72); vapeurPZ(D,bx,by-85,T,.9,.62);
    if(o>.02){ poser(CLI,PX+8,992,e*.98,-.62); CLI.maj({gants:false,d:poseP(REPOS.d,[[-.62,2.16,.72],[-.72,2.1,.3],.5,1],pb),g:poseP(REPOS.g,[[.3,2.1,.95],[.62,2.05,.45],-.2,1],pb),tetZ:.06*Math.sin(T*3)}); CLI.ext.position.z=-.4; }
    if(o<1){ /* le battant de la porte s'ouvre vers la droite */ const w=360*(1-o*.93); D.save(); D.fillStyle='#8a4b25'; D.strokeStyle='#4d2812'; D.lineWidth=8; D.beginPath(); D.roundRect(PX+180-w,128,w,860,[20*(1-o),12,0,0]); D.fill(); D.stroke(); const k=w/360; D.fillStyle='#a5623a'; for(const [y,h] of [[190,300],[560,350]]){ D.beginPath(); D.roundRect(PX+180-w+46*k,y,w-92*k,h,10*k+1); D.fill(); D.lineWidth=5; D.stroke(); } D.fillStyle='#ffd43b'; D.beginPath(); D.ellipse(PX+180-w+26*k,560,16*k+1,16,0,0,7); D.fill(); D.stroke(); D.restore(); } }

  /* 05 : trois grands panneaux ; les personnages y sont toujours DE DOS */
  const P5=[40,662,1284], PW=596, PY=150, PH=780, PCX=P5.map(x=>x+PW/2);
  const FOND5=decorGF(c=>{ ciel(c,1080); etoilesPZ(c,1000); P5.forEach((x,i)=>{ c.save(); c.shadowColor='rgba(20,10,40,.5)'; c.shadowBlur=26; c.fillStyle='#fff'; c.beginPath(); c.roundRect(x,PY,PW,PH,34); c.fill(); c.restore(); c.save(); c.beginPath(); c.roundRect(x+14,PY+14,PW-28,PH-28,24); c.clip(); const g=c.createLinearGradient(0,PY,0,PY+PH); g.addColorStop(0,'#ffe3c2'); g.addColorStop(1,'#fff6e6'); c.fillStyle=g; c.fillRect(x,PY,PW,PH);
      if(i<2){ c.fillStyle='#d9c3e8'; c.fillRect(x,770,PW,220); } else { const m=x+PW/2; c.fillStyle='#83c06a'; c.fillRect(x,430,PW,640); c.fillStyle='#6b7084'; c.strokeStyle='#e8dccb'; c.lineWidth=14; const r=()=>{ c.beginPath(); c.moveTo(m-170,980); c.lineTo(m-118,800); c.lineTo(x-20,800); c.lineTo(x-20,640); c.lineTo(m-82,640); c.lineTo(m-46,430); c.lineTo(m+46,430); c.lineTo(m+82,640); c.lineTo(x+PW+20,640); c.lineTo(x+PW+20,800); c.lineTo(m+118,800); c.lineTo(m+170,980); c.closePath(); }; r(); c.stroke(); c.fill(); c.fillStyle='#fff'; for(const [y,h,w] of [[470,26,8],[540,34,10],[600,30,12]]) c.fillRect(m-w/2,y,w,h); for(const u of [-250,-170,130,210]) c.fillRect(m+u,714,50,10); } c.restore(); }); },true);
  let PHOTOS=null;
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tDrA-.3,tGaA-.6),lumGF(T,tGaA-.3)]; vifs[2]=Math.max(vifs[0],vifs[1]);
    [0,1].forEach(i=>{ const im=PHOTOS[i?'duoG':'duoD'], y=PY+PH-86; c.save(); c.beginPath(); c.roundRect(P5[i]+14,PY+14,PW-28,PH-28,24); c.clip(); PHOTOS.mains[i].forEach(([u,v],j)=>{ const a=i?lumGF(T,j?tMaG-.2:tGaA):lumGF(T,j?tMaD-.2:tDrA,tGaA-.6); haloPZ(c,PCX[i]+u,y+v,108,a,i?'90,165,255':'255,95,95'); }); c.drawImage(im,PCX[i]-im.width/2,y-im.height+40); c.restore(); });
    vifs.forEach((l,i)=>{ if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(P5[i],PY,PW,PH,34); c.stroke(); c.restore(); } });
    /* le vélo tourne vraiment, sur place : à droite, puis à gauche */
    const d=passe(T,tDrA-.2,tDrA+.4)*(T<tGaA-.8?1:0), g=passe(T,tGaA-.2,tGaA+.4), rd=passe(T,tMaD-.35,tMaD+.55)*(1-passe(T,tGaA-.8,tGaA-.2)), rg=passe(T,tMaG-.3,tMaG+.6), p={x:PCX[2]-14,y:850-40*Math.max(rd,rg),e:104,ry:PI+(rg-rd)*.85}; ombreV(c,p); rouler(p.x,p.y,p.e,p.ry,{bd:d*(1-passe(rd,.35,.9)),bg:g*(1-passe(rg,.35,.9)),lean:(rg-rd)*.08}); }

  function dessiner(T){ cacher(); D.clearRect(0,0,1920,1080); DES.style.display=window.MINI?'none':''; mainOuv=null; if(window.MINI) return; PLA=plein(T); S.sacG.scale.setScalar(1); const c=K.fond;
    if(T<s1||T>=tPouce) rue(c,T); else if(T<s2) mains(c,T); else if(T<q1) tourne(c,T); else if(T<q2) scene3(c,T); else if(T<tPl) scene4(c,T); else if(T<ap) scenePorte(c,T); else appris(c,T); }

  /* ---------- des photos de la 3D : la carte, les panneaux et la miniature montrent exactement les mêmes dessins ---------- */
  function photo(w,h,ech,cy,montre,fond){ const vis=scene3d.children.map(o=>[o,o.visible]); for(const o of scene3d.children) if(!o.isLight) o.visible=false; PLA={sol:0,ech}; montre(); renderer.setPixelRatio(1); renderer.setSize(w,h,false); const a0=camera.aspect; camera.fov=16; camera.aspect=w/h; const d=h/(ech*2*Math.tan(8*PI/180)); camera.near=d*.2; camera.far=d*3; camera.position.set(0,cy,d); camera.lookAt(0,cy,0); camera.updateProjectionMatrix(); renderer.render(scene3d,camera);
    const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const c=cv.getContext('2d'); if(fond) fond(c); c.drawImage(renderer.domElement,0,0); vis.forEach(([o,v])=>o.visible=v); camera.aspect=a0; return cv; }
  function ici(o,x,ry){ o.ext.visible=true; o.ext.position.set(x,0,0); o.ext.scale.setScalar(1); o.ext.rotation.set(0,0,0); o.G.position.set(0,0,0); o.G.rotation.set(0,ry,0); }
  function margoDos(x,geste){ const av=action; scene.ry=PI; scene.x=x; scene.y=0; scene.z=0; scene.taille=.9; scene.couper=true; scene.sansCrayon=true; action={nom:'photo',t:0,def:{d:1e9,f:(t,P)=>{ mainsDos(P,geste); P.qSway=0; }}}; pas(1/60); action=av; scene.couper=false; scene.x=0; scene.ry=-.12; racine.visible=true; mainOuv=null; }
  { const EP5=104, XT=-.55, XS=1.39, duo=s=>photo(PW-28,660,EP5,293/EP5,()=>{ margoDos(XT,s>0?{d:1}:{g:1}); ici(S,XS,PI); S.maj(s>0?{d:LEVE.d}:{g:LEVE.g}); });
    PHOTOS={duoD:duo(1),duoG:duo(-1),mains:[1,-1].map(s=>[[(XS+s*.82)*EP5,-3.9*EP5+4],[(XT+s*.83)*EP5,-2.75*EP5+4]])};
    PHOTOS.pizza=photo(330,222,150,0,()=>{ PIZ.visible=true; PIZ.position.set(0,0,0); PIZ.scale.setScalar(1); PIZ.rotation.set(1.0,0,0); }); PHOTOS.cle=photo(330,222,112,.12,()=>{ CLE.visible=true; CLE.position.set(0,0,0); CLE.scale.setScalar(1); CLE.rotation.set(0,0,-.06); });
    const sacSeul=groupe(scene3d); sacPZ(sacSeul); PHOTOS.sac=photo(330,222,148,.07,()=>{ sacSeul.visible=true; sacSeul.rotation.y=PI; }); scene3d.remove(sacSeul); cacher(); }
  const img=cv=>`<img src="${cv.toDataURL()}" width="${cv.width}" height="${cv.height}" style="display:block">`, mais=n=>{ const cv=document.createElement('canvas'); cv.width=330; cv.height=222; maisonPZ(cv.getContext('2d'),165,214,164,n,{ep:5}); return img(cv); };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:q2,choix:['pizza','cle','sac'].map((k,i)=>[img(PHOTOS[k]),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tPl,choix:['jaune','bleue','verte'].map((k,i)=>[mais(k),cq2[i]])})];
  /* la miniature : elle arrive au croisement, les deux mains sur le guidon */
  const mini=photo(1000,560,92,1.95,()=>{ rouler(960,0,92,PI); for(const o of [S.ext,V.ext]) o.position.set(0,-.72,0); },c=>{ c.save(); c.scale(.62,.62); c.translate(500/.62-CX2,-150); C2(c); maisonPZ(c,430,700,300,'jaune'); maisonPZ(c,1490,700,300,'verte'); c.restore(); }); cacher(); S.G.position.set(0,0,0);
  miniPaysageGS(outils,s1+.5,`Gauche ou${NBSP}droite${NBSP}?<div style="width:1000px;margin:22px auto 0;line-height:0;border-radius:36px;overflow:hidden">${img(mini)}</div>`);
  return { clips,FIN,titre:'Les pizzas de la livreuse',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,q2,tPl,ap,tPouce],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.5,qs:[[q1,r1,q2],[q2,r2,tPl]],f,plein,
      geste:(P,T,g)=>{ if(T<1.5){ marcher(T,P); return true; } if(T<s1) return false; if(T>=tPouce){ g.pouce(); return true; } if(T>=tPl){ T<tBon?g.ouvre():g.pouce(); return true; }
        if(T<s2) mainsDos(P,{d:passe(T,tT1-.05,tT1+.75)*(1-passe(T,tMaint-.05,tMaint+.65)),g:passe(T,tT2-.05,tT2+.75)}); else if(T<q2) mainsDos(P,{g:passe(T,tJeG-.05,tJeG+.75)}); else mainsDos(P,{tend:passe(T,tTendR-.05,tTendR+.65)*(1-passe(T,tTourR+.6,tTourR+1.3))}); return true; }}) };
};
