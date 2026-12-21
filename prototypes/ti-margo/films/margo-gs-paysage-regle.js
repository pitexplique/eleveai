/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 38 : « Les plans de l'architecte » (tracer à la règle, micro gs_regle_tracer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-regle-paysage.json.
   Tout le film en PLEIN ÉCRAN. Aline est architecte : son bureau, sa maquette, sa planche à dessin.
   01 : Ti Margo trace un mur à main levée, il fait des vagues. 02 : le geste, vu de dessus. À la fin, le trait tracé à la règle devient le mur.
   Q1 : quelle règle est bien tenue ? A jaune, un doigt dépasse du bord ; B bleue, la main à plat au milieu ; C rouge, un seul doigt au bout → B.
   Q2 : quelle règle est bien posée ? A verte, son bord touche les deux points ; B orange, seulement le rouge ; C violette, aucun → A.
   LE BORD : une règle a son origine au bout gauche du bord où l'on trace, x le long du bord, y vers le corps de la règle. Le trait (large de 13)
   est collé au bord : son milieu est à y = -6,5. La mine est toujours au bout du trait.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['regle']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.49,'01-sans':7.885,'02-geste':17.465,'03-question':14.69,'03b-reponse':15.185,'04-question':19.42,'04b-reponse':19.43,'05-appris':9.8,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-sans':1.4,'02-geste':1.6,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tAli=m0('Aline'), tDes=m0('dessine'), tCons=m0('construise'), tMurs=m0('murs'), tDro0=m0('droits'), tTra0=m0('tracer'), tReg0=m0('règle');
  const m1=m('01-sans'), tEss=m1("J'essaie"), tOh=m1('Oh'), tVag=m1('vagues'), tMur1=m1('mur'), tTor=m1('tordu');
  const m2=m('02-geste'), tPose=m2('pose'), tReg2=m2('règle'), tApp=m2("J'appuie"), tMil=m2('milieu'), tPlat=m2('plat'), tLoin=m2('loin'), tCra=m2('crayon'), tGli=m2('glisse'), tLong=m2('long'), tLev=m2('lève'), tTra2=m2('trait');
  const mq=m('03-question'), cq1=['jaune','bleue','rouge'].map(w=>mq(w));
  const mr=m('03b-reponse'), tB=mr('B'), tMain=mr('main'), tPlR=mr('plat'), tMiR=mr('milieu'), tBou=mr('bouge'), tAvJ=mr('Avec'), tDoi=mr('doigt'), tBos=mr('bosse'), tFait=mr('trait'), tAvR=mr('avec',2), tSeu=mr('doigt',2), tBout=mr('bout'), tTou=mr('tourne');
  const mq2=m('04-question'), tPR=mq2('rouge'), tPB=mq2('bleu'), cq2=['verte','orange','violette'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tA=ms('A'), tBor=ms('bord'), tPts=ms('points'), tPart=ms('part'), tRou=ms('rouge'), tArr=ms('arrive'), tBle=ms('bleu'), tBra=ms('Bravo'), tOra=ms('orange'), tPt1=ms('point'), tVio=ms('violette'), tPtV=ms('points',2), tRegd=ms('Regarde'), tTraM=ms('trait'), tMur=ms('mur'), tMai=ms('maison');
  const mA=m('05-appris'), tPoA=mA('pose'), tPtA=mA('points'), tApA=mA("j'appuie"), tEtA=mA('et'), tGlA=mA('glisse'), tBoA=mA('bord');
  const finTitre=tAli-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tRegd-.25, tCam2=tPose-.2;

  /* ---------- une fausse toile qui écrit du SVG : la carte et la miniature ont exactement les mêmes dessins (suffixe AR) ---------- */
  function toileSvgAR(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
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

  /* ---------- la règle, vue de dessus : plastique un peu transparent ; aucun chiffre, seulement des petits traits ---------- */
  const REG={jaune:['#ffd43b','#8a5a00'],bleue:['#4597f0','#0b3f7d'],rouge:['#f0504f','#7d0f0f'],verte:['#37b24d','#14521f'],orange:['#ff922b','#8f3a00'],violette:['#9775fa','#3f228f'],bois:['#ecc38a','#6e4218']};
  const formeRegle=(c,l,h)=>{ c.beginPath(); c.roundRect(3,3,l-6,h-6,[5,5,16,16]); };
  function regleAR(c,coul,l,h,{leve=0,or=0,bande=0,opaque=.86}={}){ const [f,b]=REG[coul], k=h/150; c.save(); c.lineJoin='round'; c.lineCap='butt';
    c.fillStyle='rgba(40,25,10,.24)'; c.beginPath(); c.roundRect(7+leve*30,9+leve*46,l-4,h-4,16); c.fill();
    c.fillStyle=f; c.save(); c.globalAlpha*=opaque; formeRegle(c,l,h); c.fill(); c.restore(); c.fillStyle='rgba(255,255,255,.34)'; c.beginPath(); c.roundRect(5,5,l-10,34*k,4); c.fill(); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.roundRect(24,h-34*k,l-110*k,9*k,4*k); c.fill();
    if(bande>0){ c.fillStyle=`rgba(255,238,120,${.85*bande})`; c.beginPath(); c.roundRect(5,5,l-10,50*k,4); c.fill(); }
    c.strokeStyle=b; const n=Math.round((l-40*k)/(20*k)), pas=(l-40*k)/n; for(let i=0;i<=n;i++){ c.lineWidth=(i%5?3:4.5)*Math.sqrt(k); c.beginPath(); c.moveTo(20*k+i*pas,4); c.lineTo(20*k+i*pas,(i%5?17:30)*k); c.stroke(); }
    c.fillStyle='#fffdf6'; c.lineWidth=5; c.beginPath(); c.arc(l-34*k,h-36*k,13*k,0,7); c.fill(); c.stroke(); c.lineWidth=6; formeRegle(c,l,h); c.stroke();
    if(or>0){ c.save(); c.lineCap='round'; c.shadowColor='#ff9500'; c.shadowBlur=26; for(const [kk,w] of [['#e8590c',17],['#ffe34d',10]]){ c.strokeStyle=kk; c.lineWidth=w*or; c.beginPath(); c.moveTo(8,9); c.lineTo(l-8,9); c.stroke(); c.shadowBlur=0; } c.restore(); } c.restore(); }

  /* ---------- les mains, vues de dessus ----------
     mainAR = la main GAUCHE posée à plat (le pouce à droite) : elle tient la règle. crayonAR = la main DROITE, avec le crayon.
     L = la longueur des doigts [index, majeur, annulaire, auriculaire] ; ecart = les doigts plus ou moins ouverts ; (x, y) = le bout du doigt `ancre`, arrondi compris. */
  const PEAU={enfant:['#f3c69a','#8f5630'],margo:['#97d42c','#2c6b1f','#c6ee6a']}, MANCHE={enfant:['#2fb5a8','#0d5c55'],margo:['#97d42c','#2c6b1f']};
  const BASES=[[40,110],[13,106],[-14,108],[-40,118]], ANG=[.13,.02,-.1,-.26], LARG=[28,29,28,24];
  const boutAR=(i,L,e)=>[BASES[i][0]+Math.sin(ANG[i]*e)*L[i],BASES[i][1]-Math.cos(ANG[i]*e)*L[i]];
  function capsules(c,Ls,b,p,bord){ c.lineCap='round'; c.lineJoin='round'; for(const [k,e] of [[b,bord],[p,0]]){ c.strokeStyle=k; for(const [pts,w] of Ls){ c.lineWidth=w+e; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.stroke(); } } }
  /* le bras : il part du poignet (0, 0) vers le bas */
  function brasAR(c,qui,long){ const [f,b]=MANCHE[qui]; c.fillStyle=f; c.strokeStyle=b; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-37,0); c.lineTo(37,0); c.lineTo(48,long); c.lineTo(-48,long); c.closePath(); c.fill(); c.stroke();
    if(qui==='margo'){ c.fillStyle='#4aa02c'; for(let y=46,i=0;y<Math.min(long,1300);y+=62,i++){ c.beginPath(); c.ellipse([-16,18,-4][i%3],y,9,13,.4,0,7); c.fill(); } }
    else { c.strokeStyle='rgba(13,92,85,.45)'; c.lineWidth=4; for(let y=84;y<Math.min(long,1300);y+=110){ c.beginPath(); c.moveTo(-24,y); c.quadraticCurveTo(0,y+14,20,y+4); c.stroke(); } c.fillStyle='#e6fffb'; c.strokeStyle=b; c.lineWidth=5; c.beginPath(); c.roundRect(-45,-6,90,32,9); c.fill(); c.stroke(); } }
  function mainAR(c,x,y,a,s,{qui='enfant',L=[96,108,98,74],ecart=1,ancre=1,pouce=[.95,72],bras=1200}={}){ const [p,b,cl]=PEAU[qui], [ax,ay]=boutAR(ancre,L,ecart); c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.translate(-ax,14-ay);
    c.fillStyle='rgba(40,25,10,.16)'; c.beginPath(); c.ellipse(10,168,66,58,0,0,7); c.fill();
    c.save(); c.translate(0,226); brasAR(c,qui,bras); c.restore();
    const D=BASES.map((q,i)=>[[q,boutAR(i,L,ecart)],LARG[i]]), po=[46,172], P=[[po,[po[0]+Math.sin(pouce[0])*pouce[1],po[1]-Math.cos(pouce[0])*pouce[1]]],31];
    const paume=()=>{ c.beginPath(); c.moveTo(-53,122); c.quadraticCurveTo(-54,104,-36,102); c.lineTo(38,98); c.quadraticCurveTo(56,102,56,124); c.lineTo(56,172); c.quadraticCurveTo(52,206,34,232); c.lineTo(-32,232); c.quadraticCurveTo(-56,200,-53,122); c.closePath(); };
    c.lineJoin='round'; c.strokeStyle=b; c.lineWidth=9; paume(); c.stroke(); capsules(c,[...D,P],b,b,9); c.fillStyle=p; paume(); c.fill(); capsules(c,[...D,P],p,p,0);
    /* un doigt replié : le pli ; un doigt tendu : son ongle (ou son coussinet) */
    [...D,P].forEach(([[q0,q1],w])=>{ const an=Math.atan2(q1[1]-q0[1],q1[0]-q0[0]), l=Math.hypot(q1[0]-q0[0],q1[1]-q0[1]); c.save(); c.translate(...q1); c.rotate(an+PI/2);
      if(l<=55){ c.strokeStyle=b; c.lineWidth=3.5; c.beginPath(); c.moveTo(-8,3); c.quadraticCurveTo(0,8,8,3); c.stroke(); }
      else if(qui==='margo'){ c.fillStyle=p; c.strokeStyle=b; c.lineWidth=4.5; c.beginPath(); c.arc(0,-1,w*.62,0,7); c.fill(); c.stroke(); c.fillStyle=cl; c.beginPath(); c.ellipse(0,-4,w*.3,w*.26,0,0,7); c.fill(); c.fillStyle=p; c.fillRect(-w*.42,6,w*.84,16); }
      else { c.fillStyle='#ffe6da'; c.strokeStyle='#c98d68'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-8,-10,16,20,[8,8,5,5]); c.fill(); c.stroke(); } c.restore(); });
    c.strokeStyle=b; c.lineWidth=4; for(const [u,v] of [[27,100],[0,99],[-27,103]]){ c.beginPath(); c.moveTo(u,v-2); c.lineTo(u,v+13); c.stroke(); }
    if(qui==='margo'){ c.fillStyle='#4aa02c'; for(const [u,v,w] of [[-22,150,9],[14,136,7],[6,186,10],[-28,196,7]]){ c.beginPath(); c.ellipse(u,v,w,w*1.25,.4,0,7); c.fill(); } } c.restore(); }
  /* le crayon seul : la mine est en (0, 0), il part vers le haut à droite */
  function crayonSeul(c,L=300,coul='#ffb01f'){ c.save(); c.rotate(.56); c.lineJoin='round'; c.strokeStyle='#5c3a00'; c.lineWidth=5; c.fillStyle=coul; c.beginPath(); c.rect(-14,-L+34,28,L-76); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.38)'; c.fillRect(-5,-L+36,8,L-82); c.fillStyle='#f3cf9c'; c.beginPath(); c.moveTo(-14,-42); c.lineTo(0,0); c.lineTo(14,-42); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#22304d'; c.beginPath(); c.moveTo(-6,-17); c.lineTo(0,0); c.lineTo(6,-17); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(-14,-L+14,28,20); c.fill(); c.stroke(); c.fillStyle='#ff8fa3'; c.beginPath(); c.roundRect(-14,-L-10,28,24,[10,10,2,2]); c.fill(); c.stroke(); c.restore(); }
  /* (x, y) = la mine ; av = la direction du bras (0 = vers la droite) */
  function crayonAR(c,x,y,s,{qui='enfant',av=-.2,bras=1700}={}){ const [p,b]=PEAU[qui]; c.save(); c.translate(x,y); c.scale(s,s);
    c.save(); c.translate(196,-112); c.rotate(av-PI/2); brasAR(c,qui,bras); c.restore();
    /* les trois doigts repliés, la paume, le pouce, puis le crayon, et l'index par-dessus */
    capsules(c,[[[[128,-84],[86,-58]],27],[[[146,-74],[106,-44]],26],[[[164,-72],[128,-38]],24]],b,p,9);
    const paume=()=>{ c.beginPath(); c.moveTo(104,-134); c.quadraticCurveTo(150,-170,196,-148); c.lineTo(204,-76); c.quadraticCurveTo(160,-52,118,-72); c.quadraticCurveTo(92,-100,104,-134); c.closePath(); }; c.strokeStyle=b; c.lineWidth=9; c.lineJoin='round'; paume(); c.stroke(); c.fillStyle=p; paume(); c.fill();
    capsules(c,[[[[128,-92],[78,-86]],29]],b,p,9); c.fillStyle=p; c.beginPath(); c.arc(136,-98,22,0,7); c.fill(); crayonSeul(c); capsules(c,[[[[134,-128],[98,-134],[64,-94]],28]],b,p,9); c.fillStyle=p; c.beginPath(); c.arc(140,-124,22,0,7); c.fill();
    if(qui==='margo'){ c.fillStyle='#4aa02c'; for(const [u,v] of [[160,-120],[176,-92]]){ c.beginPath(); c.ellipse(u,v,8,10,.4,0,7); c.fill(); } } else { c.save(); c.translate(68,-98); c.rotate(-2.4); c.fillStyle='#ffe6da'; c.strokeStyle='#c98d68'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-8,-8,16,18,6); c.fill(); c.stroke(); c.restore(); } c.restore(); }

  /* ---------- le trait : p(u) donne le milieu du trait ; il s'arrête à la mine ---------- */
  const ENCRE='#2b3a5c', EPT=13;
  function traitAR(c,p,u,{coul=ENCRE,w=EPT,u0=0,n=90}={}){ if(u<=u0) return; c.save(); c.strokeStyle=coul; c.lineWidth=w; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); for(let i=0;i<=n;i++){ const q=p(u0+(u-u0)*i/n); i?c.lineTo(...q):c.moveTo(...q); } c.stroke(); c.restore(); }
  function traitOr(c,p,l,u0=0,u1=1){ if(l<=.02) return; c.save(); c.shadowColor='#ff8800'; c.shadowBlur=30; traitAR(c,p,u1,{coul:'#e8590c',w:EPT+17*l,u0}); c.shadowBlur=0; traitAR(c,p,u1,{coul:'#ffe34d',w:EPT+8*l,u0}); traitAR(c,p,u1,{u0,w:EPT-3}); c.restore(); }
  const POINT={rouge:['#f03e3e','#8f1111'],bleu:['#228be6','#0b4a8f']}, RP=25;
  function pointAR(c,x,y,k,l=0){ const [f,b]=POINT[k]; c.save(); if(l>0){ c.shadowColor='#ff9500'; c.shadowBlur=34*l; c.fillStyle='#ffe34d'; c.beginPath(); c.arc(x,y,RP+15*l,0,7); c.fill(); c.shadowBlur=0; } c.fillStyle=f; c.strokeStyle=b; c.lineWidth=5; c.beginPath(); c.arc(x,y,RP-2.5,0,7); c.fill(); c.stroke(); c.restore(); }

  /* ---------- le bois de la table, une feuille ---------- */
  const boisAR=c=>{ c.fillStyle='#b9804d'; c.fillRect(0,0,1920,1080); c.strokeStyle='rgba(90,50,20,.3)'; c.lineWidth=4; for(let y=54;y<1080;y+=108){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(600,y+14,1200,y-14,1920,y+4); c.stroke(); } };
  const TABLE=decorGF(boisAR,true);
  function papier(c,x,y,w,h,l=0){ c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=22; c.shadowOffsetY=6; c.fillStyle='#fffdf6'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.restore(); c.save(); c.strokeStyle=l>.02?'#ffc107':'#c9b48e'; c.lineWidth=5+11*l; c.beginPath(); c.roundRect(x,y,w,h,14); c.stroke(); c.restore(); }

  /* ---------- la maison dessinée, sur une feuille de 1200 × 830 (repère de la feuille) ---------- */
  const MUR=[1030,360,760], vagueMur=v=>[MUR[0]+(20+34*Math.min(1,v*2.2))*Math.sin(v*2*PI*2.35),mel(MUR[1],MUR[2],v)], droitMur=v=>[MUR[0],mel(MUR[1],MUR[2],v)];
  function maisonAR(c,{mur=null,u=1,coul=0,lignes=1,or=0,vif=0,toit=0}={}){ const Z=(d,w=11)=>{ c.strokeStyle=ENCRE; c.lineWidth=w; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); d(); c.stroke(); }, plein=(k,d)=>{ if(coul<=0) return; c.save(); c.globalAlpha*=coul; c.fillStyle=k; c.beginPath(); d(); c.closePath(); c.fill(); c.restore(); }, p=mur==='vagues'?vagueMur:droitMur,
      /* le mur s'arrête sous la ligne basse du toit penché */ sousToit=d=>{ c.save(); if(toit){ c.translate(410,360); c.rotate(toit); c.beginPath(); c.rect(-900,0,2400,1400); c.rotate(-toit); c.translate(-410,-360); c.clip(); } d(); c.restore(); };
    c.save(); c.globalAlpha*=lignes; plein('#d3efff',()=>c.rect(6,6,1188,754)); plein('#9bd97a',()=>c.rect(6,760,1188,64));
    /* le soleil, l'arbre */ const so=()=>c.arc(150,140,62,0,2*PI); plein('#ffd43b',so); Z(so,9); for(let k=0;k<10;k++){ const a=k*PI/5+.2; Z(()=>{ c.moveTo(150+82*Math.cos(a),140+82*Math.sin(a)); c.lineTo(150+108*Math.cos(a),140+108*Math.sin(a)); },8); }
    const tr=()=>c.rect(196,560,44,200), fe=()=>{ for(const [x,y,r] of [[218,430,92],[150,505,70],[286,505,70]]){ c.moveTo(x+r,y); c.arc(x,y,r,0,2*PI); } }; plein('#a9744f',tr); Z(tr,9); Z(fe,20); c.save(); c.fillStyle='#fffdf6'; c.beginPath(); fe(); c.fill(); c.restore(); plein('#51b85f',fe);
    /* le corps */ sousToit(()=>plein('#ffe3ad',()=>{ c.moveTo(470,360); c.lineTo(470,760); if(mur) for(let i=30;i>=0;i--) c.lineTo(...p(i/30)); else { c.lineTo(MUR[0],760); c.lineTo(MUR[0],360); } }));
    const po=()=>c.rect(560,560,122,200), fn=()=>c.rect(782,480,140,130); plein('#e8590c',po); plein('#a5dcff',fn); Z(po); Z(fn); Z(()=>{ c.moveTo(852,480); c.lineTo(852,610); c.moveTo(782,545); c.lineTo(922,545); },8); c.fillStyle=ENCRE; c.beginPath(); c.arc(658,662,8,0,7); c.fill();
    Z(()=>{ c.moveTo(60,760); c.lineTo(1140,760); }); Z(()=>{ c.moveTo(470,360); c.lineTo(470,760); });
    if(vif>0){ c.save(); c.strokeStyle='#ffc107'; c.lineCap='round'; c.shadowColor='#ff9500'; c.shadowBlur=24; c.lineWidth=11+16*vif; for(const x of [470,1030]){ c.beginPath(); c.moveTo(x,372); c.lineTo(x,752); c.stroke(); } c.restore(); }
    c.restore();
    if(mur&&u>0) sousToit(()=>{ traitOr(c,p,or,0,u); if(or<=.02&&vif<=.02) traitAR(c,p,u,{w:14}); });
    /* le toit : il penche quand le mur est tordu */ c.save(); c.globalAlpha*=lignes; c.translate(410,360); c.rotate(toit); c.translate(-410,-360); const ch=()=>c.rect(880,130,70,130); c.save(); c.fillStyle='#fffdf6'; c.beginPath(); ch(); c.fill(); c.restore(); plein('#ced4da',ch); Z(ch,9); const to=()=>{ c.moveTo(410,360); c.lineTo(750,96); c.lineTo(1090,360); c.closePath(); }; c.fillStyle='#fffdf6'; c.beginPath(); to(); c.fill(); plein('#f06a5a',to); Z(to,13); c.restore(); }

  /* ---------- le bureau d'Aline ---------- */
  const SOL=850, MURCLAIR=c=>{ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#fff6e2'); g.addColorStop(1,'#fbe3bd'); c.fillStyle=g; c.fillRect(0,0,1920,SOL); const h=c.createLinearGradient(0,SOL,0,1080); h.addColorStop(0,'#b57a48'); h.addColorStop(1,'#d69f68'); c.fillStyle=h; c.fillRect(0,SOL,1920,230); c.strokeStyle='rgba(90,50,20,.3)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,SOL); c.lineTo(960+k*230,1080); c.stroke(); } c.fillStyle='#fffaf0'; c.fillRect(0,SOL-24,1920,24); c.fillStyle='rgba(120,80,40,.35)'; c.fillRect(0,SOL-26,1920,4); };
  function fenetre(c,x,y,w,h){ c.save(); c.shadowColor='#fff'; c.shadowBlur=60; c.fillStyle='#fff'; c.fillRect(x-20,y-20,w+40,h+40); c.restore(); c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#7cc9ff'); g.addColorStop(1,'#e4f6ff'); c.fillStyle=g; c.fillRect(x,y,w,h); c.fillStyle='#fff'; for(const [u,v,r] of [[90,70,26],[122,60,32],[156,72,24]]){ c.beginPath(); c.arc(x+u,y+v,r,0,7); c.fill(); }
    [['#ffa94d',0,150,110],['#ff8787',100,210,100],['#b197fc',210,130,100],['#ffd43b',300,180,120]].forEach(([k,u,hh,ww])=>{ c.fillStyle=k; c.fillRect(x+u,y+h-hh,ww,hh); c.fillStyle='rgba(255,255,255,.75)'; for(let i=0;i<2;i++) for(let j=0;j<4;j++) c.fillRect(x+u+20+i*40,y+h-hh+20+j*44,22,26); }); c.restore(); c.strokeStyle='#b98a5a'; c.lineWidth=16; c.strokeRect(x-6,y-6,w+12,h+12); c.lineWidth=9; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); }
  /* la planche à dessin : (x, y) = le coin de la feuille, k = son échelle */
  function chevalet(c,x,y,k,pied){ const w=1200*k, h=830*k; c.lineCap='round'; for(const [kk,l] of [['#6b3f1a',30],['#b9793f',20]]){ c.strokeStyle=kk; c.lineWidth=l; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+w/2+g*w*.3,y+h); c.lineTo(x+w/2+g*w*.42,pied); c.stroke(); } } c.lineCap='butt'; const b=22+10*k; c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(x-b,y-b,w+2*b,h+2*b,14); c.fill(); c.stroke(); c.fillStyle='#fffdf6'; c.fillRect(x,y,w,h); }
  const PL=[724,352,.46], GR=[70,66,1];     /* la planche dans le bureau ; la planche de tout près */
  const BUREAU=decorGF(c=>{ MURCLAIR(c); fenetre(c,1400,70,400,330);
    /* l'étagère : des livres, des plans roulés */ c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(610,236,330,26,5); c.fill(); c.stroke(); [['#4dabf7',630,34,110],['#ff8787',668,28,92],['#ffd43b',700,36,120]].forEach(([k,x,w,h])=>{ c.fillStyle=k; c.beginPath(); c.rect(x,236-h,w,h); c.fill(); c.stroke(); }); for(const [x,y] of [[796,212],[846,212],[896,212],[821,170],[871,170]]){ c.fillStyle='#fffdf6'; c.beginPath(); c.arc(x,y,23,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y,11,0,7); c.stroke(); }
    chevalet(c,...PL,950); },true);
  /* la table, devant Aline ; la maquette posée dessus */
  const TY=700, MQ=[474,TY];
  function tableAR(c){ c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(320,1010,340,22,0,0,7); c.fill(); c.fillStyle='#d9a066'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; for(const x of [60,560]){ c.beginPath(); c.rect(x,TY+20,40,290); c.fill(); c.stroke(); } c.fillStyle='#c98b50'; c.beginPath(); c.rect(40,TY+20,580,130); c.fill(); c.stroke(); c.fillStyle='#ecc08a'; c.beginPath(); c.roundRect(14,TY,632,34,8); c.fill(); c.stroke(); c.restore(); }
  function maquette(c,l=0,mursOr=0){ const [x,y]=MQ, W=74, H=128; c.save(); c.translate(x,y); c.scale(1+.05*l,1+.05*l); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='#5c4630'; if(l>0){ c.shadowColor='#ffb700'; c.shadowBlur=44*l; } c.fillStyle='#8ccf74'; c.beginPath(); c.roundRect(-130,-16,264,16,4); c.fill(); c.stroke(); c.shadowBlur=0;
    c.fillStyle='#e9d6b4'; c.beginPath(); c.moveTo(W-30,-16); c.lineTo(W+34,-30); c.lineTo(W+34,-16-H-8); c.lineTo(W-30,-16-H); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fffaf0'; c.beginPath(); c.rect(-W-20,-16-H,2*W-10,H); c.fill(); c.stroke();
    c.fillStyle='#ff8a75'; c.beginPath(); c.moveTo(-W-36,-16-H); c.lineTo(-25,-16-H-92); c.lineTo(W-14,-16-H); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e0644f'; c.beginPath(); c.moveTo(-25,-16-H-92); c.lineTo(42,-16-H-98); c.lineTo(W+50,-16-H-8); c.lineTo(W-14,-16-H); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.rect(-72,-84,38,68); c.fill(); c.stroke(); c.fillStyle='#a5dcff'; c.beginPath(); c.rect(-12,-112,40,38); c.fill(); c.stroke();
    if(mursOr>0){ c.strokeStyle='#ffc107'; c.shadowColor='#ff9500'; c.shadowBlur=20; c.lineCap='round'; c.lineWidth=5+9*mursOr; for(const u of [-W-20,W-30]){ c.beginPath(); c.moveTo(u,-22); c.lineTo(u,-10-H); c.stroke(); } } c.restore(); }
  /* Aline : le chignon, le crayon derrière l'oreille, la chemise corail ; main = où va sa main ; regle = elle tient une règle debout */
  const AX=206, AY=1010, AS=1.62;
  function alineAR(c,T,{main=[330,TY-14],regle=false,parle=false}={}){ const s=AS, X=u=>AX+u*s, Y=v=>AY+v*s, hoche=2.5*Math.sin(T*1.6), hy=v=>Y(v)+hoche; c.save(); c.lineJoin='round'; c.lineCap='round';
    /* le chignon, les cheveux derrière */ c.fillStyle='#4a2c1a'; c.strokeStyle='#2b170b'; c.lineWidth=4; c.beginPath(); c.arc(X(0),hy(-398),23*s,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(X(0),hy(-345),50*s,50*s,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#d9976a'; c.strokeStyle='#8a5530'; c.beginPath(); c.rect(X(-13),Y(-304),26*s,24*s); c.fill();
    /* la chemise, le col */ c.fillStyle='#ff8a75'; c.strokeStyle='#a33a28'; c.lineWidth=5; c.beginPath(); c.moveTo(X(-20),Y(-291)); c.quadraticCurveTo(X(-46),Y(-288),X(-52),Y(-268)); c.lineTo(X(-54),Y(-110)); c.lineTo(X(54),Y(-110)); c.lineTo(X(52),Y(-268)); c.quadraticCurveTo(X(46),Y(-288),X(20),Y(-291)); c.lineTo(X(0),Y(-262)); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(X(-20),Y(-292)); c.lineTo(X(0),Y(-262)); c.lineTo(X(20),Y(-292)); c.lineTo(X(26),Y(-276)); c.lineTo(X(0),Y(-248)); c.lineTo(X(-26),Y(-276)); c.closePath(); c.fill(); c.stroke();
    /* la tête */ c.fillStyle='#d9976a'; c.strokeStyle='#8a5530'; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.ellipse(X(g*44),hy(-332),8*s,11*s,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(X(0),hy(-334),43*s,0,7); c.fill(); c.stroke();
    c.fillStyle='#4a2c1a'; c.strokeStyle='#2b170b'; c.lineWidth=4; c.beginPath(); c.moveTo(X(-45),hy(-332)); c.quadraticCurveTo(X(-50),hy(-388),X(0),hy(-388)); c.quadraticCurveTo(X(50),hy(-388),X(45),hy(-332)); c.quadraticCurveTo(X(36),hy(-362),X(6),hy(-366)); c.quadraticCurveTo(X(-34),hy(-362),X(-45),hy(-332)); c.closePath(); c.fill(); c.stroke();
    /* le crayon derrière l'oreille */ c.save(); c.translate(X(47),hy(-343)); c.rotate(-1.05); c.lineWidth=3; c.strokeStyle='#5c3a00'; c.fillStyle='#ffb01f'; c.beginPath(); c.rect(-34*s,-4.5*s,58*s,9*s); c.fill(); c.stroke(); c.fillStyle='#f3cf9c'; c.beginPath(); c.moveTo(24*s,-4.5*s); c.lineTo(38*s,0); c.lineTo(24*s,4.5*s); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#22304d'; c.beginPath(); c.arc(36*s,0,2.4*s,0,7); c.fill(); c.restore();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15+2),hy(-333),6.6*s,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15+4.5),hy(-335.5),2.4*s,0,7); c.fill(); } c.strokeStyle='#4a2c1a'; c.lineWidth=4.5; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*16+1),hy(-338),12*s,PI*1.27,PI*1.73); c.stroke(); }
    c.fillStyle='rgba(255,100,90,.38)'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*27),hy(-317),8*s,0,7); c.fill(); }
    if(parle){ const o=(5+8*Math.abs(Math.sin(T*8)))*s; c.fillStyle='#7a1f1f'; c.strokeStyle='#212529'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); c.moveTo(X(-12),hy(-315)); c.quadraticCurveTo(X(1),hy(-312),X(14),hy(-315)); c.quadraticCurveTo(X(12),hy(-315)+o*1.3,X(1),hy(-313)+o*1.3); c.quadraticCurveTo(X(-10),hy(-315)+o*1.3,X(-12),hy(-315)); c.closePath(); c.fill(); c.stroke(); } else { c.strokeStyle='#212529'; c.lineWidth=4.5; c.beginPath(); c.arc(X(1),hy(-320),14*s,.3,PI-.3); c.stroke(); } c.restore();
    tableAR(c); const bras=(g,[hx,hy2],coude)=>{ const ex=X(g*45), ey=Y(-262); c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [['#a33a28',46],['#ff8a75',37]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(...coude,hx,hy2); c.stroke(); } c.fillStyle='#d9976a'; c.strokeStyle='#8a5530'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy2,21,0,7); c.fill(); c.stroke(); c.restore(); };
    bras(-1,[AX-92,TY-8],[AX-128,TY-90]);
    if(regle){ c.save(); c.translate(main[0]-20,main[1]+150); c.rotate(-PI/2); regleAR(c,'bois',330,46,{opaque:1}); c.restore(); } bras(1,main,[(X(45)+main[0])/2+26,Math.max(main[1],Y(-262))+44]);
    if(regle){ c.save(); c.fillStyle='#d9976a'; c.strokeStyle='#8a5530'; c.lineWidth=4; for(let i=0;i<4;i++){ c.beginPath(); c.roundRect(main[0]-24,main[1]-22+i*12,40,13,6); c.fill(); c.stroke(); } c.restore(); } }
  function bureau(c,T,{lDes=0,lMaq=0,murs=0,regle=false,main,parle=false}={}){ BUREAU(c); const [x,y,k]=PL; c.save(); c.translate(x,y); c.scale(k,k); maisonAR(c,{mur:'droit',coul:1,vif:murs}); c.restore(); if(lDes>.02){ c.save(); c.strokeStyle='#ffc107'; c.shadowColor='#ff9500'; c.shadowBlur=26; c.lineWidth=16*lDes; c.strokeRect(x,y,1200*k,830*k); c.restore(); }
    alineAR(c,T,{main,regle,parle}); maquette(c,lMaq,murs); }
  const MAIN0=[332,TY-14], MAINR=[372,356];
  function accroche(c,T){ const murs=lumGF(T,tMurs,tDro0+1), r=passe(T,tTra0-.2,tReg0-.15); bureau(c,T,{lDes:lumGF(T,tDes,tCons-.9),lMaq:lumGF(T,tCons-.3,tMurs-.5),murs,regle:r>.02,main:r>0?[mel(MAIN0[0],MAINR[0],r),mel(MAIN0[1],MAINR[1],r)]:MAIN0}); }

  /* ---------- la planche de tout près : Ti Margo est à droite, sa main tient le crayon ---------- */
  const PLANCHE=decorGF(c=>{ MURCLAIR(c); fenetre(c,1470,70,360,320); chevalet(c,...GR,1040); },true);
  const surFeuille=(c,d)=>{ c.save(); c.translate(GR[0],GR[1]); d(); c.restore(); };
  const tD0=tEss+.35, tD1=tOh-.12, uMur=T=>entreE(T,tD0,tD1), REPOS=[1228,640];
  const mineT=T=>{ const p=vagueMur(uMur(T)), q=[GR[0]+p[0],GR[1]+p[1]], v=passe(T,tD1+.1,tD1+.8); return [mel(q[0],REPOS[0],v),mel(q[1],REPOS[1],v)]; };
  function sans(c,T){ PLANCHE(c); const to=T<tTor?0:.085*Math.min(1,(T-tTor)/.25)+.03*Math.exp(-(T-tTor)*3)*Math.sin((T-tTor)*16); surFeuille(c,()=>maisonAR(c,{mur:'vagues',u:uMur(T),coul:passe(T,tMur1-.5,tMur1+.2),toit:to,or:T<tMur1-.4?lumGF(T,tVag-.6,tMur1-.5):0})); c.save(); c.translate(...mineT(T)); c.rotate(.42); crayonSeul(c,250); c.restore(); }
  /* à la fin : le trait se lève, il devient le mur de la maison */
  function devientMur(c,T){ PLANCHE(c); const r=passe(T,tTraM-.3,tMur-.45), ph=PI/2*r, cx=mel(600,MUR[0],r), cy=mel(430,560,r), p=v=>[cx+(v-.5)*400*Math.cos(ph),cy+(v-.5)*400*Math.sin(ph)], l=passe(T,tMur-.55,tMur+.05); surFeuille(c,()=>{ if(l>0) maisonAR(c,{mur:r>=1?'droit':null,lignes:l,coul:passe(T,tMur+.1,tMai+.4),or:r>=1?1:0}); if(r<1) traitOr(c,p,1); pointAR(c,...p(0),'rouge'); pointAR(c,...p(1),'bleu'); }); }

  /* ---------- 02 : le geste, vu de dessus ---------- */
  const R2={x:330,y:500,l:1260,h:256}, p2=u=>[R2.x+90+u*(R2.l-180),R2.y-6.5], S2=1.62;
  const FEUILLE2=decorGF(c=>{ boisAR(c); papier(c,46,36,1828,1008); /* la gomme */ c.save(); c.translate(190,170); c.rotate(-.25); c.lineWidth=5; c.strokeStyle='#8a4a5a'; c.fillStyle='rgba(40,25,10,.2)'; c.beginPath(); c.roundRect(-62,-28,136,74,12); c.fill(); c.fillStyle='#ff8fa3'; c.beginPath(); c.roundRect(-68,-37,136,74,12); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.rect(-18,-37,86,74); c.fill(); c.stroke(); c.restore(); },true);
  function geste(c,T){ FEUILLE2(c); const e=1-passe(T,tCam2+.05,tReg2+.2), lv=passe(T,tLev-.1,tLev+1.1), dy=620*e+760*lv, uT=douxE(entreE(T,tGli-.12,tLong+.45)), app=passe(T,tApp,tApp+.3)-passe(T,tMil+.2,tMil+.6), plat=passe(T,tPlat-.55,tPlat-.05), leTrait=()=>{ const l=lumGF(T,tTra2,1e9,.3); if(uT>0) traitOr(c,p2,l); if(l<=.02) traitAR(c,p2,uT); };
    if(lv<1){ c.save(); c.translate(R2.x+30*lv,R2.y+dy); c.save(); const k=1+.04*lv; c.scale(k,k); regleAR(c,'bois',R2.l,R2.h,{leve:lv,or:lumGF(T,tGli-.4,tLev-.4)*.9,bande:lumGF(T,tLoin-.45,tCra-.5,.4,.4)}); c.restore();
      c.restore(); leTrait(); c.save(); c.translate(R2.x+30*lv,R2.y+dy); const mx=R2.l/2+30, my=92, h=Math.max(app,T<tLoin-.4?lumGF(T,tPlat-.4,tLoin-.5,.3,.3):0); if(h>.02){ c.save(); c.globalAlpha=h; c.strokeStyle='#ffc107'; c.lineWidth=12; c.lineCap='round'; for(let i=1;i<8;i++){ const a=PI*(1+i*.125); c.beginPath(); c.moveTo(mx-60+215*Math.cos(a),my+170+205*Math.sin(a)); c.lineTo(mx-60+262*Math.cos(a),my+170+250*Math.sin(a)); c.stroke(); } c.restore(); }
      mainAR(c,mx,my,.42,S2*(1-.035*app),{qui:'margo',ecart:mel(.35,1.25,plat)}); c.restore(); } else leTrait();
    const en=1-passe(T,tCra-1.1,tCra-.1), so=passe(T,tLong+.6,tLong+1.5); if(T>tCra-1.1&&so<1){ const [x,y]=p2(uT); crayonAR(c,x+1500*en+900*so,y-160*en-420*so,1.35,{qui:'margo'}); } }

  /* ---------- les questions : trois feuilles, l'une sous l'autre ; pendant la réponse, celle dont on parle grandit ----------
     Repère d'une feuille : (0, 0) = le bout gauche du bord (Q1), ou la hauteur des deux points (Q2) ; la règle est longue de LR. */
  const LR=640, H1=150, H2=118, ROW=j=>[14,12+j*355,1252,346], GRAND=[14,12,1252,1056], ZQ=1.5, SM=.8, AM=.42, DEP={1:108,2:82};
  const place=(j,z,q)=>{ const R=ROW(j), u=douxE(z), rect=R.map((v,i)=>mel(v,GRAND[i],u)), k=mel(1,ZQ,u); return {rect,k,x:mel(R[0]+300,q===1?158:640-LR*ZQ/2,u),y:mel(R[1]+DEP[q],q===1?440:400,u)}; };
  const LMAIN={jaune:[138,24,21,19],bleue:[96,108,98,74],rouge:[108,28,26,22]};
  function mainQ1(c,k,{e=1,s=SM}={}){ if(k==='jaune') mainAR(c,LR/2+34,-52,AM-.1,s,{L:LMAIN.jaune,ancre:0,ecart:.6,pouce:[1.05,66]}); else if(k==='bleue') mainAR(c,LR/2+38,56,.72,s,{L:LMAIN.bleue,ancre:1,ecart:e}); else mainAR(c,38,58,.95,s,{L:LMAIN.rouge,ancre:0,ecart:.5,pouce:[.35,54]}); }
  /* la feuille j de la question q, zoom z ; dessin(c) dans son repère */
  function feuilleQ(c,q,j,z,T,dessin,l=0){ const {rect,k,x,y}=place(j,z,q), i=q-1; papier(c,...rect,l); c.save(); c.beginPath(); c.roundRect(rect[0]+3,rect[1]+3,rect[2]-6,rect[3]-6,12); c.clip(); c.save(); c.translate(x,y); c.scale(k,k); dessin(c); c.restore();
    const [,,L,tOk,bonne]=K.Qs[i], o=lumGF(T,tOk,1e9,.3); pastilleGF(c,rect[0]+mel(96,108,z),rect[1]+mel(84,104,z),'ABC'[j],{r:mel(46,58,z),z:T<L[j]?0:zoom(T,L[j],.3),bon:j===bonne?o:0,pale:j===bonne?0:o}); c.restore(); }
  const N1=['jaune','bleue','rouge'], N2=['verte','orange','violette'];
  /* Q1 */
  const tient=(c,k)=>{ regleAR(c,k,LR,H1); mainQ1(c,k); };
  function question1(c,T){ TABLE(c); N1.forEach((k,j)=>feuilleQ(c,1,j,0,T,()=>tient(c,k),lumGF(T,cq1[j],cq1[j]+1.2))); }
  /* le trait de chaque règle ; u = 0 → 1 le long du bord */
  const U0=60, U1=LR-84, sU=u=>mel(U0,U1,u), droit1=u=>[sU(u),-6.5];
  /* la jaune : la mine contourne le doigt qui dépasse */
  const DX=LR/2+18, RB=40, /* une seule cloche lisse autour du doigt */ bosse1=u=>{ const s=sU(u), t=Math.max(0,1-((s-DX)/(RB+32))**2); return [s,-6.5-74*t*t*(3-2*t)]; };
  /* la rouge : elle tourne autour du doigt pendant que le crayon avance */
  const PIV=[34,66], TMAX=.27, aR=u=>TMAX*douxE(Math.min(1,u*1.05)), rotR=(p,a)=>{ const X=p[0]-PIV[0], Y=p[1]-PIV[1]; return [PIV[0]+X*Math.cos(a)-Y*Math.sin(a),PIV[1]+X*Math.sin(a)+Y*Math.cos(a)]; }, travers=u=>rotR([sU(u),-6.5],aR(u));
  const tr1=T=>entreE(T,tMiR+.35,tBou+.75), trJ=T=>entreE(T,tFait-.75,tBos+.75), trR=T=>entreE(T,tBout-.1,tTou+.85);
  const venir=(T,a,b,c0,d)=>1-passe(T,a,b)+passe(T,c0,d);        /* 1 = la main du crayon est loin, à droite */
  function avecCrayon(c,p,u,v){ traitAR(c,p,u); if(v<1){ const [x,y]=p(u); crayonAR(c,x+900*v,y-140*v,SM*.94); } }
  /* un petit cercle doré autour de ce qu'il faut regarder */
  const rond=(c,x,y,r,l)=>{ if(l<=.02) return; c.save(); c.shadowColor='#ff8800'; c.shadowBlur=22; for(const [k,w] of [['#e8590c',13],['#ffe34d',7]]){ c.strokeStyle=k; c.lineWidth=w*l; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.shadowBlur=0; } c.restore(); };
  function reponse1(c,T){ TABLE(c); const zB=entreE(T,tB+.35,tB+1), zJ=entreE(T,tAvJ-.2,tAvJ+.4), zR=entreE(T,tAvR-.2,tAvR+.4);
    const jaune=()=>{ const u=trJ(T), o=lumGF(T,tBos+.75,tAvR-.1); regleAR(c,'jaune',LR,H1); mainQ1(c,'jaune'); if(zJ>0){ traitAR(c,bosse1,u); traitOr(c,bosse1,o,.37,.72); avecCrayon(c,bosse1,u,venir(T,tAvJ+.3,tFait-.8,tAvR-.2,tAvR+.4)); rond(c,DX+4,-30,52,lumGF(T,tDoi,tFait-.7)); } };
    const bleue=()=>{ regleAR(c,'bleue',LR,H1); mainQ1(c,'bleue',{e:1+.3*lumGF(T,tPlR-.2,tMiR+.9)}); if(zB>0) avecCrayon(c,droit1,tr1(T),venir(T,tMain+.1,tMiR+.1,1e8,1e9)); };
    const rouge=()=>{ const u=trR(T), a=aR(u); if(a>0){ c.save(); c.strokeStyle='#c98a8a'; c.lineWidth=5; c.setLineDash([16,13]); formeRegle(c,LR,H1); c.stroke(); c.restore(); } c.save(); c.translate(...PIV); c.rotate(a); c.translate(-PIV[0],-PIV[1]); regleAR(c,'rouge',LR,H1); c.restore(); mainQ1(c,'rouge'); if(zR>0){ avecCrayon(c,travers,u,venir(T,tAvR+.3,tBout-.2,1e8,1e9)); rond(c,36,72,44,lumGF(T,tSeu-.2,tBout-.1)); } };
    if(zB<1||T<tAvJ){ feuilleQ(c,1,0,0,T,jaune); feuilleQ(c,1,2,0,T,rouge); } feuilleQ(c,1,1,zB,T,bleue); if(zJ>0) feuilleQ(c,1,0,zJ,T,jaune); if(zR>0) feuilleQ(c,1,2,zR,T,rouge); }
  /* Q2 : les deux points sont toujours à la même place ; seule la règle change. L'orange tourne autour du point rouge. */
  const PX=[70,570], INCL=.195, POSE={verte:[0,6.5,0],orange:[PX[0]-PX[0]*Math.cos(INCL),6.5-PX[0]*Math.sin(INCL),INCL],violette:[0,128,-.05]};
  const bordY=(k,x)=>{ const [x0,y0,a]=POSE[k]; return y0+(x-x0)*Math.tan(a); };
  function deuxPoints(c,k,{lr=0,lb=0}={}){ pointAR(c,PX[0],0,'rouge',lr); pointAR(c,PX[1],0,'bleu',lb); const [x,y,a]=POSE[k]; c.save(); c.translate(x,y); c.rotate(a); regleAR(c,k,LR,H2,{opaque:.8}); c.restore(); }
  function ecartAR(c,k,i,l){ if(l<=.02) return; const x=PX[i], y=bordY(k,x)-6; c.save(); c.globalAlpha*=l; c.strokeStyle='#868e96'; c.lineWidth=7; c.lineCap='round'; c.setLineDash([1,14]); c.beginPath(); c.moveTo(x,RP+12); c.lineTo(x,y-6); c.stroke(); c.restore(); }
  function question2(c,T){ TABLE(c); N2.forEach((k,j)=>feuilleQ(c,2,j,0,T,()=>deuxPoints(c,k,{lr:lumGF(T,tPR,tPB-.5),lb:lumGF(T,tPB,tPB+.9)}),lumGF(T,cq2[j],cq2[j]+1.2))); }
  const trait2=u=>[mel(PX[0],PX[1],u),0];
  function reponse2(c,T){ TABLE(c); const zA=entreE(T,tA+.35,tA+1), zO=entreE(T,tOra-.6,tOra), zV=entreE(T,tVio-.3,tVio+.3);
    const verte=()=>{ const u=douxE(entreE(T,tRou+.1,tBle+.05)), v=venir(T,tPts+.55,tPart-.15,tBle+.45,tBra+.1), h=passe(T,tPts+.1,tPts+.85), lp=lumGF(T,tPts-.3,tPts+.9), lt=lumGF(T,tBra); pointAR(c,PX[0],0,'rouge',Math.max(lp,lumGF(T,tRou,tArr-.3))); pointAR(c,PX[1],0,'bleu',Math.max(lp,lumGF(T,tBle,tBra-.1))); traitOr(c,trait2,lt,0,u); if(lt<=.02) traitAR(c,trait2,u); if(lt>.02){ pointAR(c,PX[0],0,'rouge'); pointAR(c,PX[1],0,'bleu'); }
      c.save(); c.translate(0,6.5); regleAR(c,'verte',LR,H2,{or:lumGF(T,tBor,tPts+1.1),opaque:.8}); c.restore(); if(h>0) mainAR(c,LR/2+26-260*(1-h),6.5+44+560*(1-h),AM,SM*.92,{qui:'margo'}); if(zA>0&&v<1){ const [x,y]=trait2(u); crayonAR(c,x+900*v,y-140*v,SM*.95,{qui:'margo'}); } };
    const orange=()=>{ deuxPoints(c,'orange',{lr:lumGF(T,tPt1-.7,tVio-.5)}); ecartAR(c,'orange',1,lumGF(T,tPt1+.1,1e9,.4)); };
    const violette=()=>{ deuxPoints(c,'violette'); for(const i of [0,1]) ecartAR(c,'violette',i,lumGF(T,tPtV-.6+i*.35,1e9,.4)); };
    if(zA<1){ feuilleQ(c,2,1,0,T,()=>deuxPoints(c,'orange')); feuilleQ(c,2,2,0,T,()=>deuxPoints(c,'violette')); } feuilleQ(c,2,0,zA,T,verte); if(zO>0) feuilleQ(c,2,1,zO,T,orange); if(zV>0) feuilleQ(c,2,2,zV,T,violette); }

  /* ---------- 05 : trois feuilles, une par idée, dans l'ordre de la voix ---------- */
  const P5=j=>[606,26+j*345,1284,338], K5=1.2, FOND5=decorGF(c=>{ MURCLAIR(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke(); },true);
  function appris(c,T){ FOND5(c); const l=[lumGF(T,tPoA-.1,tApA-.2),lumGF(T,tApA,tEtA-.1),lumGF(T,tEtA)], pose=passe(T,tPoA-.05,tPtA-.1), app=passe(T,tApA,tApA+.35)-passe(T,tEtA-.6,tEtA-.2), u5=douxE(entreE(T,tGlA-.1,tBoA+.4));
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), lp=j?0:lumGF(T,tPtA-.35,tApA-.2); papier(c,x,y,w,h,l[j]); c.save(); c.beginPath(); c.roundRect(x+3,y+3,w-6,h-6,12); c.clip(); c.translate(x+(w-LR*K5)/2,y+150); c.scale(K5,K5); pointAR(c,PX[0],0,'rouge',lp); pointAR(c,PX[1],0,'bleu',lp); const u=j===2?u5:0;
      c.save(); c.translate(0,6.5+(j===0?27*(1-pose):0)); regleAR(c,'bois',LR,H2,{opaque:.86,or:j===0?lp:j===2?lumGF(T,tBoA-.2):0}); c.restore(); traitAR(c,trait2,u);
      if(j) mainAR(c,LR/2+74,52,1,SM*.88*(1-.05*(j===1?app:0)),{qui:'margo',ecart:j===1?1+.25*app:1}); if(j===2){ const [px,py]=trait2(u); crayonAR(c,px,py,.54,{qui:'margo'}); } c.restore(); } }

  /* ---------- Ti Margo ---------- */
  const TM={droite:{x:1610,sol:1010,ech:182,ry:-.05},planche:{x:1560,sol:1020,ech:192,ry:-.1},appris:{x:245,sol:1000,ech:176,ry:.12},cache:{x:-1500,sol:1010,ech:182,ry:0}};
  /* la main gauche de l'écran va au pixel (px, py) : mainVersGF en miroir ; l = 0 au repos, 1 au but */
  function mainEcranG(P,px,py,{sol,ech},l=1){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } const y=(Y+(HAUTEUR/2-py)/ech*k)/tl; P.mg.set(mel(-.82,mx,l),mel(2.14,y,l),mel(.34,mz,l)); P.cg.set(mel(-.72,-.45+mx*.45,l),1.62,mel(.12,.2,l)); }
  const plein=T=>T>=f?TM.droite:T>=ap?TM.appris:T>=tFinQ?TM.planche:T>=tCam2?TM.cache:T>=s2?TM.droite:T>=s1?TM.planche:TM.droite;
  function dessiner(T){ const c=K.fond; if(T>=f) bureau(c,T,{main:[MAINR[0]-10+16*Math.sin(T*8),MAINR[1]+40]}); else if(T>=ap) appris(c,T); else if(T>=tFinQ) devientMur(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=tCam2) geste(c,T); else if(T>=s2) bureau(c,T,{regle:true,main:MAINR,parle:true}); else if(T>=s1) sans(c,T); else accroche(c,T); }

  /* ---------- la carte : le même dessin, écrit en SVG ---------- */
  const carteSvg=(y0,h,dessin)=>{ const c=toileSvgAR(), w=780; dessin(c); return `<svg width="420" height="${Math.round(420*h/w)}" viewBox="-112 ${y0} ${w} ${h}" style="display:block;overflow:hidden;border-radius:10px">${c.svg()}</svg>`; };
  const S1=N1.map(k=>carteSvg(-106,366,c=>tient(c,k))), S2q=N2.map(k=>carteSvg(-60,340,c=>deuxPoints(c,k)));
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:S1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:tFinQ,choix:S2q.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : un trait en vagues, un trait en cours contre la règle ; aucune main */
  const cm=toileSvgAR(); cm.save(); cm.translate(70,390); cm.rotate(-.1); traitAR(cm,u=>[40+u*560,-170+36*Math.sin(u*2*PI*2.5)],1,{w:20}); traitAR(cm,u=>[40+u*590,-10],1,{w:20}); regleAR(cm,'bois',860,170,{opaque:1}); cm.translate(630,-10); cm.scale(1.15,1.15); crayonSeul(cm,280); cm.restore();
  miniPaysageGS(outils,s1+.5,`Bien droit${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreAR"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreAR)"><rect width="1000" height="560" fill="#ffe9bd"/>${cm.svg()}</g></svg></div>`);
  return { clips,FIN,titre:"Les plans de l'architecte",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,tCam2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=ap){ g.pouce(); return true; } if(T>=tFinQ){ g.fier(); mainEcranG(P,1190,640,TM.planche,passe(T,tMur-.3,tMur+.2)); return true; }
        if(T>=s1&&T<s2){ if(T<tOh-.1){ P.regX=-.3; P.regY=.05; } else g.oups(); const [x,y]=mineT(T); mainEcranG(P,x+118,y-62,TM.planche); return true; } return false; }}) };
};
