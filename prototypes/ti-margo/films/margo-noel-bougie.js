/* ============================================================
   Ti Margo de NOËL — SHORT « Une bougie en allume une autre » (CM2 → 6e, doubler), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-noel-bougie-short.json ; script : manim/noel-bougie/SCRIPT.md.
   Question : combien de minutes pour dépasser 1 000 ? A 10, B 100, C 1 000 → A. Ceinture jaune.
   ============================================================ */

FILMS['bougie']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':3.62,'01-panne':5.8,'02-regle':6.83,'03-question':5.45,'03b-reponse':8.095,'04-lecon':7.235,'05-commentaire':6.505,'06-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.0,'01-panne':1.0,'02-regle':1.2,'03-question':8.4,'03b-reponse':1.4,'04-lecon':1.4,'05-commentaire':1.8});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,pa,re,q,r,le,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['06-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const deco=poserNuitN(); deco.bureau.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55,fond:'#0a1330'});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:58px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMille0=m0('mille');
  const m1=(w,k=1)=>mot('01-panne',w,k), tNuit1=m1('Nuit'), tCoupe1=m1('coupé'), tBougie1=m1('bougie');
  const m2=(w,k=1)=>mot('02-regle',w,k), tChaque2=m2('Chaque'), tChaque2b=m2('chaque',2), tAutre2=m2('autre'), tUne2=m2('Une'), tDeux2=m2('deux'), tQuatre2=m2('quatre'), tHuit2=m2('huit');
  const mq=(w,k=1)=>mot('03-question',w,k), tMinutesQ=mq('minutes'), tMilleQ=mq('mille');
  const mr=(w,k=1)=>mot('03b-reponse',w,k), tDixR=mr('Dix'), tCinqR=mr('Cinq'), tPuisR=mr('puis'), tMilleR=mr('mille'), tDoublantR=mr('doublant'), tGranditR=mr('grandit');
  const mL=(w,k=1)=>mot('04-lecon',w,k), tFlammeL=mL('flamme'), tBruleL=mL('brûle'), tUneL=mL('Une'), tAllumerL=mL('allumer');
  const mc=(w,k=1)=>mot('05-commentaire',w,k), tToiC=mc('toi'), tDonnerC=mc('donner'), tRepondsC=mc('Réponds');
  const finTitre=tMille0-.08;
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffc078';
  const nuitFond=(c)=>{ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#0a1330'); g.addColorStop(1,'#1b2b55'); c.fillStyle=g; c.fillRect(-20,-20,1100,760); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 05 : le village qui brille ; à qui vas-tu donner ta lumière ? (12/12 HD : sans lune, elle chevauchait « donner ») */
      cielNoelN(c,T,{lueur:.8,lune:0}); villageN(c,T,{electrique:.3,bougies:64});
      c.fillStyle='rgba(5,10,30,.6)'; c.fillRect(-20,30,1100,250);
      cursiveN(c,'À qui vas-tu donner',528,100,62,(T-tToiC)/.6); cursiveN(c,`un peu de ta lumière${NBSP}?`,528,200,62,(T-tDonnerC)/.6);
      if(T>=tRepondsC) cartoucheN(c,`Réponds en commentaire${NBSP}!`,528,640,50,{z:zoom(T,tRepondsC,.45)});
      tab.maj(); return; }
    if(T>=le){ /* 04 : deux bougies, flamme contre flamme */
      nuitFond(c); neigeN(c,T,{n:50,alpha:.6});
      const u=douxE(entreE(T,le+.2,tFlammeL+.4)), al=douxE(entreE(T,tBruleL-.3,tBruleL+.3));
      bougieN(c,360,560,190,T,{graine:1});
      c.save(); c.translate(700-230*u*(1-al),560); c.rotate(-.45*u*(1-al)); bougieN(c,0,0,190,T,{graine:4,allumee:al}); c.restore();
      if(T>=tUneL){ c.fillStyle='rgba(5,10,30,.55)'; c.fillRect(-20,30,1100,210);
        cursiveN(c,'Une flamme ne perd rien',528,90,58,(T-tUneL)/.6); cursiveN(c,'à en allumer une autre.',528,180,58,(T-tAllumerL)/.6); }
      tab.maj(); return; }
    if(T>=r){ /* 03b : 10 minutes ; 512 → 1 024 ; le village se rallume */
      const n=Math.round(8+56*douxE(entreE(T,tCinqR-.3,tMilleR+.6)));
      cielNoelN(c,T,{lueur:n/90}); villageN(c,T,{bougies:n});
      c.fillStyle='rgba(5,10,30,.55)'; c.fillRect(-20,20,1100,290); /* 12/12 HD : la bande couvre aussi « × 2 : ça grandit très vite ! » */
      if(T>=tDixR) cartoucheN(c,`10${NBSP}minutes${NBSP}!`,528,70,60,{z:zoom(T,tDixR,.45),fond:'#d3f9d8'});
      ligneN(c,T,528,170,[['512',tCinqR,J],['→',tPuisR,B],[`1${NBSP}024`,tMilleR,OK]],80);
      if(T>=tDoublantR) ligneN(c,T,528,250,[['× 2 :',tDoublantR,OR],['ça grandit',tGranditR,OR],[`très vite${NBSP}!`,tGranditR+.3,OR]],50);
      tab.maj(); return; }
    if(T>=q){ /* 03 : la question */
      cielNoelN(c,T); villageN(c,T,{bougies:1}); voileN(c,.25);
      cartoucheN(c,`1${NBSP}000 fenêtres`,528,70,58);
      if(T>=tMinutesQ) cartoucheN(c,`?${NBSP}minutes`,528,180,58,{z:zoom(T,tMinutesQ,.45),fond:'#ffe3e3'});
      tab.maj(); return; }
    if(T>=re){ /* 02 : la règle, 1 → 2 → 4 → 8 */
      nuitFond(c); neigeN(c,T,{n:50,alpha:.6});
      if(T>=tChaque2) cartoucheN(c,`Chaque minute${NBSP}:`,528,70,54,{z:zoom(T,tChaque2,.45)});
      ligneN(c,T,528,175,[['chaque bougie',tChaque2b,J],['en allume',tChaque2b+.6,B],['une autre',tAutre2,B]],56,980);
      const G=[[110,1,tUne2],[340,2,tDeux2],[600,4,tQuatre2],[900,8,tHuit2]];
      G.forEach(([x,n,t],k)=>{ if(T>=t){ rangeeBougiesN(c,x,520,n,T,{h:76,pas:n>4?34:52,z:zoom(T,t,.4)}); ecrire(c,String(n),x,610,70*Math.min(1.08,zoom(T,t,.4)),J); }
        if(k>0&&T>=t) flecheFoisDeuxN(c,G[k-1][0]+50,380,x-(n>4?150:70),{u:(T-t)/.4}); });
      tab.maj(); return; }
    if(T>=pa){ /* 01 : la panne ; il reste une bougie */
      const el=1-douxE(entreE(T,tCoupe1-.1,tCoupe1+.25));
      cielNoelN(c,T,{lueur:.4*el}); villageN(c,T,{electrique:el}); voileN(c,.3*(1-el));
      if(T>=tNuit1) cartoucheN(c,'Nuit de Noël',528,70,56,{z:zoom(T,tNuit1,.45)});
      if(T>=tBougie1){ bougieN(c,528,700,130,T,{allumee:entreE(T,tBougie1,tBougie1+.5)}); cartoucheN(c,'1',670,560,70,{z:zoom(T,tBougie1,.45)}); }
      tab.maj(); return; }
    /* 00 : le village de Noël ; « 1 000 fenêtres ? » */
    cielNoelN(c,T,{lueur:.4}); villageN(c,T,{electrique:1});
    if(T>=tMille0) cartoucheN(c,`1${NBSP}000 fenêtres${NBSP}?`,528,70,60,{z:zoom(T,tMille0,.45)});
    tab.maj();
  }

  const P=(clip,txt,dits)=>{ const ts=dits.map(([w,k])=>mot(clip,w,k||1)); return [ts[0],ts[ts.length-1],txt,ts]; };
  const phraseQ=[P('03-question','Combien de minutes',[['Combien'],['de'],['minutes']]),P('03-question',`pour dépasser 1${NBSP}000${NBSP}?`,[['pour'],['dépasser'],['mille'],['mille'],['mille']])];
  const tq=(w,k=1)=>mot('03-question',w,k)-q;

  poserMiniature(outils,tMilleR+.8,'Une bougie<br>peut-elle<br>éclairer<br>1&nbsp;000 fenêtres&nbsp;?',ardoiseMini([['1 bougie','#ffd43b'],['× 2 chaque minute']]));
  return { clips,FIN,titre:'Une bougie en allume une autre',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',
    cuts:[finTitre,pa,re,q,r,le,com,f],
    question:{ qc:'03-question',rc:'03b-reponse',finR:le,cpt:fin('03-question')+.1,rebours:8,bonne:0,tBon:tDixR-r,
      phrase:phraseQ,pause:[],
      choix:[[`10${NBSP}minutes`,tq('Dix'),tq('Dix')],[`100${NBSP}minutes`,tq('cent'),tq('cent')],[`1${NBSP}000 minutes`,tq('mille',2),tq('mille',2)]],
      tete:[[r+.1,`10${NBSP}minutes${NBSP}!`]],reponse:[P('03b-reponse',`512 → 1${NBSP}024`,[['Cinq'],['puis'],['mille'],['mille']])],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      deco.maj(T,{guirlande:T<tCoupe1||T>=tCinqR?1:0});
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<re) T>=tBougie1?g.fier():g.oups();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<le) g.fier();
      else if(T<f) g.ouvre();
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
