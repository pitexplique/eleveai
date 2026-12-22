/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 58 : « Les os du paléontologue » (micro algebre_defi), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-algebre-defi-paysage.json.
   Gabin, paléontologue. ? × 5 + 3 = 48 → 45 → 9 ; balance 3 os + 6 kg = 30 kg → 24 → 8 ; 50 os, + 10 → 40 → 20 et 30.
   Q1 : 4 os + 2 kg = 26 kg → 24 → 6 ; A 7, B 24, C 6 → C. Q2 : 21 m, + 5 m → 16 → 8 ; A 16, B 8, C 13 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al58P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl58P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl58P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Gabin, le paléontologue : chemise kaki, chapeau de toile */
function gabinAl58P(c,x,yBas,s,o={}){ persoAl58P(c,x,yBas,s,{haut:'#a9a46b',bas:'#7a5c3a',peau:'#e0ac69',cheveux:'#5c3a1e',bottes:'#5c3d1e',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e9d8a6'; c.strokeStyle='#8a6d3b'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-500,80,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-44,-502); c.quadraticCurveTo(-40,-552,0,-552); c.quadraticCurveTo(40,-552,44,-502); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a6d3b'; c.fillRect(-44,-516,88,10); c.restore(); }
/* Un OS : (x, y) le centre, L, angle ; coul */
function osAl58P(c,x,y,L,a=0,{z=1,coul='#f1e3c2'}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#8a6d3b'; c.lineWidth=Math.max(2,L*.04);
  const r=L*.14; c.beginPath(); c.roundRect(-L/2+r,-L*.08,L-2*r,L*.16,L*.04); c.fill(); c.stroke(); for(const sx of [-1,1]) for(const sy of [-1,1]){ c.beginPath(); c.arc(sx*(L/2-r),sy*r*.7,r,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(-L/2+r,-L*.08,L-2*r,L*.16,L*.04); c.fill(); c.restore(); }
/* Le CRÂNE de dinosaure, à moitié dans la roche : (x, yBas), s */
function craneAl58P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#b08968'; c.beginPath(); c.ellipse(0,0,260,110,0,Math.PI,0); c.fill();
  c.fillStyle='#f1e3c2'; c.strokeStyle='#8a6d3b'; c.lineWidth=5; c.beginPath(); c.moveTo(-200,-20); c.quadraticCurveTo(-190,-150,-40,-170); c.quadraticCurveTo(120,-180,210,-90); c.lineTo(220,-40); c.lineTo(-200,-20); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#7a5c3a'; c.beginPath(); c.ellipse(-70,-100,34,26,0,0,7); c.fill(); c.beginPath(); c.ellipse(30,-110,20,30,0,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(60+i*18,-42); c.lineTo(68+i*18,-14); c.lineTo(76+i*18,-42); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
/* La BALANCE à deux plateaux, à l'équilibre : (x, y) le fléau, w ; renvoie les centres des plateaux [[xg, y], [xd, y]] */
function balanceAl58P(c,x,y,w,h=230,dp=90,pl=.2,vert=0,inc=0){ c.save(); c.strokeStyle='#adb5bd'; c.fillStyle='#868e96'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+h); c.stroke(); c.beginPath(); c.roundRect(x-80,y+h,160,22,8); c.fill();
  const cs=Math.cos(inc), sn=Math.sin(inc); /* inc > 0 : le fléau penche à GAUCHE */
  c.lineWidth=10; c.beginPath(); c.moveTo(x-w/2*cs,y+w/2*sn); c.lineTo(x+w/2*cs,y-w/2*sn); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.arc(x,y,14,0,7); c.fill();
  const P=[]; for(const sx of [-1,1]){ const px=x+sx*w/2*cs, ey=y-sx*w/2*sn, py=ey+dp; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(px,ey); if(vert){ c.lineWidth=4; c.moveTo(px-w*pl+4,ey); c.lineTo(px+w*pl-4,ey); c.moveTo(px-w*pl+4,ey); c.lineTo(px-w*pl+4,py); c.moveTo(px+w*pl-4,ey); c.lineTo(px+w*pl-4,py); } else { c.lineTo(px-w*(pl-.02),py); c.moveTo(px,ey); c.lineTo(px+w*(pl-.02),py); } c.stroke();
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(px-w*pl,py); c.lineTo(px+w*pl,py); c.quadraticCurveTo(px,py+40,px-w*pl,py); c.fill(); c.stroke(); P.push([px,py]); } c.restore(); return P; }
/* Un SAC, ou un POIDS, ou un MARTEAU, avec son étiquette : (x, yBas) */
function sacAl58P(c,x,yBas,w,txt,{alpha=1,coul='#c9a26b'}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w*.4,yBas); c.quadraticCurveTo(x-w*.55,yBas-w*.6,x-w*.18,yBas-w*.8); c.lineTo(x+w*.18,yBas-w*.8); c.quadraticCurveTo(x+w*.55,yBas-w*.6,x+w*.4,yBas); c.closePath(); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,x,yBas-w*.38,w*.3,'#212529'); c.restore(); }
function poidsAl58P(c,x,yBas,w,txt,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w*.38,-w*.62); c.lineTo(w*.38,-w*.62); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.arc(0,-w*.68,w*.12,Math.PI,0); c.stroke(); ecrire(c,txt,0,-w*.3,w*.26,'#fff'); c.restore(); }
function marteauAl58P(c,x,yBas,w,txt){ c.save(); c.translate(x,yBas); c.fillStyle='#8a5a2b'; c.strokeStyle='#3b2314'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.5,-w*.16,w*.8,w*.14,4); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(w*.22,-w*.34,w*.24,w*.34,4); c.fill(); c.stroke(); if(txt) ecrire(c,txt,-w*.1,-w*.42,w*.3,CRAIE.blanc); c.restore(); }
/* Une BARRE de schéma : (x, y) le coin gauche, w, h ; txt au milieu */
function barreAl58P(c,T,t,x,y,w,h,txt,coul,{tTxt=t,coulT=CRAIE.blanc,taille=null}={}){ if(T<t) return; const u=Math.min(1,(T-t)/.4); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-h/2,w*u,h,8); c.fill(); c.stroke();
  if(txt&&T>=tTxt&&u>=1) ecrire(c,txt,x+w/2,y+2,(taille||h*.62)*Math.min(1.08,zoom(T,tTxt,.3)),coulT); }
