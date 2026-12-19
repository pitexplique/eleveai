/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 91 : « Le tableau de la professeure de dessin », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-codage-paysage.json.
   Maya code ses figures : même petit trait = même longueur ; deux traits = égaux entre eux ; petit carré = angle droit.
   Q1 EFGH (4 petits carrés, côtés égaux 2 par 2) → C rectangle ; Q2 triangle KLM, [KL] et [KM] un trait → B même longueur.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP91P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP91P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP91P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP91P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP91P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP91P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP91P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP91P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP91P(c,txt,0,0,taille,'','',false); texteFP91P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP91P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP91P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function polyFP91P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP91P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP91P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP91P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP91P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP91P(c,p,q,coul='#f8f9fa',lw=8){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }
function nomFP91P(c,s,x,y,coul='#212529',t=44){ c.font=`italic 800 ${t}px Cambria, Georgia, serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff'; c.strokeText(s,x,y); c.fillStyle=coul; c.fillText(s,x,y); }

FILMS['codage']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.79,"01-un-trait":7.45,"02-deux-traits":6.735,"03-petit-carre":3.885,"04-question":17.06,"04b-reponse":10.82,"05-question":19.38,"05b-reponse":12.025,"06-appris":9.43,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-un-trait":1.2,"02-deux-traits":1.2,"03-petit-carre":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['codage'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-un-trait'), m2=M('02-deux-traits'), m3=M('03-petit-carre'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Maya')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const S1=[[-60,200],[290,150]], S2=[[-40,560],[310,610]], S3=[[330,220],[510,350]], S4=[[300,480],[522,480]];
  const R=[[40,200],[380,200],[380,470],[40,470]], K=[200,170], L=[60,520], Mm=[340,520], CO=[150,560], CA=[150,200], CB=[560,560];
  const JA='#ffd43b', CRA='#f8f9fa';
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP91P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP91P(c,T,mA('même'),'même petit trait : même longueur',-60,220,56,CRAIE.jaune,1180);
      ligneFP91P(c,T,mA('Un'),'petit carré : angle droit',-60,370,58,CRAIE.jaune,1180);
      ligneFP91P(c,T,mA('code'),'le code dit tout, sans mesure !',-60,520,56,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le triangle KLM */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720);
      const ec=rep&&T>=p2('même')?'#e64980':'#212529'; segFP91P(c,K,L,ec); segFP91P(c,K,Mm,ec); segFP91P(c,L,Mm,'#212529');
      codeFP91P(c,K,L,1); codeFP91P(c,K,Mm,1);
      const bat=rep&&T>=p2('K')&&T<p2('K')+1.6&&Math.sin(T*12)>0; c.fillStyle=bat?'#e03131':'#212529'; c.beginPath(); c.arc(...K,bat?14:8,0,7); c.fill();
      nomFP91P(c,'K',K[0],K[1]-38); nomFP91P(c,'L',L[0]-30,L[1]+26); nomFP91P(c,'M',Mm[0]+34,Mm[1]+26);
      if(!rep) et(n2("Qu'est-ce"),`que veut dire ce code${NBSP}?`,200,70,40,ROSE,{lueur:1,maxW:580});
      else { et(p2('longueur'),'même trait = même longueur',200,70,40,VERT,{lueur:T<p2('Il')?1:0,maxW:580});
        et(p2('mesure'),'✗ C : le code ne donne pas la mesure',200,612,32,ROUGE,{maxW:600}); et(p2('touchent'),'✗ A : ils se touchent en K',200,668,34,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : EFGH */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720);
      const paire=rep&&T>=p1('deux')&&T<p1('deux')+2; R.forEach((p,i)=>segFP91P(c,p,R[(i+1)%4],paire?(i%2?'#ffa94d':'#f783ac'):'#212529'));
      R.forEach((p,i)=>{ codeFP91P(c,p,R[(i+1)%4],i%2?2:1); }); const cc=rep&&T>=p1('angles')&&T<p1('angles')+1.6&&Math.sin(T*10)>0;
      R.forEach((p,i)=>carreFP91P(c,p,R[(i+1)%4],R[(i+3)%4],{coul:cc?'#e03131':BLEU,s:32}));
      nomFP91P(c,'E',R[0][0]-30,R[0][1]-30); nomFP91P(c,'F',R[1][0]+30,R[1][1]-30); nomFP91P(c,'G',R[2][0]+30,R[2][1]+30); nomFP91P(c,'H',R[3][0]-30,R[3][1]+30);
      if(!rep) et(n1('Quelle'),`quelle figure${NBSP}?`,200,80,46,ROSE,{lueur:1,maxW:560});
      else { et(p1('rectangle'),['4 angles droits,','côtés égaux 2 par 2'],200,80,36,VERT,{lueur:T<p1('Pour')?1:0,maxW:560});
        et(p1('trait'),'✗ A : un carré aurait 4 fois le même trait',200,640,30,ROUGE,{maxW:620}); }
    } else if(T>=l1){ /* la leçon, sur le tableau de Maya */
      if(T>=l3){ segFP91P(c,CO,CA,CRA); segFP91P(c,CO,CB,CRA); if(T>=m3('carré')) carreFP91P(c,CO,CA,CB,{coul:T<m3('carré')+1.4&&Math.sin(T*10)>0?'#ff8787':JA,s:50});
        et(m3('angle'),['petit carré','= angle droit'],860,360,54,VERT,{lueur:1,maxW:380}); }
      else { const deux=T>=l2; segFP91P(c,...S1,deux?'rgba(248,249,250,.4)':CRA); segFP91P(c,...S2,deux?'rgba(248,249,250,.4)':CRA);
        if(T>=m1('trait')){ codeFP91P(c,...S1,1,JA); codeFP91P(c,...S2,1,JA); }
        if(!deux){ et(m1('même',2),['même code','= même longueur'],860,300,52,VERT,{lueur:1,maxW:380}); et(m1('Pas'),['pas besoin','des centimètres'],860,500,44,ORANGE,{maxW:380}); }
        else { segFP91P(c,...S3,'#74c0fc'); segFP91P(c,...S4,'#74c0fc'); if(T>=m2('traits')){ codeFP91P(c,...S3,2,'#ff8787'); codeFP91P(c,...S4,2,'#ff8787'); }
          et(m2('égaux'),['2 traits :','égaux entre eux'],860,280,50,VERT,{lueur:1,maxW:380}); et(m2('forcément'),['pas forcément','égaux aux premiers'],860,500,42,ORANGE,{maxW:380}); } }
    } else { /* l'accroche : la salle de dessin */
      c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#8a5a2b'; c.fillRect(330,90,820,440); c.fillStyle='#1f3b2c'; c.fillRect(350,110,780,400);
      if(T>=m0('code')){ const P=[[500,200],[800,200],[800,420],[500,420]]; P.forEach((p,i)=>segFP91P(c,p,P[(i+1)%4],CRA,6)); P.forEach((p,i)=>{ codeFP91P(c,p,P[(i+1)%4],i%2?2:1,JA,34); carreFP91P(c,p,P[(i+1)%4],P[(i+3)%4],{coul:JA,s:26}); });
        const Q=[[960,180],[880,420],[1060,420]]; segFP91P(c,Q[0],Q[1],CRA,6); segFP91P(c,Q[0],Q[2],CRA,6); segFP91P(c,Q[1],Q[2],CRA,6); codeFP91P(c,Q[0],Q[1],1,JA,34); codeFP91P(c,Q[0],Q[2],1,JA,34); }
      persoFP91P(c,120,720,.95,{peau:'#c68642',cheveux:'#1a1008',coupe:'long',haut:'#7048e8',bas:'#343a40',tablier:'#f8f9fa',taches:'#f76707',mains:[[-60,-250],[150,-360]]});
      et(m0('Maya'),'Maya',120,48,52,BLEU); et(m0('professeure'),'professeure de dessin',740,48,44,VERT,{maxW:700}); et(m0('code'),'elle code ses figures',740,600,46,ORANGE,{lueur:1,maxW:700});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('4 petits carrés,',[n1('Quatre'),n1('petits'),n1('carrés')]),phraseE('2 sortes de traits.',[n1('deux'),n1('sortes'),n1('de'),n1('traits')]),phraseE(`Quelle figure${NBSP}?`,[n1('Quelle'),n1('figure')])],
      ['<span class="deux">un<br>carré</span>','<span class="deux">un<br>losange</span>','<span class="deux">un<br>rectangle</span>'],
      [phraseE('4 angles droits,',[p1('Quatre'),p1('angles'),p1('droits')]),phraseE('côtés égaux 2 par 2',[p1('côtés'),p1('égaux'),p1('deux'),p1('par'),p1('deux',2)]),phraseE('un rectangle',[p1('un'),p1('rectangle')])]),
    question('05-question','05b-reponse','B',[phraseE('KL et KM,',[n2('L'),n2('et'),n2('M')]),phraseE('chacun un petit trait.',[n2('chacun'),n2('un'),n2('petit'),n2('trait')]),phraseE(`Qu'est-ce que ça veut dire${NBSP}?`,[n2("Qu'est-ce"),n2('que'),n2('ça'),n2('veut'),n2('dire')])],
      ['<span class="deux">ils sont<br>parallèles</span>','<span class="deux">ils ont la<br>même longueur</span>','<span class="deux">ils mesurent<br>1 cm</span>'],
      [phraseE('même trait,',[p2('même'),p2('trait')]),phraseE('même longueur',[p2('même',2),p2('longueur')])])
  ];
  miniPaysageE(outils,fin('03-petit-carre')-.3,'Que dit<br>le code&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le tableau de la professeure de dessin",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
