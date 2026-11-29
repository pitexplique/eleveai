/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 17 : « La tablette du chocolatier » (micro ce1_calcul_distributivite), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-decomposer-paysage.json.
   Une tablette de 4 lignes de 12 carrés : 12 = 10 + 2, on la coupe ; 4 × 10 = 40, 4 × 2 = 8 ; 40 + 8 = 48.
   Questions : 3 × 14 → A (42) ; 5 × 15, je fais… → B (5 × 10 + 5 × 5). Ceinture blanche. « × » écrit, la voix dit « fois ».
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['decomposer']=function(outils){
  const DUR={'00-accroche':8.835,'01-couper':7.995,'02-morceaux':5.335,'03-resultat':6.615,'04-question':12.225,'04b-reponse':9.765,
    '05-question':17.44,'05b-reponse':11.495,'06-appris':7.75,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-couper':1,'02-morceaux':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,mo,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJaide=m0("J'aide"), tChocolatier=m0('chocolatier'), tTablette=m0('tablette'), t4=m0('quatre'), t12=m0('douze'), tCombien0=m0('Combien');
  const mc=(w,n=1)=>mot('01-couper',w,n), t12c=mc('Douze'), tCest=mc("c'est"), tDixC=mc('dix'), tPlusC=mc('plus'), tDeuxC=mc('deux'), tCoupe=mc('coupe'), tDixC2=mc('dix',2), tDeuxC2=mc('deux',2);
  const mm=(w,n=1)=>mot('02-morceaux',w,n), tQ1m=mm('Quatre'), tF1m=mm('fois'), tDixM=mm('dix'), t40m=mm('quarante'), tQ2m=mm('Quatre',2), tF2m=mm('fois',2), tDeuxM=mm('deux'), t8m=mm('huit');
  const ms=(w,n=1)=>mot('03-resultat',w,n), t40s=ms('Quarante'), tPlusS=ms('plus'), t8s=ms('huit'), t48s=ms('quarante-huit'), tQs=ms('Quatre'), tFs=ms('fois'), t12s=ms('douze'), t48s2=ms('quarante-huit',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ3=mq1('Trois'), tQF=mq1('fois'), tQ14=mq1('quatorze');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tT1=mr1('Trois'), tF1=mr1('fois'), tD1=mr1('dix'), t30=mr1('trente'), tT2=mr1('Trois',2), tF2=mr1('fois',2), tQu1=mr1('quatre'), t12r=mr1('douze'),
    t30b=mr1('trente',2), tPlus1=mr1('plus'), t12b=mr1('douze',2), t42=mr1('quarante-deux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPour=mq2('Pour'), tCalculer=mq2('calculer'), tQ5=mq2('cinq'), tQF2=mq2('fois'), tQ15=mq2('quinze'), tJe=mq2('je'), tFais=mq2('fais');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tC1=mr2('Cinq'), tG1=mr2('fois'), tD2=mr2('dix'), t50=mr2('cinquante'), tC2=mr2('Cinq',2), tG2=mr2('fois',2), tC3=mr2('cinq',3), t25=mr2('vingt-cinq'),
    t50b=mr2('cinquante',2), tPlus2=mr2('plus'), t25b=mr2('vingt-cinq',2), t75=mr2('soixante-quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCoupeAp=mA('coupe'), tMultiplie=mA('multiplie'), tAjoute=mA("j'ajoute");
  const finTitre=tJaide-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  const X3=CRAIE.jaune;
  /* une tablette de chocolat : n lignes de m carrés de côté s, (x0, y0) le coin haut gauche ;
     coupe = la colonne où l'on coupe, gap l'écart ; lb/ls = lueur du grand / du petit morceau ; z(i,j) = zoom de chaque carré */
  function tabletteE(c,x0,y0,n,m,s,{coupe=0,gap=0,lb=0,ls=0,z=()=>1,sh=s}={}){
    const X=j=>x0+j*s+(coupe&&j>=coupe?gap:0);
    const morceau=(j0,j1,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.5*l})`; c.beginPath(); c.roundRect(X(j0)-10,y0-10,(j1-j0)*s+20,n*sh+20,14); c.fill(); };
    if(coupe){ morceau(0,coupe,lb); morceau(coupe,m,ls); }
    for(let i=0;i<n;i++) for(let j=0;j<m;j++){ const zz=z(i,j); if(zz<=0) continue; const x=X(j)+s/2, y=y0+i*sh+sh/2, k=Math.min(1.15,zz)*.92, w=s*k, h=sh*k, r=Math.min(w,h);
      c.fillStyle='#6f3a17'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r*.12); c.fill();
      c.fillStyle='#8b4a1f'; c.beginPath(); c.roundRect(x-w*.36,y-h/2+r*.14,w*.72,h-r*.28,r*.1); c.fill();
      c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(x-w*.32,y-h/2+r*.17,w*.5,r*.08); }
    return X; }

  /* ---- l'atelier : le chocolatier, la tablette de 4 × 12 ---- */
  const S=56, Y0=230, XT=528-6*S;
  function atelier(c,T){
    c.fillStyle='#e9ecef'; c.fillRect(0,560,1056,160); c.fillStyle='#ced4da'; c.fillRect(0,560,1056,14);
    enfantE(c,95,700,1.3,{k:0,T});
    const yt=700-1.3*222; c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(55,yt-62,80,62,10); c.fill(); c.stroke(); c.beginPath(); c.ellipse(95,yt-62,52,28,0,0,7); c.fill(); c.stroke();
    if(T>=tTablette){ const u=douxE(entreE(T,tTablette,tTablette+.8)); tabletteE(c,XT,Y0+(1-u)*-300,4,12,S); }
    if(T>=t4) ecrire(c,'4',XT-60,Y0+2*S,90*zoom(T,t4,.4),X3);
    if(T>=t12) ecrire(c,'12',528,Y0-60,90*zoom(T,t12,.4),X3);
    if(T>=tCombien0) ecrire(c,'?',900,500,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
  }

  /* ---- la tablette coupée : 10 colonnes + 2 colonnes ---- */
  function coupee(c,T){
    const gap=70*douxE(entreE(T,tCoupe,tCoupe+.9));
    const lb=(T>=tDixC2&&T<tDeuxC2)||(T>=tQ1m&&T<tQ2m)?.7:0, ls=(T>=tDeuxC2&&T<mo)||(T>=tQ2m&&T<rs)?.7:0;
    const X=tabletteE(c,XT-gap/2,Y0,4,12,S,{coupe:10,gap,lb,ls});
    if(T<mo){
      formE(c,T,528,100,['12','=','10','+','2'],[t12c,tCest,tDixC,tPlusC,tDeuxC],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
      if(T>=tDixC2) ecrire(c,'10 colonnes',(X(0)+X(10))/2,Y0+4*S+60,56*zoom(T,tDixC2,.4),CRAIE.r1);
      if(T>=tDeuxC2) ecrire(c,'2',(X(10)+X(12))/2,Y0+4*S+60,56*zoom(T,tDeuxC2,.4),CRAIE.r0);
    } else {
      formE(c,T,(X(0)+X(10))/2,Y0+4*S+62,['4','×','10','=','40'],[tQ1m,tF1m,tDixM,t40m,t40m],66,[CRAIE.blanc,X3,CRAIE.r1,CRAIE.blanc,CRAIE.ok]);
      if(T>=tQ2m) formE(c,T,(X(10)+X(12))/2,Y0+4*S+130,['4','×','2','=','8'],[tQ2m,tF2m,tDeuxM,t8m,t8m],66,[CRAIE.blanc,X3,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T>=rs){ formE(c,T,528,100,['40','+','8','=','48'],[t40s,tPlusS,t8s,t48s,t48s],96);
        if(T>=tQs){ bandeauE(c,528,677,580,84,entreE(T,tQs-.2,tQs+.1)); formE(c,T,528,677,['4','×','12','=','48'],[tQs,tFs,t12s,t48s2,t48s2],74,[CRAIE.blanc,X3,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    }
  }

  /* ---- les questions, à gauche : une petite tablette ; la réponse la coupe ---- */
  function qTablette(c,T,{rep,n,m,s,sh=s,y0,titre,t0,dec,tCoupe,lbT,lsT,f}){
    const gap=rep?36*douxE(entreE(T,tCoupe,tCoupe+.7)):0;
    if(!rep) formE(c,T,240,70,titre,[t0,t0,t0,t0,t0],64,[CRAIE.blanc,X3,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    else formE(c,T,240,70,dec,[tCoupe,tCoupe,tCoupe,tCoupe,tCoupe],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
    const X=tabletteE(c,25,y0,n,m,s,{coupe:rep?10:0,gap,lb:rep&&T>=lbT[0]&&T<lbT[1]?.7:0,ls:rep&&T>=lsT[0]&&T<lsT[1]?.7:0,sh,z:(i,j)=>rep?1:zoom(T,t0+.2+i*.12+j*.02,.4)});
    if(rep&&gap>18){ ecrire(c,'10',(X(0)+X(10))/2,y0-42,56,CRAIE.r1); ecrire(c,String(m-10),(X(10)+X(m))/2,y0-42,56,CRAIE.r0); }
    if(rep) f.forEach(([toks,ts,cols],k)=>{ if(T<ts[0]) return; const y=545+k*75; bandeauE(c,245,y,470,70,k?1:entreE(T,ts[0]-.2,ts[0]+.1)); formE(c,T,245,y,toks,ts,52,cols); });
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tCoupeAp) ecrire(c,'1. je coupe : 12 = 10 + 2',70,220,58*zoom(T,tCoupeAp,.4),CRAIE.blanc,'left');
      if(T>=tMultiplie) ecrire(c,'2. je multiplie chaque morceau',70,380,58*zoom(T,tMultiplie,.4),CRAIE.blanc,'left');
      if(T>=tAjoute) ecrire(c,"3. j'ajoute : 40 + 8 = 48",70,540,58*zoom(T,tAjoute,.4),CRAIE.jaune,'left');
      tab.maj(); return; }
    const CB=[CRAIE.blanc,X3,CRAIE.r1,CRAIE.blanc,CRAIE.ok], CS=[CRAIE.blanc,X3,CRAIE.r0,CRAIE.blanc,CRAIE.ok];
    if(T>=q2){ qTablette(c,T,{rep:T>=r2,n:5,m:15,s:28,sh:52,y0:190,titre:['5','×','15','=','?'],t0:tQ5,dec:['15','=','10','+','5'],tCoupe:r2+.2,lbT:[tC1,tC2],lsT:[tC2,t50b],
      f:[[['5','×','10','=','50'],[tC1,tG1,tD2,t50,t50],CB],[['5','×','5','=','25'],[tC2,tG2,tC3,t25,t25],CS],[['50','+','25','=','75'],[t50b,tPlus2,t25b,t75,t75],null]]}); tab.maj(); return; }
    if(T>=q1){ qTablette(c,T,{rep:T>=r1,n:3,m:14,s:30,sh:66,y0:200,titre:['3','×','14','=','?'],t0:tQ3,dec:['14','=','10','+','4'],tCoupe:r1+.2,lbT:[tT1,tT2],lsT:[tT2,t30b],
      f:[[['3','×','10','=','30'],[tT1,tF1,tD1,t30,t30],CB],[['3','×','4','=','12'],[tT2,tF2,tQu1,t12r,t12r],CS],[['30','+','12','=','42'],[t30b,tPlus1,t12b,t42,t42],null]]}); tab.maj(); return; }
    if(T>=co) coupee(c,T);
    else atelier(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('3 × 14 = ?',[tQ3,tQF,tQ14,tQ14,tQ14])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['42',tqa('A'),tqa('quarante-deux')],['12',tqa('B'),tqa('douze')],['34',tqa('C'),tqa('trente-quatre')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('3 × 10 = 30',[tT1,tF1,tD1,t30,t30]),phraseE('3 × 4 = 12',[tT2,tF2,tQu1,t12r,t12r]),phraseE('30 + 12 = 42',[t30b,tPlus1,t12b,t42,t42])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[phraseE('Pour calculer',[tPour,tCalculer]),phraseE('5 × 15, je fais…',[tQ5,tQF2,tQ15,tJe,tFais])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['5 × 10 + 5',tqb('A'),tqb('cinq',3)],['5 × 10 + 5 × 5',tqb('B'),tqb('cinq',6)],['15 + 5',tqb('C'),tqb('cinq',7)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('5 × 10 = 50',[tC1,tG1,tD2,t50,t50]),phraseE('5 × 5 = 25',[tC2,tG2,tC3,t25,t25]),phraseE('50 + 25 = 75',[t50b,tPlus2,t25b,t75,t75])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-morceaux')-.3,'4 × 12<br>= 40 + 8');
  return { clips,FIN,titre:'La tablette du chocolatier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,mo,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t48s2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
