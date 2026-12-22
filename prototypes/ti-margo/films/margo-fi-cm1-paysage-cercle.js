/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 95 : « Les tambours de la fabricante de tambours » (micro figure_cercle), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-cercle-paysage.json.
   Zoé, fabricante de tambours (tablier de cuir, foulard), tend une peau sur un grand tambour ; un petit chien frappe le rythme avec sa queue.
   Leçons sur un tambour vu du dessus (rayon 230 px) : cercle = le bord, disque = la peau ; centre O ; rayon ; diamètre = 2 rayons (deux couleurs bout à bout).
   Q1 : segment de O à M sur le bord → A (rayon). Q2 : rayon 20 cm dessiné à 7,5 px par cm (150 px) ; diamètre = 300 px → B (40 cm).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi95P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi95P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisFi95P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const easeFi95P=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
/* Un SEGMENT de A vers B tracé au fil de u */
function segFi95P(c,A,B,{u=1,coul='#ffd43b',lw=10,dash=null}={}){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(dash) c.setLineDash(dash); c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u); c.stroke(); c.restore(); }
/* Un POINT nommé : le rond en P, la lettre posée à côté (dx, dy), jamais dessus */
function ptFi95P(c,P,nom,{z=1,dx=-34,dy=34,t=52,coul='#ffd43b',lueur=0}={}){ if(!(z>0)) return; halo_FA(c,P[0],P[1],30,lueur); c.fillStyle=coul; c.beginPath(); c.arc(P[0],P[1],9*Math.min(1.15,z),0,7); c.fill();
  if(nom) ecrire(c,nom,P[0]+dx,P[1]+dy,t*Math.min(1.1,z),coul); }
/* Le TAMBOUR vu du dessus : la peau (disque beige) si peau > 0, le bord orange (le cercle), les tirants autour */
function dessusFi95P(c,x,y,r,{peau=1,bord=1,lb=0,lp=0}={}){ if(peau>0){ c.save(); c.globalAlpha=Math.min(1,peau); c.fillStyle='#f3d9b1'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='rgba(138,90,43,.12)'; c.beginPath(); c.arc(x-r*.2,y-r*.2,r*.5,0,7); c.fill(); if(lp>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lp)})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.restore(); }
  c.save(); c.strokeStyle='#5c3612'; c.lineWidth=5; for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8)); c.lineTo(x+Math.cos(a)*(r+24),y+Math.sin(a)*(r+24)); c.stroke(); } c.restore();
  cercleFA(c,x,y,r,{trait:'#f76707',lw:12,u:bord,lueur:lb}); }
/* Un TAMBOUR debout, de face : (x, yBas), largeur w, hauteur h ; fût coloré, cordes en zigzag, peau en ellipse */
function tambourFi95P(c,x,yBas,w,h,coul,{coup=0}={}){ c.save(); const e=w*.18; c.fillStyle=coul; c.strokeStyle='#5c3612'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w/2,yBas); c.ellipse(x,yBas,w/2,e,0,Math.PI,0,true); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=8;i++){ const xx=x-w/2+i*w/8, yy=i%2?yBas-6:yBas-h+8; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
  c.fillStyle='#f3d9b1'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yBas-h,w/2,e*(1-coup*.15),0,0,7); c.fill(); c.stroke(); c.restore(); }
