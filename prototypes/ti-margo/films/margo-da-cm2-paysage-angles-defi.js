/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 86 : « L'horloge du chef de gare », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12, retouche « du côté le plus court ») : manim/voix/margo-da-cm2-angles-defi-paysage.json.
   Yann : le cadran = 12 petits angles égaux ; 3 h pile = 3 petits angles = un angle droit (équerre) ; on compte du côté le plus court.
   Q1 : 5 h pile : A obtus, B aigu, C droit → A. Q2 : angle plat : A à midi, B à 9 h, C à 6 h → C.
   Aiguilles « pile » : la petite exactement sur le nombre, la grande sur 12. Aucun degré écrit. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA86P) ; coin de feuille et contrôles recopiés de la fille 2.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA86P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA86P(c,s,0,0,q,'',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA86P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
function ligneDA86P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA86P(c,txt,0,0,taille,'',false); texteDA86P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul); }
function texteDA86P(c,s,x,y,taille,coul,trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* Le CHEF DE GARE, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; veste bleu marine à boutons dorés, casquette rouge à galon doré, sifflet à la bouche */
function chefGareDA86P(c,x,yBas,s,{peau='#c68642',mains=[[-74,-250],[30,-420]],sifflet=1}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#1b2a4a'; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle='#111'; c.beginPath(); c.roundRect(-52,-24,50,24,9); c.roundRect(2,-24,50,24,9); c.fill();
  c.fillStyle='#243b6b'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-64,-385,128,225,24); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-20,-385); c.lineTo(0,-340); c.lineTo(20,-385); c.fill(); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-6,-370); c.lineTo(6,-370); c.lineTo(4,-330); c.lineTo(-4,-330); c.fill();
  c.fillStyle='#fab005'; for(const yy of [-310,-270,-230,-190]){ c.beginPath(); c.arc(0,yy,6,0,7); c.fill(); } c.fillRect(-64,-385,14,10); c.fillRect(50,-385,14,10);
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle='#243b6b'; c.lineWidth=26; c.stroke();
    c.fillStyle=peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#2b1a10'; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-500,92,40,10); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.fillRect(-46,-474,92,9); c.fillStyle='#1b2a4a'; c.beginPath(); c.ellipse(0,-460,58,10,0,0,Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-446,5,0,7); c.arc(14,-446,5,0,7); c.fill();
  if(sifflet){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-4,-436,34,16,6); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-420); c.quadraticCurveTo(-20,-400,-8,-385); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-432,12,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.restore(); }
/* La direction (degrés, 0 = vers 3 h, 90 = vers 12) du nombre n du cadran */
const dirDA86P=n=>90-30*n;
const versDA86P=(S,a,L)=>[S[0]+L*Math.cos(a*Math.PI/180),S[1]-L*Math.sin(a*Math.PI/180)];
/* L'HORLOGE : centre C, rayon R ; h = l'heure pile (petite aiguille sur h, grande sur 12) ; h = null : pas d'aiguilles ; h = 'midi' : superposées ;
   lus = {k: u} éclaire le k-ième petit angle (de k à k+1) ; rayons = les 12 traits du centre vers les nombres (0 → 1) */
