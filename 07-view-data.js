  function vData(){
    var u=S.unit,days=allDays().reverse();
    var h='<div class="card"><div class="hd"><b>Data center</b></div><div class="s" style="font-size:14px;color:var(--muted)">'+S.entries.length+' weigh-ins · '+days.length+' days tracked. Everything is stored in your account and also cached on this device.</div><div class="qa"><button data-act="csv">Export CSV</button></div><div id="csvmsg" style="font-size:13px;color:var(--muted);margin-top:8px"></div></div>';
    h+='<div class="card"><div class="hd"><b>Safety backup</b></div><div style="font-size:14px;color:var(--muted)">A copy of your data is saved automatically once a day, so a mistake can be undone.</div><div class="qa"><button class="ghost" data-act="restore"'+(pendingRestore?' style="color:var(--danger);border-color:var(--danger)"':'')+'>'+(pendingRestore?'Tap to confirm restore':'Restore last backup')+'</button></div><div style="font-size:13px;color:var(--muted);margin-top:8px">'+restoreMsg+'</div></div>';
    if(!days.length)return h+'<div class="card"><div class="empty">Nothing logged yet</div></div>';
    h+='<div class="card">'+days.map(function(d){
      var es=dayEntries(d).slice().sort(function(a,b){return a.slot<b.slot?-1:1});
      var line=es.map(function(e){var armed=pendingDel===e.id;return '<div class="row" style="border:0;padding:3px 0"><small>'+(e.slot==="am"?"☀ AM":"☾ PM")+' '+f1(toU(e.w))+' '+u+(e.bf!=null?' · '+f1(e.bf)+'%':'')+'</small><button class="ghost" data-act="del" data-id="'+e.id+'"'+(armed?' style="color:var(--danger);border-color:var(--danger)"':'')+'>'+(armed?"Tap to confirm":"Delete")+'</button></div>';}).join("");
      return '<div style="padding:10px 0;border-top:1px solid var(--line)"><b>'+fmt(d,{weekday:"short",month:"short",day:"numeric",year:"numeric"})+'</b><br><small style="color:var(--muted)">core '+(S.done[d]||[]).length+'/'+EX.length+' · move '+(S.move[d]||0)+' min · '+(S.steps[d]||0).toLocaleString()+' steps</small>'+line+'</div>';
    }).join("")+'</div>';
    return h;
  }

