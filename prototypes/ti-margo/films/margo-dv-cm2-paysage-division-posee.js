/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 32 : « Les sacs du fermier »
   (micro division_posee), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-posee-paysage.json.
   Tom partage 1 248 kg de blé en 4 gros sacs : potence, 12 centaines → 3, 4 dizaines → 1, 8 unités → 2 : 312 kg ; 312 × 4 = 1 248.
   Q1 : 624 ÷ 6 : A 618, B 104, C 3 744 → B (le 0 du quotient en rouge). Q2 : 852 ÷ 3 : A 210, B 2 556, C 284 → C (restes en rouge).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV32P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV32P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV32P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV32P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La POTENCE de la division posée (même dessin dans les épisodes 32, 33 et 34) : dividende à gauche, diviseur en haut à droite, quotient dessous.
   x = le trait vertical, y = le milieu de la ligne du dividende, t0 = la hauteur des chiffres ; extra = colonnes gardées après le dividende (dixièmes, centièmes) ;
   div, par = [instant, 'texte'] ; quot = [[instant, 'chiffre ou virgule', couleur?], …] ;
   restes = [{i: colonne, t, txt, d:{t, txt, src?}}] : le reste en petit et en rouge, puis le chiffre descendu à côté (src = il descend du dividende) ;
   prises = [{a, b, t0, t1, r?}] : les chiffres que l'on divise s'éclairent (r = la ligne de reste, sinon le dividende) ; rougeV = la virgule du dividende rougit. */
function potenceDV32P(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
  const col=t0*.66, vir=t0*.34, esp=t0*.24, X=[], car=[...div[1]], tr=t0*.8, pas=t0*.98, yR=k=>y+pas*(k+1);
  const large=car.reduce((a,ch)=>a+(ch===','?vir:/\d/.test(ch)?col:esp),0); let xx=x-t0*.28-extra*col-large; const pos=[];
  car.forEach(ch=>{ const w=ch===','?vir:/\d/.test(ch)?col:esp; pos.push(xx+w/2); if(/\d/.test(ch)) X.push(xx+w/2); xx+=w; });
  for(let k=0;k<extra;k++) X.push(xx+col*(k+.5));
  for(const p of prises) if(T>=p.t0&&T<p.t1){ const yy=p.r==null?y:yR(p.r); c.fillStyle='rgba(255,212,59,.32)'; c.beginPath(); c.roundRect(X[p.a]-col*.52,yy-t0*.5,X[p.b]-X[p.a]+col*1.04,t0*1.0,t0*.16); c.fill(); }
  if(T>=div[0]) car.forEach((ch,i)=>{ if(ch===','&&T>=rougeV) ecrire(c,ch,pos[i],y,t0*1.15*Math.min(1.3,zoom(T,rougeV,.5)),CRAIE.faux); else ecrire(c,ch,pos[i],y,t0,CRAIE.blanc); });
  if(T<par[0]) return X;
  const wQ=Math.max(largeQ,quot.reduce((a,q)=>a+(q[1]===','?vir:col),0),par[1].length*col)+t0*.5;
  c.save(); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t0*.065); c.lineCap='round'; c.beginPath(); c.moveTo(x,y-t0*.58); c.lineTo(x,Math.max(y+t0*1.75,rangs?yR(rangs-1)+t0*.45:0)); c.moveTo(x,y+t0*.62); c.lineTo(x+wQ,y+t0*.62); c.stroke(); c.restore();
  [...par[1]].forEach((ch,i)=>ecrire(c,ch,x+t0*.3+col*(i+.5),y,t0*Math.min(1.1,zoom(T,par[0],.4)),CRAIE.r0));
  let q=x+t0*.3; for(const [t,ch,coul] of quot){ const w=ch===','?vir:col; if(T>=t) ecrire(c,ch,q+w/2,y+t0*1.22,(ch===','?1.15:1)*t0*Math.min(1.3,zoom(T,t,.5)),coul||CRAIE.ok); q+=w; }
  restes.forEach((r,k)=>{ if(T>=r.t) ecrire(c,r.txt,X[r.i],yR(k),tr*Math.min(1.25,zoom(T,r.t,.5)),CRAIE.faux);
    if(r.d&&T>=r.d.t){ const u=entreE(T,r.d.t,r.d.t+.55), e=u*u*(3-2*u), y0=r.d.src?y:yR(k); ecrire(c,r.d.txt,X[r.i+1],y0+(yR(k)-y0)*e,r.d.src?t0+(tr-t0)*e:tr*Math.min(1.25,zoom(T,r.d.t,.5)),CRAIE.blanc); } });
  return X; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV32P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un SAC de blé en toile, (x, yBas) = le milieu du bas ; txt = ce qui est écrit dessus */
