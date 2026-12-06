/* ============================================================
   Série Algorithmique 6e — SHORT 05 : LE CARRÉ QUI NE FERME PAS. Outils : films/6e-commun.js + 6e-algo.js.
   Ti Margo veut tracer un carré avec sa machine à peinture : « répéter 4 fois : avancer de 3 m, tourner de 60° ».
   La machine exécute (chaque bloc s'allume, la ligne se peint, elle PIVOTE de 60° sur place, compteur de tours) :
   les lignes NE se referment PAS (le trou en pointillés rouges). Question (B : de 90°). Ouf : le bloc devient
   « tourner de 90° », 4 tours, un angle droit à chaque coin : le carré SE FERME. Commentaire : combien de mètres peints ?
   Les blocs en GRAND en haut à gauche, le terrain à droite (x 690 → 1046), rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
const FS_HERBE='#2f7d4a', FS_PEINT='#f8f9fa';
function fsTerrain(c,x,y,w,h){ c.fillStyle=FS_HERBE; c.fillRect(x,y,w,h); c.fillStyle='rgba(255,255,255,.06)'; for(let k=0;k*60<w;k+=2) c.fillRect(x+k*60,y,Math.min(60,w-k*60),h);
  c.strokeStyle='#1e5631'; c.lineWidth=6; c.strokeRect(x,y,w,h); }
const fsFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;
/* le plan d'une boucle (tour 1 calé sur la voix si premier) et son état à T (voir 6e-algo-paysage-figure.js) */
function fsPlan(t0,n,corps,{dav=.5,drot=.3,gap=.06,premier=null}={}){ const et=[], deb=[]; let t=t0;
  for(let k=0;k<n;k++){ corps.forEach((b,j)=>{ let s,du; if(k===0&&premier){ s=premier[j]; du=(b.av?dav:drot)*1.4; } else { s=t; du=b.av?dav:drot; }
      if(j===0) deb.push(s); et.push({t:s,du,av:b.av,rot:b.rot,id:b.id}); t=s+du+gap; }); }
  return {et,deb,fin:t}; }
function fsEtat(T,e0,P){ const ex=agExecuter(e0,P.et,T); let tour=0; P.deb.forEach((s,k)=>{ if(T>=s) tour=k+1; });
  const lum=id=>{ let l=0; for(const E of P.et) if(E.id===id) l=Math.max(l,fsFlash(T,E.t,E.t+E.du)); return l; }; return {ex,tour,lum}; }
