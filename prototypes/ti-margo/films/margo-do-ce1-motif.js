/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 13 : « Le collier de perles » (micro ce1_ordinal_suite_symboles), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-motif-short.json.
   Mon collier : une perle rose, une perle violette, et je recommence. Le fil fait deux rangées de huit (lues comme une ligne d'écriture).
   Bonne réponse B (rose) : les roses s'éclairent, numérotées 1, 3, 5, 7, 9, 11, 13, 15 ; la 15ᵉ est rose.
   Commentaire : « A, B, A, B… », « 20ᵉ lettre ? » (réponse non montrée : B). Ceinture blanche.
   ============================================================ */

const ROSE_DO13='#f783ac', VIOLET_DO13='#9c36b5';
const PX_DO13=i=>110+(i%6)*150, PY_DO13=i=>165+Math.floor(i/6)*200, PR_DO13=60;
/* Une perle : (x, y) = le centre, r = le rayon ; '?' = place vide ; z = apparition ; lueur = halo */
function perleDo13E(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), R=r*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,R+18,0,7); c.fill(); }
  if(coul==='?'){ c.save(); c.setLineDash([9,7]); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.restore(); ecrire(c,'?',x,y+2,Math.round(R*1.2),'#e67700'); return; }
  const g=c.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R); g.addColorStop(0,'#fff'); g.addColorStop(.25,coul); g.addColorStop(1,coul);
  c.fillStyle=g; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); }
/* Le fil du collier : trois rangées de six, lues comme des lignes d'écriture ; une boucle en pointillés ramène au début de la rangée suivante */
function filDo13E(c,rangs=3){ for(let r=0;r<rangs;r++){ const y=165+r*200, xf=PX_DO13(5)+70;
    c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([]); c.beginPath(); c.moveTo(40,y); c.lineTo(xf,y); c.stroke();
    if(r<rangs-1){ c.setLineDash([12,10]); c.beginPath(); c.moveTo(xf,y); c.bezierCurveTo(xf+110,y+100,-40,y+100,40,y+200); c.stroke(); c.setLineDash([]); } } }

FILMS['motif']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.055,'01-question':11.955,'01b-reponse':10.66,'02-commentaire':8.835,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte .q{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCollier0=m0('collier'), tRose0=m0('rose'), tViolet0=m0('violette'), tRecom0=m0('recommence');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuinzQ=mq('quinzième');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tRangs=[mr('un'),mr('trois'),mr('cinq'),mr('sept'),mr('neuf'),mr('onze'),mr('treize'),mr('quinze')], tQuinzR=mr('quinzième'), tRoseR=mr('rose');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tLet=[mc('A',2),mc('B'),mc('A',3),mc('B',2)], tVingtC=mc('vingtième'), tDis=mc('Dis-le');
  const finTitre=tCollier0-.4;
  const ORANGE='#e67700', ROSE='#c2255c';
  const coul=i=>i%2?VIOLET_DO13:ROSE_DO13;

  function decor(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#fff0f6'); g.addColorStop(1,'#f8f0fc'); c.fillStyle=g; c.fillRect(0,0,1056,720);
     }

  function dessiner(T){ const c=tab.c; tab.effacer(); decor(c);
    if(T>=com){ /* à toi : A, B, A, B… */
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,520,80,66,ROSE);
      tLet.forEach((t,i)=>{ if(T>=t){ const x=150+i*180, z=Math.min(1.15,zoom(T,t,.45));
        c.save(); c.translate(x,300); c.scale(z,z); c.fillStyle=i%2?'#e5dbff':'#ffdeeb'; c.strokeStyle=i%2?VIOLET_DO13:ROSE_DO13; c.lineWidth=6;
        c.beginPath(); c.roundRect(-70,-70,140,140,18); c.fill(); c.stroke(); ecrire(c,i%2?'B':'A',0,4,100,'#212529'); c.restore(); } });
      if(T>=tLet[3]) ecrire(c,'…',870,320,100,'#495057');
      if(T>=tVingtC){ rangDO(c,20,450,520,76,{suite:'lettre',carton:true,z:zoom(T,tVingtC,.45)}); rondNombreE(c,'?',740,520,48,{z:zoom(T,tVingtC+.4,.5),coul:ORANGE}); }
      tab.maj(); return; }

    filDo13E(c,T>=q?3:2);
    const enR=T>=r;
    let n=0;
    if(T<q){ n=(T>=tRose0?1:0)+(T>=tViolet0?1:0); if(T>=tRecom0) n=Math.min(12,3+Math.floor((T-tRecom0)/.15)); }
    else n=enR?15:12;
    for(let i=0;i<n;i++){ const k=i/2, lu=enR&&i%2===0&&T>=tRangs[k];
      let z=1; if(T<q) z=zoom(T,i===0?tRose0:i===1?tViolet0:tRecom0+(i-2)*.15,.4); else if(enR&&i>=12) z=zoom(T,r+.3+(i-12)*.15,.4);
      perleDo13E(c,PX_DO13(i),PY_DO13(i),PR_DO13,coul(i),{z,lueur:lu?(i===14&&T>=tQuinzR?1:.6):0});
      if(lu) ecrire(c,String(i+1),PX_DO13(i),PY_DO13(i)+88,60*zoom(T,tRangs[k],.4),ROSE); }
    if(T>=q&&!enR&&T>=tQuinzQ){ perleDo13E(c,PX_DO13(14),PY_DO13(14),PR_DO13,'?',{z:zoom(T,tQuinzQ,.45)});
      rangDO(c,15,640,PY_DO13(14),72,{suite:'perle',carton:true,z:zoom(T,tQuinzQ,.45)}); }
    if(enR&&T>=tQuinzR) rangDO(c,15,760,PY_DO13(14),66,{suite:': rose',carton:true,z:zoom(T,tQuinzR,.45),lueur:T>=tRoseR?1:0});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle est la'),qd(`quinzième perle${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const chiffre=(p,t)=>phraseE(t,p[3]);
  const rep=[rd('Les perles roses'),rd('sont aux rangs'),chiffre(rd('un, trois, cinq, sept,'),'1, 3, 5, 7,'),chiffre(rd('neuf, onze, treize, quinze.'),'9, 11, 13, 15.'),rd('La quinzième'),rd(`est rose${NBSP}!`)];

  const pl=(x,y,co)=>`<circle cx="${x}" cy="${y}" r="20" fill="${co}" stroke="#495057" stroke-width="2"/>`;
  let perles=''; for(let i=0;i<6;i++) perles+=pl(45+i*48,120,i%2?VIOLET_DO13:ROSE_DO13);
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#fff0f6" stroke="#8a5a2b" stroke-width="10"/>`+
    `<line x1="20" y1="120" x2="310" y2="120" stroke="#868e96" stroke-width="4"/>`+perles+
    `<circle cx="165" cy="195" r="24" fill="none" stroke="#495057" stroke-width="3" stroke-dasharray="7 5"/><text x="165" y="207" font-family="Segoe UI" font-weight="800" font-size="34" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'La 15<sup>e</sup> perle&nbsp;:<br>rose ou violette&nbsp;?',miniC);
  return { clips,FIN,titre:'Le collier de perles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['violette',tq('A'),tq('violette')],['rose',tq('B'),tq('rose')],['blanche',tq('C'),tq('blanche')]],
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
      else if(T<com){ T>=tQuinzR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
