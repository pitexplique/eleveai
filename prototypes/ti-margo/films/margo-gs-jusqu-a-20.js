/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 64 : « Les canetons » (micro gs_quantite_jusqu_a_20), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 64. Voix : manim/voix/margo-gs-jusqu-a-20-short.json.
   Tout le film en PLEIN ÉCRAN, au bord d'un étang : une cane (de profil, tournée vers la gauche) nage devant dix canetons jaunes
   en deux rangs de cinq ; trois autres arrivent en courant sur la berge (de profil, jamais tête en bas).
   Question : trois ardoises pendues à la branche, A 3, B 13, C 12 (le chiffre à son mot), pastille juste sous son ardoise → B.
   Réponse : « dix » s'écrit dans la bulle au-dessus de la file ; à « onze, douze, treize », les trois canetons de la berge sautent
   un à un dans l'eau devant eux (plouf = éclaboussure) et la bulle monte à 11, 12, 13 ; puis ils rejoignent la file (un troisième rang).
   Ceinture jaune. Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit.
   ============================================================ */
FILMS['jusqu-a-20']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.07,'01-question':14.24,'01b-reponse':14.15,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tCane0=m0('cane'), tDix0=m0('dix'), tTrois0=m0('trois'), tArr0=m0('arrivent'), tCour0=m0('courant');
  const mq=m('01-question'), tCanQ=mq('canetons'), tToutQ=mq('tout'), tDixQ=mq('dix'), noms=[mq('trois'),mq('treize'),mq('douze')];
  const mr=m('01b-reponse'), tEau=mr("l'eau"), tDixR=mr('dix'), tN=[mr('onze'),mr('douze'),mr('treize')], tTreize2=mr('treize',2), tPlouf=[mr('plouf'),mr('plouf',2),mr('plouf',3)], tTout=mr('tout'), tMaman=mr('maman');
  const finTitre=tCane0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe CN) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurCN(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- un caneton jaune, de profil, tourné vers la gauche ; (x, y) = le milieu du corps ----------
     eau = il nage (on ne voit que ce qui dépasse de l'eau, une ride autour) ; sinon ses pattes orange, pas = 0 → 1 (il court) */
  const WL=14;   /* la ligne d'eau, sous le milieu du corps */
  function canetonCN(c,x,y,s,{eau=false,pas=-1,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(eau){ c.save(); c.beginPath(); c.rect(-120,-140,240,140+WL); c.clip(); }
    else { const k=pas<0?0:Math.sin(pas*2*PI); for(const [dx,ph] of [[-8,0],[12,PI]]){ const a=pas<0?0:.45*Math.sin(pas*2*PI+ph), lx=dx+Math.sin(a)*20, ly=24+Math.cos(a)*20;
        c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(dx,20); c.lineTo(lx,ly); c.stroke(); forme(c,'#ff922b','#d9480f',2.5,d=>{ d.moveTo(lx+6,ly); d.lineTo(lx-14,ly+2); d.lineTo(lx-10,ly-5); d.closePath(); }); } void k; }
    forme(c,'#ffd43b','#c98a00',4,d=>{ d.moveTo(32,-14); d.lineTo(48,-25); d.lineTo(40,-4); d.closePath(); });   /* la petite queue, pointée vers le haut */
    forme(c,'#ffd43b','#c98a00',4,ell(0,0,42,28));
    forme(c,'#fcc419','#c98a00',3,ell(10,-2,22,13,-.15));   /* l'aile */
    forme(c,'#ffd43b','#c98a00',4,ell(-30,-36,23,22));   /* la tête */
    forme(c,'#ffe066',null,0,ell(-36,-44,8,5,-.4));
    forme(c,'#ff922b','#d9480f',3,d=>{ d.moveTo(-48,-38); d.quadraticCurveTo(-62,-40,-64,-33); d.quadraticCurveTo(-57,-28,-47,-30); d.closePath(); });
    forme(c,'#212529',null,0,ell(-37,-41,4.2)); forme(c,'#fff',null,0,ell(-38.2,-42.4,1.4));
    if(eau){ c.restore(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; for(const [w,dy] of [[52,WL],[64,WL+8]]){ c.beginPath(); c.ellipse(0,dy,w+3*Math.sin(T*2+x),6,0,0,PI); c.stroke(); } }
    c.restore(); }
  /* la cane : brune, tête plus foncée avec un trait à l'œil, bec orange ; toujours dans l'eau */
  function caneCN(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.save(); c.beginPath(); c.rect(-200,-220,400,220+18); c.clip();
    forme(c,'#9c6b3f','#5c3a1c',4,d=>{ d.moveTo(60,-20); d.lineTo(92,-46); d.lineTo(82,-6); d.closePath(); });
    forme(c,'#b5835a','#5c3a1c',5,ell(0,0,78,44));
    c.fillStyle='rgba(92,58,28,.35)'; for(const [u,v] of [[-30,-10],[-6,-22],[20,-14],[44,-4],[-18,6],[10,4]]){ c.beginPath(); c.ellipse(u,v,9,4,-.3,0,7); c.fill(); }
    forme(c,'#8a5a32','#5c3a1c',4,ell(22,-10,40,20,-.12));
    forme(c,'#3b5bdb','#1c2f8f',2,d=>{ d.moveTo(30,-16); d.lineTo(52,-12); d.lineTo(48,-4); d.lineTo(28,-8); d.closePath(); });   /* le miroir bleu de l'aile */
    forme(c,'#b5835a','#5c3a1c',5,d=>{ d.moveTo(-48,-24); d.quadraticCurveTo(-64,-50,-56,-78); d.lineTo(-30,-70); d.quadraticCurveTo(-30,-44,-20,-28); d.closePath(); });   /* le cou */
    forme(c,'#9c6b3f','#5c3a1c',5,ell(-52,-92,32,27));
    c.strokeStyle='#4a2e14'; c.lineWidth=5; c.beginPath(); c.moveTo(-78,-86); c.quadraticCurveTo(-54,-82,-30,-86); c.stroke();
    forme(c,'#ff922b','#c2410c',3.5,d=>{ d.moveTo(-78,-92); d.quadraticCurveTo(-112,-96,-116,-84); d.quadraticCurveTo(-100,-76,-78,-80); d.closePath(); });
    forme(c,'#212529',null,0,ell(-60,-98,5)); forme(c,'#fff',null,0,ell(-61.5,-99.5,1.6));
    c.restore(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=5; for(const [w,dy] of [[90,18],[106,28]]){ c.beginPath(); c.ellipse(0,dy,w+4*Math.sin(T*2),8,0,0,PI); c.stroke(); }
    c.restore(); }
  /* une éclaboussure (plouf) : u = 0 → 1 */
  function ploufCN(c,x,y,u,k=1){ if(u<=0||u>=1) return; c.save(); c.globalAlpha=1-u; c.translate(x,y); c.scale(k,k);
    c.strokeStyle='#e7f5ff'; c.lineWidth=6; c.beginPath(); c.ellipse(0,14,40+70*u,10+12*u,0,0,2*PI); c.stroke();
    c.fillStyle='#d0ebff'; c.strokeStyle='#4dabf7'; c.lineWidth=2.5; for(let i=0;i<7;i++){ const a=-PI/2+(i-3)*.42, d=30+70*u, h=Math.sin(PI*u)*60; c.beginPath(); c.ellipse(Math.cos(a)*d,-h+(Math.abs(i-3)*8)+14,7,10,a+PI/2,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- l'étang ---------- */
  const EAU=[370,830];   /* le haut et le bas de l'eau */
  const ETANG=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,EAU[0]); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,EAU[0]+10);
    c.fillStyle='#fff'; for(const [x,y,s] of [[820,250,.6],[420,300,.45]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } }
    /* l'autre rive : des buissons */ for(let i=0;i<9;i++) forme(c,i%2?'#69db7c':'#51cf66','#2b8a3e',3,ell(60+i*125,EAU[0]-8,90,44));
    g=c.createLinearGradient(0,EAU[0],0,EAU[1]); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#339af0'); c.fillStyle=g; c.fillRect(0,EAU[0],1080,EAU[1]-EAU[0]);
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(const [x,y,w] of [[200,420,120],[760,450,150],[980,720,90],[120,760,100]]){ c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y-8,x+w/2,y); c.stroke(); }
    /* la berge : un bord de terre, puis l'herbe jusqu'en bas */ forme(c,'#a9744f','#6b4420',4,d=>{ d.moveTo(-10,EAU[1]-6); for(let x=0;x<=1090;x+=60) d.quadraticCurveTo(x+30,EAU[1]+10,x+60,EAU[1]-4); d.lineTo(1090,EAU[1]+40); d.lineTo(-10,EAU[1]+40); d.closePath(); });
    g=c.createLinearGradient(0,EAU[1]+30,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,EAU[1]+30,1080,1920);
    c.strokeStyle='rgba(43,138,62,.45)'; c.lineWidth=4; for(let i=0;i<70;i++){ const x=(i*233)%1080, y=EAU[1]+190+(i*397)%900; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x+6,y); c.lineTo(x+10,y-16); c.stroke(); }
    /* des fleurs dans l'herbe, en bas à droite */ for(const [x,y] of [[980,1780],[880,1850],[1030,1880]]){ for(let k=0;k<5;k++){ const a=k*2*PI/5; forme(c,'#fff','#adb5bd',2,ell(x+Math.cos(a)*13,y+Math.sin(a)*13,9)); } forme(c,'#ffd43b','#e8590c',2,ell(x,y,8)); }
    /* l'arbre de gauche et sa grande branche, en haut */ forme(c,'#8b5a2b','#5c3317',5,boite(-30,-10,70,EAU[0]+10,10));
    forme(c,'#8b5a2b','#5c3317',5,d=>{ d.moveTo(30,30); d.quadraticCurveTo(500,18,1060,40); d.lineTo(1060,62); d.quadraticCurveTo(500,44,30,62); d.closePath(); });
    for(const [x,y] of [[300,30],[700,34],[1000,40]]) forme(c,'#69db7c','#2b8a3e',3,ell(x,y-18,34,18,-.3)); },true);

  /* ---------- les places ---------- */
  const CANE={x:150,y:600,s:1.15}, COL=[340,490,640,790,940], RANGS=[520,670], R3=805, SCN=1.15;
  const FILE=[...COL.map(x=>[x,RANGS[0]]),...COL.map(x=>[x,RANGS[1]])];
  const BERGE=[640,800,960], YB=EAU[1]+62, DEP=[1160,1300,1440];   /* sur la berge (le milieu du corps) ; DEP = d'où ils arrivent en courant */
  const RANG3=[[340,R3],[490,R3],[640,R3]];
  const BULLE=[530,400], BULLE_R=[715,335];   /* pendant la réponse : entre les ardoises B et C, loin de la pastille B et des têtes */
  /* les trois de la berge : ils courent (accroche), sautent dans l'eau à leur mot (onze, douze, treize), puis nagent jusqu'au troisième rang */
  const COURSE=[tTrois0-2.1,tTrois0-.35], NAGE=[tTout-.3,tMaman+.4];
  function nouveau(T,i){ const tq=T>=r?tN[i]:1e9;
    if(T<tq-.15){ const u=passe(T,COURSE[0]+i*.12,COURSE[1]+i*.12), court=T>COURSE[0]+i*.12&&T<COURSE[1]+i*.12+.1; return {x:mel(DEP[i],BERGE[i],u),y:YB,eau:false,pas:court?(T-COURSE[0])*2.6:-1}; }
    const u=entreE(T,tq-.15,tq+.35); if(u<1){ const x=BERGE[i], y=mel(YB,R3,u)-Math.sin(PI*u)*70; return {x,y,eau:false,pas:-1,a:-.18*Math.sin(PI*u)}; }
    const v=passe(T,NAGE[0]+i*.15,NAGE[1]+i*.15); return {x:mel(BERGE[i],RANG3[i][0],v),y:R3+3*Math.sin(T*2.4+i),eau:true}; }

  /* ---------- les ardoises (pendues à la branche) ---------- */
  const AW=240, AH=140, XS=[190,540,890], YS=150;
  function ardoiseCN(c,x,y,n,{z=1,l=0,pale=0}={}){ if(z<=0) return; c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*AW*.32,52); c.lineTo(x+g*AW*.32,y-AH/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-AW/2-4,-AH/2-4,AW+8,AH+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-AW/2,-AH/2,AW,AH,14)); forme(c,'#2f3e46','#1d262b',3,boite(-AW/2+15,-AH/2+15,AW-30,AH-30,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*AW*.32,-AH/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 100px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,5); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-AW/2-3,-AH/2-3,AW+6,AH+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgCN=n=>`<svg width="330" height="186" viewBox="0 0 330 186" style="display:block"><rect x="50" y="8" width="230" height="170" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="65" y="23" width="200" height="140" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="99" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="112" fill="#fff">${n}</text></svg>`;
  const ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:AW,r:AW/AH})), O={dirs:[PI/2,PI/2,PI/2]};

  function dessiner(T){ const c=K.fond; ETANG(c);
    const enQ=T>=q, enR=T>=r, fini=T>=f;
    /* les lumières : la file de dix, les trois nouveaux */
    const l10=fini?0:enR?Math.max(lumGF(T,tEau-.1,tDixR+1),lumGF(T,tTreize2-.1,tTreize2+1.2)):enQ?Math.max(lumGF(T,tCanQ-.1,tToutQ+1),lumGF(T,tDixQ-.1,tDixQ+1)):lumGF(T,tDix0-.1,tDix0+1.2);
    const l3=i=>fini?0:enR?Math.max(lumGF(T,tN[i]-.1,tN[i]+.8),lumGF(T,tTreize2-.1,tTreize2+1.2),lumGF(T,tPlouf[i]-.1,tPlouf[i]+.6)):enQ?lumGF(T,tCanQ-.1,tToutQ+1):lumGF(T,tTrois0-.1,tTrois0+1.2);
    const bob=(k)=>3*Math.sin(T*2.4+k*.9);
    FILE.forEach(([x,y],k)=>lueurCN(c,x,y-16+bob(k),72,66,l10));
    const N=[0,1,2].map(i=>nouveau(T,i)); N.forEach((P,i)=>lueurCN(c,P.x,P.y-16,72,66,l3(i)));
    caneCN(c,CANE.x,CANE.y+bob(11),CANE.s,T);
    FILE.forEach(([x,y],k)=>canetonCN(c,x,y+bob(k),SCN,{eau:true,T}));
    /* les trois nouveaux : sur la berge, en l'air, puis dans l'eau ; plouf à l'arrivée et à chaque « plouf » */
    N.forEach((P,i)=>{ c.save(); if(P.a){ c.translate(P.x,P.y); c.rotate(P.a); c.translate(-P.x,-P.y); } canetonCN(c,P.x,P.y,SCN,{eau:P.eau,pas:P.pas??-1,T}); c.restore();
      if(enR&&!fini){ ploufCN(c,BERGE[i],R3,entreE(T,tN[i]+.3,tN[i]+1.1)); ploufCN(c,P.x,P.y,entreE(T,tPlouf[i]-.05,tPlouf[i]+.75),.8); } });
    /* les nombres : 10 au-dessus de la file, puis 11, 12, 13 dans la même bulle ; dans l'accroche, 10 puis 3 au-dessus des trois coureurs */
    if(!enQ){ if(T>=tDix0) bulleNbGS(c,...BULLE,10,{r:44,z:zoom(T,tDix0,.3)}); if(T>=tTrois0){ const P=N[1]; bulleNbGS(c,P.x,P.y-120,3,{r:40,z:zoom(T,tTrois0,.3)}); } }
    if(enR&&!fini&&T>=tDixR){ let n=10; tN.forEach((t,k)=>{ if(T>=t) n=11+k; }); bulleNbGS(c,...BULLE_R,n,{r:46,z:zoom(T,n===10?tDixR:tN[n-11],.3),lueur:lumGF(T,tTreize2-.1,tTreize2+1.2)}); }
    if(enQ&&!fini){ const [,,L,tOk,bonne]=K.Qs[0];
      XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseCN(c,x,YS,T>=noms[k]?[3,13,12][k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
      K.pastilles(c,T,0,ANCRES,O); } }

  /* ---------- Ti Margo : gestes LOCAUX, la main toujours à plus de 40 px de la tête ---------- */
  const GRAND={x:330,sol:1790,ech:200,ry:.05}, PETIT={x:190,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  const gestesCN=(P,T)=>({
    montre(){ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; },
    fier(){ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; },
    salut(t,d=1.4){ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.3,2.15+.6*e,.3); P.cd.set(1.0,1.85,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; },
    reflechit(){ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; } });
  function jouer(P,T,cam){ const g=Object.assign(gestes(P,T),gestesCN(P,T)), pl=plein(T), enQ=T>=q&&T<f; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T<acc+1.4) g.salut(T-acc,1.4); else if(enQ) T<r?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=-1.2; scene.taille=.6; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:f,choix:[3,13,12].map((n,i)=>[ardoiseSvgCN(n),noms[i]])});
  /* la miniature : la cane entière, ses dix canetons dans l'eau, les trois de la berge, et un « ? » dans l'eau libre, sur aucun caneton (aucune réponse) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(10,-378); c.scale(.9,.9); ETANG(c);
    caneCN(c,CANE.x,CANE.y,CANE.s); FILE.forEach(([x,y])=>canetonCN(c,x,y,SCN,{eau:true})); BERGE.forEach(x=>canetonCN(c,x,YB,SCN)); c.restore(); demandeCT(c,270,335,62,1); }
  miniShortGS(outils,q-.3,`Combien de canetons${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:'Les canetons',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,jouer };
};
