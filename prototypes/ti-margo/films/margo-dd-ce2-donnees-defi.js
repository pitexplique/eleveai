/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 60 : « Le tournoi de volley » (micro ce2_donnees_defi), 13/12/2026.
   Voix (« go » du 13/12, retouche « entraînement ») : manim/voix/margo-dd-ce2-donnees-defi-short.json.
   Tableau « entraînement » : 1er match 25 et 18 ; 2e match 20 et 25.
   Quel match nous a rapporté le plus de points ? A le 1er, B le 2e, C pareil → B (25 + 18 = 43 ; 20 + 25 = 45 ; 45 > 43). À toi : combien en tout ?
   Dessins propres à l'épisode (suffixe Dd60) : tableau, ballon de volley, filet, gymnase. Ceinture blanche.
   ============================================================ */

/* Un tableau : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL éclaire une ligne */
function tableauDd60E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  c.restore(); return R; }
function encreDd60(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd60E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) encreDd60(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un ballon de volley (centre x, y ; r ; a = la rotation) : panneaux jaunes et bleus */
function ballonDd60E(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  c.save(); c.beginPath(); c.arc(0,0,r,0,7); c.clip();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(-r*.55,-r*.2,r*.5,r*1.2,.5,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(r*.55,r*.25,r*.45,r*1.2,.5,0,7); c.fill(); c.restore();
  c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,r*.06); c.beginPath(); c.arc(0,0,r,0,7); c.stroke();
  c.beginPath(); c.arc(-r*1.2,-r*.4,r*1.1,-.5,.9); c.stroke(); c.beginPath(); c.arc(r*1.2,r*.4,r*1.1,2.6,4.1); c.stroke(); c.restore(); }
/* Le filet : deux poteaux, une bande blanche, des mailles */
function filetDd60E(c,x0,x1,yHaut,h){ c.fillStyle='#868e96'; c.fillRect(x0-12,yHaut-30,16,h+330); c.fillRect(x1-4,yHaut-30,16,h+330);
  c.strokeStyle='rgba(33,37,41,.6)'; c.lineWidth=2; for(let x=x0;x<=x1;x+=26){ c.beginPath(); c.moveTo(x,yHaut); c.lineTo(x,yHaut+h); c.stroke(); } for(let y=yHaut;y<=yHaut+h;y+=26){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); }
  c.fillStyle='#fff'; c.fillRect(x0,yHaut-10,x1-x0,20); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x0,yHaut-10,x1-x0,20); }
