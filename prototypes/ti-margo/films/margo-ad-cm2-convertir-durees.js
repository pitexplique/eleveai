/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — SHORT 109 : « La tortue géante », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-convertir-durees-short.json.
   150 ans = ? siècles → B 1 siècle et 50 ans (barre à l'échelle : 100 + 50). À toi : combien d'heures dans une semaine ? (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD109).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD109(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD109(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD109(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAD109(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteAD109(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyAD109(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceAD109(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeAD109(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsAD109(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD109(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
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
function friseAD109(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD109(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LA TORTUE GÉANTE, vue de côté, pattes posées sur y, tournée vers la droite */
function tortueAD109(c,x,y,s){ c.save(); c.fillStyle='#868e96'; for(const dx of [-.45,-.15,.2,.45]){ c.beginPath(); c.ellipse(x+dx*s,y-s*.12,s*.1,s*.14,0,0,7); c.fill(); }
  c.beginPath(); c.ellipse(x+s*.72,y-s*.38,s*.18,s*.13,-.3,0,7); c.fill(); c.beginPath(); c.moveTo(x+s*.45,y-s*.3); c.lineTo(x+s*.62,y-s*.42); c.lineTo(x+s*.6,y-s*.25); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*.78,y-s*.42,s*.025,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,y-s*.25,s*.6,s*.48,0,Math.PI,2*Math.PI); c.fill(); c.fillStyle='#6b4423'; c.fillRect(x-s*.62,y-s*.27,s*1.24,s*.07);
  c.strokeStyle='#d9a66b'; c.lineWidth=s*.02; for(const [dx,dy] of [[-.3,-.42],[0,-.55],[.3,-.42],[-.15,-.33],[.15,-.33]]){ c.beginPath(); for(let k=0;k<6;k++){ const a=k/6*2*Math.PI; c.lineTo(x+dx*s+Math.cos(a)*s*.1,y+dy*s+Math.sin(a)*s*.08); } c.closePath(); c.stroke(); } c.restore(); }

FILMS['convertir-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.07,"01-question":14.94,"01b-reponse":10.945,"02-commentaire":6.08,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['convertir-durees'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('longtemps')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function ile(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#4dabf7'; c.fillRect(0,250,1056,120); c.fillStyle='#ffe8a3'; c.fillRect(0,370,1056,350);
    c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.beginPath(); c.moveTo(930,520); c.quadraticCurveTo(950,330,900,200); c.stroke(); c.fillStyle='#2b8a3e'; for(const a of [-2.6,-1.9,-1.2,-.5]){ c.beginPath(); c.ellipse(900+Math.cos(a)*70,200+Math.sin(a)*40,80,22,a,0,7); c.fill(); } }
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAD109(c,T,t,txt,x,y,taille,coul,o);
    ile(c);
    if(T<q){ tortueAD109(c,440,600,420); et(m0('tortues'),'la tortue géante',528,60,48,VERT,{maxW:900}); et(m0('cinquante'),`150 ans`,528,672,56,ROSE,{lueur:1,maxW:900}); tab.maj(); return; }
    if(T<com){ const rep=T>=r; tortueAD109(c,528,340,260);
      if(!rep) et(mq('siècles'),`150 ans = ? siècles`,528,60,50,ROSE,{lueur:1,maxW:1000});
      else { const X0=100, U=4.6, Y=500, t1=mr('siècle'), t2=mr('cinquante',2); c.fillStyle='rgba(255,255,255,.75)'; c.fillRect(50,400,800,300); /* 19/12 : carte et frise à gauche du palmier */
        bandeAD109(c,X0,X0+100*U,Y,BLEU,pr(T,t1,1)); bandeAD109(c,X0+100*U,X0+150*U,Y,VERT,pr(T,t2,.8)); friseAD109(c,X0,X0+150*U,Y+30,[X0,X0+100*U,X0+150*U]);
        et(t1,'1 siècle',X0+50*U,Y-62,42,BLEU); et(mr('cent'),'100 ans',X0+50*U,Y+80,40,BLEU); et(t2,'50 ans',X0+125*U,Y+80,40,VERT);
        et(t2+.3,`150 ans = 1 siècle et 50 ans`,528,60,42,ROSE,{lueur:1,fond:'#fff',maxW:1000});
        if(T>=mr('demi')) et(mr('demi'),`un siècle et demi${NBSP}!`,528,660,44,ORANGE,{maxW:1000}); }
      tab.maj(); return; }
    tortueAD109(c,200,700,240); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(30,170,715,330); /* 19/12 : le calendrier à gauche du palmier */
    et(com,`À toi${NBSP}!`,528,60,56,ORANGE);
    if(T>=mc('semaine')){ const J=['lun','mar','mer','jeu','ven','sam','dim']; for(let k=0;k<7;k++){ const x=60+k*95; c.fillStyle='#fff'; c.fillRect(x,230,85,110); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x,230,85,110); c.fillStyle='#e03131'; c.fillRect(x,230,85,30);
        c.fillStyle='#fff'; c.font='800 22px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(J[k],x+42,246); }
      et(mc('semaine'),'1 semaine = 7 jours',388,420,42,BLEU,{maxW:640}); }
    et(mc("d'heures"),`? heures`,650,580,50,ROSE,{lueur:1,maxW:640});
    tab.maj();
  }
  const phraseQ=[phraseE(`150 ans, combien de siècles est-ce${NBSP}?`,[mq('cinquante'),mq('ans'),mq('combien'),mq('de'),mq('siècles'),mq('est-ce')])];
  const rep=[phraseE(`1${NBSP}siècle = 100${NBSP}ans.`,[mr('siècle'),mr("c'est"),mr('ans')]),
    phraseE(`150${NBSP}ans = 1${NBSP}siècle et 50${NBSP}ans.`,[mr('ans',2),mr("c'est",2),mr('siècle',2),mr('et'),mr('ans',3)])];
  poserMiniature(outils,q-.3,`Combien de siècles${NBSP}?`,ardoiseMini([["la tortue géante","#f8f9fa"],["150 ans = ? siècles","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La tortue géante",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["15 siècles","1 siècle et 50 ans","1 siècle et 5 ans"]),
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
