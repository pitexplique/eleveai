/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 59 : « Les tissus de la styliste » (notion « Les motifs », micro gs_motif_inventer, avec de vrais objets), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 59). Voix : manim/voix/margo-gs-motif-inventer-paysage.json.
   Tout le film en PLEIN ÉCRAN. Nour est styliste : son atelier, ses rouleaux de tissu, son mannequin, des crayons dans les cheveux.
   00-02 : Ti Margo est DERRIÈRE la grande table (la table est dessinée devant lui) ; le tissu blanc est posé dessus ; les tampons sur un plateau.
   01 : il prend le tampon étoile (main gauche, à « étoile ») et le tampon cœur (main droite, à « cœur ») ; il tamponne étoile, cœur, cœur :
        chaque dessin paraît au moment où le tampon touche le tissu. 02 : deux groupes de plus ; « Et encore » : les trois groupes s'allument.
   Q1 : trois rubans épinglés au mur, neuf dessins chacun. A bleu : lune, soleil, soleil (trois fois) ; B vert, mélangé, rien ne revient ;
        C rose, mélangé, avec quatre lunes de suite → A.
   Q2 : Nour parle (sans rien montrer). Trois écharpes : A rouge petit, grand, grand (×2) ; B violette grand, petit (×2) ; C verte grand, petit, petit (×2) → C.
   04b : Ti Margo défile sur le tapis, l'écharpe verte AUTOUR DU COU ; Nour applaudit.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-inventer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.695,'01-choisir':9.5,'02-repeter':15.535,'03-question':19.02,'03b-reponse':19.75,'04-question':22.475,'04b-reponse':20.59,'05-appris':12.23,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-choisir':1.4,'02-repeter':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tNour0=m0('Nour'), tSty=m0('styliste'), tHab=m0('habits'), tDes0=m0('dessins'), tDessus=m0('dessus'), tTis=m0('tissus'), tArt=m0("l'artiste"), tRegle0=m0('règle');
  const m1=m('01-choisir'), tChoi=m1('choisis'), tEt1=m1('étoile'), tCo1=m1('cœur'), tEns=m1('Ensuite'), tEt1b=m1('étoile',2), tCos1=m1('cœurs');
  const m2=m('02-repeter'), E=[m2('étoile'),m2('cœur'),m2('cœur',2),m2('étoile',2),m2('cœur',3),m2('cœur',4),m2('étoile',3),m2('cœur',5),m2('cœur',6)], tMotif=m2('motif'), tInv2=m2('inventé');
  const mq=m('03-question'), tRub=mq('rubans'), tRegQ=mq('règle'), cq1=[mq('bleu'),mq('vert'),mq('rose')];
  const mr=m('03b-reponse'), tA=mr('A'), LR=[1,2,3].map(k=>mr('Lune',k)), SR=[1,2,3,4,5,6].map(k=>mr('soleil',k)), tCa=mr('Ça'), tVertR=mr('vert'), tRoseR=mr('rose'), tMel=mr('mélangé'), tRien=mr('rien');
  const mq2=m('04-question'), tNourQ=mq2('Nour'), tRac=mq2('raconte'), tGrQ=mq2('grand'), tRecQ=mq2('recommence'), cq2=[mq2('rouge'),mq2('violette'),mq2('verte')];
  const ms=m('04b-reponse'), tC=ms('C'), G1=ms('grand'), P1=ms('petits'), G2=ms('grand',2), P2=ms('petits',2), tVerte=ms('verte'), tRougeR=ms('rouge'), tPetitR=ms('petit'), tGrands=ms('grands'), tViolR=ms('violette'), tSeul=ms('seul'), tQuand=ms('Quand'), tComp=ms('comprend');
  const mA=m('05-appris'), tChoiA=mA('choisis'), tDecA=mA('décide'), tRecA=mA('recommence'), tToiA=mA('toi');
  const finTitre=tNour0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tQuand-.35;
  const secoue=(T,t)=>T>t&&T<t+.9?14*Math.sin((T-t)*24)*(1-(T-t)/.9):0;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe IV) ---------- */
  function toileSvgIV(){ let M=[1,0,0,1,0,0], d='', tiret='', ng=0; window.__clipIV=window.__clipIV||0; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,shadowColor:'',shadowBlur:0,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret,ng]); }, restore(){ let g0; [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret,g0]=S.pop(); while(ng>g0){ P.push('</g>'); ng--; } },
      clip(){ const id='clipIV'+(++window.__clipIV); P.push(`<clipPath id="${id}"><path d="${d}" transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"/></clipPath><g clip-path="url(#${id})">`); ng++; },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('')+'</g>'.repeat(ng) }; return o; }

  /* ---------- les dessins : étoile jaune, cœur rouge (les tampons) ; lune crème, soleil orange (les rubans) ; R = le rayon ---------- */
  const DES={etoile:['#ffd43b','#a86f00'],coeur:['#f03e3e','#8f1111'],lune:['#fff3bf','#5c6670'],soleil:['#ff922b','#b34700']};
  function cheminIV(c,k,R){ c.beginPath();
    if(k==='etoile'){ for(let i=0;i<10;i++){ const a=-PI/2+i*PI/5, r=i%2?R*.45:R; i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r+R*.08):c.moveTo(Math.cos(a)*r,Math.sin(a)*r+R*.08); } c.closePath(); }
    else if(k==='coeur'){ c.moveTo(0,R*.9); c.bezierCurveTo(-R*1.3,R*.05,-R*.85,-R*1.05,0,-R*.4); c.bezierCurveTo(R*.85,-R*1.05,R*1.3,R*.05,0,R*.9); c.closePath(); }
    else if(k==='lune'){ c.moveTo(R*.5,-R*.95); c.bezierCurveTo(-R*1.15,-R*.82,-R*1.15,R*.82,R*.5,R*.95); c.bezierCurveTo(-R*.25,R*.6,-R*.25,-R*.6,R*.5,-R*.95); c.closePath(); }
    else { for(let i=0;i<24;i++){ const a=i*PI/12, r=i%2?R*.74:R; i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(r,0); } c.closePath(); } }
  /* un dessin : sy = l'écrasement (tissu vu un peu de dessus) ; l = lumière dorée ; pale = « non » (lumière bleue) */
  function dessinIV(c,k,x,y,R,{sy=1,l=0,pale=0,alpha=1}={}){ if(alpha<=0) return; const [f,b]=DES[k]; c.save(); c.translate(x,y); c.scale(1,sy); c.globalAlpha*=alpha; c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=R*.32; cheminIV(c,k,R*1.08); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=26; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=R*.28; cheminIV(c,k,R*1.08); c.stroke(); c.restore(); }
    c.fillStyle=f; cheminIV(c,k,R); c.fill();
    if(k==='soleil'){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,R*.52,0,2*PI); c.fill(); c.strokeStyle=b; c.lineWidth=Math.max(2,R*.07); c.stroke(); }
    if(k==='lune'){ c.fillStyle='rgba(134,142,150,.35)'; for(const [u,v,r] of [[-.45,-.2,.12],[-.55,.3,.09]]){ c.beginPath(); c.arc(u*R,v*R,r*R,0,2*PI); c.fill(); } }
    if(k!=='soleil'){ c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-R*.3,-R*.3,R*.18,R*.1,-.6,0,2*PI); c.fill(); }
    c.strokeStyle=b; c.lineWidth=Math.max(2.5,R*.1); cheminIV(c,k,R); c.stroke(); c.restore(); }
  /* un disque blanc d'écharpe */
  function disqueIV(c,x,y,R,{l=0,pale=0}={}){ c.save(); if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.arc(x,y,R+9,0,2*PI); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=26; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=10; c.beginPath(); c.arc(x,y,R+8,0,2*PI); c.stroke(); c.restore(); }
    c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,R,0,2*PI); c.fill(); c.fillStyle='rgba(73,80,87,.12)'; c.beginPath(); c.arc(x+R*.12,y+R*.12,R*.8,0,2*PI); c.fill();
    c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,R*.1); c.beginPath(); c.arc(x,y,R,0,2*PI); c.stroke(); c.restore(); }
  /* une lumière dorée autour d'un groupe (x0 → x1) */
  function cadreIV(c,x0,y0,x1,y1,l,r=30){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=26; for(const [k,w] of [['#e8590c',14],['#ffe34d',7]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,r); c.stroke(); c.shadowBlur=0; } c.restore(); }

  /* ---------- le tampon : (x, y) = le bas du caoutchouc ; tenu = la main serre le haut du manche (on ne dessine pas la boule, la main est dessus) ---------- */
  const HT=64;   /* du bas du tampon à la main ; manche court : au coup de tampon devant lui, le poing reste à plus de 40 px du menton */
  function tamponIV(c,k,x,y,{l=0,tenu=false,ecrase=0}={}){ const [f,b]=DES[k]; c.save(); c.translate(x,y); c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.beginPath(); c.roundRect(-46,-48,92,52,10); c.stroke(); c.beginPath(); c.roundRect(-18,-HT+(tenu?12:-8),36,HT-(tenu?58:38),10); c.stroke(); c.restore(); }
    /* le manche, puis la boule (si personne ne le tient) */
    c.fillStyle='#d9a066'; c.strokeStyle='#6b3f1a'; c.lineWidth=4; c.beginPath(); c.roundRect(-13,-HT+(tenu?14:-4),26,HT-(tenu?52:34),8); c.fill(); c.stroke();
    if(!tenu){ c.beginPath(); c.arc(0,-HT-8,22,0,2*PI); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-7,-HT-15,8,5,-.5,0,2*PI); c.fill(); }
    /* le bloc de bois, le caoutchouc de couleur, le dessin sur le côté */
    const h=6*ecrase; c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.beginPath(); c.roundRect(-40,-42+h,80,30-h,6); c.fill(); c.stroke();
    c.fillStyle=f; c.strokeStyle=b; c.beginPath(); c.roundRect(-36,-14+h*.5,72,14-h*.5,4); c.fill(); c.stroke();
    dessinIV(c,k,0,-27+h*.5,11); c.restore(); }

  /* ---------- l'atelier de Nour ---------- */
  const SOL=1040, TF=700, TN=830;   /* la table : bord du fond, bord de devant */
  const ROUL=[['#e64980',['#fcc2d7',0]],['#4dabf7',['#fff',1]],['#ffd43b',['#f08c00',0]],['#40c057',['#fff',2]],['#9775fa',['#e5dbff',1]],['#ff922b',['#fff',0]],['#15aabf',['#fff3bf',2]],['#f06595',['#fff',1]]];
  function rouleauIV(c,x,y,w,r,[k,[mo,typ]]){ c.save(); c.fillStyle=k; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-r,w,2*r,8); c.fill(); c.save(); c.clip();
      c.fillStyle=mo; if(typ===0) for(let u=x+14;u<x+w;u+=26) for(let v=y-r+10;v<y+r;v+=22){ c.beginPath(); c.arc(u+(v%44?13:0),v,4,0,7); c.fill(); }
      else if(typ===1){ c.globalAlpha=.6; for(let u=x-40;u<x+w;u+=28){ c.fillRect(u,y-r,10,2*r); } c.globalAlpha=1; } else { for(let u=x+12;u<x+w;u+=30){ c.beginPath(); c.moveTo(u,y-6); c.lineTo(u+8,y+6); c.lineTo(u+16,y-6); c.lineWidth=3; c.strokeStyle=mo; c.stroke(); } }
      c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(x,y-r+4,w,r*.35); c.restore(); c.stroke();
    /* le bout du rouleau : une spirale */ c.fillStyle=k; c.beginPath(); c.ellipse(x+w,y,r*.42,r,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=2.5; c.beginPath(); for(let a=0;a<12;a+=.2){ const q=a/12; c.lineTo(x+w+Math.cos(a)*r*.4*q,y+Math.sin(a)*r*.95*q); } c.stroke(); c.restore(); }
  const ETAG=[[150,420,1520],[318,420,1520]];   /* les deux étagères : y, x0, x1 */
  const ROULX=[[0,470,1],[0,680,4],[0,890,2],[0,1100,6],[0,1310,0],[1,470,3],[1,680,5],[1,890,7],[1,1100,1],[1,1310,2]];
  const murIV=(c,base=SOL-260)=>{ const g=c.createLinearGradient(0,0,0,base); g.addColorStop(0,'#fff0f6'); g.addColorStop(1,'#fbe3ec'); c.fillStyle=g; c.fillRect(0,0,1920,base);
    c.fillStyle='rgba(230,73,128,.06)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,60,base);
    const h=c.createLinearGradient(0,base,0,1080); h.addColorStop(0,'#c99a6b'); h.addColorStop(1,'#e2b788'); c.fillStyle=h; c.fillRect(0,base,1920,1080-base);
    c.strokeStyle='rgba(90,50,20,.28)'; c.lineWidth=4; for(let k=-12;k<=12;k++){ c.beginPath(); c.moveTo(960+k*120,base); c.lineTo(960+k*240,1080); c.stroke(); }
    c.fillStyle='#fff8f0'; c.fillRect(0,base-22,1920,22); c.fillStyle='rgba(120,80,40,.3)'; c.fillRect(0,base-24,1920,4); };
  /* les étagères à rouleaux, la fenêtre */
  function etageresIV(c){ const fx=1610, fy=70, fw=230, fh=290; c.save(); c.shadowColor='#fff'; c.shadowBlur=50; c.fillStyle='#fff'; c.fillRect(fx-16,fy-16,fw+32,fh+32); c.restore(); const g=c.createLinearGradient(0,fy,0,fy+fh); g.addColorStop(0,'#7cc9ff'); g.addColorStop(1,'#e4f6ff'); c.fillStyle=g; c.fillRect(fx,fy,fw,fh);
    c.fillStyle='#fff'; for(const [u,v,r] of [[60,70,24],[92,60,30],[124,74,22]]){ c.beginPath(); c.arc(fx+u,fy+v,r,0,7); c.fill(); } c.strokeStyle='#b98a5a'; c.lineWidth=14; c.strokeRect(fx-5,fy-5,fw+10,fh+10); c.lineWidth=8; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke();
    for(const [y,x0,x1] of ETAG){ c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y+44,x1-x0,22,5); c.fill(); c.stroke(); for(const x of [x0+40,x1-40]){ c.beginPath(); c.moveTo(x,y+66); c.lineTo(x,y+100); c.lineTo(x-30,y+66); c.closePath(); c.fill(); c.stroke(); } }
    for(const [e,x,i] of ROULX) rouleauIV(c,x,ETAG[e][0],170,40,ROUL[i]); }
  /* le mannequin de couture : une robe bleue à fleurs, sur son pied */
  const MX=1795, NXA=170;   /* NXA : Nour dans l'atelier, assez à gauche pour que le tampon tenu ne touche pas sa main */
  function mannequinIV(c,x,yb,l=0){ c.save(); c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(x,yb-330,30,x,yb-330,260); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(x-280,yb-600,560,560); c.restore(); }
    c.fillStyle='#6b3f1a'; c.fillRect(x-6,yb-170,12,170); c.beginPath(); c.ellipse(x,yb,70,14,0,0,7); c.fill();
    c.fillStyle='#e9d8c4'; c.strokeStyle='#8a6b4a'; c.lineWidth=4; c.beginPath(); c.roundRect(x-12,yb-520,24,30,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,yb-530,18,12,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#3b8ef0'; c.strokeStyle='#0b4a8f'; c.lineWidth=5; c.beginPath(); c.moveTo(x-62,yb-488); c.quadraticCurveTo(x,yb-506,x+62,yb-488); c.lineTo(x+48,yb-360); c.lineTo(x+110,yb-170); c.quadraticCurveTo(x,yb-150,x-110,yb-170); c.lineTo(x-48,yb-360); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); for(const [u,v] of [[-30,-460],[22,-430],[-14,-390],[30,-330],[-40,-300],[0,-260],[-70,-210],[50,-230],[78,-190],[-20,-200]]){ const px=x+u, py=yb+v; c.fillStyle='#fff'; for(let a=0;a<5;a++){ c.beginPath(); c.arc(px+Math.cos(a*1.257)*8,py+Math.sin(a*1.257)*8,6,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(px,py,5,0,7); c.fill(); } c.restore();
    c.strokeStyle='#0b4a8f'; c.lineWidth=5; c.beginPath(); c.moveTo(x-48,yb-360); c.quadraticCurveTo(x,yb-346,x+48,yb-360); c.stroke(); c.restore(); }
  const ATELIER=decorGF(c=>{ murIV(c); etageresIV(c); },true);

  /* ---------- Nour : chignon noir, deux crayons piqués dedans, haut orange, pantalon bleu nuit, mètre ruban jaune au cou ----------
     (x, y) = ses pieds ; pose : 'repos', 'parle' (la bouche bouge, les mains restent basses : elle ne montre rien), 'salut', 'bravo' (elle applaudit) */
  const NS=1.75;
  function nourIV(c,T,x,y,{l=0,pose='repos',sourit=true}={}){ const s=NS; c.save();
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(x,y-420,40,x,y-420,360); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(x-380,y-800,760,780); c.restore(); }
    c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(x,y,96*s,15*s,0,0,7); c.fill();
    c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* les jambes, les chaussures */ c.fillStyle='#1c2e5a'; c.strokeStyle='#0f1a36'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-150,26,146,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(4,-150,26,146,6); c.fill(); c.stroke();
    c.fillStyle='#ffffff'; c.strokeStyle='#495057'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*19,-5,22,9,0,0,7); c.fill(); c.stroke(); }
    /* le haut orange */ c.fillStyle='#ff922b'; c.strokeStyle='#b34700'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-292); c.lineTo(40,-292); c.lineTo(50,-142); c.lineTo(-50,-142); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#b34700'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-50,-160); c.lineTo(50,-160); c.stroke();
    /* le cou, la tête */ c.fillStyle='#c98a5e'; c.strokeStyle='#7a4a28'; c.lineWidth=3; c.beginPath(); c.rect(-12,-310,24,22); c.fill(); c.beginPath(); c.arc(0,-338,43,0,7); c.fill(); c.stroke();
    /* le mètre ruban jaune autour du cou, qui pend des deux côtés */ for(const [k,w] of [['#a86f00',11],['#ffd43b',7]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(-26,-150); c.lineTo(-22,-288); c.quadraticCurveTo(0,-300,22,-288); c.lineTo(28,-170); c.stroke(); }
    c.strokeStyle='#5c3a00'; c.lineWidth=1.5; for(let v=-280;v>-150;v-=12){ c.beginPath(); c.moveTo(-26,v); c.lineTo(-19,v); c.moveTo(21,v); c.lineTo(28,v); c.stroke(); }
    /* les cheveux, le chignon, les deux crayons */ c.fillStyle='#1a1110'; c.beginPath(); c.arc(0,-350,45,PI*1.02,PI*1.98); c.fill(); c.beginPath(); c.ellipse(-40,-334,9,22,.2,0,7); c.fill(); c.beginPath(); c.ellipse(40,-334,9,22,-.2,0,7); c.fill();
    for(const [a,k] of [[-.55,'#f03e3e'],[.45,'#3b8ef0']]){ c.save(); c.translate(0,-402); c.rotate(a); c.fillStyle=k; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.rect(-5,-58,10,62); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(-5,-58); c.lineTo(5,-58); c.lineTo(0,-74); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#1a1110'; c.beginPath(); c.arc(0,-402,26,0,7); c.fill();
    /* les yeux, les joues, la bouche */ const cl=((T*.43)%1)>.95?.15:1; c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*15,-340,6,6*cl,0,0,7); c.fill(); } if(cl>.5){ c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15+2,-342,2.2,0,7); c.fill(); } }
    c.strokeStyle='#212529'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-353,9,PI*1.2,PI*1.8); c.stroke(); }
    c.fillStyle='rgba(255,110,110,.42)'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*27,-322,8,0,7); c.fill(); }
    if(pose==='parle'){ const o=4+7*Math.abs(Math.sin(T*8.5)*Math.sin(T*3.1+1)); c.fillStyle='#7a1f1f'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-12,-320); c.quadraticCurveTo(0,-317,12,-320); c.quadraticCurveTo(10,-320+o*1.4,0,-318+o*1.4); c.quadraticCurveTo(-10,-320+o*1.4,-12,-320); c.closePath(); c.fill(); c.stroke(); }
    else { c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-326,14,.3,PI-.3); c.stroke(); }
    /* les bras : manches orange cernées, mains */ const w=Math.sin(T*9), ba=Math.abs(Math.sin(T*7));
    let M=[[-58,-170],[58,-170]], C=[[-56,-232],[56,-232]];
    if(pose==='parle'){ const b=Math.sin(T*3.2)*6; M=[[-44,-196+b],[44,-196-b]]; C=[[-66,-226],[66,-226]]; }
    if(pose==='salut'){ M[1]=[96+w*12,-330]; C[1]=[90,-322]; }
    if(pose==='bravo'){ const e=8+14*ba; M=[[-e,-232],[e,-232]]; C=[[-66,-212],[66,-212]]; }
    [-1,1].forEach((g,i)=>{ const [hx,hy]=M[i], [kx,ky]=C[i]; for(const [k,lw] of [['#b34700',24],['#ff922b',18]]){ c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.moveTo(g*36,-280); c.quadraticCurveTo(kx,ky,hx,hy); c.stroke(); }
      c.fillStyle='#c98a5e'; c.strokeStyle='#7a4a28'; c.lineWidth=3; c.beginPath(); c.arc(hx,hy,16,0,7); c.fill(); c.stroke(); });
    c.restore(); }

  /* ---------- la grande table, DEVANT Ti Margo (toile de devant) : le tissu blanc, les dessins tamponnés, le plateau des tampons ---------- */
  const XP=i=>430+100*i, YP=765, RP=42, SYP=.76;                         /* les neuf places sur le tissu */
  const KP=['etoile','coeur','coeur','etoile','coeur','coeur','etoile','coeur','coeur'];
  const XPLAT=1500, YPL=760, PLAT=[['etoile',XPLAT-130,YPL],['coeur',XPLAT+130,YPL],['lune',1760,770],['soleil',1845,770]];   /* le plateau : étoile et cœur, un de chaque côté de Ti Margo ; la lune et le soleil debout sur la table, au bout (rien ne passe sur eux) */
  function tableIV(c){ c.save(); c.lineJoin='round';
    /* les pieds, le dessous */ c.fillStyle='#8a5a33'; c.strokeStyle='#4a2c14'; c.lineWidth=5; for(const x of [360,1500]){ c.beginPath(); c.rect(x,TN+40,44,1080-TN-40); c.fill(); c.stroke(); }
    /* le plateau de la table (vu un peu de dessus) et son épaisseur */ c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(360,TF); c.lineTo(1960,TF); c.lineTo(1990,TN); c.lineTo(330,TN); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#b9793f'; c.beginPath(); c.rect(330,TN,1660,46); c.fill(); c.stroke(); c.strokeStyle='rgba(92,51,23,.35)'; c.lineWidth=3; for(const y of [TF+30,TF+70,TF+105]){ c.beginPath(); c.moveTo(360-(y-TF)*.23,y); c.lineTo(1960,y); c.stroke(); }
    /* le tissu blanc */ c.fillStyle='#fffdf8'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(382,TF+12); c.lineTo(1290,TF+12); c.lineTo(1294,TN-12); c.lineTo(376,TN-12); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(173,181,189,.35)'; c.lineWidth=2; for(let y=TF+24;y<TN-14;y+=10){ c.beginPath(); c.moveTo(384,y); c.lineTo(1290,y); c.stroke(); }
    /* le plateau des tampons */ c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(XPLAT-190,TF+8); c.lineTo(XPLAT+190,TF+8); c.lineTo(XPLAT+196,YPL+14); c.lineTo(XPLAT-196,YPL+14); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* l'éclat du coup de tampon */
  function coupIV(c,x,y,T,t){ if(T<t||T>t+.5) return; const u=(T-t)/.5; c.save(); c.globalAlpha=1-u; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<8;k++){ const a=k*PI/4, r0=RP*1.1+u*30, r1=r0+18; c.beginPath(); c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0*SYP); c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1*SYP); c.stroke(); } c.restore(); }

  /* ---------- Ti Margo derrière la table : où il est, ce que font ses mains ---------- */
  const TAB={sol:SOL,ech:200}, GX=[XP(1),XP(4),XP(7)];
  /* les coups de tampon : [instant, place, main] ; main 'g' = l'étoile (à gauche), 'd' = le cœur (à droite) */
  const COUPS=[[tEt1b,0,'g'],[tCos1,1,'d'],[tCos1+.6,2,'d'],[E[0],3,'g'],[E[1],4,'d'],[E[2],5,'d'],[E[3],6,'g'],[E[4],7,'d'],[E[5],8,'d']];
  const tPrisG=tEt1, tPrisD=tCo1;
  /* les marches : [départ, arrivée, x0, x1] */
  const WALK0=acc+.05, WALK1=acc+1.5;
  const MARCHES=[[WALK0,WALK1,2120,XPLAT],[tEns+.15,tEt1b-.42,XPLAT,GX[0]],[s2+.35,s2+1.6,GX[0],GX[1]],[E[2]+.3,E[3]-.4,GX[1],GX[2]]];   /* il reste à GX[2] jusqu'à la question : le cœur tenu ne passe jamais sur les tampons du plateau */
  function xTM(T){ let x=MARCHES[0][2]; for(const [a,b,x0,x1] of MARCHES){ if(T<a) return x; if(T<b) return mel(x0,x1,(T-a)/(b-a)); x=x1; } return x; }
  const marcheTM=T=>MARCHES.find(([a,b])=>T>=a&&T<b);
  /* la main 'g' ou 'd' au pixel près (null = sa pose ordinaire) */
  const REPOS={g:-170,d:170}, YREP=620;   /* les poings, tampons tenus, à plus de 40 px du menton (bouche ouverte comprise) ; le bas du tampon au-dessus des dessins et des cadres */
  const RV={g:[XPLAT-50,700],d:[XPLAT+50,700]}, MONTRE=[XPLAT-260,530];   /* mains vides posées sur le bord de la table, devant lui, entre les deux tampons ; la main gauche qui montre Nour (le bras passe au-dessus du tampon étoile) */
  function mainTM(T,h){ const x=xTM(T), tp=h==='g'?tPrisG:tPrisD, kp=h==='g'?'etoile':'coeur', xk=PLAT.find(p=>p[0]===kp)[1];
    if(T<WALK1||T>=q1) return null;
    if(T<tp-.45){ if(h==='d') return RV.d; const u=passe(T,tNour0-.5,tNour0-.1)*(1-passe(T,tSty+.6,tSty+1)); return [mel(RV.g[0],MONTRE[0],u),mel(RV.g[1],MONTRE[1],u)]; }
    const rep=[x+REPOS[h],YREP];
    if(T<tp+.5){ const u=passe(T,tp-.45,tp-.05), v=passe(T,tp+.1,tp+.5), top=[xk,YPL-HT]; if(T<tp+.1) return [mel(RV[h][0],top[0],u),mel(RV[h][1],top[1],u)]; return [mel(top[0],rep[0],v),mel(top[1],rep[1],v)]; }
    const L=COUPS.filter(e=>e[2]===h); let hand=rep;
    for(let j=0;j<L.length;j++){ const [t,i]=L[j], a=t-.36, b=t+.34; if(T<a||T>=b+.25) continue;
      /* la place juste devant lui : le tampon ne monte presque pas (poing à plus de 40 px du menton) ; on y arrive en descendant d'abord sur le côté, on en repart de côté avant de remonter */
      const ctr=Math.abs(XP(i)-x)<60, haut=[XP(i),ctr?YP-HT-8:YP-HT-30], bas=[XP(i),YP-HT];
      const prev=j>0&&L[j-1][0]>t-1.1?[XP(L[j-1][1]),YP-HT-30]:rep, next=j<L.length-1&&L[j+1][0]<t+1.1?[XP(L[j+1][1]),YP-HT-30]:rep;
      if(T<t-.12){ const ux=ctr?passe(T,a+.1,t-.12):passe(T,a,t-.12), uy=ctr?passe(T,a,t-.2):ux; hand=[mel(prev[0],haut[0],ux),mel(prev[1],haut[1],uy)]; }
      else if(T<t){ const u=entreE(T,t-.12,t); hand=[haut[0],mel(haut[1],bas[1],u*u)]; }
      else if(T<t+.1) hand=bas;
      else if(T<b){ const u=passe(T,t+.1,b); hand=[bas[0],mel(bas[1],haut[1],u)]; }
      else { const ux=ctr?passe(T,b,b+.17):passe(T,b,b+.25), uy=ctr?passe(T,b+.08,b+.25):ux; hand=[mel(haut[0],next[0],ux),mel(haut[1],next[1],uy)]; }
      return hand; }
    return rep; }
  /* le tampon est-il en train d'appuyer (pour l'écraser un peu) */
  const appuie=(T,h)=>{ for(const [t,,hh] of COUPS) if(hh===h&&T>=t-.02&&T<t+.12) return 1; return 0; };

  /* ---------- 00, 01, 02 : l'atelier avec la table ---------- */
  function atelier(c,T,av){ ATELIER(c); const lr=lumGF(T,tTis-.1,tTis+1.4);
    if(lr>.02){ c.save(); c.globalAlpha=lr; c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=12; for(const [y,x0,x1] of ETAG){ c.beginPath(); c.roundRect(x0-14,y-54,x1-x0+28,124,18); c.stroke(); } c.restore(); }
    mannequinIV(c,MX,SOL-250,Math.max(lumGF(T,tHab-.1,tHab+1.2),lumGF(T,tDes0-.1,tDessus+.9)));
    nourIV(c,T,NXA,SOL,{l:lumGF(T,tNour0-.1,tSty+.7)});
    /* devant Ti Margo : la table, le tissu, les dessins, le plateau */
    tableIV(av);
    if(T>=s1){ const fin2=T>=s2+9.5;
      COUPS.forEach(([t,i])=>{ if(T<t) return; const g=Math.floor(i/3), lt=[E[6],E[7],E[8]][g];
        dessinIV(av,KP[i],XP(i),YP,RP,{sy:SYP,l:Math.max(lumGF(T,t,t+.9,.12),lumGF(T,tMotif-.1,tMotif+1.6))}); coupIV(av,XP(i),YP,T,t); });
      for(let g=0;g<3;g++) cadreIV(av,XP(3*g)-48,TF+22,XP(3*g+2)+48,TN-14,lumGF(T,[E[6],E[7],E[8]][g]-.05,1e9,.35)*.9,24);
      void fin2; }
    const ltp=Math.max(lumGF(T,tArt-.1,tRegle0+.8),lumGF(T,tChoi-.1,tEt1-.2));
    for(const [k,x,yk] of PLAT){ const pris=(k==='etoile'&&T>=tPrisG)||(k==='coeur'&&T>=tPrisD); if(pris&&T<q1) continue; tamponIV(av,k,x,yk,{l:Math.max(ltp,k==='etoile'?lumGF(T,tEt1-.1,tEt1+.9):k==='coeur'?lumGF(T,tCo1-.1,tCo1+.9):0)}); }
    /* les tampons dans les mains */
    for(const [h,k,tp] of [['g','etoile',tPrisG],['d','coeur',tPrisD]]){ if(T<tp||T>=q1) continue; const p=mainTM(T,h); if(!p) continue; tamponIV(av,k,p[0],p[1]+HT,{tenu:true,ecrase:appuie(T,h)}); } }

  /* ---------- 03 : trois rubans épinglés sur le grand panneau de feutre ---------- */
  const RUB={bleu:['#4dabf7','#1864ab','#a5d8ff'],vert:['#51cf66','#2b8a3e','#b2f2bb'],rose:['#f783ac','#c2255c','#ffd6e7']};
  const KRA='LSSLSSLSS', KRB='SLSSSLLSL', KRC='SLLLLSSLS', LK=ch=>ch==='L'?'lune':'soleil';
  /* le panneau laisse la place à Nour, à gauche, pendant la question 1 et sa réponse */
  const RX0=390, RW=840, RH=150, RYS=[215,540,865], RCOUL=['bleu','vert','rose'], RKS=[KRA,KRB,KRC], RMG=34, RR=33, NX1=185;
  const xR=(x0,w,i)=>x0+RMG+(w-2*RMG)/9*(i+.5);
  function rubanIV(c,k,x0,y,w,h,ks,{lum=()=>0,pale=0,tout=0,mg=44,R=Math.min((w-2*mg)/9*.42,h*.34),pin=true}={}){ const [f,b,cl]=RUB[k], e=Math.min(30,h*.2), forme=()=>{ c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0+w,y-h/2); c.lineTo(x0+w-e,y); c.lineTo(x0+w,y+h/2); c.lineTo(x0,y+h/2); c.lineTo(x0+e,y); c.closePath(); };
    c.save(); c.lineJoin='round';
    if(tout>.02){ c.save(); c.globalAlpha*=Math.min(1,tout); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=16; forme(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.95)'; c.lineWidth=14; forme(); c.stroke(); c.restore(); }
    c.save(); c.translate(6,9); c.fillStyle='rgba(60,40,20,.25)'; forme(); c.fill(); c.restore();
    c.fillStyle=f; forme(); c.fill(); c.save(); forme(); c.clip(); c.fillStyle=cl; c.globalAlpha=.55; c.fillRect(x0,y-h/2+h*.1,w,h*.12); c.fillRect(x0,y+h/2-h*.18,w,h*.06); c.restore();
    c.strokeStyle=b; c.lineWidth=Math.max(3,h*.04); forme(); c.stroke();
    if(pin) for(const x of [x0+e+14,x0+w-e-14]){ c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y-h/2+14,8,0,7); c.fill(); c.fillStyle='#f03e3e'; c.beginPath(); c.arc(x-2,y-h/2+12,5,0,7); c.fill(); }
    for(let i=0;i<9;i++) dessinIV(c,LK(ks[i]),x0+mg+(w-2*mg)/9*(i+.5),y+h*.04,R,{l:lum(i)});
    c.restore(); }
  const FEUTRE=decorGF(c=>{ murIV(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(340,20,940,1040,20); c.fill(); c.stroke(); c.fillStyle='#efe3cf'; c.beginPath(); c.roundRect(362,42,896,996,12); c.fill();
    c.fillStyle='rgba(160,130,90,.08)'; for(let k=0;k<330;k++){ c.beginPath(); c.arc(370+(k*173)%880,50+(k*97)%980,3,0,7); c.fill(); } },true);
  const RFORMES=RYS.map(y=>({type:'rectangle',x:RX0+RW/2,y,t:RW,r:RW/RH})), RDIRS={dirs:[-2.4,-2.4,-2.4],ep:8};
  function question1(c,T){ FEUTRE(c); nourIV(c,T,NX1,SOL); RCOUL.forEach((k,j)=>rubanIV(c,k,RX0,RYS[j],RW,RH,RKS[j],{mg:RMG,R:RR,tout:lumGF(T,cq1[j]-.1,cq1[j]+1.1)*.9})); K.pastilles(c,T,0,RFORMES,RDIRS); }
  function reponse1(c,T){ FEUTRE(c); nourIV(c,T,NX1,SOL); const tl=[LR[0],SR[0],SR[1],LR[1],SR[2],SR[3],LR[2],SR[4],SR[5]];
    RCOUL.forEach((k,j)=>{ const lum=j===0?(i=>Math.max(lumGF(T,tl[i]-.05,tl[i]+1),lumGF(T,tCa-.1,tCa+1.6))):()=>0;
      const pale=j===1?lumGF(T,tVertR-.1,tRien+1.6):j===2?lumGF(T,tRoseR-.1,tRien+1.6):0;
      rubanIV(c,k,RX0,RYS[j],RW,RH,RKS[j],{mg:RMG,R:RR,lum,pale,tout:j===0?lumGF(T,tA,tA+1.3):0}); });
    for(let g=0;g<3;g++){ const x0=xR(RX0,RW,3*g)-41, x1=xR(RX0,RW,3*g+2)+41; cadreIV(c,x0,RYS[0]-RH/2-14,x1,RYS[0]+RH/2+14,lumGF(T,tl[3*g+2]+.2,1e9,.35)*.9,24); }
    K.pastilles(c,T,0,RFORMES,RDIRS); }

  /* ---------- 04 : trois écharpes épinglées ; Nour, à gauche, raconte sa règle (sans rien montrer) ---------- */
  const ECH={rouge:['#e03131','#8f1111'],violette:['#9775fa','#4a2aa8'],verte:['#40c057','#1b6e2d']};
  const EX0=480, EW=730, EH=130, EYS=[250,540,830], ECOUL=['rouge','violette','verte'], EKS=['PGGPGG','GPGP','GPPGPP'], RG=50, RPt=24;
  const xE=(x0,w,n,i)=>x0+w/n*(i+.5);
  function echarpeIV(c,k,x0,y,w,h,ks,{lum=()=>0,pale=()=>0,tout=0,pin=true,rg=RG,rp=RPt}={}){ const [f,b]=ECH[k]; c.save(); c.lineJoin='round'; c.lineCap='round';
    if(tout>.02){ c.save(); c.globalAlpha*=Math.min(1,tout); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(x0-6,y-h/2-6,w+12,h+12,18); c.stroke(); c.restore(); }
    /* les franges */ c.strokeStyle=b; c.lineWidth=Math.max(3,h*.05); for(const [xb,g] of [[x0,-1],[x0+w,1]]) for(let v=y-h/2+h*.1;v<=y+h/2-h*.08;v+=h*.13){ c.beginPath(); c.moveTo(xb,v); c.lineTo(xb+g*h*.24,v+h*.03*Math.sin(v)); c.stroke(); }
    c.fillStyle='rgba(60,40,20,.25)'; c.beginPath(); c.roundRect(x0+6,y-h/2+9,w,h,12); c.fill();
    c.fillStyle=f; c.beginPath(); c.roundRect(x0,y-h/2,w,h,12); c.fill();
    /* le tricot : des rangées de petits « v » */ c.save(); c.beginPath(); c.roundRect(x0,y-h/2,w,h,12); c.clip(); c.strokeStyle='rgba(0,0,0,.14)'; c.lineWidth=Math.max(1.5,h*.022); const dx=Math.max(10,h*.13);
      c.beginPath(); for(let v=y-h/2+dx*.6;v<y+h/2;v+=dx*.85) for(let u=x0;u<x0+w;u+=dx){ c.moveTo(u+dx*.15,v-dx*.25); c.lineTo(u+dx*.5,v+dx*.2); c.lineTo(u+dx*.85,v-dx*.25); } c.stroke(); c.restore();
    c.strokeStyle=b; c.lineWidth=Math.max(3,h*.04); c.beginPath(); c.roundRect(x0,y-h/2,w,h,12); c.stroke();
    if(pin) for(const x of [x0+16,x0+w-16]){ c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y-h/2+12,7,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-2,y-h/2+10,4.5,0,7); c.fill(); }
    const n=ks.length; for(let i=0;i<n;i++) disqueIV(c,xE(x0,w,n,i),y,ks[i]==='G'?rg:rp,{l:lum(i),pale:pale(i)});
    c.restore(); }
  const PANNEAU2=decorGF(c=>{ murIV(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(400,20,880,1040,20); c.fill(); c.stroke(); c.fillStyle='#efe3cf'; c.beginPath(); c.roundRect(422,42,836,996,12); c.fill();
    c.fillStyle='rgba(160,130,90,.08)'; for(let k=0;k<300;k++){ c.beginPath(); c.arc(430+(k*173)%820,50+(k*97)%980,3,0,7); c.fill(); } },true);
  const EFORMES=EYS.map(y=>({type:'rectangle',x:EX0+EW/2,y,t:EW,r:EW/EH})), EDIRS={dirs:[-2.4,-2.4,-2.4],ep:8};
  const NX=210;
  function question2(c,T){ PANNEAU2(c); nourIV(c,T,NX,SOL,{l:lumGF(T,tNourQ-.1,tNourQ+1.1),pose:T>=tRac-.2&&T<tRecQ+.9?'parle':'repos'});
    ECOUL.forEach((k,j)=>echarpeIV(c,k,EX0,EYS[j],EW,EH,EKS[j],{tout:lumGF(T,cq2[j]-.1,cq2[j]+1.1)*.9})); K.pastilles(c,T,1,EFORMES,EDIRS); }
  function reponse2(c,T){ PANNEAU2(c); nourIV(c,T,NX,SOL,{pose:'repos'});
    const lv=[G1,P1,P1+.28,G2,P2,P2+.28];
    echarpeIV(c,'rouge',EX0,EYS[0],EW,EH,EKS[0],{lum:i=>i===0?lumGF(T,tPetitR-.05,tPetitR+1.2):i===1||i===2?lumGF(T,tGrands-.05,tGrands+1.2):0,pale:()=>lumGF(T,tRougeR-.1,tRougeR+.9)});
    echarpeIV(c,'violette',EX0,EYS[1],EW,EH,EKS[1],{lum:i=>i===1||i===3?lumGF(T,tSeul,tSeul+1.6):0,pale:()=>lumGF(T,tViolR-.1,tViolR+.9)});
    echarpeIV(c,'verte',EX0,EYS[2],EW,EH,EKS[2],{lum:i=>Math.max(lumGF(T,lv[i]-.05,1e9,.25),lumGF(T,tVerte-.1,tVerte+1.4)),tout:lumGF(T,tC,tC+1.3)});
    for(let g=0;g<2;g++){ const x0=xE(EX0,EW,6,3*g)-58, x1=xE(EX0,EW,6,3*g+2)+40; cadreIV(c,x0,EYS[2]-EH/2-14,x1,EYS[2]+EH/2+14,lumGF(T,lv[3*g+2]+.25,1e9,.35)*.9,22); }
    K.pastilles(c,T,1,EFORMES,EDIRS); }

  /* ---------- le défilé : le tapis du podium, Nour applaudit ; Ti Margo vient vers nous avec l'écharpe verte ---------- */
  const BASE_D=560, PX=1060;
  const DEFILE=decorGF(c=>{ murIV(c,BASE_D); etageresIV(c);
    /* le tapis rouge, en perspective */ c.fillStyle='#c92a2a'; c.strokeStyle='#7a1010'; c.lineWidth=6; c.beginPath(); c.moveTo(PX-90,BASE_D); c.lineTo(PX+90,BASE_D); c.lineTo(PX+380,1090); c.lineTo(PX-380,1090); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#ffd43b'; c.lineWidth=7; for(const g of [-1,1]){ c.beginPath(); c.moveTo(PX+g*74,BASE_D); c.lineTo(PX+g*330,1090); c.stroke(); }
    /* deux spots au plafond */ for(const x of [PX-260,PX+260]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-30,0,60,46,8); c.fill(); c.save(); c.globalAlpha=.16; c.fillStyle='#fff3bf'; c.beginPath(); c.moveTo(x-24,46); c.lineTo(x+24,46); c.lineTo(PX+(x-PX)*.2+160,1000); c.lineTo(PX+(x-PX)*.2-160,1000); c.closePath(); c.fill(); c.restore(); } },true);
  /* le chemin de Ti Margo sur le tapis : du fond (petit) jusque devant (grand) */
  const D0={x:PX,sol:640,ech:105}, D1={x:PX,sol:1010,ech:205}, TD0=tFinQ+.2, TD1=tFinQ+3.0;
  const defileTM=T=>{ const u=passe(T,TD0,TD1); return {x:PX,sol:mel(D0.sol,D1.sol,u),ech:mel(D0.ech,D1.ech,u),ry:0}; };
  function defile(c,T){ DEFILE(c); mannequinIV(c,1620,BASE_D+430,0); nourIV(c,T,330,SOL,{pose:T>=f?'salut':T>=tComp-.3&&T<ap?'bravo':'repos'}); }

  /* ---------- l'écharpe verte AUTOUR du cou de Ti Margo (toile de devant) ; bob = de combien il monte en marchant ---------- */
  function echarpeTM(c,pl,bob=0){ const e=pl.ech, cx=pl.x+(pl.cou||0)*e, cy=pl.sol-2.17*e-bob*e*.9, [f,b]=ECH.verte; c.save(); c.lineJoin='round'; c.lineCap='round';
    /* le tour du cou */ c.fillStyle=f; c.strokeStyle=b; c.lineWidth=Math.max(3,e*.025);
    c.beginPath(); c.moveTo(cx-e*.34,cy-e*.08); c.quadraticCurveTo(cx,cy+e*.12,cx+e*.34,cy-e*.08); c.lineTo(cx+e*.32,cy+e*.12); c.quadraticCurveTo(cx,cy+e*.36,cx-e*.32,cy+e*.12); c.closePath(); c.fill(); c.stroke();
    /* le pan qui pend devant, avec grand, petit, petit */ const x0=cx+e*.06, y0=cy+e*.14, w=e*.26, L=e*1.02;
    c.fillStyle=f; c.beginPath(); c.roundRect(x0,y0,w,L,e*.04); c.fill(); c.stroke();
    c.strokeStyle=b; c.lineWidth=Math.max(2,e*.018); for(let k=0;k<6;k++){ const u=x0+w*(k+.5)/6; c.beginPath(); c.moveTo(u,y0+L); c.lineTo(u,y0+L+e*.12); c.stroke(); }
    for(const [v,r] of [[.2,.1],[.52,.052],[.76,.052]]) disqueIV(c,x0+w/2,y0+L*v,r*e);
    c.restore(); }

  /* ---------- 05 : trois panneaux, un par idée ---------- */
  const P5=j=>[620,46+j*334,1250,318];   /* le grand cadre et les panneaux à 30 px des bords */
  const FOND5=decorGF(c=>{ murIV(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(600,30,1290,1020,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#fffdf8'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.restore(); c.strokeStyle='#8a5a33'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); } },true);
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tChoiA-.1,tDecA-.2),lumGF(T,tDecA-.1,tRecA-.2),lumGF(T,tRecA-.1)];
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), yc=y+h/2; if(vifs[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*vifs[j]; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      if(j===0){ c.save(); c.translate(x+w/2,yc+100); c.scale(1.7,1.7); tamponIV(c,'etoile',-90,0,{l:vifs[0]*.6}); tamponIV(c,'coeur',90,0,{l:vifs[0]*.6}); c.restore(); }
      if(j===1){ for(let i=0;i<3;i++) dessinIV(c,KP[i],x+w/2+(i-1)*150,yc,64); cadreIV(c,x+w/2-235,yc-92,x+w/2+235,yc+92,lumGF(T,tDecA+.3,1e9,.4)*.85); }
      if(j===2){ const t0=tRecA+.1; for(let i=0;i<9;i++) dessinIV(c,KP[i],x+82+i*136,yc,48,{l:lumGF(T,t0+i*.13,t0+i*.13+.4,.1,.2)}); for(let g=0;g<3;g++) cadreIV(c,x+82+g*408-64,yc-72,x+82+g*408+272+64,yc+72,lumGF(T,t0+g*.39+.35,1e9,.35)*.85,24); } } }

  /* ---------- Ti Margo : toile DEVANT lui (la table, les tampons, l'écharpe) ---------- */
  const toileAV=document.createElement('canvas'); toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;'; document.body.append(toileAV); const av=toileAV.getContext('2d');
  const CACHE={x:-1500,sol:SOL,ech:200,ry:0}, APP={x:250,sol:1005,ech:150,ry:.12};
  const tableTM=T=>{ const mv=marcheTM(T); return {x:xTM(T),...TAB,ry:mv?(mv[3]<mv[2]?-.55:.55):-.05}; };
  const plein=T=>T>=f?{...D1,ry:0}:T>=ap?APP:T>=tFinQ?defileTM(T):T>=q1?CACHE:tableTM(T);
  /* il monte et descend un peu en marchant (comme marcher() dans personnage.js) */
  const bobTM=T=>T>=TD0&&T<TD1?Math.abs(Math.cos((T-TD0)*1.05*8.2))*.05-.03:0;
  function dessiner(T){ const c=K.fond; av.clearRect(0,0,LARGEUR,HAUTEUR); toileAV.style.display=window.MINI?'none':'block';
    if(T>=f||(T>=tFinQ&&T<ap)){ defile(c,T); echarpeTM(av,plein(T),bobTM(T)); }
    else if(T>=ap){ appris(c,T); echarpeTM(av,APP); }
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else atelier(c,T,av); }

  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) : le calcul de mainVersGF, pour l'autre bras */
  function mainGaucheIV(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }

  /* ---------- la carte : les mêmes rubans, les mêmes écharpes, écrits en SVG ---------- */
  const carteR=j=>{ const c=toileSvgIV(); rubanIV(c,RCOUL[j],-163,0,326,100,RKS[j],{mg:16,R:15.5,pin:false}); return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const carteE=j=>{ const c=toileSvgIV(); echarpeIV(c,ECOUL[j],-150,0,300,104,EKS[j],{pin:false,rg:23,rp:11.5}); return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:q2,choix:[0,1,2].map(j=>[carteR(j),cq1[j]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tFinQ,choix:[0,1,2].map(j=>[carteE(j),cq2[j]])})];
  /* la miniature : le tissu blanc, étoile, cœur, cœur, deux fois, et les deux tampons ; rien ne donne une réponse */
  const cm=toileSvgIV(); cm.fillStyle='#fffdf8'; cm.strokeStyle='#adb5bd'; cm.lineWidth=5; cm.beginPath(); cm.roundRect(30,250,940,250,14); cm.fill(); cm.stroke();
  KP.slice(0,6).forEach((k,i)=>dessinIV(cm,k,105+i*158,378,62)); cm.save(); cm.translate(330,215); cm.scale(1.45,1.45); tamponIV(cm,'etoile',0,0); cm.restore(); cm.save(); cm.translate(670,215); cm.scale(1.45,1.45); tamponIV(cm,'coeur',0,0); cm.restore();
  miniPaysageGS(outils,s2+5,`Invente ta règle${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreIV"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreIV)"><rect width="1000" height="560" fill="#fbe3ec"/>${cm.svg()}</g></svg></div>`);
  const J=jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
    geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false; if(T>=ap){ g.pouce(); return true; }
      if(T>=tFinQ){ if(T<TD1){ marcher((T-TD0)*1.05,P); P.md.set(.84,1.9,.25); P.mg.set(-.84,1.9,.25); return true; } g.fier(); P.tetY=-.2; return true; }
      if(T>=q1) return false;
      const pl=plein(T), mv=marcheTM(T); let pris=false;
      if(mv) marcher((T-mv[0])*1.1,P);
      if(T<WALK1&&T>=WALK0) return true;   /* il arrive en marchant, sans lever la main : la main du salut passait sur la robe du mannequin */
      const pd=mainTM(T,'d'), pg=mainTM(T,'g');
      if(!pd&&!pg&&!mv) return false;
      if(pd){ mainVersGF(P,pd[0],pd[1],pl,'poing'); pris=true; } else if(!mv) g.ouvre();
      if(pg){ mainGaucheIV(P,pg[0],pg[1],pl); pris=true; }
      if(pris&&T>=tPrisG-.45){ P.regX=.25; P.regY=0; } return true; }});
  return { clips,FIN,titre:'Les tissus de la styliste',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,jouer:J };
};
