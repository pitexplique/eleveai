/* ============================================================
   Série Suites CE1 — SHORT 03 : « L'ascenseur magique » (micro ce1_suite_10_100). Outils : ce1-commun.js + ce1-suite.js.
   Voix : manim/voix/ce1-suite-dix-cent-short.json (validée le 28/11). L'ascenseur monte de 100 étages d'un coup : 140, 240, 340…
   C (440) : seul le chiffre des centaines change. Commentaire : 680, 690, 700… et après ? Ceinture jaune. Compte à rebours 8 s.
   ============================================================ */
FILMS['dix-cent']=function(outils){
  const DUR={'00-accroche':10.96,'01-question':15.67,'01b-reponse':7.88,'02-commentaire':8.83,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tAsc:m('00-accroche','ascenseur'), tN:[m('00-accroche','cent',2),m('00-accroche','deux'),m('00-accroche','trois')], tWh:m('00-accroche','Whoua'),
      tEnc:m('01-question','encore'), tQuel:m('01-question','Quel'), tEt:m('01-question','étage'),
      rCent:m('01b-reponse','Cent'), r440:m('01b-reponse','quatre'), rCen:m('01b-reponse','centaines'),
      tC:[m('02-commentaire','six',1),m('02-commentaire','six',2),m('02-commentaire','sept')], tCAp:m('02-commentaire','après'), tRep:m('02-commentaire','Réponds') };
    return K; };
  const YE=[615,455,295,135], XI=220, XC=590;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* à toi : 680, 690, 700… et après ? */
      const xs=[180,400,620,840];
      rangN(c,T,xs,400,190,['680','690','700','?'],[...k.tC,k.tCAp]);
      sautsN(c,T,xs,315,'+10',[k.tC[1],k.tC[2],k.tCAp],CRAIE.jaune,46,44);
      if(T>=k.tRep) for(const [x,y] of [[200,620],[528,640],[860,620]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      return; }
    const rep=T>=k.r440, arr=[...k.tN,k.r440];
    /* la cabine : en bas, puis elle monte quand l'étage est dit */
    let yc=YE[0]+40;
    for(let i=0;i<4;i++){ const t1=arr[i], t0=t1-.6, y0=i?YE[i-1]:YE[0]+40; if(T>=t1) yc=YE[i]; else if(T>=t0){ yc=y0+(YE[i]-y0)*douxE(entreE(T,t0,t1)); break; } else break; }
    if(T>=k.tAsc) aGrandS(c,XI,400,zoom(T,k.tAsc,.5),()=>immeubleS(c,XI,712,20,300,yc,rep?pulseS(T,k.r440,k.r440+2):0));
    ['140','240','340'].forEach((s,i)=>{ if(T>=arr[i]) caseN(c,s,XC,YE[i],230,zoom(T,arr[i],.5),{h:130,idx:0,u:rep?entreE(T,k.rCen,k.rCen+.4):0}); });
    if(T>=k.tQuel&&!rep) caseN(c,'',XC,YE[3],230,zoom(T,k.tQuel,.5),{h:130,trou:true});
    if(rep) caseN(c,'440',XC,YE[3],230,zoom(T,k.r440,.5),{h:130,coul:VERT_C,lueur:pulseS(T,k.r440),idx:0,u:entreE(T,k.rCen,k.rCen+.4)});
    /* les « +100 » entre deux étages : une flèche qui monte */
    [k.tN[1]-.3,k.tN[2]-.3,T>=k.tEnc?k.tEnc:null].forEach((t,i)=>{ if(t===null||T<t) return; const y0=YE[i]-58, y1=YE[i+1]+58, u=entreE(T,t,t+.4);
      c.strokeStyle=CRAIE.jaune; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(XC+150,y0); c.lineTo(XC+150,y0+(y1-y0)*u); c.stroke();
      if(u>=1){ c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(XC+150,y1-10); c.lineTo(XC+132,y1+16); c.lineTo(XC+168,y1+16); c.closePath(); c.fill(); }
      piluleS(c,'+100',XC+300,(YE[i]+YE[i+1])/2,T,t+.2,CRAIE.jaune,56); });
    if(T>=k.tWh&&T<S.q) for(const [x,y] of [[960,120],[930,330],[380,90]]) etincelle(c,x,y,16+7*Math.sin(T*6+x));
  }
  return filmShortCE1(outils,{ DUR, titre:"L'ascenseur magique", ceinture:1, dessiner,
    choix:['350','341','440'], bonne:2,
    phrase:S=>{ const k=temps(S); return [phraseE('Quel étage ?',[k.tQuel,k.tEt,k.tEt])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('+100 → 440',[k.rCent,k.r440,k.r440])]; },
    mini:S=>{ const k=temps(S); return [k.tN[2]+.6,'140, 240, 340…<br>et après ?'+PARI,[['240 340','#ffd43b'],['?','#8ce99a']]]; } });
};
