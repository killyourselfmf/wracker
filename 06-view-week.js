  function wk(start){
    var days=[];for(var i=0;i<7;i++)days.push(addDays(start,i));
    var logged=days.filter(function(d){return dayEntries(d).length});
    var ents=S.entries.filter(function(e){return days.indexOf(e.date)>-1});
    var aw=avg(ents.map(function(e){return toU(e.w)}));
    var pe=S.entries.filter(function(e){return e.date>=addDays(start,-7)&&e.date<start});
    var paw=avg(pe.map(function(e){return toU(e.w)}));
    var amA=avg(ents.filter(function(e){return e.slot==="am"}).map(function(e){return toU(e.w)})),pmA=avg(ents.filter(function(e){return e.slot==="pm"}).map(function(e){return toU(e.w)}));
    var bfs=ents.filter(function(e){return e.bf!=null}).map(function(e){return e.bf});
    var chg=logged.length>1?dayAvgW(logged[logged.length-1])-dayAvgW(logged[0]):null;
    var full=days.filter(function(d){return (S.done[d]||[]).length===EX.length}).length;
    var exTot=days.reduce(function(a,d){return a+(S.done[d]||[]).length},0);
    var mins=days.map(function(d){return S.move[d]||0}),mt=mins.reduce(function(a,b){return a+b},0),met=mins.filter(function(x){return x>=S.moveGoal}).length;
    return{days:days,logged:logged,n:ents.length,aw:aw,paw:paw,amA:amA,pmA:pmA,bf:avg(bfs),chg:chg,full:full,exTot:exTot,mins:mins,mt:mt,met:met};
  }
  function vWeek(){
    var u=S.unit;if(!weekStart)weekStart=monday(today());
    var w=wk(weekStart),isNow=weekStart===monday(today());
    var h='<div class="card"><div class="hd" style="align-items:center"><button class="ghost" data-act="wk" data-n="-7">‹</button><b>'+fmt(weekStart)+' – '+fmt(addDays(weekStart,6))+(isNow?" (this week)":"")+'</b><button class="ghost" data-act="wk" data-n="7"'+(isNow?' disabled style="opacity:.4"':"")+'>›</button></div></div>';
    var rc=[];
    if(w.aw!=null){var s="You weighed in "+w.n+" time"+(w.n===1?"":"s")+" over "+w.logged.length+" day"+(w.logged.length===1?"":"s")+", averaging "+f1(w.aw)+" "+u+".";
      if(w.paw!=null){var dd=w.aw-w.paw;s+=" That’s "+(Math.abs(dd)<0.05?"about the same as":f1(Math.abs(dd))+" "+u+(dd<0?" lower than":" higher than"))+" last week’s average.";}
      rc.push(s);}
    else rc.push("No weigh-ins logged this week.");
    rc.push("Workout: "+w.full+" full day"+(w.full===1?"":"s")+" ("+w.exTot+" of "+EX.length*7+" exercises). Movement: "+w.mt+" min total, goal hit on "+w.met+" of 7 days.");
    var stT=w.days.reduce(function(a,d){return a+(S.steps[d]||0)},0),kcT=w.days.reduce(function(a,d){return a+(kcal(S.steps[d]||0)||0)},0);
    if(stT)rc.push("Steps: "+stT.toLocaleString()+" total (about "+Math.round(stT/7).toLocaleString()+" a day), roughly "+Math.round(kcT)+" kcal burned walking.");
    h+='<div class="card recap"><div class="hd"><b>Weekly recap</b></div>'+rc.join("<br><br>")+'</div>';
    h+='<div class="grid">'
     +'<div class="card stat"><div class="l">Avg weight</div><div class="v">'+(w.aw!=null?f1(w.aw)+" "+u:"–")+'</div>'+(w.aw!=null&&w.paw!=null?'<div class="s"><span class="'+(w.aw-w.paw<=0?"good":"bad")+'">'+sgn(w.aw-w.paw)+' '+u+'</span> vs last week</div>':'<div class="s">&nbsp;</div>')+'</div>'
     +'<div class="card stat"><div class="l">Change in week</div><div class="v">'+(w.chg!=null?'<span class="'+(w.chg<=0?"good":"bad")+'">'+sgn(w.chg)+' '+u+'</span>':"–")+'</div><div class="s">first to last day</div></div>'
     +'<div class="card stat"><div class="l">Morning avg</div><div class="v">'+(w.amA!=null?f1(w.amA)+" "+u:"–")+'</div><div class="s">&nbsp;</div></div>'
     +'<div class="card stat"><div class="l">Evening avg</div><div class="v">'+(w.pmA!=null?f1(w.pmA)+" "+u:"–")+'</div><div class="s">'+(w.amA!=null&&w.pmA!=null?"day swing "+sgn(w.pmA-w.amA)+" "+u:"&nbsp;")+'</div></div>'
     +'<div class="card stat"><div class="l">Avg body fat</div><div class="v">'+(w.bf!=null?f1(w.bf)+"%":"–")+'</div><div class="s">&nbsp;</div></div>'
     +'<div class="card stat"><div class="l">Weigh-ins</div><div class="v">'+w.n+' / 14</div><div class="s">morning + evening</div></div></div>';
    var mx=Math.max(S.moveGoal,Math.max.apply(null,w.mins));
    h+='<div class="card"><div class="hd"><b>Daily movement</b><span>goal '+S.moveGoal+' min</span></div><div class="bars">'+w.days.map(function(d,i){var m=w.mins[i];return '<div>'+(m||"")+'<i class="'+(m>=S.moveGoal?"met":"")+'" style="height:'+(m/mx*70)+'px"></i>'+fmt(d,{weekday:"narrow"})+'</div>';}).join("")+'</div></div>';
    h+='<div class="card"><div class="hd"><b>Day by day</b></div>'+w.days.map(function(d){var a=dayEntries(d).filter(function(e){return e.slot==="am"}),p=dayEntries(d).filter(function(e){return e.slot==="pm"});
      var aa=avg(a.map(function(e){return toU(e.w)})),pp=avg(p.map(function(e){return toU(e.w)}));
      return '<div class="row"><div>'+fmt(d,{weekday:"short",day:"numeric"})+'<br><small>AM '+(aa!=null?f1(aa):"–")+' · PM '+(pp!=null?f1(pp):"–")+'</small></div><small style="text-align:right">core '+(S.done[d]||[]).length+'/'+EX.length+'<br>move '+(S.move[d]||0)+' min<br>'+(S.steps[d]||0).toLocaleString()+' steps</small></div>';}).join("")+'</div>';
    return h;
  }