/* Le TRICÉRATOPS et le TYRANNOSAURE, de profil : (x, yBas) les pattes, L la longueur */
function triceraAl58P(c,x,yBas,L){ c.save(); c.translate(x,yBas); c.scale(L/200,L/200); c.fillStyle='#69b34c'; c.strokeStyle='#2b6a1e'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(200,-40); c.quadraticCurveTo(170,-30,140,-60); c.quadraticCurveTo(100,-110,40,-80); c.lineTo(10,-60); c.lineTo(30,-40); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-58,32,40,-.5,0,7); c.fill(); c.stroke(); c.fillStyle='#f1e3c2'; c.beginPath(); c.moveTo(-14,-78); c.lineTo(-40,-100); c.lineTo(-20,-70); c.fill(); c.beginPath(); c.moveTo(-26,-50); c.lineTo(-48,-56); c.lineTo(-26,-42); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-60,3.5,0,7); c.fill(); c.fillStyle='#69b34c'; for(const lx of [50,80,130,160]){ c.beginPath(); c.roundRect(lx-9,-50,18,50,5); c.fill(); c.stroke(); } c.restore(); }
function trexAl58P(c,x,yBas,L){ c.save(); c.translate(x,yBas); c.scale(L/300,L/300); c.fillStyle='#e8590c'; c.strokeStyle='#8f2d06'; c.lineWidth=5; c.lineJoin='round';
  c.beginPath(); c.moveTo(300,-70); c.quadraticCurveTo(220,-80,170,-120); c.quadraticCurveTo(110,-160,80,-170); c.lineTo(70,-130); c.quadraticCurveTo(130,-90,160,-60); c.quadraticCurveTo(220,-56,300,-70); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(0,-210,100,50,16); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(70,-195,5,0,7); c.fill(); c.strokeStyle='#8f2d06'; c.beginPath(); c.moveTo(6,-176); c.lineTo(70,-176); c.stroke();
  c.fillStyle='#e8590c'; c.strokeStyle='#8f2d06'; for(const lx of [160,200]){ c.beginPath(); c.roundRect(lx-11,-90,22,90,6); c.fill(); c.stroke(); } c.restore(); }
