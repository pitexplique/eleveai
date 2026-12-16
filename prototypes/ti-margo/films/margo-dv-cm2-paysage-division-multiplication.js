/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 31 : « Les porcelets du porcher »
   (micro division_lien_multiplication), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-multiplication-paysage.json.
   7 enclos de 8 porcelets : 7 × 8 = 56 → 56 ÷ 7 = 8 et 56 ÷ 8 = 7 ; je vérifie 63 ÷ 9 = 7 par 9 × 7 = 63.
   Q1 : 6 × 9 = 54, 54 ÷ 6 ? A 9, B 48, C 8 → A. Q2 : 72 porcelets, 8 par enclos, quelle multiplication ? A 8 × 8 = 64, B 8 × 9 = 72, C 72 × 8 = 576 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV31P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV31P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV31P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV31P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV31P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un PORCELET rose de profil (nez à droite si d = 1), (x, y) = le centre ; ≈ 84 px de long à s = 1 */
function porceletDV31P(c,x,y,s=1,d=1,T=0){ c.save(); c.translate(x,y+Math.sin(T*3+x)*1.2*s); c.scale(s*d,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#e8799a'; c.lineWidth=8; const a=Math.sin(T*5+x)*2; for(const [px,q] of [[-20,1],[-10,-1],[12,1],[22,-1]]){ c.beginPath(); c.moveTo(px,12); c.lineTo(px+a*q,27); c.stroke(); }
  c.strokeStyle='#e0698c'; c.lineWidth=3.5; c.beginPath(); c.arc(-37,-8,5,0,5); c.stroke();
  c.fillStyle='#ffc2d1'; c.strokeStyle='#e0698c'; c.lineWidth=3; c.beginPath(); c.ellipse(-3,0,31,20,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(27,-6,17,0,7); c.fill(); c.stroke();
  c.fillStyle='#ff9db8'; c.beginPath(); c.moveTo(17,-18); c.lineTo(15,-30); c.lineTo(27,-22); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(43,-3,6,8,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(31,-10,3,0,7); c.fill(); c.restore(); }
/* Un ENCLOS vu de dessus (x, y = coin haut gauche) : paille et barrière de bois */
function enclosDV31P(c,x,y,w,h,{lueur=0,txt=null}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-9,y-9,w+18,h+18,14); c.fill(); }
  c.fillStyle='#f0d58c'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.stroke(); c.strokeStyle='#d9b65c'; c.lineWidth=3; for(let k=0;k<9;k++){ const px=x+18+(k*67)%(w-40), py=y+16+(k*41)%(h-28); c.beginPath(); c.moveTo(px,py); c.lineTo(px+14,py+5); c.stroke(); }
  if(txt) ecrire(c,txt,x+w/2,y+h/2+3,Math.min(h*.62,80),'#c2255c'); }
/* Les n porcelets rangés dans un enclos, en colonnes ; vus = combien sont arrivés */
function bandeDV31P(c,x,y,w,h,n,cols,s,T,vus=n){ const rg=Math.ceil(n/cols); for(let k=0;k<Math.min(n,vus);k++) porceletDV31P(c,x+w*(k%cols+.5)/cols,y+h*(Math.floor(k/cols)+.5)/rg,s,1,T); }

FILMS['division-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.06, '01-multiplier':6.13, '02-famille':10.41, '03-verifier':11.42, '04-question':17.23, '04b-reponse':13.03, '05-question':23.09, '05b-reponse':13.38, '06-appris':14.15, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-multiplier':1.2,'02-famille':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-multiplication'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:58px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-multiplier'), m2=M('02-famille'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Romain')-.08, SEPT=BLEU, HUIT='#d9480f';
  const romain=(c,x,y,s,mains)=>persoDV31P(c,x,y,s,{peau:'#f1c27d',haut:'#e03131',salopette:'#1864ab',bottes:1,chauss:'#2b8a3e',coiffe:'casquette',cheveux:'#8a4b1f',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV31P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneDV31P(c,T,ap+.2,'1. une multiplication donne deux divisions',-20,125,50,CRAIE.jaune);
      formuleDV31P(c,T,[[mA('Sept'),'7',SEPT],[mA('fois'),' × '],[mA('huit'),'8',HUIT],[mA('cinquante-six'),' = 56']],528,240,74);
      formuleDV31P(c,T,[[mA('cinquante-six',2),'56'],[mA('divisé'),' ÷ '],[mA('sept',2),'7',SEPT],[mA('huit',2),' = '],[mA('huit',2),'8',HUIT]],240,385,70);
      formuleDV31P(c,T,[[mA('cinquante-six',3),'56'],[mA('divisé',2),' ÷ '],[mA('huit',3),'8',HUIT],[mA('sept',3),' = '],[mA('sept',3),'7',SEPT]],816,385,70);
      ligneDV31P(c,T,mA('vérifie'),'2. je vérifie une division',-20,535,54,CRAIE.ok); ligneDV31P(c,T,mA('par',3),'par une multiplication',60,625,54,CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 72 porcelets, 8 par enclos ; réponse : 8 × 9 = 72, donc 9 enclos */
      ardoise(c); const rep=T>=r2;
      if(!rep){ et(n2('soixante-douze'),'72 porcelets',215,75,56,BLEU);
        if(T>=n2('huit')){ enclosDV31P(c,-15,160,460,230); bandeDV31P(c,-5,172,440,206,8,4,1.15,T); }
        et(n2('huit'),'8 par enclos',215,465,56,ORANGE);
        et(n2('Quelle'),['quelle multiplication',`donne le nombre d'enclos${NBSP}?`],215,610,44,ROSE,{lueur:1,maxW:570}); }
      else { for(let j=0;j<9;j++){ const x=-70+(j%3)*196, y=116+Math.floor(j/3)*96; enclosDV31P(c,x,y,168,76,{lueur:T>=p2('neuf',2)&&T<lettre('05b-reponse','A')?1:0}); bandeDV31P(c,x+3,y+4,160,68,8,4,.4,T,Math.floor(8*entreE(T,r2+.4+j*.22,r2+1+j*.22))); }
        formuleDV31P(c,T,[[p2('Huit'),'8',HUIT],[p2('fois'),' × '],[p2('neuf'),'9',VERT],[p2('soixante-douze'),' = 72']],215,55,56,{maxW:580});
        formuleDV31P(c,T,[[p2('soixante-douze',2),'72'],[p2('divisé'),' ÷ '],[p2('huit',2),'8',HUIT],[p2('neuf',2),' = 9 enclos',VERT]],215,455,56,{maxW:580});
        et(p2('soixante-quatre'),'✗ A : 64, pas 72',215,558,50,ROUGE); et(p2('multiplie')-.5,'✗ C : le total multiplié',215,653,50,ROUGE,{maxW:575}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 6 × 9 = 54, donc 54 ÷ 6 = 9 */
      ardoise(c); const rep=T>=r1;
      for(let j=0;j<6;j++){ const x=-70+(j%3)*196, y=rep?118+Math.floor(j/3)*142:150+Math.floor(j/3)*170; enclosDV31P(c,x,y,174,rep?126:150,{txt:rep?null:'?'}); if(rep) bandeDV31P(c,x+3,y+6,164,114,9,3,.5,T,Math.floor(9*entreE(T,r1+.4+j*.2,r1+1.1+j*.2))); }
      if(!rep){ formuleDV31P(c,T,[[n1('six'),'6'],[n1('fois'),' × '],[n1('neuf'),'9'],[n1('cinquante-quatre'),' = 54']],215,70,62);
        formuleDV31P(c,T,[[n1('cinquante-quatre',2),'54'],[n1('divisé'),' ÷ '],[n1('six',2),'6'],[n1('six',2),' = ?']],215,590,66,{coul:ROSE,lueur:1}); }
      else { formuleDV31P(c,T,[[p1('Six'),'6'],[p1('fois'),' × '],[p1('neuf'),'9',VERT],[p1('cinquante-quatre'),' = 54']],215,58,58);
        formuleDV31P(c,T,[[p1('donc'),'donc '],[p1('cinquante-quatre',2),'54'],[p1('divisé'),' ÷ '],[p1('six',2),'6'],[p1('neuf',2),' = 9',VERT]],215,450,58,{maxW:580});
        et(p1('soustrait')-.2,'✗ B : 54 − 6',215,555,50,ROUGE); formuleDV31P(c,T,[[p1('six',3)-.3,'✗ C : 6 × 8'],[p1('quarante-huit'),' = 48']],215,652,50,{coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : je vérifie 63 ÷ 9 = 7 par une multiplication */
      ardoise(c); romain(c,990,700,1.08,[[-120,-330],[84,-240]]);
      et(m3('vérifier'),'pour vérifier : je multiplie',360,90,56,ORANGE);
      formuleDV31P(c,T,[[m3('Soixante-trois'),'63'],[m3('divisé'),' ÷ '],[m3('neuf'),'9'],[m3('sept'),` = 7${NBSP}?`]],360,270,96);
      formuleDV31P(c,T,[[m3('Neuf',2),'9'],[m3('fois'),' × '],[m3('sept',2),'7'],[m3('soixante-trois',2),' = 63']],360,460,96,{lueur:T>=m3("c'est")?1:0});
      et(m3('juste')-.2,"c'est juste ✔",360,620,62,VERT);
      tab.maj(); return; }

    if(T>=l2){ /* 02 : la famille 7, 8, 56 */
      ardoise(c); const t1=m2('Cinquante-six'), t2=m2('Cinquante-six',2);
      formuleDV31P(c,T,[[l2-.1,'7',SEPT],[l2-.1,' × '],[l2-.1,'8',HUIT],[l2-.1,' = 56']],528,120,110,{lueur:T<t1?1:0});
      et(m2('deux'),'2 divisions',528,275,56,ORANGE);
      for(const [t,x] of [[t1,200],[t2,856]]) if(T>=t-.3){ const u=entreE(T,t-.3,t+.2), x0=528+(x<528?-190:190); c.strokeStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x0,225); c.lineTo(x0+(x-x0)*u,225+165*u); c.stroke();
        if(u>=1){ const a=Math.atan2(165,x-x0); c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(x+Math.cos(a)*24,390+Math.sin(a)*24); c.lineTo(x+Math.cos(a+2.4)*24,390+Math.sin(a+2.4)*24); c.lineTo(x+Math.cos(a-2.4)*24,390+Math.sin(a-2.4)*24); c.closePath(); c.fill(); } }
      formuleDV31P(c,T,[[t1,'56'],[m2('divisé'),' ÷ '],[m2('sept'),'7',SEPT],[m2('huit'),' = '],[m2('huit'),'8',HUIT]],200,510,88);
      formuleDV31P(c,T,[[t2,'56'],[m2('divisé',2),' ÷ '],[m2('huit',2),'8',HUIT],[m2('sept',2),' = '],[m2('sept',2),'7',SEPT]],856,510,88);
      tab.maj(); return; }

    if(T>=l1){ /* 01 : 7 enclos de 8 porcelets */
      ardoise(c); const tp=m1('huit');
      for(let j=0;j<7;j++){ const y=j<4?170:440, x=j<4?-80+j*305:72+(j-4)*305; if(T<l1+.1+j*.12) continue; enclosDV31P(c,x,y,276,232,{lueur:T>=m1('cinquante-six')?1:0}); bandeDV31P(c,x+4,y+8,264,216,8,3,.84,T,Math.floor(8*entreE(T,tp+j*.12,tp+.7+j*.12))); }
      if(T<m1('sept',2)){ et(l1+.1,'7 enclos',210,78,62,SEPT); et(tp,'8 porcelets dans chacun',760,78,54,HUIT,{maxW:640}); }
      formuleDV31P(c,T,[[m1('sept',2),'7',SEPT],[m1('fois'),' × '],[m1('huit',2),'8',HUIT],[m1('cinquante-six'),' = 56 porcelets']],528,78,72);
      tab.maj(); return; }

    /* l'accroche : la ferme ; Romain près de l'auge, des porcelets dans la paille */
    c.fillStyle='#a5d8ff'; c.fillRect(-120,0,1300,420); c.fillStyle='#8ecf6a'; c.fillRect(-120,330,1300,120);
    c.fillStyle='#c92a2a'; c.strokeStyle='#7a1a1a'; c.lineWidth=5; c.beginPath(); c.moveTo(-100,400); c.lineTo(-100,240); c.lineTo(50,130); c.lineTo(200,240); c.lineTo(200,400); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(10,290,80,110); c.strokeStyle='#c92a2a'; c.beginPath(); c.moveTo(10,290); c.lineTo(90,400); c.moveTo(90,290); c.lineTo(10,400); c.stroke();
    c.fillStyle='#f0d58c'; c.fillRect(-120,430,1300,290); c.strokeStyle='#d9b65c'; c.lineWidth=4; for(let k=0;k<46;k++){ const x=-100+(k*173)%1270, y=450+(k*67)%260; c.beginPath(); c.moveTo(x,y); c.lineTo(x+22,y+(k%2?7:-7)); c.stroke(); }
    c.fillStyle='#8a5a2b'; for(let x=250;x<1200;x+=120) c.fillRect(x,330,16,120); c.fillRect(240,350,960,14); c.fillRect(240,400,960,14);
    romain(c,400,690,1.02,[[-70,-236],[112,-250]]);
    c.fillStyle='#868e96'; c.beginPath(); c.moveTo(490,438); c.lineTo(560,438); c.lineTo(550,500); c.lineTo(500,500); c.closePath(); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(525,438,34,Math.PI,0); c.stroke();
    c.fillStyle='#7a5230'; c.strokeStyle='#4d331d'; c.lineWidth=4; c.beginPath(); c.moveTo(560,600); c.lineTo(860,600); c.lineTo(830,660); c.lineTo(590,660); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(710,601,138,13,0,0,7); c.fill();
    for(const [x,y,s,d,v] of [[640,545,1.5,1,0],[790,540,1.4,-1,0],[990,500,1.35,1,40],[1010,630,1.6,-1,50],[110,570,1.5,1,45],[180,665,1.5,1,30]]) porceletDV31P(c,x+Math.sin(T*1.1+y)*v,y,s,d,T);
    et(m0('Romain'),'Romain',400,75,62,BLEU); et(m0('porcher'),'porcher',700,75,56,VERT); et(m0('nourrit'),'il les nourrit',970,180,48,ORANGE); et(m0('nettoie'),'il nettoie leurs enclos',880,275,46,'#495057'); et(m0('porcelets'),'ses porcelets',960,400,50,ROSE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Quelle');
  const questions=[
    question('04-question','04b-reponse','A',[qa('Combien font'),phraseE(`54 ÷ 6${NBSP}?`,[n1('cinquante-quatre',2),n1('divisé'),n1('six',2)])],['9','48','8'],[phraseE('6 × 9 = 54,',[p1('Six'),p1('fois'),p1('neuf'),p1('cinquante-quatre'),p1('cinquante-quatre')]),phraseE('donc 54 ÷ 6 = 9',[p1('donc'),p1('cinquante-quatre',2),p1('divisé'),p1('six',2),p1('neuf',2),p1('neuf',2)])]),
    question('05-question','05b-reponse','B',[qb('Quelle multiplication'),qb('donne le nombre'),qb(`d'enclos${NBSP}?`)],['8 × 8 = 64','8 × 9 = 72','72 × 8 = 576'],[phraseE('72 ÷ 8 = 9 enclos',[p2('soixante-douze',2),p2('divisé'),p2('huit',2),p2('neuf',2),p2('neuf',2),p2('enclos')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-multiplier')-.3,'7 × 8 = 56<br>donne deux<br>divisions&nbsp;!');
  return { clips,FIN,titre:'Les porcelets du porcher',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
