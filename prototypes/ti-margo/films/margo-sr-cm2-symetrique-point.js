/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — SHORT 99 : « La natation synchronisée », 19/12/2026 (mère n° 17).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-symetrique-point-short.json.
   Ti Margo à 2 carreaux à gauche de l'axe : où sa partenaire ? → A à 2 carreaux à droite. À toi : Ti Margo recule de 3 carreaux (réponse non donnée).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR99). Bassin quadrillé : carreau 70 px, axe x = 528.
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR99(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR99(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR99(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoSR99(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function texteSR99(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polySR99(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceSR99(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeSR99(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsSR99(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UNE NAGEUSE vue d'en haut, tête en (x, y) : bonnet coul ; bras = levé (0..1) */
function nageuseSR99(c,x,y,coul,{bras=0,margo=false}={}){ c.strokeStyle=margo?'#5c940d':'#e0ac69'; c.lineWidth=12; c.lineCap='round';
  for(const s of [-1,1]){ const up=s>0?bras:0; c.beginPath(); c.moveTo(x+s*20,y+10); c.lineTo(x+s*48,y+10-up*48+(1-up)*30); c.stroke(); }
  c.fillStyle=margo?'#82c91e':'#e0ac69'; c.beginPath(); c.arc(x,y,30,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.arc(x,y-4,30,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*11,y+6,5,0,7); c.fill(); } }
function axeSR99(c,x,y0,y1){ c.save(); c.setLineDash([22,14]); c.lineCap='round'; c.strokeStyle='#f8f9fa'; c.lineWidth=16; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); c.strokeStyle='#2b8a3e'; c.lineWidth=9; c.stroke(); c.restore(); }

FILMS['symetrique-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.34,"01-question":17.77,"01b-reponse":8.86,"02-commentaire":7.985,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.4,"01-question":8.4,"01b-reponse":1.6,"02-commentaire":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['symetrique-point'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('natation')-.08, tB=lettre('01b-reponse','A');
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const AX=528, S=70, Y0=160, NR=5, YL=Y0+3*S, P=k=>[AX+k*S,YL];
  const bassin=c=>{ c.fillStyle='#4dabf7'; c.fillRect(AX-7*S,Y0-30,14*S,NR*S+60); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2;
    for(let k=-7;k<=7;k++){ c.beginPath(); c.moveTo(AX+k*S,Y0-30); c.lineTo(AX+k*S,Y0+NR*S+30); c.stroke(); }
    for(let r=0;r<=NR;r++){ c.beginPath(); c.moveTo(AX-7*S,Y0+r*S); c.lineTo(AX+7*S,Y0+r*S); c.stroke(); } axeSR99(c,AX,Y0-40,Y0+NR*S+40); };
  const compte=(c,T,t,sens,n,coul,k0=0)=>{ for(let i=0;i<n;i++) if(T>=t+i*.3){ const k=k0+n-1-i, x0=AX+sens*k*S, x1=AX+sens*(k+1)*S;
    c.save(); c.globalAlpha=.85; c.strokeStyle=coul; c.lineWidth=12; c.beginPath(); c.moveTo(x0+sens*4,YL+48); c.lineTo(x1-sens*4,YL+48); c.stroke(); c.restore();
    etiqSR99(c,T,t+i*.3,String(i+1),(x0+x1)/2,YL+86,30,coul,{fond:'#fff'}); } };
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqSR99(c,T,t,txt,x,y,taille,coul,o);
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    if(T<q){ c.fillStyle='#4dabf7'; c.fillRect(0,150,1056,400); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let y=230;y<550;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
      const b=.5+.5*Math.sin(T*2.5); nageuseSR99(c,AX-130,340,'#f06595',{bras:b}); c.save(); c.translate(2*AX,0); c.scale(-1,1); nageuseSR99(c,AX-130,340,'#f06595',{bras:b}); c.restore();
      margoSR99(c,900,620,1.0,{a:.1*Math.max(0,Math.sin(Math.min(T,3)*1.2)),haut:'#e64980'});
      et(m0('natation'),'la natation synchronisée',528,70,52,BLEU); et(m0('miroir'),'comme dans un miroir',528,664,48,VERT,{lueur:1}); tab.maj(); return; }
    bassin(c);
    if(T<com){ const rep=T>=r; nageuseSR99(c,...P(-2),'#82c91e',{margo:true,bras:rep&&T>=mr('bras')?1:0}); compte(c,T,mq('deux')-.3,-1,2,BLEU);
      if(!rep){ et(mq('gauche'),`2 carreaux à gauche de l'axe`,528,70,44,BLEU,{maxW:1000}); et(mq('Où'),`où se place ma partenaire${NBSP}?`,528,664,46,ROSE,{lueur:1,maxW:1000}); }
      else { const vu=T>=mr('deux')||Math.sin(T*9)>0; if(vu) nageuseSR99(c,...P(2),'#f06595',{bras:T>=mr('bras')?1:0}); compte(c,T,mr('deux')-.3,1,2,ROSE);
        et(mr('distance'),`même distance de l'axe`,528,70,48,VERT,{lueur:1,maxW:1000}); et(mr("l'autre"),`de l'autre côté : 2 carreaux à droite`,528,664,40,ROSE,{maxW:1000}); }
      tab.maj(); return; }
    nageuseSR99(c,...P(-5),'#82c91e',{margo:true}); compte(c,T,mc('trois')-.6,-1,3,ORANGE,2);
    et(com,`À toi${NBSP}!`,528,70,60,ORANGE); et(mc('trois'),'3 carreaux de plus',P(-3.5)[0],YL-80,34,ORANGE,{maxW:400});
    et(mc('partenaire'),`et ma partenaire${NBSP}?`,528,664,48,ROSE,{lueur:1,maxW:1000});
    tab.maj();
  }
  const phraseQ=[phraseE(`Je suis à 2 carreaux à gauche de l'axe.`,[mq('Je'),mq('suis'),mq('à'),mq('deux'),mq('carreaux'),mq('à',2),mq('gauche'),mq('de'),mq("l'axe")]),phraseE(`Où va ma partenaire${NBSP}?`,[mq('Où'),mq('doit'),mq('ma'),mq('partenaire')])];
  const rep=[phraseE(`même distance, de l'autre côté :`,[mr('Même'),mr('distance'),mr('de'),mr("l'autre"),mr('côté')]),phraseE('2 carreaux à droite',[mr('deux'),mr('carreaux'),mr('à'),mr('droite')])];
  poserMiniature(outils,q-.3,`Où va ma partenaire${NBSP}?`,ardoiseMini([["natation synchronisée","#f8f9fa"],["où va ma partenaire ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La natation synchronisée",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["à 2 carreaux à droite","à 4 carreaux à droite","à 2 carreaux à gauche"]),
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
