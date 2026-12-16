/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 16 : « La dent de la prothésiste », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-valeur-chiffre-paysage.json.
   Sonia mesure ses fausses dents : 8,436 mm = 8 unités, 4 dixièmes, 3 centièmes, 6 millièmes.
   Q1 : 7,259, le 5 ? A 5 dixièmes, B 5 millièmes, C 5 centièmes → C. Q2 : le 4 vaut 4 millièmes ? A 6,014, B 6,41, C 6,041 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND16P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND16P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND16P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND16P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND16P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND16P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND16P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND16P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND16P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
  const N={c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes',mi:'millièmes'}, K={c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7',mi:'#ffe066'};
  const n=rangs.length, h=Math.min(w*1.12,190), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font='800 100px "Segoe UI"'; const tM=w*90/Math.max(...rangs.map(r=>c.measureText(N[r]).width)); if(tM<tE&&tM>=tE*.8) tE=tM; c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0+i*w,y-h/2,w,h); if(lu[r]){ const lg=c.measureText(N[r]).width+16; c.fillStyle='rgba(255,212,59,.34)'; c.fillRect(x0+i*w,y-h/2,w,h); c.beginPath(); c.roundRect(X(i)-lg/2,yN(i)-tE*.62,lg,tE*1.2,9); c.fill(); } }); c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,i===iu+1&&T>=tV?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,v,t0,t1,coul] of chif) if(T>=t){ const q=v==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(v==null?0:(X(v)-X(i))*e); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul||K[rangs[i]]); }
  if(T>=tV){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15*Math.min(1.2,zoom(T,tV,.4)),'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND16P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-42,-110,38,14); c.fillRect(4,-110,38,14); }
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,combi?225:205,28); c.fill(); c.stroke();
  if(combi){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-165); c.stroke(); }
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-61,-290,122,16); c.fillRect(-61,-225,122,16); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='casquette'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='pompier'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-466,60,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-470,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,-524,16,50,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-486,10,0,7); c.fill(); }
  if(coiffe==='velo'){ c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-462); c.quadraticCurveTo(-48,-520,0,-522); c.quadraticCurveTo(50,-520,52,-462); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(d*.8,-512); c.lineTo(d*1.3,-472); c.stroke(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  if(masque){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-436,52,32,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-428); c.lineTo(-42,-438); c.moveTo(26,-428); c.lineTo(42,-438); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); } c.restore(); }
/* Une DENT (molaire) : (x, y) = le centre, s = l'échelle (≈ 150 px de haut à s = 1) */
function dentND16P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#fffdf5'; c.strokeStyle='#b8a88a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-56,-38); c.quadraticCurveTo(-54,-76,-24,-66); c.quadraticCurveTo(0,-54,24,-66); c.quadraticCurveTo(54,-76,56,-38); c.quadraticCurveTo(58,0,44,24); c.quadraticCurveTo(38,78,24,76); c.quadraticCurveTo(12,74,8,28); c.quadraticCurveTo(0,16,-8,28); c.quadraticCurveTo(-12,74,-24,76); c.quadraticCurveTo(-38,78,-44,24); c.quadraticCurveTo(-58,0,-56,-38); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d9ccb0'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-40); c.quadraticCurveTo(0,-26,26,-40); c.stroke(); c.restore(); }
/* Le PIED À COULISSE qui serre la dent : (x, y) = le centre de la dent, s ; l'écran affiche txt */
function coulisseND16P(c,x,y,s,txt){ const bx=x-86*s, by=y-196*s; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(bx-30*s,by,360*s,44*s,6); c.fill(); c.stroke(); for(let k=0;k<24;k++){ c.beginPath(); c.moveTo(bx+(210+k*4.7)*s,by+44*s); c.lineTo(bx+(210+k*4.7)*s,by+(k%5?32:24)*s); c.lineWidth=2; c.stroke(); } c.lineWidth=4;
  for(const g of [1,-1]){ const X=x+g*58*s; c.beginPath(); c.moveTo(X,by+20*s); c.lineTo(X+g*40*s,by+20*s); c.lineTo(X+g*34*s,y-10*s); c.lineTo(X,y+44*s); c.closePath(); c.fill(); c.stroke(); } dentND16P(c,x,y,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-34*s,by-34*s,236*s,92*s,12); c.fill(); c.stroke(); c.fillStyle='#d3f9d8'; c.beginPath(); c.roundRect(x-22*s,by-22*s,212*s,68*s,8); c.fill(); if(txt){ const t=48*s, l=texteVND16P(c,txt,0,0,t,'','',false), k=Math.min(1,196*s/l); texteVND16P(c,txt,x+84*s-l*k/2,by+13*s,t*k,'#212529'); } }
