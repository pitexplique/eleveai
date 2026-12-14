/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 55 : « Les tirs au but » (micro ce2_donnees_completer_tableau), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-completer-tableau-short.json.
   Tirs au but : Léo 3, Sam ?, Nina 4, total 12. Combien de buts pour Sam ? A 19, B 5, C 7 → B.
   Réponse : 3 + 4 = 7 ; 12 − 7 = 5 ; le 5 entre dans la case. À toi : Nina + 2, quel total ?
   Dessins propres à l'épisode (suffixe Dd55) : tableau, cage, ballon, terrain. Ceinture blanche.
   ============================================================ */

/* Un tableau : lc = largeurs des colonnes, lh = hauteurs des lignes ; la dernière ligne (total) sur fond jaune pâle */
function tableauDd55E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},z=1,total=true}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]); if(total){ c.fillStyle='#fff3bf'; c.fillRect(x,Y(lh.length-1),W,lh[lh.length-1]); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.85*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=total&&r===lh.length-1?8:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd55(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd55E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) encreDd55(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Le ballon (blanc, pentagones noirs) */
function ballonDd55E(c,x,y,r){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(x+r*.38*Math.cos(a),y+r*.38*Math.sin(a)); } c.fill();
  for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.beginPath(); c.arc(x+r*.86*Math.cos(a),y+r*.86*Math.sin(a),r*.2,0,7); c.fill(); } }
/* La cage : poteaux blancs et filet */
function cageDd55E(c,x,yBas,w,h){ c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=2;
  for(let k=0;k<=w;k+=26){ c.beginPath(); c.moveTo(x+k,yBas-h); c.lineTo(x+k,yBas); c.stroke(); }
  for(let k=0;k<=h;k+=26){ c.beginPath(); c.moveTo(x,yBas-h+k); c.lineTo(x+w,yBas-h+k); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.lineTo(x+w,yBas-h); c.lineTo(x+w,yBas); c.stroke(); }
function terrainDd55E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,400); for(let i=0;i<14;i++){ c.fillStyle=i%2?'#40a050':'#37944a'; c.fillRect(-200,200+60*i,1456,60); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,600); c.lineTo(1256,600); c.stroke(); c.beginPath(); c.ellipse(528,660,140,40,0,0,7); c.stroke(); }

