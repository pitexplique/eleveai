/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — SHORT 108 : « Le départ de la course de vélo », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-placer-aiguilles-short.json.
   Départ 13 h 45 : trois cadrans A, B, C → C (grande sur 9, petite presque sur 2). À toi : les aiguilles à midi pile ? (réponse non donnée : cadran vide).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD108). Aucune horloge réglée avant la question (elle donnerait la réponse).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD108(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD108(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD108(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAD108(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteAD108(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyAD108(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceAD108(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeAD108(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsAD108(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD108(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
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
function friseAD108(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD108(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* UN VÉLO DE COURSE vu de côté, roues de rayon R, posé sur (x, y) */
function veloAD108(c,x,y,R,coul){ c.save(); c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=6; for(const dx of [-R*1.3,R*1.3]){ c.beginPath(); c.arc(x+dx,y-R,R,0,7); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(x-R*1.3,y-R); c.lineTo(x-R*.2,y-R*2.1); c.lineTo(x+R*.9,y-R*2.1); c.lineTo(x+R*1.3,y-R); c.moveTo(x-R*.2,y-R*2.1); c.lineTo(x,y-R); c.lineTo(x-R*1.3,y-R); c.moveTo(x,y-R); c.lineTo(x+R*.9,y-R*2.1); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(x-R*.4,y-R*2.35); c.lineTo(x,y-R*2.35); c.moveTo(x+R*.9,y-R*2.1); c.lineTo(x+R*1.05,y-R*2.45); c.lineTo(x+R*1.35,y-R*2.35); c.stroke(); c.restore(); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":5.755,"01-question":20.645,"01b-reponse":12.4,"02-commentaire":5.75,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['placer-aiguilles'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('vélo')-.08, tB=lettre('01b-reponse','C');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function route(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,300,1056,120); c.fillStyle='#868e96'; c.fillRect(0,420,1056,300);
    for(let k=0;k<16;k++) for(let j=0;j<2;j++){ c.fillStyle=(k+j)%2?'#212529':'#f8f9fa'; c.fillRect(k*66,560+j*30,66,30); } }
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAD108(c,T,t,txt,x,y,taille,coul,o);
    route(c);
    if(T<q){ c.fillStyle='#e03131'; c.fillRect(120,90,816,90); c.fillStyle='#fff'; c.font='900 64px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('DÉPART',528,137);
      c.fillStyle='#495057'; c.fillRect(110,90,16,470); c.fillRect(930,90,16,470);
      veloAD108(c,300,560,62,'#1c7ed6'); veloAD108(c,700,560,62,'#f59f00');
      et(m0('course'),'la course de vélo',528,250,44,BLEU,{maxW:800}); et(m0('quarante-cinq'),`départ : 13 h 45`,528,672,50,ROSE,{lueur:1,maxW:900}); tab.maj(); return; }
    c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(0,0,1056,720);
    if(T<com){ const rep=T>=r, X=[180,528,876], L=['A','B','C'], opts=[{m:5,pet:9},{m:45,pet:1},{m:45,pet:null}];
      for(let i=0;i<3;i++){ const t=lettre('01-question',L[i]); if(T<t) continue; const bon=i===2&&T>=tB, ok=!rep||bon;
        c.globalAlpha=ok?1:.35; horlogeAD108(c,X[i],370,150,1,opts[i].m,{pet:opts[i].pet,cadre:bon?'#2b8a3e':'#343a40',lp:bon&&T>=mr('petite')?1:0,ref:bon&&T>=mr('presque')?[2]:[]}); c.globalAlpha=1;
        et(t,L[i],X[i],175,56,bon?VERT:'#343a40',{fond:'#fff'}); }
      if(!rep) et(mq('quarante-cinq'),`13 h 45`,528,60,50,ROSE,{lueur:1,maxW:900});
      else { et(mr('heure'),`13 h = 1 h de l'après-midi`,528,60,44,BLEU,{maxW:1000}); if(T>=mr('neuf')) et(mr('neuf'),`45 min → grande sur 9`,528,600,42,ORANGE,{maxW:1000});
        if(T>=mr('Top')) et(mr('Top'),`Top départ${NBSP}!`,528,672,44,VERT,{maxW:900}); }
      tab.maj(); return; }
    horlogeAD108(c,300,380,200,0,0,{sansP:1,sansG:1});
    et(com,`À toi${NBSP}!`,528,60,56,ORANGE); et(mc('aiguilles'),['les deux','aiguilles'],800,300,44,BLEU,{maxW:400});
    et(mc('midi'),`midi pile : ?`,800,460,46,ROSE,{lueur:1,maxW:400});
    tab.maj();
  }
  const phraseQ=[phraseE(`Comment placer les aiguilles pour 13${NBSP}h${NBSP}45${NBSP}?`,[mq('Comment'),mq('placer'),mq('les'),mq('aiguilles'),mq('pour'),mq('quarante-cinq')])];
  const rep=[phraseE(`13${NBSP}h = 1${NBSP}h de l'après‑midi.`,[mr('Treize'),mr("c'est"),mr('heure'),mr('de'),mr("l'après-midi")]),
    phraseE(`45${NBSP}min : grande sur 9,`,[mr('minutes'),mr('minutes'),mr('grande'),mr('sur'),mr('neuf')]),phraseE(`petite presque sur 2.`,[mr('petite'),mr('presque'),mr('sur',2),mr('deux')])];
  poserMiniature(outils,q-.3,`Où vont les aiguilles${NBSP}?`,ardoiseMini([["le départ à 13 h 45","#f8f9fa"],["où placer les aiguilles ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le départ de la course de vélo",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["grande 1, petite 9","grande 9, petite pile 1","grande 9, petite presque 2"]),
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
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
