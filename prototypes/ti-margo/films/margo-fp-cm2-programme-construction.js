/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 93 : « Le drapeau de mon équipe », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-programme-construction-short.json.
   Trois étapes dans le désordre → en premier B le segment [EF] (9 cm) ; puis la perpendiculaire en E, puis G à 6 cm de E.
   À toi : l'étape du cercle de centre O et de rayon 2 cm. Ceinture blanche. Dessins propres à l'épisode (suffixe FP93).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP93(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP93(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP93(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP93(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteFP93(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP93(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP93(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeFP93(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsFP93(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
function nomFP93(c,s,x,y,coul='#212529',t=40){ c.font=`italic 800 ${t}px Cambria, Georgia, serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff9db'; c.strokeText(s,x,y); c.fillStyle=coul; c.fillText(s,x,y); }
function segFP93(c,p,q,coul='#212529',lw=6){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }

FILMS['programme-construction']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.42,"01-question":20.01,"01b-reponse":12.515,"02-commentaire":8.295,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['programme-construction'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Je')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const ETAPES=[['Trace la perpendiculaire','à [EF] en E.'],['Trace un segment [EF]','de 9 cm.'],['Place G à 6 cm de E.']], AV=[0,1,2], AP=[1,0,2], YS=[210,350,490];
  const U=26, E=[700,580], Fp=[E[0]+9*U,580], Gp=[700,580-6*U];
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP93(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); const O=[440,520], H=[528,240], P=[616,520];
      segFP93(c,H,O,'#495057',14); segFP93(c,H,P,'#495057',14); c.fillStyle='#868e96'; c.beginPath(); c.arc(...H,18,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(P[0]-8,P[1]-30); c.lineTo(P[0]+8,P[1]-30); c.lineTo(P[0],P[1]); c.fill();
      c.fillStyle='#212529'; c.beginPath(); c.arc(...O,9,0,7); c.fill(); nomFP93(c,'O',O[0]-34,O[1]+6);
      et(mc('toi'),`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('rayon'),'rayon : 2 cm',528,600,44,BLEU); et(mc('écris'),`écris l'étape${NBSP}!`,528,668,46,ROSE,{lueur:1});
      tab.maj(); return; }
    if(T<q){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); for(let r2=0;r2<5;r2++) for(let k=0;k<26;k++){ c.fillStyle=['#e03131','#ffd43b','#1c7ed6','#f8f9fa'][(k+r2)%4]; c.beginPath(); c.arc(20+k*40+(r2%2)*20,200+r2*60,13,0,7); c.fill(); }
      c.fillStyle='#69db7c'; c.fillRect(0,520,1056,200);
      const ond=Math.sin(T*5)*14; margoFP93(c,560,640,1.15,{mains:[[-40,-100],[60,-200]],apres:k=>{ k.strokeStyle='#5c3a1e'; k.lineWidth=7; k.beginPath(); k.moveTo(60,-180); k.lineTo(60,-380); k.stroke();
        k.fillStyle='#1c7ed6'; k.beginPath(); k.moveTo(60,-380); k.quadraticCurveTo(140,-380+ond,220,-380); k.lineTo(220,-270); k.quadraticCurveTo(140,-270+ond,60,-270); k.fill(); k.fillStyle='#ffd43b'; k.fillRect(60,-345,160,40); }});
      et(m0('drapeau'),'le drapeau',300,80,54,BLEU); et(m0('programme'),'mon programme',528,660,50,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); const enR=T>=r, k=enR?lisse(entreE(T,mr('Sans')-.3,mr('Sans')+.9)):0;
    ETAPES.forEach((txt,i)=>{ const y=YS[AV.indexOf(i)]*(1-k)+YS[AP.indexOf(i)]*k, bon=enR&&i===1;
      et(i===0?mq('étapes'):i===1?mq('étapes')+.3:mq('étapes')+.6,txt,330,y,32,bon?VERT:'#212529',{maxW:470,fond:bon?'#d3f9d8':'#fff'});
      if(k>.95){ c.fillStyle=ORANGE; c.beginPath(); c.arc(62,y,26,0,7); c.fill(); c.fillStyle='#fff'; c.font='800 34px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(AP.indexOf(i)+1),62,y+2); } });
    if(enR){ if(T>=mr('segment')){ segFP93(c,E,Fp); nomFP93(c,'E',E[0]-30,E[1]+28); nomFP93(c,'F',Fp[0]+28,Fp[1]+28); }
      if(T>=mr('perpendiculaire')){ segFP93(c,[E[0],E[1]+30],[E[0],E[1]-220],'#1c7ed6',4); c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.strokeRect(E[0],E[1]-26,26,26); }
      if(T>=mr('G')){ c.fillStyle='#e03131'; c.beginPath(); c.arc(...Gp,10,0,7); c.fill(); nomFP93(c,'G',Gp[0]+32,Gp[1]); } }
    if(!enR){ et(mq('désordre'),'3 étapes, dans le désordre',528,80,46,BLEU); et(mq('Laquelle'),`laquelle en premier${NBSP}?`,528,664,50,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('premier'),'on part du premier trait',528,80,46,VERT,{lueur:T<mr('Allez')?1:0});
    tab.maj();
  }
  const phraseQ=[phraseE('Laquelle vient',[mq('Laquelle'),mq('vient')]),phraseE(`en premier${NBSP}?`,[mq('en'),mq('premier')])];
  const rep=[phraseE('On part toujours',[mr('On'),mr('part'),mr('toujours')]),phraseE('du premier trait',[mr('du'),mr('premier'),mr('trait')])];
  poserMiniature(outils,q-.3,`Laquelle<br>en premier${NBSP}?`,ardoiseMini([["3 étapes","#f8f9fa"],["dans le désordre","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le drapeau de mon équipe",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["la perpendiculaire en\u00a0E","le segment [EF]","le point G"]),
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