function horlogeDA86P(c,C,R,{h=null,lus={},rayons=0,taille=null,coul={}}={}){ const tn=taille||R*.2;
  c.save(); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.arc(C[0]+8,C[1]+8,R+16,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=14; c.beginPath(); c.arc(...C,R+8,0,7); c.fill(); c.stroke();
  for(const [k,u] of Object.entries(lus)){ if(!(u>0)) continue; c.fillStyle=coul[k]||'rgba(255,212,59,.8)'; c.globalAlpha=Math.min(1,u); c.beginPath(); c.moveTo(...C); c.arc(...C,R-4,-dirDA86P(+k)*Math.PI/180,-dirDA86P(+k+1)*Math.PI/180,false); c.closePath(); c.fill(); c.globalAlpha=1; }
  const nr=Math.round(12*Math.min(1,rayons)); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let n=0;n<nr;n++){ c.beginPath(); c.moveTo(...C); c.lineTo(...versDA86P(C,dirDA86P(n),R-4)); c.stroke(); }
  c.strokeStyle='#343a40'; c.lineCap='round'; for(let n=0;n<60;n++){ const g=n%5===0; c.lineWidth=g?6:2.5; c.beginPath(); c.moveTo(...versDA86P(C,90-6*n,R-(g?22:12))); c.lineTo(...versDA86P(C,90-6*n,R-2)); c.stroke(); }
  c.font=`800 ${tn}px "Segoe UI"`; c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle'; for(let n=1;n<=12;n++){ const [x,y]=versDA86P(C,dirDA86P(n),R-22-tn*.75); c.fillText(String(n),x,y+tn*.04); }
  if(h!==null){ const ah=h==='midi'?90:dirDA86P(h); c.strokeStyle='#212529'; c.lineWidth=R*.06; c.beginPath(); c.moveTo(...C); c.lineTo(...versDA86P(C,ah,R*.45)); c.stroke(); c.strokeStyle='#1864ab'; c.lineWidth=R*.035; c.beginPath(); c.moveTo(...C); c.lineTo(...versDA86P(C,90,R*.82)); c.stroke(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.arc(...C,R*.05,0,7); c.fill(); c.restore(); }
/* UN COIN DE FEUILLE (recopié de la fille 2) */
function coinFeuilleDA86P(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true,alpha=1}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); c.globalAlpha=alpha; if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
function droitDA86P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)>1e-9) throw new Error('angle dit droit = '+d+'°'); return true; }
function pasDroitDA86P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)<20) throw new Error('angle aigu/obtus trop proche du droit : '+d+'°'); return d; }

