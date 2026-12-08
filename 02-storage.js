  /* Reads saved data and fills in anything missing. Fields it does not know about are KEPT,
     so adding features later never wipes what is already saved. */
  function norm(o){
    var r={};for(var k in o){if(Object.prototype.hasOwnProperty.call(o,k))r[k]=o[k];}
    r.v=SCHEMA;
    r.unit=o.unit==="lb"?"lb":"kg";r.goal=typeof o.goal==="number"?o.goal:null;
    r.moveGoal=o.moveGoal>0?o.moveGoal:30;r.done=o.done||{};r.move=o.move||{};r.steps=o.steps||{};
    r.height=o.height>0?o.height:null;r.habits=o.habits||{};r.stepGoal=o.stepGoal>0?o.stepGoal:12000;
    r.entries=(o.entries||[]).map(function(e){return Object.assign({},e,{id:e.id||Date.now()+Math.random(),slot:e.slot==="pm"?"pm":"am",bf:e.bf==null?null:e.bf});});
    return r;
  }
  var localRaw=null;
  try{localRaw=localStorage.getItem(KEY);if(localRaw)S=norm(JSON.parse(localRaw));}catch(e){}
  function hasData(o){return o.entries.length||Object.keys(o.done).length||Object.keys(o.move).length||Object.keys(o.steps).length||Object.keys(o.habits).length||o.goal!=null}

  function status(k){
    var m={loading:"Loading your data…",saving:"Saving…",saved:"✓ All data saved to your account",device:"Saved on this device only (not signed in)",error:"Couldn’t sync. Your changes are kept on this device"};
    $("st").textContent=m[k]||"";
  }
  function save(){
    try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}
    if(!canSave){return;}
    status("saving");clearTimeout(timer);timer=setTimeout(flush,500);
  }
  function flush(){
    if(busy){again=true;return;}
    busy=true;
    ref.set(JSON.parse(JSON.stringify(S))).then(function(){status("saved");},function(){status("error");}).then(function(){busy=false;if(again){again=false;flush();}});
  }
  /* Once a day, copy the saved data to a backup document (a safety net). */
  function backupDaily(){
    if(!bref||!hasData(S))return;
    bref.get().then(function(b){
      var t=today();if(b.exists&&b.data().backedUpOn===t)return;
      var c=JSON.parse(JSON.stringify(S));c.backedUpOn=t;return bref.set(c);
    }).catch(function(){});
  }
  function restoreBackup(){
    if(!bref)return Promise.resolve(false);
    return bref.get().then(function(b){if(!b.exists)return false;S=norm(b.data());save();return true;},function(){return false;});
  }
  function connect(){
    var done=false;
    var to=setTimeout(function(){if(!done){done=true;status("device");}},10000);
    if(!window.claude||!window.claude.use){clearTimeout(to);done=true;status("device");return;}
    Promise.all([window.claude.use("user"),window.claude.use("db")]).then(function(r){
      if(done)return;
      var user=r[0],db=r[1];
      if(!user||!db){done=true;clearTimeout(to);status("device");return;}
      return user.id().then(function(id){
        if(!id){done=true;clearTimeout(to);status("device");return;}
        ref=db.doc("data/users/"+id+"/tracker");bref=db.doc("data/users/"+id+"/tracker_backup");
        return ref.get().then(function(snap){
          done=true;clearTimeout(to);
          if(snap.exists){S=norm(snap.data());try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}canSave=true;status("saved");render();backupDaily();}
          else{canSave=true;if(hasData(S)){flush();status("saving");}else status("saved");}
        });
      });
    }).catch(function(){if(!done){done=true;clearTimeout(to);}status("error");});
  }

