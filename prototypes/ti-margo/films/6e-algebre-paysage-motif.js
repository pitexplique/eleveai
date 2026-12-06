/* ============================================================
   Série Algèbre 6e — PAYSAGE 03 : « Un motif qui grandit » (algebre_motif), ceinture verte, 06/12/2026.
   Voix : manim/voix/6e-algebre-motif.json. Socle : films/6e-algebre-paysage.js (filmAlgebreP).
   Salomé, serveuse : des tables carrées bout à bout (vues de dessus), les chaises autour.
   Étape 1 : 1 table, 4 chaises ; étape 2 : 2 tables, 6 ; étape 3 : 3 tables, 8 (les 2 chaises neuves en orange) ; + 2 à chaque étape ;
   le tableau 1 → 4, 2 → 6, 3 → 8, 4 → 10, 5 → 12, la rangée grandit avec lui.
   Q1 → C (3, 7, 11 : + 4) ; piège : 4 tables, ce n'est pas le double de 2 tables (12 barré), on compte 6, 8, 10 ;
   Q2 → B (5, 8, 11, 14) ; défi : 10 tables ; correction 4 + 9 × 2 = 22 (la rangée grandit table par table).
   ⛔⛔ Le nombre de chaises DESSINÉES est exact (2 × tables + 2) : moTables le vérifie (« CHAISES FAUSSES » dans la console).
   En 6e : aucune lettre, aucune équation. Questions à x < 480.
   ============================================================ */
