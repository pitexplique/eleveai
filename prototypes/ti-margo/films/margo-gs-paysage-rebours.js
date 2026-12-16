/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 11 : « Le départ de la course » (notion « La comptine des nombres »,
   micro gs_comptine_rebours), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-rebours-paysage.json.
   Sofia est entraîneuse : dix, neuf… un, partez ! Elle baisse un doigt à chaque nombre.
   Q1 : sept, six… ? A 5, B 8, C 4 → A. Q2 : dix, neuf, huit… six, le nombre oublié ? A 9, B 5, C 7 → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Grands dessins : pendant une question et sa réponse, la caméra s'approche (tableau visible de x = -103 à 1159) ; la carte
   occupe x > 745 et y < 505.
   ============================================================ */
FILMS['rebours']=function(outils){
  const NBSP='\u00A0', N=['dix','neuf','huit','sept','six','cinq','quatre','trois','deux','un'];
  const DUR={'00-accroche':15.88,'01-rebours':11.975,'02-moins':11.39,'03-question':16.37,'03b-reponse':13.595,'04-question':19.3,'04b-reponse':13.19,'05-appris':14.265,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-rebours':1.2,'02-moins':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tSofia=m0('Sofia'), tCourir=m0('courir'), tDepart=m0('départ');
  const m1=m('01-rebours'), D1=N.map(w=>m1(w)), tPartez=m1('partez'), tBaisse=m1('baisse');
  const m2=m('02-moins'), V2={10:m2('dix'),9:m2('neuf'),5:m2('cinq'),4:m2('quatre')}, tMoins2=m2('un');
  const mq1=m('03-question'), t7q=mq1('sept'), t6q=mq1('six'), tQuel1=mq1('Quel');
  const mr1=m('03b-reponse'), t7r=mr1('sept'), t6r=mr1('six'), t5r=mr1('cinq'), tBaisseR=mr1('baisse'), t8r=mr1('huit'), tAvance=mr1('avançant'), t4r=mr1('quatre'), tSaute=mr1('sauté');
  const mq2=m('04-question'), Q2={10:mq2('dix'),9:mq2('neuf'),8:mq2('huit'),6:mq2('six')}, tOublie=mq2('oublié');
  const mr2=m('04b-reponse'), R2={10:mr2('dix'),9:mr2('neuf'),8:mr2('huit'),7:mr2('sept'),6:mr2('six')}, t9f=mr2('neuf',2), t5f=mr2('cinq');
  const mA=m('05-appris'), tRebA=mA('rebours'), tEnvA=mA("l'envers"), tFoisA=mA('fois'), DA=N.map((w,i)=>mA(w,i===0||i===9?2:1));
  const tUnA=mA('un',3); DA[9]=tUnA;
  const finTitre=m0('stade')-.3;

  /* ---------- dessins locaux (suffixe RB) ---------- */
  function stadeRB(c,{yP=430,tribune=true,soleil=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); if(soleil){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(970,70,44,0,7); c.fill(); }
    if(tribune){ c.fillStyle='#adb5bd'; c.fillRect(-200,yP-190,1456,130); for(let k=0;k<87;k++){ c.fillStyle=['#ff8787','#74c0fc','#ffe066','#8ce99a','#fff'][(k*7+(k/29|0))%5]; c.beginPath(); c.arc(-112+k%29*45+(k/29|0)*14,yP-168+(k/29|0)*38,13,0,7); c.fill(); } }
    c.fillStyle='#69db7c'; c.fillRect(-200,yP-60,1456,70); c.fillStyle='#d9480f'; c.fillRect(-200,yP,1456,600); c.strokeStyle='#fff'; c.lineWidth=5; for(let y=yP+6;y<760;y+=74){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); } }
  /* Sofia : survêtement bleu, sifflet autour du cou */
  function sofiaRB(c,x,yBas,s,{bras=0}={}){ personneGS(c,x,yBas,s,{haut:'#1c7ed6',tablier:false,cheveux:'#212529',peau:'#a9714b',bras});
    c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(-18,-290); c.lineTo(0,-236); c.lineTo(18,-290); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#862e09'; c.lineWidth=3; c.beginPath(); c.arc(0,-226,12,0,7); c.fill(); c.stroke(); c.fillRect(4,-236,20,10);
    c.strokeStyle='#fff'; c.lineWidth=5; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*38,-284); c.lineTo(sx*50,-116); c.stroke(); } c.restore(); }
  /* eleveE plafonne sa taille : on agrandit autour des pieds */
  const eleveG=(c,x,y,s,coul,o)=>{ c.save(); c.translate(x,y); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); };
  const TEE=['#ff6b6b','#ffd43b','#51cf66','#cc5de8'];
  function coureursRB(c,T,x,y0,pas,s,t0,dx=190){ const u=t0===null?0:Math.max(0,T-t0); for(let i=0;i<4;i++) eleveG(c,x+i*dx+u*(420+i*36),y0+i*pas,s,TEE[i],{k:i,saute:u>0?Math.abs(Math.sin(T*11+i))*20:0}); }
  /* la ligne de départ, en biais (chaque coureur a son couloir) */
  const ligneRB=(c,x,yR,y0,y1)=>{ const X=y=>x+(y-yR)*4.2; c.fillStyle='#fff'; c.beginPath(); c.moveTo(X(y0),y0); c.lineTo(X(y0)+70,y0); c.lineTo(X(y1)+70,y1); c.lineTo(X(y1),y1); c.closePath(); c.fill(); };
  const doigts=(T,D)=>{ let n=10; D.forEach((t,i)=>{ if(T>=t) n=10-i; }); return n; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ stadeRB(c,{tribune:false});
      if(T<DA[0]-.4){ /* un seul grand dessin à la fois : les coureurs partent, les mains, la bande à l'envers */
        if(T<tRebA+1.5&&T<tEnvA-.2) coureursRB(c,T,60,600,30,2.5,tRebA,230);
        else if(T<tEnvA-.2) mainsCT(c,528,540,T>=tFoisA?8:9,2.6);
        else { mainsCT(c,528,610,T>=tFoisA?8:9,1.6); const n=Math.max(2,6-Math.max(0,Math.floor((T-tEnvA)/.9))); bandeCT(c,T,-42,230,1,6,190,{},k=>k===n?1:0); if(n<6) flecheCT(c,caseCT(-42,1,190,n+1),caseCT(-42,1,190,n),122,1,{h:40}); } }
      else { const n=doigts(T,DA); mainsCT(c,250,540,n,2.6); bulleNbGS(c,860,320,n,{r:190,z:Math.min(1.1,zoom(T,DA[10-n],.4)),lueur:.5}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, v=enR?{...Q2,7:R2[7],5:t5f}:Q2, w=138,x0=-96, yB=196; stadeRB(c,{yP:470,tribune:false,soleil:false});
      const der=k=>{ if(!enR) return k===7&&T>=tOublie?.5:(T>=(Q2[k]??1e9)&&T<Q2[k]+.6?1:0); if(T>=t5f) return k===5?.7:0; if(T>=t9f) return k===9?.7:0; if(k===7&&T>=R2[7]) return 1; return T>=(R2[k]??1e9)&&T<R2[k]+.6?1:0; };
      bandeCT(c,T,x0,yB,5,10,w,v,der);
      if(T>=tOublie&&(!enR||T<R2[7])) etiquetteME(c,'?',caseCT(x0,5,w,7),yB,66,{z:zoom(T,tOublie,.4),coul:'#c2255c'});
      if(!enR||T<R2[7]-.3) flecheCT(c,caseCT(x0,5,w,10),caseCT(x0,5,w,9),yB-80,enR?1:entreE(T,Q2[9]-.3,Q2[9]),{h:42});
      else if(T<t9f) flecheCT(c,caseCT(x0,5,w,8),caseCT(x0,5,w,7),yB-80,entreE(T,R2[7]-.3,R2[7]+.1),{h:42});
      sofiaRB(c,60,706,1,{bras:.7}); eleveG(c,330,700,2.8,'#ff6b6b',{k:1}); eleveG(c,560,700,2.8,'#51cf66',{k:2});
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1; stadeRB(c,{yP:560,tribune:false,soleil:false});
      const n=enR?(T>=t5r?5:T>=t6r?6:7):(T>=t6q?6:7);
      if(T>=t7q) bulleNbGS(c,30,102,7,{r:86,z:Math.min(1.1,zoom(T,enR?t7r:t7q,.4))}); if(T>=t6q) bulleNbGS(c,270,102,6,{r:86,z:Math.min(1.1,zoom(T,enR?t6r:t6q,.4))});
      if(enR&&T>=t5r) bulleNbGS(c,510,102,5,{r:90,z:Math.min(1.1,zoom(T,t5r,.4)),lueur:1}); else if(T>=tQuel1) demandeCT(c,510,102,86,zoom(T,enR?0:tQuel1,.4));
      if(T>=t7q-.4) if(enR) mainsCT(c,270,428,n,1.6); else mainsCT(c,168,560,n,2);
      if(!enR) sofiaRB(c,586,712,1.14);
      else { const w=148,x0=4,v={7:t7r,6:t6r,5:t5r,8:t8r,4:t4r}; bandeCT(c,T,x0,636,4,8,w,v,k=>T>=t4r?(k===4?.7:0):T>=t8r?(k===8?.7:0):k===n&&T>=t7r?1:0);
        if(T<t8r) flecheCT(c,caseCT(x0,4,w,6),caseCT(x0,4,w,5),552,entreE(T,t5r-.3,t5r+.1),{h:30}); else if(T<t4r) flecheCT(c,caseCT(x0,4,w,7),caseCT(x0,4,w,8),552,entreE(T,tAvance-.4,tAvance+.2),{coul:'#868e96',h:30}); else flecheCT(c,caseCT(x0,4,w,6),caseCT(x0,4,w,4),552,entreE(T,tSaute-.4,tSaute+.2),{coul:'#868e96',h:40}); }
      tab.maj(); return; }
    if(T>=s2){ stadeRB(c,{yP:520}); const w=124,x0=-92; bandeCT(c,T,x0,206,1,10,w,V2,k=>T>=tMoins2?(V2[k]?.5:0):(k===(T>=V2[4]?4:T>=V2[5]?5:T>=V2[9]?9:T>=V2[10]?10:0)?1:0));
      const p=T>=tMoins2&&Math.sin(T*7)>0?'#c2255c':'#e8590c'; flecheCT(c,caseCT(x0,1,w,10),caseCT(x0,1,w,9),132,entreE(T,V2[9]-.5,V2[9]),{coul:p}); flecheCT(c,caseCT(x0,1,w,5),caseCT(x0,1,w,4),132,entreE(T,V2[4]-.5,V2[4]),{coul:p});
      sofiaRB(c,528,712,1,{bras:.5}); tab.maj(); return; }
    if(T>=s1){ if(T>=tPartez&&T<tPartez+1.5){ stadeRB(c,{yP:400}); ligneRB(c,400,580,406,730); sofiaRB(c,40,700,1.3,{bras:1}); coureursRB(c,T,320,580,42,2.1,tPartez); tab.maj(); return; }
      stadeRB(c,{yP:560}); const fin1=T>=tPartez+1.5, n=fin1?(T>=tBaisse?9:10):doigts(T,D1); mainsCT(c,fin1?528:250,540,n,fin1?2.9:2.6);
      if(!fin1&&T>=D1[0]) bulleNbGS(c,860,320,n,{r:190,z:Math.min(1.1,zoom(T,D1[10-n],.4)),lueur:.4}); tab.maj(); return; }
    stadeRB(c,{yP:400}); if(T>=tCourir-.4) ligneRB(c,400,580,406,730); if(T>=tSofia-.1) sofiaRB(c,40,700,1.3,{bras:T>=tDepart?.9:.2});
    if(T>=tCourir-.4) coureursRB(c,T,240+80*entreE(T,tCourir-.4,tCourir),580,42,2.1,null); tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`7 6 …${NBSP}?`,[t7q,t6q,tQuel1]),pause:phraseCT('📣',[mq1('Dis-le')]),
      choix:[[mainsSvgGS(5),mq1('cinq')],[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(4),mq1('quatre')]],reponse:phraseCT('7 6 5',[t7r,t6r,t5r])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT('10 9 8 … 6',[Q2[10],Q2[9],Q2[8],Q2[6]-.3,Q2[6]]),pause:phraseCT('📣',[mq2('Dis')]),
      choix:[[dossardSvgCT(9,'#e03131'),mq2('neuf',2)],[dossardSvgCT(5,'#1c7ed6'),mq2('cinq')],[dossardSvgCT(7,'#2f9e44'),mq2('sept')]],reponse:phraseCT('10 9 8 7 6',[R2[10],R2[9],R2[8],R2[7],R2[6]])})];
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  miniPaysageE(outils,s2+6,`10, 9, 8…<br>partez${NBSP}!<div style="font-size:150px;margin-top:10px">🏃🏁</div>`);
  return { clips,FIN,titre:'Le départ de la course',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,tPartez,tPartez+1.5,s2,q1,r1,q2,r2,ap,DA[0]-.4,f],
    question:questions[0],questions, jouer:(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } /* cadrage rapproché */ } };
};
