/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 59 : « Mon parcours de sport » (notion « Les motifs », micro gs_motif_inventer, avec de vrais objets), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 59). Voix : manim/voix/margo-gs-motif-inventer-short.json.
   Tout le film en PLEIN ÉCRAN : un terrain de sport, vu d'un peu au-dessus ; Ti Margo SEUL, un rouge-gorge dans l'herbe, deux canards sur la mare.
   Le parcours est posé PAR TERRE en trois rangées (une rangée = la règle : un cerceau rouge, deux plots jaunes), 180 px environ de l'une à l'autre.
   Le matériel arrive du bord gauche : Ti Margo sort de l'image et revient avec UN cerceau (main gauche, tenu penché par son bord du haut)
   et DEUX plots (main droite, par la pointe). Il pose le cerceau (son bord de devant touche le sol, il se couche), passe un plot à sa main gauche,
   puis pose un plot de chaque main : aucune pile ne reste au-dessus d'un plot posé.
   Règle des trajets : un objet porté reste TOUJOURS à 30 px au moins de tout objet posé (mesuré) ; il passe par le bas, la main basse.
   Accroche : rangée 1, puis rangée 2 (son cerceau). Question : il pose les deux plots de la rangée 2 au mot « plot », puis attend au fond à gauche ;
   la place vide (rangée 3) a son « ? » dedans. A un plot, B un cerceau, C un banc → B.
   Réponse : il va chercher le dernier cerceau et deux plots (la place vide s'efface avant qu'il n'arrive), pose le cerceau, puis deux plots ;
   « hop » : il saute dans le cerceau ; « zig, zag » : il passe derrière un plot, devant l'autre.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-inventer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.99,'01-question':19.56,'01b-reponse':22.25,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tParc=m0('parcours'), tCer0=m0('cerceau'), tDeux0=m0('deux'), tPlots0=m0('plots'), tRec0=m0('recommence');
  const mq=m('01-question'), WQ=[mq('Cerceau'),mq('plot'),mq('plot',2),mq('Cerceau',2),mq('plot',3),mq('plot',4)], tQu=mq("Qu'est-ce"), tPose=mq('pose'), noms=[mq('plot',5),mq('cerceau',3),mq('banc')];
  const mr=m('01b-reponse'), tCerR=mr('cerceau'), tDeuxR=mr('deux'), tPlotsR=mr('plots'), tFinie=mr('finie'), tCer3=mr('cerceau',2), tDeux2=mr('deux',2), tPlots2=mr('plots',2), tPlus=mr('plus'), tBanc=mr('banc'), tReg=mr('règle',2), tHop=mr('hop'), tZig=mr('zig'), tZag=mr('zag'), tEtToi=mr('toi');
  const finTitre=tParc-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tReg+.25;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const A=acc, Q=q, R=r;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe PS) ---------- */
  function toileSvgPS(){ let M=[1,0,0,1,0,0], d='', tiret='', ng=0; window.__clipPS=window.__clipPS||0; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,shadowColor:'',shadowBlur:0,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret,ng]); }, restore(){ let g0; [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret,g0]=S.pop(); while(ng>g0){ P.push('</g>'); ng--; } },
      clip(){ const id='clipPS'+(++window.__clipPS); P.push(`<clipPath id="${id}"><path d="${d}" transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"/></clipPath><g clip-path="url(#${id})">`); ng++; },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('')+'</g>'.repeat(ng) }; return o; }

  /* ---------- le matériel : cerceau rouge, plot jaune, banc de bois ---------- */
  const halo=(c,l,chemin,w=16)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=w; c.lineJoin='round'; chemin(); c.stroke(); c.stroke(); c.restore(); };
  const bleu=(c,l,chemin,w=14)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=28; c.strokeStyle='rgba(116,143,252,.95)'; c.lineWidth=w; c.lineJoin='round'; chemin(); c.stroke(); c.restore(); };
  /* le cerceau : (x, yb) = son point le plus BAS (celui qui touche le sol) ; h = sa hauteur à l'écran : 2 RC debout, 2 RY couché */
  const RC=104, RX=114, RY=40, LARGE=62;   /* LARGE : un cerceau debout pendu ou porté, vu de biais (moins large) */
  function cerceauPS(c,x,yb,{h=2*RY,l=0,pale=0,ombre=true,large=RC}={}){ const ry=h/2, rx=mel(large,RX,entreE(RC-ry,0,RC-RY)), y=yb-ry; c.save();
    if(ombre&&h<2*RY+4){ c.fillStyle='rgba(40,70,20,.25)'; c.beginPath(); c.ellipse(x+5,y+7,rx+6,ry+5,0,0,2*PI); c.fill(); }
    halo(c,l,()=>{ c.beginPath(); c.ellipse(x,y,rx+4,ry+4,0,0,2*PI); },22); bleu(c,pale,()=>{ c.beginPath(); c.ellipse(x,y,rx+4,ry+4,0,0,2*PI); },20);
    for(const [k,w] of [['#8f1111',22],['#f03e3e',14]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,2*PI); c.stroke(); }
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3.5; c.beginPath(); c.ellipse(x,y,rx,ry,0,PI*1.1,PI*1.55); c.stroke(); c.restore(); }
  /* le plot : (x, y) = le milieu de sa base ; n = combien de plots empilés (celui du bas en bas) */
  const KPL=1.32, HP=85*KPL, EP=15*KPL, GAP=16;   /* HP, EP : la hauteur d'un plot, d'un étage de pile, à l'écran */
  function plotPS(c,x0,y0,{n=1,l=0,pale=0,ombre=true}={}){ c.save(); c.translate(x0,y0); c.scale(KPL,KPL); const x=0, y=0, HP=85, EP=15; c.lineJoin='round';
    const forme=dy=>{ c.beginPath(); c.moveTo(x-30,y-dy); c.lineTo(x-7,y-dy-HP+6); c.quadraticCurveTo(x,y-dy-HP-2,x+7,y-dy-HP+6); c.lineTo(x+30,y-dy); c.closePath(); };
    if(ombre){ c.fillStyle='rgba(40,70,20,.25)'; c.beginPath(); c.ellipse(x+6,y+5,44,12,0,0,2*PI); c.fill(); }
    halo(c,l,()=>{ c.beginPath(); c.moveTo(x-44,y+6); c.lineTo(x,y-HP-(n-1)*EP-12); c.lineTo(x+44,y+6); c.closePath(); },18);
    bleu(c,pale,()=>{ c.beginPath(); c.moveTo(x-44,y+6); c.lineTo(x,y-HP-(n-1)*EP-12); c.lineTo(x+44,y+6); c.closePath(); },16);
    for(let k=0;k<n;k++){ const dy=k*EP;
      c.fillStyle='#f2b705'; c.strokeStyle='#8a5a00'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y-dy,40,11,0,0,2*PI); c.fill(); c.stroke();
      c.fillStyle='#ffd43b'; forme(dy); c.fill(); c.stroke();
      c.save(); forme(dy); c.clip(); c.fillStyle='#fff'; c.fillRect(x-40,y-dy-HP*.62,80,13); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(x-14,y-dy); c.lineTo(x-3,y-dy-HP+12); c.lineTo(x-9,y-dy); c.closePath(); c.fill(); c.restore(); c.strokeStyle='#8a5a00'; c.lineWidth=4; forme(dy); c.stroke(); }
    c.restore(); }
  /* le banc de bois : (x, y) = le milieu, au sol */
  function bancPS(c,x,y,{l=0,pale=0,s=1}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const ch=()=>{ c.beginPath(); c.roundRect(-96,-82,192,92,12); };
    halo(c,l,ch,18); bleu(c,pale,ch,16);
    c.fillStyle='rgba(40,70,20,.25)'; c.beginPath(); c.ellipse(6,6,98,14,0,0,2*PI); c.fill();
    c.fillStyle='#8a5a33'; c.strokeStyle='#4a2c14'; c.lineWidth=4; for(const u of [-74,62]){ c.beginPath(); c.rect(u,-46,14,50); c.fill(); c.stroke(); }
    c.fillStyle='#a9744f'; for(const u of [-66,70]){ c.beginPath(); c.rect(u-6,-44,12,38); c.fill(); c.stroke(); }
    c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(-92,-58); c.lineTo(92,-58); c.lineTo(84,-76); c.lineTo(-84,-76); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#c98b50'; c.beginPath(); c.rect(-92,-58,184,16); c.fill(); c.stroke(); c.strokeStyle='rgba(74,44,20,.4)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-80,-67); c.lineTo(80,-67); c.stroke(); c.restore(); }

  /* ---------- le terrain ---------- */
  const HZ=260;
  const TERRAIN=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HZ); g.addColorStop(0,'#8fd0ff'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1080,HZ+10);
    c.fillStyle='#fff'; for(const [x,y,s] of [[170,90,1],[760,60,.8]]) for(const [u,v,rr] of [[0,0,34],[36,-12,42],[76,0,32]]){ c.beginPath(); c.arc(x+u*s,y+v*s,rr*s,0,7); c.fill(); }
    /* les arbres du fond */ for(const [x,rr,k] of [[60,70,'#5c9e46'],[220,58,'#6fae52'],[420,74,'#5c9e46'],[640,62,'#6fae52'],[860,76,'#5c9e46'],[1040,60,'#6fae52']]){ c.fillStyle='#7a5230'; c.fillRect(x-9,HZ-70,18,70); c.fillStyle=k; c.beginPath(); c.arc(x,HZ-92,rr,0,7); c.fill(); c.beginPath(); c.arc(x-rr*.55,HZ-62,rr*.7,0,7); c.fill(); c.beginPath(); c.arc(x+rr*.55,HZ-62,rr*.7,0,7); c.fill(); }
    /* l'herbe tondue en bandes */ for(let k=0;HZ+k*110<1920;k++){ c.fillStyle=k%2?'#7cc35a':'#86cc63'; c.fillRect(0,HZ+k*110,1080,110); }
    c.fillStyle='rgba(255,255,255,.9)'; c.fillRect(0,HZ,1080,7);
    /* la mare, en bas */ c.fillStyle='#6fae52'; c.beginPath(); c.ellipse(540,1310,360,128,0,0,7); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(540,1300,330,108,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(450,1270,120,20,0,0,7); c.fill();
    for(const [x,y] of [[250,1230],[830,1240],[790,1370]]){ c.fillStyle='#2b8a3e'; for(const a of [-.3,0,.3]){ c.beginPath(); c.ellipse(x+a*40,y-30,7,34,a,0,7); c.fill(); } c.fillStyle='#7a5230'; c.beginPath(); c.ellipse(x,y-66,6,16,0,0,7); c.fill(); }
    /* des fleurs, une gourde et un ballon, loin du parcours */ for(const [x,y] of [[40,1170],[160,1480],[990,1150],[960,1470],[120,1700],[1000,1760],[420,1840]]){ c.fillStyle='#fff'; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.257)*9,y+Math.sin(a*1.257)*9,7,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(300,1700,46,96,12); c.fill(); c.stroke(); c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(310,1684,26,20,5); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(190,1600,54,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); for(let k=0;k<5;k++){ const a=-PI/2+k*2*PI/5; k?c.lineTo(190+Math.cos(a)*20,1600+Math.sin(a)*20):c.moveTo(190+Math.cos(a)*20,1600+Math.sin(a)*20); } c.closePath(); c.fill(); },true);

  /* un canard sur la mare : il glisse, il hoche la tête ; g = son sens */
  function canardPS(c,T,x,y,g){ c.save(); c.translate(x,y); c.scale(g,1); c.lineJoin='round'; const b=Math.sin(T*2.1+x*.01)*3;
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; c.beginPath(); c.ellipse(0,14,58,10,0,0,7); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-46,0); c.quadraticCurveTo(-50,-30,-20,-24); c.lineTo(20,-20); c.quadraticCurveTo(48,-10,36,10); c.quadraticCurveTo(0,20,-40,10); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-14,-14); c.quadraticCurveTo(6,-6,18,-14); c.stroke();
    c.beginPath(); c.arc(32,-38+b,17,0,7); c.fill(); c.stroke(); c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.beginPath(); c.moveTo(46,-40+b); c.quadraticCurveTo(64,-36+b,47,-30+b); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(37,-42+b,3.2,0,7); c.fill(); c.restore(); }
  /* un rouge-gorge posé dans l'herbe, en bas à gauche, loin du parcours ; il penche la tête */
  function rougeGorgePS(c,T){ const x=112, y=1082, b=Math.sin(T*1.7)>.85?.3:0; c.save(); c.translate(x,y); c.lineJoin='round';
    c.fillStyle='rgba(40,70,20,.25)'; c.beginPath(); c.ellipse(0,2,26,6,0,0,7); c.fill();
    c.fillStyle='#6b4f3a'; c.strokeStyle='#3d2b1f'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-22,22,18,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18,-20); c.lineTo(-40,-30); c.lineTo(-36,-14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff6b2c'; c.beginPath(); c.ellipse(8,-18,13,13,0,0,7); c.fill(); c.save(); c.translate(12,-40); c.rotate(b); c.fillStyle='#6b4f3a'; c.beginPath(); c.arc(0,0,13,0,7); c.fill(); c.stroke(); c.fillStyle='#ff6b2c'; c.beginPath(); c.arc(4,6,8,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(4,-3,3,0,7); c.fill(); c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(11,-2); c.lineTo(20,1); c.lineTo(11,4); c.closePath(); c.fill(); c.restore();
    c.strokeStyle='#3d2b1f'; c.lineWidth=3; for(const u of [-4,6]){ c.beginPath(); c.moveTo(u,-6); c.lineTo(u,0); c.stroke(); } c.restore(); }

  /* ---------- le parcours : trois rangées de trois places (180 et 186 px d'une rangée à l'autre : un plot posé reste à 48 px au moins de celui de derrière) ---------- */
  const XS=[460,720,970], YS=[410,590,776];
  /* le matériel arrive du bord gauche : Ti Margo sort, revient avec UN cerceau (main gauche) et DEUX plots (main droite), pose, recommence.
     Rien n'est jamais porté au-dessus d'un objet posé : le cerceau est tenu penché (HT), bas, par son bord du haut ; les plots pendent de la main droite. */
  const HT=110;
  /* les cerceaux : [pris (hors de l'image), posé, rangée] ; ils sont posés à la colonne 1 */
  const tH=[A+4.2,A+9.9,tCer3];
  const CER=[[A+2.6,tH[0],0],[A+8.1,tH[1],1],[R+2.95,tH[2],2]];
  /* les plots : [pris, passé à la main gauche (ou null), posé, rangée, colonne] */
  const PLO=[[A+2.6,A+5.05,A+5.5,0,1],[A+2.6,null,A+5.8,0,2],[A+8.1,Q+3.85,WQ[4],1,1],[A+8.1,null,WQ[5],1,2],[R+2.95,R+9.2,R+13.4,2,1],[R+2.95,null,R+13.7,2,2]];

  /* ---------- où est Ti Margo : des marches (ligne brisée, vitesse constante) et des sauts ---------- */
  /* pendant le titre, il est plus bas (sa tête sous le bandeau) ; hors de l'image à gauche : x = -200 */
  const STA=[380,790], H1=[600,480], H2=[600,664], H3=[600,838], P1=[845,480], P2=[845,664], P3=[845,840], QS=[170,345], DEH=-200;
  const MARCHES=[
    [A+1.6,A+2.5,[STA,[DEH,700]]],
    [A+2.6,A+4.0,[[DEH,H1[1]],H1]],
    [A+4.4,A+4.85,[H1,P1]],
    [A+6.05,A+7.8,[P1,[DEH,600]]],
    [A+8.1,A+9.5,[[DEH,H2[1]],H2]],
    [Q+.7,Q+1.3,[H2,P2]],
    /* la rangée 2 finie, il va au fond du terrain, à gauche, derrière la rangée 1 (plus petit) */
    [WQ[5]+.35,WQ[5]+2.35,[P2,[845,345],QS]],
    [R+.8,R+1.5,[QS,[DEH,345]]],
    /* il revient par le bas : il descend quand le plot du choix A est passé, avant d'arriver sous le cerceau de la rangée 2 */
    [R+2.95,R+5.6,[[DEH,800],[230,800],[260,818],[340,H3[1]],H3]],
    [R+8.0,R+8.6,[H3,P3]],
    [R+15.4,R+16.55,[P3,[845,865],[300,865]]]];
  const SAUTS=[[tHop-.4,tHop,[300,865],[460,792],80],[tZig-.42,tZig,[460,792],[720,712],70],[tZag-.42,tZag,[720,712],[880,880],70]];
  /* au fond du terrain (y < 470), il est plus petit */
  const echY=y=>y>=470?128:mel(88,128,(y-345)/125);
  const VERS=[R+19.0,R+20.6], LOIN={x:880,sol:880,ech:128}, PRES={x:600,sol:1640,ech:230};
  function surLigne(pts,u){ const L=[0]; for(let i=1;i<pts.length;i++) L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])); const s=u*L[L.length-1]; let i=1; while(i<pts.length-1&&L[i]<s) i++;
    const v=(s-L[i-1])/((L[i]-L[i-1])||1); return [mel(pts[i-1][0],pts[i][0],v),mel(pts[i-1][1],pts[i][1],v),pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]]; }
  /* {x, y (ses pieds), marche, dx, saut (hauteur en pixels)} */
  function ouTM(T){ let p=STA;
    for(const [a,b,pts] of MARCHES){ if(T<a) break; if(T<b){ const [x,y,dx,dy]=surLigne(pts,(T-a)/(b-a)); return {x,y,marche:T-a,dx,dy,saut:0}; } p=pts[pts.length-1]; }
    for(const [a,b,p0,p1,h] of SAUTS){ if(T>=a&&T<b){ const u=(T-a)/(b-a); return {x:mel(p0[0],p1[0],u),y:mel(p0[1],p1[1],u),marche:null,dx:p1[0]-p0[0],dy:0,saut:h*Math.sin(PI*u)}; } if(T>=b) p=p1; }
    return {x:p[0],y:p[1],marche:null,dx:0,dy:0,saut:0}; }
  /* après le « zag », il regarde vers la droite (sa queue reste dans l'image), puis il vient vers nous */
  const plein=T=>{ if(T>=VERS[0]){ const u=passe(T,VERS[0],VERS[1]); return {x:mel(LOIN.x,PRES.x,u),sol:mel(LOIN.sol,PRES.sol,u),ech:mel(LOIN.ech,PRES.ech,u),ry:mel(.5,-.08,u)}; }
    const o=ouTM(T); return {x:o.x,sol:o.y,ech:echY(o.y),ry:o.marche!==null||o.saut>0?Math.max(-.6,Math.min(.6,o.dx*.01)):T>=tZag?.5:-.05}; };

  /* ---------- ses mains : des gestes [instant, cible] ; cible = [x, y] au pixel, 'R' (la main qui porte, à côté de lui, bras baissé), 'G'/'D' (devant le ventre) ---------- */
  const PORTE={g:[-90,-150],d:[70,-172]};   /* loin du visage (plus de 80 px) ; le cerceau penché et les plots pendent sous la main */
  const yPose=(Y,n)=>Y-GAP-HP-EP*(n-1), yCer=Y=>Y+RY-6-HT;
  const tr=(t0,t1,t2,cible)=>[[t0,'R'],[t1,cible],[t2,'R']];
  const MAINS={
    g:[tr(tH[0]-.3,tH[0],tH[0]+.25,[XS[0],yCer(YS[0])]),tr(A+4.85,PLO[0][1],A+5.25,'G'),tr(A+5.25,PLO[0][2],A+5.75,[XS[1],yPose(YS[0],1)]),
       tr(tH[1]-.3,tH[1],tH[1]+.25,[XS[0],yCer(YS[1])]),tr(Q+3.45,Q+3.85,Q+4.25,'G'),tr(WQ[4]-.38,WQ[4],WQ[4]+.35,[XS[1],yPose(YS[1],1)]),
       tr(tH[2]-.35,tH[2],tH[2]+.3,[XS[0],yCer(YS[2])]),tr(R+8.8,R+9.2,R+9.6,'G'),tr(R+13.05,R+13.4,R+13.75,[XS[1],yPose(YS[2],1)])],
    d:[tr(A+4.85,PLO[0][1],A+5.25,'D'),tr(A+5.5,PLO[1][2],A+6.05,[XS[2],yPose(YS[0],1)]),
       tr(Q+3.45,Q+3.85,Q+4.25,'D'),tr(WQ[5]-.38,WQ[5],WQ[5]+.35,[XS[2],yPose(YS[1],1)]),
       tr(R+8.8,R+9.2,R+9.6,'D'),tr(R+13.35,R+13.7,R+14.05,[XS[2],yPose(YS[2],1)])]};
  /* ce que tient chaque main */
  const tient=(T,h)=>h==='g'?(CER.some(([a,b])=>T>=a&&T<b)||PLO.some(([a,g,b])=>g!==null&&T>=g&&T<b)):PLO.some(([a,g,b])=>T>=a&&T<(g??b));
  function cibleMain(T,h){ const o=ouTM(T), rep=[o.x+PORTE[h][0],o.y+PORTE[h][1]-o.saut], abs=k=>k==='R'?rep:k==='G'?[o.x-22,o.y-175]:k==='D'?[o.x+22,o.y-175]:k;
    for(const g of MAINS[h]){ if(T>=g[0][0]&&T<=g[g.length-1][0]){ let i=0; while(i<g.length-2&&T>=g[i+1][0]) i++; const [t0,k0]=g[i], [t1,k1]=g[i+1], u=passe(T,t0,t1), a=abs(k0), b=abs(k1); return [mel(a[0],b[0],u),mel(a[1],b[1],u)]; } }
    return tient(T,h)?rep:null; }

  /* ---------- tous les objets, chacun à sa place à l'instant T : [profondeur, dessin] ---------- */
  const lumC=(T,i)=>{ const [, b, rg]=CER[i]; return Math.max(lumGF(T,b,b+1,.15),rg===0?Math.max(lumGF(T,tCer0-.05,tCer0+1.1),lumGF(T,WQ[0]-.05,WQ[0]+.9)):0,rg===1?Math.max(lumGF(T,WQ[3]-.05,WQ[3]+.9),lumGF(T,tCerR-.05,tCerR+1)):0,rg===2?lumGF(T,b,b+1.6,.15):0); };
  const lumP=(T,i)=>{ const [, , b, rg, col]=PLO[i]; let l=lumGF(T,b,b+1,.15);
    if(rg===0) l=Math.max(l,lumGF(T,col===1?tDeux0:tPlots0,(col===1?tDeux0:tPlots0)+1),lumGF(T,WQ[col]-.05,WQ[col]+.9));
    if(rg===1) l=Math.max(l,lumGF(T,col===1?tDeuxR:tPlotsR,(col===1?tDeuxR:tPlotsR)+1),lumGF(T,col===1?tDeux2:tPlots2,(col===1?tDeux2:tPlots2)+1.2));
    return l; };
  function objets(T){ const L=[], mg=cibleMain(T,'g'), md=cibleMain(T,'d');
    CER.forEach(([a,b,rg],i)=>{ if(T<a) return; const Y=YS[rg], yb=Y+RY;
      /* porté : penché, la main sur son bord du haut */
      if(T<b){ if(!mg) return; L.push([1e4,c=>cerceauPS(c,mg[0],mg[1]+6+HT,{h:HT,ombre:false,large:LARGE})]); return; }
      /* posé : son bord de devant touche le sol, il se couche (le bord du haut descend) */
      const u=passe(T,b+.05,b+.4); L.push([yb,c=>cerceauPS(c,XS[0],yb,{h:mel(HT,2*RY,u),l:lumC(T,i),ombre:u>.9,large:LARGE})]); });
    /* les plots posés */ PLO.forEach(([a,g,b,rg,col],i)=>{ if(T>=b) L.push([YS[rg],c=>plotPS(c,XS[col],YS[rg],{l:lumP(T,i)})]); });
    /* dans la main droite : la pile, la pointe dans la main ; dans la gauche : un seul plot */
    const nD=PLO.filter(([a,g,b])=>T>=a&&T<(g??b)).length; if(nD&&md) L.push([1e4,c=>plotPS(c,md[0],md[1]+GAP+HP+EP*(nD-1),{n:nD,ombre:false})]);
    const nG=PLO.filter(([a,g,b])=>g!==null&&T>=g&&T<b).length; if(nG&&mg) L.push([1e4,c=>plotPS(c,mg[0],mg[1]+GAP+HP,{ombre:false})]);
    return L; }

  /* les cadres d'une rangée qui s'allume */
  function cadreRang(c,rg,l){ if(l<=.02) return; const y=YS[rg]; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=26; for(const [k,w] of [['#e8590c',14],['#ffe34d',7]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(XS[0]-RX-26,y-170,XS[2]-XS[0]+RX+26+72,224,40); c.stroke(); c.shadowBlur=0; } c.restore(); }
  /* la place vide : un cerceau en pointillés, le « ? » DEDANS (loin du cerceau de la rangée 2) */
  function placeVide(c,T,al){ if(al<=.02) return; const x=XS[0], y=YS[2]; c.save(); c.globalAlpha*=al; c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x,y,RX+8,RY+10,0,0,2*PI); c.fill(); c.strokeStyle='#fff'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.ellipse(x,y,RX+8,RY+10,0,0,2*PI); c.stroke(); c.restore(); if(al>.5){ c.save(); c.globalAlpha*=al; demandeCT(c,x,y-4,28,zoom(T,tPose,.4)); c.restore(); } }

  /* ---------- les choix, posés sur l'herbe, devant le parcours ---------- */
  const XC=[190,520,900], YC=915, CHX=['plot','cerceau','banc'];
  const choixDessin=(c,k,x,y,o)=>k==='plot'?plotPS(c,x,y+38,o):k==='cerceau'?cerceauPS(c,x,y+RY+4,o):bancPS(c,x,y+40,o);
  const choixSol=(c,k,x,y,o)=>{ c.save(); c.translate(x,y); c.scale(.8,.8); choixDessin(c,k,0,0,o); c.restore(); };
  const disques=XC.map((x,i)=>({type:'disque',x,y:YC,t:[120,230,200][i]})), DIRS={dirs:[PI,PI,PI],ep:6};

  /* ---------- le film ---------- */
  const toileAV=document.createElement('canvas'); toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;'; document.body.append(toileAV); const av=toileAV.getContext('2d');
  function dessiner(T){ const c=K.fond; av.clearRect(0,0,LARGEUR,HAUTEUR); toileAV.style.display=window.MINI?'none':'block';
    TERRAIN(c); canardPS(c,T,390+40*Math.sin(T*.37),1305,1); canardPS(c,T,630-45*Math.sin(T*.29+1),1330,-1);   /* jamais l'un sur l'autre */
    rougeGorgePS(c,T);
    const pied=T>=VERS[0]?1e5:ouTM(T).y+4, enR=T>=r;
    /* les cadres des rangées : derrière Ti Margo */
    cadreRang(c,1,enR?lumGF(T,tFinie-.1,tCer3-1.2,.4)*.9:0); cadreRang(c,2,enR?lumGF(T,Math.max(R+14.2,finR+.4),1e9,.4)*.9:0);
    /* la place vide : de la question jusqu'au retour de Ti Margo (le cerceau et les plots qu'il porte ne passent jamais dessus) */
    const pv=T>=q&&T<R+3.8?passe(T,tQu-.5,tQu-.1)*(1-passe(T,R+3.3,R+3.7)):0; placeVide(YS[2]>pied?av:c,T,pv);
    for(const [y,d] of objets(T).sort((a,b)=>a[0]-b[0])) d(y>pied?av:c);
    if(T>=q&&T<finR+.4){ const tl=K.Qs[0][2], al=i=>enR?1-passe(T,finR-.1,finR+.3):passe(T,tl[i]-.3,tl[i]);
      XC.forEach((x,i)=>{ const o=!enR?{l:lumGF(T,noms[i],noms[i]+1.1)}:i===0?{pale:lumGF(T,tPlus-.1,tPlus+1.2)}:i===1?{l:lumGF(T,K.Qs[0][3],K.Qs[0][3]+1.3)}:{pale:lumGF(T,tBanc-.1,tBanc+1.2)};
        const sx=enR?(i===0?secoue(T,tPlus):i===2?secoue(T,tBanc):0):0, a=al(i); if(a<=0) return; av.save(); av.globalAlpha=a; choixSol(av,CHX[i],x+sx,YC,o); av.restore(); });
      if(T<finR) K.pastilles(av,T,0,disques,DIRS); } }

  /* la carte : les mêmes dessins */
  const svg=k=>{ const c=toileSvgPS(); choixDessin(c,k,0,k==='plot'?-12:k==='cerceau'?-14:-10,{ombre:false}); return `<svg width="330" height="186" viewBox="-165 -93 330 186" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR,choix:CHX.map((k,i)=>[svg(k),noms[i]])});
  /* la miniature : cerceau, plot, plot, cerceau, plot, plot, puis la place vide ; rien ne donne la réponse */
  const cm=toileSvgPS(); [[130,230,'c'],[330,230,'p'],[500,230,'p'],[130,470,'c'],[330,470,'p'],[500,470,'p']].forEach(([x,y,k])=>k==='c'?cerceauPS(cm,x,y+RY,{}):plotPS(cm,x,y));
  cm.save(); cm.fillStyle='rgba(255,255,255,.4)'; cm.strokeStyle='#fff'; cm.lineWidth=7; cm.setLineDash([16,11]); cm.beginPath(); cm.ellipse(800,470,RX+20,RY+22,0,0,2*PI); cm.fill(); cm.stroke(); cm.restore();
  miniShortGS(outils,q-.3,`Et après${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadrePS"><rect width="1000" height="560" rx="40"/></clipPath><g clip-path="url(#cadrePS)"><rect width="1000" height="560" fill="#86cc63"/><rect y="280" width="1000" height="280" fill="#7cc35a"/>${cm.svg()}<text x="800" y="508" text-anchor="middle" font-size="90" font-weight="900" fill="#c2255c" font-family="Segoe UI">?</text></g></svg>`);

  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) : le calcul de mainVersGF, pour l'autre bras */
  function mainGauchePS(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  /* une main libre, bras ouvert vers le bas, loin de la tête ; h = 'd' (droite, main ouverte) ou 'g' (gauche, le poing) */
  function brasPS(P,T,h){ const b=Math.sin(T*3)*.04; if(h==='d'){ P.gesteD='ouverte'; P.md.set(BRAS.x,BRAS.y+b,BRAS.z); P.cd.set(BRAS.cx,BRAS.cy,.2); } else { P.mg.set(-BRAS.x,BRAS.y-b,BRAS.zg); P.cg.set(-BRAS.cx,BRAS.cy,BRAS.zg*.4); } }
  const BRAS={x:1.3,y:1.72,z:0,zg:-.1,cx:.8,cy:1.55}, MARCHE={x:.45,y:.2};   /* en marchant : les mains un peu plus bas et plus écartées */
  return { clips,FIN,titre:'Mon parcours de sport',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false;
        if(T>=VERS[0]){ if(T<VERS[1]){ marcher((T-VERS[0])*1.1,P); return true; } brasPS(P,T,'d'); brasPS(P,T,'g'); return true; }
        const o=ouTM(T), pl=plein(T); let fait=false;
        if(o.marche!==null){ marcher(o.marche*1.25,P); P.md.x+=MARCHE.x; P.md.y-=MARCHE.y; P.mg.x-=MARCHE.x; P.mg.y-=MARCHE.y; fait=true; }
        if(o.saut>0){ P.sautY=o.saut/(.9*pl.ech); P.gesteD='ouverte'; P.md.set(1.45,1.85,-.15); P.mg.set(-1.35,1.95,-.3); P.cd.set(1.0,1.6,-.05); P.cg.set(-.95,1.7,-.1); P.pg.y=.12; P.pd.y=.12; return true; }
        const md=cibleMain(T,'d'), mg=cibleMain(T,'g');
        /* les mains libres : bras ouverts, BAS et écartés (à 40 px au moins du visage, même au fond du terrain et tourné de côté) */
        if(!md&&!mg){ if(!fait&&T>=A+1.4){ brasPS(P,T,'d'); brasPS(P,T,'g'); return true; } return fait; }   /* avant : le salut commun */
        if(md) mainVersGF(P,md[0],md[1],pl,'poing'); else if(!fait) brasPS(P,T,'d');
        if(mg) mainGauchePS(P,mg[0],mg[1],pl); else if(!fait) brasPS(P,T,'g');
        /* il se baisse quand une main descend vers le sol */
        const h=Math.max(...[md,mg].filter(Boolean).map(p=>o.y-p[1]).map(v=>-v)), bas=Math.min(...[md,mg].filter(Boolean).map(p=>o.y-p[1])), k=Math.max(0,Math.min(1,(213-bas)/116));
        void h; P.hanche-=.34*k; P.tx+=.42*k; P.tetX+=.12*k; P.regX=.3*k;
        return true; }}) };
};
