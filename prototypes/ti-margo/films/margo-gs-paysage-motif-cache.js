/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 54 : « Le tapis de la tisserande » (notion « Les motifs », micro gs_motif_cache), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 54). Voix : manim/voix/margo-gs-motif-cache-paysage.json.
   Tout le film en PLEIN ÉCRAN. Fanny est tisserande : son atelier, son grand métier à tisser en bois, des pelotes partout.
   Les tapis sont POSÉS sur le parquet, vus de dessus : de larges bandes de laine, une couleur par bande, des franges aux deux bouts.
   Une grosse pelote GRISE cache une bande : elle la couvre EN ENTIER (son rayon dépasse les coins de la bande) ; sous elle, tant qu'elle n'a pas roulé,
   la bande est peinte d'une couleur neutre (rien ne peut se voir). Elle roule seulement à la réponse.
   01 : jaune, bleue, bleue, jaune, bleue, bleue. 02 : jaune, bleue, bleue, [jaune], bleue, bleue, jaune ; le doigt de Ti Margo pousse la pelote.
   Q1 : verte, blanche, verte, blanche, [?], blanche, verte, blanche. A blanche, B verte, C rouge → B.
   Q2 : orange, rose, rose, orange, [?], rose, orange, rose, rose. A rose, B orange, C violette → A.
   00 : Ti Margo trébuche sur la pelote grise. 04b : il fait une galipette sur le tapis fini, puis se relève.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-cache']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.245,'01-regle':10.695,'02-cache':12.845,'03-question':19.315,'03b-reponse':14.835,'04-question':21.26,'04b-reponse':20.21,'05-appris':9.08,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-regle':1.4,'02-cache':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tOups=m0('Oups'), tLaine0=m0('laine'), tFan=m0('Fanny'), tTis=m0('tisserande'), tTap0=m0('tapis'), tB0=[m0('bande'),m0('bande',2)], tLaine2=m0('laine',2), tBandes0=m0('bandes');
  const m1=m('01-regle'), tTap1=m1('tapis'), tJ1=m1('jaune'), tBl1=m1('bleues'), tRec1=m1('recommence'), D1=[m1('jaune',2),m1('bleue'),m1('bleue',2),m1('jaune',3),m1('bleue',3),m1('bleue',4)];
  const m2=m('02-cache'), tPel2=m2('pelote'), D2=[m2('jaune'),m2('bleue'),m2('bleue',2)], tLa2=m2('là'), tCest2=m2('jaune',2), tPous=m2('pousse'), tJ2=m2('jaune',3);
  const mq=m('03-question'), W1=[mq('verte'),mq('blanche'),mq('verte',2),mq('blanche',2)], tLa1=mq('là'), tPel1=mq('pelote'), tQuel1=mq('quelle'), cq1=[mq('blanche',3),mq('verte',3),mq('rouge')];
  const mr=m('03b-reponse'), tB=mr('B'), tUneV=mr('verte'), tUneB=mr('blanche'), tRecR=mr('recommence'), tApB=mr('blanche',2), tVR=mr('verte',2), tSiB=mr('blanche',3), tBls=mr('blanches'), tRgR=mr('rouge');
  const mq2=m('04-question'), tOr2=mq2('orange'), tRo2=mq2('roses'), tRec2=mq2('recommence'), tQuel2=mq2('quelle'), tPelq2=mq2('pelote'), tAv2=mq2('avant'), tAp2=mq2('après'), cq2=[mq2('rose'),mq2('orange',2),mq2('violette')];
  const ms=m('04b-reponse'), tA=ms('A'), tLor=ms("l'orange"), tApS=ms('Après'), tDeux=ms('deux'), tRoseR=ms('rose',2), tSiO=ms('orange'), tDeuxO=ms('orange',2), tVioR=ms('violet'), tTapis4=ms('tapis');
  const mA=m('05-appris'), tCacheA=mA('caché'), tDisA=mA('dis'), tRegA=mA('règle'), tRegarde=mA('regarde'), tAvA=mA('avant'), tApA=mA('après');
  const finTitre=tFan-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tTapis4-.55;
  /* « non » : le coupon se secoue un peu */
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe TP) ---------- */
  function toileSvgTP(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]); }, restore(){ [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]=S.pop(); },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('') }; return o; }

  /* ---------- la laine : une couleur par bande ; « cache » = la couleur neutre peinte sous la pelote tant qu'elle n'a pas roulé ---------- */
  const LAINE={jaune:['#ffd43b','#a86f00'],bleue:['#3b8ef0','#0b4a8f'],verte:['#40c057','#1b6e2d'],blanche:['#ffffff','#5c6670'],orange:['#ff922b','#a84300'],rose:['#f783ac','#a61e5a'],
    rouge:['#f03e3e','#8f1111'],violette:['#9775fa','#4a2aa8'],cache:['#8d8478','#5c544a']};
  /* une bande tissée (x, y = le coin en haut à gauche) : des petits « v » en rangées */
  function bandeTP(c,k,x,y,w,h){ const [f,b]=LAINE[k]; c.save(); c.fillStyle=f; c.fillRect(x,y,w,h);
    c.strokeStyle=k==='blanche'?'rgba(92,102,112,.3)':'rgba(0,0,0,.15)'; c.lineWidth=3; c.lineCap='round'; c.lineJoin='round';
    const nx=Math.max(3,Math.round(w/30)), dx=w/nx, dy=dx*.8; c.beginPath(); for(let yy=y+dy*.75;yy<y+h-dy*.2;yy+=dy) for(let i=0;i<nx;i++){ const x0=x+i*dx; c.moveTo(x0+dx*.2,yy-dy*.3); c.lineTo(x0+dx*.5,yy+dy*.2); c.lineTo(x0+dx*.8,yy-dy*.3); } c.stroke();
    c.strokeStyle=b; c.globalAlpha*=.6; c.lineWidth=3; c.beginPath(); c.moveTo(x+1.5,y); c.lineTo(x+1.5,y+h); c.moveTo(x+w-1.5,y); c.lineTo(x+w-1.5,y+h); c.stroke(); c.restore(); }
  /* une bande qui s'allume : un liseré orange et jaune, à l'intérieur (visible même sur le jaune et l'orange) */
  function glowTP(c,x,y,w,h,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.lineJoin='round';
    for(const [k,lw] of [['#e8590c',13],['#ffe34d',6]]){ c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.rect(x+9,y+9,w-18,h-18); c.stroke(); c.shadowBlur=0; } c.restore(); }
  /* « pas dans la règle » : une lumière bleue */
  function paleTP(c,x,y,w,h,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.95; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.95)'; c.lineWidth=12; c.beginPath(); c.rect(x+9,y+9,w-18,h-18); c.stroke(); c.restore(); }
  /* un tapis : ks = les couleurs des bandes, de gauche à droite ; cache = l'indice de la bande sous la pelote (-1 : aucune) */
  function tapisTP(c,ks,x0,y,w,h,{lum=()=>0,pale=()=>0,cache=-1,fr=34,tout=0}={}){ const n=ks.length, W=n*w; c.save();
    c.fillStyle='rgba(30,15,5,.4)'; c.fillRect(x0+10,y+14,W,h);
    /* les franges aux deux bouts */ c.strokeStyle='#f1e3c6'; c.lineWidth=5; c.lineCap='round'; for(const g of [-1,1]){ const xb=g<0?x0:x0+W; for(let yy=y+9;yy<=y+h-7;yy+=13){ c.beginPath(); c.moveTo(xb,yy); c.lineTo(xb+g*fr,yy+3*Math.sin(yy*.7)); c.stroke(); } }
    ks.forEach((k,i)=>bandeTP(c,i===cache?'cache':k,x0+i*w,y,w,h)); c.strokeStyle='#4a2c14'; c.lineWidth=6; c.beginPath(); c.rect(x0,y,W,h); c.stroke(); c.restore();
    if(tout>.02){ c.save(); c.globalAlpha*=Math.min(1,tout); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.rect(x0-fr-12,y-12,W+2*fr+24,h+24); c.stroke(); c.restore(); }
    ks.forEach((k,i)=>{ if(i===cache) return; glowTP(c,x0+i*w,y,w,h,lum(i)); paleTP(c,x0+i*w,y,w,h,pale(i)); }); }
  /* un morceau qui s'allume : un cadre doré autour de bandes voisines */
  function cadreTP(c,x,y,w,h,l,{dy=24,ins=8}={}){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=30;
    for(const [k,lw] of [['#e8590c',15],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.roundRect(x+ins,y-dy,w-2*ins,h+2*dy,28); c.stroke(); c.shadowBlur=0; } c.restore(); }
  /* la grosse pelote grise, vue de dessus : des brins en ellipses autour du centre, qui tournent quand elle roule */
  const BRINS=[[.92,.36,0],[.9,.58,.7],[.88,.24,1.5],[.8,.5,2.3],[.92,.44,2.9],[.62,.3,.4],[.7,.2,2.0],[.45,.28,1.1]];
  function peloteTP(c,x,y,r,{rot=0,l=0,ombre=true,coul=['#adb5bd','#495057','#868e96','#dee2e6']}={}){ c.save(); c.translate(x,y);
    if(ombre){ c.fillStyle='rgba(30,15,5,.38)'; c.beginPath(); c.ellipse(r*.12,r*.16,r,r,0,0,2*PI); c.fill(); }
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(10,r*.12); c.beginPath(); c.arc(0,0,r+r*.06,0,2*PI); c.stroke(); c.stroke(); c.restore(); }
    c.fillStyle=coul[0]; c.beginPath(); c.arc(0,0,r,0,2*PI); c.fill(); c.lineWidth=Math.max(2.5,r/26);
    BRINS.forEach(([a,b,an],i)=>{ c.strokeStyle=i%2?coul[2]:coul[3]; c.beginPath(); c.ellipse(0,0,r*a,r*b,an+rot,0,2*PI); c.stroke(); });
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r*.38,-r*.42,r*.24,r*.13,-.7,0,2*PI); c.fill();
    c.strokeStyle=coul[1]; c.lineWidth=Math.max(4,r/22); c.beginPath(); c.arc(0,0,r,0,2*PI); c.stroke(); c.restore(); }
  /* un coupon de laine (une bande seule), pour les choix : (x, y) = son centre, 150 × 208 */
  const CW=150, CH=208;
  function couponTP(c,k,x,y,{s=1,l=0,pale=0,ombre=true}={}){ c.save(); c.translate(x,y); c.scale(s,s);
    if(ombre){ c.fillStyle='rgba(30,15,5,.38)'; c.fillRect(-CW/2+8,-CH/2+12,CW,CH); }
    bandeTP(c,k,-CW/2,-CH/2,CW,CH); c.strokeStyle='#4a2c14'; c.lineWidth=6; c.beginPath(); c.rect(-CW/2,-CH/2,CW,CH); c.stroke(); c.restore();
    glowTP(c,x-CW/2*s,y-CH/2*s,CW*s,CH*s,l); paleTP(c,x-CW/2*s,y-CH/2*s,CW*s,CH*s,pale); }

  /* ---------- le parquet sombre où l'on pose les tapis (le blanc s'y voit bien) ---------- */
  const PARQUET=decorGF(c=>{ for(let k=0;k*90<1080;k++){ const y=k*90; c.fillStyle=k%2?'#7c4b2a':'#734426'; c.fillRect(0,y,1920,90); c.strokeStyle='rgba(40,18,5,.55)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke();
      for(let x=(k*373)%480;x<1920;x+=480){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+90); c.stroke(); }
      c.strokeStyle='rgba(255,220,180,.07)'; c.lineWidth=2; for(let j=0;j<3;j++){ c.beginPath(); c.moveTo(0,y+22+j*22); c.bezierCurveTo(600,y+16+j*22,1300,y+30+j*22,1920,y+20+j*22); c.stroke(); } } },true);

  /* ---------- 01 : jaune, bleue, bleue, jaune, bleue, bleue ---------- */
  const WB=240, HB=290, X01=240, Y01=395, K01=['jaune','bleue','bleue','jaune','bleue','bleue'];
  function regle(c,T){ PARQUET(c); const lu=i=>Math.max(lumGF(T,D1[i],D1[i]+.9),K01[i]==='jaune'?lumGF(T,tJ1,tBl1-.15):lumGF(T,tBl1,tRec1-.05));
    tapisTP(c,K01,X01,Y01,WB,HB,{lum:lu,tout:lumGF(T,tTap1-.1,tTap1+.9)});
    cadreTP(c,X01,Y01,3*WB,HB,lumGF(T,D1[2]+.25,1e9,.4)*.85); cadreTP(c,X01+3*WB,Y01,3*WB,HB,lumGF(T,D1[5]+.25,1e9,.4)*.85); }

  /* ---------- 02 : la pelote cache la quatrième bande ; le doigt de Ti Margo dit le tapis, puis pousse la pelote ---------- */
  const X02=120, Y02=495, K02=['jaune','bleue','bleue','jaune','bleue','bleue','jaune'], RP2=194, XP2=X02+3.5*WB, YP2=Y02+HB/2, MONTE2=350;
  const xb2=i=>X02+(i+.5)*WB, tPush1=tPous+1.0;
  function cache(c,T){ PARQUET(c); const pu=passe(T,tPous,tPush1), py=YP2-MONTE2*pu, rev=T>=tPous-.05;
    tapisTP(c,K02,X02,Y02,WB,HB,{lum:i=>i<3?lumGF(T,D2[i],D2[i]+.9):i===3?lumGF(T,tJ2-.1,1e9,.3):0,cache:rev?-1:3});
    /* elle vient de rouler : elle tourne encore un peu sur place, des traits de vitesse derrière elle */
    const e=Math.exp(-Math.max(0,T-s2)*2.2), sw=T<s2+2.5?3*Math.sin((T-s2)*7)*e:0;
    if(T<s2+1.1){ c.save(); c.globalAlpha=1-passe(T,s2+.5,s2+1.1); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=9; c.lineCap='round'; for(const [dy,l] of [[-110,120],[-30,170],[60,140]]){ c.beginPath(); c.moveTo(XP2+RP2+40,YP2+dy); c.lineTo(XP2+RP2+40+l,YP2+dy); c.stroke(); } c.restore(); }
    peloteTP(c,XP2+sw,py,RP2,{rot:-(T<s2+2.5?2.2*e:0)-MONTE2*pu/RP2,l:Math.max(lumGF(T,tPel2-.1,tPel2+1.3),lumGF(T,tLa2-.05,tCest2+.9))});
    /* le doigt : il arrive d'en bas, touche les trois premières bandes, s'arrête sous la pelote, puis la pousse et repart */
    const arr=[...D2,tLa2], xs=[xb2(0),xb2(1),xb2(2),XP2], ys=[Y02+HB-50,Y02+HB-50,Y02+HB-50,YP2+RP2+22], en=1-passe(T,D2[0]-.9,D2[0]-.25), so=passe(T,tPush1+.15,tPush1+.85);
    if(T>D2[0]-.9&&so<1){ let x, y; if(T>=tPous-.35){ x=XP2; y=T<tPous?mel(ys[3],YP2+RP2,passe(T,tPous-.35,tPous)):py+RP2; }
      else { let j=0; while(j<arr.length-1&&T>=arr[j+1]-.32) j++; const v=j<arr.length-1?passe(T,arr[j+1]-.32,arr[j+1]-.04):0; x=mel(xs[j],xs[Math.min(j+1,3)],v); y=mel(ys[j],ys[Math.min(j+1,3)],v)+Math.sin(PI*v)*46; }
      doigtGF(c,x,y+560*(en+so),1.05,PI/2,{qui:'margo'}); } }

  /* ---------- les questions : un tapis de 8 ou 9 bandes en haut ; trois coupons de laine en bas ---------- */
  const WQ=124, HQ=172, YQ=244, YQc=YQ+HQ/2, RPQ=110, DESC=215, HID=4, X1Q=640-4*WQ, X2Q=640-4.5*WQ;
  const KQ1=['verte','blanche','verte','blanche','verte','blanche','verte','blanche'], KQ2=['orange','rose','rose','orange','rose','rose','orange','rose','rose'];
  const CH1=['blanche','verte','rouge'], CH2=['rose','orange','violette'], XB=[250,590,930], YB=850;
  const FORMES=XB.map(x=>({type:'rectangle',x,y:YB,t:CH,r:CH/CW,a:PI/2})), DIRS={dirs:[-2.3,-2.3,-2.3],ep:8};
  function coupons(c,T,KS,cq,{lum=[],pale=[],sec=[]}={}){ XB.forEach((x,i)=>couponTP(c,KS[i],x+(sec[i]||0),YB,{l:Math.max(lumGF(T,cq[i],cq[i]+1.1),lum[i]||0),pale:pale[i]||0})); }
  function question1(c,T){ PARQUET(c); tapisTP(c,KQ1,X1Q,YQ,WQ,HQ,{lum:i=>i<4?lumGF(T,W1[i],W1[i]+.9):0,cache:HID}); const px=X1Q+4.5*WQ;
    peloteTP(c,px,YQc,RPQ,{l:lumGF(T,tLa1-.05,tPel1+1.2)}); demandeCT(c,px,YQc,RPQ*.5,zoom(T,tQuel1,.4)); coupons(c,T,CH1,cq1); K.pastilles(c,T,0,FORMES,DIRS); }
  function reponse1(c,T){ PARQUET(c); const t1=tVR, t0=t1-1.0, u=passe(T,t0,t1), px=X1Q+4.5*WQ, py=YQc+DESC*u, rev=T>=t0-.02;
    const lum=i=>i===0?lumGF(T,tUneV,tUneV+1):i===1?lumGF(T,tUneB,tUneB+1):i===3?lumGF(T,tApB,tApB+1.1):i===4?lumGF(T,t1,t1+1.5):0;
    tapisTP(c,KQ1,X1Q,YQ,WQ,HQ,{lum,pale:i=>i===3||i===5?lumGF(T,tBls-.1,tBls+1.2):0,cache:rev?-1:HID});
    for(const j of [0,2,6]) cadreTP(c,X1Q+j*WQ,YQ,2*WQ,HQ,lumGF(T,tRecR,1e9,.4)*.85); cadreTP(c,X1Q+4*WQ,YQ,2*WQ,HQ,lumGF(T,t1+.3,1e9,.4)*.85);
    peloteTP(c,px,py,RPQ,{rot:DESC*u/RPQ}); if(T<t0) demandeCT(c,px,YQc,RPQ*.5,1);
    coupons(c,T,CH1,[1e9,1e9,1e9],{lum:[0,Math.max(lumGF(T,tB,tB+1.3),lumGF(T,t1,t1+1.4)),0],sec:[secoue(T,tSiB),0,secoue(T,tRgR)],pale:[lumGF(T,tSiB-.1,tSiB+1.1),0,lumGF(T,tRgR-.1,tRgR+1.1)]});
    K.pastilles(c,T,0,FORMES,DIRS); }
  function question2(c,T){ PARQUET(c); const px=X2Q+4.5*WQ;
    tapisTP(c,KQ2,X2Q,YQ,WQ,HQ,{lum:i=>Math.max(KQ2[i]==='orange'?lumGF(T,tOr2,tRo2-.15):lumGF(T,tRo2,tRec2+.3),i===3?lumGF(T,tAv2,tAv2+1.2):0,i===5?lumGF(T,tAp2,tAp2+1.2):0),cache:HID});
    peloteTP(c,px,YQc,RPQ,{l:lumGF(T,tPelq2-.15,tPelq2+1.1)}); demandeCT(c,px,YQc,RPQ*.5,zoom(T,tQuel2,.4)); coupons(c,T,CH2,cq2); K.pastilles(c,T,1,FORMES,DIRS); }
  function reponse2(c,T){ PARQUET(c); const t1=tRoseR, t0=t1-1.0, u=passe(T,t0,t1), px=X2Q+4.5*WQ, py=YQc+DESC*u, rev=T>=t0-.02;
    const lum=i=>i===3?lumGF(T,tLor-.1,tLor+1.3):i===5?lumGF(T,tApS-.05,tDeux+1):i===4?lumGF(T,t1,t1+1.5):0;
    tapisTP(c,KQ2,X2Q,YQ,WQ,HQ,{lum,pale:i=>i===3?lumGF(T,tDeuxO-.1,tDeuxO+1.1):0,cache:rev?-1:HID});
    cadreTP(c,X2Q+4*WQ,YQ,2*WQ,HQ,lumGF(T,t1+.25,1e9,.4)*.9); for(const j of [0,6]) cadreTP(c,X2Q+j*WQ,YQ,3*WQ,HQ,lumGF(T,t1+.6,1e9,.4)*.8);
    peloteTP(c,px,py,RPQ,{rot:DESC*u/RPQ,l:lumGF(T,tDeux-.1,tDeux+1.2)}); if(T<t0) demandeCT(c,px,YQc,RPQ*.5,1);
    coupons(c,T,CH2,[1e9,1e9,1e9],{lum:[Math.max(lumGF(T,tA,tA+1.3),lumGF(T,t1,t1+1.4)),0,0],sec:[0,secoue(T,tSiO),secoue(T,tVioR)],pale:[0,lumGF(T,tSiO-.1,tSiO+1.1),lumGF(T,tVioR-.1,tVioR+1.1)]});
    K.pastilles(c,T,1,FORMES,DIRS); }

  /* ---------- l'atelier de Fanny ---------- */
  const SOL=850, FX=235, FY=1010, FS=1.86;
  const murSol=c=>{ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#fbefd9'); g.addColorStop(1,'#f1dab4'); c.fillStyle=g; c.fillRect(0,0,1920,SOL); const h=c.createLinearGradient(0,SOL,0,1080); h.addColorStop(0,'#b57a48'); h.addColorStop(1,'#d69f68'); c.fillStyle=h; c.fillRect(0,SOL,1920,230); c.strokeStyle='rgba(90,50,20,.3)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,SOL); c.lineTo(960+k*230,1080); c.stroke(); } c.fillStyle='#fffaf0'; c.fillRect(0,SOL-24,1920,24); c.fillStyle='rgba(120,80,40,.35)'; c.fillRect(0,SOL-26,1920,4); };
  /* le grand métier à tisser en bois, vu de face : deux montants, les fils de chaîne, le peigne, le tissage commencé, l'ensouple où s'enroule le tapis */
  const ML=440, MR=1090, MH=110, TIS0=430, TIS1=640, TISK=['jaune','bleue','bleue','jaune','bleue'];   /* le tissage, de bas en haut */
  const bois=(c,x,y,w,h,r=8)=>{ c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(x+5,y+4,w-10,Math.min(10,h/4),4); c.fill(); };
  function metierTP(c){ c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse((ML+MR)/2,1004,390,22,0,0,7); c.fill();
    /* les fils de chaîne */ c.strokeStyle='#f1e3c6'; c.lineWidth=3; for(let x=ML+52;x<=MR-52;x+=13){ c.beginPath(); c.moveTo(x,MH+40); c.lineTo(x,TIS0); c.stroke(); }
    /* le tissage commencé, bande après bande */ const hb=(TIS1-TIS0)/TISK.length; TISK.forEach((k,i)=>bandeTP(c,k,ML+46,TIS1-(i+1)*hb,MR-ML-92,hb)); c.strokeStyle='#4a2c14'; c.lineWidth=4; c.beginPath(); c.rect(ML+46,TIS0,MR-ML-92,TIS1-TIS0); c.stroke();
    /* les montants, leurs pieds */ for(const x of [ML,MR]){ bois(c,x-24,MH-20,48,1000-MH+20,10); bois(c,x-64,968,128,34,8); }
    /* la traverse du haut, le cadre des lisses, le peigne */ bois(c,ML-44,MH-14,MR-ML+88,48,10); bois(c,ML+16,270,MR-ML-32,28,6); bois(c,ML+16,345,MR-ML-32,22,6);
    c.strokeStyle='rgba(92,51,23,.7)'; c.lineWidth=3; for(let x=ML+58;x<=MR-58;x+=26){ c.beginPath(); c.moveTo(x,298); c.lineTo(x,345); c.stroke(); }
    bois(c,ML+10,TIS0-42,MR-ML-20,26,6); c.strokeStyle='rgba(92,51,23,.8)'; c.lineWidth=3; for(let x=ML+34;x<=MR-34;x+=10){ c.beginPath(); c.moveTo(x,TIS0-16); c.lineTo(x,TIS0-4); c.stroke(); }
    /* la poitrinière, puis l'ensouple : le tapis enroulé */ bois(c,ML-40,TIS1,MR-ML+80,40,10);
    c.fillStyle='#3b8ef0'; c.strokeStyle='#0b4a8f'; c.lineWidth=5; c.beginPath(); c.roundRect(ML+30,740,MR-ML-60,66,33); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.roundRect(ML+50,750,MR-ML-100,14,7); c.fill();
    c.strokeStyle='#f1e3c6'; c.lineWidth=3; for(let x=ML+52;x<=MR-52;x+=13){ c.beginPath(); c.moveTo(x,TIS1+40); c.lineTo(x,742); c.stroke(); }
    for(const x of [ML+18,MR-18]){ c.fillStyle='#8a5a33'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.arc(x,773,22,0,7); c.fill(); c.stroke(); }
    c.restore(); }
  const atelierFond=fini=>decorGF(c=>{ murSol(c);
    /* la fenêtre */ const fx=1150, fy=90, fw=170, fh=250; c.save(); c.shadowColor='#fff'; c.shadowBlur=50; c.fillStyle='#fff'; c.fillRect(fx-16,fy-16,fw+32,fh+32); c.restore(); const g=c.createLinearGradient(0,fy,0,fy+fh); g.addColorStop(0,'#7cc9ff'); g.addColorStop(1,'#e4f6ff'); c.fillStyle=g; c.fillRect(fx,fy,fw,fh);
    c.fillStyle='#fff'; for(const [u,v,r] of [[50,70,24],[80,60,28],[110,74,22]]){ c.beginPath(); c.arc(fx+u,fy+v,r,0,7); c.fill(); } c.fillStyle='#8fd16a'; c.beginPath(); c.moveTo(fx,fy+fh); c.quadraticCurveTo(fx+70,fy+fh-70,fx+fw,fy+fh-40); c.lineTo(fx+fw,fy+fh); c.closePath(); c.fill();
    c.strokeStyle='#b98a5a'; c.lineWidth=14; c.strokeRect(fx-5,fy-5,fw+10,fh+10); c.lineWidth=8; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke();
    /* l'étagère à pelotes, en haut à droite */ c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(1350,300,520,24,5); c.fill(); c.stroke(); for(const x of [1400,1820]){ c.beginPath(); c.moveTo(x,324); c.lineTo(x,364); c.lineTo(x-34,324); c.closePath(); c.fill(); c.stroke(); }
    metierTP(c); },true);
  const FONDS=[atelierFond(false),atelierFond(true)];
  const ETAGERE=[['jaune',1410],['bleue',1510],['rose',1610],['verte',1710],['orange',1810]];
  const peloteCoul=k=>{ const [a,b]=LAINE[k]; return [a,b,'rgba(0,0,0,.18)','rgba(255,255,255,.4)']; };
  /* Fanny : chignon brun, bandeau orange, tunique bleu canard, tablier de lin ; bras = sa main droite qui montre le métier ; salut = elle fait coucou */
  function fannyTP(c,T,{l=0,salut=0}={}){ const s=FS; c.save();
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(FX,FY-420,40,FX,FY-420,360); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(FX-380,FY-800,760,780); c.restore(); }
    c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(FX,FY,100*s,16*s,0,0,7); c.fill();
    c.translate(FX,FY); c.scale(s,s); c.lineJoin='round';
    /* les jambes, les chaussures */ c.fillStyle='#495057'; c.fillRect(-26,-120,20,116); c.fillRect(6,-120,20,116); c.fillStyle='#5c3317'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*18,-4,20,8,0,0,7); c.fill(); }
    /* la tunique, le tablier */ c.fillStyle='#0c8599'; c.strokeStyle='#0b5563'; c.lineWidth=3; c.beginPath(); c.moveTo(-42,-290); c.lineTo(42,-290); c.lineTo(58,-108); c.lineTo(-58,-108); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f3e8d2'; c.strokeStyle='#a68a64'; c.beginPath(); c.moveTo(-30,-232); c.lineTo(30,-232); c.lineTo(42,-114); c.lineTo(-42,-114); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-28,-232); c.lineTo(-22,-288); c.moveTo(28,-232); c.lineTo(22,-288); c.stroke();
    /* une petite pelote rose dans la poche du tablier */ c.fillStyle='#f783ac'; c.strokeStyle='#a61e5a'; c.lineWidth=3; c.beginPath(); c.arc(12,-168,15,0,7); c.fill(); c.stroke(); c.fillStyle='#e6d5b5'; c.strokeStyle='#a68a64'; c.beginPath(); c.roundRect(-10,-162,44,34,5); c.fill(); c.stroke();
    /* la tête */ c.fillStyle='#e0a370'; c.strokeStyle='#9a6136'; c.lineWidth=3; c.beginPath(); c.rect(-12,-306,24,20); c.fill(); c.beginPath(); c.arc(0,-335,44,0,7); c.fill(); c.stroke();
    c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-348,46,PI*1.05,PI*1.95); c.fill(); c.beginPath(); c.arc(0,-398,24,0,7); c.fill(); c.strokeStyle='#ff922b'; c.lineWidth=8; c.beginPath(); c.arc(0,-342,47,PI*1.12,PI*1.88); c.stroke();
    c.strokeStyle='#d9a066'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-412); c.lineTo(32,-386); c.stroke();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-338,6,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15+2,-340,2.2,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-324,15,.25,PI-.25); c.stroke(); c.fillStyle='rgba(255,120,120,.45)'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*26,-322,8,0,7); c.fill(); }
    /* les bras : des manches cernées, des mains ; la gauche le long du corps, la droite montre le métier (ou fait coucou) */
    const sw=salut*Math.sin(T*9)*14, mains=[[-70,-168],[mel(96,104+sw,salut),mel(-236,-420,salut)]], coudes=[[-64,-226],[mel(82,92,salut),mel(-250,-330,salut)]];
    [-1,1].forEach((g,i)=>{ const [hx,hy]=mains[i], [kx,ky]=coudes[i]; for(const [k,w] of [['#0b5563',25],['#0c8599',19]]){ c.strokeStyle=k; c.lineWidth=w; c.lineCap='round'; c.beginPath(); c.moveTo(g*38,-276); c.quadraticCurveTo(kx,ky,hx,hy); c.stroke(); }
      c.fillStyle='#e0a370'; c.strokeStyle='#9a6136'; c.lineWidth=3; c.beginPath(); c.arc(hx,hy,17,0,7); c.fill(); c.stroke(); });
    c.restore(); }
  /* le tapis fini, posé sur le sol devant le métier (en perspective) */
  const TSB=[760,1820,925], TSF=[700,1880,1065];
  function tapisSolTP(c,l=0){ const n=KQ2.length, P=(u,v)=>{ const xa=mel(TSB[0],TSB[1],u), xb=mel(TSF[0],TSF[1],u); return [mel(xa,xb,v),mel(TSB[2],TSF[2],v)]; }; c.save();
    c.fillStyle='rgba(60,30,10,.3)'; c.beginPath(); c.moveTo(TSB[0]+12,TSB[2]+10); c.lineTo(TSB[1]+12,TSB[2]+10); c.lineTo(TSF[1]+12,TSF[2]+8); c.lineTo(TSF[0]+12,TSF[2]+8); c.closePath(); c.fill();
    c.strokeStyle='#f1e3c6'; c.lineWidth=5; c.lineCap='round'; for(const [u,g] of [[0,-1],[1,1]]) for(let v=.06;v<.97;v+=.11){ const [x,y]=P(u,v); c.beginPath(); c.moveTo(x,y); c.lineTo(x+g*30,y+2); c.stroke(); }
    KQ2.forEach((k,i)=>{ const [f,b]=LAINE[k], A=P(i/n,0), B=P((i+1)/n,0), C=P((i+1)/n,1), D=P(i/n,1); c.fillStyle=f; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.lineTo(...D); c.closePath(); c.fill();
      c.strokeStyle='rgba(0,0,0,.13)'; c.lineWidth=3; for(let v=.2;v<.95;v+=.22){ const [x0,y0]=P((i+.12)/n,v), [x1,y1]=P((i+.88)/n,v); c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); }
      c.strokeStyle=b; c.globalAlpha=.6; c.beginPath(); c.moveTo(...A); c.lineTo(...D); c.stroke(); c.globalAlpha=1; });
    c.strokeStyle='#4a2c14'; c.lineWidth=5; c.beginPath(); c.moveTo(...P(0,0)); c.lineTo(...P(1,0)); c.lineTo(...P(1,1)); c.lineTo(...P(0,1)); c.closePath(); c.stroke();
    if(l>.02){ c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.stroke(); } c.restore();
    /* le pied droit du métier est posé SUR le tapis : on le redessine par-dessus */ bois(c,MR-24,TSB[2]-30,48,1000-TSB[2]+30,10); bois(c,MR-64,968,128,34,8); }
  /* la pelote grise de l'accroche : Ti Margo bute dessus, elle roule vers la gauche et s'arrête */
  const PG0=1424, PG1=1238, PGR=44, PGY=FY-PGR-4;
  function atelier(c,T,{fini=false}={}){ FONDS[fini?1:0](c); const ll=Math.max(lumGF(T,tLaine0-.1,tLaine0+1.3),lumGF(T,tLaine2-.1,tLaine2+1.1)), hb=(TIS1-TIS0)/TISK.length;
    /* le tissage s'allume : tout le tapis, puis une bande, puis la suivante */
    glowTP(c,ML+46-9,TIS0-9,MR-ML-92+18,TIS1-TIS0+18,lumGF(T,tTap0-.1,tB0[0]-.15)); for(let i=0;i<2;i++) glowTP(c,ML+46-9,TIS1-(i+1)*hb-9,MR-ML-92+18,hb+18,lumGF(T,tB0[i],tB0[i]+.9));
    ETAGERE.forEach(([k,x])=>peloteTP(c,x,262,36,{coul:peloteCoul(k),l:ll,ombre:false}));
    for(const [k,x,y,r] of [['jaune',552,1036,27],['verte',628,1044,25]]) peloteTP(c,x,y,r,{coul:peloteCoul(k),l:ll,ombre:false});
    if(fini) tapisSolTP(c,lumGF(T,tTapis4-.1,tTapis4+1.4));
    else { const w=entreE(T,TR0+.02,TR0+1.15), u=1-(1-w)*(1-w), x=mel(PG0,PG1,u); c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(x+6,FY-2,PGR*1.1,10,0,0,7); c.fill(); c.restore(); peloteTP(c,x,PGY,PGR,{rot:-(PG0-x)/PGR,l:ll,ombre:false}); }
    fannyTP(c,T,{l:lumGF(T,tFan-.1,tTis+.7),salut:T>=f?passe(T,f+.1,f+.5):0}); }

  /* ---------- 05 : trois tableaux, un par idée ---------- */
  const P5=j=>[606,26+j*345,1284,338], W5=150, H5=190, X5=690, R5=124, K5=['jaune','bleue','bleue','jaune','bleue','bleue'], XP5=X5+3.5*W5, XFIN5=1735;
  const FOND5=decorGF(c=>{ murSol(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#7c4b2a'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.restore();
      c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); c.strokeStyle='rgba(40,18,5,.5)'; c.lineWidth=3; for(let yy=y+56;yy<y+h;yy+=90){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); } c.restore();
      c.strokeStyle='#4a2c14'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); } },true);
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tCacheA-.1,tRegarde-.3),lumGF(T,tRegarde-.1,tApA+.3),lumGF(T,tApA+.3)];
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), yt=y+(h-H5)/2, yc=y+h/2; if(vifs[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*vifs[j]; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      const t0=tApA+.35, t1=t0+1.0, u=j===2?passe(T,t0,t1):0, rev=j===2&&T>=t0-.02;
      const lum=i=>j===0&&i<3?lumGF(T,tDisA-.1+i*.3,tDisA+.4+i*.3,.15,.2):j===1&&i===2?lumGF(T,tAvA,1e9,.3):j===1&&i===4?lumGF(T,tApA,1e9,.3):j===2&&i===3?lumGF(T,t1,1e9,.3):0;
      tapisTP(c,K5,X5,yt,W5,H5,{lum,cache:j<2||!rev?3:-1,fr:28}); if(j===0) cadreTP(c,X5,yt,3*W5,H5,lumGF(T,tRegA+.3,1e9,.4)*.85,{dy:18});
      peloteTP(c,mel(XP5,XFIN5,u),yc,R5,{rot:(XFIN5-XP5)*u/R5,l:j===0?lumGF(T,tCacheA-.1,tCacheA+1.2):0});
      if(j===1){ const cadre=[x+5,y+5,w-10,h-10]; for(const [xi,t] of [[X5+2.5*W5-14,tAvA],[X5+4.5*W5+14,tApA]]){ const v=1-passe(T,t-.45,t-.05); if(v<1) doigtGF(c,xi,yc+48+300*v,.72,PI/2,{qui:'margo',cadre}); } } } }

  /* ---------- Ti Margo ---------- */
  const TMD={x:1575,sol:FY,ech:182}, CACHE={x:-1500,sol:FY,ech:182,ry:0}, APP={x:246,sol:1005,ech:164,ry:.12};
  /* l'accroche : il marche vers la gauche en disant « Salut », bute sur la pelote, se rattrape, se tourne vers nous */
  const WALK0=acc+.05, TR0=tOups-.32, TR1=tOups+.85, TURN1=TR1+.6;
  const entreeTP=T=>({...TMD,x:mel(1705,TMD.x,passe(T,WALK0,TR0))-34*passe(T,TR0,TR0+.45),ry:mel(-1.25,-.05,passe(T,TR1,TURN1))});
  /* la galipette sur le tapis fini (comme la roulade validée de margo-gs-forme-classer.js) */
  const XG0=1150, XG1=1572, TG0=tFinQ+.35, TG1=TG0+1.45, CXg=.5, CYg=.93, RBg=1.02;
  const MONTE=[0,-.13,.05,.46,.55,.33,-.2,-.15,-.11,-.18,-.22,-.13,0], monteTP=T=>{ const z=(T-TG0-.214)/.1, i=Math.floor(z); return i<0||i>=MONTE.length-1?0:MONTE[i]+(MONTE[i+1]-MONTE[i])*(z-i); };
  const rouleTP=T=>{ const w=entreE(T,TG0,TG1), u=w<.5?2*w*w*.9+.1*w:1-(1-w)*(1-w)*2*.9-.1*(1-w), bo=douxE(entreE(T,TG0-.4,TG0+.12))*(1-douxE(entreE(T,TG1-.2,TG1+.22))); return {u,bo,x:XG0+(XG1-XG0)*u}; };
  const plein=T=>T>=f?{x:XG1,sol:FY,ech:182,ry:-.05}:T>=ap?APP:T>=tFinQ?(({x,bo})=>({x,sol:FY,ech:182,ry:mel(.12+1.2*bo,-.05,passe(T,TG1+.3,TG1+.9))}))(rouleTP(T)):T>=s1?CACHE:entreeTP(T);
  function dessiner(T){ const c=K.fond;
    if(T>=f||(T>=tFinQ&&T<ap)) atelier(c,T,{fini:true}); else if(T>=ap) appris(c,T);
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) cache(c,T); else if(T>=s1) regle(c,T); else atelier(c,T); }

  /* ---------- la carte : le même coupon, écrit en SVG ---------- */
  const carteSvg=k=>{ const c=toileSvgTP(); couponTP(c,k,0,0,{s:.98,ombre:false}); return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:CH1.map((k,i)=>[carteSvg(k),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:tFinQ,choix:CH2.map((k,i)=>[carteSvg(k),cq2[i]])})];
  /* la miniature : jaune, bleue, bleue, la pelote, bleue, bleue, jaune ; rien ne donne une réponse */
  const cm=toileSvgTP(); tapisTP(cm,['jaune','bleue','bleue','cache','bleue','bleue','jaune'],80,170,120,220,{fr:28}); peloteTP(cm,440,280,132,{ombre:false});
  miniPaysageGS(outils,s1+.5,`Sous la pelote${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreTP"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreTP)"><rect width="1000" height="560" fill="#7c4b2a"/>${cm.svg()}</g></svg></div>`);
  const J=jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
    geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false; if(T>=ap){ g.pouce(); return true; }
      if(T>=tFinQ){ const {u,bo}=rouleTP(T);
        if(bo>.02){ /* la boule : dos rond, tête rentrée, genoux contre le ventre ; elle tourne autour de son milieu */
          P.hanche+=(.86-P.hanche)*bo; P.tx+=(.95-P.tx)*bo; P.tetX+=(.75-P.tetX)*bo; P.tetY*=1-bo; P.tetZ*=1-bo; P.ty*=1-bo; P.gesteD='poing'; const va=(v,x,y,z)=>{ v.x+=(x-v.x)*bo; v.y+=(y-v.y)*bo; v.z+=(z-v.z)*bo; };
          va(P.mg,-.36,.92,.98); va(P.md,.36,.92,.98); va(P.cg,-.62,1.05,.62); va(P.cd,.62,1.05,.62); va(P.pg,-.24,.32,.5); va(P.pd,.24,.32,.5); P.qEnroule=1; P.qSway=0;
          const a=2*PI*u, x=scene.x, cy=CYg+(RBg-CYg)*Math.sin(Math.min(PI,a/2)); racine.rotation.z=-a; scene.x=x+CXg-CXg*Math.cos(a)-CYg*Math.sin(a); scene.y=monteTP(T)+cy+CXg*Math.sin(a)-CYg*Math.cos(a); scene.cacherOmbre=true; return true; }
        if(T>=TG1){ g.fier(); return true; } return false; }
      if(T<s1){ if(T<TR0){ if(T>=WALK0) marcher((T-WALK0)*1.15,P); g.salut(Math.max(0,T-acc),TR0-acc); return true; }
        if(T<TURN1){ const k=T<TR0+.25?douxE((T-TR0)/.25):1-douxE(entreE(T,TR0+.45,TR1)); g.oups(); racine.rotation.z=.32*k; P.pg.y=.24*k; P.pg.z=-.28*k; P.jaw=.6; return true; } }
      return false; }});
  return { clips,FIN,titre:'Le tapis de la tisserande',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ racine.rotation.order='ZYX'; racine.rotation.z=0; scene.cacherOmbre=false; J(P,T,cam); } };
};