function sacDV32P(c,x,yBas,w,h,{txt=null,lueur=0,plein=1,taille=null}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,yBas-h-16,w+24,h+26,26); c.fill(); }
  c.fillStyle='#dcb983'; c.strokeStyle='#8a6335'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w*.36,yBas-h*.9); c.quadraticCurveTo(x-w*.62,yBas-h*.35,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.62,yBas-h*.35,x+w*.36,yBas-h*.9); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#b98f55'; c.beginPath(); c.ellipse(x,yBas-h*.9,w*.37,h*.1,0,0,7); c.fill(); c.stroke(); if(plein){ c.fillStyle='#f2c94c'; c.beginPath(); c.ellipse(x,yBas-h*.91,w*.3,h*.07,0,0,7); c.fill(); }
  if(txt) ecrire(c,txt,x,yBas-h*.42,taille||w*.3,'#5c3a1e'); }
/* Un gros TAS de grains de blé, (x, yBas) = le milieu du bas */
function tasDV32P(c,x,yBas,w,h){ c.fillStyle='#e9b93c'; c.strokeStyle='#a87b16'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x-w*.22,yBas-h*.85,x,yBas-h); c.quadraticCurveTo(x+w*.22,yBas-h*.85,x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c9962a'; for(let k=0;k<46;k++){ const a=Math.sin(k*12.99)*43758.5, b=Math.sin(k*78.2)*12345.6, u=(a-Math.floor(a))-.5, v=b-Math.floor(b); const yy=v*(1-Math.abs(u)*2)*.86; c.beginPath(); c.ellipse(x+u*w*.86,yBas-8-yy*h*.9,7,3.5,(k%5)*.5,0,7); c.fill(); } }
/* Un ÉPI de blé, (x, yBas) = le pied de la tige */
function epiDV32P(c,x,yBas,h,T){ const d=Math.sin(T*1.5+x*.02)*h*.06; c.strokeStyle='#c9962a'; c.lineWidth=4; c.beginPath(); c.moveTo(x,yBas); c.quadraticCurveTo(x,yBas-h*.5,x+d,yBas-h*.7); c.stroke(); c.fillStyle='#f2c94c'; c.strokeStyle='#b8860b'; c.lineWidth=1.5; for(let k=0;k<4;k++) for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+d+s*6,yBas-h*.68-k*h*.085,5,10,s*.45,0,7); c.fill(); c.stroke(); } }

