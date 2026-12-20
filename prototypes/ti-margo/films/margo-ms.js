/* Série TI MARGO, MOYENNE SECTION (4 ans) : les SHORTS, 1080 × 1920 (20/12/2026). Voix : manim/SCRIPTS-ti-margo-ms-lot1.md,
   manim/voix/margo-ms-<ép>-short.json, Julie. Le cadre est celui des paysages MS (films/margo-ms-paysage.js, relu ici) mis debout,
   comme les shorts PS (films/margo-ps.js) : un décor plein écran (toile 2D derrière Ti Margo = fond, toile devant = dev), pas d'ardoise,
   trois choix, 12 s de silence, halo doré, fin « on éteint l'écran » qui s'assombrit. Coordonnées = les pixels de l'écran 1080 × 1920 ;
   le sol de Ti Margo est à y = SOL_V. Zone sûre des shorts : y de 215 à 1700. Ti Margo se tient en bas (≈ 640 px de haut).
   Films : films/margo-ms-<épisode>.js. */
(function(){ const x=new XMLHttpRequest(); x.open('GET','films/margo-ms-paysage.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

const SOL_V=1690, PPU_V=190, D_V=1920/(2*Math.tan(20*Math.PI/180)*PPU_V);   /* le sol ; pixels par unité 3D ; la distance qui donne PPU_V */
const X_V=px=>(px-540)/PPU_V, H_V=px=>px/PPU_V;

/* Le cadre d'un short : clips, instants, deux toiles debout ; 12,4 s de calme après la question */
function kitMSv(outils,DUR,{qc='01-question',rc='01b-reponse',decor,apres={}}){
  const noms=Object.keys(DUR), clips=enchainer(.8,noms,DUR,Object.assign(Object.fromEntries(noms.map(n=>[n,n===qc?12.4:2])),apres));
  const A=Object.fromEntries(clips), {mot}=voixDe(A), dernier=noms[noms.length-1];
  const css=document.createElement('style'); css.textContent='#titre,#echelle,#carte,#fin,#panneau,#legende{display:none!important;}'; document.head.append(css);
  const toile=z=>{ const cv=document.createElement('canvas'); cv.width=1080; cv.height=1920; cv.style.zIndex=z; document.body.append(cv); return cv.getContext('2d'); };
  const fond=toile(1), dev=toile(4);
  const cd=document.createElement('canvas'); cd.width=1080; cd.height=1920; decor(cd.getContext('2d'));
  const tFin=A[dernier]+DUR[dernier], FIN=+(tFin+2.6).toFixed(2), tNuit=tFin-.9;
  return { clips,A,FIN,fond,dev,m:clip=>(w,k=1)=>mot(clip,w,k),t:clips.map(x=>x[1]),fin:x=>A[x]+DUR[x],
    debut(){ for(const c of [fond,dev]){ c.setTransform(1,0,0,1,0,0); c.globalAlpha=1; c.clearRect(0,0,1080,1920); } fond.drawImage(cd,0,0); },
    nuit(T){ if(window.MINI) return; const u=douxE(entreE(T,tNuit,FIN-.3)); if(u>0){ dev.fillStyle=`rgba(16,24,48,${.94*u})`; dev.fillRect(0,0,1080,1920); } },
    film:o=>Object.assign({ clips,FIN,ceinture:0,finTitre:-1,groupes:[],finClip:dernier,
      question:{qc,rc,finR:A[rc]+DUR[rc]+.5,cpt:A[qc]+DUR[qc],rebours:12,bonne:0,tBon:1,phrase:[],pause:[],choix:[['',0,0],['',0,0],['',0,0]],tete:[],reponse:[],suite:[]} },o) }; }

/* Le seul plan : il ne bouge jamais. Ti Margo se place avec placerV(x en pixels, ry). */
function camMSv(cam){ cam.x=0; cam.y=(SOL_V-960)/PPU_V; cam.d=D_V; cam.e=.04; }
function placerV(x,ry=.15){ scene.x=X_V(x); scene.ry=ry; }

/* La miniature d'un short : une image du film, une phrase pour l'adulte (dans la zone sûre), « Moyenne section · Dessin animé » en bas */
function miniMSv(t,html,{y=230,fs=84,x=60,w=960}={}){ window.tiMargoMiniature=()=>{ window.MINI=true; window.tiMargo.aller(t);
  const pose=(txt,css)=>{ const d=document.createElement('div'); d.className='cv'; d.innerHTML=txt; d.style.cssText=css; document.body.append(d); };
  pose(html,`left:${x}px;width:${w}px;top:${y}px;z-index:6;font-size:${fs}px;line-height:1.08;text-align:center;background:#fff;border:8px solid #17452a;border-radius:40px;padding:18px 20px 24px;box-sizing:border-box;`);
  pose('Moyenne section · Dessin animé','left:110px;top:1570px;width:860px;box-sizing:border-box;text-align:center;font-size:52px;line-height:1.1;background:#17452a;color:#fff;border-radius:999px;padding:6px 0 10px;z-index:6;'); }; }
