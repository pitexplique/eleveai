/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 13 : « L'aire du carré » (aire_carre), ceinture verte, 25/12/2026.
   Voix : manim/voix/6e-aire-carre.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Mélanie, couturière de patchworks : de grandes couvertures faites de carrés de tissu ; son chat s'endort dessus.
   A = c × c = c² : le carré de 3 dm (3 × 3 = 9 dm²) ; le coussin de 0,5 m (0,5 × 0,5 = 0,25 m², un quart de m²) ;
   le côté et l'aire dans la même unité (cm → cm², m → m²).
   Q1 → C (2,5 × 2,5 = 6,25 m² ; A = 4 × c, le périmètre ; B = 2 × c) ; piège : c² = c × c, pas c × 2 (2,5² = 6,25, pas 5) ;
   Q2 → A (40 cm = 0,4 m ; 0,4 × 0,4 = 0,16 m² ; B = 4 × 0,4 = 1,6 m, le périmètre ; C oublie la virgule) ;
   défi : la couverture de 1,2 m, des carrés de 20 cm : 120 ÷ 20 = 6, 6 × 6 = 36 carrés ; 1,2 × 1,2 = 1,44 m².
   ⛔ Longueurs JUSTES (alVerifier) : 100 px/dm (formule), 360 px/m (coussin), 100 px/m (Q1), 5 px/cm (Q2),
   56 px/m (piège), 250 px/m (défi), 275 px/m (correction).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smC13.
   ============================================================ */
/* Mélanie, couturière : haut violet, tablier rose pâle, un mètre ruban autour du cou, des ciseaux à la main */
function smC13Melanie(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#8a3b12',coiffure:'queue',haut:'#9c36b5',bas:'#343a40',tablier:'#fff0f6',chaussures:'#5f3dc4',bras,T,
  tete:c=>{ c.lineCap='round'; for(const sx of [-1,1]){ c.strokeStyle='#fab005'; c.lineWidth=8; c.beginPath(); c.moveTo(sx*16,-250); c.quadraticCurveTo(sx*24,-215,sx*20,-168); c.stroke();
      c.strokeStyle='#5c3d00'; c.lineWidth=2; for(let k=0;k<5;k++){ const yy=-238+k*15, xx=sx*(18+Math.sin((yy+250)/82*Math.PI)*4); c.beginPath(); c.moveTo(xx-3,yy); c.lineTo(xx+3,yy); c.stroke(); } } },
  outil:(c,x,y)=>{ c.lineJoin='round'; c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=2.5;
    for(const sx of [-1,1]){ c.beginPath(); c.moveTo(x+sx*4,y+8); c.lineTo(x-sx*2,y+8); c.lineTo(x-sx*13,y+64); c.lineTo(x-sx*7,y+66); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#495057'; c.beginPath(); c.arc(x,y+18,3.5,0,7); c.fill();
    c.strokeStyle='#e03131'; c.lineWidth=5; for(const sx of [-1,1]){ c.beginPath(); c.arc(x+sx*9,y-3,8,0,7); c.stroke(); } }}); }