/* Salomé, serveuse : chemise blanche, tablier noir, chignon, un plateau avec un verre */
function moSalome(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#5c3d1e',coiffure:'chignon',haut:'#f8f9fa',bas:'#212529',tablier:'#343a40',chaussures:'#212529',bras,T,
  tete:c=>{ c.fillStyle='#212529'; c.beginPath(); c.roundRect(-8,-268,16,8,3); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(x+14,y-14,52,10,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(165,216,255,.8)'; c.beginPath(); c.moveTo(x+2,y-60); c.lineTo(x+26,y-60); c.lineTo(x+22,y-20); c.lineTo(x+6,y-20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(x+38,y-30,10,0,7); c.fill(); }}); }

/* Une chaise vue de dessus : centre (x, y), côté cs ; dir = côté de la table où elle est ('h' au-dessus, 'b' dessous, 'g' à gauche, 'd' à droite) :
   le dossier est du côté opposé à la table ; z = taille (apparition), coul = couleur (bleu, ou orange pour une chaise neuve) */
function moChaise(c,x,y,cs,dir,z=1,coul='#74c0fc'){ if(z<=0) return; const k=Math.min(1.25,z), w=cs*k; c.save(); c.translate(x,y);
  c.fillStyle=coul; c.strokeStyle='#1c3d5a'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w/2,w,w,8); c.fill(); c.stroke();
  const e=w*.26; c.fillStyle='#1c3d5a';
  if(dir==='h') c.fillRect(-w/2,-w/2,w,e); else if(dir==='b') c.fillRect(-w/2,w/2-e,w,e); else if(dir==='g') c.fillRect(-w/2,-w/2,e,w); else c.fillRect(w/2-e,-w/2,e,w);
  c.restore(); }
/* Les chaises d'une rangée de n tables (x = bord gauche, yC = milieu, s = côté d'une table), dans l'ordre du tour :
   bout gauche, chaises du haut (gauche → droite), bout droit, chaises du bas (droite → gauche) ; neuve = celles de la dernière table */
function moPlaces(x,yC,n,s){ const cs=s*.42, g=s*.1, d=s/2+g+cs/2, L=[];
  L.push({x:x-g-cs/2,y:yC,dir:'g',neuve:false});
  for(let i=0;i<n;i++) L.push({x:x+i*s+s/2,y:yC-d,dir:'h',neuve:i===n-1&&n>1,i});
  L.push({x:x+n*s+g+cs/2,y:yC,dir:'d',neuve:false});
  for(let i=n-1;i>=0;i--) L.push({x:x+i*s+s/2,y:yC+d,dir:'b',neuve:i===n-1&&n>1,i});
  return L; }
/* Une rangée de n tables carrées collées, avec ses chaises.
   o = { tz(i) : taille de la table i (0 = absente), cz(k, place) : taille de la chaise k (0 = absente), orange(place) : chaise en orange,
         num : écrire le numéro de chaque table, fant(i) : table i en pointillé pâle (pas encore posée) } */
function moTables(c,x,yC,n,s,o={}){ const {tz=()=>1,cz=()=>1,orange=()=>false,num=false,fant=()=>false}=o;
  for(let i=0;i<n;i++){ const z=tz(i); if(z<=0) continue; const k=Math.min(1.15,z), w=s*k, cx=x+i*s+s/2;
    c.save(); if(fant(i)){ c.globalAlpha=.4; c.setLineDash([12,9]); c.strokeStyle='#e9ecef'; c.lineWidth=4; c.strokeRect(cx-w/2+3,yC-w/2+3,w-6,w-6); c.restore();
      if(num) ecrire(c,String(i+1),cx,yC+2,s*.4,'rgba(233,236,239,.5)'); continue; }
    c.fillStyle='#b07a45'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.rect(cx-w/2,yC-w/2,w,w); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.22)'; c.lineWidth=3; c.strokeRect(cx-w/2+10,yC-w/2+10,w-20,w-20); c.restore();
    if(num) ecrire(c,String(i+1),cx,yC+2,s*.4,'#fff4e6'); }
  const P=moPlaces(x,yC,n,s); let vues=0;
  P.forEach((p,k)=>{ const z=cz(k,p); if(z>0){ vues++; moChaise(c,p.x,p.y,s*.42,p.dir,z,orange(p)?AL_ECART:'#74c0fc'); } });
  if(P.length!==2*n+2) console.error('CHAISES FAUSSES',n,P.length);
  return {P,vues}; }

FILMS['motif']=function(outils){
  const DUR={'00-garde':5.46,'01-situation':12.23,'02-etapes':10.12,'03-regularite':9.07,'04-tableau':11.94,'05-question':16.935,'05b-reponse':8.575,
    '06-piege':15.835,'07-question':17.2,'07b-reponse':9.3,'08-defi':9.325,'08b-correction':12.245,'09-finale':11.335,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* Les 3 étapes (écrans 02 et 03) : tables de 96 px, rangées à y 130 / 335 / 540 */
  const SE=90, XE=200, YE=[112,300,488];   /* tables 90 (au lieu de 100), rangées resserrées : « la régularité » touchait la 3e rangée et le bas du tableau */
  /* Les chaises qui paraissent une à une (pas de 0,07 s) à partir de t */
  const uneAune=(T,t,pas=.07)=>(k)=>T>=t+k*pas?zz(T,t+k*pas):0;
  /* Une flèche courbe « + n » d'une case à l'autre (sous ou sur une ligne de nombres) */
  function arc(c,x1,x2,y,dir,txt,u=1,coul=AL_ECART,taille=40){ if(u<=0) return; const m=(x1+x2)/2, h=34*dir; c.save(); c.globalAlpha=Math.min(1,u);
    c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1+8,y); c.quadraticCurveTo(m,y+h*1.6,x2-8,y); c.stroke();
    const a=Math.atan2(-h*1.6,(x2-8)-m); c.beginPath(); c.moveTo(x2-8,y); c.lineTo(x2-8-14*Math.cos(a-.5),y-14*Math.sin(a-.5)); c.moveTo(x2-8,y); c.lineTo(x2-8-14*Math.cos(a+.5),y-14*Math.sin(a+.5)); c.stroke();
    c.restore(); if(txt) ecrire(c,txt,m,y+h*1.6+dir*26,taille*Math.min(1.15,u<1?1:u),coul); }
  /* Une case de tableau (bord craie) avec son texte */
  function caseT(c,x,y,w,h,txt='',taille=50,coul=AL_BLANC,bord='rgba(248,249,250,.8)'){ c.strokeStyle=bord; c.lineWidth=4; c.strokeRect(x,y,w,h); if(txt) ecrire(c,txt,x+w/2,y+h/2+2,taille,coul); }
  /* Des points en rangées de 4 (le motif 3, 7, 11) ; les nb derniers en orange */
  function points(c,cx,y,n,neufs=0,z=1){ for(let k=0;k<n;k++){ const r=Math.floor(k/4), col=k%4; c.fillStyle=k>=n-neufs?AL_ECART:AL_BAR_T;
    c.beginPath(); c.arc(cx-39+col*26,y+r*26,10*Math.min(1.15,z),0,7); c.fill(); } }

  const film=filmAlgebreP(outils,{ DUR, titre:'Un motif qui grandit', ceinture:3,
    mini:'Un motif<br>qui grandit', tMini:S=>S.e1+6,
    questions:[
      { choix:['de 3','de 7','de 4'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Un motif commence par 3, 7, 11…'),d('De combien augmente-t-il'),d('à chaque étape ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [d('7 − 3, 4.'),d('11 − 7, 4.')]; } },
      { choix:['17','14','12'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Étape 1 : 5.'),d('On ajoute 3 à chaque étape.'),d('Combien vaut l’étape 4 ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('5, puis 8, puis 11, puis 14.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const t1=K('09-finale',5), t2=K('09-finale',18), t3=K('09-finale',23), XT=330;
        if(T>=S.ap+.1){ const n=T<t1?1:T<t1+.6?1:T<t1+1.2?2:3; c.globalAlpha=ap(T,S.ap+.1,.4); moTables(c,40,215,n,50,{orange:p=>p.neuve}); c.globalAlpha=1;   /* 1 table dès le titre (ardoise vide ≈ 2,5 s) */
          if(T>=K('09-finale',11)) ecrire(c,'on cherche ce qui s’ajoute',XT,190,40*zz(T,K('09-finale',11)),AL_BLANC,'left');
          if(T>=K('09-finale',14)) ecrire(c,'à chaque étape : + 2',XT,250,40*zz(T,K('09-finale',14)),AL_ECART,'left'); }
        if(T>=t2){ const u=ap(T,t2,.4); c.globalAlpha=u; [['tables','1','2','3'],['chaises','4','6','8']].forEach((l,j)=>l.forEach((s,i)=>caseT(c,i?60+(i-1)*60:-60,350+j*60,i?60:120,60,s,i?36:30,j?AL_TOTAL:AL_BLANC))); c.globalAlpha=1;
          if(T>=K('09-finale',20)) ecrire(c,'on fait un tableau',XT,410,40*zz(T,K('09-finale',20)),AL_BLANC,'left'); }
        if(T>=t3){ alTexteBarre(c,T,K('09-finale',26),'le double',90,590,46,AL_FAUX);
          ecrire(c,'on ne double pas sans réfléchir',XT,590,40*zz(T,t3),AL_FAUX,'left'); }   /* 46 : sortait à droite en grossissant ; 40 pour toutes les lignes */
        return; }
      if(T>=S.co){ /* correction : la rangée de 10 tables grandit table par table : 4 chaises, puis 2 de plus × 9 → 22 */
        const XR=40, YR=280, SR=88;
        const t4=K('08b-correction',1), tP=K('08b-correction',7), t9=K('08b-correction',14);
        const pas=(t9+.9-tP)/9, n=T<tP?1:Math.min(10,1+Math.floor((T-tP)/pas)+1);
        /* les tables posées (1 → n) en plein ; les autres en pointillé ; les chaises de la rangée de n tables */
        moTables(c,XR,YR,10,SR,{num:true,fant:i=>i>=n,cz:()=>0});
        const P=moPlaces(XR,YR,n,SR), tNeuve=i=>tP+(i-1)*pas;
        P.forEach(p=>{ if(T<t4) return; const prem=p.dir==='g'||p.dir==='d'||p.i===0, z=prem?zz(T,t4):zz(T,tNeuve(p.i)); moChaise(c,p.x,p.y,SR*.42,p.dir,z,prem?'#74c0fc':AL_ECART); });
        if(P.length!==2*n+2) console.error('CHAISES FAUSSES',n,P.length);
        if(T>=t4) etiqCraie(c,'1re table : 4 chaises',XR+SR/2+150,YR-150,40*zz(T,t4),AL_BAR_T);
        if(T>=t9) alAccolade(c,XR+SR,XR+10*SR,YR+100,{u:ap(T,t9,.4),txt:'9 autres tables : + 2 chacune',taille:42,coul:AL_ECART,h:20,ecart:30});
        alProg(c,[[K('08b-correction',16),'4'],[K('08b-correction',17),'4 +'],[K('08b-correction',18),'4 + 9'],[K('08b-correction',19),'4 + 9 ×'],[K('08b-correction',20),'4 + 9 × 2']],T,528,560,60,AL_BLANC);
        alProg(c,[[K('08b-correction',21),'4'],[K('08b-correction',22),'4 +'],[K('08b-correction',23),'4 + 18'],[K('08b-correction',24),'4 + 18 = 22 chaises']],T,528,650,60,AL_OK);
        return; }
      if(T>=S.de){ /* le défi : 10 tables bout à bout ; combien de chaises ? (la rangée se pose dès le début du défi) */
        alBandeauDefi(c,T,S.de);
        const t10=K('08-defi',6), tq=K('08-defi',13);
        moTables(c,40,300,10,88,{tz:i=>T>=S.de+.3+i*.14?zz(T,S.de+.3+i*.14):0,cz:()=>0,num:T>=t10});
        if(T>=t10) alAccolade(c,40,920,300-62,{dir:-1,u:ap(T,t10,.4),txt:'10 tables',taille:46,h:18,ecart:28});
        if(T>=tq) etiqCraie(c,'chaises : ?',480,460,58*zz(T,tq),'#ffd43b');
        return; }
      if(T>=S.q2){ /* question 2 : étape 1 : 5 ; + 3 à chaque étape ; l'étape 4 ? */
        const X0=-80, W0=170, WC=90, YA=200, H=95;
        const tE=K('07-question',1), t5=K('07-question',3), t3=K('07-question',6), t4=K('07-question',13);
        const v=[[5,K('07-question',3)],[8,K('07b-reponse',4)],[11,K('07b-reponse',6)],[14,K('07b-reponse',8)]];
        if(T>=tE){ caseT(c,X0,YA,W0,H,'étape',38); caseT(c,X0,YA+H,W0,H,'nombre',38,AL_TOTAL);
          for(let i=0;i<4;i++){ const x=X0+W0+i*WC; caseT(c,x,YA,WC,H,String(i+1),46); caseT(c,x,YA+H,WC,H);
            const [n,t]=v[i]; const dans=T>=S.r2||i===0;
            if(dans&&T>=t) ecrire(c,String(n),x+WC/2,YA+H*1.5+2,50*zz(T,t),i===3?AL_OK:AL_TOTAL);
            else if(i===3&&T>=t4) ecrire(c,'?',x+WC/2,YA+H*1.5+2,56*zz(T,t4),'#ffd43b'); } }
        if(T>=t4){ const x=X0+W0+3*WC; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.strokeRect(x-4,YA-4,WC+8,2*H+8); }
        for(let i=0;i<3;i++){ const x=X0+W0+i*WC+WC/2; if(T>=t3) arc(c,x,x+WC,YA+2*H+10,1,'+ 3',ap(T,t3,.4)); }
        if(T>=S.r2){ const tF=K('07b-reponse',17); if(T>=tF) etiqCraie(c,'+ 3, trois fois',190,625,52*zz(T,tF),AL_OK);
          if(T>=K('07b-reponse',14)) ecrire(c,'étape 1 → étape 4 :',190,548,44*zz(T,K('07b-reponse',14)),AL_BLANC);   /* 520 : touchait les « + 3 » */ }
        return; }
      if(T>=S.pi){ /* le piège : 2 tables → 6 chaises ; 4 tables, ce n'est pas le double (12, barré) ; on compte 6, 8, 10 */
        alBandeauPiege(c,T,S.pi);
        const SP=90, XA=60, YA=228, YB=412, YC=596, XB2=XA+2*SP+2*(SP*.1+SP*.42)+14;
        const t2=K('06-piege',3), t6=K('06-piege',5), t4=K('06-piege',8), t12=K('06-piege',15), tBo=K('06-piege',19), tNo=K('06-piege',24);
        const c6=K('06-piege',28), c8=K('06-piege',29), c10=K('06-piege',31);
        const tT0=S.pi+.3;   /* les 2 tables dès le bandeau (ardoise vide ≈ 2,5 s) */
        if(T>=tT0) moTables(c,XA,YA,2,SP,{tz:()=>zz(T,tT0),cz:k=>T>=t6?uneAune(T,t6)(k):0});
        alProg(c,[[t2,'2 tables'],[t6,'2 tables : 6 chaises']],T,820,YA,52,AL_BLANC);
        if(T>=t4){ const R=moTables(c,XA,YB,2,SP,{tz:()=>zz(T,t4)}); moTables(c,XB2,YB,2,SP,{tz:()=>zz(T,t4+.3),cz:()=>T>=t4+.3?1:0});
          if(T>=tBo){ const a=R.P.find(p=>p.dir==='d'), b=moPlaces(XB2,YB,2,SP).find(p=>p.dir==='g'), u=ap(T,tBo,.4);
            cercle(c,a.x,a.y,40,AL_FAUX,u); cercle(c,b.x,b.y,40,AL_FAUX,u); } }
        if(T>=t4) ecrire(c,'4 tables : le double ?',850,YB-38,46*zz(T,t4),AL_BLANC);
        if(T>=t12) alTexteBarre(c,T,tNo,'12 chaises',850,YB+30,52,AL_FAUX);
        if(T>=c6){ const n=T<c8?2:T<c10?3:4; moTables(c,XA,YC,n,SP,{orange:p=>p.neuve&&n>2}); }
        alProg(c,[[c6,'6,'],[c8,'6, 8,'],[K('06-piege',30),'6, 8, puis'],[c10,'6, 8, puis 10 chaises ✓']],T,830,YC,50,AL_OK);
        return; }
      if(T>=S.q1){ /* question 1 : un motif 3, 7, 11… (en points : + 4 à chaque étape) */
        const XS=[-20,140,300], Y=250;
        const tn=[K('05-question',5),K('05-question',6),K('05-question',7)], tq=K('05-question',8);
        const t4a=K('05b-reponse',5), t4b=K('05b-reponse',9), tA=K('05b-reponse',12);
        [3,7,11].forEach((n,i)=>{ if(T<tn[i]) return; const z=zz(T,tn[i]); c.strokeStyle='rgba(248,249,250,.8)'; c.lineWidth=4; c.beginPath(); c.roundRect(XS[i]-65,Y-55,130,110,14); c.stroke();
          ecrire(c,String(n),XS[i],Y+2,70*z,AL_TOTAL); points(c,XS[i],Y+95,n,i&&T>=S.r1?4:0,z); });
        if(T>=tn[2]) ecrire(c,'…',430,Y,70,AL_TOTAL);
        if(T>=tq&&T<S.r1){ arc(c,XS[0],XS[1],Y-62,-1,'?',ap(T,tq,.4),'#ffd43b',48); arc(c,XS[1],XS[2],Y-62,-1,'?',ap(T,tq,.4),'#ffd43b',48); }
        if(T>=S.r1){ if(T>=t4a) arc(c,XS[0],XS[1],Y-62,-1,'+ 4',ap(T,t4a,.4)); if(T>=t4b) arc(c,XS[1],XS[2],Y-62,-1,'+ 4',ap(T,t4b,.4));
          alProg(c,[[K('05b-reponse',2),'7'],[K('05b-reponse',3),'7 −'],[K('05b-reponse',4),'7 − 3'],[t4a,'7 − 3 = 4']],T,190,490,58,AL_BLANC);
          alProg(c,[[K('05b-reponse',6),'11'],[K('05b-reponse',7),'11 −'],[K('05b-reponse',8),'11 − 7'],[t4b,'11 − 7 = 4']],T,190,570,58,AL_BLANC);
          if(T>=tA) etiqCraie(c,'+ 4 à chaque étape',215,665,48*zz(T,tA),AL_OK); }   /* (190, 52) : sortait à gauche en grossissant */
        return; }
      if(T>=S.e3){ /* le tableau : 1 → 4, 2 → 6, 3 → 8, 4 → 10, 5 → 12 ; la rangée grandit au-dessus */
        const X0=-60, W0=260, WC=160, YT=330, H=100;
        const tTab=S.e3+.1   /* le tableau vide dès le début du chapitre (ardoise vide ≈ 1,5 s) */, tt=[4,8,11,14,17].map(i=>K('04-tableau',i)), tc=[6,10,13,16,19].map(i=>K('04-tableau',i));
        let n=0; tt.forEach(t=>{ if(T>=t) n++; }); const nc=tc.filter(t=>T>=t).length;
        if(n>0){ /* la rangée de n tables : les chaises de l'étape d'avant, puis les 2 neuves (orange) au mot « chaises » */
          moTables(c,170,170,n,84,{tz:i=>i===n-1?zz(T,tt[i]):1,orange:p=>p.neuve,
            cz:(k,p)=>n===1?(nc>=1?zz(T,tc[0]):0):(p.neuve?(nc>=n?zz(T,tc[n-1]):0):1)}); }
        if(T>=tTab){ const u=ap(T,tTab,.4); c.globalAlpha=u;
          caseT(c,X0,YT,W0,H,'tables',48); caseT(c,X0,YT+H,W0,H,'chaises',48,AL_TOTAL);
          for(let i=0;i<5;i++){ const x=X0+W0+i*WC; caseT(c,x,YT,WC,H); caseT(c,x,YT+H,WC,H);
            if(T>=tt[i]) ecrire(c,String(i+1),x+WC/2,YT+H/2+2,56*zz(T,tt[i]),AL_BLANC);
            if(T>=tc[i]) ecrire(c,String(4+2*i),x+WC/2,YT+H*1.5+2,56*zz(T,tc[i]),AL_TOTAL);
            if(i>0&&T>=tc[i]) arc(c,x-WC/2,x+WC/2,YT+2*H+8,1,'+ 2',ap(T,tc[i],.4)); }
          c.globalAlpha=1; }
        return; }
      if(T>=S.e1){ /* étapes 1, 2, 3 (et, à l'écran 03, la régularité : + 2 à chaque étape) */
        const enE2=T>=S.e2;
        const te=[0,6,12].map(i=>K('02-etapes',i)), tt=[2,8,14].map(i=>K('02-etapes',i)), tc=[4,10,16].map(i=>K('02-etapes',i));
        const t2c=enE2?K('03-regularite',4):1e9, tCote=enE2?K('03-regularite',8):1e9, tReg=enE2?K('03-regularite',14):1e9, tP2=enE2?K('03-regularite',17):1e9;
        for(let r=0;r<3;r++){ if(T<te[r]) continue; const y=YE[r], n=r+1;
          ecrire(c,'Étape '+n,-80,y,54*zz(T,te[r]),AL_BLANC,'left');
          if(T>=tt[r]) moTables(c,XE,y,n,SE,{tz:i=>zz(T,tt[r]+i*.15),cz:k=>T>=tc[r]?uneAune(T,tc[r])(k):0,
            orange:p=>p.neuve&&T>=t2c});
          if(T>=tt[r]) ecrire(c,n+(n>1?' tables':' table'),620,y,52*zz(T,tt[r]),AL_BLANC,'left');
          if(T>=tc[r]) ecrire(c,(4+2*r)+' chaises',845,y,52*zz(T,tc[r]),AL_TOTAL,'left'); }   /* 860 : à 12 px du bord droit en grossissant */
        if(T>=tCote&&T<tReg){ /* une de chaque côté : les chaises neuves clignotent */
          for(let r=1;r<3;r++) moPlaces(XE,YE[r],r+1,SE).filter(p=>p.neuve).forEach(p=>cercle(c,p.x,p.y,38+4*Math.sin((T-tCote)*8),AL_ECART,1)); }
        if(T>=tP2){ [0,1].forEach(r=>{ const y=(YE[r]+YE[r+1])/2; ecrire(c,'+ 2',1025,y,52*zz(T,tP2+r*.25),AL_ECART); }); }
        if(T>=tReg){ ecrire(c,'la régularité :',850,590,48*zz(T,tReg),AL_ECART); if(T>=K('03-regularite',17)) etiqCraie(c,'+ 2 à chaque étape',850,645,50*zz(T,K('03-regularite',17)),AL_ECART); }
        return; }
      if(T>=S.sit){ /* Salomé au restaurant : des tables carrées bout à bout ; une table seule : 4 chaises */
        moSalome(c,55,745,1.3,T,T>=K('01-situation',13)&&T<K('01-situation',21)?'montre':'bas');
        const tS=K('01-situation',4), tT=K('01-situation',16), tB=K('01-situation',18), tA=K('01-situation',21), t4=K('01-situation',25);
        if(T>=tS) ecrire(c,'serveuse',600,70,56*zz(T,tS),'#ffd43b');
        if(T>=tT) moTables(c,420,260,3,140,{tz:i=>zz(T,tT+i*.3),cz:()=>0});
        if(T>=tB) ecrire(c,'bout à bout',600,140,   /* 630, 130 : décalé et collé à « serveuse » */46*zz(T,tB),AL_BLANC);
        if(T>=tA) moTables(c,380,540,1,150,{tz:()=>zz(T,tA),cz:k=>T>=t4?uneAune(T,t4-.3,.18)(k):0});
        if(T>=t4) etiqCraie(c,'1 table : 4 chaises',870,540,48*zz(T,t4),AL_TOTAL);
        return; }
    } });
  return film;
};
