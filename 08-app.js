  function render(){
    $("unitBtn").textContent=S.unit;
    Array.prototype.forEach.call($("tabs").children,function(b){b.className=b.getAttribute("data-t")===tab?"on":"";});
    $("view").innerHTML=tab==="today"?vToday():tab==="week"?vWeek():vData();
  }

  function csv(){
    var u=S.unit,rows=[["date","morning_weight_"+u,"evening_weight_"+u,"morning_body_fat_pct","evening_body_fat_pct","core_exercises_done","move_minutes","steps","est_walking_kcal"]];
    allDays().forEach(function(d){
      function g(s,k){var e=dayEntries(d).filter(function(x){return x.slot===s})[0];return e?(k==="w"?f1(toU(e.w)):(e.bf==null?"":f1(e.bf))):""}
      rows.push([d,g("am","w"),g("pm","w"),g("am","b"),g("pm","b"),(S.done[d]||[]).length,S.move[d]||0,S.steps[d]||0,Math.round(kcal(S.steps[d]||0)||0)]);
    });
    return rows.map(function(r){return r.join(",")}).join("\n");
  }

  document.addEventListener("click",function(ev){
    var b=ev.target.closest("[data-act]");if(!b)return;
    var a=b.getAttribute("data-act"),t=today();
    if(a==="tab"){tab=b.getAttribute("data-t");pendingDel=null;pendingRestore=false;render();}
    else if(a==="unit"){S.unit=S.unit==="kg"?"lb":"kg";save();render();}
    else if(a==="slot"){slot=b.getAttribute("data-s");Array.prototype.forEach.call($("slotSeg").children,function(x){x.className=x.getAttribute("data-s")===slot?"on":""});}
    else if(a==="add"){
      var d=$("d").value,w=parseFloat($("w").value),bf=parseFloat($("bf").value);
      if(!d||isNaN(w)||w<=0){$("w").focus();return;}
      S.entries=S.entries.filter(function(e){return !(e.date===d&&e.slot===slot)});
      S.entries.push({id:Date.now(),date:d,slot:slot,w:fromU(w),bf:(isNaN(bf)||bf<=0||bf>=100)?null:bf});
      save();render();
    }
    else if(a==="goal"){var v=parseFloat($("g").value);S.goal=isNaN(v)?null:fromU(v);save();render();}
    else if(a==="mv"){S.move[t]=Math.max(0,(S.move[t]||0)+(+b.getAttribute("data-m")));save();render();}
    else if(a==="ex"){var i=+b.getAttribute("data-i"),arr=(S.done[t]||[]).slice(),k=arr.indexOf(i);if(k>-1)arr.splice(k,1);else arr.push(i);S.done[t]=arr;save();render();}
    else if(a==="steps"){var sv=parseInt($("sp").value,10);S.steps[t]=(isNaN(sv)||sv<0)?0:sv;var hv=parseFloat($("ht").value);S.height=hv>0?hv:null;save();render();}
    else if(a==="hb"){var hi=+b.getAttribute("data-i"),ha=(S.habits[t]||[]).slice(),hk=ha.indexOf(hi);if(hk>-1)ha.splice(hk,1);else ha.push(hi);S.habits[t]=ha;save();render();}
    else if(a==="metric"){metric=b.getAttribute("data-k");render();}
    else if(a==="wk"){weekStart=addDays(weekStart||monday(t),+b.getAttribute("data-n"));if(weekStart>monday(t))weekStart=monday(t);render();}
    else if(a==="del"){var id=+b.getAttribute("data-id");if(pendingDel===id){S.entries=S.entries.filter(function(e){return e.id!==id});pendingDel=null;save();}else pendingDel=id;render();}
    else if(a==="restore"){
      if(!pendingRestore){pendingRestore=true;restoreMsg="";render();return;}
      pendingRestore=false;
      restoreBackup().then(function(ok){restoreMsg=ok?"Restored from your latest backup.":"No backup found yet.";render();});
    }
    else if(a==="csv"){
      var msg=$("csvmsg");
      if(!window.claude||!window.claude.use){msg.textContent="Export isn’t available here.";return;}
      window.claude.use("downloads").then(function(dl){
        if(!dl){msg.textContent="Export isn’t available in this view.";return;}
        return dl.save({filename:"progress-data.csv",data:csv()}).then(function(){msg.textContent="Export ready.";});
      }).catch(function(){msg.textContent="Export wasn’t saved.";});
    }
  });
  document.addEventListener("change",function(ev){
    if(ev.target.id==="mg"){var v=parseInt(ev.target.value,10);if(v>0){S.moveGoal=v;save();}render();}
  });

  render();status("loading");connect();
