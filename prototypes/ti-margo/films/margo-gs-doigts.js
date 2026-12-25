/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 68 : « Les escargots du mur » (micro gs_quantite_doigts), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 03 (short). Voix : manim/voix/margo-gs-doigts-short.json.
   Tout le film en PLEIN ÉCRAN, devant un vieux mur de pierres, après la pluie (les gouttes s'arrêtent, des flaques brillent).
   Accroche : un seul escargot grimpe sur le mur. Question : « je lève une main entière, et encore un doigt » : un grand panneau blanc, dont la pointe
   va vers Ti Margo, montre SES deux mains vertes, en grand (cinq doigts, puis un doigt) ; aucun escargot pendant la question.
   Ardoises pendues à une poutre, A 6, B 5, C 7 (le chiffre à son mot) → A. Réponse : la main entière s'allume (5), le doigt s'allume (6) ;
   puis le panneau s'efface et les six escargots montent tout doucement sur le mur.
   Ceinture blanche. Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : DC.
   ============================================================ */
FILMS['doigts']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.195,'01-question':17.26,'01b-reponse':11.56,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPluie0=m0('pluie'), tEsc0=m0('escargots'), tMur0=m0('mur');
  const mq=m('01-question'), tLeve=mq('lève'), tMain=mq('main'), tDoigt=mq('doigt'), noms=[mq('six'),mq('cinq'),mq('sept')];
  const mr=m('01b-reponse'), tCinqR=mr('cinq'), tUnR=mr('un'), tSixR=mr('six'), tSix2=mr('six',2), tMontent=mr('montent'), tDouc=mr('doucement');
  const finTitre=tPluie0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurDC(c,x,y,r,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.6*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }

  /* ---------- la grande main verte de Ti Margo, paume vers nous : (wx, wy) = le poignet ; inner = +1 si le pouce est du côté des x croissants ;
     F = [pouce, index, majeur, annulaire, auriculaire] (0 plié, 1 levé) ; des bouts de doigts ronds, comme ceux d'un margouillat ---------- */
  const PW=104, PH=100, OFF=[36,12,-12,-36], ANG=[.24,.08,-.08,-.24], LEN=[92,102,94,74];
  function baseDC(wx,wy,inner,i,k){ if(i===0) return [wx+inner*PW*.4*k, wy-PH*.36*k]; return [wx+inner*OFF[i-1]*k, wy-PH*k+18*k]; }
  function boutDC(wx,wy,inner,i,f,k){ const [bx,by]=baseDC(wx,wy,inner,i,k); if(i===0){ const a=inner*.85, L=66*k; const rx=bx+Math.sin(a)*L, ry=by-Math.cos(a)*L, px=wx-inner*PW*.1*k, py=wy-PH*.3*k;   /* pouce plié = couché DEVANT la paume, jamais un moignon sur le côté */
      return [px+(rx-px)*f, py+(ry-py)*f]; }
    const a=inner*ANG[i-1], L=LEN[i-1]*k*(.26+.74*f); return [bx+Math.sin(a)*L,by-Math.cos(a)*L]; }
  /* la main : la paume d'abord (son contour), puis chaque doigt avec son propre contour (de l'auriculaire au pouce), puis le dedans de la paume par-dessus les bases :
     les doigts restent bien séparés */
  function mainDC(c,wx,wy,inner,F,{k=1,l=[],lr=[],cpt=[],glow=0,peau='#8ccf3f',bord='#2b6a12',clair='#c7ea8a'}={}){ c.save(); c.lineCap='round'; c.lineJoin='round';
    const W=26*k, segs=[0,1,2,3,4].map(i=>[...baseDC(wx,wy,inner,i,k),...boutDC(wx,wy,inner,i,F[i],k),i?W:W*1.12]);
    const paume=d=>d.roundRect(wx-PW*k/2,wy-PH*k,PW*k,PH*k,30*k);
    if(glow>.01) lueurDC(c,wx,wy-PH*k*.9,PH*k*1.9,glow);
    segs.forEach(([,,x,y],i)=>{ lueurDC(c,x,y,40*k,l[i]||0);  });
    forme(c,null,bord,8*k,paume);
    for(const i of [4,3,2,1,0]){ if(i===0&&F[0]<.5) continue; const [x0,y0,x1,y1,w]=segs[i]; c.strokeStyle=bord; c.lineWidth=w+8*k; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle=peau; c.lineWidth=w; c.stroke();
      if(i&&F[i]>.5) forme(c,clair,null,0,ell(x1,y1+4*k,W*.26,W*.3)); }
    forme(c,peau,null,0,paume); forme(c,clair,null,0,ell(wx-inner*6*k,wy-PH*k*.42,PW*k*.3,PH*k*.27));
    if(F[0]<.5){ const [x0,y0,x1,y1,w]=segs[0]; c.strokeStyle=bord; c.lineWidth=w+8*k; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle=peau; c.lineWidth=w; c.stroke(); }
    segs.forEach(([,,x,y],i)=>{ if(i&&F[i]<.35){ c.strokeStyle=bord; c.lineWidth=3*k; c.beginPath(); c.moveTo(x-9*k,y+2*k); c.lineTo(x+9*k,y+2*k); c.stroke(); } });
    segs.forEach(([,,x,y],i)=>{ const u=cpt[i]||0; if(u>.01){ c.save(); c.globalAlpha*=Math.min(1,u); c.lineWidth=8*k; c.strokeStyle='#e8590c'; c.beginPath(); c.arc(x,y,26*k,0,7); c.stroke(); c.lineWidth=4*k; c.strokeStyle='#ffd43b'; c.stroke(); c.restore(); } });
    c.restore(); }
  const N5=[1,1,1,1,1], U1=[0,1,0,0,0];

  /* ---------- un escargot qui grimpe (vu de côté, la tête vers le haut et la droite) : (x, y) = le milieu du pied ; t = l'onde de son pied ---------- */
  function escargotDC(c,x,y,s,t=0,a=-.75){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const o=3*Math.sin(t*3);
    /* la trace brillante derrière lui */ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=10; c.beginPath(); c.moveTo(-70,16); c.lineTo(-118,16); c.stroke();
    forme(c,'#d9b38c','#7a5230',4,d=>{ d.moveTo(-72,16); d.quadraticCurveTo(-30,8+o,30,10); d.quadraticCurveTo(62,6,74,-16); d.quadraticCurveTo(84,-34,70,-40); d.quadraticCurveTo(54,-40,50,-22); d.lineTo(40,0); d.lineTo(-60,0); d.quadraticCurveTo(-80,6,-72,16); d.closePath(); });
    for(const [dx,dy,ex,ey] of [[64,-38,72,-78],[56,-36,50,-72]]){ c.strokeStyle='#7a5230'; c.lineWidth=5; c.beginPath(); c.moveTo(dx,dy); c.lineTo(ex,ey); c.stroke(); forme(c,'#3d2414',null,0,ell(ex,ey,6)); }
    forme(c,'#3d2414',null,0,ell(76,-26,2.5));
    /* la coquille en spirale */ forme(c,'#e8590c','#7a2e0a',4,ell(-8,-36,50,46));
    c.strokeStyle='#7a2e0a'; c.lineWidth=4; c.beginPath(); for(let u=0;u<11;u+=.2){ const rr=44-u*3.7, px=-8+Math.cos(u)*rr, py=-36+Math.sin(u)*rr*.92; u?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
    forme(c,'rgba(255,255,255,.35)',null,0,ell(-26,-62,14,7,-.4)); c.restore(); }

  /* ---------- le décor : le ciel après la pluie, le vieux mur de pierres, l'herbe et ses flaques ; une poutre de bois en haut ---------- */
  const MUR_H=430, MUR_B=1200;   /* le mur commence bas : les pastilles A, B, C sont dans le ciel, loin du chaperon (caché par le panneau pendant la question) */
  const DECOR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,MUR_H); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,MUR_H+4);
    c.fillStyle='#fff'; for(const [x,y,s] of [[715,300,.5],[365,300,.45]])   /* les nuages entre les pastilles */ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); }
    c.fillStyle='#ced4da'; c.fillRect(0,MUR_H,1080,MUR_B-MUR_H);
    const P=['#adb5bd','#c4b8a8','#b5a898','#a8a39b','#bfb3a3'];
    for(let row=0,y=MUR_H;y<MUR_B;row++,y+=100){ for(let x=-(row%2)*80,i=0;x<1080;x+=160,i++){ forme(c,P[(row*3+i)%5],'#6c6258',4,boite(x+6,y+6,148,88,22)); forme(c,'rgba(255,255,255,.18)',null,0,ell(x+50,y+30,30,10)); } }
    /* la mousse en haut du mur, et le chaperon */ forme(c,'#868e96','#495057',4,boite(-10,MUR_H-24,1100,30,6));
    g=c.createLinearGradient(0,MUR_B,0,1920); g.addColorStop(0,'#69db7c'); g.addColorStop(1,'#2f9e44'); c.fillStyle=g; c.fillRect(0,MUR_B,1080,720);
    c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(let i=0;i<60;i++){ const x=(i*173)%1080, y=MUR_B+30+(i*311)%680; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x,y); c.lineTo(x+6,y-18); c.stroke(); }
    for(const [x,y,rx] of [[840,1440,120],[300,1860,90]]){ forme(c,'#74c0fc','#339af0',4,ell(x,y,rx,rx*.28)); forme(c,'rgba(255,255,255,.6)',null,0,ell(x-rx*.3,y-4,rx*.3,5)); }
    for(const x of [-6,1052]) forme(c,'#8b5a2b','#5c3317',5,boite(x,-10,34,MUR_H+10,6)); forme(c,'#8b5a2b','#5c3317',5,boite(-20,26,1120,30,8)); },true);
  /* les gouttes de pluie, qui s'arrêtent à « pluie » */
  function pluieDC(c,T){ const fin=passe(T,tPluie0,tPluie0+1); if(fin>=1) return; c.save(); c.globalAlpha*=1-fin; c.strokeStyle='#4dabf7'; c.lineWidth=5; c.lineCap='round';
    for(let i=0;i<34;i++){ const x=(i*131)%1080, y=((i*233)+T*900)%1700+80; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y+30); c.stroke(); } c.restore(); }

  /* ---------- les ardoises ---------- */
  const AW=240, AH=140, XS=[190,540,890], YS=150;
  function ardoiseDC(c,x,y,n,{z=1,l=0,pale=0}={}){ if(z<=0) return; c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*AW*.32,50); c.lineTo(x+g*AW*.32,y-AH/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-AW/2-4,-AH/2-4,AW+8,AH+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-AW/2,-AH/2,AW,AH,14)); forme(c,'#2f3e46','#1d262b',3,boite(-AW/2+15,-AH/2+15,AW-30,AH-30,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*AW*.32,-AH/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 100px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,5); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-AW/2-3,-AH/2-3,AW+6,AH+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgDC=n=>`<svg width="330" height="186" viewBox="0 0 330 186" style="display:block"><rect x="50" y="8" width="230" height="170" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="65" y="23" width="200" height="140" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="99" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="112" fill="#fff">${n}</text></svg>`;
  const ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:AW,r:AW/AH})), O={dirs:[PI/2,PI/2,PI/2]};

  /* ---------- le panneau des mains : x 80 → 1000, y 400 → 930 ; sa pointe descend vers Ti Margo (en bas à gauche) ---------- */
  const PAN={x:80,y:400,w:920,h:530}, MG=[350,860], MD=[730,860], KM=1.3;
  function panneauDC(c,T,enR){ const z=enR?1-passe(T,tSix2-.65,tSix2-.2):passe(T,tLeve-.3,tLeve+.1); if(z<=.01) return; c.save(); c.translate(540,665); c.scale(Math.min(1,z),Math.min(1,z)); c.translate(-540,-665);
    forme(c,'#fff','#495057',6,d=>{ d.roundRect(PAN.x,PAN.y,PAN.w,PAN.h,36); }); forme(c,'#fff',null,0,d=>{ d.moveTo(200,PAN.y+PAN.h-4); d.lineTo(320,PAN.y+PAN.h-4); d.lineTo(260,1090); d.closePath(); });
    c.strokeStyle='#495057'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(200,PAN.y+PAN.h); c.lineTo(260,1090); c.lineTo(320,PAN.y+PAN.h); c.stroke();
    const uG=enR?1:passe(T,tMain-.2,tMain+.2), uD=enR?1:passe(T,tDoigt-.25,tDoigt+.15);
    const tous=enR?lumGF(T,tSixR-.1,tSixR+1.2):0;
    if(uG>.01) mainDC(c,...MG,1,N5,{k:KM*Math.min(1,zoom(T,tMain-.2,.3)),glow:enR?Math.max(lumGF(T,tCinqR-.1,tCinqR+1),tous):0});
    if(uD>.01) mainDC(c,...MD,-1,U1,{k:KM*Math.min(1,zoom(T,tDoigt-.25,.3)),l:[0,enR?Math.max(lumGF(T,tUnR-.08,tUnR+.9),tous):0],cpt:[0,enR?passe(T,tUnR-.08,tUnR+.12):0]});
    if(enR&&T>=tCinqR) bulleNbGS(c,MG[0],MG[1]-(PH+LEN[1])*KM-82,5,{r:44,z:zoom(T,tCinqR,.3)});
    if(enR&&T>=tSixR) bulleNbGS(c,MD[0]+150,PAN.y+86,6,{r:54,z:zoom(T,tSixR,.3),lueur:tous});
    c.restore(); }

  /* ---------- les six escargots du mur (deux rangées de trois) ; ils montent tout doucement ---------- */
  const ESC=[[180,665],[480,660],[780,665],   /* la rangée du haut descend : antennes loin du chaperon */
    [330,850],[630,820],[930,850]];
  function escargots(c,T,fin){ const a=fin?1:passe(T,tSix2-.15,tSix2+.45), mont=fin?1:passe(T,tMontent-.2,tDouc+1.6); if(a<=.01) return;
    ESC.forEach(([x,y],i)=>{ lueurDC(c,x,y-30,130,fin?0:lumGF(T,tSix2-.1,tSix2+1.2)); escargotDC(c,x+mont*36,y-mont*22,1.4*a,T+i,-.95); }); }

  function dessiner(T){ const c=K.fond; DECOR(c);
    const enQ=T>=q, enR=T>=r, fini=T>=f;
    if(!enQ){ pluieDC(c,T); if(T>=tEsc0-.2){ const u=passe(T,tEsc0-.2,tEsc0+.3), mo=passe(T,tEsc0,q-.5); escargotDC(c,780+mo*40,940-mo*70,1.4*u,T,-.95); } }
    if(enR||fini) escargots(c,T,fini);
    if(enQ&&!fini){ panneauDC(c,T,enR); const [,,L,tOk,bonne]=K.Qs[0];
      XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseDC(c,x,YS,T>=noms[k]?[6,5,7][k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
      K.pastilles(c,T,0,ANCRES,O); } }

  /* ---------- Ti Margo : les gestes du socle ---------- */
  const GRAND={x:330,sol:1790,ech:200,ry:.05}, PETIT={x:160,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), enQ=T>=q&&T<f; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T<acc+1.4) g.salut(T-acc,1.4); else if(enQ) T<r?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=-1.2; scene.taille=.6; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.76; cam.d=9.2; cam.e=.04; } }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:f,choix:[6,5,7].map((n,i)=>[ardoiseSvgDC(n),noms[i]])});
  /* la miniature : UN escargot sur le mur, la grande main verte (cinq doigts) et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-40,-500); DECOR(c); c.restore();
    escargotDC(c,330,380,1.7,0,-.6); mainDC(c,700,520,1,N5,{k:1.35}); demandeCT(c,880,120,62,1); }
  miniShortGS(outils,q-.3,`Combien d'escargots${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:'Les escargots du mur',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,jouer };
};
