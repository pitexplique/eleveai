/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 32 : « Le drapeau de l'équipe » (micro ce2_fraction_representer), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-colorier-fraction-short.json.
   Je peins le drapeau de mon équipe : vert aux deux tiers. Quel drapeau ? A 3 bandes égales, 2 vertes ; B 3 bandes égales, 1 verte ;
   C 3 bandes pas égales, 2 vertes → A. Réponse : « 3 bandes égales, 2 vertes » ; B = 1/3 ; C : pas égales. Commentaire : 3/8 en vert, combien de parts égales ?
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe Fc32). Ceinture blanche.
   ============================================================ */

/* Un panneau sombre OPAQUE */
function panneauFc32E(c,x,y,w,h,r=30){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.fill(); }
/* Le gymnase : mur clair, espalier, parquet */
function gymnaseFc32E(c){ c.fillStyle='#fff3bf'; c.fillRect(-200,-200,1456,1120);
  c.strokeStyle='#e8c88a'; c.lineWidth=8; for(let x=-160;x<1300;x+=40){ c.beginPath(); c.moveTo(x,130); c.lineTo(x,480); c.stroke(); }
  c.fillStyle='#fff3bf'; c.fillRect(-200,-200,1456,330);
  c.fillStyle='#d9a066'; c.fillRect(-200,480,1456,700);
  c.strokeStyle='rgba(122,74,29,.35)'; c.lineWidth=3; for(let y=480;y<900;y+=40){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,600); c.lineTo(1256,600); c.stroke(); }
/* Un drapeau sur sa hampe : (x, y) le centre de la toile, w × h ; parts = proportions des bandes verticales, verts = nombre de bandes vertes (à gauche) */
function drapeauFc32E(c,x,y,w,h,parts,verts,{lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z);
  c.fillStyle='#868e96'; c.fillRect(x-w*k/2-16,y-h*k/2-20,12,h*k+190); c.fillStyle='#fab005'; c.beginPath(); c.arc(x-w*k/2-10,y-h*k/2-24,11,0,7); c.fill();
  bandePartsE(c,x,y,w,h,parts.length,verts,{fond:'#f8f9fa',bord:'#343a40',coul:'#40c057',z,lueur,inegal:parts.every(p=>p===parts[0])?null:parts,rayon:6}); }
/* Une lettre de choix dans un rond */
function lettreFc32E(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,46,'#212529'); }

FILMS['colorier-fraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.805,'01-question':8.75,'01b-reponse':10.64,'02-commentaire':8.405,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tDrapeau0=m0('drapeau'), tVert0=m0('vert'), tDeux0=m0('deux'), tTiers0=m0('tiers');
  const mq=(w,k=1)=>mot('01-question',w,k), tQuelQ=mq('Quel');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tTroisR=mr('Trois'), tEgalesR=mr('égales'), tDeuxR=mr('deux'), tVertesR=mr('vertes'), tDeux2R=mr('deux',2), tTiersR=mr('tiers'),
    tBR=mr('B'), tUnR=mr('un'), tTiers2R=mr('tiers',2), tCR=mr('C'), tPasR=mr('pas');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTroisC=mc('trois'), tHuitiemesC=mc('huitièmes'), tDrapeauC=mc('drapeau'), tCombienC=mc('combien'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', VE='#8ce99a';
  const XS=[210,528,846], Y=320, W=250, H=190;
  const DR=[[[1,1,1],2,'A'],[[1,1,1],1,'B'],[[2.3,.7,1],2,'C']];

  /* le haut : « 2/3 en vert » (ou « 3/8 en vert ? ») */
  function haut(c,T,n,d,t0,t1,suite){ panneauFc32E(c,528,82,520,150,40);
    if(T>=t0) fractionE(c,n,T>=t1?d:null,400,82,50,{coulNum:VE,coulDen:BL,z:zoom(T,t0,.4)});
    if(T>=t0) ecrire(c,suite,470,84,58,VE,'left'); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 3/8 en vert, en combien de parts égales ? */
      gymnaseFc32E(c);
      drapeauFc32E(c,560,350,520,300,[1],0,{z:T>=tDrapeauC?zoom(T,tDrapeauC,.4):0});
      if(T<tTroisC){ panneauFc32E(c,528,82,520,130,40); ecrire(c,`À toi${NBSP}!`,528,84,62,'#ffa94d'); }
      else haut(c,T,3,8,tTroisC,tHuitiemesC,`en vert${NBSP}?`);
      if(T>=tCombienC){ panneauFc32E(c,528,655,640,104,52); ecrire(c,`? parts égales`,528,657,64*Math.min(1.05,zoom(T,tCombienC,.4)),JA); }
      tab.maj(); return; }

    gymnaseFc32E(c);
    const enR=T>=r;
    const lu=(k)=>enR&&((k===0&&T>=tA&&T<tBR)||(k===1&&T>=tBR&&T<tCR)||(k===2&&T>=tCR));
    DR.forEach(([parts,v,L],k)=>{ const enQ=T>=q;
      drapeauFc32E(c,XS[k],Y,W,H,enQ?parts:[1],enQ?v:0,{lueur:lu(k)?1:0,z:T>=tDrapeau0||enQ?1:zoom(T,tDrapeau0,.4)});
      if(enQ&&T>=mq(L)) lettreFc32E(c,L,XS[k]-60,Y+H/2+75,{lueur:lu(k)}); });
    if(T>=tVert0) haut(c,T,2,3,tDeux0,tTiers0,'en vert');
    if(enR){
      if(T>=tTroisR){ panneauFc32E(c,528,660,900,100,50);
        const parts=[[`3${NBSP}bandes égales,`,tTroisR,BL],[`2${NBSP}vertes`,tDeuxR,VE]];
        c.font='800 60px "Segoe UI"'; const w1=c.measureText(parts[0][0]).width, w2=c.measureText(parts[1][0]).width, x0=528-(w1+w2+18)/2;
        ecrire(c,parts[0][0],x0,662,60,BL,'left'); if(T>=tDeuxR) ecrire(c,parts[1][0],x0+w1+18,662,60,VE,'left'); }
      if(T>=tUnR){ const z=zoom(T,tUnR,.4); panneauFc32E(c,XS[1]+62,Y+H/2+92,120,150,24); fractionE(c,1,3,XS[1]+62,Y+H/2+92,48,{coulNum:VE,coul:BL,z}); }
      if(T>=tPasR){ const k=Math.min(1.05,zoom(T,tPasR,.4)); panneauFc32E(c,XS[2]+86,Y+H/2+92,170,130,24); ecrire(c,'pas',XS[2]+86,Y+H/2+62,46*k,RG); ecrire(c,'égales',XS[2]+86,Y+H/2+116,46*k,RG); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel drapeau est vert'),qd(`aux deux tiers${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('deux tiers',[tDeux2R,tTiersR])];

  poserMiniature(outils,tQuelQ+1.6,'Vert aux<br>deux tiers&nbsp;?',ardoiseMini([['2 bandes vertes','#8ce99a'],['sur 3 égales']]));
  return { clips,FIN,titre:"Le drapeau de l'équipe",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le drapeau A',tq('A'),tq('A')],['le drapeau B',tq('B'),tq('B')],['le drapeau C',tq('C'),tq('C')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tTroisR&&T<tBR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
