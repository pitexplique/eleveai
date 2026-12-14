/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 65 : « Les grilles du ferrailleur » (micro ce2_droite_perpendiculaire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-perpendiculaires-paysage.json.
   Karim, ferrailleur (casque, gants épais, gilet) attache des barres de fer en grille avant qu'on coule le béton.
   Perpendiculaires = elles se coupent en formant un angle droit (les deux à la fois) ; de travers : l'équerre laisse un jour.
   Rectangle ABCD : AB et BC se rejoignent en B, angle droit → perpendiculaires.
   Q1 : quel côté est perpendiculaire à AB ? A CD, B BC, C aucun → B (CD en face ne touche pas AB ; AD aussi, en A).
   Q2 : deux barres de travers, l'équerre laisse un jour ; perpendiculaires ? A oui elles se coupent, B oui bien droites, C non l'angle n'est pas droit → C.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp65P.
   ============================================================ */

function ecrireGp65P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
const radGp65=d=>d*Math.PI/180;
/* Une barre de fer à béton de (x1, y1) à (x2, y2) : brun rouille, avec ses nervures ; u = tracé ; lueur = halo jaune ; teinte = halo de couleur */
function barreGp65PE(c,x1,y1,x2,y2,{lw=18,u=1,lueur=0,teinte=null}={}){ if(!(u>0)) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u;
  c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=lw+24; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); }
  if(teinte){ c.strokeStyle=teinte; c.lineWidth=lw+24; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); }
  c.strokeStyle='#6b2f0a'; c.lineWidth=lw+6; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='#b5651d'; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  const L=Math.hypot(X-x1,Y-y1), d=Math.hypot(x2-x1,y2-y1)||1, ux=(x2-x1)/d, uy=(y2-y1)/d, h=lw*.42;
  c.strokeStyle='#7f3f12'; c.lineWidth=3; c.lineCap='butt';
  for(let s=14;s<L-6;s+=26){ const x=x1+ux*s, y=y1+uy*s; c.beginPath(); c.moveTo(x-uy*h+ux*4,y+ux*h+uy*4); c.lineTo(x+uy*h-ux*4,y-ux*h-uy*4); c.stroke(); }
  c.lineCap='round'; }
/* Le « jour » orange entre deux directions a1 et a2 (degrés) depuis S, sur une longueur L */
function jourGp65PE(c,S,a1,a2,L,alpha=.75){ c.fillStyle=`rgba(253,126,20,${alpha})`; c.beginPath(); c.moveTo(S[0],S[1]); c.arc(S[0],S[1],L,-radGp65(a1),-radGp65(a2),a2>a1); c.closePath(); c.fill(); }
/* La loupe : un rond (cx, cy, R) qui montre agrandi k fois ce qu'il y a autour de (fx, fy) ; dessin(c) redessine la scène ; z = apparition */
function loupeGp65PE(c,cx,cy,R,fx,fy,k,dessin,{z=1}={}){ if(z<=0) return; const s=Math.min(1.06,z); R*=s;
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(fx,fy); c.lineTo(cx,cy); c.stroke(); c.setLineDash([]);
  c.strokeStyle='#495057'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(cx+R*.72,cy+R*.72); c.lineTo(cx+R*1.12,cy+R*1.12); c.stroke();
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.clip(); c.fillStyle='#213a2c'; c.fillRect(cx-R,cy-R,2*R,2*R);
  c.translate(cx,cy); c.scale(k*s,k*s); c.translate(-fx,-fy); dessin(c); c.restore();
  c.strokeStyle='#dee2e6'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }
