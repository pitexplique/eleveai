/* Série « engel-… » : charge Engel, le chat blanc (prototypes/ti-margo/engel.js). Une autre série peut copier ces 2 lignes. */
(function(){ if(typeof creerEngel==='function') return; const x=new XMLHttpRequest(); x.open('GET','engel.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
