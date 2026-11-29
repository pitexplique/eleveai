/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 11 : « L'album d'images » (micro ce1_calcul_dizaines_centaines), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-dizaines-centaines-short.json.
   Mon album a 312 images, on m'en offre 100. Combien ? Bonne réponse A (412) : une plaque de plus, 3 c + 1 c = 4 c.
   Commentaire : 750 − 300 (7 plaques et 5 barres). Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un album photo ouvert : (x, y) = le centre ; w = la largeur des deux pages */
function albumE_dc(c,x,y,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.6; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#9c36b5'; c.beginPath(); c.roundRect(-w/2-14,-h/2-14,w+28,h+28,18); c.fill();
  c.fillStyle='#fffdf7'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w/2-4,h,8); c.roundRect(4,-h/2,w/2-4,h,8); c.fill(); c.stroke();
  const C=['#74c0fc','#ffa8a8','#8ce99a','#ffd43b','#b197fc','#ffc078'];
  for(let p=0;p<2;p++) for(let i=0;i<2;i++) for(let j=0;j<3;j++){ const x0=(p?14:-w/2+10)+i*(w/4-6), y0=-h/2+12+j*(h/3-4);
    c.fillStyle=C[(p*6+i*3+j)%6]; c.fillRect(x0,y0,w/4-20,h/3-16); c.strokeStyle='#495057'; c.lineWidth=2; c.strokeRect(x0,y0,w/4-20,h/3-16); }
  c.restore(); }
/* Un paquet cadeau : (x, yBas) ; w */
function cadeauE_dc(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-w*.5,w*.85,w*.75,0,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-w*.8,w,w*.8,8); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-w*.08,-w*.8,w*.16,w*.8); c.fillRect(-w/2,-w*.48,w,w*.14);
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*w*.16,-w*.88,w*.16,w*.09,sx*.5,0,7); c.fill(); c.stroke(); } c.restore(); }

FILMS['dizaines-centaines']=function(outils){
  const DUR={'00-accroche':7.85,'01-question':13.085,'01b-reponse':9.65,'02-commentaire':7.085,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tAlbum=m0('album'), t312=m0('douze'), tImages0=m0('images'), tAnniv=m0('anniversaire'), tCent0=m0('cent',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tUne=mr('une'), tCentaine=mr('centaine'), tTrois=mr('Trois'), tPlus=mr('plus'), tUne2=mr('une',2), tQuatre=mr('quatre'), t412=mr('douze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t750=mc('cinquante'), tMoins=mc('moins'), t300=mc('cents'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  const S=20;
  function dessiner(T){ const c=tab.c; tab.effacer(); c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* 750 − 300 : 7 plaques et 5 barres ; trois plaques s'allument */
      materielE(c,70,335,16,4,0,0,{zp:i=>zoom(T,t750+i*.06,.4)});
      materielE(c,70,545,16,3,5,0,{zp:i=>zoom(T,t750+(i+4)*.06,.4),zb:i=>zoom(T,t750+.4+i*.06,.4),lp:()=>T>=t300?.9:0});
      bandeauE(c,528,80,680,110,entreE(T,t750-.2,t750+.1));
      formuleM(c,T,528,80,['750','−','300','=','?'],[t750,tMoins,t300,t300+.4,t300+.4],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.r2,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }
    if(T<q){ /* l'album et le cadeau */
      albumE_dc(c,400,400,560,{z:zoom(T,tAlbum,.4)});
      if(T>=t312){ bandeauE(c,400,120,440,104,entreE(T,t312-.2,t312+.1)); ecrire(c,'312 images',400,120,72*zoom(T,t312,.4),CRAIE.blanc); }
      if(T>=tAnniv) cadeauE_dc(c,880,560,190,{z:zoom(T,tAnniv,.4),lueur:T>=tCent0?.6:0});
      if(T>=tCent0){ bandeauE(c,880,250,250,104,entreE(T,tCent0-.2,tCent0+.1)); ecrire(c,'+ 100',880,250,76*zoom(T,tCent0,.4),CRAIE.ok); }
      tab.maj(); return; }
    const rep=T>=r;
    materielE(c,20,540,S,rep?4:3,1,2,{zp:i=>i<3?(rep?1:zoom(T,q+.2+i*.1,.4)):zoom(T,tUne,.4),zb:()=>rep?1:zoom(T,q+.55,.4),zu:i=>rep?1:zoom(T,q+.65+i*.06,.4),
      lp:i=>rep&&((i<3&&T>=tTrois&&T<tPlus)||(i===3&&T>=tUne&&T<tTrois)||(i===3&&T>=tUne2&&T<tQuatre)||(T>=tQuatre&&T<t412+.6))?.8:0});
    bandeauE(c,528,80,700,110,1);
    formuleM(c,T,528,80,['312','+','100','=',rep&&T>=t412?'412':'?'],[q+.1,q+.1,q+.1,q+.1,rep?Math.max(r,T>=t412?t412:0):tQCombien],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,rep&&T>=t412?CRAIE.ok:CRAIE.jaune]);
    if(rep&&T>=tTrois){ bandeauE(c,528,640,640,96,entreE(T,tTrois-.2,tTrois+.1));
      formuleM(c,T,528,640,['3 c','+','1 c','=','4 c'],[tTrois,tPlus,tUne2,tQuatre,tQuatre],74,[CRAIE.r2,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.r2]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'images ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];

  poserMiniature(outils,q+1.6,'312 + 100,<br>ça fait<br>combien ?',ardoiseMini([['312','#f8f9fa'],['+ 100 = ?','#ffd43b']]));
  return { clips,FIN,titre:"L'album d'images",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['412',tq('A'),tq('douze')],['313',tq('B'),tq('treize')],['322',tq('C'),tq('vingt-deux')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[phraseE('312 + 100 = 412',[q,q,q,t412,t412])],suite:[] },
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
      else if(T<com){ T>=t412?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