/* Trois nombres dans UN tableau (unités, dixièmes, centièmes, millièmes), une ligne par choix ; lignes = [['A', t, '6014', rang éclairé, te, couleur], …] */
function troisLignesND16P(c,T,x0,y,w,h,lignes){ const N=['unités','dixièmes','centièmes','millièmes'], K=['#74c0fc','#63e6be','#e599f7','#ffe066']; N.forEach((s,i)=>ecrire(c,s,x0+w*(i+.5),y-(i%2?66:26),34,K[i])); c.strokeStyle='#f8f9fa';
  lignes.forEach(([L,t,s,r,te,coul],j)=>{ const yy=y+j*h; ecrire(c,L,x0-40,yy+h/2+3,60,'#f8f9fa'); if(T>=te){ c.fillStyle=coul; c.fillRect(x0+r*w,yy,w,h); } c.lineWidth=4; c.strokeRect(x0,yy,w*4,h); c.lineWidth=3; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(x0+i*w,yy); c.lineTo(x0+i*w,yy+(i===1?h*.55:h)); c.stroke(); } if(T<t) return; [...s].forEach((ch,i)=>ecrire(c,ch,x0+w*(i+.5),yy+h/2+4,h*.74,K[i])); ecrire(c,',',x0+w,yy+h*.56,h*.86,'#ff6b6b'); }); }
/* Sonia, blouse blanche et lunettes-loupes, les deux mains sur son ouvrage */
function persoLoupesND16P(c,x,yBas,s,T){ persoND16P(c,x,yBas,s,{peau:'#c68642',haut:'#f8f9fa',bas:'#74c0fc',coupe:'chignon',cheveux:'#2b1a10',gants:'#a5d8ff',mains:[[-42,-250],[58,-262+3*Math.sin(T*7)]]}); c.strokeStyle='#343a40'; c.lineWidth=5*s; for(const d of [-16,16]){ c.fillStyle='rgba(165,216,255,.65)'; c.beginPath(); c.arc(x+d*s,yBas-444*s,14*s,0,7); c.fill(); c.stroke(); } }