/* Le chantier : ciel, grue au loin, sol de sable ; la GRILLE de barres posée au sol, en perspective (croisements éclairés si lueur) */
function chantierGp65PE(c,{lueur=0}={}){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-120,0,1300,720);
  c.strokeStyle='#f59f00'; c.lineWidth=10; c.beginPath(); c.moveTo(980,400); c.lineTo(980,60); c.lineTo(1170,60); c.moveTo(980,60); c.lineTo(760,60); c.stroke();
  c.lineWidth=4; for(let x=990;x<1170;x+=30){ c.beginPath(); c.moveTo(x,60); c.lineTo(x+15,75); c.stroke(); } c.beginPath(); c.moveTo(800,60); c.lineTo(800,170); c.stroke();
  c.fillStyle='#e9c46a'; c.fillRect(-120,390,1300,330); c.fillStyle='#d4a373'; for(let i=0;i<24;i++){ const x=-100+(i*113)%1260, y=420+(i*61)%280; c.beginPath(); c.ellipse(x,y,20,6,0,0,7); c.fill(); }
  /* la grille : bord du fond y = 430 (x 540 → 1080), bord de devant y = 700 (x 440 → 1170) */
  const P=(a,b)=>{ const y=430+270*b, xg=540-100*b, xd=1080+90*b; return [xg+(xd-xg)*a,y]; };
  for(let i=0;i<=5;i++){ const a=i/5; barreGp65PE(c,...P(a,0),...P(a,1),{lw:10}); }
  for(let j=0;j<=4;j++){ const b=j/4; barreGp65PE(c,...P(0,b),...P(1,b),{lw:10+4*b}); }
  for(let i=0;i<=5;i++) for(let j=0;j<=4;j++){ const [x,y]=P(i/5,j/4); if(lueur>0) halo_FA(c,x,y,20,lueur); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(x-6,y-5); c.lineTo(x+6,y+5); c.moveTo(x+6,y-5); c.lineTo(x-6,y+5); c.stroke(); } }