/* Un carré de tissu (coin x, y ; côté u) : couleur et motif selon n (uni, pois, rayures, fleurette), une couture en pointillé */
const SMC13_COUL=['#ff8787','#ffd43b','#74c0fc','#8ce99a','#da77f2','#ffa94d','#63e6be','#f783ac'];
function smC13Tissu(c,x,y,u,n=0,a=1,coul=null){ if(a<=0) return; c.save(); c.globalAlpha*=a; const co=coul||SMC13_COUL[n%8], m=(n*3+Math.floor(n/8))%4;
  c.fillStyle=co; c.fillRect(x,y,u,u); c.save(); c.beginPath(); c.rect(x,y,u,u); c.clip(); c.fillStyle='rgba(255,255,255,.55)'; c.strokeStyle='rgba(255,255,255,.5)';
  if(m===1){ const p=u/3; for(let i=0;i<3;i++) for(let j=0;j<3;j++){ c.beginPath(); c.arc(x+p*(i+.5),y+p*(j+.5),Math.max(1.5,u*.06),0,7); c.fill(); } }
  if(m===2){ c.lineWidth=Math.max(2,u*.07); for(let d=-u;d<u;d+=u/3){ c.beginPath(); c.moveTo(x+d,y+u); c.lineTo(x+d+u,y); c.stroke(); } }
  if(m===3){ const cx=x+u/2, cy=y+u/2, r=u*.13; for(let k=0;k<5;k++){ const t=k*2*Math.PI/5; c.beginPath(); c.arc(cx+Math.cos(t)*r*1.3,cy+Math.sin(t)*r*1.3,r,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(cx,cy,r*.8,0,7); c.fill(); }
  c.restore(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(1.5,u*.035); c.setLineDash([Math.max(3,u*.09),Math.max(3,u*.07)]);
  const e=Math.max(3,u*.09); c.strokeRect(x+e,y+e,u-2*e,u-2*e); c.setLineDash([]); c.strokeStyle='rgba(0,0,0,.28)'; c.lineWidth=1.5; c.strokeRect(x,y,u,u); c.restore(); }
/* Un patchwork de nc × nr carrés (coin x0, y0 ; côté u) ; chaque carré k paraît en fondu à quand(k) (null = déjà là) */
function smC13Patch(c,x0,y0,u,nc,nr,T=0,quand=null,dec=0){ for(let j=0;j<nr;j++) for(let i=0;i<nc;i++){ const k=j*nc+i, t=quand?quand(k):null;
  if(t!=null&&T<t) continue; smC13Tissu(c,x0+i*u,y0+j*u,u,(i+2*j+dec)%8+((i+j)%2?8:0),t!=null?alAp(T,t,.3):1); } }
/* Un chat roux endormi, roulé en boule, couché sur yBas ; la tête à gauche (dir 1) ; T le fait respirer */
/* Le chat en fondu SANS transparence pièce par pièce (sinon la queue et les pattes se voient à travers le corps) :
   on le dessine sur une toile à part, puis on la pose avec l'opacité voulue (comme smC13PoneyFondu du short) */
let smC13ToileChat=null;
function smC13ChatFondu(c,al,...args){ if(al<=0) return; if(al>=1){ smC13Chat(c,...args); return; }
  const W=c.canvas.width, H=c.canvas.height; if(!smC13ToileChat) smC13ToileChat=document.createElement('canvas');
  if(smC13ToileChat.width!==W||smC13ToileChat.height!==H){ smC13ToileChat.width=W; smC13ToileChat.height=H; }
  const o=smC13ToileChat.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.clearRect(0,0,W,H); o.setTransform(c.getTransform()); smC13Chat(o,...args);
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha*=al; c.drawImage(smC13ToileChat,0,0); c.restore(); }

function smC13Chat(c,x,yBas,s=1,T=0,dir=1){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const G='#f59f00', B='#7c4a03', b=1+.03*Math.sin(T*2);
  c.strokeStyle=B; c.lineWidth=17; c.beginPath(); c.moveTo(62,-16); c.quadraticCurveTo(44,4,-26,-6); c.stroke(); c.strokeStyle=G; c.lineWidth=10; c.stroke();
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(10,-34*b,66,34*b,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(124,74,3,.55)'; c.lineWidth=5; for(const px of [0,22,44]){ c.beginPath(); c.moveTo(px,-66*b+2); c.quadraticCurveTo(px+8,-52*b,px+2,-40*b); c.stroke(); }
  c.strokeStyle=B; c.lineWidth=4; c.fillStyle=G;
  for(const [a,t,b2] of [[[-70,-48],[-72,-76],[-54,-60]],[[-44,-62],[-30,-80],[-28,-54]]]){ c.beginPath(); c.moveTo(...a); c.lineTo(...t); c.lineTo(...b2); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(-48,-36,27,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(-66,-54); c.lineTo(-68,-68); c.lineTo(-57,-58); c.closePath(); c.fill();
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(-48,-25,12,8,0,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-52,-31); c.lineTo(-44,-31); c.lineTo(-48,-26); c.closePath(); c.fill();
  c.strokeStyle=B; c.lineWidth=3; for(const ex of [-59,-38]){ c.beginPath(); c.arc(ex,-41,6,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle=G; c.strokeStyle=B; c.beginPath(); c.ellipse(-22,-6,15,7,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Les « z » du sommeil, au-dessus de (x, y) : ils battent doucement, sans s'envoler */
function smC13Zzz(c,x,y,T,a=1){ if(a<=0) return; c.save(); c.globalAlpha=a; for(let k=0;k<3;k++){ const p=.75+.25*Math.sin(T*2.4-k*.9);
  c.globalAlpha=a*p; ecrire(c,'z',x+k*22,y-k*24,22+k*7,'#e9ecef'); } c.restore(); }
/* Un texte « base » suivi d'un petit 2 en haut (c², 2,5²) centré en (x, y) ; z2 = la taille du 2 (0 → caché, pop > 1) */
function smC13Carre(c,base,x,y,taille,coul,z2=1,coul2=null){ c.font=`800 ${taille}px "Segoe UI"`; const wb=c.measureText(base).width; c.font=`800 ${taille*.6}px "Segoe UI"`;
  const w2=c.measureText('2').width, x0=x-(wb+w2*1.1)/2; ecrire(c,base,x0+wb/2,y,taille,coul);
  if(z2>0) ecrire(c,'2',x0+wb+w2*.6,y-taille*.36,taille*.6*Math.min(1.3,z2),coul2||coul); return wb+w2*1.1; }
/* Le contour d'un carré tracé de u = 0 à 1 (le tour, le périmètre) */
function smC13Tour(c,x,y,a,u,coul=TOUR,lw=10){ if(u<=0) return; u=Math.min(1,u); const P=[[x,y],[x+a,y],[x+a,y+a],[x,y+a],[x,y]]; let reste=4*a*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y);
  for(let k=1;k<5&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], v=Math.min(1,reste/a); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=a; } c.stroke(); c.restore(); }
/* Une épingle à tête ronde (le patchwork est épinglé au mur de travail) */
function smC13Epingle(c,x,y){ c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+9,y+9); c.stroke(); c.fillStyle='#fa5252'; c.strokeStyle='#862e2e'; c.lineWidth=2; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); c.stroke(); }

FILMS['aire-carre']=function(outils){
  const DUR={'00-garde':9.11,'01-situation':11.43,'02-formule':15.59,'03-decimal':15.15,'04-unite':9.85,'05-question':18.665,'05b-reponse':14.625,
    '06-piege':12.035,'07-question':19.735,'07b-reponse':22.82,'08-defi':18.68,'08b-correction':22.255,'09-finale':12.585,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, N='\u00a0', SF='rgba(0,0,0,0)';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kDm=100, kCo=360, kQ1=100, kQ2=5, kPi=56, kD=250, kC=275;
  alVerifier(kDm,[[300,3,'carré 3 dm'],[100,1,'petit carré 1 dm']],'mélanie formule'); alVerifier(kCo,[[180,.5,'coussin 0,5 m'],[360,1,'1 m']],'mélanie coussin');
  alVerifier(kQ1,[[250,2.5,'couverture 2,5 m']],'mélanie Q1'); alVerifier(kQ2,[[200,40,'tissu 40 cm']],'mélanie Q2'); alVerifier(kPi,[[140,2.5,'piège 2,5 m']],'mélanie piège');
  alVerifier(kD,[[300,1.2,'défi 1,2 m'],[50,.2,'carré 20 cm']],'mélanie défi'); alVerifier(kC,[[330,1.2,'corr 1,2 m'],[55,.2,'corr 20 cm']],'mélanie correction');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'L’aire du carré', ceinture:3,
    mini:'Une couverture<br>carrée de 2,5\u00a0m\u00a0:<br>quelle aire\u00a0?', tMini:S=>S.e2+3,
    questions:[
      { choix:['10'+N+'m²','5'+N+'m²','6,25'+N+'m²'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Une couverture carrée'),d('mesure 2,5 m de côté.'),d('Quelle est son aire ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('2,5 × 2,5 = 6,25 m².',r(2),r(3),r(4),r(5),r(5),r(6))]; } },
      { choix:['0,16'+N+'m²','1,6'+N+'m²','16'+N+'m²'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Un carré de tissu mesure'),d('40 centimètres de côté.'),d('Quelle est son aire,'),d('en m² ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('40 cm = 0,4 m ;',r(7),r(8),r(9),r(10),r(11),r(11)),ph('0,4 × 0,4 = 0,16 m².',r(13),r(14),r(15),r(16),r(16),r(17))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6 et 7) : les cartes de la garde et de « Ce que tu as appris » décalées, la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':'';
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(5),'l’aire du carré']],T,528,180,50,TOUR);
        rsLigne(c,T,[{s:'A',t:kf(8)},{s:'=',t:kf(9)},{s:'c',t:kf(10)},{s:'×',t:kf(11)},{s:'c',t:kf(12)}],528,280,70,OK);
        if(T>=kf(13)) smC13Carre(c,'A = c',528,390,70,OK,T>=kf(14)?zz(T,kf(14)):0,JA);
        alProg(c,[[kf(17),'d’abord le côté'],[kf(23),'d’abord le côté dans la bonne unité']],T,528,500,48,JA);
        alProg(c,[[kf(25),'l’aire'],[kf(29),'l’aire en unités carrées : cm², m²']],T,528,600,48,AL_BLANC);
        return; }
      if(T>=S.co){ /* correction : 120 cm ; 120 ÷ 20 = 6 ; 6 × 6 = 36 carrés ; 1,2 × 1,2 = 1,44 m² ; le chat a pris sa place */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), u=.2*kC, a=1.2*kC, x0=90, y0=150;
        c.save(); c.strokeStyle='rgba(248,249,250,.8)'; c.lineWidth=4; c.setLineDash([12,9]); c.strokeRect(x0,y0,a,a); c.restore();
        smC13Patch(c,x0,y0,u,6,6,T,k=>k<6?kc(9)+(kc(13)-kc(9))*k/6:kc(15)+(kc(19)-kc(15))*(k-6)/30);
        alProg(c,[[kc(1),'1,2 m'],[kc(4),'1,2 m = 120 cm']],T,x0+a/2,y0+a+48,44,JA);
        rsLigne(c,T,[{s:'120',t:kc(9)},{s:'÷',t:kc(10)},{s:'20',t:kc(12)},{s:'=',t:kc(13)},{s:'6 carrés',t:kc(13),coul:JA}],770,210,54);
        rsLigne(c,T,[{s:'6',t:kc(15)},{s:'×',t:kc(17)},{s:'6',t:kc(18)},{s:'=',t:kc(19)},{s:'36 carrés',t:kc(19),coul:JA}],770,320,54);
        rsLigne(c,T,[{s:'1,2',t:kc(22)},{s:'×',t:kc(23)},{s:'1,2',t:kc(24)},{s:'=',t:kc(25)},{s:'1,44 m²',t:kc(25),coul:OK}],770,440,60);
        if(T>=kc(30)){ const al=ap(T,kc(30),.5); smC13ChatFondu(c,al,x0+a-86,y0+a-14,.78,T); }
        return; }
      if(T>=S.de){ /* le défi : la couverture de 1,2 m, épinglée au mur de travail ; des carrés de 20 cm */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), a=1.2*kD, u=.2*kD, x0=300, y0=190;
        c.fillStyle='#8a5a2b'; c.fillRect(-90,540,1230,16); smC13Melanie(c,130,540,.95,T,T>=kd(12)&&T<kd(23)?'montre':'bas');
        if(T>=kd(4)){ const al=ap(T,kd(4),.5); c.save(); c.globalAlpha=al; c.fillStyle='rgba(255,240,246,.16)'; c.fillRect(x0,y0,a,a); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y0,a,a);
          for(const [px,py] of [[x0+8,y0+8],[x0+a-8,y0+8],[x0+8,y0+a-8],[x0+a-8,y0+a-8]]) smC13Epingle(c,px,py); c.restore(); }
        if(T>=kd(8)) etiqCraie(c,'1,2 m',x0+a/2,y0-44,44*zz(T,kd(8)),JA,SF);
        if(T>=kd(17)){ smC13Tissu(c,835,250,u,2,ap(T,kd(17),.4)); }
        if(T>=kd(19)) etiqCraie(c,'20 cm',860,212,40*zz(T,kd(19)),JA,SF);
        if(T>=kd(26)) etiqCraie(c,'carrés : ?',860,380,46*zz(T,kd(26)),AL_BLANC);
        if(T>=kd(32)) etiqCraie(c,'aire : ? m²',860,460,46*zz(T,kd(32)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : le carré de tissu de 40 cm ; réponse : 0,4 m, 0,4 × 0,4 = 0,16 m² */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), a=40*kQ2, x0=200, y0=150, enRep=T>=S.r2;
        if(T>=kq(4)){ c.save(); c.globalAlpha=ap(T,kq(4),.5); smC13Tissu(c,x0,y0,a,3,1,'#74c0fc'); c.restore(); }
        if(T>=kq(6)) etiqCraie(c,'40 cm',x0+a/2,y0-56,44*zz(T,kq(6)),JA,SF);
        if(!enRep){ smC13Melanie(c,-6,700,.62,T,'bas');
          alProg(c,[[kq(13),'aire : ?'],[kq(16),'aire : ? m²']],T,300,410,44,AL_BLANC);
          return; }
        smC13Tour(c,x0-8,y0-8,a+16,ap(T,kr(26),1),TOUR,9);
        if(T>=kr(26)) etiqCraie(c,'le tour : le périmètre',x0+a/2,405,34*zz(T,kr(26)),TOUR,SF);
        rsLigne(c,T,[{s:'40 cm',t:kr(7)},{s:'=',t:kr(9)},{s:'0,4 m',t:kr(10),coul:JA}],256,470,42);
        rsLigne(c,T,[{s:'0,4',t:kr(13)},{s:'×',t:kr(14)},{s:'0,4',t:kr(15)},{s:'=',t:kr(16)},{s:'0,16 m²',t:kr(16),coul:OK}],256,535,42);
        rsLigne(c,T,[{s:'B :',t:kr(19),coul:RO},{s:'4',t:kr(21),coul:RO},{s:'×',t:kr(22),coul:RO},{s:'0,4',t:kr(23),coul:RO},{s:'=',t:kr(24),coul:RO},{s:'1,6 m ✗',t:kr(27),coul:RO}],256,598,34);
        rsLigne(c,T,[{s:'C :',t:kr(29),coul:RO},{s:'oublie la virgule ✗',t:kr(30),coul:RO}],256,655,34);
        return; }
      if(T>=S.pi){ /* le piège : c² = c × c, pas c × 2 ; 2,5² = 6,25, pas 5 */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), xg=290, xd=780;
        if(T>=kp(3)) smC13Carre(c,'c',xg,200,90,AL_BLANC,T>=kp(5)?zz(T,kp(5)):0,JA);
        rsLigne(c,T,[{s:'=',t:kp(6),coul:OK},{s:'c',t:kp(7),coul:OK},{s:'×',t:kp(8),coul:OK},{s:'c',t:kp(9),coul:OK},{s:'✓',t:kp(9),coul:OK}],xg,315,62);
        rsLigne(c,T,[{s:'pas',t:kp(10),coul:RO},{s:'c',t:kp(11),coul:RO},{s:'×',t:kp(12),coul:RO},{s:'2',t:kp(13),coul:RO},{s:'✗',t:kp(13),coul:RO}],xg,420,56);
        if(T>=kp(14)) smC13Carre(c,'2,5',xd,200,90,AL_BLANC,T>=kp(16)?zz(T,kp(16)):0,JA);
        rsLigne(c,T,[{s:'=',t:kp(21),coul:OK},{s:'6,25',t:kp(22),coul:OK},{s:'✓',t:kp(22),coul:OK}],xd,315,62);
        rsLigne(c,T,[{s:'pas',t:kp(19),coul:RO},{s:'5',t:kp(20),coul:RO},{s:'✗',t:kp(20),coul:RO}],xd,420,56);
        /* en bas : le carré de côté c, puis la couverture de 2,5 m (6,25 m²) */
        if(T>=kp(7)){ const al=ap(T,kp(7),.5), s=130, x=xg-s/2, y=528; c.save(); c.globalAlpha=al; smC13Tissu(c,x,y,s,4); c.restore();
          etiqCraie(c,'c',xg,y-36,40*zz(T,kp(7)),TOUR,SF); etiqCraie(c,'c',x-32,y+s/2,40*zz(T,kp(9)),TOUR,SF); }
        if(T>=kp(14)){ const al=ap(T,kp(14),.5), s=2.5*kPi, x=xd-s/2, y=528; c.save(); c.globalAlpha=al; smC13Patch(c,x,y,s/4,4,4,T); c.restore();
          etiqCraie(c,'2,5 m',xd,y-38,38*zz(T,kp(14)),JA,SF);
          if(T>=kp(22)) etiqCraie(c,'6,25 m²',xd+s/2+112,y+s/2,40*zz(T,kp(22)),OK,SF); }
        return; }
      if(T>=S.q1){ /* question 1 : la couverture de 2,5 m ; réponse : 2,5 × 2,5 = 6,25 m² ; A = le tour, B = 2 côtés */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), a=2.5*kQ1, x0=190, y0=150, enRep=T>=S.r1;
        if(T>=kq(2)){ c.save(); c.globalAlpha=ap(T,kq(2),.5); smC13Patch(c,x0,y0,a/4,4,4,T,null,3); c.restore(); }
        if(T>=kq(5)) etiqCraie(c,'2,5 m',x0+a/2,y0-58,44*zz(T,kq(5)),JA,SF);
        if(!enRep){ smC13Melanie(c,-6,700,.62,T,'bas');
          if(T>=kq(12)) etiqCraie(c,'aire : ? m²',310,462,44*zz(T,kq(12)),AL_BLANC);
          return; }
        smC13Tour(c,x0-8,y0-8,a+16,ap(T,kr(16),1),TOUR,9);
        rsLigne(c,T,[{s:'2,5',t:kr(2)},{s:'×',t:kr(3)},{s:'2,5',t:kr(4)},{s:'=',t:kr(5)},{s:'6,25 m²',t:kr(5),coul:OK}],256,458,44);
        rsLigne(c,T,[{s:'A :',t:kr(8),coul:RO},{s:'4',t:kr(10),coul:RO},{s:'×',t:kr(11),coul:RO},{s:'2,5',t:kr(13),coul:RO},{s:'=',t:kr(17),coul:RO},{s:'10 m ✗',t:kr(17),coul:RO}],256,524,36);
        if(T>=kr(16)) etiqCraie(c,'le tour : le périmètre',256,582,34*zz(T,kr(16)),TOUR,SF);
        rsLigne(c,T,[{s:'B :',t:kr(19),coul:RO},{s:'2',t:kr(21),coul:RO},{s:'×',t:kr(22),coul:RO},{s:'2,5 ✗',t:kr(24),coul:RO}],256,642,36);
        return; }
      if(T>=S.e3){ /* le côté et l'aire vont ensemble : cm → cm², m → m² */
        const ku=i=>K('04-unite',i), xg=330, xd=775;
        if(T>=ku(5)) etiqCraie(c,'le côté et l’aire vont ensemble',528,70,46*zz(T,ku(5)),AL_BLANC);
        if(T>=ku(1)) etiqCraie(c,'côté',xg,180,54*zz(T,ku(1)),JA,SF);
        if(T>=ku(3)) etiqCraie(c,'aire',xd,180,54*zz(T,ku(3)),OK,SF);
        if(T>=ku(1)){ c.save(); c.globalAlpha=ap(T,ku(1),.5)*.6; c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(160,228); c.lineTo(930,228); c.stroke(); c.restore(); }
        const fleche=(y,t)=>{ if(T<t) return; const u=ap(T,t,.4); c.strokeStyle=AL_BLANC; c.fillStyle=AL_BLANC; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(462,y); c.lineTo(462+(138*u),y); c.stroke();
          if(u>=1){ c.beginPath(); c.moveTo(612,y); c.lineTo(592,y-13); c.lineTo(592,y+13); c.closePath(); c.fill(); } };
        if(T>=ku(8)) etiqCraie(c,'en cm',xg,330,60*zz(T,ku(8)),JA,SF);
        fleche(330,ku(9)); if(T>=ku(11)) etiqCraie(c,'en cm²',xd,330,60*zz(T,ku(11)),OK,SF);
        if(T>=ku(15)) etiqCraie(c,'en m',xg,480,60*zz(T,ku(15)),JA,SF);
        fleche(480,ku(16)); if(T>=ku(18)) etiqCraie(c,'en m²',xd,480,60*zz(T,ku(18)),OK,SF);
        /* le chat dort en bas, sur un coupon de tissu */
        { const al=ap(T,S.e3,.5); c.save(); c.globalAlpha=al; c.fillStyle='#8a5a2b'; c.fillRect(-90,690,1230,14);
          [['#ffa94d',0],['#74c0fc',1],['#f783ac',2]].forEach(([co,k])=>{ c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=2; c.beginPath(); c.roundRect(810+k*6,668-k*16,200-k*12,18,6); c.fill(); c.stroke(); });
          c.restore(); smC13ChatFondu(c,al,915,636,.8,T,-1); smC13Zzz(c,985,545,T,al); }
        return; }
      if(T>=S.e2){ /* avec une virgule : le coussin de 0,5 m ; 0,5 × 0,5 = 0,25 m² ; un quart de mètre carré */
        const kd=i=>K('03-decimal',i), s=.5*kCo, A1=kCo, x0=130, y0=200;
        if(T>=kd(2)) etiqCraie(c,'avec une virgule',528,70,50*zz(T,kd(2)),AL_BLANC);
        if(T>=kd(21)){ const al=ap(T,kd(21),.5); c.save(); c.globalAlpha=al; c.strokeStyle='rgba(248,249,250,.85)'; c.lineWidth=4; c.setLineDash([12,9]); c.strokeRect(x0,y0,A1,A1);
          c.beginPath(); c.moveTo(x0+s,y0+s); c.lineTo(x0+s,y0+A1); c.moveTo(x0+s,y0+s); c.lineTo(x0+A1,y0+s); c.stroke(); c.restore(); }
        if(T>=kd(24)) etiqCraie(c,'1'+N+'m²',x0+A1/2,y0+A1+40,46*zz(T,kd(24)),AL_BLANC,SF);
        if(T>=kd(6)){ const al=ap(T,kd(6),.5); c.save(); c.globalAlpha=al; c.save(); c.beginPath(); c.roundRect(x0,y0,s,s,16); c.clip(); smC13Patch(c,x0,y0,s/3,3,3,T,null,5); c.restore();
          c.strokeStyle='#e64980'; c.lineWidth=6; c.beginPath(); c.roundRect(x0+3,y0+3,s-6,s-6,14); c.stroke();
          c.fillStyle='#fff0f6'; c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.arc(x0+s/2,y0+s/2,10,0,7); c.fill(); c.stroke(); c.restore(); }
        if(T>=kd(9)) etiqCraie(c,'0,5 m',x0+s/2,y0-42,44*zz(T,kd(9)),JA,SF);
        if(T>=kd(12)) etiqCraie(c,'0,5 m',x0+s+89,y0+s/2,40*zz(T,kd(12)),JA,SF);
        rsLigne(c,T,[{s:'0,5',t:kd(13)},{s:'×',t:kd(14)},{s:'0,5',t:kd(15)},{s:'=',t:kd(16)},{s:'0,25 m²',t:kd(16),coul:OK}],800,280,54);
        if(T>=kd(21)) etiqCraie(c,'un quart de m²',800,410,54*zz(T,kd(21)),JA,SF);
        return; }
      if(T>=S.e1){ /* la formule : 3 dm de côté, 3 rangées de 3 ; 3 × 3 = 9 dm² ; A = c × c ; A = c² */
        const kf=i=>K('02-formule',i), u=kDm, a=3*kDm, x0=150, y0=170;
        if(T>=kf(1)){ c.save(); c.globalAlpha=ap(T,kf(1),.5); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y0,a,a); c.restore(); }
        smC13Patch(c,x0,y0,u,3,3,T,k=>kf(7)+(kf(12)-kf(7))*k/9,1);
        if(T>=kf(3)) etiqCraie(c,'3 dm',x0+a/2,y0-44,44*zz(T,kf(3)),JA,SF);
        if(T>=kf(6)) etiqCraie(c,'3 dm',x0-74,y0+a/2,44*zz(T,kf(6)),JA,SF);
        rsLigne(c,T,[{s:'3',t:kf(13)},{s:'×',t:kf(14)},{s:'3',t:kf(15)},{s:'=',t:kf(16)},{s:'9 dm²',t:kf(16),coul:JA}],780,230,60);
        if(T>=kf(19)){ const z=zz(T,kf(19)); c.font=`800 ${72*z}px "Segoe UI"`; const w=c.measureText('A = c × c').width+50; c.strokeStyle=OK; c.lineWidth=5; c.strokeRect(780-w/2,365-46*z,w,92*z); }
        rsLigne(c,T,[{s:'A',t:kf(19),coul:OK},{s:'=',t:kf(20),coul:OK},{s:'c',t:kf(21),coul:OK},{s:'×',t:kf(22),coul:OK},{s:'c',t:kf(23),coul:OK}],780,365,70);
        if(T>=kf(27)) smC13Carre(c,'A = c',780,500,70,OK,T>=kf(31)?zz(T,kf(31)):0,JA);
        if(T>=kf(34)) etiqCraie(c,'c au carré',780,610,48*zz(T,kf(34)),JA,SF);
        return; }
      if(T>=S.sit-.35){ /* Mélanie, couturière de patchworks ; une grande couverture de carrés de tissu ; le chat s'endort dessus */
        const ks=i=>K('01-situation',i), xa=400, xb=960, yT=400, u=70;
        c.fillStyle='#8a5a2b'; c.fillRect(-90,690,1230,14);
        smC13Melanie(c,110,690,1.25,T,T>=ks(3)&&T<ks(10)?'montre':'bas');
        if(T>=ks(7)) etiqCraie(c,'couturière de patchworks',528,60,50*zz(T,ks(7)),JA);
        if(T>=ks(10)){ const al=ap(T,ks(10),.4); c.save(); c.globalAlpha=al; rsBois(c,xa+12,yT,20,290,{coul:'#a0522d',veines:false}); rsBois(c,xb-32,yT,20,290,{coul:'#a0522d',veines:false});
          rsBois(c,xa-14,yT-14,xb-xa+28,16,{coul:'#b07a45',veines:false}); c.restore(); }
        smC13Patch(c,xa,yT+2,u,8,3,T,k=>ks(10)+(ks(15)-ks(10))*k/24);
        if(T>=ks(13)) etiqCraie(c,'des carrés de tissu',680,170,44*zz(T,ks(13)),AL_BLANC);
        if(T>=ks(18)){ const al=ap(T,ks(18),.5); smC13ChatFondu(c,al,800,yT-12,1,T); }
        if(T>=ks(19)) smC13Zzz(c,680,290,T,ap(T,ks(19),.5));
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A et B) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