/* Le DÉSERT de pierres */
function desertAl58P(c){ c.fillStyle='#ffd8a8'; c.fillRect(-140,-60,1340,860); c.fillStyle='#e8a87c'; c.beginPath(); c.moveTo(-140,420); c.lineTo(120,260); c.lineTo(330,420); c.lineTo(620,300); c.lineTo(900,420); c.lineTo(1200,280); c.lineTo(1200,460); c.lineTo(-140,460); c.closePath(); c.fill();
  c.fillStyle='#d9a066'; c.fillRect(-140,450,1340,400); c.fillStyle='#b08968'; for(const [x,y,r] of [[60,520,26],[300,600,18],[520,560,22],[880,690,30]]){ c.beginPath(); c.ellipse(x,y,r*1.6,r,0,0,7); c.fill(); } }

FILMS['algebre-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.47, '01-remonter':16.635, '02-balance':11.61, '03-partage':12.12, '04-question':18.125, '04b-reponse':14.855, '05-question':21.545, '05b-reponse':17.965, '06-appris':10.0, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['algebre-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Gabin')-.08, tPal=m0('paléontologue'), tPin=m0('pinceau'), tPuz=m0('puzzle');
  const tNb=m1('nombre'), t5=m1('cinq'), t3=m1('trois'), t48=m1('quarante-huit'), tRem=m1('remonte'), t48b=m1('quarante-huit',2), tMo=m1('moins'), t3b=m1('trois',2), t45=m1('quarante-cinq'), tDiv=m1('Divisé'), t5b=m1('cinq',2), t9=m1('neuf');
  const tTr=m2('Trois'), tSac=m2('sac'), t6=m2('six'), t30=m2('trente'), tEn=m2("J'enlève"), t24=m2('vingt-quatre'), tPa=m2('partage'), t3o=m2('trois',2), t8=m2('huit');
  const t50=m3('Cinquante'), tDeux=m3('deux'), t10=m3('dix'), tEn3=m3("J'enlève"), t10b=m3('dix',2), t40=m3('quarante'), t2b=m3('deux',2), t20=m3('Vingt'), t30b=m3('trente');
  const t4Q=mq1('Quatre'), t2Q=mq1('deux'), tMaQ=mq1('marteau'), t26Q=mq1('vingt-six'), tComb=mq1('Combien'), tUnQ=mq1('un',2), tOsQ=mq1('os',2);
  const R1=w=>lettreT('04b-reponse',w), tEnR=mr1("J'enlève"), tMaR=mr1('marteau'), t24R=mr1('vingt-quatre'), tPaR=mr1('partage'), t4R=mr1('quatre'), t6R=mr1('six'), tAjR=mr1('ajoute'), tLeR=mr1("l'enlever"), tDoR=mr1('donne'), tEnsR=mr1('ensemble');
  const tTri=mq2('tricératops'), tTyr=mq2('tyrannosaure'), t21=mq2('vingt'), t5Q=mq2('cinq'), tPlQ=mq2('plus'), tComb2=mq2('Combien'), tTri2=mq2('tricératops',2);
  const R2=w=>lettreT('05b-reponse',w), tEn2=mr2("J'enlève"), t5r=mr2('cinq'), t16=mr2('seize'), tPa2=mr2('partage'), t2r=mr2('deux'), t8r=mr2('huit'), t13=mr2('treize'), t8b=mr2('huit',2), tPl2=mr2('plus',2), t13b=mr2('treize',2), t21r=mr2('vingt'), tOub=mr2('oublie'), tPar=mr2('partager'), tDon=mr2('donne'), tAut=mr2("l'autre");
  const tA1=mA('pars'), tA2=mA("J'enlève"), tA3=mA('partage'), rep1=tEnR-.12, rep2=tEn2-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un défi !',520,66,62,ORANGE); apprisAl58P(c,T,1,-30,200,['je pars de la fin','et je remonte'],tA1,{taille:72,coul:'#74c0fc'});
      apprisAl58P(c,T,2,-30,410,["j'enlève d'abord",'ce qui est en plus'],tA2,{taille:72});
      apprisAl58P(c,T,3,-30,620,['je partage, puis je vérifie'],tA3,{taille:72,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 21 − 5 = 16 ; 16 ÷ 2 = 8 ; 8 + 13 = 21 */
      ligneTA(c,T,205,85,[['21',rep2+.1],['−',tEn2,J],['5',t5r],['=',t16-.05],['16',t16]],96,{maxW:520});
      ligneTA(c,T,205,200,[['16',tPa2],['÷',t2r-.15,J],['2',t2r],['=',t8r-.05],['8',t8r,OK]],96,{maxW:520});
      ligneTA(c,T,205,315,[['8',t8b],['+',tPl2,J],['13',t13b],['=',t21r-.05],['21',t21r,OK]],96,{maxW:520});
      piegeTA(c,T,'A',-54,460,['il faut encore partager'],R2('A'),tOub,tPar+.4,{taille:54}); piegeTA(c,T,'C',-54,600,['13 : le tyrannosaure'],R2('C'),tDon,tAut+.4,{taille:54}); }
    else if(T>=q2){ /* bout à bout : 21 m ; le tyrannosaure 5 m de plus */
      const u=24, x0=-30; barreAl58P(c,T,t21,x0,78,21*u,64,'21 m','#5c7cfa',{tTxt:t21+.4});
      if(T>=tTri) triceraAl58P(c,x0,345,8*u); if(T>=tTyr) trexAl58P(c,x0+8*u,345,13*u);
      barreAl58P(c,T,tTri,x0,405,8*u,60,'?','#69b34c',{coulT:'#ffd43b'}); barreAl58P(c,T,tTyr,x0+8*u,405,8*u,60,'?','#e8590c',{coulT:'#ffd43b'}); barreAl58P(c,T,t5Q,x0+16*u,405,5*u,60,'+ 5 m','#f59f00',{taille:34});
      ligneTA(c,T,205,510,[['tricératops',tComb2],[':',tTri2],['?',tTri2+.1,J]],64,{maxW:500});
      gabinAl58P(c,40,1030,.8); }
    else if(T>=rep1){ /* 26 − 2 = 24 ; 24 ÷ 4 = 6 */
      ligneTA(c,T,205,90,[['26',tEnR],['−',tEnR+.2,J],['2',tMaR],['=',t24R-.05],['24',t24R]],100,{maxW:520});
      ligneTA(c,T,205,215,[['24',tPaR],['÷',t4R-.15,J],['4',t4R],['=',t6R-.05],['6',t6R,OK]],100,{maxW:520});
      et(c,T,t6R+.4,'6 kg par os',205,325,56,VERT);
      piegeTA(c,T,'A',-54,460,['26 + 2, puis ÷ 4'],R1('A'),tAjR,tLeR+.4,{taille:54}); piegeTA(c,T,'B',-54,600,['les 4 os ensemble'],R1('B'),tDoR,tEnsR+.4,{taille:54}); }
    else if(T>=q1){ /* 4 os pareils et un marteau de 2 kg : 26 kg */
      const P=balanceAl58P(c,215,110,400,240,180,.2,1); for(let i=0;i<4;i++) osAl58P(c,P[0][0]-37+(i%2)*74,P[0][1]-14-Math.floor(i/2)*30,68,0,{z:zoom(T,t4Q+i*.08,.25)});
      if(T>=tMaQ) marteauAl58P(c,P[0][0],P[0][1]-74,90,'2 kg'); poidsAl58P(c,P[1][0],P[1][1]-4,130,'26 kg',zoom(T,t26Q,.3));
      ligneTA(c,T,205,470,[['1',tUnQ],['os',tOsQ],[':',tOsQ+.1],['?',tOsQ+.2,J]],76,{maxW:500});
      gabinAl58P(c,40,1030,.8); }
    else if(T>=l3){ /* 50 os, deux musées, le second : 10 de plus */
      const u=16, x0=110; barreAl58P(c,T,t50,x0,120,50*u,70,'50 os','#5c7cfa');
      barreAl58P(c,T,tDeux,x0,250,20*u,70,T>=t20?'20':'?','#69b34c',{coulT:T>=t20?CRAIE.ok:'#ffd43b'}); barreAl58P(c,T,tDeux+.3,x0+20*u,250,20*u,70,T>=t30b?'20':'?','#4dabf7',{coulT:T>=t30b?CRAIE.ok:'#ffd43b'}); barreAl58P(c,T,t10,x0+40*u,250,10*u,70,'+ 10','#f59f00',{taille:40});
      if(T>=tDeux){ ecrire(c,'1er musée',x0+10*u,320,40,'#8ce99a'); ecrire(c,'2e musée',x0+35*u,320,40,'#74c0fc'); }
      ligneTA(c,T,520,430,[['50',tEn3],['−',tEn3+.2,J],['10',t10b],['=',t40-.05],['40',t40]],90); ligneTA(c,T,520,540,[['40',t2b-.4],['÷',t2b-.2,J],['2',t2b],['=',t20-.05],['20',t20,OK]],90);
      ligneTA(c,T,520,650,[['20',t30b-.5],['+',t30b-.35,J],['10',t30b-.2],['=',t30b-.05],['30',t30b,OK]],90); }
    else if(T>=l2){ /* la balance : 3 os + 6 kg = 30 kg */
      const inc=T<tTr?0:.11*Math.min(1,(T-tTr)/.6)*(T<t30?1:1-Math.min(1,(T-t30)/.8)), P=balanceAl58P(c,520,110,700,240,200,.25,0,inc); for(let i=0;i<3;i++){ const ox=P[0][0]-80+i*44; osAl58P(c,ox,P[0][1]-42,76,Math.PI/2,{z:zoom(T,tTr+i*.1,.25)}); if(T>=tTr+.3) ecrire(c,T>=t8?'8':'?',ox,P[0][1]+52,48,T>=t8?CRAIE.ok:'#ffd43b'); }
      if(T>=tSac) sacAl58P(c,P[0][0]+72,P[0][1]-2,80,T>=t6?'6 kg':'',{alpha:T>=tEn?1-Math.min(1,(T-tEn)/.6):1}); poidsAl58P(c,P[1][0],P[1][1]-4,140,T>=t24?'24 kg':'30 kg',zoom(T,t30,.3));
      ligneTA(c,T,520,480,[['30',tEn],['−',tEn+.2,J],['6',tEn+.4],['=',t24-.05],['24',t24]],100); ligneTA(c,T,520,610,[['24',tPa],['÷',t3o-.15,J],['3',t3o],['=',t8-.05],['8',t8,OK]],100); }
    else if(T>=l1){ /* ? × 5 + 3 = 48 ; on remonte */
      machineCA(c,T,520,190,1000,[['?',tNb],['',0],['48',t48]],[['× 5',t5],['+ 3',t3]],{taille:84,inverses:[['÷ 5',tDiv],['− 3',tMo]],trouves:[['9',t9],['45',t45],null]});
      ligneTA(c,T,520,470,[['48',t48b],['−',tMo,J],['3',t3b],['=',t45-.05],['45',t45]],104); ligneTA(c,T,520,600,[['45',tDiv],['÷',tDiv+.2,J],['5',t5b],['=',t9-.05],['9',t9,OK]],104);
      et(c,T,tRem,'je remonte',1040,375,52,ORANGE); }
    else { /* l'accroche : le désert de pierres */
      desertAl58P(c); craneAl58P(c,860,560,1.05); c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(80,640); c.lineTo(520,610); c.lineTo(560,720); c.lineTo(60,740); c.closePath(); c.fill();
      [[150,670,.2],[260,660,-.3],[380,665,.1],[470,650,.4]].forEach(([x,y,a],i)=>{ osAl58P(c,x,y,90,a); ecrire(c,String(i+1),x,y-38,30,'#212529'); });
      gabinAl58P(c,640,800,1.15,{brasD:[[110,-320],[160,-250]]}); c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(640+160*1.15,800-250*1.15); c.lineTo(640+215*1.15,800-200*1.15); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(640+222*1.15,800-193*1.15,10,7,.8,0,7); c.fill();
      et(c,T,finTitre+.08,'Gabin',20,62,58,BLEU); et(c,T,tPal,'paléontologue',140,160,52,VERT); if(T<tPuz) et(c,T,tPin,'au pinceau',120,262,50,ORANGE); else et(c,T,tPuz,'comme un puzzle',170,262,50,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien pèse',tComb,mq1('pèse')),ph(`un os${NBSP}?`,tUnQ,tOsQ)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['7 kg','sept'],['24 kg','vingt-quatre'],['6 kg','six']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`6${NBSP}kg`,t6R)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien mesure',tComb2,mq2('mesure',2)),ph(`le tricératops${NBSP}?`,mq2('le',2),tTri2)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['16 m','seize'],['8 m','huit'],['13 m','treize']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`8${NBSP}m`,t8r)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t9+.5,'Un défi<br>d\'algèbre');
  return { clips,FIN,titre:"Les os du paléontologue",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