FILMS['division-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.36, '01-poser':9.3, '02-etapes':12.85, '03-verifier':6.9, '04-question':17.99, '04b-reponse':17.89, '05-question':20.13, '05b-reponse':21.0, '06-appris':19.23, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-poser':1.2,'02-etapes':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-posee'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-poser'), m2=M('02-etapes'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Tom')-.08;
  const tom=(c,x,y,s,mains)=>persoDV32P(c,x,y,s,{peau:'#e8b98a',haut:'#f08c00',salopette:'#1c5fa8',bottes:1,chauss:'#5c3a1e',coiffe:'paille',cheveux:'#a0522d',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV32P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneDV32P(c,T,mA('centaines'),'1. centaines,',-40,125,52,CRAIE.jaune); ligneDV32P(c,T,mA('dizaines'),'puis dizaines,',310,125,52,CRAIE.jaune); ligneDV32P(c,T,mA('unités'),'puis unités',700,125,52,CRAIE.jaune);
      ligneDV32P(c,T,mA('reste'),'2. un reste passe au rang suivant',-40,260,52,CRAIE.faux);
      ligneDV32P(c,T,mA('rang',2),'3. un rang trop petit : j\'écris 0',-40,395,52,CRAIE.r0);
      formuleDV32P(c,T,[[mA('trois'),'312'],[mA('fois'),' × '],[mA('quatre'),'4'],[mA('mille'),` = 1${NBSP}248`,VERT]],528,560,82,{lueur:T>=mA('mille')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 852 kg en petits sacs de 3 kg ; réponse : la potence, avec les restes */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=n2('petits')) for(let j=0;j<5;j++) sacDV32P(c,-18+j*116,570,90,124,{txt:T>=n2('trois')?`3${NBSP}kg`:null,taille:36});
        if(T>=n2('huit')) tasDV32P(c,215,390,480,190);
        et(n2('huit'),'852 kg de blé',215,120,56,BLEU);
        if(T<n2('Combien')) et(n2('petits'),T>=n2('trois')?'petits sacs de 3 kg':'petits sacs',215,652,50,ORANGE); else formuleDV32P(c,T,[[n2('Combien'),'852 ÷ 3 = ?']],215,652,58,{coul:ROSE,lueur:1}); }
      else { const t8=p2('Huit'), t25=p2('vingt-cinq'), t12=p2('Douze'), tA=lettre('05b-reponse','A');
        potenceDV32P(c,T,225,195,104,{div:[r2,'852'],par:[r2,'3'],quot:[[p2('deux'),'2'],[p2('huit',2),'8'],[p2('quatre'),'4']],largeQ:210,rangs:2,
          restes:[{i:0,t:p2('deux',2),txt:'2',d:{t:p2('descends'),txt:'5',src:1}},{i:1,t:p2('un'),txt:'1',d:{t:t12-.45,txt:'2',src:1}}],
          prises:[{a:0,b:0,t0:t8,t1:p2('descends')},{a:0,b:1,t0:t25,t1:t12-.3,r:0},{a:1,b:2,t0:t12,t1:p2('Deux',3),r:1}]});
        if(T<t25) formuleDV32P(c,T,[[t8,'8 ÷ 3'],[p2('deux'),' = 2, '],[p2('deux',2),'reste 2',ROUGE]],215,65,56,{maxW:580});
        else if(T<t12) formuleDV32P(c,T,[[t25,'25 ÷ 3'],[p2('huit',2),' = 8, '],[p2('un'),'reste 1',ROUGE]],215,65,56,{maxW:580});
        else if(T<p2('cent')-.35) formuleDV32P(c,T,[[t12,'12 ÷ 3'],[p2('quatre'),' = 4']],215,65,56,{maxW:580});
        else et(p2('cent')-.35,'284 petits sacs',215,65,56,VERT,{lueur:1});
        et(p2('oublie'),'✗ A : restes oubliés',215,552,50,ROUGE); et(p2('multiplie')-.3,'✗ B : 852 × 3',215,650,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 624 kg en 6 sacs ; réponse : la potence, avec le 0 du quotient */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=n1('six')) tasDV32P(c,215,335,480,190); if(T>=n1('six',2)) for(let j=0;j<6;j++) sacDV32P(c,-30+j*98,560,84,150,{plein:0});
        et(n1('six'),'624 kg de blé',215,75,56,BLEU);
        if(T<n1('Combien')) et(n1('six',2),'6 sacs',215,640,54,ORANGE); else formuleDV32P(c,T,[[n1('Combien'),'624 ÷ 6 = ?']],215,645,60,{coul:ROSE,lueur:1}); }
      else { const t6=p1('Six'), t2=p1('Deux'), t24=p1('Vingt-quatre'), tf=p1('Cent');
        potenceDV32P(c,T,225,245,112,{div:[r1,'624'],par:[r1,'6'],quot:[[p1('un'),'1'],[p1('zéro'),'0',CRAIE.faux],[p1('quatre'),'4']],largeQ:224,
          prises:[{a:0,b:0,t0:t6,t1:t2},{a:1,b:1,t0:t2,t1:t24},{a:1,b:2,t0:t24,t1:tf}]});
        if(T<t2) formuleDV32P(c,T,[[t6,'6 centaines ÷ 6'],[p1('un'),' = 1']],215,65,54,{maxW:580});
        else if(T<t24) etiqDV32P(c,T,t2,T<p1('moins')?'2 dizaines':['2 dizaines :',T<p1('zéro')?'moins que 6':'moins que 6 → 0'],215,82,52,'#212529');
        else if(T<tf) formuleDV32P(c,T,[[t24,'24 unités ÷ 6'],[p1('quatre'),' = 4']],215,65,54,{maxW:580});
        else et(tf,'104 kg par sac',215,65,56,VERT,{lueur:1});
        et(p1('soustrait')-.3,'✗ A : 624 − 6',215,552,52,ROUGE); et(p1('multiplie')-.3,'✗ C : 624 × 6',215,650,52,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : la vérification, les 4 sacs de 312 kg */
      ardoise(c);
      formuleDV32P(c,T,[[m3('trois'),'312'],[m3('fois'),' × '],[m3('quatre'),'4'],[m3('mille'),` = 1${NBSP}248`]],345,120,84,{lueur:T>=m3('juste')-.2?1:0}); et(m3('juste')-.2,"c'est juste ✔",940,120,52,VERT);
      for(let j=0;j<4;j++) sacDV32P(c,75+j*300,660,230,390,{txt:T>=m3('trois')?`312${NBSP}kg`:null,taille:62,lueur:T>=m3('quatre')&&T>=m3('quatre')+j*.15?1:0});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : la potence, centaines puis dizaines puis unités */
      ardoise(c); const t12=m2('Douze'), t4=m2('Quatre',2), t8=m2('Huit'), tf=m2('Trois',2);
      potenceDV32P(c,T,300,200,116,{div:[l2-.1,`1${NBSP}248`],par:[l2-.1,'4'],quot:[[m2('trois'),'3'],[m2('un'),'1'],[m2('deux'),'2']],largeQ:230,prises:[{a:0,b:1,t0:t12,t1:t4},{a:2,b:2,t0:t4,t1:t8},{a:3,b:3,t0:t8,t1:tf}]});
      formuleDV32P(c,T,[[t12,'12 centaines'],[m2('divisé'),' ÷ '],[m2('quatre'),'4'],[m2('trois'),' = 3',VERT]],865,150,52,{maxW:530});
      formuleDV32P(c,T,[[t4,'4 dizaines'],[m2('divisé',2),' ÷ '],[m2('quatre',3),'4'],[m2('un'),' = 1',VERT]],865,270,52,{maxW:530});
      formuleDV32P(c,T,[[t8,'8 unités'],[m2('divisé',3),' ÷ '],[m2('quatre',4),'4'],[m2('deux'),' = 2',VERT]],865,390,52,{maxW:530});
      et(tf,'312 kg par sac',528,580,84,VERT,{lueur:1});
      tab.maj(); return; }

    if(T>=l1){ /* 01 : le blé à partager en 4 gros sacs, puis je pose la division */
      ardoise(c); const tp=m1('Je');
      if(T<tp){ tasDV32P(c,200,640,560,330); if(T>=m1('quatre')) for(let j=0;j<4;j++) sacDV32P(c,570+j*165,640,146,250,{plein:0});
        et(m1('mille'),`1${NBSP}248 kg de blé`,200,170,64,BLEU); et(m1('quatre'),'4 gros sacs',815,170,64,ORANGE); }
      else { potenceDV32P(c,T,520,230,170,{div:[m1('mille',2),`1${NBSP}248`],par:[m1('quatre',2),'4'],largeQ:380}); et(tp,'je pose la division',528,630,60,ORANGE); }
      tab.maj(); return; }

    /* l'accroche : le champ de blé doré, puis la grange, le tas et les sacs */
    const tG=m0('puis')-.15;
    if(T<tG){ c.fillStyle='#a5d8ff'; c.fillRect(-120,0,1300,400); c.fillStyle='#fcc419'; c.beginPath(); c.arc(1010,110,56,0,7); c.fill(); c.fillStyle='#69b34c'; c.beginPath(); c.moveTo(-120,400); c.quadraticCurveTo(250,270,600,370); c.quadraticCurveTo(900,290,1180,380); c.lineTo(1180,460); c.lineTo(-120,460); c.fill();
      c.fillStyle='#e9b93c'; c.fillRect(-120,395,1300,330); for(let r=0;r<3;r++) for(let k=0;k<30;k++) epiDV32P(c,-110+k*44+r*15,480+r*66,120,T);
      tom(c,420,712,1.02,[[-110,-300],[100,-250]]); for(let k=0;k<30;k++) epiDV32P(c,-100+k*44,735,120,T);
      et(m0('Tom'),'Tom',420,80,62,BLEU); et(m0('fermier'),'fermier',720,80,56,VERT); et(m0('sème'),'il sème le blé',850,220,52,ORANGE); et(m0('récolte'),'il le récolte en été',850,325,52,ROSE); }
    else { c.fillStyle='#c98f5a'; c.fillRect(-120,0,1300,720); c.strokeStyle='#a66f3d'; c.lineWidth=5; for(let x=-100;x<1180;x+=74){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.stroke(); } c.fillStyle='#8a5a2b'; c.fillRect(-120,0,1300,34); c.fillStyle='#d9b27c'; c.fillRect(-120,560,1300,160);
      tasDV32P(c,170,650,520,320); tom(c,560,700,1.02,[[-96,-250],[112,-250]]); for(const [x,w] of [[760,150],[925,150],[1085,130]]) sacDV32P(c,x,670,w,220,{}); et(m0('sacs')-.4,'le blé en sacs',925,330,50,ORANGE); et(tG,'Tom',560,80,62,BLEU); et(tG,'fermier',830,80,56,VERT); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('en'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','B',[qa('En six sacs.'),qa(`Combien par sac${NBSP}?`)],['618','104',`3${NBSP}744`],[phraseE('624 ÷ 6 = 104',[p1('Six'),p1('divisé'),p1('six',2),p1('Cent'),p1('Cent')]),phraseE('104 kg par sac',[p1('Cent'),p1('kilos'),p1('kilos'),p1('kilos')])]),
    question('05-question','05b-reponse','C',[qb('Combien de'),qb(`petits sacs${NBSP}?`)],['210',`2${NBSP}556`,'284'],[phraseE('852 ÷ 3 = 284',[p2('Huit'),p2('divisé'),p2('trois'),p2('cent')-.35,p2('cent')-.35]),phraseE('284 petits sacs',[p2('cent')-.35,p2('sacs'),p2('sacs')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-poser')-.3,'Je pose<br>une division&nbsp;:<br>1&nbsp;248 ÷ 4');
  return { clips,FIN,titre:'Les sacs du fermier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
