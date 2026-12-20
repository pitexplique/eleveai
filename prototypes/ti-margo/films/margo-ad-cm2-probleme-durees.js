/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — SHORT 111 : « Le Grand Raid », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-probleme-durees-short.json. Seul film réunionnais du lot 12.
   Jeudi 22 h → vendredi 18 h : 2 h jusqu'à minuit + 18 h → A 20 h (frise à l'échelle, 40 px par heure). À toi : 20 h = ? min (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD111).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD111(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD111(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD111(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAD111(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD111(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyAD111(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceAD111(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeAD111(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsAD111(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD111(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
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
function friseAD111(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD111(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LA MONTAGNE LA NUIT : ciel, étoiles, crêtes, sentier en lacets et lampes frontales des coureurs */
function nuitAD111(c,T,lampes=1){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720); c.fillStyle='#fff'; for(let k=0;k<50;k++){ c.globalAlpha=.4+.6*Math.abs(Math.sin(k*1.7+T)); c.beginPath(); c.arc((k*331)%1056,(k*97)%300,2,0,7); c.fill(); } c.globalAlpha=1;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(900,90,40,0,7); c.fill(); c.fillStyle='#1b2a4a'; c.beginPath(); c.arc(918,80,36,0,7); c.fill();
  c.fillStyle='#2f3e5c'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,330); c.lineTo(220,180); c.lineTo(420,320); c.lineTo(640,150); c.lineTo(860,300); c.lineTo(1056,220); c.lineTo(1056,720); c.closePath(); c.fill();
  c.fillStyle='#22304a'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,480); c.lineTo(300,380); c.lineTo(600,470); c.lineTo(1056,360); c.lineTo(1056,720); c.closePath(); c.fill();
  if(lampes){ const P=[[80,690],[300,640],[180,590],[420,540],[300,500],[560,470],[480,430]]; c.strokeStyle='#8a6d3b'; c.lineWidth=6; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke();
    for(let k=0;k<9;k++){ const s=((k/9+T*.02)%1+1)%1, i=Math.min(P.length-2,Math.floor(s*(P.length-1))), u=s*(P.length-1)-i, x=P[i][0]+(P[i+1][0]-P[i][0])*u, y=P[i][1]+(P[i+1][1]-P[i][1])*u;
      c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.arc(x,y-12,16,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y-12,6,0,7); c.fill(); } } }

FILMS['probleme-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.73,"01-question":17.83,"01b-reponse":11.705,"02-commentaire":6.515,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-durees'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Réunion')-.08, tB=lettre('01b-reponse','A');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAD111(c,T,t,txt,x,y,taille,coul,o);
    nuitAD111(c,T,T<q||T>=com);
    if(T<q){ et(m0('Grand'),'le Grand Raid',528,60,52,ORANGE,{fond:'#fff'}); et(m0('Réunion'),'La Réunion',528,150,44,BLEU,{fond:'#fff'}); et(m0('montagnes'),'à travers les montagnes',700,672,40,VERT,{fond:'#fff',maxW:640}); tab.maj(); return; }
    if(T<com){ const rep=T>=r;
      if(!rep){ et(mq('vingt-deux'),`départ : jeudi 22 h`,528,180,48,BLEU,{fond:'#fff',maxW:960}); et(mq('dix-huit'),`arrivée : vendredi 18 h`,528,320,48,VERT,{fond:'#fff',maxW:960});
        et(mq('Combien'),`combien de temps${NBSP}?`,528,600,48,ROSE,{lueur:1,fond:'#fff',maxW:960}); }
      else { const X=h=>128+h*40, Y=430, t1=mr('minuit'), t2=mr('Puis'); c.fillStyle='rgba(255,255,255,.92)'; c.fillRect(48,150,960,470);
        c.fillStyle='rgba(27,42,74,.15)'; c.fillRect(X(0),Y-50,X(8)-X(0),100); et(r+.1,'la nuit',(X(2)+X(8))/2+20,Y-90,30,'#343a40');
        bandeAD111(c,X(0),X(2),Y,ORANGE,pr(T,t1,.6)); bandeAD111(c,X(2),X(20),Y,VERT,pr(T,t2,mr("l'arrivée")-t2)); friseAD111(c,X(0),X(20),Y,[X(0),X(2),X(8),X(14),X(20)]);
        et(r+.1,['jeudi','22 h'],X(0)+10,Y+104,32,'#343a40'); et(t1,'minuit',X(2),Y-90,32,'#343a40'); /* 19/12 : hors de la bande de la nuit */ et(t1,'vendredi',X(11),Y+62,32,'#343a40'); if(T>=mr('dix-huit')) et(mr('dix-huit'),'18 h',X(20)-10,Y+62,32,'#343a40');
        et(mr('deux'),'2 h',X(1),Y-160,40,ORANGE); if(T>=mr('dix-huit')) et(mr('dix-huit'),'18 h de course',X(14),Y-160,40,VERT,{maxW:420});
        if(T>=mr('vingt')) et(mr('vingt'),`2 h + 18 h = 20 h`,528,88,44,ROSE,{lueur:1,fond:'#fff',maxW:960}); /* corr-3 (20/12) : au-dessus du panneau, loin de « 18 h de course » */
        if(T>=mr('soustrait')) et(mr('soustrait'),`B : 22 − 18, sans voir la nuit`,528,672,38,ROUGE,{fond:'#fff',maxW:960}); }
      tab.maj(); return; }
    et(com,`À toi${NBSP}!`,528,60,56,ORANGE,{fond:'#fff'}); et(mc('course'),`20 h de course`,528,200,52,BLEU,{fond:'#fff',maxW:900}); et(mc('minutes'),`= ? min`,528,320,60,ROSE,{lueur:1,fond:'#fff',maxW:900});
    tab.maj();
  }
  const phraseQ=[phraseE(`Jeudi 22${NBSP}h → vendredi 18${NBSP}h.`,[mq('jeudi'),mq('vingt-deux'),mq("j'arrive"),mq('vendredi'),mq('dix-huit')]),phraseE(`Combien de temps ai-je couru${NBSP}?`,[mq('Combien'),mq('de'),mq('temps'),mq('ai-je'),mq('couru')])];
  const rep=[phraseE(`Jusqu'à minuit : 2${NBSP}h.`,[mr("Jusqu'à"),mr('minuit'),mr('minuit'),mr('deux')]),phraseE(`Puis 18${NBSP}h jusqu'à l'arrivée :`,[mr('Puis'),mr('dix-huit'),mr("jusqu'à",2),mr("l'arrivée"),mr("l'arrivée")]),phraseE(`20${NBSP}h en tout.`,[mr('vingt'),mr('en'),mr('tout')])];
  poserMiniature(outils,q-.3,`Combien de temps${NBSP}?`,ardoiseMini([["le Grand Raid","#f8f9fa"],["jeudi 22 h → vendredi 18 h","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le Grand Raid",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["20 h","4 h","44 h"]),
      tete:[[r+.1,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
