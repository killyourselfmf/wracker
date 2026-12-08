  var KEY="progress-tracker-v1", LB=2.20462, SCHEMA=2;
  var EX=[["Dead bugs","10 reps"],["Leg raise + hip lift","12 reps"],["Plank walk","30 sec"],["Side plank + reach under","30 sec"],["Slow mountain climbers","30 sec"]];
  var HB=["Black coffee","Calorie deficit","Incline treadmill","Kiwis"];
  var S={unit:"kg",goal:null,moveGoal:30,entries:[],done:{},move:{},steps:{},height:null,habits:{},stepGoal:12000};
  var tab="today",metric="w",pendingDel=null,weekStart=null,slot=(new Date().getHours()<14?"am":"pm");
  var ref=null,canSave=false,busy=false,again=false,timer=null,bref=null,pendingRestore=false,restoreMsg="";
  var $=function(i){return document.getElementById(i)};

