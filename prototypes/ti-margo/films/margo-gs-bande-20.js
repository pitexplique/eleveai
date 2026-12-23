/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 65 : « La course de kayak » (micro gs_rang_bande_20), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 65. Voix : manim/voix/margo-gs-bande-20-short.json.
   Une rivière vue du bord ; six kayaks rangés l'un au-dessus de l'autre (dans l'ordre, de haut en bas), la proue vers la droite ;
   dans chaque kayak un animal de la rivière (canard, loutre, grenouille) en gilet orange, sa pagaie dans les pattes.
   Sur la proue, une plaque blanche : ⛔ un numéro n'apparaît QU'à son mot (15, 16, 17 à l'accroche ; 19 au mot « dix-neuf » de la question ;
   20 au mot « vingt » de « C : vingt ») ; le kayak du milieu n'a pas de numéro.
   Question : A 18, B 8, C 20 sur trois panneaux posés sur des bouées (chiffre à son mot) → A ; le « 18 » se colle sur la plaque au mot « dix-huit ».
   « Partez ! » : Ti Margo (seul personnage) agite son drapeau, les kayaks filent vers la droite. Un héron et une libellule au bord.
   Ceinture jaune. Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! ».
   ============================================================ */
FILMS['bande-20']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':13.645,'01-question':13.405,'01b-reponse':16.6,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tKay0=m0('kayaks'), tOrd0=m0("l'ordre"), t0=[m0('quinze'),m0('seize'),m0('dix-sept')], tOh0=m0('oh'), tPer0=m0('perdu'), tNum0=m0('numéro');
  const mq=m('01-question'), tEntQ=mq('entre'), tDsQ=mq('dix-sept'), tDnQ=mq('dix-neuf'), tNumQ=mq('numéro'), cq=[mq('dix-huit'),mq('huit'),mq('vingt')];
  const mr=m('01b-reponse'), tDsR=mr('dix-sept'), tDhR=mr('dix-huit'), tDnR=mr('dix-neuf'), tDhR2=mr('dix-huit',2), tHuitR=mr('huit'), tManR=mr('manque'), tUnR=mr('un',2), tVinR=mr('vingt'), tDnR2=mr('dix-neuf',2), tPar=mr('partez'), tAll=mr('allez');
  const finTitre=acc+1.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const tCam=tDnR2+.75;   /* la carte s'en va ; on revoit tout le bord de la rivière */

  /* ---------- les outils de dessin (suffixe K) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function chiffresK(c,n,fs,{coul='#1d2b53',vif='#ff922b',dl=[],dx=0}={}){ const s=String(n); c.save(); c.font=`900 ${Math.round(fs)}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='alphabetic';
    const W=[...s].map(ch=>c.measureText(ch).width), kern=-.03*fs, tot=W.reduce((a,b)=>a+b,0)+kern*(s.length-1), M=c.measureText(s), y=(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2;
    let x=-tot/2+dx; [...s].forEach((ch,i)=>{ const L=Math.min(1,dl[i]||0); c.fillStyle=coul; c.fillText(ch,x,y); if(L>.02){ c.save(); c.globalAlpha=L; c.shadowColor='#ffb700'; c.shadowBlur=24; c.fillStyle=vif; c.fillText(ch,x,y); c.restore(); } x+=W[i]+kern; }); c.restore(); }
  /* une plaque blanche, bord bleu nuit ; n = le numéro (à son mot), dz = il arrive, l = elle brille ; manque / fantome : « il manque le un devant » */
  function plaqueK(c,x,y,w,h,{n=null,dz=1,l=0,dl=[],manque=0,fantome=0}={}){ c.save(); c.translate(x,y);
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,16); c.stroke(); c.restore(); }
    forme(c,'#fff','#1d2b53',6,boite(-w/2,-h/2,w,h,12));
    if(manque>.02){ c.save(); c.globalAlpha=manque; c.setLineDash([9,7]); forme(c,'rgba(255,212,59,.16)','#f08c00',4,boite(-w/2+14,-h/2+14,w*.36,h-28,8)); c.restore();
      if(fantome>.02){ c.save(); c.globalAlpha=fantome; c.font=`900 ${Math.round(h*.72)}px "Segoe UI"`; c.textAlign='center'; const M=c.measureText('1'); c.setLineDash([9,6]); c.lineWidth=5; c.strokeStyle='#f08c00'; c.strokeText('1',-w/2+14+w*.18,(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2); c.restore(); } }
    if(n!==null&&dz>0){ c.save(); c.scale(Math.min(1.25,dz),Math.min(1.25,dz)); chiffresK(c,n,h*.72,{dl,dx:manque*w*.17}); c.restore(); }
    c.restore(); }

  /* ---------- le décor : le ciel, l'autre rive, la rivière ; notre rive, l'herbe, les roseaux ---------- */
  const EAU=[132,988];
  const RIV=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,140); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,150);
    forme(c,'#69db7c',null,0,d=>{ d.moveTo(0,132); for(let x=0;x<=1080;x+=90) d.quadraticCurveTo(x+45,76+(x%180?14:0),x+90,118); d.lineTo(1080,140); d.lineTo(0,140); d.closePath(); });
    for(const [x,h] of [[90,70],[300,52],[620,64],[930,58]]){ forme(c,'#2f9e44','#1b5e20',3,ell(x,118-h*.6,h*.55,h*.5)); forme(c,'#8b5a2b',null,0,boite(x-6,118-h*.2,12,h*.3,2)); }
    g=c.createLinearGradient(0,EAU[0],0,EAU[1]); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.fillRect(0,EAU[0],1080,EAU[1]-EAU[0]);
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let i=0;i<34;i++){ const x=(i*317)%1080, y=EAU[0]+40+(i*197)%(EAU[1]-EAU[0]-60); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-8,x+44,y); c.stroke(); }
    g=c.createLinearGradient(0,EAU[1],0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g;
    c.beginPath(); c.moveTo(0,EAU[1]+6); for(let x=0;x<=1080;x+=120) c.quadraticCurveTo(x+60,EAU[1]-10,x+120,EAU[1]+6); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    forme(c,'#c2a378',null,0,d=>{ d.moveTo(380,1920); d.quadraticCurveTo(520,1500,640,1300); d.lineTo(760,1300); d.quadraticCurveTo(700,1560,760,1920); d.closePath(); });
    /* les roseaux à gauche */ for(let i=0;i<9;i++){ const x=30+i*26, h=220+(i%3)*50; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(x,1210+h*.2); c.quadraticCurveTo(x+8,1210-h*.3,x+4,1210-h*.6); c.stroke(); if(i%2) forme(c,'#8b5a2b','#5c3317',2,ell(x+4,1210-h*.6,7,22)); }   /* (23/12) 130 px plus bas : les sommets restent sous la rive, loin du kayak 20, de sa pagaie et du drapeau */
    for(const [x,y,k] of [[70,1330,'#fff'],[900,1820,'#ffd43b'],[120,1760,'#ff8fc0'],[960,1240,'#fff']]){ for(let a=0;a<5;a++) forme(c,k,null,0,ell(x+Math.cos(a*1.26)*12,y+Math.sin(a*1.26)*12,9)); forme(c,'#fab005',null,0,ell(x,y,7)); }
    for(const [x,y,w] of [[300,1880,90],[860,1600,70]]) forme(c,'#adb5bd','#495057',4,ell(x,y,w,w*.45)); },true);

  /* ---------- un kayak vu de côté : (x, y) = le milieu de la coque à la ligne d'eau ; proue à droite ---------- */
  const LONG=450, PX=370, PW=146, PH=100;   /* la plaque est sur la proue, à PX du bout arrière */
  const COQUES=[['#f03e3e','#8f1111'],['#fab005','#a86f00'],['#3b8ef0','#0b4a8f'],['#40c057','#1b6e2d'],['#9775fa','#4a2aa8'],['#ff922b','#a84300']];
  function coqueK(c,x,y,[k,b],l=0){ const x0=x-LONG/2, x1=x+LONG/2;
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.ellipse(x,y-2,LONG/2+14,40,0,0,7); c.stroke(); c.restore(); }
    forme(c,'rgba(255,255,255,.4)',null,0,ell(x,y+20,LONG*.52,9));
    forme(c,k,b,5,d=>{ d.moveTo(x0,y-14); d.quadraticCurveTo(x,y-26,x1,y-14); d.quadraticCurveTo(x1-60,y+22,x,y+22); d.quadraticCurveTo(x0+60,y+22,x0,y-14); d.closePath(); });
    forme(c,'rgba(255,255,255,.3)',null,0,d=>{ d.moveTo(x0+40,y-12); d.quadraticCurveTo(x,y-22,x1-40,y-12); d.quadraticCurveTo(x,y-14,x0+40,y-12); d.closePath(); });
    forme(c,'#343a40','#111',3,ell(x-LONG/2+150,y-20,46,7)); }
  /* un animal pagayeur, tourné vers la droite (vers la proue) : canard, loutre ou grenouille ; pa = l'angle de la pagaie */
  const PAG=[{t:'canard',p:'#fff',b:'#868e96'},{t:'loutre',p:'#a9744f',b:'#5c3317'},{t:'grenouille',p:'#69db7c',b:'#2b8a3e'},{t:'loutre',p:'#c79a6b',b:'#6b4420'},{t:'canard',p:'#ffe066',b:'#a86f00'},{t:'grenouille',p:'#94d82d',b:'#5c940d'}];
  function pagayeurK(c,x,y,A,pa){ const cx=x-LONG/2+150;
    /* le corps et le gilet */ forme(c,A.p,A.b,4,boite(cx-26,y-78,52,62,20)); forme(c,'#ff6b00','#a84300',4,boite(cx-28,y-64,56,46,10)); c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(cx-28,y-44); c.lineTo(cx+28,y-44); c.stroke();
    /* la tête */ const hx=cx+4, hy=y-98;
    if(A.t==='loutre'){ for(const g of [-1,1]) forme(c,A.p,A.b,3,ell(hx+g*16,hy-18,7,7)); forme(c,A.p,A.b,4,ell(hx,hy,25,22)); forme(c,'#fff3e0',A.b,2,ell(hx+14,hy+6,13,10)); forme(c,'#212529',null,0,ell(hx+24,hy+2,5,4)); forme(c,'#212529',null,0,ell(hx+5,hy-6,4,5)); c.strokeStyle='#495057'; c.lineWidth=1.5; for(const v of [-2,4]){ c.beginPath(); c.moveTo(hx+18,hy+6+v*.6); c.lineTo(hx+34,hy+4+v); c.stroke(); } }
    else if(A.t==='canard'){ forme(c,A.p,A.b,4,ell(hx,hy,23,22)); forme(c,'#ff922b','#a84300',3,d=>{ d.moveTo(hx+18,hy-2); d.quadraticCurveTo(hx+42,hy,hx+40,hy+8); d.quadraticCurveTo(hx+28,hy+12,hx+16,hy+8); d.closePath(); }); forme(c,'#212529',null,0,ell(hx+8,hy-7,4.5,5)); forme(c,'#fff',null,0,ell(hx+9.5,hy-8.5,1.4)); }
    else { forme(c,A.p,A.b,4,ell(hx,hy+2,26,19)); for(const g of [-1,1]) { forme(c,A.p,A.b,3,ell(hx+g*11+4,hy-15,10,10)); forme(c,'#fff','#212529',1.5,ell(hx+g*11+5,hy-15,6,6)); forme(c,'#212529',null,0,ell(hx+g*11+7,hy-15,3)); } c.strokeStyle=A.b; c.lineWidth=3; c.beginPath(); c.moveTo(hx+4,hy+8); c.quadraticCurveTo(hx+18,hy+14,hx+26,hy+4); c.stroke(); }
    /* la pagaie double : tenue par les deux pattes, au milieu */ const mx=cx+16, my=y-50, L=90, co=Math.cos(pa), si=Math.sin(pa);
    c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(mx-co*L,my-si*L); c.lineTo(mx+co*L,my+si*L); c.stroke();
    for(const g of [-1,1]) forme(c,'#ffd43b','#a86f00',3,ell(mx+g*co*L,my+g*si*L,20,9,pa));
    for(const g of [-1,1]) forme(c,A.p,A.b,3,ell(mx+g*co*22,my+g*si*22,8,8)); }

  /* ---------- les six kayaks : 15, 16, 17, (sans numéro), 19, 20 ---------- */
  const YK=[168,322,476,630,784,938], XK=300, NK=[15,16,17,18,19,20], IV=3;
  const plaqueXY=(x,y)=>[x-LONG/2+PX,y-14-PH/2];
  /* le départ : chaque kayak file vers la droite (un peu décalés), les pagaies tournent */
  const DEP=[.12,0,.2,.06,.16,.08], dxK=(T,k)=>{ const u=T-tPar-.1-DEP[k]; return u<=0?0:110*Math.pow(u,1.5); };   /* lent : les kayaks restent dans l'image plus de 4 s après « Partez ! » */
  function kayaks(c,T,{lk=()=>0,lp=()=>0,num=()=>null,dz=()=>1,dl=()=>[],bouge=()=>0}={}){ YK.forEach((y0,k)=>{ const dx=dxK(T,k), x=XK+dx, b=bouge(k), y=y0+b*3*Math.sin(T*12);
      const rame=dx>0?.5*Math.sin((T-tPar)*9+k*1.3):-.38+.04*Math.sin(T*1.6+k);
      if(x-LONG/2>1100) return;
      coqueK(c,x,y,COQUES[k],lk(k)); pagayeurK(c,x,y,PAG[k],rame); const [px,py]=plaqueXY(x,y);
      c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(px,py+PH/2); c.lineTo(px,y-16); c.stroke();
      plaqueK(c,px,py,PW,PH,{n:num(k),dz:dz(k),l:lp(k),dl:dl(k)}); }); }

  /* ---------- les trois panneaux de la question, posés sur des bouées (à droite) ---------- */
  const XP=830, YP=[160,440,720], BW=200, BH=120;
  const ANCRES=YP.map(y=>({type:'rectangle',x:XP,y:y+18,t:BW,r:BW/(BH+36)}));
  function panneauK(c,y,n,{z=1,l=0,pale=0,manque=0,fantome=0}={}){ if(z<=0) return; c.save(); c.globalAlpha*=1-.5*pale; const k=Math.min(1.2,z);
    forme(c,'rgba(255,255,255,.45)',null,0,ell(XP,y+BH/2+38,78,8));
    forme(c,'#ff6b00','#a84300',4,boite(XP-60,y+BH/2+10,120,34,14)); c.fillStyle='#fff'; c.fillRect(XP-60,y+BH/2+22,120,8);
    c.translate(XP,y); c.scale(k,k); plaqueK(c,0,0,BW,BH,{n,l,manque,fantome}); c.restore(); }

  /* ---------- le héron, debout sur la rive (à droite) ; la libellule près des roseaux ---------- */
  function heronK(c,x0,y0,T){ c.save(); c.translate(x0,y0); c.scale(.78,.78);   /* .78 : le bec reste dans l'image, l'aile à 40 px de la queue de Ti Margo */ const x=0, y=0, b=Math.sin(T*1.3)*3; c.lineCap='round';
    c.strokeStyle='#f59f00'; c.lineWidth=7; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*10,y-170); c.lineTo(x+g*14,y); c.stroke(); }
    forme(c,'#ced4da','#495057',4,ell(x,y-205,62,40,-.25)); forme(c,'#868e96','#495057',3,d=>{ d.moveTo(x-30,y-214); d.quadraticCurveTo(x-80,y-196,x-96,y-170); d.quadraticCurveTo(x-60,y-182,x-20,y-190); d.closePath(); });
    c.strokeStyle='#495057'; c.lineWidth=17; c.beginPath(); c.moveTo(x+38,y-228); c.quadraticCurveTo(x+64,y-280+b,x+40,y-318+b); c.stroke(); c.strokeStyle='#e9ecef'; c.lineWidth=11; c.stroke();
    forme(c,'#e9ecef','#495057',3,ell(x+42,y-328+b,19,16)); forme(c,'#212529',null,0,d=>{ d.moveTo(x+30,y-338+b); d.quadraticCurveTo(x+20,y-350+b,x+8,y-348+b); d.lineTo(x+30,y-334+b); d.closePath(); });
    forme(c,'#f59f00','#a86f00',2,d=>{ d.moveTo(x+56,y-332+b); d.lineTo(x+108,y-322+b); d.lineTo(x+56,y-322+b); d.closePath(); }); forme(c,'#212529',null,0,ell(x+48,y-332+b,3.5)); c.restore(); }
  function libelluleK(c,x,y,T){ const yy=y+6*Math.sin(T*2.2), a=.5+.4*Math.sin(T*40); c.save(); c.translate(x,yy);
    for(const g of [-1,1]) for(const v of [-1,1]) forme(c,'rgba(208,235,255,.85)','#4dabf7',2,ell(g*4,v*16*a-2,26,7,v*(.25+.2*a)*g));
    c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-40,0); c.lineTo(10,0); c.stroke(); forme(c,'#1971c2',null,0,ell(16,0,9,8)); c.restore(); }

  /* ---------- le drapeau du départ (dans la main gauche de Ti Margo, à gauche de l'écran) ---------- */
  function drapeauK(c,x,y,a,T){ c.save(); c.translate(x,y); c.rotate(a); c.lineCap='round'; c.strokeStyle='#8b5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(0,40); c.lineTo(0,-200); c.stroke();
    const w=Math.sin(T*8)*8; c.beginPath(); c.moveTo(0,-200); c.quadraticCurveTo(-60,-212+w,-130,-196); c.lineTo(-130,-116); c.quadraticCurveTo(-60,-132-w,0,-120); c.closePath(); c.save(); c.clip();
    for(let i=0;i<5;i++) for(let j=0;j<3;j++){ c.fillStyle=(i+j)%2?'#212529':'#fff'; c.fillRect(-130+i*26,-214+j*32,26,32); } c.restore(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke(); c.restore(); }

  /* ---------- l'image ---------- */
  const GRAND={x:520,sol:1800,ech:200,ry:-.1}, PETIT={x:215,sol:1840,ech:120,ry:.15}, MAIN_D=[GRAND.x-250,1170], HERON=[975,1660], LIB=[900,1100];   /* la libellule à droite : le drapeau ne passe jamais sur elle */
  function dessiner(T){ const c=K.fond; RIV(c);
    const enQ=T>=q&&T<tCam, enR=T>=r;
    if(!enQ){ heronK(c,...HERON,T); libelluleK(c,...LIB,T); }
    else libelluleK(c,...LIB,T);
    /* les numéros : 15, 16, 17 à l'accroche ; 19 au mot de la question ; 20 au mot « vingt » ; 18 se colle au mot de la réponse */
    const tN=[t0[0],t0[1],t0[2],tDhR,tDnQ,cq[2]];
    const lk=k=>k===IV?Math.max(lumGF(T,tOh0-.1,tOh0+1),lumGF(T,tEntQ-.1,tDnQ+.9)):lumGF(T,tKay0-.1,tKay0+.9);
    const lp=k=>{ if(enR) return Math.max(k===2?lumGF(T,tDsR-.08,tDsR+.75):0,k===IV?Math.max(lumGF(T,tDhR-.05,tDhR+.9),lumGF(T,tDhR2-.1,tDhR2+1.1)):0,k===4?Math.max(lumGF(T,tDnR-.08,tDnR+.75),lumGF(T,tDnR2-.1,tDnR2+.9)):0,k===5?lumGF(T,tVinR-.1,tVinR+1.1):0);
      if(T>=q) return Math.max(k===2?lumGF(T,tDsQ-.08,tDsQ+.75):0,k===4?lumGF(T,tDnQ-.05,tDnQ+.9):0,k===IV?lumGF(T,tNumQ-.1,tNumQ+1):0,k===5?lumGF(T,cq[2]-.05,cq[2]+.9):0);
      return Math.max(k<3?lumGF(T,t0[k]-.08,t0[k]+.75):0,lumGF(T,tOrd0-.1,tOrd0+.8),k===IV?lumGF(T,tPer0-.1,tNum0+1):0); };
    kayaks(c,T,{lk,lp,num:k=>T>=tN[k]?NK[k]:null,dz:k=>zoom(T,tN[k],k===IV?.45:.3),bouge:k=>k===IV?lumGF(T,tOh0-.1,tOh0+1.3):0});
    if(enQ){ const [,,L,tOk]=K.Qs[0];
      [18,8,20].forEach((n,k)=>{ const ok=enR&&k===0?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==0?passe(T,tOk,tOk+.3):0;
        const l=enR?Math.max(ok,k===0?lumGF(T,tDhR-.1,tDhR+1):0,k===1?lumGF(T,tHuitR-.1,tHuitR+1.2):0,k===2?lumGF(T,tVinR-.1,tVinR+1.2):0):lumGF(T,cq[k]-.08,cq[k]+1.05);
        panneauK(c,YP[k],T>=cq[k]?n:null,{z:T<L[k]?0:zoom(T,L[k],.3),l,pale,manque:enR&&k===1?passe(T,tManR-.25,tManR+.15):0,fantome:enR&&k===1?passe(T,tUnR-.1,tUnR+.2):0}); });
      K.pastilles(c,T,0,ANCRES,{dirs:[PI,PI,PI]}); }   /* (23/12) à gauche de leur panneau : loin du panneau suivant */
    if(T>=tCam){ /* le drapeau : levé, il s'abaisse d'un coup au mot « Partez ! », puis s'agite */
      const a=T<tPar-.1?-.15:T<tPar+.25?mel(-.15,.95,passe(T,tPar-.1,tPar+.2)):.95-.3*passe(T,tPar+.25,tPar+.7)+(T>=tAll-.1&&T<tAll+1.4?.22*Math.sin((T-tAll)*11):0);
      drapeauK(c,...MAIN_D,-a,T); } }

  /* ---------- la carte : les mêmes plaques ---------- */
  const plaqueSvg=n=>`<svg width="330" height="186" viewBox="0 0 330 186" style="display:block"><rect x="45" y="13" width="240" height="160" rx="14" fill="#fff" stroke="#1d2b53" stroke-width="7"/><text x="165" y="96" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="900" font-size="118" fill="#1d2b53">${n}</text></svg>`;
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:tCam,choix:[18,8,20].map((n,i)=>[plaqueSvg(n),cq[i]])});
  /* la miniature : les kayaks 15, 16, 17 et celui qui a perdu son numéro, un « ? » sur sa plaque (aucune réponse) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.scale(.875,.875); c.translate(-20,-25); c.save(); c.scale(1.09,1); RIV(c); c.restore();   /* la rivière remplit les 1000 px ; le canard 15 entier en haut, le 4e kayak entier en bas */
    YK.slice(0,4).forEach((y,k)=>{ coqueK(c,XK+120,y,COQUES[k]); pagayeurK(c,XK+120,y,PAG[k],-.38); const [px,py]=plaqueXY(XK+120,y); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(px,py+PH/2); c.lineTo(px,y-16); c.stroke(); plaqueK(c,px,py,PW,PH,{n:k<3?NK[k]:null}); });
    c.restore(); const [px,py]=plaqueXY(XK+120,YK[3]); demandeCT(c,(px-20)*.875,(py-25)*.875,44,1); }
  miniShortGS(outils,q-.3,`Quel numéro${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);

  /* ---------- Ti Margo : gestes LOCAUX (la main toujours à plus de 40 px de la tête) ---------- */
  const plein=T=>T>=q&&T<tCam?PETIT:GRAND;
  function mainVers(P,cote,[px,py],{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=cote, k=1;
    for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } const my=(Y+(HAUTEUR/2-py)/ech*k)/tl;
    if(cote>0){ P.md.set(mx,my,mz); P.cd.set(.45+mx*.45,(my+1.62)/2,.2); } else { P.mg.set(mx,my,mz); P.cg.set(-.45+mx*.45,(my+1.62)/2,.2); } }
  const gestesK=(P,T)=>({
    ouvre(){ P.gesteD='ouverte'; P.md.set(1.05,1.92+Math.sin(T*3)*.05,.5); P.cd.set(.82,1.5,.2); P.tetY=.08+Math.sin(T*1.7)*.07; },
    montre(){ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; },
    fier(){ P.gesteD='pouce'; P.md.set(1.3,2.2+Math.sin(T*4)*.04,.45); P.cd.set(.95,1.68,.14);   /* fier LOCAL validé (pouce à 72 px au moins de la tête) */ P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; },
    salut(t,d=1.4){ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; },   /* salut LOCAL validé */
    reflechit(){ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; } });
  const qs=[[q,r,tCam]];
  function jouer(P,T,cam){ const g=Object.assign(gestes(P,T),gestesK(P,T)), pl=plein(T), Q=T>=q&&T<tCam?qs[0]:null; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier();
    else if(T>=tCam){ if(T>=tAll-.1&&T<tAll+1.4) g.fier(); else g.ouvre(); }
    else if(T>=t0[0]-.3&&T<tOh0) g.montre(); else g.ouvre();
    if(T>=tCam){ mainVers(P,-1,[MAIN_D[0],MAIN_D[1]+14],GRAND); P.gesteD=P.gesteD; }
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=-1.2; scene.taille=.6; scene.x=.1; scene.ry=-.12; scene.cacherOmbre=false; P.jaw=.62; g.fier(); cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; } }
  return { clips,FIN,titre:'La course de kayak',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,jouer };
};