FILMS['completer-tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.91,'01-question':12.475,'01b-reponse':8.68,'02-commentaire':7.335,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEntraine0=m0("s'entraîne"), tTirs0=m0('tirs'), tNote0=m0('noté'), tCase0=m0('case'), tVide0=m0('vide');
  const mq=(w,k=1)=>mot('01-question',w,k), tSamQ=mq('Sam');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tLeoR=mr('Léo'), tNinaR=mr('Nina'), tTroisR=mr('trois'), tPlusR=mr('plus'), tQuatreR=mr('quatre'), tSeptR=mr('sept'),
    tDouzeR=mr('Douze'), tMoinsR=mr('moins'), tSeptR2=mr('sept',2), tCinqR=mr('cinq'), tButsR=mr('buts'), tSamR=mr('Sam');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tNinaC=mc('Nina'), tDeuxC=mc('deux'), tPlusC=mc('plus'), tTotalC=mc('total'), tReponds=mc('Réponds');
  const finTitre=tEntraine0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const LIG=[['Léo','3'],['Sam','?'],['Nina','4'],['total','12']];
  /* le tableau à gauche (x 40 → 540), la zone des calculs à droite (x 590 → 1030) */
  const TB={x:40,y:40,lc:[290,210],lh:[100,115,115,115,125]};
  function grand(c,T,{z=1,lK={},lL={},sam=null,clign=0}={}){ return tableauDd55E(c,{...TB,z,lueurK:lK,lueurL:lL,cell:(c,ri,k,x,y,w,h)=>{
    if(ri===0){ encreDd55(c,k?'buts':'joueur',x,y,60,'#1864ab'); return; }
    const [nom,n]=LIG[ri-1];
    if(k===0){ encreDd55(c,nom,x,y,ri===4?62:66,ri===4?'#5f3dc4':'#212529'); return; }
    if(ri===2){ if(sam){ encreDd55(c,sam,x,y,92,'#c92a2a'); return; }
      const l=.5+.5*Math.sin(T*7); c.strokeStyle=`rgba(224,49,49,${clign?.4+.6*l:1})`; c.lineWidth=6; c.strokeRect(x-48,y-46,96,92); encreDd55(c,'?',x,y,84,'#e03131'); return; }
    encreDd55(c,n,x,y,92,ri===4?'#5f3dc4':'#212529'); }}); }
  const panneau=c=>{ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(598,128,440,420,24); c.fill(); c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(590,120,440,420,24); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.stroke(); };
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : Nina + 2, quel total ? */
      terrainDd55E(c); voile(c);
      grand(c,T,{sam:'5',lL:T>=tNinaC?{3:.7}:{}});
      panneau(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,810,190,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tNinaC) ligneDd55E(c,T,810,330,[['Nina',tNinaC,'#212529'],['+',tPlusC,ORANGE],['2',tDeuxC,ORANGE]],80,400);
      if(T>=tTotalC) ligneDd55E(c,T,810,460,[['total',tTotalC,'#5f3dc4'],[`?`,tTotalC,'#e03131']],80,400);
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; terrainDd55E(c); voile(c,.3);
      const lK={}, lL={};
      if(enR){ if(T>=tLeoR&&T<tDouzeR) lL[1]=1; if(T>=tNinaR&&T<tDouzeR) lL[3]=1; if(T>=tDouzeR&&T<tCinqR) lK['4,1']=1; if(T>=tCinqR) lK['2,1']=1; }
      grand(c,T,{lK,lL,sam:enR&&T>=tCinqR?'5':null,clign:!enR});
      if(!enR){ cageDd55E(c,640,440,350,220); ballonDd55E(c,815,500,42);
        if(T>=tSamQ) etiquetteME(c,`? buts pour Sam`,790,600,52, /* HD : loin du cadre */{z:zoom(T,tSamQ,.45),coul:ROSE,lueur:1}); }
      else { panneau(c);
        ligneDd55E(c,T,810,250,[['3',tTroisR,BLEU],['+',tPlusR,'#212529'],['4',tQuatreR,BLEU],['=',tSeptR,'#212529'],['7',tSeptR,VERT]],84,400);
        ligneDd55E(c,T,810,420,[['12',tDouzeR,'#5f3dc4'],['−',tMoinsR,'#212529'],['7',tSeptR2,VERT],['=',tCinqR,'#212529'],['5',tCinqR,ROUGE]],84,400);
        if(T>=tCinqR) etiquetteME(c,'5 buts pour Sam',790,608,54, /* HD : loin du cadre */{z:zoom(T,tCinqR,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* l'accroche : le terrain, la cage, le ballon ; puis le tableau avec sa case vide */
    terrainDd55E(c); cageDd55E(c,620,500,380,260); /* HD : la cage à droite dès l'accroche, jamais sous le tableau */
    const k=Math.min(1,entreE(T,tTirs0-.2,tTirs0+.6)); ballonDd55E(c,528+282*douxE(k),660-260*douxE(k),46);
    if(T>=tNote0){ voile(c,.35*Math.min(1,entreE(T,tNote0,tNote0+.3))); grand(c,T,{z:zoom(T,tNote0,.45),clign:T>=tVide0}); }
    if(T>=tCase0) etiquetteME(c,'une case vide',800,578,56, /* HD : sous la cage, hors du filet */{z:zoom(T,tCase0,.45),coul:ROUGE,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de buts Sam'),qd(`a-t-il marqués${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('12 − 7 = 5',[tDouzeR,tMoinsR,tSeptR2,tCinqR,tCinqR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#37944a"/>`+
    `<rect x="40" y="30" width="250" height="240" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<line x1="190" y1="30" x2="190" y2="270" stroke="#343a40" stroke-width="4"/><line x1="40" y1="90" x2="290" y2="90" stroke="#343a40" stroke-width="4"/><line x1="40" y1="150" x2="290" y2="150" stroke="#343a40" stroke-width="4"/><line x1="40" y1="210" x2="290" y2="210" stroke="#343a40" stroke-width="7"/>`+
    `<text x="115" y="74" font-family="Segoe UI" font-weight="800" font-size="38" text-anchor="middle">Léo</text><text x="240" y="76" font-family="Segoe UI" font-weight="800" font-size="44" text-anchor="middle">3</text>`+
    `<text x="115" y="134" font-family="Segoe UI" font-weight="800" font-size="38" text-anchor="middle">Sam</text><text x="240" y="136" font-family="Segoe UI" font-weight="800" font-size="44" text-anchor="middle" fill="#e03131">?</text>`+
    `<text x="115" y="194" font-family="Segoe UI" font-weight="800" font-size="38" text-anchor="middle">Nina</text><text x="240" y="196" font-family="Segoe UI" font-weight="800" font-size="44" text-anchor="middle">4</text>`+
    `<text x="115" y="254" font-family="Segoe UI" font-weight="800" font-size="36" text-anchor="middle" fill="#5f3dc4">total</text><text x="240" y="256" font-family="Segoe UI" font-weight="800" font-size="44" text-anchor="middle" fill="#5f3dc4">12</text></svg>`;
  poserMiniature(outils,q-.3,`Combien de buts<br>pour Sam${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les tirs au but',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['19',tq('A'),tq('dix-neuf')],['5',tq('B'),tq('cinq')],['7',tq('C'),tq('sept')]],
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
      else if(T<com){ T>=tCinqR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