/* ZOÉ, fabricante de tambours : tablier de cuir, foulard orange, cheveux longs ; les mains tendent la peau */
function zoeFi95P(c,x,yBas,s,{brasD=null,brasG=null}={}){ persoFi95P(c,x,yBas,s,{haut:'#f06595',bas:'#343a40',tablier:'#8a5a2b',bottes:'#212529',peau:'#5c3a1e',cheveux:'#1a1008',coupe:'long',foulard:'#f76707',brasD,brasG}); }
/* LE PETIT CHIEN, assis, de profil (tête à gauche) : sa queue bat (q de −1 à 1) ; (x, yBas), s */
function chienFi95P(c,x,yBas,s,q=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const P='#d9a441', F='#8a5a2b';
  c.strokeStyle=P; c.lineWidth=12; c.beginPath(); c.moveTo(40,-30); c.quadraticCurveTo(80,-40+q*10,96,-70-q*24); c.stroke();
  c.fillStyle=P; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.ellipse(16,-40,44,34,-.3,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-26,-44,18,44,8); c.roundRect(-4,-40,18,40,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(36,-8,28,10,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(-24,-92,30,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-52,-84,20,13,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-70,-86,6,0,7); c.fill(); c.beginPath(); c.arc(-32,-100,5,0,7); c.fill();
  c.fillStyle=F; c.beginPath(); c.ellipse(-6,-104,12,26,.4,0,7); c.fill(); c.fillStyle='#e03131'; c.fillRect(-14,-66,30,8); c.restore(); }
/* L'ATELIER des tambours */
function atelierTFi95P(c,T){ c.fillStyle='#fff0d6'; c.fillRect(-140,-60,1340,860); c.fillStyle='#e8c99b'; for(let x=-120;x<1200;x+=180) c.fillRect(x,-60,90,620);
  c.fillStyle='#8a5a2b'; c.fillRect(-140,600,1340,200); c.fillStyle='#7a4a21'; for(let x=-120;x<1200;x+=120) c.fillRect(x,600,4,200);
  c.fillStyle='#8a5a2b'; c.fillRect(560,150,560,16); tambourFi95P(c,640,150,90,70,'#e03131'); tambourFi95P(c,760,150,120,90,'#1c7ed6'); tambourFi95P(c,900,150,100,80,'#2f9e44'); tambourFi95P(c,1030,150,110,100,'#fab005');
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.lineCap='round'; const b=(T*2.4)%1; if(b<.5) for(const a of [-.6,0,.6]){ c.beginPath(); c.arc(860,500,60+b*60,-Math.PI/2+a-.2,-Math.PI/2+a+.2); c.stroke(); } }

FILMS['cercle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.505, '01-cercle':8.34, '02-rayon':9.53, '03-diametre':7.75, '04-question':16.715, '04b-reponse':11.48, '05-question':17.935, '05b-reponse':11.94, '06-appris':10.54, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cercle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:42px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Zoé')-.08, tTa=m0('tambours'), tRo=m0('ronde'), tRd=m0('rond'), tPa=m0('parfait');
  const aBo=m1('bord'), aCe=m1('cercle'), aPe=m1('peau'), aDe=m1('dedans'), aDi=m1('disque');
  const bCe=m2('centre'), bO=m2('O'), bDu=m2('Du'), bBo=m2('bord'), bRa=m2('rayon'), bTo=m2('tous'), bLo=m2('longueur');
  const cBo=m3('bord'), cAu=m3("l'autre"), cCe=m3('centre'), cDi=m3('diamètre'), cDe=m3('deux'), cRa=m3('rayons'), cBb=m3('bout');
  const dSe=mq1('segment'), dCe=mq1('centre'), dBo=mq1('bord'), dCo=mq1('Comment');
  const eCe=mr1('centre'), eBo=mr1('bord'), eRa=mr1('rayon'), eDi=mr1('diamètre'), eBo2=mr1('bord',2), eAu=mr1("l'autre"), eCe2=mr1('centre',2), ePo=mr1('point'), eMi=mr1('milieu');
  const fRa=mq2('rayon'), fVi=mq2('vingt'), fCo=mq2('Combien'), fDi=mq2('diamètre');
  const gDi=mr2('diamètre'), gDe=mr2('deux'), gRa=mr2('rayons'), gD2=mr2('deux',2), gFo=mr2('fois'), gVi=mr2('vingt'), gQu=mr2('quarante'), gMo=mr2('moitié'), gEn=mr2("l'envers"), gDo=mr2('donne'), gR1=mr2('rayon');
  const tA1=mA('Le'), tA2=mA('Le',2), tA3=mA('Et'), tA4=mA('passant');
  /* le tambour des leçons */
  const X=520, Y=370, R=230, O=[X,Y];
  /* Q1 : centre (230, 300), rayon 170 ; M sur le bord, à 35° ; |OM| = 170 */
  const O1=[230,285], R1=150, M1=[230+150*Math.cos(35*Math.PI/180),285-150*Math.sin(35*Math.PI/180)];
  /* Q2 : 20 cm à 7,5 px par cm = 150 px ; centre (230, 300) */
  const O2=[230,300], RR=150;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisFi95P(c,T,1,-30,195,[`le rayon${NBSP}: du centre au bord`],tA1,{taille:60,coul:'#74c0fc'});
      apprisFi95P(c,T,2,-30,345,[`le diamètre${NBSP}: d’un bord à l’autre`],tA2,{taille:56});
      et(c,T,tA4,'en passant par le centre',560,440,50,VERT);
      apprisFi95P(c,T,3,-30,560,['diamètre = 2 rayons'],tA3,{taille:62,coul:'#ffd43b'}); }
    else if(T>=r2){ /* 2 × 20 = 40 */
      ligneTA(c,T,215,80,[['2',gD2,J],['×',gFo,J],['20',gVi,J],['=',gQu,J],[`40${NBSP}cm`,gQu,J]],84,{maxW:470});
      dessusFi95P(c,O2[0],O2[1],RR);
      segFi95P(c,[O2[0]-RR,O2[1]],O2,{coul:'#1c7ed6',lw:12,u:T>=gDe?1:0}); segFi95P(c,O2,[O2[0]+RR,O2[1]],{coul:'#e03131',lw:12});
      ptFi95P(c,O2,'O',{dx:-38,dy:40,coul:'#212529',t:44});
      coteFA(c,O2[0]-RR,O2[1],O2[0],O2[1],`20${NBSP}cm`,{dec:40,taille:40,vis:z3(T,gDe)}); coteFA(c,O2[0],O2[1],O2[0]+RR,O2[1],`20${NBSP}cm`,{dec:-40,taille:40});
      et(c,T,gQu,`diamètre${NBSP}: 40${NBSP}cm`,215,520,56,VERT,1);
      piegeTA(c,T,'A',-36,610,['la moitié : à l’envers'],(gMo)-.5,gMo,gEn+.3,{taille:50,maxW:470}); piegeTA(c,T,'C',-36,695,['ça, c’est le rayon'],(gR1)-.5,gR1,gR1+.6,{taille:50,maxW:470}); }
    else if(T>=q2){ /* rayon : 20 cm ; diamètre : ? */
      dessusFi95P(c,O2[0],O2[1],RR,{peau:Math.min(1,(T-q2)/.5),bord:(T-q2)/.8});
      if(T>=fDi) segFi95P(c,[O2[0]-RR,O2[1]],O2,{coul:'#ced4da',lw:6,dash:[14,12],u:(T-fDi)/.5});
      segFi95P(c,O2,[O2[0]+RR,O2[1]],{coul:'#e03131',lw:12,u:(T-fRa)/.5}); ptFi95P(c,O2,'O',{dx:0,dy:42,coul:'#212529',t:44,z:z3(T,fRa)});
      coteFA(c,O2[0],O2[1],O2[0]+RR,O2[1],`20${NBSP}cm`,{dec:40,taille:40,vis:z3(T,fVi)});
      et(c,T,fVi,`rayon${NBSP}: 20${NBSP}cm`,200,520,54,BLEU); et(c,T,fCo,`diamètre${NBSP}: ?`,200,625,56,ORANGE);
      zoeFi95P(c,468,715,.38); }
    else if(T>=r1){ /* du centre jusqu'au bord : un rayon */
      dessusFi95P(c,O1[0],O1[1],R1); const bl=T>=eCe&&T<eBo+.8?.5+.5*Math.sin((T-eCe)*12):0;
      if(T>=eDi&&T<ePo) segFi95P(c,[O1[0]-R1,O1[1]+0],[O1[0]+R1,O1[1]],{coul:'#ced4da',lw:6,dash:[14,12],u:(T-eBo2+.3)/.6});
      segFi95P(c,O1,M1,{coul:'#e03131',lw:12}); ptFi95P(c,O1,'O',{dx:-28,dy:40,coul:'#212529',lueur:T>=eCe&&T<eBo?bl:T>=eCe2&&T<eMi+.6?1:0}); ptFi95P(c,M1,'M',{dx:44,dy:-30,coul:'#ffd43b',lueur:T>=eBo&&T<eRa+.4?bl:0});
      et(c,T,eRa,'un rayon',215,525,58,VERT,1);
      piegeTA(c,T,'B',-36,610,['d’un bord à l’autre'],(eBo2)-.5,eBo2,eAu+.3,{taille:50,maxW:470}); piegeTA(c,T,'C',-36,695,['le centre est un point'],(ePo)-.5,ePo,eMi+.3,{taille:50,maxW:470}); }
    else if(T>=q1){ /* un segment du centre O jusqu'au bord, en M */
      dessusFi95P(c,O1[0],O1[1],R1,{peau:Math.min(1,(T-q1)/.5),bord:(T-q1)/.8});
      ptFi95P(c,O1,'O',{dx:-28,dy:40,coul:'#212529',z:z3(T,dCe)}); segFi95P(c,O1,M1,{coul:'#e03131',lw:12,u:(T-dCe)/(dBo-dCe)}); ptFi95P(c,M1,'M',{dx:44,dy:-30,coul:'#ffd43b',z:z3(T,dBo)});
      et(c,T,dCo,`ce segment${NBSP}: ?`,200,560,56,ORANGE); zoeFi95P(c,468,715,.38); }
    else if(T>=l3){ /* d'un bord à l'autre par le centre : le diamètre = 2 rayons */
      dessusFi95P(c,X,Y,R); const A=[X-R,Y], B=[X+R,Y], deux=T>=cDe;
      segFi95P(c,A,B,{coul:'#ffd43b',lw:12,u:(T-cBo)/(cCe-cBo)});
      if(deux){ segFi95P(c,A,O,{coul:'#1c7ed6',lw:14}); segFi95P(c,O,B,{coul:'#e03131',lw:14}); }
      ptFi95P(c,O,'O',{dx:-42,dy:44,coul:'#212529',lueur:T>=cCe&&T<cCe+1?1:0});
      if(deux){ et(c,T,cRa,'un rayon',X-R/2,Y-58,40,BLEU); et(c,T,cRa+.2,'un rayon',X+R/2,Y+58,40,RG); }
      et(c,T,cDi,'le diamètre',520,66,58,VERT,1); et(c,T,cBb,'diamètre = 2 rayons',520,664,48,ORANGE,1); }
    else if(T>=l2){ /* le centre O, un rayon, tous les rayons */
      dessusFi95P(c,X,Y,R); ptFi95P(c,O,'O',{dx:-46,dy:18,coul:'#212529',z:z3(T,bCe),lueur:T>=bCe&&T<bO+.8?1:0});
      if(T>=bTo) for(let i=1;i<8;i++){ const a=i*Math.PI/4; segFi95P(c,O,[X+R*Math.cos(a),Y-R*Math.sin(a)],{coul:'#e03131',lw:8,u:(T-bTo-i*.08)/.4}); }
      segFi95P(c,O,[X+R,Y],{coul:'#e03131',lw:12,u:(T-bDu)/(bBo-bDu)});
      et(c,T,bCe,'le centre',220,190,54,BLEU); et(c,T,bRa,'un rayon',905,300,54,RG,1);
      et(c,T,bLo,'même longueur',520,664,48,VERT,1); }
    else if(T>=l1){ /* le cercle (le bord) et le disque (la peau) */
      dessusFi95P(c,X,Y,R,{peau:T>=aPe?Math.min(1,(T-aPe)/.6):0,bord:(T-l1)/.8,lb:T>=aBo&&T<aCe+.8?1:0,lp:T>=aDe&&T<aDi+.8?1:0});
      et(c,T,aCe,'le cercle',900,190,58,ORANGE,1); if(T>=aCe){ segFi95P(c,[870,230],[X+R*Math.cos(-.75),Y+R*Math.sin(-.75)],{coul:'#f76707',lw:5}); }
      et(c,T,aDi,'le disque',150,620,58,BLEU,1); if(T>=aDi) segFi95P(c,[220,580],[X-60,Y+60],{coul:'#74c0fc',lw:5}); }
    else { /* l'accroche : l'atelier, Zoé tend la peau, le chien bat le rythme */
      atelierTFi95P(c,T); tambourFi95P(c,330,620,320,230,'#c2255c');
      zoeFi95P(c,120,700,.62,{brasD:[[96,-320],[160,-330]]}); chienFi95P(c,820,620,.95,Math.sin(T*9)); tambourFi95P(c,930,620,90,80,'#fab005',{coup:Math.max(0,Math.sin(T*9))});
      if(T>=tRo) cercleFA(c,330,390,166,{trait:'#ffd43b',lw:8,lueur:T>=tPa?1:0,z:1});
      et(c,T,finTitre+.08,'Zoé',120,300,58,BLEU);
      if(T<tRo) et(c,T,tTa,'des tambours',600,300,58,ORANGE); else if(T<tRd) et(c,T,tRo,'une peau bien ronde',650,300,54,ORANGE); else if(T<tPa) et(c,T,tRd,'un cadre bien rond',650,300,54,ORANGE); else et(c,T,tPa,`un rond parfait${NBSP}!`,650,300,58,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph(`Comment s’appelle‑t‑il${NBSP}?`,dCo,mq1("s'appelle-t-il"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un rayon','rayon'],['Un diamètre','diamètre'],['Le centre','centre',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`du centre au bord${NBSP}: un${NBSP}rayon`,mr1('Du'),eCe,mr1("jusqu'au"),eBo,mr1('un'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph(`Combien mesure son${NBSP}diamètre${NBSP}?`,fCo,mq2('mesure',2),mq2('son'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`10${NBSP}cm`,'dix'],[`40${NBSP}cm`,'quarante'],[`20${NBSP}cm`,'vingt',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`2 rayons${NBSP}: 40${NBSP}cm`,gDe,gRa,gQu)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,cBb+1,'Rayon et<br>diamètre');
  return { clips,FIN,titre:"La fabricante de tambours",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