FILMS['valeur-chiffre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.855,'01-tableau':10.84,'02-trois':6.43,'03-six':6.095,'04-question':18.05,'04b-reponse':11.505,'05-question':17.475,'05b-reponse':13.415,'06-appris':9.97,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['valeur-chiffre'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:92px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Sonia')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND16P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND16P(c,T,parts,x,y,taille,o), R4=['u','di','ce','mi'];
    if(T>=ap){ ardoise(c);
      et(mA('valeur'),"la valeur d'un chiffre dépend de son rang",528,110,62,ROUGE,{maxW:1180,lueur:T<mA('Dans')?1:0});
      const t=mA('huit'), a=mA('quatre',2), b=mA('trois'), d=mA('six'); if(T>=t) tableauND16P(c,T,528,410,205,R4,[[t,'8',0],[t,'4',1],[t,'3',2],[t,'6',3]],{tV:t,tE:46,lu:{di:T>=a&&T<b,ce:T>=b&&T<d,mi:T>=d}});
      li([[a,'4 dixièmes','#087f5b'],[b,' · '],[b,'3 centièmes','#9c36b5'],[d,' · '],[d,'6 millièmes',ORANGE]],528,615,66,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ ardoise(c); /* Q2 : le 4 vaut 4 millièmes ? */
      if(T<r2){ const t=n2('quatre'); if(T>=t) ecrire(c,'4',205,170,250,'#ffe066'); et(n2('quatre',2),['vaut',`4 millièmes${NBSP}?`],205,400,74,ROSE,{lueur:1,maxW:560}); dentND16P(c,205,600,1.05); }
      else { const a=p2('millièmes'), b=p2('dixièmes'), d=p2('centièmes'); troisLignesND16P(c,T,-5,120,113,118,[['A',p2('six'),'6014',3,p2('troisième'),'rgba(105,219,124,.45)'],['B',P2('B'),'641',1,b,'rgba(255,107,107,.42)'],['C',P2('C'),'6041',2,d,'rgba(255,107,107,.42)']]);
        if(T<b) et(a,'A : 4 millièmes',205,570,64,VERT,{maxW:570,lueur:1}); et(b,'✗ B : 4 dixièmes',205,545,54,ROUGE,{maxW:570}); et(d,'✗ C : 4 centièmes',205,648,54,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ ardoise(c); /* Q1 : 7,259 mm, que vaut le 5 ? */
      if(T<r1){ coulisseND16P(c,130,420,1.28,T>=n1('sept')?`7,259${NBSP}mm`:null); et(n1('cinq'),`que vaut le 5${NBSP}?`,205,635,66,ROSE,{lueur:1,maxW:560}); }
      else { const a=p1('Deux'), b=p1('cinq'), d=p1('neuf'), e=p1('cinq',2), A1=P1('A'), B1=P1('B');
        tableauND16P(c,T,205,235,138,R4,[[r1,'7',0],[r1,'2',1],[r1,'5',2],[r1,'9',3]],{tE:40,lu:{di:(T>=a&&T<b)||(T>=A1&&T<B1),ce:(T>=b&&T<d)||(T>=e&&T<A1),mi:(T>=d&&T<e)||T>=B1}});
        li([[e,'le 5'],[p1('vaut'),' → '],[p1('cinq',3),'5 centièmes',VERT]],205,400,66,{maxW:570,lueur:T<A1?1:0}); et(A1,'✗ A : 1er rang',205,525,54,ROUGE,{maxW:570}); et(B1,'✗ B : 3e rang',205,635,54,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l1){ ardoise(c); /* 01-03 : 8,436 dans le tableau ; le 3, puis le 6 */
      const t=m1('huit'), tt=m1('tableau'), u=m1('huit',2), d=m1('quatre',2), ce=m1('trois'), mi=m1('six'); coulisseND16P(c,25,430,1,T>=t?`8,436${NBSP}mm`:null);
      if(T>=tt) tableauND16P(c,T,725,330,200,R4,[[tt,'8',0],[tt,'4',1],[tt,'3',2],[tt,'6',3]],{tV:tt,tE:46,lu:{u:T>=u&&T<d,di:T>=d&&T<ce,ce:(T>=ce&&T<mi)||(T>=l2&&T<l3),mi:(T>=mi&&T<l2)||T>=l3}});
      if(T<l2) { li([[u,'8 unités',BLEU],[d,' · '],[d,'4 dixièmes','#087f5b']],725,525,64,{maxW:790}); li([[ce,'3 centièmes','#9c36b5'],[mi,' · '],[mi,'6 millièmes',ORANGE]],725,640,64,{maxW:790}); }
      else if(T<l3) li([[m2('vaut'),'3 centièmes','#9c36b5'],[m2('zéro'),' = '],[m2('zéro'),'0,03']],725,545,84,{maxW:790,lueur:T>=m2('zéro',2)?1:0});
      else li([[m3('six',2),'6 millièmes',ORANGE],[m3('zéro'),' = '],[m3('zéro'),'0,006']],725,545,84,{maxW:790,lueur:T>=m3('zéro',3)?1:0});
      tab.maj(); return; }

    /* l'accroche : l'atelier clair de Sonia */
    c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#bfe3ff'; c.strokeStyle='#fff'; c.lineWidth=14; c.beginPath(); c.roundRect(700,148,380,185,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(890,148); c.lineTo(890,333); c.stroke();
    c.fillStyle='#c8956c'; c.fillRect(-90,235,300,16); for(let k=0;k<4;k++) dentND16P(c,-45+k*72,196,.46);
    persoLoupesND16P(c,390,745,1.12,T); c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,560,1300,170,8); c.fill(); c.stroke();
    dentND16P(c,390,468,.78); c.save(); c.translate(462,440+4*Math.sin(T*7)); c.rotate(-.5); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-30,-5,60,10,4); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(24,-9,84,18,8); c.fill(); c.restore();
    coulisseND16P(c,800,600,.95,T>=m0('millième')?`8,436${NBSP}mm`:null);
    et(m0('Sonia'),'Sonia',150,95,66,ROSE); et(m0('prothésiste'),'prothésiste dentaire',640,75,60,VERT); et(m0('dents'),'fausses dents',100,320,50,ORANGE); et(m0('millième'),'au millième de mm',180,640,54,BLEU);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Dans 7,259,',n1('sept'),n1('deux')),ph('que vaut',n1('Que'),n1('vaut')),ph(`le chiffre 5${NBSP}?`,n1('le'),n1('chiffre'),n1('cinq'))],['5 dixièmes','5 millièmes','5 centièmes'],[ph('Le 5 est au rang',p1('cinq')),ph('des centièmes.',p1('centièmes'))]),
    question('05-question','05b-reponse','A',[ph('Dans quel nombre',n2('Dans'),n2('quel'),n2('nombre')),ph('le chiffre 4 vaut-il',n2('le'),n2('chiffre'),n2('quatre'),n2('vaut-il')),ph(`4 millièmes${NBSP}?`,n2('quatre',2),n2('millièmes'))],['6,014','6,41','6,041'],[ph('Le 4 est au 3e rang',p2('quatre')),ph('après la virgule.',p2('après'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,q1-.3,'8,436&nbsp;mm&nbsp;:<br>que vaut<br>le 3&nbsp;?');
  return { clips,FIN,titre:"La dent de la prothésiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
