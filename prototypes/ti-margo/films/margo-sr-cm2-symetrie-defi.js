/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 101 : « Le flocon de neige », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-symetrie-defi-short.json.
   Un flocon à 6 branches : combien d'axes ? → B 6 (3 par les branches + 3 entre les branches). À toi : les lettres de ton prénom en majuscules (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR101). Flocon : centre (528, 370), rayon 230.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR101(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR101(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR101(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR101(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteSR101(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR101(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR101(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR101(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR101(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UN FLOCON à 6 branches, centre (x, y), rayon R, tourné de rot */
function floconSR101(c,x,y,R,coul='#1c7ed6',rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.strokeStyle=coul; c.lineCap='round'; c.lineJoin='round';
  for(let i=0;i<6;i++){ c.save(); c.rotate(i*Math.PI/3); c.lineWidth=R*.07; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-R); c.stroke();
    c.lineWidth=R*.05; for(const [d,L] of [[.45,.28],[.72,.2]]){ for(const s of [-1,1]){ c.beginPath(); c.moveTo(0,-R*d); c.lineTo(s*R*L,-R*(d+L*.9)); c.stroke(); } } c.restore(); }
  c.fillStyle=coul; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3-Math.PI/2; c.lineTo(Math.cos(a)*R*.16,Math.sin(a)*R*.16); } c.closePath(); c.fill(); c.restore(); }
function sapinSR101(c,x,y,h){ c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x-h*.4,y); c.lineTo(x+h*.4,y); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x-h*.15,y-h*.62); c.lineTo(x+h*.15,y-h*.62); c.closePath(); c.fill(); }

FILMS['symetrie-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.75,"01-question":12.325,"01b-reponse":9.31,"02-commentaire":8.52,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['symetrie-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('flocon')-.08, tB=lettre('01b-reponse','B');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const FX=528, FY=365, FR=210; /* 19/12 : flocon et axes plus courts, loin des étiquettes du haut et du bas */
  /* un axe passant par le centre du flocon, à l'angle a (en degrés), qui paraît à t */
  const axe=(c,T,t,a,coul)=>{ if(T<t) return; const r=FR*1.08*Math.min(1,(T-t)/.4), dx=Math.cos(a*Math.PI/180)*r, dy=Math.sin(a*Math.PI/180)*r;
    c.save(); c.setLineDash([22,14]); c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=17; c.beginPath(); c.moveTo(FX-dx,FY-dy); c.lineTo(FX+dx,FY+dy); c.stroke(); c.strokeStyle=coul; c.lineWidth=11; c.stroke(); c.restore(); };
  const neige=c=>{ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#f8f9fa'; c.fillRect(0,560,1056,160);
    for(const [x,h] of [[90,300],[220,220],[860,260],[990,320]]) sapinSR101(c,x,580,h); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR101(c,T,t,txt,x,y,taille,coul,o);
    neige(c);
    if(T<q){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=6; c.beginPath(); c.ellipse(528,420,150,130,0,0,7); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(370,400,50,85,-.5,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(420,530,216,60);
      floconSR101(c,528,410,95,'#e7f5ff',T*.2);
      et(m0('flocon'),'un flocon sur mon gant',528,70,52,BLEU,{maxW:1000}); et(m0('six'),'6 branches, toutes pareilles',528,664,46,VERT,{lueur:1,maxW:1000}); tab.maj(); return; }
    if(T<com){ const rep=T>=r; c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(FX,FY,FR+20,0,7); c.fill(); floconSR101(c,FX,FY,FR,rep?'#a5d8ff':'#1c7ed6');
      if(!rep){ et(mq('Combien'),`combien d'axes de symétrie${NBSP}?`,528,664,46,ROSE,{lueur:1,maxW:1000}); }
      else { const t1=mr('passent'), t2=mr('entre');
        [90,30,150].forEach((a,i)=>axe(c,T,t1+i*.35,a,'#69db7c')); [0,60,120].forEach((a,i)=>axe(c,T,t2+i*.35,a,'#ffa94d'));
        et(t1,'3 par les branches',528,70,44,VERT,{maxW:1000});
        if(T>=t2&&T<mr('six')) et(t2,'+ 3 entre les branches',528,664,44,ORANGE,{maxW:1000});
        if(T>=mr('six')) et(mr('six'),'3 + 3 = 6',528,666,50,ROSE,{lueur:1}); }
      tab.maj(); return; }
    et(com,`À toi${NBSP}!`,528,70,60,ORANGE);
    if(T>=mc('prénom')){ c.save(); c.globalAlpha=Math.min(1,(T-mc('prénom'))/.5); c.fillStyle='#1c7ed6'; c.font='900 120px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('TON PRÉNOM',528,330); c.restore(); }
    et(mc('majuscules'),'en majuscules',528,470,44,BLEU,{maxW:800});
    et(mc('lettres'),[`quelles lettres ont`,`un axe de symétrie${NBSP}?`],528,630,44,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE(`Combien d'axes de symétrie`,[mq('Combien'),mq("d'axes"),mq('de'),mq('symétrie')]),phraseE(`a mon flocon${NBSP}?`,[mq('a'),mq('mon'),mq('flocon')])];
  const rep=[phraseE('3 par les branches, 3 entre :',[mr('Trois'),mr('par'),mr('les'),mr('branches'),mr('trois',2),mr('entre'),mr('entre')]),phraseE('6 en tout',[mr('six'),mr('en'),mr('tout')])];
  poserMiniature(outils,q-.3,`Combien d'axes${NBSP}?`,ardoiseMini([["le flocon de neige","#f8f9fa"],["combien d'axes de symétrie ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le flocon de neige",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["3","6","2"]),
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
