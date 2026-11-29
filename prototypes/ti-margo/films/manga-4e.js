/* ============================================================
   PILOTE MANGA (29/11/2026) — short 4e probabilités, micro proba_vocabulaire : « Certain… ou pas ? »
   Voix : manim/voix/manga-4e-certain-short.json (⏳ à valider par Frédéric avant tout rendu de film).
   Nolan (4e, sûr de lui) annonce qu'il fera 6 « c'est certain », fait 2, panique ; Ti Margo (prof malin)
   explique expérience aléatoire, issues, possible / certain ; question-pause (bonne réponse A) ;
   déclic de Nolan ; question en commentaire (« obtenir un nombre pair » : 3 issues). Ceinture jaune.
   Voix : Nolan = Paul (00-nolan, 01-quoi, 04-declic), Ti Margo = Julie (le reste).
   ============================================================ */
FILMS.certain=function(outils){
  const TXT={
    '00-nolan':"Regardez bien : je lance le dé, et je fais six. C'est certain !",
    '01-quoi':"Quoi ?! Deux ?!",
    '02-margo':"Raté, Nolan ! Lancer un dé, c'est une expérience aléatoire : on ne peut pas prévoir le résultat. Les issues possibles : un, deux, trois, quatre, cinq, six. Obtenir six, c'est possible, mais pas certain !",
    '03-question':"Question ! Quel événement est certain ? A : obtenir un nombre plus petit que sept. B : obtenir six. C : obtenir sept. Mets pause, et choisis !",
    '03b-reponse':"Réponse A ! Toutes les issues, de un à six, sont plus petites que sept : c'est certain. Obtenir sept, c'est impossible !",
    '04-declic':"Ah ! Certain, possible, impossible… J'ai compris !",
    '05-commentaire':"À toi : avec ce dé, l'événement « obtenir un nombre pair », combien a-t-il d'issues ? Réponds en commentaire !",
    '06-abonne':"Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre !"};
  /* durées des WAV (public/sons/manga-4e-certain-short/, 29/11) */
  const DUR={'00-nolan':4.95,'01-quoi':2.235,'02-margo':17.99,'03-question':13.555,'03b-reponse':10.49,'04-declic':5.397,'05-commentaire':8.64,'06-abonne':6.1};
  const ROULE=1.7; /* le dé roule entre « certain » et « Quoi » */
  const clips=[]; { let t=.4; for(const k of Object.keys(DUR)){ clips.push([k,+t.toFixed(2)]); t+=DUR[k]+({'00-nolan':ROULE,'02-margo':.4,'03-question':3.4,'03b-reponse':.6,'04-declic':.5,'05-commentaire':1.2}[k]??.25); } }
  const A=Object.fromEntries(clips), CL=cuesManga(TXT,DUR), {mot,phrase}=motsManga(A,CL);
  const fin=k=>A[k]+DUR[k], FIN=+(fin('06-abonne')+1.5).toFixed(2);
  const {fond,avant}=calquesManga(); finShortM(); outils.panneau.style.display='none';
  const css=document.createElement('style'); css.textContent=`#echelle{top:262px !important;bottom:auto !important;left:110px;right:110px;padding:8px 14px 2px;} .ceinture{height:20px} .ceinture.jour{height:32px} #nomCeinture{font-size:32px}`; document.head.append(css);

  /* ---- Nolan (29/11 soir, Frédéric : « j'aime tout sauf le personnage », « le style Ti Margo 3D j'aime ») :
     un gecko ado en 3D = le modèle de Ti Margo « grandi » (jambes plus longues, tête un peu plus petite),
     peau turquoise, doudoune sans manches, baskets (« j'aime bien ses baskets »), un dé dans la main.
     Un seul modèle 3D : Nolan et Ti Margo ne sont jamais dans la même image. ---- */
  const NOLAN=[], doigts=[], mt=c=>toon(c), aj=(g,m)=>{ g.add(m); NOLAN.push(m); return m; };
  const VESTE=0xf08c00, VESTE_O=0xc06b00;
  const coque=new THREE.SphereGeometry(1,40,30,Math.PI/2+.6,Math.PI*2-1.2,.35,Math.PI-.75).scale(.43,.7,.33);
  aj(tronc,new THREE.Mesh(coque,new THREE.MeshToonMaterial({color:VESTE,gradientMap:degrade,side:THREE.DoubleSide}))).position.set(0,.55,0);
  for(const y of [-.36,-.1,.16,.42]){ const rr=Math.sqrt(Math.max(0,1-(y/.7)**2));
    const q=aj(tronc,new THREE.Mesh(new THREE.TorusGeometry(1,.012,6,40,Math.PI*2-1.3),mt(VESTE_O))); q.rotation.set(Math.PI/2,0,Math.PI/2+.65); q.scale.set(.435*rr,.335*rr,1); q.position.set(0,.55+y,0); }
  aj(tronc,new THREE.Mesh(new THREE.CylinderGeometry(.24,.29,.16,28,1,true,Math.PI/2+.5,Math.PI*2-1),new THREE.MeshToonMaterial({color:VESTE,gradientMap:degrade,side:THREE.DoubleSide}))).position.set(0,1.12,0);
  for(const pd of [piedG,piedD]){ pd.children.forEach((ch,i)=>{ if(i>0) doigts.push(ch); });
    const sh=new THREE.Group(); pd.add(sh); NOLAN.push(sh);
    piece(sh,ell(.25,.13,.38),mt(0xf8f9fa),[0,.12,.16],CONTOUR_FIN);
    piece(sh,ell(.265,.05,.4),mt(0xadb5bd),[0,.03,.16],CONTOUR_FIN);
    piece(sh,ell(.2,.035,.26),mt(0xf03e3e),[0,.2,.2],null); }
  /* le dé en 3D, tenu dans la main droite : 6 devant, 1 derrière, 5 dessus, 2 dessous, 3 et 4 sur les côtés */
  const de3=new THREE.Group(); de3.position.set(.02,.26,.1); de3.rotation.set(-.25,-.5,.1); mainD.g.add(de3); NOLAN.push(de3);
  piece(de3,new RoundedBoxGeometry(.4,.4,.4,4,.06),mt(0xffffff),null,CONTOUR_FIN);
  { const noir=new THREE.MeshBasicMaterial({color:0x111418}), A_=.1;
    const F=[[6,[0,0,1],[1,0,0],[0,1,0]],[1,[0,0,-1],[1,0,0],[0,1,0]],[5,[0,1,0],[1,0,0],[0,0,1]],[2,[0,-1,0],[1,0,0],[0,0,1]],[3,[1,0,0],[0,0,1],[0,1,0]],[4,[-1,0,0],[0,0,1],[0,1,0]]];
    for(const [v,n,u,w] of F) for(const [i,j] of POINTS_DE[v]){ const g=new THREE.Mesh(new THREE.SphereGeometry(.036,10,8),noir);
      g.scale.set(n[0]?.35:1,n[1]?.35:1,n[2]?.35:1); g.position.set(n[0]*.2+u[0]*i*A_+w[0]*j*A_,n[1]*.2+u[1]*i*A_+w[1]*j*A_,n[2]*.2+u[2]*i*A_+w[2]*j*A_); de3.add(g); } }
  for(const m of NOLAN) m.visible=false;
  function habiller(n){ for(const m of NOLAN) m.visible=n; for(const d of doigts) d.visible=!n;
    C.vert.color.setHex(n?0x3bc9db:0x86bc1c); C.vertFonce.color.setHex(n?0x0c8599:0x2f9a3a); C.jauneVert.color.setHex(n?0x66d9e8:0xd3d73a); for(const o of yeux) o.paup.material.color.setHex(n?0x3bc9db:0x86bc1c); CONTOUR.color.setHex(n?0x0b5563:0x14602a);
    tete.scale.setScalar(n?.86:1); }
  /* la caméra du film (mêmes réglages que short.js) pour placer les dessins 2D autour de la tête de Nolan */
  const camP=new THREE.PerspectiveCamera(40,LARGEUR/HAUTEUR,.1,3000);
  function ecran(v,c){ camP.position.set(c.x,c.y+Math.sin(c.e)*c.d,c.z+Math.cos(c.e)*c.d); camP.lookAt(c.x,c.y,c.z); camP.updateMatrixWorld(); const p=v.clone().project(camP); return [(p.x+1)/2*LARGEUR,(1-p.y)/2*HAUTEUR]; }
  let CAM={x:0,y:0,z:0,d:10,e:.05};
  const tetePos=()=>{ const v=tete.getWorldPosition(new THREE.Vector3()); return ecran(v,CAM); };

  /* ---- les instants ---- */
  const n0=phrase('00-nolan',"Regardez bien : je lance le dé,"), n1=phrase('00-nolan',"et je fais 6.",'et'), n2=phrase('00-nolan',"C'est certain !","C'est");
  const tRoule=fin('00-nolan')+.05, tPose=A['01-quoi']-.25;
  const q0=phrase('01-quoi',"Quoi ?! Deux ?!");
  const m=k=>A['02-margo']; const tRate=mot('02-margo','Raté'), tLancer=mot('02-margo','Lancer'), tExp=mot('02-margo','expérience'), tAlea=mot('02-margo','aléatoire'), tOn=mot('02-margo','on'), tIssues=mot('02-margo','issues'), tObt=mot('02-margo','Obtenir'), tPoss=mot('02-margo','possible'), tPas=mot('02-margo','pas'), tCert=mot('02-margo','certain');
  const tFaces=[['un',2],['deux',1],['trois',1],['quatre',1],['cinq',1],['six',1]].map(([w,n])=>mot('02-margo',w,n));
  const p1=phrase('02-margo',"Raté, Nolan !"), p2=phrase('02-margo',"Lancer un dé, c'est une","Lancer"), p3=phrase('02-margo',"On ne peut pas prévoir le résultat.","on"), p4=phrase('02-margo',"Les issues possibles :","Les"), p5=phrase('02-margo',"Obtenir 6, c'est","Obtenir"), p6=phrase('02-margo',"mais pas certain !","mais");
  const r=A['03b-reponse'], tRA=mot('03b-reponse','A'), tToutes=mot('03b-reponse','Toutes'), tImp=mot('03b-reponse','impossible');
  const d0=A['04-declic'], dAh=phrase('04-declic',"Ah !"), tDC=mot('04-declic','Certain'), tDP=mot('04-declic','possible'), tDI=mot('04-declic','impossible'), dJai=phrase('04-declic',"J'ai compris !","J'ai");
  const co=A['05-commentaire'], c1=phrase('05-commentaire',"À toi : avec ce dé,"), c2=phrase('05-commentaire',"l'événement « obtenir un nombre pair »,","l'événement"), c3=phrase('05-commentaire',"combien a-t-il d'issues ?","combien"), c4=phrase('05-commentaire',"Réponds en commentaire !","Réponds");
  const f0=A['06-abonne'], finTitre=A['01-quoi']-.05;

  /* ---- les cases ---- */
  const W=LARGEUR, G=22; /* G : la gouttière blanche */
  const K1=[[30,395],[W-30,395],[W-30,1150],[30,1215]], K2=[[30,1215+G],[W-30,1150+G],[W-30,1890],[30,1890]];
  const KA=[[30,40],[W-30,40],[W-30,690],[30,735]], KB=[[30,735+G],[W-30,690+G],[W-30,1195],[30,1245]], KC=[[30,1245+G],[W-30,1195+G],[W-30,1890],[30,1890]];
  const KQ=[[30,1150],[W-30,1095],[W-30,1890],[30,1890]];
  const KD1=[[30,40],[W-30,40],[W-30,1110],[30,1180]], KD2=[[30,1180+G],[W-30,1110+G],[W-30,1890],[30,1890]];
  const KM=[[30,40],[W-30,40],[W-30,990],[30,1050]], KMt=[[30,1050+G],[W-30,990+G],[W-30,1890],[30,1890]];
  const KF=[[30,1000],[W-30,960],[W-30,1890],[30,1890]];

  /* la valeur affichée du dé qui roule (déterministe) */
  const SUITE=[5,3,6,1,4,6,3,5,1,4];
  function deRoulant(c,T){ const u=Math.max(0,Math.min(1,(T-tRoule)/(tPose-tRoule))), x=200+680*(1-Math.pow(1-u,2)), saut=Math.abs(Math.sin(u*Math.PI*3))*(1-u)*260;
    const y=1640-saut, v=u>=1?2:SUITE[Math.floor(u*14)%SUITE.length], rot=u>=1?0:(1-u)*9.5;
    if(u<1) traitsVitesse(c,0,1400,x-60,1800,0,{n:26,graine:11});
    de(c,x,y,170,v,{rot,haut:u>=1?1:SUITE[(Math.floor(u*14)+3)%10],cote:u>=1?3:SUITE[(Math.floor(u*14)+6)%10],lueur:u>=1?.6:0}); }

  /* ---- La caméra des plans de Nolan : d (recul), wy (hauteur visée), sy (ligne d'écran), sx (place de Nolan), ry ---- */
  const VIS=(d,wy,sy,sx,ry)=>({x:0,z:0,e:.05,d,y:wy+(sy-HAUTEUR/2)/(HAUTEUR/(2*d*Math.tan(20*Math.PI/180))),sx,ry});
  function planCam(T){
    if(T<A['01-quoi']) return VIS(7.6,2.7,1000,-.3,-.3);
    if(T<A['02-margo']) return VIS(4.6,3.17,1000,0,-.08);
    return VIS(7.5,3.0,640,-.2,-.2); }
  /* ---- Ti Margo : où il est, selon le plan ---- */
  let plan='cache';
  function dessiner(T){
    const a=avant, f=fond; a.clearRect(0,0,W,HAUTEUR); f.clearRect(0,0,W,HAUTEUR);
    a.fillStyle=PAPIER; a.fillRect(0,0,W,HAUTEUR); plan='cache';
    if(T<A['01-quoi']){
      /* bandeau du titre */
      trame(a,0,0,W,380,{fx:0,fy:0,portee:700,coul:'rgba(29,63,191,.25)'});
      titreManga(a,'PROBABILITÉS',W/2,110,122,{z:1});
      titreManga(a,'Certain… ou pas ?',W/2,210,74,{rot:-.04,fill:'#fff'});
      /* case 1 : Nolan frime, Inès doute */
      trouerCase(a,K1); bordCase(a,K1); plan='nolan1';
      dansCase(f,K1,c=>{ c.fillStyle='#eef3ff'; c.fillRect(0,395,W,820); trame(c,30,395,W,1215,{fx:250,fy:700,portee:600,rMax:7});
        traitsFocus(c,700,820,300,{n:90,graine:4,coul:'rgba(17,20,24,.5)',epais:6}); });
      if(T>=n0[0][1]){ const L=[n0,n1,n2]; bulleM(a,540,540,900,250,470,690,{z:tampon(T,n0[0][1]-.05)}); texteMots(a,L,540,540,48,T,{coul:w=>/certain/.test(w)?'#c92a2a':ENCRE}); }
      if(T>=tRoule-.15){ const kk=entreeCase(K2,T,tRoule-.15); dansCase(a,kk,c=>{ c.fillStyle='#fff'; c.fillRect(0,1150,W,800); trame(c,30,1150,W,1890,{fx:W,fy:1890,portee:800,coul:'rgba(17,20,24,.18)'});
        c.fillStyle='#e7dcc8'; c.fillRect(0,1740,W,200); c.strokeStyle=ENCRE; c.lineWidth=6; c.beginPath(); c.moveTo(0,1740); c.lineTo(W,1740); c.stroke();
        deRoulant(c,T); }); bordCase(a,kk); }
    } else if(T<A['02-margo']){
      /* la panique : pleine page */
      const tr=Math.sin(T*55)*5;
      const KP=[[30,30],[W-30,30],[W-30,HAUTEUR-30],[30,HAUTEUR-30]]; trouerCase(a,KP); plan='panique';
      f.fillStyle='#dfe6ff'; f.fillRect(0,0,W,HAUTEUR); trame(f,0,0,W,HAUTEUR,{fx:W/2,fy:900,portee:1100,rMax:7.5,coul:'rgba(29,63,191,.3)'});
      traitsFocus(f,W/2,950,520,{n:170,graine:9,epais:9,vib:30});
      { const [hx,hy]=tetePos(); goutte(a,hx+270,hy-120,46); goutte(a,hx-280,hy-40,32);
        a.strokeStyle='rgba(40,70,200,.75)'; a.lineWidth=9; a.lineCap='round'; for(let i=0;i<7;i++){ const x=hx-150+i*50; a.beginPath(); a.moveTo(x,hy-260); a.lineTo(x,hy-170-(i%2)*25); a.stroke(); } }
      bulleCri(a,W/2,250,960,360,{z:tampon(T,q0[0][1]-.05)}); texteMots(a,[q0],W/2,250,92,T,{poids:900});
      /* le dé posé, dans un médaillon */
      const kk=[[690,1520],[1040,1490],[1050,1870],[700,1880]]; dansCase(a,kk,c=>{ c.fillStyle='#fff'; c.fillRect(680,1480,380,420); de(c,860,1700,170,2,{haut:1,cote:3,lueur:.7}); }); bordCase(a,kk,9);
      a.strokeStyle=ENCRE; a.lineWidth=11; a.strokeRect(30,30,W-60,HAUTEUR-60);
    } else if(T<A['03-question']){
      /* Ti Margo explique */
      dansCase(a,KA,c=>{ c.fillStyle='#fff'; c.fillRect(0,0,W,760); trame(c,30,40,W,735,{fx:30,fy:40,portee:700,coul:'rgba(29,63,191,.22)'});
        if(T<tObt){
          if(T>=p2[0][1]){ recitatif(c,W/2,140,880,110,{z:tampon(T,p2[0][1]-.05,.18)}); texteMots(c,[p2],W/2,140,54,T); }
          if(T>=tExp){ titreManga(c,'EXPÉRIENCE',W/2,305,118,{z:tampon(T,tExp)}); }
          if(T>=tAlea){ titreManga(c,'ALÉATOIRE',W/2,445,124,{z:tampon(T,tAlea),rot:-.03}); }
          if(T>=p3[0][1]){ recitatif(c,W/2,610,900,100,{z:tampon(T,p3[0][1]-.05,.18),rot:.015}); texteMots(c,[p3],W/2,610,48,T); }
        } else {
          recitatif(c,W/2,170,700,130,{z:tampon(T,tObt-.05,.18)}); texteMots(c,[p5],W/2,170,72,T);
          if(T>=tPoss) titreManga(c,'POSSIBLE',W/2,370,150,{z:tampon(T,tPoss),fill:'#8ce99a'});
          if(T>=p6[0][1]){ recitatif(c,W/2,575,760,120,{z:tampon(T,p6[0][1]-.05,.18),rot:.02}); texteMots(c,[p6],W/2,575,66,T,{coul:w=>/certain/.test(w)?'#c92a2a':ENCRE}); }
        } }); bordCase(a,KA);
      dansCase(a,KB,c=>{ c.fillStyle='#fff8e1'; c.fillRect(0,700,W,560); trame(c,30,700,W,1245,{fx:W,fy:1245,portee:700,coul:'rgba(17,20,24,.15)'});
        if(T>=p4[0][1]){ texteMots(c,[p4],W/2,820,58,T); }
        tFaces.forEach((t,k)=>{ if(T<t) return; const x=150+k*156, lu=T>=tObt&&k===5?1:0; faceDe(c,x,1040,118,k+1,{z:tampon(T,t,.2),lueur:lu,pale:T>=tObt&&k!==5}); }); }); bordCase(a,KB);
      trouerCase(a,KC); bordCase(a,KC); plan='bas';
      dansCase(f,KC,c=>{ c.fillStyle='#fff3c4'; c.fillRect(0,1190,W,720); traitsFocus(c,560,1560,250,{n:80,graine:2,coul:'rgba(245,165,10,.55)',epais:10}); trame(c,30,1190,W,1890,{fx:30,fy:1890,portee:600,coul:'rgba(17,20,24,.16)'}); });
      if(T>=p1[0][1]&&T<tLancer+.6){ bulleM(a,330,1390,420,150,520,1500,{z:tampon(T,p1[0][1]-.05)}); texteMots(a,[p1],330,1390,58,T,{poids:900}); }
    } else if(T<A['04-declic']){
      /* question puis réponse : la carte en haut, Ti Margo en bas avec le dé */
      a.fillStyle='#eef3ff'; a.fillRect(0,0,W,1150); trame(a,0,0,W,1100,{fx:W,fy:0,portee:900,coul:'rgba(29,63,191,.18)'});
      trouerCase(a,KQ); bordCase(a,KQ); plan='question';
      dansCase(f,KQ,c=>{ c.fillStyle='#fff3c4'; c.fillRect(0,1090,W,820); traitsFocus(c,620,1560,260,{n:80,graine:6,coul:'rgba(245,165,10,.5)',epais:10}); trame(c,30,1090,W,1890,{fx:W,fy:1890,portee:600,coul:'rgba(17,20,24,.16)'}); });
      if(T>=r&&T>=tToutes){ for(let k=0;k<6;k++) faceDe(a,640+(k%3)*150,1290+Math.floor(k/3)*150,104,k+1,{z:tampon(T,tToutes+k*.08,.2),lueur:T<tImp?.8:0}); }
      else de(a,800,1640,150,6,{haut:5,cote:3,rot:.08});
    } else if(T<A['05-commentaire']){
      /* le déclic */
      trouerCase(a,KD1); bordCase(a,KD1); plan='declic';
      dansCase(f,KD1,c=>{ soleilM(c,540,560,{rot:T*.15}); trame(c,30,40,W,1180,{fx:W,fy:40,portee:700,coul:'rgba(17,20,24,.14)'}); });
      { const [hx,hy]=tetePos(); for(const [dx,dy,rr] of [[-230,-170,40],[250,-210,52],[290,-20,30]]){ etoile(a,hx+dx,hy+dy,rr,JAUNE_M); } }
      bulleM(a,820,200,330,170,700,330,{z:tampon(T,dAh[0][1]-.05)}); texteMots(a,[dAh],820,200,84,T,{poids:900});
      if(T>=dJai[0][1]){ bulleCri(a,560,1040,680,150,{z:tampon(T,dJai[0][1]-.05),graine:8}); texteMots(a,[dJai],560,1040,70,T,{poids:900}); }
      dansCase(a,KD2,c=>{ c.fillStyle='#fff'; c.fillRect(0,1100,W,820); trame(c,30,1100,W,1890,{fx:30,fy:1890,portee:800,coul:'rgba(29,63,191,.2)'});
        if(T>=tDC) titreManga(c,'CERTAIN',W/2,1340,128,{z:tampon(T,tDC),fill:'#8ce99a'});
        if(T>=tDP) titreManga(c,'POSSIBLE',W/2,1540,128,{z:tampon(T,tDP),rot:-.03});
        if(T>=tDI) titreManga(c,'IMPOSSIBLE',W/2,1745,128,{z:tampon(T,tDI),fill:'#ffa8a8',rot:-.05}); }); bordCase(a,KD2);
    } else if(T<f0){
      /* la question en commentaire */
      dansCase(a,KM,c=>{ c.fillStyle='#fff'; c.fillRect(0,0,W,1060); trame(c,30,40,W,1050,{fx:W,fy:40,portee:800,coul:'rgba(29,63,191,.2)'});
        if(T>=c1[0][1]) titreManga(c,'À TOI !',W/2,140,130,{z:tampon(T,c1[0][1])});
        if(T>=c1[3][1]){ recitatif(c,W/2,340,940,190,{z:tampon(T,c1[3][1]-.05,.18)}); texteMots(c,[c1.slice(3).concat(c2.slice(0,1)),c2.slice(1)],W/2,340,56,T,{coul:w=>/pair/.test(w)?BLEU_M:ENCRE}); }
        for(let k=0;k<6;k++) if(T>=c1[5][1]) faceDe(c,140+k*160,600,104,k+1,{z:tampon(T,c1[5][1]+k*.06,.2)});
        if(T>=c3[0][1]){ texteMots(c,[c3],W/2,780,66,T,{poids:900}); }
        if(T>=c4[0][1]) titreManga(c,'Réponds en commentaire !',W/2,920,68,{z:tampon(T,c4[0][1]),fill:'#fff'});
      }); bordCase(a,KM);
      trouerCase(a,KMt); bordCase(a,KMt); plan='bas2';
      dansCase(f,KMt,c=>{ c.fillStyle='#fff3c4'; c.fillRect(0,980,W,940); traitsFocus(c,560,1500,280,{n:80,graine:5,coul:'rgba(245,165,10,.5)',epais:10}); trame(c,30,980,W,1890,{fx:30,fy:1890,portee:600,coul:'rgba(17,20,24,.16)'}); });
    } else {
      a.fillStyle='#eef3ff'; a.fillRect(0,0,W,1000); trame(a,0,0,W,1000,{fx:0,fy:0,portee:900,coul:'rgba(29,63,191,.2)'});
      trouerCase(a,KF); bordCase(a,KF); plan='fin';
      dansCase(f,KF,c=>{ soleilM(c,560,1500,{rot:T*.1,c1:'#ffe066',c2:'#fff9db'}); });
    }
  }

  const qd=(txt,dep)=>[phrase('03-question',txt,dep)].map(l=>[l[0][1],l[l.length-1][1],txt,l.map(x=>x[1])])[0];
  const tq=(w,n=1)=>mot('03-question',w,n)-A['03-question'];
  const phraseQ=[qd('Quel événement est certain ?','Quel')], pauseQ=[qd('Mets pause, et choisis !','Mets')];
  const rd=(txt,dep)=>{ const l=phrase('03b-reponse',txt,dep); return [l[0][1],l[l.length-1][1],txt,l.map(x=>x[1])]; };

  /* La miniature : la panique de Nolan (« Quoi ?! Deux ?! ») + la mention « Dessin animé » (règle du 08/11) */
  window.tiMargoMiniature=()=>{ window.MINI=true; window.tiMargo.aller(A['01-quoi']+1.6);
    const m=document.createElement('div'); m.className='cv'; m.textContent='Dessin animé';
    m.style.cssText='left:250px;right:250px;top:1395px;text-align:center;font-size:66px;background:#17452a;color:#fff;border-radius:999px;padding:12px 0;z-index:6;'; document.body.append(m); };
  return { clips,FIN,titre:'Certain… ou pas ?',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',
    cuts:[A['01-quoi'],A['02-margo'],A['03-question'],A['04-declic'],co,f0],
    tics:[0,1,2].map(k=>({t:+(tRoule+(tPose-tRoule)*(k+1)/3.2).toFixed(2),f:[620,540,700][k]})),
    question:{ qc:'03-question',rc:'03b-reponse',finR:A['04-declic']-.1,cpt:fin('03-question')+.1,bonne:0,tBon:tRA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['obtenir un nombre plus petit que 7',tq('A'),tq('obtenir')],['obtenir 6',tq('B'),tq('obtenir',2)],['obtenir 7',tq('C'),tq('obtenir',3)]],
      tete:[[r+.1,'Réponse '],[tRA,'A !']],reponse:[rd('Toutes les issues, de 1 à 6, sont plus petites que 7 : c’est certain.','Toutes')],suite:[rd('Obtenir 7 : impossible !','Obtenir')] },
    jouer(P,T,cam){
      CAM=planCam(T); dessiner(T); const g=gestesM(P,T);
      /* le personnage n'existe que dans les cases trouées */
      const vu=plan!=='cache', nolan=plan==='nolan1'||plan==='panique'||plan==='declic'; habiller(nolan); de3.visible=nolan&&plan!=='panique';
      scene.taille=vu?.9:.0001; scene.cacherOmbre=true;
      scene.x=0; scene.ry=-.25; cam.e=.05;
      if(nolan){ Object.assign(cam,CAM); scene.x=CAM.sx; scene.ry=CAM.ry; const dh=.42;
        if(plan==='nolan1'){ P.gesteD='poing'; P.md.set(.95,2.95+Math.sin(T*3)*.04,.45); P.cd.set(.9,2.0,.15); P.tetZ=-.12; P.tetX=-.04; P.paupiere=-.78; P.regY=.3; }
        else if(plan==='panique'){ P.gesteD='ouverte'; P.md.set(.98,2.55,.55); P.mg.set(-.98,2.55,.55); P.cd.set(.82,1.75,.25); P.cg.set(-.82,1.75,.25); P.tetX=-.12; P.paupiere=-1.35; P.jaw=.62+.25*Math.abs(Math.sin(T*9)); scene.x+=Math.sin(T*55)*.025; }
        else { P.gesteD='pouce'; P.md.set(.9,2.45,.45); P.cd.set(.74,1.8,.14); P.mg.set(-.85,3.05+Math.sin(T*6)*.06,.3); P.cg.set(-.85,2.1,.1); P.tetZ=-.08; P.tetY=Math.sin(T*2)*.1; P.paupiere=-1.15; P.jaw=Math.max(P.jaw,.5); }
        P.hanche+=dh; P.kneeZ=.06; for(const k of ['mg','md','cg','cd']) P[k].y+=dh;
        return; }
      /* viser : le point du monde à hauteur wy tombe à la ligne sy de l'écran */
      const viser=(d,wy,sy,x=0)=>{ cam.d=d; cam.y=wy+(sy-HAUTEUR/2)/(HAUTEUR/(2*d*Math.tan(20*Math.PI/180))); scene.x=x; cam.x=0; };
      if(plan==='bas') viser(9,2.1,1600,1.2);
      else if(plan==='question') viser(9.5,1.9,1620,-1.1);
      else if(plan==='bas2') viser(9.5,1.9,1500,.9);
      else if(plan==='fin') viser(10,1.8,1460,0);
      if(T<A['03-question']) (T<tObt?(T<tLancer?g.malin():g.montre()):g.ouvre());
      else if(T<r) g.reflechit();
      else if(T<A['04-declic']) g.fier();
      else if(T<f0) g.montre();
      else g.ouvre();
    } };
};