function fsTirets(c,x1,y1,x2,y2,coul,lw=8){ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.setLineDash([20,16]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.restore(); }
function fsAngle(c,X,Y,cx,cy,m=24,z=1){ if(z<=0) return; const sx=Math.sign(cx-X)*m*z, sy=Math.sign(cy-Y)*m*z;
  c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(X+sx,Y); c.lineTo(X+sx,Y+sy); c.lineTo(X,Y+sy); c.stroke(); }

FILMS['figure']=function(outils){
  const DUR={'00-accroche':9.3,'01-rater':5.26,'02-question':15.535,'02b-reponse':6.79,'03-ouf':7.205,'04-commentaire':11.37,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':1.5,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tB=mr(1), tb=[m0(9),m0(12),m0(16)], tTrou=m1(5), tPas=m1(7);
  const c1=m4(2), c2=m4(5), c3=m4(9), cCombien=m4(13), tCom=m4(20);
  const finTitre=m0(9)-.08, finR=fin('02b-reponse')+.3;
  const K=64, TX=690, TY=250, TW=356, TH=430;                 /* le terrain ; 64 px le mètre */
  /* le faux programme (60°) : il part juste après l'avoir dit ; 4 tours */
  const PF=fsPlan(m0(18)+.45,4,[{id:'a',av:3},{id:'t',rot:60}],{dav:.45,drot:.3});
  const F0=[702,640], ff=p=>[F0[0]+p[0]*K,F0[1]+p[1]*K];
  /* le bon programme (90°), calé sur la voix de « ouf » */
  const PB=fsPlan(0,4,[{id:'a',av:3},{id:'t',rot:90}],{premier:[m3(0)+.05,m3(4)],dav:.5,drot:.3});
  const B0=[772,630], fb=p=>[B0[0]+p[0]*K,B0[1]+p[1]*K], L=3*K;
  const coins=[[B0[0],B0[1]-L],[B0[0]+L,B0[1]-L],[B0[0]+L,B0[1]],[B0[0],B0[1]]];
  const prog=(deg,o)=>agProgramme(tab.c,40,30,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:o.tour?'tour '+o.tour:'',corps:[{t:'avancer de 3 m',id:'a'},{t:'tourner de '+deg+'°',id:'t'}]}],
    {w:640,h:100,taille:46,lum:o.lum||(()=>0),op:o.op||(()=>1)});

  function dessiner(T){ const c=tab.c; tab.effacer();
    fsTerrain(c,TX,TY,TW,TH);
    if(T>=com){ /* le défi : le même carré, peint ; combien de mètres ? */
      prog(90,{op:id=>T>=({r:c1,a:c2,t:c3})[id]?1:0});
      agTrace(c,[[0,0],[0,-3],[3,-3],[3,0],[0,0]],fb,FS_PEINT,10); agMachine(c,B0[0],B0[1],0,64);
      if(T>=cCombien) etiqCraie(c,'En tout : ? m',360,480,64*zoom(T,cCombien,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<finR){ /* l'accroche : 60° ; les lignes ne se referment pas */
      const st=fsEtat(T,{x:0,y:0,d:0},PF);
      prog(60,{tour:st.tour,lum:st.lum,op:id=>T>=({r:tb[0],a:tb[1],t:tb[2]})[id]?Math.min(1,zoom(T,({r:tb[0],a:tb[1],t:tb[2]})[id],.4)):0});
      agTrace(c,st.ex.trace,ff,FS_PEINT,10);
      if(T>=tTrou){ const [x1,y1]=ff([st.ex.x,st.ex.y]), u=borne01((T-tTrou)/.6); fsTirets(c,x1,y1,x1+(F0[0]-x1)*u,y1+(F0[1]-y1)*u,AG_FAUX,8);
        etiqCraie(c,'?',(x1+F0[0])/2,F0[1]-70,64*zoom(T,tTrou,.4),AG_FAUX,FS_HERBE);
        etiqCraie(c,'pas fermé !',360,470,64*zoom(T,tTrou,.4),'#ffa94d'); }
      if(T>=tPas) etiqCraie(c,'pas un carré',360,560,56*zoom(T,tPas,.4),'#ffa94d');
      const [X,Y]=ff([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,64);
      tab.maj(); return; }
    /* ouf : tourner de 90° ; 4 tours, un angle droit à chaque coin, le carré se ferme */
    const st=fsEtat(T,{x:0,y:0,d:0},PB);
    prog(90,{tour:st.tour,lum:st.lum});
    agTrace(c,st.ex.trace,fb,FS_PEINT,10);
    coins.forEach(([x,y],i)=>{ const E=PB.et[2*i+1]; if(T>=E.t+E.du) fsAngle(c,x,y,B0[0]+L/2,B0[1]-L/2,24,Math.min(1,zoom(T,E.t+E.du,.4))); });
    const [X,Y]=fb([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,64);
    if(T>=PB.fin) agCoche(c,B0[0]+L/2,B0[1]-L/2,36*Math.min(1,zoom(T,PB.fin,.4)));
    if(T>=m3(11)) etiqCraie(c,'carré fermé !',360,470,64*zoom(T,m3(11),.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace un carré'),a0('avec ma machine à peinture !')),
    ...suiteDe(rat,60,62,[a0('Répéter 4 fois :'),a0('avancer de 3 mètres,'),a0('tourner de 60°.')]),
    ...suiteDe(q,60,62,[a1('Oh… mes lignes ne se referment pas.')],[a1('Ce n’est pas un carré !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour les coins d’un carré,'),qd('de combien faut-il tourner ?')];
  const tq=k=>mq(k)-q;
  const choix=[['de 60°',tq(10),tq(14)],['de 90°',tq(14),tq(18)],['de 4°',tq(18),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Un'); const rep=[dr('Un carré a 4 angles droits :'),dr('on tourne de 90° à chaque coin.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Avancer de 3 mètres,'),a3('tourner de 90°, 4 fois…')],[a3('Le carré est fermé !')]),
    ...suiteDe(f,60,60,[a4('À toi : répéter 4 fois :'),a4('avancer de 3 mètres,'),a4('tourner de 90°.')],[a4('Combien de mètres de ligne'),a4('sont peints ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#2f7d4a" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M50 205 V115 L128 70 L206 115 V205" fill="none" stroke="#f8f9fa" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`+
    `<path d="M70 205 H190" stroke="#ff8787" stroke-width="8" stroke-dasharray="16 12" stroke-linecap="round"/>`+
    `<text x="272" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Pour un carré,<br>quel angle ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'Un carré pas fermé ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat) g.montre();
      else if(T<q){ T<tTrou?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<m3(11)?g.montre():g.fier(); }
      else if(T<f){ T<tCom?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