/* Le gymnase : murs clairs, parquet orangé, lignes du terrain */
function gymDd60E(c){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d0ebff'; for(let i=0;i<8;i++) c.fillRect(-200+i*190,-200,90,560);
  c.fillStyle='#f4a261'; c.fillRect(-200,360,1456,560); c.strokeStyle='rgba(166,93,40,.35)'; c.lineWidth=2; for(let i=0;i<16;i++){ c.beginPath(); c.moveTo(-200,380+i*28); c.lineTo(1256,380+i*28); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(-200,420); c.lineTo(1256,420); c.moveTo(-200,700); c.lineTo(1256,700); c.stroke(); }

FILMS['donnees-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.875,'01-question':13.355,'01b-reponse':12.55,'02-commentaire':6.0,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEntr0=m0("l'entraînement"), tVolley0=m0('volley'), tMatchs0=m0('matchs'), tSets0=m0('sets'), tVoici0=m0('Voici'), tPoints0=m0('points');
  const mq=(w,k=1)=>mot('01-question',w,k), tPlusQ=mq('plus'), tPointsQ=mq('points');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tPremierR=mr('Premier'), t25R=mr('vingt-cinq'), tPlusR=mr('plus'), t18R=mr('dix-huit'), t43R=mr('quarante-trois'),
    tDeuxiemeR=mr('Deuxième'), t20R=mr('vingt'), tPlusR2=mr('plus',2), t25R2=mr('vingt-cinq',2), t45R=mr('quarante-cinq'), tGagneR=mr('gagne');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tToutC=mc('tout'), tReponds=mc('Réponds');
  const finTitre=tEntr0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', VIOLET='#5f3dc4';
  const LIG=[['1er',25,18],['2e',20,25]];
  /* le tableau en haut à gauche (x 40 → 700, y 70 → 410) ; le ballon et le filet à droite ; les calculs dessous */
  const TB={x:40,y:90,lc:[260,200,200],lh:[96,112,112]};
  function grand(c,T,{z=1,lL={}}={}){ return tableauDd60E(c,{...TB,z,lueurL:lL,cell:(c,ri,k,x,y)=>{
    if(ri===0){ encreDd60(c,['match','set','set'][k],x,y,58,'#1864ab'); return; }
    const L=LIG[ri-1]; if(k===0){ encreDd60(c,L[0],x,y,70,'#212529'); return; } encreDd60(c,String(L[k]),x,y,92,'#212529'); }}); }
  const titreT=c=>etiquetteME(c,'entraînement',370,44,44,{coul:BLEU});
  const voile=(c,a=.3)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };
  const panneau=c=>{ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(48,448,660,262,24); c.fill(); c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(40,440,660,262,24); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien en tout ? */
      gymDd60E(c); voile(c);
      grand(c,T); titreT(c); ballonDd60E(c,880,240,90,.3);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,370,520,60,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tToutC) etiquetteME(c,`en tout${NBSP}?`,370,640,64,{z:zoom(T,tToutC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; gymDd60E(c); voile(c);
      const lL={}; if(enR){ if(T>=tPremierR&&T<tDeuxiemeR) lL[1]=1; if(T>=tDeuxiemeR) lL[2]=1; }
      grand(c,T,{lL}); titreT(c);
      if(!enR){ ballonDd60E(c,880,240,100,T*.8);
        if(T>=tPlusQ) etiquetteME(c,`le plus de points${NBSP}?`,370,560,58,{z:zoom(T,tPlusQ,.45),coul:ROSE,lueur:1}); }
      else { ballonDd60E(c,880,240,90,.3); panneau(c);
        ligneDd60E(c,T,370,525,[['25',t25R,'#212529'],['+',tPlusR,'#212529'],['18',t18R,'#212529'],['=',t43R,'#212529'],['43',t43R,BLEU]],76,600);
        if(T>=tDeuxiemeR) ligneDd60E(c,T,370,625,[['20',t20R,'#212529'],['+',tPlusR2,'#212529'],['25',t25R2,'#212529'],['=',t45R,'#212529'],['45',t45R,VERT]],76,600);
        if(T>=tGagneR) etiquetteME(c,'45 > 43',880,510,66,{z:zoom(T,tGagneR,.45),coul:VERT});
        if(T>=tGagneR) etiquetteME(c,'le 2e gagne',880,630,46,{z:zoom(T,tGagneR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le gymnase, le filet, le ballon qui passe ; puis le tableau de l'entraînement */
    gymDd60E(c); filetDd60E(c,60,1000,140,170);
    const ph=(T*.6)%1; ballonDd60E(c,120+800*ph,120+260*(2*ph-1)**2,56,T*3);
    if(T>=tVolley0&&T<tVoici0) etiquetteME(c,'volley',528,460,64,{z:zoom(T,tVolley0,.45),coul:ORANGE});
    if(T>=tSets0&&T<tVoici0) etiquetteME(c,'2 matchs de 2 sets',528,600,60,{z:zoom(T,tSets0,.45),coul:BLEU});
    else if(T>=tMatchs0&&T<tVoici0) etiquetteME(c,'2 matchs',528,600,60,{z:zoom(T,tMatchs0,.45),coul:BLEU});
    if(T>=tVoici0){ voile(c,.3*Math.min(1,entreE(T,tVoici0,tVoici0+.3))); grand(c,T,{z:zoom(T,tVoici0,.45)}); if(T>=tPoints0) titreT(c); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel match nous a'),qd('rapporté le plus'),qd(`de points${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('20 + 25 = 45',[t20R,tPlusR2,t25R2,t45R,t45R])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#f4a261"/>`+
    `<rect x="25" y="40" width="280" height="220" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<line x1="110" y1="40" x2="110" y2="260" stroke="#343a40" stroke-width="4"/><line x1="208" y1="40" x2="208" y2="260" stroke="#343a40" stroke-width="4"/><line x1="25" y1="150" x2="305" y2="150" stroke="#343a40" stroke-width="4"/>`+
    `<text x="68" y="110" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">1er</text><text x="159" y="112" font-family="Segoe UI" font-weight="800" font-size="52" text-anchor="middle">25</text><text x="256" y="112" font-family="Segoe UI" font-weight="800" font-size="52" text-anchor="middle">18</text>`+
    `<text x="68" y="220" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">2e</text><text x="159" y="222" font-family="Segoe UI" font-weight="800" font-size="52" text-anchor="middle">20</text><text x="256" y="222" font-family="Segoe UI" font-weight="800" font-size="52" text-anchor="middle">25</text></svg>`;
  poserMiniature(outils,q-.3,`Quel match<br>gagne${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le tournoi de volley',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le 1er',tq('A'),tq('premier')],['le 2e',tq('B'),tq('deuxième')],['pareil',tq('C'),tq('pareil')]],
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
      else if(T<com){ T>=tGagneR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
