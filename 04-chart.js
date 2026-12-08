  /* chart */
  function chart(){
    var days=weighDays().filter(function(d){return metric==="w"||dayAvgBf(d)!=null});
    if(days.length<2)return '<div class="empty">Log on at least two different days to see a chart</div>';
    var pts=days.map(function(d){return{d:d,v:metric==="w"?dayAvgW(d):dayAvgBf(d)}});
    var W=340,H=190,pl=36,pr=10,pt=10,pb=24,vals=pts.map(function(p){return p.v});
    var gv=(metric==="w"&&S.goal!=null)?toU(S.goal):null;if(gv!=null)vals=vals.concat([gv]);
    var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals),pv=(mx-mn)*0.12||1;mn-=pv;mx+=pv;
    var t0=pd(pts[0].d).getTime(),span=(pd(pts[pts.length-1].d).getTime()-t0)||1;
    function X(d){return pl+(pd(d).getTime()-t0)/span*(W-pl-pr)}function Y(v){return pt+(mx-v)/(mx-mn)*(H-pt-pb)}
    var col=metric==="w"?"var(--accent)":"var(--accent2)",s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Progress chart">';
    for(var i=0;i<4;i++){var v=mn+(mx-mn)*i/3,y=Y(v);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="var(--line)"/><text x="'+(pl-5)+'" y="'+(y+4)+'" text-anchor="end" font-size="10" fill="var(--muted)">'+f1(v)+'</text>';}
    if(gv!=null){var gy=Y(gv);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+gy+'" y2="'+gy+'" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="'+(W-pr)+'" y="'+(gy-4)+'" text-anchor="end" font-size="10" fill="var(--muted)">goal</text>';}
    s+='<polyline fill="none" stroke="'+col+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="'+pts.map(function(p){return X(p.d)+","+Y(p.v)}).join(" ")+'"/>';
    pts.forEach(function(p){s+='<circle cx="'+X(p.d)+'" cy="'+Y(p.v)+'" r="3.5" fill="'+col+'"/>';});
    return s+'<text x="'+pl+'" y="'+(H-6)+'" font-size="10" fill="var(--muted)">'+fmt(pts[0].d)+'</text><text x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end" font-size="10" fill="var(--muted)">'+fmt(pts[pts.length-1].d)+'</text></svg>';
  }

