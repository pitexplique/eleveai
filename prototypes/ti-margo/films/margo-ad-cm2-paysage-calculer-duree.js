/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 110 : « Le concert de la pianiste », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-calculer-duree-paysage.json.
   Lou, pianiste : 20 h 45 → 21 h 00 (15 min) → 22 h 10 (1 h 10 min) : 1 h 25 min, frise à l'échelle (12 px par minute).
   Q1 14 h 40 → 16 h 15 → B 1 h 35 min ; Q2 21 h 50 + 18 min → A 22 h 08.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD110P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD110P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD110P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD110P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD110P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD110P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD110P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD110P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD110P(c,txt,0,0,taille,'','',false); texteAD110P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD110P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD110P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD110P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD110P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD110P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD110P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD110P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD110P(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
  c.fillStyle=cadre; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill(); c.fillStyle=fond; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  for(let i=0;i<60;i++){ const a=i/60*2*Math.PI, l=i%5?r*.05:r*.11; c.strokeStyle='#495057'; c.lineWidth=i%5?r*.012:r*.03; c.beginPath(); c.moveTo(Math.sin(a)*(r*.95-l),-Math.cos(a)*(r*.95-l)); c.lineTo(Math.sin(a)*r*.95,-Math.cos(a)*r*.95); c.stroke(); }
  c.fillStyle='#212529'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let n=1;n<=12;n++){ const a=n/12*2*Math.PI; c.fillText(String(n),Math.sin(a)*r*.72,-Math.cos(a)*r*.72+r*.01); }
  for(const n of ref){ const a=n/12*2*Math.PI; c.save(); c.setLineDash([r*.04,r*.04]); c.strokeStyle='#868e96'; c.lineWidth=r*.015; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*r*.6,-Math.cos(a)*r*.6); c.stroke(); c.restore(); }
  const ap=(pet!=null?pet:((h%12)+m/60))/12*2*Math.PI, ag=m/60*2*Math.PI;
  const aiguille=(a,L,lw,coul,lu)=>{ if(lu>0){ c.save(); c.globalAlpha=.6*Math.min(1,lu); c.strokeStyle='#ffd43b'; c.lineWidth=lw*3.2; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.1,Math.cos(a)*r*.1); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); };
  if(!sansP) aiguille(ap,r*.5,r*.075,'#1c7ed6',lp); if(!sansG) aiguille(ag,r*.82,r*.045,'#e8590c',lg);
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,r*.065,0,7); c.fill(); c.restore(); }
/* UNE FRISE DU TEMPS de x0 à x1 sur y, avec des traits aux abscisses ticks ; une bande colorée de a à b, tracée jusqu'à la fraction k */
function friseAD110P(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD110P(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LE PIANO À QUEUE, vu de côté, pieds sur y */
function pianoAD110P(c,x,y,s){ c.fillStyle='#212529'; c.beginPath(); c.moveTo(x-s*.6,y-s*.5); c.lineTo(x+s*.3,y-s*.5); c.quadraticCurveTo(x+s*.75,y-s*.5,x+s*.7,y-s*.7); c.lineTo(x+s*.5,y-s*.95); c.lineTo(x-s*.6,y-s*.62); c.closePath(); c.fill();
  c.fillRect(x-s*.62,y-s*.62,s*1.2,s*.14); for(const dx of [-.5,.1,.55]) c.fillRect(x+dx*s,y-s*.5,s*.05,s*.5);
  c.fillStyle='#fff'; c.fillRect(x-s*.7,y-s*.55,s*.25,s*.05); c.fillStyle='#212529'; for(let k=0;k<6;k++) c.fillRect(x-s*.69+k*s*.04,y-s*.55,s*.015,s*.03); }

FILMS['calculer-duree']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.4,"01-heure-ronde":8.15,"02-suite":7.45,"03-total":7.655,"04-question":20.44,"04b-reponse":18.755,"05-question":19.13,"05b-reponse":14.505,"06-appris":9.115,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-heure-ronde":1.2,"02-suite":1.2,"03-total":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['calculer-duree'];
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
  const m0=M('00-accroche'), m1=M('01-heure-ronde'), m2=M('02-suite'), m3=M('03-total'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('pianiste')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD110P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAD110P(c,T,mA('ronde'),`je passe par l'heure ronde`,-60,200,56,CR,1180);
      ligneAD110P(c,T,mA("j'ajoute"),`j'ajoute les morceaux`,-60,340,56,CR,1180);
      ligneAD110P(c,T,mA('soixante'),`1 h = 60 min, jamais 100`,-60,490,58,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, X=mn=>-60+mn*25, Y=380; /* question 2 : 21 h 50 + 18 min, 25 px par minute */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ pianoAD110P(c,200,520,330); et(n2('cinquante'),`début : 21 h 50`,200,80,42,BLEU,{maxW:600}); et(n2('minutes'),`durée : 18 min`,200,160,42,VERT,{maxW:600});
        et(n2('finit-il'),`fin : ?`,200,640,46,ROSE,{lueur:1,maxW:600}); }
      else { const t1=p2('Dix'), t2=p2('encore');
        bandeAD110P(c,X(0),X(10),Y,ORANGE,pr(T,t1,.8)); bandeAD110P(c,X(10),X(18),Y,VERT,pr(T,t2,.6)); friseAD110P(c,X(0),X(18),Y,[X(0),X(10),X(18)]);
        et(r2+.1,'21 h 50',X(0)+20,Y+60,32,'#343a40'); et(p2('vingt-deux'),'22 h 00',X(10),Y+60,32,'#343a40'); if(T>=p2('huit',2)) et(p2('huit',2),'22 h 08',X(18)+10,Y+60,32,'#343a40');
        et(t1,'+ 10 min',X(5),Y-60,36,ORANGE); if(T>=p2('huit')) et(p2('huit'),'+ 8 min',X(14),Y-60,36,VERT);
        if(T>=p2('huit',2)) et(p2('huit',2),`fin : 22 h 08`,200,80,46,ROSE,{lueur:1,fond:'#fff',maxW:600}); else et(r2+.1,`début : 21 h 50`,200,80,42,BLEU,{maxW:600});
        if(T>=p2('oublie')) et(p2('oublie'),`B : après 59 min, l'heure suivante`,200,560,30,ROUGE,{maxW:600});
        if(T>=p2('ajoute')) et(p2('ajoute'),`C : 10 min de trop`,200,640,30,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1, X=mn=>-90+mn*6, Y=300; /* question 1 : 14 h 40 → 16 h 15, 6 px par minute */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ pianoAD110P(c,200,560,330); et(n1('quinze'),`14 h 40 → 16 h 15`,200,80,44,BLEU,{maxW:600}); et(n1('Combien'),`combien de temps${NBSP}?`,200,650,40,ROSE,{lueur:1,maxW:600}); }
      else { const t1=p1('quarante'), t2=p1('Puis');
        bandeAD110P(c,X(0),X(20),Y,ORANGE,pr(T,t1,p1('vingt')-t1)); bandeAD110P(c,X(20),X(95),Y,VERT,pr(T,t2,p1('quinze',3)-t2)); friseAD110P(c,X(0),X(95),Y,[X(0),X(20),X(80),X(95)]);
        et(r1+.1,'14 h 40',X(0)+50,Y+60,32,'#343a40'); et(p1('heures',2),'15 h',X(20),Y-60,32,'#343a40'); et(p1('quinze',3),'16 h 15',X(95)-50,Y+60,32,'#343a40');
        et(p1('minutes'),'20 min',X(10)+20,Y+130,36,ORANGE); et(p1('quinze',2),'1 h 15',X(57),Y+130,36,VERT);
        if(T>=p1('trente-cinq')) et(p1('trente-cinq'),`20 min + 1 h 15 = 1 h 35`,200,80,40,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p1('soustrait')) et(p1('soustrait'),`A : minutes soustraites à l'envers`,200,560,28,ROUGE,{maxW:600});
        if(T>=p1('soixante')) et(p1('soixante'),`C : 1 h n'a que 60 min`,200,640,30,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* la frise du concert, 20 h 45 → 22 h 10, 12 px par minute */
      const X=mn=>0+mn*12, Y=400, a1=m1('vingt-et-une'), b1=m1('quinze'), a2=m2('vingt-et-une'), b2=m2('dix',2);
      bandeAD110P(c,X(0),X(15),Y,ORANGE,pr(T,a1,b1-a1)); if(T>=l2) bandeAD110P(c,X(15),X(85),Y,VERT,pr(T,a2,b2-a2)); friseAD110P(c,X(0),X(85),Y,[X(0),X(15),X(75),X(85)]);
      et(m1('quarante-cinq'),'20 h 45',X(0)+30,Y+60,36,'#343a40'); et(a1,'21 h 00',X(15)+20,Y-60,36,'#343a40'); et(b1,'15 min',X(7.5),Y+130,42,ORANGE);
      if(T>=l2){ et(m2('dix'),'22 h 10',X(85)-30,Y+60,36,'#343a40'); if(T>=m2('dix',3)) et(m2('dix',3),'1 h 10 min',X(50),Y+130,42,VERT); }
      if(T<l2) et(m1('ronde'),`je passe par l'heure ronde`,530,100,48,BLEU,{maxW:1150});
      else if(T<l3) et(m2('dix'),`fin du concert : 22 h 10`,530,100,48,BLEU,{maxW:1150});
      else { et(m3('dix'),`15 min + 1 h 10 min`,530,100,50,BLEU,{maxW:1150}); if(T>=m3('vingt-cinq')) et(m3('vingt-cinq'),`= 1 h 25 min`,530,620,58,ROSE,{lueur:1,maxW:1100}); }
    } else { /* l'accroche : la salle de concert */
      c.fillStyle='#5c0a0a'; c.fillRect(-120,0,1300,720); c.fillStyle='#a61e1e'; for(let k=0;k<14;k++) c.fillRect(-120+k*95,0,60,560);
      c.fillStyle='#8a5a2b'; c.fillRect(-120,560,1300,160); pianoAD110P(c,560,600,420);
      persoAD110P(c,200,720,.95,{peau:'#e0ac69',cheveux:'#212529',coupe:'long',haut:'#212529',bas:'#212529',mains:[[110,-260],[150,-250]]});
      c.fillStyle='#fff9db'; c.fillRect(872,170,250,200); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.strokeRect(872,170,250,200); /* 19/12 : la carte à droite du couvercle du piano */
      et(m0('Lou'),'Lou',200,60,52,BLEU); et(m0('pianiste'),'pianiste',997,60,46,VERT,{maxW:600}); et(m0('concert'),'concert',997,220,40,'#343a40',{maxW:225});
      if(T>=m0('quarante-cinq')) et(m0('quarante-cinq'),['début :','20 h 45'],997,310,40,ROSE,{maxW:225});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Lou répète de 14${NBSP}h${NBSP}40 à 16${NBSP}h${NBSP}15.`,[n1('Lou'),n1('répète'),n1('de'),n1('quarante'),n1('à'),n1('quinze')]),phraseE(`Combien de temps répète-t-elle${NBSP}?`,[n1('Combien'),n1('de',2),n1('temps'),n1('répète-t-elle')])],
      [`2${NBSP}h${NBSP}25${NBSP}min`,`1${NBSP}h${NBSP}35${NBSP}min`,`1${NBSP}h${NBSP}75${NBSP}min`],
      [phraseE(`14${NBSP}h${NBSP}40 → 15${NBSP}h : 20${NBSP}min`,[p1('quarante'),p1('à'),p1('heures',2),p1('heures',2),p1('minutes')]),phraseE(`+ 1${NBSP}h${NBSP}15 jusqu'à 16${NBSP}h${NBSP}15`,[p1('Puis'),p1('quinze',2),p1("jusqu'à"),p1('quinze',3)]),
       phraseE(`20${NBSP}min + 1${NBSP}h${NBSP}15 = 1${NBSP}h${NBSP}35`,[p1('minutes',2),p1('plus'),p1('quinze',4),p1('trente-cinq'),p1('trente-cinq')])]),
    question('05-question','05b-reponse','A',[phraseE(`Un morceau commence à 21${NBSP}h${NBSP}50`,[n2('Un'),n2('morceau'),n2('commence'),n2('à'),n2('cinquante')]),phraseE(`et dure 18${NBSP}min.`,[n2('et'),n2('dure'),n2('minutes')]),phraseE(`À quelle heure finit-il${NBSP}?`,[n2('à',2),n2('quelle'),n2('heure'),n2('finit-il')])],
      [`22${NBSP}h${NBSP}08`,`21${NBSP}h${NBSP}68`,`22${NBSP}h${NBSP}18`],
      [phraseE(`+ 10${NBSP}min → 22${NBSP}h,`,[p2('Dix'),p2('minutes'),p2('arriver'),p2('heures')]),phraseE(`+ 8${NBSP}min → 22${NBSP}h${NBSP}08`,[p2('encore'),p2('huit'),p2('huit',2),p2('huit',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Combien<br>de temps&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le concert de la pianiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
