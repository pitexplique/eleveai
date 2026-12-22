/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 59 : « Les manchots de la soigneuse d'aquarium » (micro probleme_choisir_operation), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-choisir-operation-paysage.json.
   Maëlle, soigneuse d'aquarium. Réunir 45 + 32 = 77 ; écart 53 − 18 = 35 ; groupes 6 × 12 = 72 ; partage 72 ÷ 9 = 8.
   Q1 : 84 poissons, des seaux de 12, combien de seaux ? → A (84 ÷ 12 = 7). Q2 : petit manchot 9 kg, 14 kg de moins que son papa → C (9 + 14 = 23).
   Questions et réponses à x < 512. Ceinture blanche. Schémas en barres à l'échelle. Dessins propres à l'épisode (suffixe Pd59P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd59P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd59P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un POISSON (hareng) de profil : (x, y) le centre, w la longueur ; sens = 1 tête à droite ; a = l'inclinaison */
function poissonPd59P(c,x,y,w,{sens=1,coul='#ced4da',z=1,a=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; c.strokeStyle='#1c3f7a'; c.lineWidth=3.5;
  c.fillStyle=coul; c.beginPath(); c.moveTo(-34,0); c.lineTo(-52,-17); c.lineTo(-49,17); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(4,0,41,15,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(6,5,28,5,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(30,-3,3.4,0,7); c.fill(); c.restore(); }
/* Un SEAU de poissons : (x, yBas) le fond, w la largeur du bord ; n poissons, la queue en l'air ; txt = un nombre sur la plaque du seau */
function seauPd59P(c,x,yBas,w,{txt='',z=1,n=3,coul='#339af0',anse=true}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const h=w*.86; c.lineJoin='round'; c.lineCap='round';
  if(anse){ c.strokeStyle='#495057'; c.lineWidth=Math.max(3,w*.035); c.beginPath(); c.moveTo(-w*.47,-h+4); c.quadraticCurveTo(0,-h-w*.8,w*.47,-h+4); c.stroke(); }
  c.fillStyle='#1864ab'; c.strokeStyle='#1c3f7a'; c.lineWidth=Math.max(3,w*.035); c.beginPath(); c.ellipse(0,-h,w/2,w*.09,0,0,7); c.fill(); c.stroke();
  for(let i=0;i<n;i++){ const dx=(i-(n-1)/2)*w*.24, a=(i-(n-1)/2)*.32; c.save(); c.translate(dx,-h+w*.04); c.rotate(Math.PI/2+a); poissonPd59P(c,0,0,w*.5,{coul:i%2?'#a5d8ff':'#ced4da'}); c.restore(); }
  c.fillStyle=coul; c.strokeStyle='#1c3f7a'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.38,0); c.lineTo(-w*.38,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(-w*.46,-h*.86,w*.92,w*.05);
  if(txt){ c.fillStyle='#fff9db'; c.strokeStyle='#1c3f7a'; c.lineWidth=2; c.beginPath(); c.roundRect(-w*.3,-h*.68,w*.6,h*.44,8); c.fill(); c.stroke(); ecrire(c,txt,0,-h*.46+2,w*.32,'#212529'); }
  c.restore(); }
/* Un MANCHOT royal, de trois quarts : (x, yBas) les pattes, h la hauteur (largeur ≈ 0,76 h) ; sens = 1 regarde à droite ; ail = battement (0 à 1) ; penche = inclinaison */
function manchotPd59P(c,x,yBas,h,{sens=1,ail=0,z=1,penche=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(sens*k,k); c.rotate(penche); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(-8,-2.5,10,4.5,0,0,7); c.ellipse(12,-2.5,10,4.5,0,0,7); c.fill();
  c.fillStyle='#1b1f24'; c.save(); c.translate(-20,-62); c.rotate(.3+ail*.5); c.beginPath(); c.ellipse(0,18,7,24,0,0,7); c.fill(); c.restore();
  c.fillStyle='#262b33'; c.strokeStyle='#0b0d10'; c.lineWidth=2; c.beginPath(); c.ellipse(0,-42,25,40,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(7,-38,17,32,0,0,7); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(8,-68,12,8,0,0,7); c.fill();
  c.fillStyle='#262b33'; c.beginPath(); c.arc(4,-86,16,0,7); c.fill(); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(-4,-80,4,8,.3,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(15,-92); c.quadraticCurveTo(34,-89,39,-82); c.lineTo(15,-80); c.closePath(); c.fill(); c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(17,-84.5); c.lineTo(35,-83); c.lineTo(17,-80.5); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(10,-90,4.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(11,-90,2.3,0,7); c.fill();
  c.fillStyle='#1b1f24'; c.save(); c.translate(17,-62); c.rotate(-.12-ail*.6); c.beginPath(); c.ellipse(0,18,7,24,0,0,7); c.fill(); c.restore();
  c.restore(); }
/* Une TORTUE de mer, de profil : (x, yBas), w (hauteur ≈ 0,45 w) ; sens = 1 tête à droite */
function tortuePd59P(c,x,yBas,w,{sens=1,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; c.strokeStyle='#2b5d34'; c.lineWidth=3;
  c.fillStyle='#a9e34b'; c.beginPath(); c.ellipse(24,-8,20,7,.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-30,-6,14,6,-.4,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(48,-22,12,10,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(53,-25,2.4,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(0,-16,42,26,0,Math.PI,0); c.quadraticCurveTo(0,-6,-42,-16); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d8f5a2'; c.lineWidth=2.5; for(const a of [-22,0,22]){ c.beginPath(); c.moveTo(a-8,-34); c.lineTo(a+8,-34); c.lineTo(a+12,-22); c.lineTo(a-12,-22); c.closePath(); c.stroke(); }
  c.restore(); }
/* Maëlle, la soigneuse : combinaison bleue à bandes turquoise, bottes jaunes ; seau = {w, txt, n} à la main droite ; poisson = un poisson dans la main gauche levée */
function maellePd59P(c,x,yBas,s,{seau=null,poisson=false,brasD=null}={}){ const o={haut:'#1864ab',bas:'#1864ab',bottes:'#fab005',peau:'#e0ac69',cheveux:'#7a3e12',coupe:'long'};
  if(poisson) o.brasG=[[-100,-330],[-118,-420]]; if(brasD) o.brasD=brasD; else if(seau) o.brasD=[[84,-300],[96,-226]];
  persoPd59P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#3bc9db'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-392); c.lineTo(-46,-200); c.moveTo(46,-392); c.lineTo(46,-200); c.stroke();
  c.fillStyle='#3bc9db'; c.beginPath(); c.arc(-24,-352,9,0,7); c.fill();
  if(poisson) poissonPd59P(c,-120,-448,74,{sens:-1,a:.9});
  if(seau) seauPd59P(c,96,-226+1.26*seau.w,seau.w,{txt:seau.txt||'',n:seau.n??3});
  c.restore(); }
/* L'AQUARIUM : la grande vitre (poissons qui nagent, algues), le sol de rochers clairs, le bassin des manchots */
function aquariumPd59P(c,T){ c.fillStyle='#0b2e4f'; c.fillRect(-140,-60,1340,860);
  c.save(); c.beginPath(); c.roundRect(-80,24,1200,320,26); c.clip(); c.fillStyle='#1971c2'; c.fillRect(-80,24,1200,320); c.fillStyle='rgba(116,192,252,.35)'; c.fillRect(-80,24,1200,90);
  c.fillStyle='rgba(255,255,255,.08)'; for(const a of [80,420,760]){ c.beginPath(); c.moveTo(a,24); c.lineTo(a+90,24); c.lineTo(a+220,344); c.lineTo(a+40,344); c.closePath(); c.fill(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(-80,344); c.quadraticCurveTo(300,300,600,330); c.quadraticCurveTo(900,350,1120,310); c.lineTo(1120,344); c.closePath(); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=9; c.lineCap='round'; for(const a of [20,90,640,700,1010]){ c.beginPath(); c.moveTo(a,344); c.quadraticCurveTo(a+18*Math.sin(T*1.5+a),280,a+6,215+(a%50)); c.stroke(); }
  const P=[['#ffa94d',245,1],['#ffd43b',272,-1],['#f783ac',296,1],['#ced4da',258,1],['#ffa94d',284,-1],['#63e6be',236,-1]];
  P.forEach(([col,y,d],i)=>{ const x=((i*230+T*42*d)%1400+1400)%1400-160; poissonPd59P(c,x,y+8*Math.sin(T*2+i),54+(i%3)*12,{sens:d,coul:col}); });
  c.fillStyle='rgba(255,255,255,.5)'; for(let i=0;i<14;i++){ const x=(i*83)%1180-60, y=344-((T*50+i*61)%320); c.beginPath(); c.arc(x,y,3+i%3,0,7); c.fill(); }
  c.restore(); c.strokeStyle='#adb5bd'; c.lineWidth=14; c.beginPath(); c.roundRect(-80,24,1200,320,26); c.stroke();
  c.fillStyle='#dee2e6'; c.fillRect(-140,352,1340,460); c.fillStyle='#ced4da'; for(const [a,b,r] of [[-40,430,50],[120,400,36],[1060,410,60],[960,450,30],[60,690,40]]){ c.beginPath(); c.ellipse(a,b,r*1.5,r,0,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(910,575,236,84,0,0,7); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(910,578,214,70,0,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; for(let i=0;i<5;i++){ const x=790+i*55+12*Math.sin(T*1.4+i), y=560+(i%2)*26; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+16,y-8,x+32,y); c.stroke(); } }
/* Une BARRE du schéma : de x0 à x1 (u = la part tracée), en haut y, hauteur h ; txt au centre à tTxt ; vide = contour pointillé seul */
function barrePd59P(c,T,x0,x1,y,h,coul,{txt='',tTxt=0,u=1,vide=false,coulTxt='#f8f9fa',taille=null}={}){ if(u<=0) return; const xu=x0+(x1-x0)*Math.min(1,u); c.save(); c.lineWidth=4;
  if(vide){ c.setLineDash([16,10]); c.strokeStyle=coul; c.beginPath(); c.roundRect(x0,y,xu-x0,h,10); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.beginPath(); c.roundRect(x0,y,xu-x0,h,10); c.fill(); c.stroke(); }
  if(txt&&u>=1&&T>=tTxt) ecrire(c,txt,(x0+x1)/2,y+h/2+2,(taille||h*.6)*Math.min(1.08,zoom(T,tTxt,.35)),coulTxt);
  c.restore(); }
/* Une ACCOLADE horizontale de x0 à x1, à la hauteur y ; vers = 1 la pointe en bas, -1 en haut */
function accoladePd59P(c,x0,x1,y,vers=1,coul='#ffd43b'){ const m=(x0+x1)/2, h=16*vers; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+h,x0+18,y+h); c.lineTo(m-16,y+h); c.quadraticCurveTo(m,y+h,m,y+2*h); c.quadraticCurveTo(m,y+h,m+16,y+h); c.lineTo(x1-18,y+h); c.quadraticCurveTo(x1,y+h,x1,y); c.stroke(); c.restore(); }
/* Un grand BAC de poissons (question) : (x, yBas), w */
function bacPd59P(c,x,yBas,w,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const h=w*.36;
  for(let i=0;i<16;i++){ const fx=(((i*37)%100)/100-.5)*w*.78, fy=-h-4-((i*53)%34), a=(((i*71)%60)-30)/100; poissonPd59P(c,fx,fy,w*.24,{sens:i%2?1:-1,coul:i%3?'#ced4da':'#a5d8ff',a}); }
  c.fillStyle='#0c8599'; c.strokeStyle='#0b4f5c'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.44,0); c.lineTo(-w*.44,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=4; for(const f of [-.25,0,.25]){ c.beginPath(); c.moveTo(f*w,-h+8); c.lineTo(f*w*.9,-8); c.stroke(); } c.restore(); }
/* Le PÈSE-MANCHOT : un plateau bas avec un écran devant ; (x, yBas), w ; txt sur l'écran */
function balancePd59P(c,x,yBas,w,txt){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-52,w,52,8); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x-w/2-6,yBas-60,w+12,12,5); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.34,yBas-42,w*.68,34,6); c.fill(); if(txt) ecrire(c,txt,x,yBas-24,26,'#8ce99a'); c.restore(); }

FILMS['choisir-operation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.735, '01-reunir':11.47, '02-comparer':13.9, '03-groupes':13.17, '04-question':21.73, '04b-reponse':14.665, '05-question':19.715, '05b-reponse':15.33, '06-appris':16.145, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['choisir-operation'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:54px!important;white-space:nowrap;}'; document.head.append(s2); }
  const finTitre=m0('Maëlle')-.08, tSo=m0('soigneuse'), tNo=m0('nourrit'), tMa=m0('manchots'), tCh=m0('choisir'), tOp=m0('opération');
  const a45=m1('Quarante-cinq'), aPo=m1('poissons'), aMa=m1('matin'), a32=m1('trente-deux'), aSo=m1('soir'), aTo=m1('tout'), aRe=m1('réunis'), aAd=m1('addition'), a77=m1('Soixante-dix-sept');
  const b53=m2('Cinquante-trois'), bMa=m2('manchots'), b18=m2('dix-huit'), bTo=m2('tortues'), bCo=m2('Combien'), bLi=m2('lis'), bEc=m2('écart'), bSo=m2('soustraction'), b35=m2('trente-cinq');
  const c6=m3('Six'), cSe=m3('seaux'), c12=m3('douze'), cPo=m3('poissons'), cGr=m3('groupes'), cMu=m3('multiplie'), c72=m3('soixante-douze'), c72b=m3('Soixante-douze',2), cPa=m3('partagés'), c9=m3('neuf'), cDi=m3('divise'), c8=m3('huit'), cCh=m3('chacun');
  const dMa=mq1('Maëlle'), d84=mq1('quatre-vingt-quatre'), dSe=mq1('seaux'), d12=mq1('douze'), dCo=mq1('Combien'), dQu=mq1('Quel'), dCa=mq1('calcul');
  const R1=w=>lettreT('04b-reponse',w), eJe=mr1('Je'), eCo=mr1('combien'), eDa=mr1('dans'), e84=mr1('quatre-vingt-quatre'), eDi=mr1('divise'), e7=mr1('Sept'), eSe=mr1('seaux'), eB=R1('B'), eMu=mr1('multiplie'), ePo=mr1('poissons'), eC=R1('C'), eRem=mr1('remplit'), eSeau=mr1('seau');
  const fPe=mq2('petit'), fMa=mq2('manchot'), f9=mq2('neuf'), f14=mq2('quatorze'), fMo=mq2('moins'), fQue=mq2('que'), fPa=mq2('papa'), fQu=mq2('Quel'), fCa=mq2('calcul'), fDo=mq2('donne');
  const R2=w=>lettreT('05b-reponse',w), gLe=mr2('Le'), gPe=mr2('petit'), gPa=mr2('papa'), gPl=mr2('plus'), g9=mr2('neuf'), gPl2=mr2('plus',2), g14=mr2('quatorze'), g23=mr2('vingt-trois'), gA=R2('A'), gPi=mr2('piéger'), gMo2=mr2('moins',2), gB=R2('B'), gMu=mr2('multiplie'), gEg=mr2('égaux');
  const hDe=mA('demande'), hRe=mA('Réunir'), hPl=mA('plus'), hEc=mA('écart'), hMo=mA('moins'), hGr=mA('groupes'), hFo=mA('fois'), hPa=mA('partage'), hDi=mA('divisé'), hDs=mA('dessin');
  const rep1=eJe-.12, rep2=gLe-.12;
  /* les manchots de l'accroche : [x, yBas, h, sens] ; un poisson lancé : de la main levée vers le bec */
  const BANDE=[[100,714,180,1],[238,700,158,1],[565,708,190,-1],[695,716,168,-1],[822,700,150,-1]];
  const lancer=(c,T,t,xb,yb)=>{ const u=(T-t)/.75; if(u<0||u>1) return; const x0=380-118*.72, y0=705-448*.72; poissonPd59P(c,x0+(xb-x0)*u,y0+(yb-y0)*u-150*Math.sin(Math.PI*u),62,{sens:xb<x0?-1:1,a:(u-.5)*2}); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'choisir l’opération',520,62,62,ORANGE); apprisPd59P(c,T,1,-30,190,[`qu’est-ce que je cherche${NBSP}?`],hDe,{taille:64,coul:'#74c0fc'});
      apprisPd59P(c,T,2,-30,330,[],hRe); ligneTA(c,T,36,330,[['réunir',hRe,'#ffc078'],['+',hPl,J]],64,{align:'left'}); ligneTA(c,T,560,330,[['écart',hEc,'#ffc078'],['−',hMo,J]],64,{align:'left'});
      ligneTA(c,T,36,425,[['groupes',hGr,'#ffc078'],['×',hFo,J]],64,{align:'left'}); ligneTA(c,T,560,425,[['partage',hPa,'#ffc078'],['÷',hDi,J]],64,{align:'left'});
      apprisPd59P(c,T,3,-30,575,['un petit dessin',`contre les pièges${NBSP}!`],hDs,{taille:64,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* deux barres : le papa pèse 9 + 14 = 23 kg */
      const u=19, x0=60; if(T>=gPe) ecrire(c,'petit',-62,82,46,'#74c0fc','left'); barrePd59P(c,T,x0,x0+9*u,52,60,'#1c7ed6',{txt:'9 kg',tTxt:g9,u:T>=gPe?Math.min(1,(T-gPe)/.4):0});
      if(T>=gPa) ecrire(c,'papa',-62,182,46,'#ffc078','left'); barrePd59P(c,T,x0,x0+9*u,152,60,'#1c7ed6',{txt:'9 kg',tTxt:g9,u:T>=gPa?Math.min(1,(T-gPa)/.4):0}); barrePd59P(c,T,x0+9*u,x0+23*u,152,60,'#e8590c',{txt:'14 kg',tTxt:g14,u:T>=gPl?Math.min(1,(T-gPl)/.6):0});
      if(T>=g23){ accoladePd59P(c,x0,x0+23*u,222,1,OK); ecrire(c,'23 kg',x0+11.5*u,296,60*Math.min(1.08,zoom(T,g23,.35)),OK); }
      ligneTA(c,T,200,390,[['9',g9],['+',gPl2,J],['14',g14],['=',g23-.05],['23 kg',g23,OK]],92,{maxW:560});
      piegeTA(c,T,'A',-54,522,['piégé par les mots',`«${NBSP}de moins${NBSP}»`],gA,gPi,gMo2+.4,{taille:50,maxW:500}); piegeTA(c,T,'B',-54,645,['pas des groupes','égaux'],gB,gMu,gEg+.3,{taille:50,maxW:500}); }
    else if(T>=q2){ /* le pèse-manchot : petit 9 kg, papa ? */
      ligneTA(c,T,215,62,[['petit',fPe,'#74c0fc'],['manchot',fMa,'#74c0fc'],[':',f9],['9 kg',f9]],62,{maxW:580}); ligneTA(c,T,215,152,[['14 kg',f14],['de moins',fMo,'#faa2c1']],62,{maxW:580}); ligneTA(c,T,215,240,[['que son papa',fQue,'#faa2c1']],62,{maxW:580});
      maellePd59P(c,30,692,.55,{brasD:[[96,-300],[150,-262]]}); balancePd59P(c,232,692,150,T>=f9?'9 kg':''); manchotPd59P(c,232,632,110,{sens:1,ail:.3+.3*Math.sin(T*3)});
      manchotPd59P(c,420,692,200,{sens:-1,ail:.2,penche:.03*Math.sin(T*1.5)}); if(T>=fPa) et(c,T,fPa,`papa${NBSP}:${NBSP}?`,380,438,48,ORANGE); }
    else if(T>=rep1){ /* 84 ÷ 12 = 7 seaux */
      et(c,T,eCo,'combien de fois 12',215,50,48,BLEU); et(c,T,e84,`dans 84${NBSP}?`,215,140,48,BLEU);
      ligneTA(c,T,215,248,[['84',eDi-.2],['÷',eDi,J],['12',eDi+.2],['=',e7-.05],['7',e7,OK]],100,{maxW:560});
      for(let i=0;i<7;i++){ const t=e7+i*.08; if(T>=t) seauPd59P(c,215+(i-3)*80,402,60,{z:zoom(T,t,.25),n:3}); } et(c,T,eSe,'7 seaux',215,455,50,VERT);
      piegeTA(c,T,'B',-54,575,['plus de seaux',`que de poissons${NBSP}!`],eB,eMu,ePo+.4,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,682,['un seul seau rempli'],eC,eRem,eSeau+.3,{taille:50,maxW:500}); }
    else if(T>=q1){ /* 84 poissons, des seaux de 12 */
      et(c,T,d84,'84 poissons',215,55,50,ROSE); if(T>=d12) et(c,T,d12,'des seaux de 12',215,140,50,BLEU); et(c,T,dCo,`combien de seaux${NBSP}?`,215,225,50,ORANGE);
      maellePd59P(c,40,692,.55,{seau:{w:150,txt:T>=d12?'12':'',n:3}}); if(T>=dMa) bacPd59P(c,335,692,280,zoom(T,dMa,.3)); }
    else if(T>=l3){
      if(T<c72b){ /* 6 seaux de 12 poissons : des groupes égaux */
        ligneTA(c,T,520,62,[['6',c6],['seaux',cSe],['de',c12-.1],['12',c12],['poissons',cPo]],72,{maxW:900});
        for(let i=0;i<6;i++){ const t=c6+.1+i*.08; if(T>=t) seauPd59P(c,95+i*170,320,124,{z:zoom(T,t,.25),txt:T>=c12?'12':''}); }
        et(c,T,cGr,'des groupes égaux',520,410,56,VERT); ligneTA(c,T,520,575,[['6',cMu],['×',cMu,J],['12',cMu+.15],['=',c72-.05],['72',c72,OK]],120); }
      else { /* 72 poissons partagés entre 9 manchots */
        seauPd59P(c,55,322,150,{txt:'72',n:4}); et(c,T,c72b,'72 poissons',60,70,50,ROSE); et(c,T,cPa,'je partage',640,70,54,ORANGE);
        for(let i=0;i<9;i++){ const t=c9+i*.06; if(T>=t){ manchotPd59P(c,215+i*105,330,125,{sens:-1,z:zoom(T,t,.25),ail:.2+.2*Math.sin(T*4+i)}); if(T>=c8) ecrire(c,'8',215+i*105-6,178,46*Math.min(1.08,zoom(T,c8+i*.04,.3)),OK); } }
        et(c,T,c9+.3,'9 manchots',420,410,52,BLEU); et(c,T,cCh,'8 chacun',860,410,54,VERT);
        ligneTA(c,T,520,575,[['72',cDi-.2],['÷',cDi,J],['9',cDi+.15],['=',c8-.05],['8',c8,OK]],120); } }
    else if(T>=l2){ /* l'écart : 53 manchots, 18 tortues */
      const u=16, x0=120; if(T>=b53){ manchotPd59P(c,30,180,104,{sens:1,z:zoom(T,b53,.3)}); ecrire(c,'manchots',40,216,48,'#ced4da'); } barrePd59P(c,T,x0,x0+53*u,92,76,'#1c7ed6',{txt:'53',tTxt:b53,u:T>=b53?Math.min(1,(T-b53)/.5):0});
      if(T>=b18){ tortuePd59P(c,32,334,120,{z:zoom(T,b18,.3)}); ecrire(c,'tortues',40,372,48,'#ced4da'); } barrePd59P(c,T,x0,x0+18*u,262,76,'#2f9e44',{txt:'18',tTxt:b18,u:T>=b18?Math.min(1,(T-b18)/.4):0});
      if(T>=bCo){ barrePd59P(c,T,x0+18*u+8,x0+53*u,262,76,J,{vide:true,txt:T>=b35?'35':'?',tTxt:T>=b35?b35:bCo,coulTxt:T>=b35?OK:J,taille:56}); c.save(); c.setLineDash([8,8]); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(x0+18*u,176); c.lineTo(x0+18*u,258); c.stroke(); c.restore(); }
      if(T>=bEc){ accoladePd59P(c,x0+18*u+8,x0+53*u,350,1,OK); }
      if(T>=bLi&&T<bEc) et(c,T,bLi,`je lis «${NBSP}de plus${NBSP}»`,688,440,54,ROSE); if(T>=bEc) et(c,T,bEc,'je cherche un écart',688,440,54,VERT);
      ligneTA(c,T,360,595,[['53',bSo],['−',bSo+.15,J],['18',bSo+.3],['=',b35-.05],['35',b35,OK]],110); et(c,T,bSo,'soustraction',925,595,52,ORANGE); }
    else if(T>=l1){ /* réunir : 45 + 32 = 77 */
      if(T>=a45) seauPd59P(c,40,232,130,{z:zoom(T,a45,.3)}); ligneTA(c,T,330,110,[['45',a45],['poissons',aPo]],76,{maxW:420}); ligneTA(c,T,330,195,[['le matin',aMa,'#ffc078']],60);
      if(T>=a32) seauPd59P(c,690,232,130,{z:zoom(T,a32,.3)}); ligneTA(c,T,920,110,[['32',a32]],76); ligneTA(c,T,920,195,[['le soir',aSo,'#ffc078']],60);
      const u=11.2, x0=-40; barrePd59P(c,T,x0,x0+45*u,392,70,'#1c7ed6',{txt:'45',tTxt:a45,u:T>=a45?Math.min(1,(T-a45)/.5):0}); barrePd59P(c,T,x0+45*u,x0+77*u,392,70,'#e8590c',{txt:'32',tTxt:a32,u:T>=a32?Math.min(1,(T-a32)/.5):0});
      if(T>=aTo){ if(T<a77) barrePd59P(c,T,x0,x0+77*u,300,70,J,{vide:true,txt:'?',tTxt:aTo,coulTxt:J,taille:56}); else barrePd59P(c,T,x0,x0+77*u,300,70,'#2b8a3e',{txt:'77',tTxt:a77}); }
      et(c,T,aTo,`en tout${NBSP}?`,985,335,48,ORANGE); et(c,T,aRe,'je réunis',985,427,48,BLEU);
      ligneTA(c,T,360,600,[['45',aAd],['+',aAd+.15,J],['32',aAd+.3],['=',a77-.05],['77',a77,OK]],110); et(c,T,aAd,'addition',925,600,54,VERT); }
    else { /* l'accroche : l'aquarium, Maëlle et ses manchots */
      aquariumPd59P(c,T); const lance=(T>=tNo&&T<tNo+.75)||(T>=tMa&&T<tMa+.75);
      maellePd59P(c,380,705,.72,{seau:{w:120,n:3},poisson:!lance});
      BANDE.forEach(([x,y,h,s],i)=>manchotPd59P(c,x+5*Math.sin(T*2.6+i*1.3),y,h,{sens:s,ail:.5+.5*Math.sin(T*5+i*2),penche:.07*Math.sin(T*3.2+i*1.7)}));
      lancer(c,T,tNo,100+.37*180,714-.85*180); lancer(c,T,tMa,565-.37*190,708-.85*190);
      et(c,T,finTitre+.08,'Maëlle',200,70,58,BLEU); et(c,T,tSo,'soigneuse d’aquarium',330,172,50,VERT); et(c,T,tMa,'ses manchots',880,440,52,ROSE);
      et(c,T,tCh,'la bonne opération',850,88,48,ORANGE); if(T>=tOp) ecrire(c,'+   −   ×   ÷',870,170,76*Math.min(1.08,zoom(T,tOp,.4)),'#ffd43b'); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph(`Combien de seaux${NBSP}?`,dCo,mq1('de',2),mq1('seaux',2)),ph(`Quel calcul${NBSP}?`,dQu,dCa)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['84 ÷ 12','quatre-vingt-quatre',2],['84 × 12','quatre-vingt-quatre',3],['84 − 12','quatre-vingt-quatre',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`84 ÷ 12 = 7${NBSP}seaux`,e84,eDi,eDi,e7,e7)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Quel calcul donne',fQu,fCa,fDo),ph(`le poids du papa${NBSP}?`,mq2('le'),mq2('poids'),mq2('du'),mq2('papa',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['14 − 9','quatorze',2],['14 × 9','quatorze',3],['9 + 14','neuf',4]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`9 + 14 = 23${NBSP}kg`,g9,gPl2,g14,g23,g23)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+4,'Choisir la bonne<br>opération');
  return { clips,FIN,titre:"Les manchots de la soigneuse d'aquarium",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