/* KARIM, le ferrailleur : bottes, pantalon de travail, gilet orange fluo, casque jaune, gros gants ; une pince à la main */
function karimGp65PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-48,-62,42,62,8); c.roundRect(6,-62,42,62,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-240,34,184,8); c.roundRect(6,-240,34,184,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-52,-424,104,170,18); c.fill();
  c.fillStyle='#f1f3f5'; c.fillRect(-52,-330,104,14); c.fillRect(-52,-290,104,14);
  c.strokeStyle='#1864ab'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-86,-300); c.moveTo(50,-405); c.lineTo(80,-310); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-108,-318,44,40,12); c.roundRect(58,-328,44,40,12); c.fill();
  c.save(); c.translate(80,-300); c.rotate(.5); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-8,0,16,70,6); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-10,-36,20,40,6); c.fill(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-462,30,12,0,0,Math.PI); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-510,46,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-60,-516,120,14,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['perpendiculaires']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.425,'01-def':5.035,'02-deux':8.255,'03-rectangle':9.165,'04-question':13.93,'04b-reponse':19.4,
    '05-question':18.77,'05b-reponse':15.76,'06-appris':6.965,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-def':1.2,'02-deux':1.2,'03-rectangle':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,dx,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:56px!important;min-height:92px;line-height:1.08;} body.q2Gp65P #carte .choix{font-size:44px!important;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tKarim0=m0('Karim'), tFerr0=m0('ferrailleur'), tGrille0=m0('grille'), tCroiser0=m0('croiser');
  const m1=(w,k=1)=>mot('01-def',w,k), tPerp1=m1('perpendiculaires'), tCoupent1=m1('coupent'), tFormant1=m1('formant'), tDroit1=m1('droit');
  const m2=(w,k=1)=>mot('02-deux',w,k), tCoupent2=m2('coupent'), tDroit2=m2('droit'), tBarres2=m2('barres'), tTravers2=m2('travers'), tPas2=m2('pas');
  const m3=(w,k=1)=>mot('03-rectangle',w,k), tRect3=m3('rectangle'), tNom3=['A','B','C','D'].map(w=>m3(w)), tAB3=m3('A',2), tBC3=m3('B',3), tSommet3=m3('sommet'), tDroit3=m3('droit'), tPerp3=m3('perpendiculaires');
  const mq1=(w,k=1)=>mot('04-question',w,k), tQuelQ=mq1('Quel'), tABQ=mq1('A');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tBCR=mr1('B',2), tSommetR=mr1('sommet'), tDroitR=mr1('droit'), tCDR=mr1('C',2), tFaceR=mr1('face'), tJamaisR=mr1('jamais'),
    tADR=mr1('A',3), tAussiR=mr1('aussi'), tSommetAR=mr1('sommet',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tCroisentQ=mq2('croisent'), tJourQ=mq2('jour');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tCoupentR2=mr2('coupent'), tJourR2=mr2('jour'), tCouperR2=mr2('couper'), tSuffitR2=mr2('suffit'), tBR2=mr2('des')-.8, tTraversR2=mr2('travers');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPerpA=mA('perpendiculaires'), tCoupentA=mA('coupent'), tFormantA=mA('formant');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a', JA_L='rgba(255,212,59,.85)', RG_L='rgba(255,135,135,.8)';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const nomsGp65=(c,R,{taille=54,dec=48,vis=[1,1,1,1]}={})=>{ const [gx,gy]=centreFA(R); R.forEach(([x,y],i)=>{ if(!(vis[i]>0)) return; const dx=x-gx, dy=y-gy, L=Math.hypot(dx,dy)||1;
    ecrireGp65P(c,'ABCD'[i],x+dx/L*dec*1.25,y+dy/L*dec+taille*.36,taille*Math.min(1,zoomDoux(vis[i])),B); }); };
  function zoomDoux(v){ return Math.min(1,.4+.6*v); }
  const cadreGp65=(c,R,{lueurs={},teintes={}}={})=>{ for(let i=0;i<4;i++){ const a=R[i], b=R[(i+1)%4]; barreGp65PE(c,...a,...b,{lw:16,lueur:lueurs[i]||0,teinte:teintes[i]||null}); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPerpA-.6) ecrireGp65P(c,'perpendiculaires',528,240,80,J,1150);
      if(T>=tCoupentA-.3) ecrireGp65P(c,'elles se coupent',528,400,72,B,1100);
      if(T>=tFormantA) ecrireGp65P(c,'en formant un angle droit',528,550,70,OR,1150);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=re){ /* 03 : le cadre ABCD ; AB et BC se rejoignent en B, angle droit */
      const R=rectPtsFA(200,190,640,360), l={};
      if(T>=tAB3) l[0]=1; if(T>=tBC3) l[1]=1;
      cadreGp65(c,R,{lueurs:l});
      nomsGp65(c,R,{vis:tNom3.map(t=>zoom(T,t-.1,.35))});
      if(T>=tSommet3) halo_FA(c,R[1][0],R[1][1],46,1);
      if(T>=tSommet3+.2) equerreFA(c,R[1][0]-8,R[1][1]+8,{a:180,sens:1,L1:250,L2:190,z:zoom(T,tSommet3+.2,.5),lueurCoin:T>=tDroit3?1:0});
      if(T>=tDroit3) codeFA(c,[R[1][0]-8,R[1][1]+8],[R[1][0]-100,R[1][1]+8],[R[1][0]-8,R[1][1]+100],{t:44,u:entreE(T,tDroit3,tDroit3+.5)});
      if(T>=tPerp3){ ecrireGp65P(c,'AB et BC :',470,370,62,J,560); ecrireGp65P(c,'perpendiculaires',470,450,62,OK,560); }
      tab.maj(); return; }
    if(T>=dx){ /* 02 : il faut les deux ; puis deux barres de travers, l'équerre laisse un jour */
      const S=[520,420];
      if(T<tBarres2){ barreGp65PE(c,-100,S[1],1160,S[1]); barreGp65PE(c,S[0],-10,S[0],730);
        if(T>=tCoupent2){ halo_FA(c,...S,46,1); etiquetteME(c,'elles se coupent',250,80,54,{z:zoom(T,tCoupent2,.45),coul:VERT}); }
        if(T>=tDroit2){ codeFA(c,S,[S[0]+100,S[1]],[S[0],S[1]-100],{t:50,u:entreE(T,tDroit2,tDroit2+.5)}); etiquetteME(c,"l'angle est droit",820,80,54,{z:zoom(T,tDroit2,.45),coul:VERT}); }
        tab.maj(); return; }
      const d2=[Math.cos(radGp65(110)),-Math.sin(radGp65(110))];
      barreGp65PE(c,-100,S[1],1160,S[1]); barreGp65PE(c,S[0]-d2[0]*190,S[1]-d2[1]*190,S[0]+d2[0]*270,S[1]+d2[1]*270,{u:entreE(T,tBarres2-.2,tBarres2+.4)});
      if(T>=tTravers2-.4){ equerreFA(c,S[0]+9,S[1]-9,{a:0,sens:1,L1:300,L2:240,z:zoom(T,tTravers2-.4,.5)});
        if(T>=tTravers2) jourGp65PE(c,[S[0]+9,S[1]-9],90,110,240,.8*entreE(T,tTravers2,tTravers2+.4)); }
      if(T>=tTravers2) etiquetteME(c,'jour',300,215,50,{z:zoom(T,tTravers2,.45),coul:ORANGE});
      if(T>=tPas2) etiquetteME(c,'de travers : pas perpendiculaires',520,665,50,{z:zoom(T,tPas2,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    if(T>=de){ /* 01 : deux barres qui se croisent ; l'équerre colle au croisement */
      const S=[300,330];
      barreGp65PE(c,-110,S[1],1170,S[1],{u:entreE(T,de-.1,de+.6)}); barreGp65PE(c,S[0],730,S[0],-10,{u:entreE(T,de+.2,de+.9)});
      if(T>=tCoupent1-.3) equerreFA(c,S[0]+9,S[1]-9,{a:0,sens:1,L1:320,L2:240,z:zoom(T,tCoupent1-.3,.5),lueurCoin:T>=tDroit1?1:0});
      if(T>=tDroit1) codeFA(c,[S[0]+9,S[1]-9],[S[0]+110,S[1]-9],[S[0]+9,S[1]-110],{t:50,u:entreE(T,tDroit1,tDroit1+.5)});
      if(T>=tPerp1) etiquetteME(c,'perpendiculaires :',790,150,58,{z:zoom(T,tPerp1,.45),coul:ROSE,lueur:1});
      if(T>=tCoupent1) ecrireGp65P(c,'elles se coupent',770,470,58,B,700);
      if(T>=tFormant1) ecrireGp65P(c,'en formant un angle droit',770,560,58,OK,720);
      tab.maj(); return; }
    /* l'accroche : Karim attache les barres de la grille */
    chantierGp65PE(c,{lueur:T>=tCroiser0?.6+.4*Math.sin(T*5):0});
    karimGp65PE(c,260,712,.95);
    if(T>=tKarim0) etiquetteME(c,'Karim',260,80,62,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tFerr0) etiquetteME(c,'ferrailleur',700,120,62,{z:zoom(T,tFerr0,.45),coul:ORANGE});
    if(T>=tGrille0) etiquetteME(c,'grille',810,370,50,{z:zoom(T,tGrille0,.45),coul:'#495057'});
    if(T>=tCroiser0) etiquetteME(c,'bien droit ?',700,250,56,{z:zoom(T,tCroiser0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 : le cadre ABCD ; AB clignote → B, le côté BC ; CD en face ne touche pas AB ; AD aussi, en A */
  const RQ=rectPtsFA(10,190,370,250);   /* A haut gauche, B haut droit, C bas droit, D bas gauche */
  function question1(c,T){ const enR=T>=r1, l={}, te={};
    if(!enR&&T>=tABQ) l[0]=.55+.45*Math.sin(T*6);
    if(enR&&T>=tBCR&&T<tCDR) l[1]=1;
    if(enR&&T>=tCDR&&T<tADR) te[2]=RG_L;
    if(enR&&T>=tADR) l[3]=1;
    cadreGp65(c,RQ,{lueurs:l,teintes:te});
    nomsGp65(c,RQ,{taille:52,dec:42});
    if(!enR){ karimGp65PE(c,480,686,.34); return; }
    const [Bx,By]=RQ[1], [Ax,Ay]=RQ[0];
    if(T>=tSommetR){ const v=douxE(entreE(T,tSommetR-.2,tSommetR+.4)); if(T<tCDR) equerreFA(c,Bx-8,By+8-(1-v)*120,{a:180,sens:1,L1:170,L2:140,z:v>0?1:0,lueurCoin:T>=tDroitR?1:0}); }
    if(T>=tDroitR) codeFA(c,[Bx-8,By+8],[Bx-80,By+8],[Bx-8,By+80],{t:34,u:entreE(T,tDroitR,tDroitR+.5)});
    if(T>=tSommetAR){ const v=douxE(entreE(T,tSommetAR-.2,tSommetAR+.4)); equerreFA(c,Ax+8,Ay+8-(1-v)*120,{a:0,sens:-1,L1:170,L2:140,z:v>0?1:0,lueurCoin:1});
      if(v>=1) codeFA(c,[Ax+8,Ay+8],[Ax+80,Ay+8],[Ax+8,Ay+80],{t:34}); }
    if(T>=tDroitR&&T<tAussiR) ecrireGp65P(c,'angle droit en B',200,72,54,OK,600);
    if(T>=tAussiR) ecrireGp65P(c,'AD aussi, en A',200,72,54,J,600);
    if(T>=tFaceR){ ecrireGp65P(c,'✗ CD, en face :',200,580,50,RG,600); if(T>=tJamaisR) ecrireGp65P(c,'ils ne se touchent pas',200,642,50,RG,600); }
  }
  /* Q2 : deux barres de travers ; l'équerre laisse un jour → C, l'angle n'est pas droit */
  const S2=[230,400], D2=[Math.cos(radGp65(110)),-Math.sin(radGp65(110))];
  function question2(c,T){ const enR=T>=r2;
    const scene=(c2,avecJour)=>{ barreGp65PE(c2,-95,S2[1],495,S2[1]); barreGp65PE(c2,S2[0]-D2[0]*150,S2[1]-D2[1]*150,S2[0]+D2[0]*240,S2[1]+D2[1]*240,{lueur:!enR&&T>=tCroisentQ&&T<tJourQ?1:0});
      equerreFA(c2,S2[0]+9,S2[1]-9,{a:0,sens:1,L1:220,L2:200});
      if(avecJour) jourGp65PE(c2,[S2[0]+9,S2[1]-9],90,110,200,.8); };
    scene(c,enR||T>=tJourQ);
    if(!enR){ karimGp65PE(c,450,686,.36); if(T>=tJourQ) etiquetteME(c,'jour',58,215,46,{z:zoom(T,tJourQ,.45),coul:ORANGE}); return; }
    if(T>=tCoupentR2&&T<tJourR2) halo_FA(c,...S2,44,1);
    if(T>=tJourR2) loupeGp65PE(c,40,600,88,S2[0]-14,S2[1]-120,2.4,c2=>scene(c2,true),{z:zoom(T,tJourR2,.5)});
    if(T>=tCouperR2){ ecrireGp65P(c,'se couper',200,52,54,RG,600); if(T>=tSuffitR2) ecrireGp65P(c,'ne suffit pas',200,112,54,RG,600); }
    if(T>=tBR2){ ecrireGp65P(c,'✗ B : droites,',335,610,44,RG,345); if(T>=tTraversR2-.6) ecrireGp65P(c,'mais de travers',335,664,44,RG,345); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`);
  const phrase1=[phraseE('Quel côté est',[mq1('Quel'),mq1('côté'),mq1('est')]),phraseE('perpendiculaire',[mq1('perpendiculaire')]),phraseE(`au côté AB${NBSP}?`,[mq1('au'),mq1('côté',2),tABQ])];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Sont-elles'); const phrase2=[qb('Sont-elles'),qb(`perpendiculaires${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const rep1=[phraseE('BC rejoint AB',[tBCR,mr1('rejoint'),mr1('A')]),phraseE('au sommet B,',[mr1('au'),tSommetR,mr1('B',4)]),phraseE('avec un angle droit.',[mr1('avec'),mr1('un'),mr1('angle'),tDroitR])];
  const rep2=[phraseE('Elles se coupent,',[mr2('Elles'),mr2('se'),tCoupentR2]),phraseE("mais l'angle",[mr2('mais'),mr2("l'angle")]),phraseE("n'est pas droit.",[mr2("n'est"),mr2('pas'),mr2('droit')])];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le côté CD',tqa('A',2),tqa('D')],['le côté BC',tqa('B',2),tqa('C',2)],['aucun',tqa('C',3),tqa('aucun')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['oui, elles<br>se coupent',tqb('A'),tqb('coupent')],['oui, elles sont<br>bien droites',tqb('B'),tqb('droites')],["non, l'angle<br>n'est pas droit",tqb('C'),tqb('droit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDroit1+.8,`Perpendi-<br>culaires`);
  return { clips,FIN,titre:'Les grilles du ferrailleur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,dx,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('q2Gp65P',T>=q2&&T<ap);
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
