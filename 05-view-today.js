  /* views */
  function vToday(){
    var u=S.unit,t=today(),wd=weighDays(),h="";
    if(!wd.length)h+='<div class="card"><div class="empty">Log your first weigh-in below to get started.</div></div>';
    else{
      var f=dayAvgW(wd[0]),l=dayAvgW(wd[wd.length-1]),dw=l-f;
      var bd=wd.filter(function(d){return dayAvgBf(d)!=null}),bl=bd.length?dayAvgBf(bd[bd.length-1]):null,bfst=bd.length?dayAvgBf(bd[0]):null;
      h+='<div class="grid"><div class="card stat"><div class="l">Latest weight</div><div class="v">'+f1(l)+' '+u+'</div><div class="s"><span class="'+(dw<=0?"good":"bad")+'">'+sgn(dw)+' '+u+'</span> since start</div></div>';
      if(bl!=null){var fat=l*bl/100;
        h+='<div class="card stat"><div class="l">Body fat</div><div class="v">'+f1(bl)+'%</div><div class="s"><span class="'+((bl-bfst)<=0?"good":"bad")+'">'+sgn(bl-bfst)+' pts</span> since start</div></div>'
         +'<div class="card stat"><div class="l">Fat mass</div><div class="v">'+f1(fat)+' '+u+'</div><div class="s">estimate</div></div><div class="card stat"><div class="l">Lean mass</div><div class="v">'+f1(l-fat)+' '+u+'</div><div class="s">estimate</div></div>';
      } else h+='<div class="card stat"><div class="l">Body fat</div><div class="v">–</div><div class="s">add a % to see it</div></div>';
      h+='</div>';
    }
    var gv=S.goal!=null?toU(S.goal):null;
    h+='<div class="card"><label for="g">Goal weight ('+u+')</label><div class="f" style="margin:0"><div><input type="number" id="g" step="0.1" inputmode="decimal" placeholder="Set a goal" value="'+(gv!=null?f1(gv):"")+'"></div><button data-act="goal" style="flex:0 0 auto">Save</button></div>';
    if(gv!=null&&wd.length){var s0=dayAvgW(wd[0]),c=dayAvgW(wd[wd.length-1]),tot=s0-gv,pct=tot===0?100:Math.max(0,Math.min(100,(s0-c)/tot*100)),left=c-gv;
      h+='<div class="bar"><i style="width:'+pct+'%"></i></div><div style="font-size:13px;color:var(--muted);margin-top:6px">'+(Math.abs(left)<0.05?"Goal reached!":(left>0?f1(left)+" "+u+" to go":f1(-left)+" "+u+" past goal"))+' · '+Math.round(pct)+'%</div>';}
    h+='</div>';
    // log
    var te=dayEntries(t),am=te.filter(function(e){return e.slot==="am"})[0],pm=te.filter(function(e){return e.slot==="pm"})[0];
    h+='<div class="card"><div class="hd"><b>Log weigh-in</b></div><div class="chips"><span>Today AM: '+(am?f1(toU(am.w))+" "+u:"–")+'</span><span>PM: '+(pm?f1(toU(pm.w))+" "+u:"–")+'</span></div>'
     +'<div class="seg" id="slotSeg"><button data-act="slot" data-s="am" class="'+(slot==="am"?"on":"")+'">☀ Morning</button><button data-act="slot" data-s="pm" class="'+(slot==="pm"?"on":"")+'">☾ Evening</button></div>'
     +'<div class="f"><div><label for="d">Date</label><input type="date" id="d" value="'+t+'"></div><div><label for="w">Weight ('+u+')</label><input type="number" id="w" step="0.1" inputmode="decimal" placeholder="0.0"></div><div><label for="bf">Body fat %</label><input type="number" id="bf" step="0.1" inputmode="decimal" placeholder="optional"></div></div>'
     +'<button data-act="add" style="width:100%">Save weigh-in</button></div>';
    // move
    var done=S.done[t]||[],m=S.move[t]||0,goal=S.moveGoal;
    var st=S.steps[t]||0,kc=kcal(st);
    h+='<div class="card"><div class="hd"><b>Steps today</b><span>'+st.toLocaleString()+' / '+S.stepGoal.toLocaleString()+(st>=S.stepGoal?' ✓':'')+(kc!=null&&st?' · ≈ '+Math.round(kc)+' kcal':'')+'</span></div><div class="bar" style="margin:0 0 12px"><i style="width:'+Math.min(100,st/S.stepGoal*100)+'%"></i></div><div class="f" style="margin:0"><div><label for="sp">Steps (from your Health app)</label><input type="number" id="sp" inputmode="numeric" value="'+(st||"")+'" placeholder="e.g. 8000"></div><button data-act="steps" style="flex:0 0 auto;align-self:end">Save</button></div><div style="margin-top:10px"><label for="ht">Your height in cm (makes the estimate better)</label><input type="number" id="ht" inputmode="numeric" value="'+(S.height||"")+'" placeholder="170"></div><div style="font-size:12px;color:var(--muted);margin-top:8px">'+(st?'About '+f1(st*strideM()/1000)+' km walked. ':'')+'Calories are an estimate from steps, height and your latest weight.'+(kc==null?' Log a weigh-in to see calories.':'')+'</div></div>';
    h+='<div class="card"><div class="hd"><b>Move today</b><span>'+m+' / '+goal+' min'+(m>=goal?' ✓':'')+'</span></div><div class="bar"><i style="width:'+Math.min(100,m/goal*100)+'%"></i></div>'
     +'<div class="qa"><button class="ghost" data-act="mv" data-m="5">+5</button><button class="ghost" data-act="mv" data-m="10">+10</button><button class="ghost" data-act="mv" data-m="30">+30</button><button class="ghost" data-act="mv" data-m="-5">−5</button></div>'
     +'<div style="margin-top:12px"><label for="mg">Daily move goal (minutes)</label><input type="number" id="mg" inputmode="numeric" value="'+goal+'"></div></div>';
    var hdn=S.habits[t]||[],stOk=st>=S.stepGoal,hc=hdn.length+(stOk?1:0);
    h+='<div class="card"><div class="hd"><b>Daily habits</b><span>'+hc+' / 5'+(hc===5?' ✓':'')+'</span></div>';
    HB.forEach(function(n,i){var on=hdn.indexOf(i)>-1;
      if(i===3)h+='<div class="ex'+(stOk?' on':'')+'"><span class="ck">'+(stOk?'✓':'')+'</span><span class="nm">'+S.stepGoal.toLocaleString()+' steps</span><span class="rp">auto</span></div>';
      h+='<button class="ex'+(on?' on':'')+'" data-act="hb" data-i="'+i+'"><span class="ck">'+(on?'✓':'')+'</span><span class="nm">'+n+'</span></button>';});
    h+='</div>';
    h+='<div class="card"><div class="hd"><b>Core workout</b><span>'+done.length+' / '+EX.length+(done.length===EX.length?' ✓':'')+'</span></div>';
    EX.forEach(function(e,i){var on=done.indexOf(i)>-1;h+='<button class="ex'+(on?" on":"")+'" data-act="ex" data-i="'+i+'"><span class="ck">'+(on?"✓":"")+'</span><span class="nm">'+(i+1)+'. '+e[0]+'</span><span class="rp">'+e[1]+'</span></button>';});
    h+='</div><div class="card"><div class="seg"><button data-act="metric" data-k="w" class="'+(metric==="w"?"on":"")+'">Weight</button><button data-act="metric" data-k="b" class="'+(metric==="b"?"on":"")+'">Body fat</button></div>'+chart()+'</div>';
    return h;
  }

