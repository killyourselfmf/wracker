  /* helpers */
  function toU(kg){return S.unit==="kg"?kg:kg*LB}
  function fromU(v){return S.unit==="kg"?v:v/LB}
  function f1(n){return (Math.round(n*10)/10).toFixed(1)}
  function ymd(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  function pd(s){var a=s.split("-");return new Date(+a[0],+a[1]-1,+a[2])}
  function addDays(s,n){var d=pd(s);d.setDate(d.getDate()+n);return ymd(d)}
  function monday(s){var d=pd(s),k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return ymd(d)}
  function fmt(s,o){return pd(s).toLocaleDateString(undefined,o||{month:"short",day:"numeric"})}
  function today(){return ymd(new Date())}
  function avg(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:null}
  function sgn(n){return (n>0?"+":"")+f1(n)}
  function dayEntries(d){return S.entries.filter(function(e){return e.date===d})}
  function dayAvgW(d){var a=dayEntries(d).map(function(e){return toU(e.w)});return avg(a)}
  function dayAvgBf(d){var a=dayEntries(d).filter(function(e){return e.bf!=null}).map(function(e){return e.bf});return avg(a)}
  function allDays(){var o={};S.entries.forEach(function(e){o[e.date]=1});Object.keys(S.done).forEach(function(d){if((S.done[d]||[]).length)o[d]=1});Object.keys(S.move).forEach(function(d){if(S.move[d])o[d]=1});Object.keys(S.steps).forEach(function(d){if(S.steps[d])o[d]=1});return Object.keys(o).sort()}
  function weighDays(){return allDays().filter(function(d){return dayEntries(d).length})}
  function strideM(){return (S.height||170)*0.415/100}
  function kcal(steps){if(!steps)return 0;var es=S.entries.slice().sort(function(a,b){return a.date<b.date?-1:1});if(!es.length)return null;var kg=es[es.length-1].w;return steps*strideM()/1609.34*(kg*2.20462)*0.57}

