/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 35 : « Les cibles du tir à l'arc » (notion « Les formes », micro gs_forme_nommer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-nommer-short.json.
   Tout le film en PLEIN ÉCRAN : un pré, trois grandes cibles sur pied ; Ti Margo a un arc et une flèche à ventouse.
   Question : « Je dois viser le triangle » ? A rouge, un triangle la tête en bas ; B bleue, un carré ; C jaune, un disque → A.
   Avant la réponse, l'arc est au repos et la flèche est collée au poteau : rien ne montre la cible. Au mot « Poc », elle se colle au milieu du triangle.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; 3 seulement quand la voix le dit.
   ============================================================ */
FILMS['forme-nommer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.14,'01-question':17.095,'01b-reponse':17.8,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tArc=m0("l'arc"), tMa=m0('Ma'), tVen=m0('ventouse'), tCol=m0('colle');
  const mq=m('01-question'), noms=['rouge','bleue','jaune'].map(w=>mq(w));
  const mr=m('01b-reponse'), tRou=mr('rouge'), t3=mr('trois'), tTri=mr('triangle'), tTete=mr('tête'), tLui=mr('lui'), tBle=mr('bleue'), tCar=mr('carré'), tJau=mr('jaune'), tDis=mr('disque'), tAtt=mr('Attention'), tPoc=mr('Poc'), tMil=mr('milieu');
  const finTitre=tMa-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- le pré (suffixe TA) ---------- */
  const HOR=690;
  const PRE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HOR); g.addColorStop(0,'#4db5f7'); g.addColorStop(1,'#d8f1ff'); c.fillStyle=g; c.fillRect(0,0,1080,HOR+60);
    c.fillStyle='#fff'; for(const [x,y,s] of [[860,130,.95],[262,118,.75]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#8fd18a'; c.beginPath(); c.moveTo(0,HOR+40); c.quadraticCurveTo(260,HOR-90,560,HOR+10); c.quadraticCurveTo(840,HOR-80,1080,HOR-10); c.lineTo(1080,HOR+120); c.lineTo(0,HOR+120); c.closePath(); c.fill();
    g=c.createLinearGradient(0,HOR,0,1920); g.addColorStop(0,'#a4dd74'); g.addColorStop(1,'#5cb03f'); c.fillStyle=g; c.beginPath(); c.moveTo(0,HOR+20); c.quadraticCurveTo(540,HOR-10,1080,HOR+24); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.strokeStyle='rgba(50,120,40,.4)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*173+40)%1080, y=HOR+70+(k*97)%1120, s=.6+(y-HOR)/1300; for(const d of [-9,0,9]){ c.beginPath(); c.moveTo(x+d*.5*s,y); c.quadraticCurveTo(x+d*s,y-12*s,x+d*1.5*s,y-24*s); c.stroke(); } }
    for(let k=0;k<26;k++){ const x=(k*241+70)%1080, y=HOR+110+(k*139)%1080, s=.55+(y-HOR)/1500; c.fillStyle=['#ffffff','#ffd6ec','#fff3a3'][k%3]; for(let j=0;j<6;j++){ c.beginPath(); c.arc(x+11*s*Math.cos(j*1.047),y+11*s*Math.sin(j*1.047),7.5*s,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,6.5*s,0,7); c.fill(); } },true);
  function vent(c,T){ c.save(); c.lineCap='round'; for(const [x,y,n,s] of [[1010,1840,8,1.2],[60,1850,8,1.3],[560,1880,7,1]]){ for(let k=0;k<n;k++){ const b=.18*Math.sin(T*2.2+k*.7+x), h=(80+(k*29)%50)*s, x0=x+(k-n/2)*13*s; c.strokeStyle=k%2?'#3f8f2f':'#6cbd45'; c.lineWidth=8*s; c.beginPath(); c.moveTo(x0,1925); c.quadraticCurveTo(x0,1925-h*.6,x0+h*(b+(k-n/2)*.05),1925-h); c.stroke(); } } c.restore();
    [[905,960,'#ff8fc0',0],[120,1000,'#ffd43b',2.4]].forEach(([x,y,k,p])=>{ const u=x+60*Math.sin(T*.6+p), v=y+26*Math.sin(T*1.3+p), a=Math.abs(Math.cos(T*8+p)); if(T>=q&&T<tCam) return; c.save(); c.translate(u,v); c.rotate(.2*Math.sin(T+p)); c.fillStyle=k; c.strokeStyle='#5c3317'; c.lineWidth=3; for(const g of [-1,1]){ c.save(); c.scale(g*(.35+.65*a),1); c.beginPath(); c.ellipse(20,-10,20,15,-.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(15,13,14,11,.5,0,7); c.fill(); c.stroke(); c.restore(); } c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,0,4,18,0,0,7); c.fill(); c.restore(); }); }

  /* ---------- les cibles : la forme pleine, le même petit cœur au milieu des trois, un pied en bois planté dans l'herbe ---------- */
  const EP=18, C=[['rouge',{type:'triangle',x:204,y:474,t:300,a:PI}],['bleu',{type:'carre',x:556,y:498,t:234,a:0}],['jaune',{type:'disque',x:896,y:498,t:262,a:0}]];
  const coeurC=(c)=>{ for(const [k,rr] of [['#ffffff',38],['#343a40',14]]){ c.fillStyle=k; c.beginPath(); c.arc(0,0,rr,0,7); c.fill(); } };
  const COEUR='<circle r="38" fill="#fff"/><circle r="14" fill="#343a40"/>';
  function pied(c,F){ const y=868, x=F.x; c.save(); c.fillStyle='rgba(30,70,20,.28)'; c.beginPath(); c.ellipse(x,y+4,130,17,0,0,7); c.fill(); c.lineCap='round'; const T=(a,b,d,e)=>{ for(const [k,w] of [['#5c3317',22],['#b9793f',13]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); } }; T(x,F.y,x,y-24); T(x-22,F.y,x-96,y); T(x+22,F.y,x+96,y); T(x-76,790,x+76,790); c.restore(); }
  const cible=(c,F,k,o={})=>formeGF(c,F,{coul:k,ep:EP,decor:coeurC,...o});

  /* ---------- la flèche à ventouse : (x, y) = le bout de la ventouse, a = la direction où elle va, s = l'échelle ; colle = la ventouse s'écrase ---------- */
  const LF=290;
  function flecheTA(c,x,y,a,s=1,colle=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; for(const [k,w] of [['#5c3317',17],['#e0a458',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(-26,0); c.lineTo(-LF+8,0); c.stroke(); }
    /* les plumes */ c.strokeStyle='#1b5fa8'; c.lineWidth=4; c.fillStyle='#74c0fc'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(-LF+70,g*6); c.lineTo(-LF+48,g*30); c.lineTo(-LF-8,g*30); c.lineTo(-LF+12,g*6); c.closePath(); c.fill(); c.stroke(); }
    /* la ventouse : une cloche de caoutchouc, plus large quand elle est collée */ const h=30+9*colle, p=36-14*colle; c.fillStyle='#ff922b'; c.strokeStyle='#8a3d00'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-h); c.quadraticCurveTo(-p*.55,-h*.75,-p,-10); c.lineTo(-p-14,-10); c.lineTo(-p-14,10); c.lineTo(-p,10); c.quadraticCurveTo(-p*.55,h*.75,0,h); c.quadraticCurveTo(-7,0,0,-h); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* « poc » : des petits traits autour du point collé */
  function pocTA(c,x,y,l,r0=62,a0=0){ if(l<=0||l>=1) return; c.save(); c.strokeStyle='#ffffff'; c.lineCap='round'; c.lineWidth=11*(1-l*.7); for(let k=0;k<8;k++){ const a=a0+k*PI/4, d=r0+34*l; c.beginPath(); c.moveTo(x+d*Math.cos(a),y+d*Math.sin(a)); c.lineTo(x+(d+26*(1-l*.4))*Math.cos(a),y+(d+26*(1-l*.4))*Math.sin(a)); c.stroke(); } c.restore(); }
  /* ---------- l'arc : (x, y) = la poignée, a = la direction de tir, s = l'échelle, tire = le recul de la corde ---------- */
  const RECUL=26;
  function arcTA(c,x,y,a,s=1,tire=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineCap='round'; const plie=tire*.13, bx=-54-plie, by=150-tire*.1; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(bx,-by); c.lineTo(-RECUL-28-tire,0); c.lineTo(bx,by); c.stroke();
    for(const [k,w] of [['#5c3317',24],['#c8793a',14]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(bx,-by); c.quadraticCurveTo(10,-by*.62,0,-20); c.lineTo(0,20); c.quadraticCurveTo(10,by*.62,bx,by); c.stroke(); } c.strokeStyle='#a61e2d'; c.lineWidth=22; c.lineCap='butt'; c.beginPath(); c.moveTo(0,-26); c.lineTo(0,26); c.stroke(); c.restore(); }
  /* le poteau où la flèche se colle */
  const POT=[1012,1066,1640];
  function poteau(c){ const [x,y0,y1]=POT; c.save(); c.fillStyle='rgba(30,70,20,.28)'; c.beginPath(); c.ellipse(x,y1,70,14,0,0,7); c.fill(); c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(x-34,y0,68,y1-y0,[26,26,8,8]); c.fill(); c.stroke(); c.strokeStyle='rgba(92,51,23,.5)'; c.lineWidth=4; for(const [dx,a,b] of [[-14,1300,1420],[10,1220,1330],[4,1470,1590]]){ c.beginPath(); c.moveTo(x+dx,a); c.quadraticCurveTo(x+dx+7,(a+b)/2,x+dx,b); c.stroke(); } c.restore(); }

  /* ---------- Ti Margo et ses mains ---------- */
  const GRAND={x:470,sol:1640,ech:215,ry:.02}, PETIT={x:222,sol:1660,ech:150,ry:.14}, TIR={x:690,sol:1760,ech:215,ry:-.1}, tCam=tAtt-.35;
  const MGA=[222,1190], MGQ=[78,1330], VX=POT[0]-34, VY=1156;      /* où ses mains tiennent l'arc ; où la flèche est collée au poteau */
  const A=C[0][1], POIG=[366,1282], VISE=Math.atan2(A.y-POIG[1],A.x-POIG[0]), RET=112, tT0=tAtt+.35, tT1=tAtt+1, tLache=tPoc-.36;
  const tir=T=>passe(T,tT0,tT1)*(T<tLache?1:Math.max(0,1-(T-tLache)/.07)), main2=t=>[POIG[0]-(RECUL+28+t)*Math.cos(VISE),POIG[1]-(RECUL+28+t)*Math.sin(VISE)];
  const recule=T=>86*(passe(T,tVen-.35,tVen+.05)-passe(T,tCol-.42,tCol-.02));      /* il décolle la flèche, montre la ventouse, la recolle */
  /* la main gauche de l'écran, sur l'arc : mainVersGF en miroir */
  function mainTA(P,px,py,{sol,ech},g){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=g, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; }
    const y=(Y+(HAUTEUR/2-py)/ech*k)/tl; if(g<0){ P.mg.set(mx,y,mz); P.cg.set(-.45+mx*.45,1.62,.2); } else { P.gesteD='poing'; P.md.set(mx,y,mz); P.cd.set(Math.max(.62,.45+mx*.45),1.62,.34); } }

  function dessiner(T){ const c=K.fond; PRE(c); vent(c,T); const enR=T>=r, grand=T>=tCam, colle=T>=tPoc, li=i=>enR?0:lumGF(T,noms[i],noms[i]+1.1);
    C.forEach(([,F])=>pied(c,F));
    const c3=enR?Math.max(lumGF(T,t3,tTri-.3),lumGF(T,tTri,tTete-.4),lumGF(T,tLui,tBle-.4),lumGF(T,tMil,1e9)):0, cc=enR?lumGF(T,tCar,tJau-.4):0, cd=enR?lumGF(T,tDis,tCam-.1):0, choc=colle?Math.max(0,1-(T-tPoc)/.6)*.05*Math.sin((T-tPoc)*30):0;
    const FA={...A,a:A.a+choc}; cible(c,FA,'rouge',{cotes:cotesGF(3,[0,1,2],T<f?c3:0),lueur:enR&&T<f?Math.max(lumGF(T,tRou,t3-.1),lumGF(T,tTete,tLui-.2)):li(0)});
    cible(c,C[1][1],'bleu',{cotes:cotesGF(4,[0,1,2,3],cc),lueur:enR?lumGF(T,tBle,tCar-.1):li(1)}); cible(c,C[2][1],'jaune',{tour:cd,lueur:enR?lumGF(T,tJau,tDis-.1):li(2)});
    /* « la tête en bas » : une petite lumière sur le sommet du bas */
    if(enR){ const l=lumGF(T,tTete,tLui-.2); if(l>.05){ const [x,y]=sommetsGF(FA)[0]; c.save(); c.shadowColor='#ff8800'; c.shadowBlur=30; c.fillStyle='#fff3bf'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.arc(x,y,20*l,0,7); c.fill(); c.stroke(); c.restore(); }
      if(T>=t3&&T<tTete-.4) bulleNbGS(c,FA.x,FA.y,3,{r:56,z:zoom(T,t3,.3)}); }
    if(T>=q&&T<f) K.pastilles(c,T,0,C.map(v=>v[1]),{dirs:[-2,-2.1,-2.3],ep:EP});
    if(!grand){ poteau(c); const tient=T<q, x=VX-(tient?recule(T):0), s=tient?1-Math.min(1,recule(T)/12):1; flecheTA(c,x,VY,0,1,s); if(tient) pocTA(c,VX,VY,(T-tCol)/.5,54);
      if(tient) arcTA(c,...MGA,PI,1,0); else arcTA(c,...MGQ,PI,.72,0); return; }
    poteau(c);
    /* le tir : l'arc vise, la corde recule, la flèche part tout droit et se colle au milieu du triangle */
    const t=tir(T), co=Math.cos(VISE), si=Math.sin(VISE), dep=[main2(0)[0]+LF*co,main2(0)[1]+LF*si], arcA=VISE;
    if(T<f) arcTA(c,...POIG,arcA,1,RET*t); else arcTA(c,...MGF,PI-.5,1,0);
    if(T<tLache+.0) flecheTA(c,dep[0]-RET*t*co,dep[1]-RET*t*si,VISE,1,0); else { const u=Math.min(1,(T-tLache)/(tPoc-tLache)), vib=colle?.09*Math.exp(-(T-tPoc)*3.2)*Math.sin((T-tPoc)*34):0; flecheTA(c,mel(dep[0]-RET*co,A.x,u),mel(dep[1]-RET*si,A.y,u),VISE+vib,mel(1,.72,u),colle?1:0); if(colle) pocTA(c,A.x,A.y,(T-tPoc)/.55,58,.4); } }
  const MGF=[518,1360];

  const svg=([k,F])=>choixSvgGF(F,{coul:k,ep:EP,decor:COEUR},{w:330,h:186,k:.62});
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:tCam,choix:C.map((v,i)=>[svg(v),noms[i]])});
  /* la miniature : les trois cibles */
  const mc=(F,k)=>`<g stroke-linecap="round" fill="none">${[['#5c3317',20],['#b9793f',11]].map(([b,w])=>`<path d="M${F.x-20} ${F.y} L${F.x-78} 500 M${F.x+20} ${F.y} L${F.x+78} 500 M${F.x} ${F.y} V478" stroke="${b}" stroke-width="${w}"/>`).join('')}</g>`+formeSvgGF(F,{coul:k,ep:16,decor:COEUR});
  miniShortGS(outils,q-.3,`Où est le${NBSP}triangle${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielTA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4db5f7"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient><clipPath id="cadreTA"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreTA)"><rect width="1000" height="560" fill="url(#cielTA)"/><path d="M0 400 Q500 360 1000 404 V560 H0 Z" fill="#7cc653"/>${mc({type:'carre',x:170,y:230,t:226,a:0},'bleu')}${mc({type:'triangle',x:506,y:196,t:312,a:PI},'rouge')}${mc({type:'disque',x:838,y:230,t:250},'jaune')}</g></svg>`);
  const plein=T=>T>=tCam?TIR:T>=q?PETIT:GRAND;
  return { clips,FIN,titre:"Les cibles du tir à l'arc",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
      geste:(P,T,g)=>{ if(T>=tCam){ if(T<tLache+.05) mainTA(P,...main2(RET*tir(T)),TIR,1); else g.fier(); mainTA(P,...POIG,TIR,-1); return true; }
        if(T>=q){ T<r?g.reflechit():g.fier(); mainTA(P,...MGQ,PETIT,-1); return true; }
        if(T<acc+1.4) g.salut(T-acc,1.4); else if(T<tMa-.3) g.ouvre(); else mainTA(P,VX-recule(T)-214,VY,GRAND,1); mainTA(P,...MGA,GRAND,-1); return true; }}) };
};