FILMS['angles-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.745,'01-douze':7.73,'02-trois-heures':7.94,'03-repere':13.35,'04-question':14.18,'04b-reponse':12.91,'05-question':13.77,'05b-reponse':14.035,'06-appris':11.395,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-douze':1.2,'02-trois-heures':1.2,'03-repere':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angles-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-douze'), m2=M('02-trois-heures'), m3=M('03-repere'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Yann')-.08;
  /* les angles du film, contrôlés : 3 h droit, 9 h droit, 5 h et 2 h loin du droit, 6 h plat */
  droitDA86P(dirDA86P(3),90); droitDA86P(dirDA86P(9),90); pasDroitDA86P(dirDA86P(5),90); pasDroitDA86P(dirDA86P(2),90); if(Math.abs(dirDA86P(6)-90)!==180) throw new Error('6 h pas plat');
  const suite=(T,t0,n,pas=.3)=>Object.fromEntries([...Array(n)].map((_,k)=>[k,Math.min(1,Math.max(0,(T-t0-k*pas)/.3))]));

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA86P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA86P(c,T,mA('cherche'),"1. je cherche l'angle droit : 3 petits angles",-60,110,54,CRAIE.jaune,1000);
      ligneDA86P(c,T,mA('Plus'),'2. moins de 3 : aigu',-60,270,58,CRAIE.jaune,760);
      ligneDA86P(c,T,mA('Plus',2),'3. plus de 3 : obtus',-60,420,58,CRAIE.jaune,760);
      ligneDA86P(c,T,mA('ligne'),'4. une même ligne : plat',-60,570,58,CRAIE.jaune,760);
      if(T>=mA('cherche')){ const C=[985,410]; horlogeDA86P(c,C,140,{h:3,lus:{0:1,1:1,2:1},taille:28}); codeFA(c,C,versDA86P(C,0,1),versDA86P(C,90,1),{t:30}); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : l'angle plat */
      const C=[205,356], R=190;   /* horloge descendue : la carte du haut sur 2 lignes reste loin du cadre */
      if(!rep){ horlogeDA86P(c,C,R); et(n2('plat'),`angle plat${NBSP}?`,205,62,50,ORANGE); et(n2('quelle'),`à quelle heure pile${NBSP}?`,205,640,48,ROSE,{lueur:1,maxW:540}); }
      else { const t6=p2('six'), t9=p2('neuf'), tm=p2('midi'); const h=T>=tm?'midi':T>=t9?9:6;
        horlogeDA86P(c,C,R,{h,lus:h===6?suite(T,t6,6,.2):{},rayons:h===6?1:0});
        if(h===6&&T>=p2('plat')){ /* UN petit carré dans CHAQUE angle droit, séparés par le trait vers 3 posé PAR-DESSUS ; le trait s'arrête avant le « 3 » */
          for(const sy of [-1,1]){ const g=11, t=30, x0=C[0]+6, y0=sy<0?C[1]-g-t:C[1]+g; c.fillStyle='rgba(255,201,201,.8)'; c.fillRect(x0,y0,t,t); c.strokeStyle=FA_CODE; c.lineWidth=5; c.lineJoin='miter'; c.strokeRect(x0,y0,t,t); }   /* deux carrés FERMÉS, à 8 px du trait vers 3 */
          c.strokeStyle='#e8590c'; c.lineCap='butt'; c.lineWidth=6; c.beginPath(); c.moveTo(...C); c.lineTo(...versDA86P(C,0,44)); c.stroke(); c.setLineDash([14,10]); c.beginPath(); c.moveTo(...versDA86P(C,0,44)); c.lineTo(...versDA86P(C,0,R*.56)); c.stroke(); c.setLineDash([]); }
        if(h===9) codeFA(c,C,versDA86P(C,90,1),versDA86P(C,180,1),{t:34});
        et(p2('plat'),['6 h : 2 angles droits','= angle plat'],205,72,34,VERT,{maxW:510});
        et(t9,'✗ 9 h : angle droit',205,598,42,ROUGE,{maxW:540}); et(tm,"✗ midi : l'une sur l'autre",205,664,40,ROUGE,{maxW:540}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : 5 h pile */
      const C=[205,338], R=190;
      if(!rep){ horlogeDA86P(c,C,R,{h:5}); et(n1('cinq'),'5 h pile',205,62,52,BLEU); et(n1('Comment'),`comment est l'angle${NBSP}?`,205,640,48,ROSE,{lueur:1,maxW:540}); }
      else { const t5=p1('cinq',2), t3=p1('trois'), tl=p1('ligne');
        horlogeDA86P(c,C,R,{h:5,lus:suite(T,t5,5,.22),rayons:T>=t5?1:0});
        if(T>=t3) equerreFA(c,...C,{a:0,sens:1,L1:R*.44,L2:R*.42,z:Math.min(1,(T-t3)/.5)}); /* petite : les chiffres rouges 1 à 3 restent hors de l'équerre */
        if(T>=tl){ c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(...C); c.lineTo(...versDA86P(C,-90,R*.56)); c.stroke(); c.setLineDash([]); }
        for(let k=0;k<5;k++) if(T>=t5+k*.22){ const [x,y]=versDA86P(C,dirDA86P(k+.5),R*.56); ecrire(c,String(k+1),x,y,30,'#c92a2a'); }
        et(p1('plus'),['5 > 3 : plus grand',"que l'angle droit"],205,72,36,VERT,{maxW:560}); et(tl,['pas sur une même ligne :','obtus'],205,632,42,BLEU,{lueur:1,maxW:520}); }
    } else if(T>=l1){ /* le cadran : 12 petits angles, 3 h, le repère */
      const C=[330,360], R=290;
      if(T<l2){ const J=m1; horlogeDA86P(c,C,R,{rayons:(T-J('nombre'))/2.5,lus:{0:T>=J('petit')?1:0},coul:{0:'rgba(255,212,59,.85)'}});
        et(J('petit'),'1 petit angle',905,180,58,ORANGE); et(J('douze'),['12 petits angles','égaux'],890,420,56,VERT,{maxW:450}); }
      else if(T<l3){ const J=m2; horlogeDA86P(c,C,R,{h:3,rayons:1,lus:suite(T,J('trois',2),3,.3)});
        if(T>=J('équerre')) equerreFA(c,...C,{a:0,sens:1,L1:R*.92,L2:R*.86,z:Math.min(1,(T-J('équerre'))/.5),lueurCoin:T>=J('colle')?1:0});
        if(T>=J('droit')) codeFA(c,C,versDA86P(C,0,1),versDA86P(C,90,1),{t:40});
        et(J('trois'),'3 h pile',905,120,64,BLEU); et(J('trois',2),'3 petits angles',905,300,54,ORANGE); et(J('font'),['3 petits angles','= 1 angle droit'],905,500,54,VERT,{lueur:1,maxW:500}); }
      else { const J=m3; horlogeDA86P(c,C,R,{h:2,rayons:1,lus:T>=J('court')?{0:1,1:1}:{}});
        if(T>=J('repère')&&T<J('court')) coinFeuilleDA86P(c,C,0,1,{L1:R*.9,L2:R*.9,alpha:.82,z:Math.min(1,(T-J('repère'))/.5)});
        if(T>=J('court')){ c.strokeStyle='#ffd43b'; c.lineWidth=10; c.beginPath(); c.arc(...C,R*.32,-90*Math.PI/180,-dirDA86P(2)*Math.PI/180,false); c.stroke(); }
        et(J('court'),['le côté','le plus court'],905,130,56,ORANGE,{maxW:500}); et(J('aigu'),'moins de 3 : aigu',900,300,46,VERT,{maxW:460}); et(J('grand'),['plus de 3 : plus grand',"que l'angle droit"],905,500,46,BLEU,{maxW:500}); }
    } else { /* l'accroche : le quai */
      c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#868e96'; c.fillRect(-120,0,1300,40); for(let x=-100;x<1180;x+=160){ c.fillStyle='#495057'; c.fillRect(x,40,14,330); }
      c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d73'; c.lineWidth=4; c.beginPath(); c.roundRect(-140,230,860,200,30); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; for(let x=-80;x<680;x+=150) c.fillRect(x,260,100,80); c.fillStyle='#ffd43b'; c.fillRect(-140,370,860,16);
      c.fillStyle='#adb5bd'; c.fillRect(-120,430,1300,290); c.fillStyle='#fab005'; c.fillRect(-120,450,1300,16);
      c.fillStyle='#495057'; c.fillRect(856,250,18,300); horlogeDA86P(c,[865,170],120,{h:10,taille:26}); if(T>=m0('angle')){ const C=[865,170]; c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.arc(...C,44,-90*Math.PI/180,-dirDA86P(10)*Math.PI/180,true); c.stroke(); }
      chefGareDA86P(c,330,712,.9);
      et(m0('Yann'),'Yann',140,90,58,BLEU); et(m0('chef'),'chef de gare',520,90,54,VERT); et(m0('horloge'),['la grande','horloge'],1008,530,44,ORANGE,{maxW:240}); et(m0('angle'),'un angle',552,205,50,ROUGE,{lueur:1});
    }
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Il est 5 h pile.',[n1('Il'),n1('est'),n1('cinq'),n1('heures'),n1('pile')]),phraseE(`Comment est l'angle entre les 2 aiguilles${NBSP}?`,[n1('Comment'),n1('est',2),n1("l'angle"),n1('entre'),n1('les'),n1('deux'),n1('aiguilles')])],['obtus','aigu','droit'],[phraseE('5 > 3 : obtus.',[p1('cinq',2),p1('plus'),p1('trois'),p1('donc'),p1('obtus')])]),
    question('05-question','05b-reponse','C',[phraseE(`À quelle heure pile les 2 aiguilles forment-elles un angle plat${NBSP}?`,[n2('À'),n2('quelle'),n2('heure'),n2('pile'),n2('les'),n2('deux'),n2('aiguilles'),n2('forment-elles'),n2('un'),n2('angle'),n2('plat')])],['à midi','à 9 h','à 6 h'],[phraseE('6 h : une même ligne.',[p2('six'),p2('heures'),p2('heures'),p2('une',2),p2('même'),p2('ligne')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-repere')-.3,"Les angles<br>de l'horloge&nbsp;!");
  return { clips,FIN,titre:"L'horloge du chef de gare",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
