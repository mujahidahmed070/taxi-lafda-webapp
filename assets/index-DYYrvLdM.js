(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Sc=-Math.PI/2,Zr=Math.PI/2,we=(i,t)=>({x:i,z:t}),Zn=(i,t,e)=>({label:i,x:t,z:e}),Zs=(i,t,e)=>({x:i,z:t,rotation:e}),p0=(i,t,e,n)=>({from:we(i,t),to:we(e,n)}),bc=(i,t,e,n)=>({axis:i,lane:t,from:e,to:n}),Gd={map:{name:"JM Road Corridor",route:"Deccan → Balgandharva · avenue + 2 bypasses",gantries:[{x:-44,z:0,along:"x",label:"जंगली महाराज रस्ता / JM ROAD"},{x:36,z:0,along:"x",label:"बालगंधर्व / BALGANDHARVA"},{x:56,z:-32,along:"x",label:"हिंजवडी / DROP ZONE"}],roads:[[-76,-4,76,4],[-68,-36,68,-28],[-68,28,68,36],[-68,-28,-60,-4],[-28,-28,-20,-4],[20,-28,28,-4],[60,-28,68,-4],[-68,4,-60,28],[-8,4,0,28],[44,4,52,28],[60,4,68,28]],medians:[[-56,-.5,-36,.5],[4,-.5,16,.5],[56,-.5,68,.5],[-16,-4,-12,-2],[32,-4,36,-2]],pillars:[we(-48,0),we(-8,0),we(10,0),we(62,0)],pickups:[Zn("DECCAN CNR",-64,-32),Zn("SAMBHAJI",8,-32),Zn("GHOLE ROAD",24,32),Zn("JM CHOWK",-32,2),Zn("MODERN",48,2),Zn("APTE ROAD",-40,-32)],drops:[Zn("BALGANDHARVA",64,32),Zn("SHIVAJINAGAR",64,-32),Zn("SWARGATE",-64,32),Zn("DECCAN GYM",-72,0)],crates:[we(20,2),we(-24,-18),we(48,18),we(-64,18),we(40,-32),we(-32,32),we(64,-18),we(-4,32)],spawns:[Zs(70,2,Sc),Zs(-70,-2,Zr),Zs(20,34,Sc),Zs(-52,-34,Zr),Zs(-20,-34,Zr),Zs(-52,30,Zr),Zs(56,2,Sc),Zs(-24,-2,Zr)],patrol:[we(-24,-2),we(24,2),we(-4,32),we(48,-2),we(24,-32),we(-64,2),we(64,2)],landmarks:[Zn("JM ROAD",-34,-3),Zn("APTE RD",-6,-34),Zn("GHOLE RD",34,34),Zn("CHOWK",24,0)],viaduct:{axis:"x",at:0},sites:[{kind:"goodluckCafe",rect:[-52,-20,-40,-8],front:"south",label:"गुडलक कॅफे / GOODLUCK CAFE"}],arches:[],signals:[{x:-24,z:0,along:"x",low:-4,high:4},{x:48,z:0,along:"x",low:-4,high:4}],bus:bc("x",30,-62,62),walks:[p0(-36,-3.4,-36,3.4),p0(14,-35.4,14,-28.6),p0(-4.8,22,-.8,22)]},street:{gullies:[[-36,-28,-33.6,-4],[22,4,24.4,28]],ramps:[{x:-14,z:2,rotation:Sc},{x:12,z:-2,rotation:Zr}],tapris:[we(-72,2),we(52,32)],jcb:{x:40,z:2.6,along:"x"},suv:we(8,-2.5),plank:we(24,-18),rto:bc("x",-2,-70,70),traffic:bc("x",2,70,-70),aside:1.5,pumps:[we(-56,-34),we(12,34)],helmets:[we(-64,-18),we(48,24)],misal:we(26,-2),essay:we(-4,18),ebus:bc("x",-34,58,-58)}},Ec=([i,t,e,n])=>[-n,i,-t,e],hn=i=>({...i,x:-i.z,z:i.x}),Ac=i=>i==="x"?"z":"x",Vd=i=>i-Math.PI/2,wc=i=>i.axis==="x"?{...i,axis:"z",lane:-i.lane}:{...i,axis:"x",from:-i.from,to:-i.to},i2={north:"east",east:"south",south:"west",west:"north"};function s2({map:i,street:t},e,n,s){const[r,a,o]=s;return{map:{...i,name:e,route:n,gantries:i.gantries.map((c,l)=>({...hn(c),along:Ac(c.along),label:[r,a,o][l]})),roads:i.roads.map(Ec),medians:i.medians.map(Ec),pillars:i.pillars.map(hn),pickups:i.pickups.map(hn),drops:i.drops.map(hn),crates:i.crates.map(hn),spawns:i.spawns.map(c=>({...hn(c),rotation:Vd(c.rotation)})),patrol:i.patrol.map(hn),landmarks:i.landmarks.map(hn),viaduct:i.viaduct&&{axis:Ac(i.viaduct.axis),at:i.viaduct.axis==="x"?-i.viaduct.at:i.viaduct.at},sites:i.sites.map(c=>({...c,rect:Ec(c.rect),front:i2[c.front]})),signals:i.signals.map(c=>({...hn(c),along:Ac(c.along),low:c.along==="x"?-c.high:c.low,high:c.along==="x"?-c.low:c.high})),bus:wc(i.bus),walks:i.walks.map(({from:c,to:l})=>({from:hn(c),to:hn(l)}))},street:{...t,gullies:t.gullies.map(Ec),ramps:t.ramps.map(c=>({...hn(c),rotation:Vd(c.rotation)})),tapris:t.tapris.map(hn),jcb:{...hn(t.jcb),along:Ac(t.jcb.along)},suv:hn(t.suv),plank:hn(t.plank),rto:wc(t.rto),traffic:wc(t.traffic),aside:t.traffic.axis==="x"?-t.aside:t.aside,pumps:t.pumps.map(hn),helmets:t.helmets.map(hn),misal:hn(t.misal),essay:hn(t.essay),ebus:wc(t.ebus)}}}const r2=[Gd,s2(Gd,"Karve Road Corridor","Nal Stop → Karve Statue · avenue + 2 bypasses",["कर्वे रस्ता / KARVE ROAD","कर्वे पुतळा / KARVE STATUE","कोथरूड / DROP ZONE"])],Ie={width:400,depth:400,halfWidth:200,halfDepth:200},Ou=6,Wd=4,v1=20,xe=1/v1,a2=60,M1=100,o2=6,Rt=8,ke=8,Yi=255,Ia=255,Xd=5,S1=4.5,c2=55,b1=.35,oi=4294967295,Kd=22,Jl=4,l2=5,h2=16,f2=1.8,u2=.75,d2=.25,kh=4,Ce={CHAPPALS:1,TURBO:2,MONSOON:4,DERBY:8,BIG:16,PRIX:32,SHUTTERS:64},Bu=127,p2=i=>i&-97?Rt:o2,qd=[0,2,1],zu=255,x2=30,m2=2.5,g2=65,E1=30,_2=3,v2=3,za=1.5,J={AUTO:0,BIKE:1};function Ws(i,t=0){return t&Ce.DERBY||(i&1)===0?J.AUTO:J.BIKE}function ko(i,t,e=0){return i>=Rt?!1:e&Ce.DERBY?i===t:(i&1)===(t&1)}const wn={[J.AUTO]:{name:"Auto Rickshaw",mass:420,radius:1.3,maxSpeed:14,acceleration:8,turnRate:2.2,knockback:2.5},[J.BIKE]:{name:"Bike Taxi",mass:180,radius:.8,maxSpeed:18,acceleration:12,turnRate:3.4,knockback:1}},Yd=1.5,Zd=i=>({...i,maxSpeed:i.maxSpeed*Yd,acceleration:i.acceleration*Yd}),M2={[J.AUTO]:Zd(wn[J.AUTO]),[J.BIKE]:Zd(wn[J.BIKE])},Fu=(i,t)=>(t&Ce.TURBO?M2:wn)[i],gi={CLIENT_INPUT:1,WORLD_SNAPSHOT:2,CREATE_ROOM:3,JOIN_ROOM:4,ROOM_JOINED:5,ERROR:6,SWITCH_FACTION:7,SET_WEATHER:8,ROSTER:9,SPECTATING:10,QUEUE:11,REMATCH:12},Cr={BAD_REQUEST:1,ROOM_NOT_FOUND:2,ROOM_FULL:3,SERVER_FULL:4,TIMED_OUT:5,FACTION_FULL:6},Ql=3.5,Dr=6,un={METER:0,BARRICADE:1,WHISTLE:2,CHAPPAL:3,CHAI:4,PATI:5,VADA:6},Dl=[{type:un.METER,name:"By Meter Nahi Janar"},{type:un.BARRICADE,name:"Union Barricade"},{type:un.WHISTLE,name:"Traffic Police Whistle"},{type:un.CHAPPAL,name:"Chappal Crate"},{type:un.CHAPPAL,name:"Chappal Crate"},{type:un.CHAI,name:"Cutting Chai Turbo"},{type:un.PATI,name:"Puneri Pati Trap"},{type:un.VADA,name:"Vada Pav Shield"}],S2=3,b2=2.2,oc=2,th=255,E2=.9,A2=15,w2=1.5,Ho=3,A1=.5,jd=6,Nl=36,If=28,T2=12,y2=1.5,C2=i=>i&Ce.CHAPPALS?y2:T2,R2=.6,L2=1.5,Br=Rt,Fi=255,I2=1.2,P2=3,D2=1.8,Pf=12,Hh=2,Ns=255,Lr=1.6,w1=.35,ii=1.6,N2=10,Ye=255,T1=3,Zt={HIDDEN:0,WAITING:1,CARRIED:2,FLEEING:3,DROPPED:4},cs=255,z={NONE:0,PICKUP:1,DELIVERY:2,INTERCEPT:3,CHAPPAL_CATCH:4,CHAPPAL_STUN:5,CHAPPAL_BONK:6,STREAK:7,GHERAO:8,CHALLAN:9,HONKED:10,SHIELD:11,FLAT:12,OVERTIME:13,SCATTER:14,MOOD:15,LAND:16,TAPRI:17,WANTED:18,BOUNTY:19,SLIPSTREAM:20,FARE:21,PLANK:22,DOUBLE:23,CLOUT:24,RAID:25,JCB:26,SUV:27,SURGE:29,RTO_PATROL:30,HELMET:31,NO_HELMET:32,CCTV:33,ESSAY:34,FREE_PASS:35,PED_BUMP:36,TOWED:37,MISAL:38,SPICY:39,ESCORT:40,CONVOY:41,SNACK:42,NEAR_MISS:43,FIVE_STAR:44,NAKA:45,LANE_CLEAR:46,TEASE:47,SONIC:48},Pa=8,U2=["RUK! METER DOWN!","CHAL AUTO MEIN!"],Fa=["Meter Down!","Chai Piyo!","Kya Re Hero!","Police Aali!","Full Tight!","Sorry Bhau!"],y1=["😠","☕","😎","🚨","🔥","🙏"],O2=5,eh=12,B2=3,rn={CLEAR:0,MONSOON:1},ka=["HORN OK PLEASE","AAI CHA AASHIRWAD","BY METER NAHI","FULL TIGHT LAFDA"],$a=4;function cc(i){return i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,$a)}const lc=16;function z2(i){const t=i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(!t)return 0;let e=2166136261;for(let n=0;n<t.length;n++)e=Math.imul(e^t.charCodeAt(n),16777619)>>>0;return e&65535||1}function Gh(i){return i.replace(/[^A-Za-z0-9 ._'-]/g,"").replace(/ +/g," ").trim().slice(0,lc).trim()}const F2=240,$d=9,Da=2,Ir=255,nh=2.1,x0=1.6,si={COMMUTER:0,IT_MANAGER:1,TOURIST:2},k2=[1,2,2],ro={TYPE:0,SEQ:1,THROTTLE:5,STEER:6,FLAGS:7},C1=8,H2=1,G2=2,V2=2,W2=32,Ft={TYPE:0,SERVER_TICK:1,ACK_SEQ:5,PLAYER_COUNT:9,SELF_SPEED:10,SELF_KNOCK_X:12,SELF_KNOCK_Z:14,SELF_BOOST:16,SELF_BOOST_COOLDOWN:18,SELF_TURBO:20,SELF_SLOW:22,SELF_STUN:24,SELF_CHAPPAL:26,SELF_CHAI:28,SELF_FLAT:30,SELF_FREEZE:32,SELF_SLIP_X:34,SELF_SLIP_Z:36,WEATHER:38,OVERTIME:39,CLOCK:40,BOSSES:42,CRATES:54,BARRICADES:55,WINNER:69,REMATCH_SECONDS:70,SCORES:71,EVENTS:73,PASSENGERS:145,CHAPPALS:241,TRAPS:297,WALKERS:311,MODS:332,POINTS:333,STREET:341,SELF_AIR:343,SELF_DRAFT:345,PRIX_ROUND:347,CHAMPION:348,PRIX_WINS:349,VAN:357,EBUS:363,WARMUP:365,SNACKS:366,SELF_SNACKS:368,UNION_TARGET:369,NAKA:370,SELF_NAKA:377,SELF_ROUTE:379,PLAYERS:383},X2=6,K2=7,q2=9,Y2=12,Z2=7,j2=7,$2=7,R1=11,J2=1,Q2=2,tv=4,ev=8,nv=16,iv=32,sv=64,rv=100,av=1,ov=2,cv=4,lv=8,hv=16,fv=32,uv=64,dv=128,pv=1,xv=2,mv=2,gv=5;function _v(i){return Ft.PLAYERS+i*R1}const Gt=!0,js=Math.PI*2,Be=100,$s=65536,Jd=127,vv=65535/za,Ni=1e3;function Go(i,t,e){return i!==i?0:i<t?t:i>e?e:i}function Vh(){return{seqNumber:0,throttle:0,steer:0,boostPressed:!1,chappalPressed:!1,taunt:0,nakaPressed:!1}}function Po(){return{serverTick:0,ackSeq:0,selfSpeed:0,selfKnockX:0,selfKnockZ:0,selfBoost:0,selfBoostCooldown:0,selfTurbo:0,selfSlow:0,selfStun:0,selfChappal:0,selfChai:0,selfFlat:0,selfFreeze:0,selfSlipX:0,selfSlipZ:0,weather:rn.CLEAR,overtime:!1,clock:0,bosses:Array.from({length:Da},()=>({x:0,z:0,rotation:0})),crates:0,traps:Array.from({length:oc},()=>({owner:th,x:0,z:0,rotation:0})),walkerCount:0,walkers:Array.from({length:Ho},()=>({angry:!1,bumped:!1,x:0,z:0,rotation:0})),barricades:Array.from({length:Hh},()=>({owner:Ns,x:0,z:0,rotation:0})),winner:Ye,rematchSeconds:0,teamScores:[0,0],mods:0,points:Array.from({length:Rt},()=>0),street:0,van:{x:0,z:0,rotation:0},ebus:0,warmup:0,snacks:0,selfSnacks:0,unionTarget:cs,naka:{x:0,z:0,rotation:0,ticks:0},selfNaka:0,selfRoute:oi,selfAir:0,selfDraft:0,prixRound:0,champion:zu,prixWins:Array.from({length:Rt},()=>0),events:Array.from({length:Pa},()=>({seq:0,kind:z.NONE,actor:0,x:0,z:0,detail:0,distance:0})),passengers:Array.from({length:ke},()=>({state:Zt.HIDDEN,carrier:cs,x:0,z:0,progress:0,kind:si.COMMUTER,mood:0,fare:0,owner:Yi,drop:Ia,rating:0})),chappals:Array.from({length:Br},()=>({owner:Fi,x:0,z:0,rotation:0})),playerCount:0,players:Array.from({length:Rt},()=>({id:0,vehicleClass:J.AUTO,x:0,z:0,rotation:0,hasPassenger:!1,boosting:!1,turbo:!1,slowed:!1,whistling:!1,braking:!1,chai:!1,shielded:!1,taunt:0,skin:0,air:0,crown:!1,plank:!1,drafting:!1,grumpy:!1,helmet:!1,misal:!1,towed:!1,deck:!1}))}}function Mv(i,t){return i.setUint8(ro.TYPE,gi.CLIENT_INPUT),i.setUint32(ro.SEQ,t.seqNumber,Gt),i.setInt8(ro.THROTTLE,Math.round(Go(t.throttle,-1,1)*Jd)),i.setInt8(ro.STEER,Math.round(Go(t.steer,-1,1)*Jd)),i.setUint8(ro.FLAGS,(t.boostPressed?H2:0)|(t.chappalPressed?G2:0)|(t.nakaPressed?W2:0)|Go(t.taunt,0,Fa.length)<<V2),C1}function Sv(i,t){if(i.byteLength<Ft.PLAYERS||i.getUint8(Ft.TYPE)!==gi.WORLD_SNAPSHOT)return!1;const e=i.getUint8(Ft.PLAYER_COUNT);if(e>Rt||i.byteLength!==_v(e))return!1;t.serverTick=i.getUint32(Ft.SERVER_TICK,Gt),t.ackSeq=i.getUint32(Ft.ACK_SEQ,Gt),t.playerCount=e,t.selfSpeed=i.getInt16(Ft.SELF_SPEED,Gt)/Be,t.selfKnockX=i.getInt16(Ft.SELF_KNOCK_X,Gt)/Be,t.selfKnockZ=i.getInt16(Ft.SELF_KNOCK_Z,Gt)/Be,t.selfBoost=i.getUint16(Ft.SELF_BOOST,Gt)/vv,t.selfBoostCooldown=i.getUint16(Ft.SELF_BOOST_COOLDOWN,Gt)/Ni,t.selfTurbo=i.getUint16(Ft.SELF_TURBO,Gt)/Ni,t.selfSlow=i.getUint16(Ft.SELF_SLOW,Gt)/Ni,t.selfStun=i.getUint16(Ft.SELF_STUN,Gt)/Ni,t.selfChappal=i.getUint16(Ft.SELF_CHAPPAL,Gt)/Ni,t.selfChai=i.getUint16(Ft.SELF_CHAI,Gt)/Ni,t.selfFlat=i.getUint16(Ft.SELF_FLAT,Gt)/Ni,t.selfFreeze=i.getUint16(Ft.SELF_FREEZE,Gt)/Ni,t.selfSlipX=i.getInt16(Ft.SELF_SLIP_X,Gt)/Be,t.selfSlipZ=i.getInt16(Ft.SELF_SLIP_Z,Gt)/Be,t.weather=i.getUint8(Ft.WEATHER),t.overtime=i.getUint8(Ft.OVERTIME)!==0,t.clock=i.getUint16(Ft.CLOCK,Gt);for(let s=0;s<Da;s++){const r=t.bosses[s],a=Ft.BOSSES+s*X2;r.x=i.getInt16(a,Gt)/Be,r.z=i.getInt16(a+2,Gt)/Be,r.rotation=i.getUint16(a+4,Gt)/$s*js}t.crates=i.getUint8(Ft.CRATES);for(let s=0;s<oc;s++){const r=t.traps[s],a=Ft.TRAPS+s*j2;r.owner=i.getUint8(a),r.x=i.getInt16(a+1,Gt)/Be,r.z=i.getInt16(a+3,Gt)/Be,r.rotation=i.getUint16(a+5,Gt)/$s*js}let n=0;for(let s=0;s<Ho;s++){const r=t.walkers[s],a=Ft.WALKERS+s*$2,o=i.getUint8(a);o&&(n=s+1),r.angry=o===2,r.bumped=o===3,r.x=i.getInt16(a+1,Gt)/Be,r.z=i.getInt16(a+3,Gt)/Be,r.rotation=i.getUint16(a+5,Gt)/$s*js}t.walkerCount=n;for(let s=0;s<Hh;s++){const r=t.barricades[s],a=Ft.BARRICADES+s*K2;r.owner=i.getUint8(a),r.x=i.getInt16(a+1,Gt)/Be,r.z=i.getInt16(a+3,Gt)/Be,r.rotation=i.getUint16(a+5,Gt)/$s*js}t.winner=i.getUint8(Ft.WINNER),t.rematchSeconds=i.getUint8(Ft.REMATCH_SECONDS),t.teamScores[0]=i.getUint8(Ft.SCORES),t.teamScores[1]=i.getUint8(Ft.SCORES+1),t.mods=i.getUint8(Ft.MODS);for(let s=0;s<Rt;s++)t.points[s]=i.getUint8(Ft.POINTS+s),t.prixWins[s]=i.getUint8(Ft.PRIX_WINS+s);t.street=i.getUint16(Ft.STREET,Gt),t.van.x=i.getInt16(Ft.VAN,Gt)/Be,t.van.z=i.getInt16(Ft.VAN+2,Gt)/Be,t.van.rotation=i.getUint16(Ft.VAN+4,Gt)/$s*js,t.ebus=i.getInt16(Ft.EBUS,Gt)/Be,t.warmup=i.getUint8(Ft.WARMUP),t.snacks=i.getUint16(Ft.SNACKS,Gt),t.selfSnacks=i.getUint8(Ft.SELF_SNACKS),t.unionTarget=i.getUint8(Ft.UNION_TARGET),t.naka.x=i.getInt16(Ft.NAKA,Gt)/Be,t.naka.z=i.getInt16(Ft.NAKA+2,Gt)/Be,t.naka.rotation=i.getUint16(Ft.NAKA+4,Gt)/$s*js,t.naka.ticks=i.getUint8(Ft.NAKA+6),t.selfNaka=i.getUint16(Ft.SELF_NAKA,Gt)/Ni,t.selfRoute=i.getUint32(Ft.SELF_ROUTE,Gt),t.selfAir=i.getUint16(Ft.SELF_AIR,Gt)/Ni,t.selfDraft=i.getUint16(Ft.SELF_DRAFT,Gt)/Ni,t.prixRound=i.getUint8(Ft.PRIX_ROUND),t.champion=i.getUint8(Ft.CHAMPION);for(let s=0;s<Pa;s++){const r=t.events[s],a=Ft.EVENTS+s*q2;r.seq=i.getUint8(a),r.kind=i.getUint8(a+1),r.actor=i.getUint8(a+2),r.x=i.getInt16(a+3,Gt)/Be,r.z=i.getInt16(a+5,Gt)/Be,r.detail=i.getUint8(a+7),r.distance=i.getUint8(a+8)}for(let s=0;s<ke;s++){const r=t.passengers[s],a=Ft.PASSENGERS+s*Y2,o=i.getUint8(a);r.state=o&7,r.kind=o>>3,r.carrier=i.getUint8(a+1),r.x=i.getInt16(a+2,Gt)/Be,r.z=i.getInt16(a+4,Gt)/Be,r.progress=i.getUint8(a+6)/255,r.mood=i.getUint8(a+7),r.fare=i.getUint8(a+8),r.owner=i.getUint8(a+9),r.drop=i.getUint8(a+10),r.rating=i.getUint8(a+11)}for(let s=0;s<Br;s++){const r=t.chappals[s],a=Ft.CHAPPALS+s*Z2;r.owner=i.getUint8(a),r.x=i.getInt16(a+1,Gt)/Be,r.z=i.getInt16(a+3,Gt)/Be,r.rotation=i.getUint16(a+5,Gt)/$s*js}for(let s=0;s<e;s++){const r=t.players[s],a=Ft.PLAYERS+s*R1,o=i.getUint8(a+1);r.id=i.getUint8(a),r.vehicleClass=o&av?J.BIKE:J.AUTO,r.hasPassenger=(o&ov)!==0,r.boosting=(o&cv)!==0,r.turbo=(o&lv)!==0,r.slowed=(o&hv)!==0,r.whistling=(o&fv)!==0,r.braking=(o&uv)!==0,r.deck=(o&dv)!==0;const c=i.getUint8(a+8);r.chai=(c&pv)!==0,r.shielded=(c&xv)!==0,r.taunt=c>>mv&7,r.skin=c>>gv&3,r.air=i.getUint8(a+9)/rv;const l=i.getUint8(a+10);r.crown=(l&J2)!==0,r.plank=(l&Q2)!==0,r.drafting=(l&tv)!==0,r.grumpy=(l&ev)!==0,r.helmet=(l&nv)!==0,r.misal=(l&iv)!==0,r.towed=(l&sv)!==0,r.x=i.getInt16(a+2,Gt)/Be,r.z=i.getInt16(a+4,Gt)/Be,r.rotation=i.getUint16(a+6,Gt)/$s*js}return!0}function bv(i,t,e){for(let n=0;n<$a;n++)i.setUint8(t+n,e.charCodeAt(n)||0)}function Ev(i,t){let e="";for(let n=0;n<$a;n++)e+=String.fromCharCode(i.getUint8(t+n));return cc(e)}const Av=(i,t)=>{const e=i.getUint8(t);return e<ka.length?e:0},Qd=1+$a+lc;function wv(i){return i.byteLength!==1+Rt*Qd||i.getUint8(0)!==gi.ROSTER?null:Array.from({length:Rt},(t,e)=>{const n=1+e*Qd;let s="";for(let r=0;r<lc;r++)s+=String.fromCharCode(i.getUint8(n+1+$a+r));return{sticker:Av(i,n),plate:Ev(i,n+1),name:Gh(s)}})}function Tv(i){if(i.byteLength!==Gu||i.getUint8(0)!==gi.SPECTATING)return null;const t=N1(i),e=i.getUint8(1),n=i.getUint8(2)&Bu;return t===null||e>=Ou?null:{mapId:e,roomCode:t,mods:n}}function yv(i,t=0){const e=new DataView(new ArrayBuffer(2));return e.setUint8(0,gi.QUEUE),e.setUint8(1,ku(i,t)),e.buffer}function Cv(){const i=new DataView(new ArrayBuffer(1));return i.setUint8(0,gi.REMATCH),i.buffer}function Rv(i){const t=new DataView(new ArrayBuffer(2));return t.setUint8(0,gi.SET_WEATHER),t.setUint8(1,i),t.buffer}const ku=(i,t)=>i|Go(t,0,B2-1)<<1;function Lv(i,t=0){const e=new DataView(new ArrayBuffer(2));return e.setUint8(0,gi.SWITCH_FACTION),e.setUint8(1,ku(i,t)),e.buffer}const Hu=3,Gu=Hu+kh,Iv=Gu+1,Pv=3,L1=4,I1=L1+$a,P1=I1+1,D1=P1+lc,Df=D1+2,Dv=Df+kh;function Nv(i,t,e=Hu){for(let n=0;n<kh;n++)i.setUint8(e+n,t.charCodeAt(n))}function N1(i,t=Hu){let e="";for(let n=0;n<kh;n++)e+=String.fromCharCode(i.getUint8(t+n));return e=e.toUpperCase(),/^[A-Z]+$/.test(e)?e:null}function Uv(i){const t=i.roomCode===null,e=new DataView(new ArrayBuffer(t?Df:Dv));e.setUint8(0,t?gi.CREATE_ROOM:gi.JOIN_ROOM),e.setUint8(1,ku(i.vehicleClass,i.skin??0)),e.setUint8(2,t?i.mapId|(i.weather??rn.CLEAR)<<4:0),e.setUint8(Pv,Go(i.sticker??0,0,ka.length-1)),bv(e,L1,cc(i.plate??"")),e.setUint8(I1,t?(i.mods??0)&Bu:0);const n=Gh(i.name??"");for(let s=0;s<lc;s++)e.setUint8(P1+s,n.charCodeAt(s)||0);return e.setUint16(D1,i.squad??0,Gt),i.roomCode!==null&&Nv(e,i.roomCode,Df),e.buffer}function Ov(i){if(i.byteLength!==Iv||i.getUint8(0)!==gi.ROOM_JOINED)return null;const t=N1(i),e=i.getUint8(2);return t===null||e>=Ou?null:{playerId:i.getUint8(1),mapId:e,roomCode:t,mods:i.getUint8(Gu)&Bu}}function Bv(i){return i.byteLength!==2||i.getUint8(0)!==gi.ERROR?null:i.getUint8(1)}const zv=.7;function U1(i,t){const e=t.flood;i.wading=!!e&&!i.deck&&i.air<=0&&i.x>e[0]&&i.x<e[2]&&i.z>e[1]&&i.z<e[3]}const Ul=1.2,Fv=3.2,kv=.6,tp=2.2,Hv=.25,Gv=1.25,Vv=1.2;function Wv(i){if(i<=0)return 0;const t=Math.max(0,Ul-i);return 4*Fv*t*i/(Ul*Ul)}function O1(i,t,e){if(i.air>0||i.deck||Math.abs(i.speed)<t.maxSpeed*kv)return;const n=e.street.ramps;for(let s=0;s<n.length;s++){const r=n[s],a=i.x-r.x,o=i.z-r.z;if(!(a*a+o*o>tp*tp)&&!(Math.abs(Math.cos(i.rotation-r.rotation))<.7)){i.air=Ul;return}}}const Xv=1.15,Kv=.85,B1=1.4,qv=1.6,Yv=.3,Zv=.2,jv=1.75,$v=.45,Jv=1.12,Qv=.85,tM=.88,ep=-Math.log(tM)*60,eM=.4,nM=.25,iM=1.5,sM=.4,rM=2,aM=4,oM=.75,cM=.2,lM=.14,hM=.25;function fM(i,t){const e=Math.abs(t)<Math.abs(i)||t*i<0,n=i+(t-i)*(e?hM:lM);return Math.abs(t-n)<.02?t:n}const ih=1.3,z1=.3,Vu=4,m0=Math.PI*2;function Rs(i,t,e){return i!==i?0:i<t?t:i>e?e:i}function As(i,t){return i-t>1e-6?i-t:0}function Zo(i,t,e,n,s,r){if(i.air>0)return uM(i,r);const a=i.freeze>0,o=a?0:Rs(e,-1,1),c=i.stun>0,l=c||i.slow>0,h=i.chai>0||i.turbo>0,f=s&&o!==0&&!l&&!h;i.boosting=f&&i.boost>0,f?(i.boostCooldown=iM,i.boost=Math.max(0,i.boost-eM*r)):i.boostCooldown>0?i.boostCooldown=As(i.boostCooldown,r):i.boost<1&&(i.boost=Math.min(1,i.boost+nM*r));const u=(c?Zv:l?Yv:i.chai>0?jv:i.turbo>0?qv:i.boosting?B1:1)*(i.flat>0?$v:1)*(i.wading&&!i.boosting?zv:1)*(i.draft>0&&!l?Gv:1)*(i.loaded?Kv:1)*(i.loaded&&i.cargo===si.IT_MANAGER?Jv:1),d=t.maxSpeed*u;(l||i.flat>0)&&(i.speed=Rs(i.speed,-d,d)),a&&(i.speed=0);const p=o*d*(o<0?sM:1),_=Math.abs(p)<Math.abs(i.speed)||p*i.speed<0,x=i.loaded&&i.cargo===si.TOURIST?Qv:1,v=t.acceleration*Math.max(1,u)*x*(_?rM:1)*r;i.speed+=Rs(p-i.speed,-v,v);const E=Rs(i.speed/aM,-1,1),M=1-cM*Math.min(1,Math.abs(i.speed)/t.maxSpeed),A=i.rotation-Rs(n,-1,1)*t.turnRate*oM*M*E*r,b=i.rotation;if(i.rotation=(A%m0+m0)%m0,i.wet&&!a){const S=Math.exp(-ep*r),C=i.speed*(1-S)/(ep*r);i.slipX=i.slipX*S+(Math.sin(b)-Math.sin(i.rotation))*C,i.slipZ=i.slipZ*S+(Math.cos(b)-Math.cos(i.rotation))*C}else i.slipX=0,i.slipZ=0;i.x+=(Math.sin(i.rotation)*i.speed+i.knockX+i.slipX)*r,i.z+=(Math.cos(i.rotation)*i.speed+i.knockZ+i.slipZ)*r;const g=Math.exp(-5*r);i.knockX*=g,i.knockZ*=g,F1(i,r)}function uM(i,t){i.boosting=!1,i.x+=(Math.sin(i.rotation)*i.speed+i.knockX)*t,i.z+=(Math.cos(i.rotation)*i.speed+i.knockZ)*t,i.air=As(i.air,t),i.air===0&&(i.boost=Math.min(za,i.boost+Hv)),F1(i,t)}function F1(i,t){i.turbo=As(i.turbo,t),i.slow=As(i.slow,t),i.stun=As(i.stun,t),i.chai=As(i.chai,t),i.flat=As(i.flat,t),i.freeze=As(i.freeze,t),i.draft=As(i.draft,t)}function k1(i,t,e,n,s){return e||n&&s||Math.abs(i)<t*b1}function H1(i,t){return i*t<0||i===0&&Math.abs(t)>1}function G1(i,t,e,n,s){if(i.air>0)return 0;const r=Math.sin(e.rotation),a=Math.cos(e.rotation),o=i.x-e.x,c=i.z-e.z,l=o*a-c*r,h=o*r+c*a,f=t+w1;let u,d,p;if(Math.abs(l)<=Lr){const x=(n-e.x)*r+(s-e.z)*a<0?-1:1;p=f-h*x,u=r*x,d=a*x}else{const _=l<0?-Lr:Lr,x=o-a*_,m=c+r*_,v=Math.sqrt(x*x+m*m);p=f-v,u=v>1e-6?x/v:r,d=v>1e-6?m/v:a}return p<=0?0:(i.x+=u*p,i.z+=d*p,Wh(i,u,d,.5))}function Wh(i,t,e,n){const s=Math.sin(i.rotation)*i.speed+i.knockX,r=Math.cos(i.rotation)*i.speed+i.knockZ,a=-(s*t+r*e);return a<=n?0:(i.knockX+=t*a*ih,i.knockZ+=e*a*ih,i.speed*=z1,a)}function Xh(i,t,e,n,s,r){const a=t+s,o=i.x-e,c=i.z-n,l=o*o+c*c;if(l>=a*a)return 0;const h=Math.sqrt(l),f=h>1e-6?o/h:1,u=h>1e-6?c/h:0;return i.x+=f*(a-h),i.z+=u*(a-h),Wh(i,f,u,r)}function as(i,t,e,n,s,r){return i.air>0?0:Xh(i,t,e,n,s,r)}function sh(i,t,e){if(i.air>0)return 0;const n=i.x-e.x,s=i.z-e.z,r=e.halfX+t-Math.abs(n),a=e.halfZ+t-Math.abs(s);if(r<=0||a<=0)return 0;let o=0,c=0;r<a?(o=n<0?-1:1,i.x+=o*r):(c=s<0?-1:1,i.z+=c*a);const l=Math.sin(i.rotation)*i.speed+i.knockX-e.vx,h=Math.cos(i.rotation)*i.speed+i.knockZ-e.vz,f=-(l*o+h*c);return f<=0?0:(i.knockX+=o*f*ih,i.knockZ+=c*f*ih,i.speed*=z1,f)}function Ol(i,t,e,n,s){const r=e[0],a=e[1],o=e[2],c=e[3],{x:l,z:h}=i;if(l<=r-t||l>=o+t||h<=a-t||h>=c+t)return 0;let f=0,u=0;if(n<=r&&h>=a&&h<=c)f=-1,i.x=r-t;else if(n>=o&&h>=a&&h<=c)f=1,i.x=o+t;else if(s<=a&&l>=r&&l<=o)u=-1,i.z=a-t;else if(s>=c&&l>=r&&l<=o)u=1,i.z=c+t;else{const d=Rs(l,r,o),p=Rs(h,a,c),_=l-d,x=h-p,m=_*_+x*x;if(m>=t*t)return 0;if(m>1e-9){const v=Math.sqrt(m);f=_/v,u=x/v,i.x+=f*(t-v),i.z+=u*(t-v)}else Math.min(l-r,o-l)<Math.min(h-a,c-h)?(f=l-r<o-l?-1:1,i.x=f<0?r-t:o+t):(u=h-a<c-h?-1:1,i.z=u<0?a-t:c+t)}return Wh(i,f,u,Vu)}const np=5.5;function Na(i,t){const e=1-(Math.abs(t)-i.deckHalf)/i.ramp;return e<=0?0:e>=1?np:np*e*e*(3-2*e)}function dM(i,t,e,n,s){const r=e.flyover;if(!r)return 0;const a=r.axis==="x",o=(a?i.x:i.z)-r.mid,c=(a?i.z:i.x)-r.across,l=r.deckHalf+r.ramp,h=Math.abs(c)<=r.halfWidth,f=(a?n:s)-r.mid;!i.deck&&h&&Math.abs(f)>=l&&Math.abs(o)<l+t?i.deck=!0:i.deck&&(Math.abs(o)>=l+t||Math.abs(o)>=l&&!h)&&(i.deck=!1);let u=0;if(!i.deck){i.y=0;for(let p=0;p<e.rampWalls.length;p++)u=Math.max(u,Ol(i,t,e.rampWalls[p],n,s));return u}const d=r.halfWidth-t;if(Math.abs(o)<l&&Math.abs(c)>d){const p=Math.sign(c),_=r.across+p*d;a?i.z=_:i.x=_,u=Wh(i,a?0:-p,a?-p:0,Vu)}return i.y=Na(r,o),u}function jo(i,t,e,n,s){let r=dM(i,t,e,n,s);for(let o=0;o<e.buildings.length;o++)r=Math.max(r,Ol(i,t,e.buildings[o],n,s));const a=i.air>0||i.deck;for(let o=0;!a&&o<e.medians.length;o++)r=Math.max(r,Ol(i,t,e.medians[o],n,s));for(let o=0;t>Vv&&o<e.street.gullies.length;o++)r=Math.max(r,Ol(i,t,e.street.gullies[o],n,s));for(let o=0;!i.deck&&o<e.pillars.length;o++){const c=e.pillars[o];r=Math.max(r,Xh(i,t,c.x,c.z,ii,Vu))}return r}function $o(i,t,e,n,s,r=Ie.halfWidth){const a=i.x-e,o=i.z-n,c=Math.sqrt(a*a+o*o),l=Math.max(t.maxSpeed,Math.abs(i.speed))*s*Xv;c>l&&(i.x=e+a/c*l,i.z=n+o/c*l);const h=r-t.radius,f=r-t.radius;(i.x<-h||i.x>h)&&(i.x=Rs(i.x,-h,h),i.knockX=0),(i.z<-f||i.z>f)&&(i.z=Rs(i.z,-f,f),i.knockZ=0)}const ne=(i,t)=>({x:i,z:t}),Js=(i,t,e)=>({x:i,z:t,rotation:e}),Ei=(i,t,e,n)=>({axis:i,lane:t,from:e,to:n}),Aa=Math.PI/2,pM=-Math.PI/2,xM=Math.PI,ip=0,Kh=[{gullies:[[-36,22.8,-24,25.2],[20,-37.2,40,-34.8]],ramps:[Js(0,3.5,Aa),Js(12,50,Aa)],tapris:[ne(-68,56),ne(-2,50)],jcb:{x:-24,z:4.6,along:"x"},suv:ne(48,-2),plank:ne(12,-4),rto:Ei("x",-4,-70,70),traffic:Ei("x",5.5,70,-70),aside:1.7,pumps:[ne(-30,-40),ne(14,-36)],helmets:[ne(-44,16),ne(28,50)],misal:ne(-8,-2),essay:ne(48,-52),ebus:Ei("x",3.5,68,-60)},{gullies:[[-49.2,-32,-46.8,-12],[44.8,12,47.2,32]],ramps:[Js(20,6,Aa),Js(44,6,pM)],tapris:[ne(-72,-50),ne(28,66)],jcb:{x:24,z:-7,along:"x"},suv:ne(22,-2),plank:ne(-20,6),rto:Ei("x",-3.5,-70,70),traffic:Ei("x",10,70,-70),aside:1.2,pumps:[ne(-46,-38),ne(12,38)],helmets:[ne(-62,22),ne(32,-22)],misal:ne(50,6),essay:ne(-10,-38),ebus:Ei("x",-38,-66,66)},{gullies:[[-60,.8,-24,3.2],[-41.2,28,-38.8,52]],ramps:[Js(-15,40,xM),Js(18,-36,ip)],tapris:[ne(-66,-2),ne(66,40)],jcb:{x:-20.5,z:8,along:"z"},suv:ne(18,-18),plank:ne(0,-18),rto:Ei("z",15,-70,70),traffic:Ei("z",15,70,-70),aside:-2.2,pumps:[ne(-66,-36),ne(66,12)],helmets:[ne(6,-58),ne(-36,22)],misal:ne(18,40),essay:ne(-18,-30),ebus:Ei("x",22,62,-62)},{gullies:[[-60,-25.2,-44,-22.8],[-29.2,-8,-26.8,8]],ramps:[Js(8,-2,ip),Js(-24,-60,Aa)],tapris:[ne(-64,48),ne(50,-48)],jcb:{x:5.8,z:-24,along:"z"},suv:ne(-16,-12),plank:ne(-16,36),rto:Ei("z",57,-60,52),traffic:Ei("z",-16,60,-60),aside:-3,pumps:[ne(-64,-20),ne(50,20)],helmets:[ne(-16,-24),ne(8,-24)],misal:ne(20,36),essay:ne(-64,0),ebus:Ei("x",-36,-62,8)}],mM=Array.from({length:12},(i,t)=>ne(-44+t*8,t%2?-15.5:-20.5)),gM=1.6,he={JCB:1,SUV:2,CLOUT:4,PLANK:8,MISAL:16,ESSAY:32,HELMET_A:64,EBUS:256,SHUTTERS:512,ASIDE:1024},Nf=3,sp=4,rp=1.3,_M=1500,ap=500,vM=16,MM=8,Uf=3,SM=1.8,bM=1.8,EM=1.4,op=1.6,AM=.7,cp=wn[J.AUTO].radius,wM=1100,lp=400,TM=10,V1=10,Of=.5,Nr=3,yM=6,Ua=()=>({x:0,z:0,rotation:0});function Wu(i,t,e){const{axis:n,lane:s,from:r,to:a}=i;if(t<0||t>Math.abs(a-r))return!1;const o=Math.sign(a-r),c=r+o*t;return e.x=n==="x"?c:s,e.z=n==="x"?s:c,e.rotation=n==="x"?o>0?Aa:-Aa+Math.PI*2:o>0?0:Math.PI,!0}const W1=(i,t,e)=>(i+t-e)%t;function Jo(i,t,e){const n=W1(t,wM,lp);return i.hazards&&t>=lp&&Wu(i.street.rto,n*xe*TM,e)}function Xu(i,t,e){const n=W1(t,_M,ap);return i.hazards&&t>=ap&&Wu(i.street.rto,n*xe*vM,e)}function X1(i,t,e,n){const{axis:s,lane:r,from:a,to:o}=i.street.ebus,c=Math.sign(o-a),l=s==="x";return n.x=l?t:r,n.z=l?r:t,n.vx=l?c*e:0,n.vz=l?0:c*e,n.halfX=l?sp:rp,n.halfZ=l?rp:sp,n}function CM(i,t,e,n){if(!i.hazards||!i.corridor)return!1;const s=i.street.traffic,r=Math.abs(s.to-s.from),a=(t*xe*yM+e*r/Nr)%r;return Wu(s,a,n)}function Ku(i,t,e,n,s=0){return CM(i,t,e,n)?(s&he.ASIDE<<e&&(i.street.traffic.axis==="x"?n.z+=i.street.aside:n.x+=i.street.aside),!0):!1}const hp=new WeakMap;function K1(i){let t=hp.get(i);return t||hp.set(i,t=ne(i.suv.x+3.2,i.suv.z+2.4)),t}function q1(i,t,e){if(e.ticks<=0)return 0;const n=Math.cos(e.rotation)*Jl,s=-Math.sin(e.rotation)*Jl,r=as(i,t,e.x+n,e.z+s,cp,4);return Math.max(r,as(i,t,e.x-n,e.z-s,cp,4))}const gs=Ua();function Y1(i,t,e,n,s){let r=0;const{jcb:a,suv:o}=e.street;if(s&he.JCB)for(let c=-1;c<=1;c+=2){const l=a.x+(a.along==="x"?c*1.8:0),h=a.z+(a.along==="z"?c*1.8:0);r=Math.max(r,as(i,t,l,h,bM,4))}if(s&he.SUV)for(let c=-1;c<=1;c+=2)r=Math.max(r,as(i,t,o.x+c*1.2,o.z+c*1.2,EM,4));Jo(e,n,gs)&&(r=Math.max(r,as(i,t,gs.x,gs.z,op,2))),Xu(e,n,gs)&&(r=Math.max(r,as(i,t,gs.x,gs.z,op,2)));for(let c=0;(s&he.SHUTTERS)===0&&c<Nr;c++){if(!Ku(e,n,c,gs,s))continue;const l=e.corridor?4:9;r=Math.max(r,as(i,t,gs.x,gs.z,AM,l))}return r}const RM=18,Z1=20,fr=(i,t,e,n,s)=>({x:i,z:t,along:e,low:n,high:s}),Ci=.25,j1=(i,t,e)=>Ja(i.roads,t,e);function qu(i,t,e,n=!1){const s=i.flyover;return n&&s?Na(s,(s.axis==="x"?t:e)-s.mid):j1(i,t,e)?0:Ci}function LM({axis:i,across:t,mid:e,deckHalf:n,ramp:s,halfWidth:r}){return[-1,1].map(a=>{const o=e+a*(n+s/2),c=e+a*(n+s),[l,h]=[Math.min(o,c),Math.max(o,c)];return i==="x"?[l,t-r,h,t+r]:[t-r,l,t+r,h]})}const ce=4,fp=6,ks=-Math.PI/2,lr=Math.PI/2,wa=0,Ls=Math.PI,ht=(i,t)=>({x:i,z:t}),ie=(i,t,e)=>({label:i,x:t,z:e}),be=(i,t,e)=>({x:i,z:t,rotation:e}),Li=(i,t,e,n)=>({from:ht(i,t),to:ht(e,n)});function Ja(i,t,e){for(let n=0;n<i.length;n++){const s=i[n];if(t>=s[0]&&t<s[2]&&e>=s[1]&&e<s[3])return!0}return!1}function $1(i,t){const e=t.along==="x",n=a=>Ja(i.roads,e?t.x:a,e?a:t.z);let s=Math.floor((e?t.z:t.x)/ce)*ce,r=s+ce;for(;n(s-ce/2);)s-=ce;for(;n(r+ce/2);)r+=ce;return[s,r]}function IM(i){const t=Ie.width/ce,e=new Array(t*t).fill(!1),n=(r,a)=>!e[a*t+r]&&!Ja(i,(r+.5)*ce-Ie.halfWidth,(a+.5)*ce-Ie.halfDepth),s=[];for(let r=0;r<t;r++)for(let a=0;a<t;a++){if(!n(a,r))continue;let o=1;for(;o<fp&&a+o<t&&n(a+o,r);)o++;let c=1;t:for(;c<fp&&r+c<t;){for(let f=0;f<o;f++)if(!n(a+f,r+c))break t;c++}for(let f=r;f<r+c;f++)for(let u=a;u<a+o;u++)e[f*t+u]=!0;const l=a*ce-Ie.halfWidth,h=r*ce-Ie.halfDepth;s.push([l,h,l+o*ce,h+c*ce])}return s}function PM(i,t){const[e,n,s,r]=i,[a,o,c,l]=t;return a>=s||c<=e||o>=r||l<=n?[i]:[[e,n,s,o],[e,l,s,r],[e,Math.max(n,o),a,Math.min(r,l)],[c,Math.max(n,o),s,Math.min(r,l)]].filter(([f,u,d,p])=>d-f>0&&p-u>0)}const up=80,DM=i=>i>=12?32:28;function dp(i){const t=[...new Set([-up,up,...i.flat()])].sort((c,l)=>c-l),e=t.slice(1).map((c,l)=>{const h=t[l],f=i.filter(([u,d])=>u<=h&&d>=c);return f.length?(c-h)*f.reduce((u,[d,p])=>u+DM(p-d)/(p-d),0)/f.length:0});let n=0,s=0;e.forEach((c,l)=>{n+=c,c||(s+=t[l+1]-t[l])});const r=(Ie.width-n)/s;let a=-200;const o=[a];return e.forEach((c,l)=>{a+=c||(t[l+1]-t[l])*r,o.push(Math.round(a/ce)*ce)}),c=>{let l=1;for(;l<t.length-1&&c>t[l];)l++;const h=t[l-1],f=t[l];return o[l-1]+(c-h)/(f-h)*(o[l]-o[l-1])}}function NM(i){const t=i.filter(([n,s,r,a])=>a-s>=2*(r-n)),e=i.filter(([n,s,r,a])=>r-n>=2*(a-s));return{x:dp(t.map(([n,,s])=>[n,s])),z:dp(e.map(([,n,,s])=>[n,s]))}}const ls=i=>Math.round(i*10)/10,Pr=i=>Math.round(i/ce)*ce,Yu=(i,t)=>({...t,x:ls(i.x(t.x)),z:ls(i.z(t.z))}),Tc=(i,[t,e,n,s])=>[Pr(i.x(t)),Pr(i.z(e)),Pr(i.x(n)),Pr(i.z(s))];function J1(i,t,e){const n=i.x(t[0]),s=i.z(t[1]),r=i.x(t[2]),a=i.z(t[3]),o=(t[2]-t[0])*e,c=(t[3]-t[1])*e;return o>c?[n,(s+a)/2-c/2,r,(s+a)/2+c/2]:[(n+r)/2-o/2,s,(n+r)/2+o/2,a]}function Bl(i,t){const e=i[t.axis],n=i[t.axis==="x"?"z":"x"];return{...t,lane:ls(n(t.lane)),from:ls(e(t.from)),to:ls(e(t.to))}}function UM(i,t){const e=t.flyover,n=r=>Yu(i,r);let s=e;if(e){const r=i[e.axis],a=i[e.axis==="x"?"z":"x"],[o,c]=[e.mid-e.deckHalf,e.mid+e.deckHalf],[l,h]=[r(o),r(c)],f=r(c+e.ramp)-h+l-r(o-e.ramp),u=Ie.halfWidth-16-Math.abs(l+h)/2-(h-l)/2;s={...e,across:ls(a(e.across)),mid:ls((l+h)/2),deckHalf:ls((h-l)/2),ramp:ls(Math.min(f/2,u)),halfWidth:6}}return{...t,gantries:t.gantries.map(n),roads:t.roads.map(r=>Tc(i,r)),medians:t.medians.map(r=>J1(i,r,2)),pillars:t.pillars.map(n),pickups:t.pickups.map(n),drops:t.drops.map(n),crates:t.crates.map(n),spawns:t.spawns.map(n),patrol:t.patrol.map(n),landmarks:t.landmarks.map(n),...t.viaduct&&{viaduct:{...t.viaduct,at:i[t.viaduct.axis==="x"?"z":"x"](t.viaduct.at)}},sites:t.sites.map(r=>({...r,rect:Tc(i,r.rect)})),arches:t.arches.map(r=>{const a=i[r.along],o=r[r.along];return{...n(r),length:Pr(a(o+r.length/2)-a(o-r.length/2))}}),signals:t.signals.map(r=>{const a=i[r.along==="x"?"z":"x"];return{...n(r),low:Pr(a(r.low)),high:Pr(a(r.high))}}),...t.flood&&{flood:Tc(i,t.flood)},...t.bridge&&{bridge:Tc(i,t.bridge)},...s&&{flyover:s},bus:Bl(i,t.bus),walks:t.walks.map(({from:r,to:a})=>({from:n(r),to:n(a)}))}}function OM(i,t){const e=s=>Yu(i,s),n=i[t.traffic.axis==="x"?"z":"x"];return{...t,gullies:t.gullies.map(s=>J1(i,s,1)),ramps:t.ramps.map(e),tapris:t.tapris.map(e),jcb:e(t.jcb),suv:e(t.suv),plank:e(t.plank),rto:Bl(i,t.rto),traffic:Bl(i,t.traffic),aside:ls(n(t.traffic.lane+t.aside)-n(t.traffic.lane)),pumps:t.pumps.map(e),helmets:t.helmets.map(e),misal:e(t.misal),essay:e(t.essay),ebus:Bl(i,t.ebus)}}const Q1=new WeakMap;function hc(i,t){const e=NM(i.roads),n=UM(e,i),s=OM(e,t),r=n.sites.map(l=>l.rect);let a=[...IM([...n.roads,...r]),...r];for(const l of s.gullies)a=a.flatMap(h=>PM(h,l));let o=n.medians;if(n.bridge){const[l,h,f,u]=n.bridge,d=(u-h-Z1)/2;o=[...o,[l,h,f,h+d],[l,u-d,f,u]]}const c={...n,half:Ie.halfWidth,hazards:!0,medians:o,street:s,buildings:a,rampWalls:n.flyover?LM(n.flyover):[]};return Q1.set(c,e),c}const BM=hc({name:"Station Express",route:"Pune Station Metro → Koregaon Park",gantries:[{x:-28,z:0,along:"x",label:"पुणे स्टेशन / PUNE STATION"},{x:48,z:-20,along:"z",label:"कोरेगाव पार्क / KOREGAON PARK"},{x:30,z:-66,along:"x",label:"हिंजवडी / DROP ZONE"}],roads:[[-72,40,-12,72],[-52,8,-36,40],[-24,8,-16,40],[-72,-8,72,8],[-52,-44,-40,-8],[-72,-44,-4,-32],[-16,-32,-4,-8],[40,-72,56,-8],[8,-72,40,-60],[8,-60,20,-8],[40,8,56,56],[-12,44,40,56]],medians:[[-32,-.5,-12,.5],[20,-.5,36,.5]],flyover:{axis:"z",across:48,mid:0,deckHalf:8,ramp:36,halfWidth:3.2},pillars:[ht(-60,0),ht(4,0),ht(60,0),ht(-44,52),ht(-28,52),ht(-36,64)],pickups:[ie("PUNE STN",-60,66),ie("STN ROAD",-20,66),ie("RIVERSIDE",-60,-38),ie("KP LANE",48,-56),ie("RTO CHOWK",-68,4)],drops:[ie("KOREGAON PK",24,-66),ie("BUND GDN",48,48)],crates:[ht(12,0),ht(42,-30),ht(-20,24),ht(-44,28),ht(42,30),ht(32,4),ht(-28,-38),ht(14,50)],spawns:[be(64,0,ks),be(-60,48,Ls),be(42,20,Ls),be(-52,48,Ls),be(-12,-38,lr),be(-20,50,Ls),be(54,0,ks),be(-12,50,Ls)],patrol:[ht(-44,0),ht(0,4),ht(48,0),ht(48,-50),ht(-44,-38),ht(14,-30),ht(42,40)],landmarks:[ie("PUNE STN",-44,68),ie("KOREGAON",30,-66),ie("CHOWK",-44,4)],viaduct:{axis:"x",at:0},sites:[{kind:"clockTower",rect:[-64,28,-52,40],front:"south",label:"पुणे स्टेशन / PUNE STATION 1925"}],arches:[{kind:"bridge",x:30,z:0,along:"x",length:16,label:"संगम पूल / SANGAM BRIDGE"}],signals:[fr(-44,0,"x",-8,8),fr(48,0,"x",-8,8)],bus:{axis:"z",lane:53.6,from:-66,to:50},walks:[Li(-51.4,14,-36.6,14),Li(-4,-7.4,-4,7.4),Li(40.6,-18,55.4,-18)]},Kh[0]),zM=hc({name:"IT Corridor Rush",route:"Vanaz Metro → Kothrud Depot",gantries:[{x:-50,z:0,along:"x",label:"वनाझ / VANAZ"},{x:46,z:0,along:"x",label:"कोथरूड / KOTHRUD"},{x:62,z:52,along:"z",label:"हिंजवडी / DROP ZONE"}],roads:[[-76,-12,76,12],[-76,-44,76,-32],[-76,32,76,44],[-68,-32,-56,-12],[-68,12,-56,32],[-36,-32,-28,-12],[-36,12,-28,32],[-4,-32,8,-12],[-4,12,8,32],[28,-32,36,-12],[28,12,36,32],[56,-32,68,-12],[56,12,68,32],[-76,-72,-48,-44],[48,44,76,72],[-20,44,-8,72],[-8,60,20,72],[20,44,32,72]],medians:[[-44,-.5,-36,.5],[-12,-.5,-4,.5],[20,-.5,28,.5],[52,-.5,60,.5]],pillars:[ht(-64,0),ht(-48,0),ht(-32,0),ht(-16,0),ht(0,0),ht(16,0),ht(32,0),ht(48,0),ht(64,0)],pickups:[ie("VANAZ",-70,-66),ie("PAUD PHATA",-54,-52),ie("NAL STOP",0,-38),ie("MORE VIDYALAY",-32,38),ie("IDEAL COLONY",14,66)],drops:[ie("KOTHRUD DEPOT",66,64),ie("DAHANUKAR",68,-38)],flyover:{axis:"x",across:-7.5,mid:-32,deckHalf:8,ramp:36,halfWidth:3.2},crates:[ht(8,4),ht(-32,-38),ht(44,38),ht(-32,6),ht(40,-6),ht(-20,-6),ht(62,-38),ht(2,66)],spawns:[be(20,6,ks),be(-66,-60,wa),be(40,-38,ks),be(-60,-60,wa),be(-10,38,lr),be(-54,-60,wa),be(28,6,ks),be(-62,-52,wa)],patrol:[ht(-56,6),ht(-24,-6),ht(8,6),ht(40,-6),ht(64,6),ht(2,-38),ht(-32,38),ht(62,38)],landmarks:[ie("VANAZ",-64,-68),ie("KOTHRUD",62,68),ie("PAUD RD",-24,-8),ie("CHOWK",2,38)],viaduct:{axis:"x",at:0},sites:[{kind:"glassTower",rect:[12,12,24,24],front:"north",label:"हिंजवडी आयटी पार्क / HINJAWADI IT PARK"}],arches:[],signals:[fr(2,0,"x",-12,12),fr(-62,0,"x",-12,12)],flood:[-30,-12,-12,12],bus:{axis:"x",lane:7,from:-70,to:70},walks:[Li(-22,-11.4,-22,11.4),Li(42,-11.4,42,11.4),Li(-3.4,-22,7.4,-22)]},Kh[1]),tg=hc({name:"Deccan Lafda",route:"Deccan Gymkhana Metro → Shivajinagar",gantries:[{x:-18,z:38,along:"z",label:"डेक्कन / DECCAN"},{x:18,z:-40,along:"z",label:"शिवाजीनगर / SHIVAJINAGAR"},{x:30,z:-18,along:"x",label:"हिंजवडी / DROP ZONE"}],roads:[[-24,-76,-12,76],[12,-76,24,76],[-72,-64,72,-52],[-72,-24,72,-12],[-72,16,72,28],[-72,52,72,64],[-72,-64,-60,64],[60,-64,72,64],[36,-12,60,16],[-72,64,-40,76]],medians:[[-52,-18.5,-36,-17.5],[36,21.5,52,22.5],[-52,57.5,-36,58.5]],pillars:[ht(-18,-40),ht(-18,-4),ht(-18,40),ht(48,2)],pickups:[ie("DECCAN",-56,70),ie("GARWARE",-18,-70),ie("FC ROAD",-66,-18),ie("CHOWK",54,8),ie("JM ROAD",30,22)],drops:[ie("SHIVAJINAGAR",66,-18),ie("MODERN CHOWK",18,34)],crates:[ht(0,22),ht(-40,-58),ht(42,58),ht(-18,8),ht(42,-18),ht(0,-58),ht(18,6),ht(-44,22)],spawns:[be(48,10,ks),be(-66,68,lr),be(18,-40,wa),be(-52,70,lr),be(40,25,ks),be(-66,40,Ls),be(56,10,ks),be(-66,32,Ls)],patrol:[ht(-18,-18),ht(18,-18),ht(-18,22),ht(18,22),ht(48,-6),ht(-66,22),ht(66,-18)],landmarks:[ie("DECCAN",-56,74),ie("SAMBHAJI PK",0,0),ie("CHOWK",48,-8),ie("SHIVAJINAGAR",66,-26)],viaduct:{axis:"z",at:-18},sites:[{kind:"goodluckCafe",rect:[-60,-36,-48,-24],front:"south",label:"गुडलक कॅफे / GOODLUCK CAFE · FC ROAD"}],arches:[],signals:[fr(18,-18,"z",12,24),fr(-18,22,"z",-24,-12)],bridge:[-7,16,9,28],flyover:{axis:"x",across:-55.2,mid:0,deckHalf:24,ramp:36,halfWidth:3.2},bus:{axis:"x",lane:-15,from:-66,to:66},walks:[Li(0,-23.4,0,-12.6),Li(12.6,4,23.4,4),Li(-10,16.6,-10,27.4)]},Kh[2]),FM=hc({name:"Peth Chaos",route:"Civil Court Metro → Swargate",gantries:[{x:-64,z:-48,along:"z",label:"सिव्हिल कोर्ट / CIVIL COURT"},{x:56,z:24,along:"z",label:"स्वारगेट / SWARGATE"},{x:-64,z:30,along:"z",label:"हिंजवडी / DROP ZONE"}],roads:[[-68,-64,-60,64],[-44,-64,-36,32],[-20,-40,-12,64],[4,-64,12,40],[28,-40,36,64],[48,-64,60,56],[-68,-64,60,-56],[-68,-40,12,-32],[-44,-16,60,-8],[-68,8,36,16],[-20,32,60,40],[-68,56,36,64],[-72,-72,-44,-52],[44,48,76,76]],medians:[],flyover:{axis:"z",across:56.8,mid:-12,deckHalf:4,ramp:36,halfWidth:3.2},pillars:[ht(-40,-24),ht(8,-48),ht(32,20),ht(-16,48),ht(20,-12),ht(-32,12)],pickups:[ie("CIVIL COURT",-66,-66),ie("LAXMI ROAD",-16,-36),ie("MANDAI",32,-60),ie("TULSHIBAUG",-56,60),ie("CHOWK",8,12)],drops:[ie("SWARGATE",62,66),ie("GANJ PETH",-64,36)],crates:[ht(8,-12),ht(-40,12),ht(56,-12),ht(-16,20),ht(32,-20),ht(-40,-48),ht(8,24),ht(44,36)],spawns:[be(50,-30,Ls),be(-66,-68,wa),be(20,60,ks),be(-56,-66,lr),be(24,36,lr),be(-48,-60,lr),be(50,-22,Ls),be(-40,-60,lr)],patrol:[ht(-40,-36),ht(8,-12),ht(32,36),ht(-16,12),ht(50,-36),ht(-64,12)],landmarks:[ie("CIVIL CT",-60,-70),ie("SWARGATE",62,72),ie("CHOWK",8,-12)],viaduct:{axis:"z",at:-76},sites:[{kind:"shaniwarWada",rect:[12,-32,28,-16],front:"south",label:"शनिवार वाडा / SHANIWAR WADA"},{kind:"mandai",rect:[-36,16,-20,32],front:"north",label:"महात्मा फुले मंडई / MANDAI"}],arches:[{kind:"market",x:-40,z:22,along:"z",length:1,label:"तुळशीबाग / TULSHIBAUG"}],signals:[fr(-16,-12,"z",-20,-12),fr(32,36,"z",28,36)],bus:{axis:"x",lane:36,from:-14,to:54},walks:[Li(-10,-39.4,-10,-32.6),Li(-4,8.6,-4,15.4),Li(52.6,4,59.4,4)]},Kh[3]),qs=[BM,zM,tg,FM,...r2.map(({map:i,street:t})=>hc({...i,corridor:!0},t))],Do=mM.map(i=>Yu(Q1.get(tg),i));if(qs.length!==Ou)throw new Error("MAP_COUNT does not match the maps");function rh(){const i=["z3j1BwjSzq","C3f1yxjL","z2fPBG","mJa4mNH1twryzq","DM9SDw1L","zMXVB3i","CMfUzg9T","y291BNrKB3DU","BwLU","C3bLywS","DMfSDwu","yMvHDa","mZC4ogjNELPMBW","B3v0","BwfZDgvY","C2v0vMfSDwvbDfrPBwu","C2v0sw50zxj2ywW","BgfZDfrODwq","DhLYzxm","C3DPC2G","D2HPC3rSzq","BM9PC2u","y2fUy2vS","mZe4Aezrt3zU","Bxv0zwq","yMXHC3q","z2v0q2HHBM5LBerHDge","y3jLyxrLqNvMzMvY","y2HPBwu","B3v0Chv0","y2XLyxjjBNrLCNzHBa","nJq3odGXmMnTuLPSBG","Ag9YBG","nJa1nZfqtLfSqKG","Bwf4","yMfUzhbHC3m","zw5NAw5L","Dw5SB2nR","y29UDgv4Da","DhLWzq","yM9PBMC","yNvMzMvY","C3rHCNq","yNvPBgruExjLCW","C3rVCevUz2LUzq","DhjPyw5NBgu","D2LUzfDOB29ZAa","CMfKAw8","BgvUz3rO","Bg93CgfZCW","AhvYCNK","qvvutW","ndq3mtmYmeTsuxrhsG","AgLZCW","zwnOB2LUzW","CNvUBMLUzW","nJqZntD5q2H5v3G","D2HVB3nO","y3vYCMvUDfrPBwu","C2LUzq","C2XHCa","zwnOBW","C2v0ugf1C2vK","C3bLzwnOu3LUDgHLC2LZ","Bwv0zxjuAwnR","y29UBMvJDa","y3jLyxrLr2fPBG","C3rHCNrfBMDPBMu","yxv0BW","y3jLyxrLrgvSyxK","C2nOzwr1BgvsywrPBW","zxHWB25LBNrPywXsyw1Wvg9wywX1zuf0vgLTzq","Bwv0zxjeB3DU","zM9YrwfJAa","CMf0zq","C2f3Dg9VDgG","Ag9YBLn0EwXL","zwnOB1nLBMq","C2LYzw4","C2XPzgLUzW","zMfUzMfYzq","C2v0vgfYz2v0qxruAw1L","zw4Tsu4","oda5mtyWA2jgqxrL","mtK1nZuYmgnbDg9Nsa","Dgf1BNq","CMfKAw9uAw1LCG","zgvZDgLUyxrPB24","C3rVCa","zNjLCxvLBMn5","BMv4DejLyxq","DgH1za","Dg9Uzq","Bg9VCa","y3jLyxrLqMLXDwfKrMLSDgvY","CgL0y2G","y3jLyxrLqNvMzMvYu291CMnL","C3rYzwv0","C3vZCgvUza","C2LSzw50","C2nYzwvJAa","CMvZDw1L","CMv2","C2fTCgXLuMf0zq","BgfUzW","y3jLyxrLt3nJAwXSyxrVCG","zgvSyxLuAw1L","yNvPBgrfBMDPBMu"];return rh=function(){return i},rh()}const lt=ws;function ws(i,t){i=i-335;const e=rh();let n=e[i];if(ws.rcPKLR===void 0){var s=function(c){const l="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let h="",f="";for(let u=0,d,p,_=0;p=c.charAt(_++);~p&&(d=u%4?d*64+p:p,u++%4)?h+=String.fromCharCode(255&d>>(-2*u&6)):0)p=l.indexOf(p);for(let u=0,d=h.length;u<d;u++)f+="%"+("00"+h.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(f)};ws.GLGDXd=s,ws.xAqkJR={},ws.rcPKLR=!0}const r=e[0],a=i+r,o=ws.xAqkJR[a];return o?n=o:(n=ws.GLGDXd(n),ws.xAqkJR[a]=n),n}(function(i,t){const e=ws,n=i();for(;;)try{if(parseInt(e(340))/1+parseInt(e(367))/2+-parseInt(e(395))/3*(-parseInt(e(404))/4)+parseInt(e(336))/5+-parseInt(e(415))/6*(parseInt(e(425))/7)+-parseInt(e(368))/8+-parseInt(e(423))/9===t)break;n.push(n.shift())}catch{n.push(n.shift())}})(rh,597252);const pp=.35,kM=.15,g0=30,HM=60/96/4,GM=[1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,1],VM=[392,0,0,440,0,0,523,0,587,0,523,0,440,0,0,0,392,0,0,330,0,0,392,0,440,0,392,0,330,0,294,0],WM=[[[440,0,.1],[440,.14,.1],[560,.3,.32]],[[700,0,.07],[700,.1,.07],[700,.2,.07],[880,.34,.2]],[[620,0,.18],[520,.22,.18],[390,.44,.3]],[[392,0,.11],[494,.12,.11],[587,.24,.11],[784,.36,.34]],[[880,0,.14],[660,.16,.14],[880,.32,.14]],[[330,0,.3],[294,.34,.3]]];class XM{[lt(430)]=null;[lt(406)];[lt(413)];[lt(409)]=0;[lt(383)]=!1;[lt(428)];[lt(352)]=!1;[lt(339)]=!1;[lt(381)];[lt(361)];[lt(338)]=!1;[lt(410)];[lt(363)]=0;[lt(421)]=null;[lt(370)]=0;[lt(374)]=0;[lt(403)]=0;[lt(429)](){const t=lt;if(!this[t(430)]){this[t(430)]=new AudioContext,this[t(406)]=this[t(430)][t(350)](),this[t(406)][t(394)][t(402)]=this[t(383)]?0:pp,this[t(406)][t(349)](this[t(430)][t(371)]),this[t(381)]=this[t(430)][t(350)](),this[t(381)][t(349)](this[t(406)]),this[t(361)]=this[t(430)][t(350)](),this[t(361)][t(394)][t(402)]=0;const e=this[t(430)][t(353)]();e[t(390)][t(402)]=.11;const n=this[t(430)][t(350)]();n[t(394)][t(402)]=.45,this[t(381)][t(349)](this[t(361)])[t(349)](e)[t(349)](this[t(406)]),e[t(349)](n)[t(349)](e),this[t(413)]=this[t(430)][t(419)](1,this[t(430)][t(387)]/4,this[t(430)][t(387)]);const s=this[t(413)][t(418)](0);for(let r=0;r<s[t(440)];r++)s[r]=(Math[t(398)]()*2-1)*(1-r/s[t(440)]);this[t(391)](this[t(430)]),this[t(435)](this[t(430)])}this[t(430)][t(385)]()}[lt(391)](t){const e=lt,n=t[e(389)](),s=t[e(378)]();s[e(431)]=e(441);const r=t[e(350)](),a=t[e(389)](),o=t[e(350)](),c=t[e(350)]();c[e(394)][e(402)]=0,a[e(349)](o)[e(349)](r[e(394)]),n[e(349)](s)[e(349)](r)[e(349)](c)[e(349)](this[e(381)]),n[e(434)](),a[e(434)](),this[e(428)]={oscillator:n,wobble:a,filter:s,gain:r,depth:o,out:c}}[lt(435)](t){const e=lt,n=t[e(419)](1,t[e(387)]/2,t[e(387)]),s=n[e(418)](0);for(let o=0;o<s[e(440)];o++)s[o]=Math[e(398)]()*2-1;const r=t[e(380)]();r[e(433)]=n,r[e(377)]=!0;const a=t[e(378)]();a[e(431)]=e(427),a[e(373)][e(402)]=2300,a.Q[e(402)]=7,this[e(410)]=t[e(350)](),this[e(410)][e(394)][e(402)]=0,r[e(349)](a)[e(349)](this[e(410)])[e(349)](this[e(406)]),r[e(434)]()}[lt(360)]=0;[lt(424)](t){const e=lt;this[e(421)]=this[e(381)]??null,this[e(417)](t),this[e(421)]=null}[lt(417)](t){const e=lt;if(this[e(360)]===1)for(const n of[0,.24])this[e(376)](e(343),110,n,.2,.8,60),this[e(411)](1800,3200,.07,.5,n),this[e(411)](2200,3600,.06,.4,n+.1);else if(this[e(360)]===2)[659,587,659,784,587,523][e(357)]((n,s)=>this[e(376)](e(393),n,s*.11,.1,.22));else if(this[e(360)]===3)for(const n of[185,233,277])this[e(376)](e(359),n,0,.7,.2,n*.97);else if(t===J[e(335)])for(const n of[0,.2])this[e(376)](e(393),420,n,.14,.25),this[e(376)](e(393),530,n,.14,.2);else this[e(376)](e(359),930,0,.22,.3),this[e(376)](e(393),1180,0,.22,.12)}[lt(375)](t){const e=lt,n=this[e(430)];if(!n||n[e(342)]-this[e(409)]<kM)return;this[e(409)]=n[e(342)];const s=Math[e(400)](1,t/18),r=n[e(380)]();r[e(433)]=this[e(413)];const a=n[e(378)]();a[e(431)]=e(441),a[e(373)][e(402)]=900-600*s;const o=n[e(350)]();o[e(394)][e(402)]=.3+.9*s,r[e(349)](a)[e(349)](o)[e(349)](this[e(406)]),r[e(434)](),this[e(376)](e(343),130,0,.2,.25+.75*s,45)}[lt(432)](){const t=lt;this[t(376)](t(437),180,0,.35,.6,520),this[t(376)](t(343),520,.3,.3,.4,150)}[lt(341)](){const t=lt;this[t(411)](500,2600,.3,.5),this[t(376)](t(343),320,0,.3,.12,760)}[lt(344)](){const t=lt;this[t(411)](3200,1800,.09,1.4),this[t(411)](2400,700,.16,1.8,.07),this[t(376)](t(393),900,.07,.07,.35,160)}set[lt(416)](t){const e=lt;this[e(383)]=t,this[e(430)]&&(this[e(406)][e(394)][e(402)]=t?0:pp)}get[lt(416)](){return this[lt(383)]}[lt(392)](){const t=lt;this[t(376)](t(359),240,0,.18,.25,190),this[t(376)](t(359),200,.22,.3,.25,300)}[lt(337)](){this[lt(411)](6e3,2500,.7,.45)}[lt(442)](){const t=lt;this[t(376)](t(393),520,0,.1,.18),this[t(376)](t(393),660,.12,.1,.18),this[t(376)](t(393),820,.24,.22,.18,700)}[lt(351)](t){const e=lt;if(!this[e(430)])return;const n=this[e(352)]=t===J[e(335)],{oscillator:s,wobble:r,gain:a,depth:o,out:c}=this[e(428)];s[e(431)]=e(n?393:359),r[e(431)]=e(n?393:343),a[e(394)][e(402)]=n?.09:.05,o[e(394)][e(402)]=n?.07:.015,c[e(394)][e(365)](1,this[e(430)][e(342)],.02),this[e(339)]=!0,this[e(386)](0)}[lt(386)](t){const e=lt;if(!this[e(339)]||!this[e(430)])return;const{oscillator:n,filter:s,wobble:r}=this[e(428)],a=this[e(430)][e(342)],{auto:o}=this,c=Math[e(400)](3,Math[e(397)](t/g0)),l=(t-c*g0)/g0,h=o?42+t*.7:80+c*18+l*95;n[e(373)][e(365)](h,a,.07),s[e(373)][e(365)](o?220+t*2.5:600+h*5,a,.07),r[e(373)][e(365)](o?9+t*.22:h/4,a,.07)}[lt(436)](){const t=lt;this[t(339)]&&this[t(428)][t(405)][t(394)][t(365)](0,this[t(430)][t(342)],.02),this[t(339)]=!1,this[t(384)](0),this[t(345)](!1)}[lt(384)](t){const e=lt,n=this[e(430)];!n||t===this[e(363)]||(this[e(363)]=t,this[e(410)][e(394)][e(365)](t*.35,n[e(342)],.08))}[lt(345)](t){const e=lt;t===this[e(338)]||!this[e(430)]||(this[e(338)]=t,this[e(361)][e(394)][e(365)](t?.7:0,this[e(430)][e(342)],.05))}[lt(346)](t){const e=lt;t?this[e(430)]?.[e(382)]():this[e(430)]?.[e(385)]()}[lt(399)](t){const e=lt;if(!t)return this[e(376)](e(393),440,0,.18,.3);for(const n of[880,1109,1319])this[e(376)](e(393),n,0,.55,.18)}[lt(438)](){const t=lt;this[t(411)](350,1900,.35,.9),this[t(411)](1900,500,.25,.5,.18)}[lt(348)](){const t=lt;this[t(376)](t(393),1900,0,.025,.1,1200),this[t(376)](t(393),1300,.07,.025,.08,800)}[lt(356)](){const t=lt;this[t(411)](1200,300,.12,1.2),this[t(376)](t(393),220,0,.1,.4,90),this[t(376)](t(343),1568,.12,.3,.3)}get[lt(439)](){return this[lt(370)]!==0}set[lt(439)](t){const e=lt;window[e(422)](this[e(370)]),this[e(370)]=0,!(!t||!this[e(430)])&&(this[e(403)]=0,this[e(374)]=this[e(430)][e(342)]+.05,this[e(370)]=window[e(408)](()=>this[e(354)](),100))}[lt(354)](){const t=lt,e=this[t(430)];for(this[t(374)]=Math[t(426)](this[t(374)],e[t(342)]);this[t(374)]<e[t(342)]+.3;){const n=this[t(403)]%32,s=this[t(374)]-e[t(342)];GM[n%16]&&this[t(376)](t(343),120,s,.2,.3,50),this[t(411)](6500,4500,.035,n%4===2?.12:.035,s);const r=VM[n];r&&this[t(376)](t(437),r,s,.24,.09),this[t(403)]++,this[t(374)]+=HM}}[lt(420)](){const t=lt;this[t(376)](t(343),880,0,.25,.35),this[t(376)](t(343),1318,.12,.4,.35)}[lt(364)](){const t=lt,e=[523,659,784,1047];e[t(357)]((n,s)=>this[t(376)](t(437),n,s*.13,.22,.5));for(const n of e)this[t(376)](t(437),n,.55,.6,.2)}[lt(369)](t){const e=lt,n=WM[t-1];if(n)for(const[s,r,a]of n)this[e(376)](e(393),s,r,a,.22),this[e(376)](e(359),s*1.26,r,a,.12)}[lt(401)](t,e){const n=lt;if(this[n(383)]||!(n(347)in window))return;const s=new SpeechSynthesisUtterance(t);s[n(388)]=n(366),s[n(379)]=e,s[n(358)]=1.1,s[n(396)]=.8,window[n(347)][n(414)](),window[n(347)][n(401)](s)}[lt(362)](){const t=lt;for(let e=0;e<3;e++)this[t(376)](t(359),650,e*.6,.3,.22,1050),this[t(376)](t(359),1050,e*.6+.3,.3,.22,650)}[lt(412)](){const t=lt;for(let e=0;e<12;e++)this[t(376)](t(343),e%2?2650:2950,e*.035,.04,.3);this[t(376)](t(343),2850,.45,.22,.3,2500)}[lt(411)](t,e,n,s,r=0){const a=lt,o=this[a(430)];if(!o)return;const c=o[a(342)]+r,l=o[a(380)]();l[a(433)]=this[a(413)];const h=o[a(378)]();h[a(431)]=a(427),h[a(373)][a(407)](t,c),h[a(373)][a(355)](e,c+n);const f=o[a(350)]();f[a(394)][a(407)](s,c),f[a(394)][a(355)](1e-4,c+n),l[a(349)](h)[a(349)](f)[a(349)](this[a(421)]??this[a(406)]),l[a(434)](c),l[a(372)](c+n)}[lt(376)](t,e,n,s,r,a=e){const o=lt,c=this[o(430)];if(!c)return;const l=c[o(342)]+n,h=c[o(389)]();h[o(431)]=t,h[o(373)][o(407)](e,l),h[o(373)][o(355)](a,l+s);const f=c[o(350)]();f[o(394)][o(407)](1e-4,l),f[o(394)][o(355)](r,l+.01),f[o(394)][o(355)](1e-4,l+s),h[o(349)](f)[o(349)](this[o(421)]??this[o(406)]),h[o(434)](l),h[o(372)](l+s)}}const xp=30,eg=40,KM=30,_0=1.5,yc=12,mp=.35,qM=40,YM=30,gp=.5,ZM=.5,v0=25,_p=.4,jM=3,$M=240,JM=120,QM=1.2,tS=30,eS=1200,M0=30,nS=12,iS=.7,sS=.9,vp=5,rS=160,aS=2,oS=2,No=4,cS=2,Mp=5,lS=20,hS=1200,fS=300,Sp=700,bp=900,uS=3,dS=6,pS=24,xS=2,mS=20,gS=160,_S=24,vS=2,Ep=60,MS=.3,SS=30,bS=50,ES=20,Ap=3,AS=40,wS=110,TS=.3,wp=1,yS=1,CS=40,RS=900,Tp=14,LS=80,IS=1200,PS=1.3,yp=60,DS=3,NS=2.5,US=.4,OS=400,BS=4,Cp=1.5,Rp=600,zS=300,FS=900,kS=.8,HS=300,GS=3,VS=1200,WS=300,S0=1.5,XS=5,KS=6,Lp=18,qS=3,YS=160,Ip=40,ZS=60,jS=30,$S=240,JS=40,QS=50,Pp=100,b0=F2/xe,tb=9,eb=9,Dp=5,nb=22,Nn=Ie.width/ce,ki=Nn*Nn,ib=.4,sb=.6,rb=6,ah=Ie.width/2;function qh(i,t){const e=Math.max(0,Math.min(Nn-1,Math.floor((i+ah)/ce)));return Math.max(0,Math.min(Nn-1,Math.floor((t+ah)/ce)))*Nn+e}function Hi(i){return(i%Nn+.5)*ce-ah}function Gi(i){return(Math.floor(i/Nn)+.5)*ce-ah}function Us(i,t,e,n,s,r){const a=s[0]-r,o=s[1]-r,c=s[2]+r,l=s[3]+r;if(i>a&&i<c&&t>o&&t<l)return 1;let h=0,f=1;const u=e-i,d=n-t;if(u===0){if(i<=a||i>=c)return 1}else{const p=(a-i)/u,_=(c-i)/u;h=Math.max(h,Math.min(p,_)),f=Math.min(f,Math.max(p,_))}if(d===0){if(t<=o||t>=l)return 1}else{const p=(o-t)/d,_=(l-t)/d;h=Math.max(h,Math.min(p,_)),f=Math.min(f,Math.max(p,_))}return h<f?h:1}function oh(i,t,e,n,s,r,a){const o=e-i,c=n-t,l=o*o+c*c;if(l===0)return 1;const h=((s-i)*o+(r-t)*c)/l;if(h<=0)return 1;const f=s-i-o*h,u=r-t-c*h,d=f*f+u*u;if(d>=a*a)return 1;const p=h-Math.sqrt((a*a-d)/l);return p<0?0:Math.min(1,p)}const Oa=.5,Np=8;function ng(i,t,e,n,s,r){let a=0,o=0;for(;o<Np&&ch(i,t,e,-s,n,(o+1)*Oa);)o++;for(;a<Np&&ch(i,t,e,-s,n,-(a+1)*Oa);)a++;const c=(o-a)/2*Oa;r.x=t-s*c,r.z=e+n*c}const Cc=20;function ab(i,t,e,n,s,r){const a=s,o=-n;let c=0,l=0;for(;c<Cc&&ch(i,t,e,a,o,(c+1)*Oa);)c++;for(;l<Cc&&ch(i,t,e,a,o,-(l+1)*Oa);)l++;const h=c===Cc&&l===Cc?0:(3*c-l)/4*Oa;r.x=t+a*h,r.z=e+o*h}function ch(i,t,e,n,s,r){const a=t+n*r,o=e+s*r;if(!j1(i,a,o)||Up(i.medians,a,o)||Up(i.rampWalls,a,o))return!1;for(let c=0;c<i.pillars.length;c++){const l=i.pillars[c],h=a-l.x,f=o-l.z;if(h*h+f*f<ii*ii)return!1}return!0}function Up(i,t,e){for(let n=0;n<i.length;n++){const s=i[n];if(t>s[0]&&t<s[2]&&e>s[1]&&e<s[3])return!0}return!1}function zr(i,t,e,n,s,r){let a=1;for(let o=0;o<i.buildings.length;o++)a=Math.min(a,Us(t,e,n,s,i.buildings[o],r));for(let o=0;o<i.medians.length;o++)a=Math.min(a,Us(t,e,n,s,i.medians[o],r));for(let o=0;o<i.rampWalls.length;o++)a=Math.min(a,Us(t,e,n,s,i.rampWalls[o],r));for(let o=0;o<i.pillars.length;o++){const c=i.pillars[o],l=ii+r;a=Math.min(a,oh(t,e,n,s,c.x,c.z,l))}if(r>.9)for(let o=0;o<i.street.gullies.length;o++)a=Math.min(a,Us(t,e,n,s,i.street.gullies[o],0));return a}const E0=[1,-1,Nn,-Nn];class Zu{constructor(t,e){this.map=t,this.radius=e;const n=e*ib;for(let s=0;s<ki;s++){const r=Hi(s),a=Gi(s),o=[...t.medians,...t.rampWalls].some(c=>r>c[0]-n&&r<c[2]+n&&a>c[1]-n&&a<c[3]+n)||t.pillars.some(c=>Math.hypot(r-c.x,a-c.z)<ii+n);this.open[s]=Ja(t.roads,r,a)&&!o?1:0}for(let s=0;s<ki;s++){if(!this.open[s])continue;const r=s%Nn,a=Hi(s),o=Gi(s);for(let c=0;c<4;c++){if(c===0&&r===Nn-1||c===1&&r===0)continue;const l=s+E0[c];l<0||l>=ki||!this.open[l]||zr(t,a,o,Hi(l),Gi(l),n)<1||(this.links[s]|=1<<c)}}}map;radius;open=new Uint8Array(ki);links=new Uint8Array(ki);queue=new Int16Array(ki);openCell(t,e){const n=qh(t,e);if(this.open[n])return n;let s=n,r=1/0;const a=n%Nn,o=Math.floor(n/Nn);for(let c=Math.max(0,o-3);c<=Math.min(Nn-1,o+3);c++)for(let l=Math.max(0,a-3);l<=Math.min(Nn-1,a+3);l++){const h=c*Nn+l;if(!this.open[h])continue;const f=Hi(h)-t,u=Gi(h)-e;f*f+u*u<r&&(s=h,r=f*f+u*u)}return s}field(t,e,n){n.fill(-1);const s=this.openCell(t,e),r=this.queue;n[s]=0,r[0]=s;let a=1;for(let o=0;o<a;o++){const c=r[o],l=this.links[c];for(let h=0;h<4;h++){if(!(l&1<<h))continue;const f=c+E0[h];n[f]===-1&&(n[f]=n[c]+1,r[a++]=f)}}}downhill(t,e){const n=this.links[t];let s=t;for(let r=0;r<4;r++){if(!(n&1<<r))continue;const a=t+E0[r];e[a]>=0&&(e[s]<0||e[a]<e[s])&&(s=a)}return s}waypoint(t,e,n,s,r=rb){const a=this.openCell(t,e);if(n[a]<=0)return!1;let o=a,c=this.downhill(a,n);for(let l=0;l<r;l++){const h=this.downhill(o,n);if(h===o)break;const f=this.radius*sb;if(zr(this.map,t,e,Hi(h),Gi(h),f)<1)break;c=h,o=h}return s.x=Hi(c),s.z=Gi(c),!0}}const ig=400,A0=new Int16Array(ig),Rc=new Int16Array(ki),lh=192,Uo=new Float32Array(lh*2),w0={x:0,z:0};function sg(i,t,e,n,s,r,a,o){let c=t.openCell(n,s),l=n,h=s;o[0]=n,o[1]=s;let f=1;for(let u=0;u<lh-2;u++){const d=t.downhill(c,e);if(d===c||e[d]===0)break;c=d;let p=Hi(c),_=Gi(c);const x=t.downhill(c,e),m=Hi(x)-l,v=Gi(x)-h,E=Math.hypot(m,v);E>0&&(ng(i,p,_,m/E,v/E,w0),p=w0.x,_=w0.z),o[f*2]=p,o[f*2+1]=_,f++,l=p,h=_}o[f*2]=r,o[f*2+1]=a,f++;for(let u=1;u<f-1;u++)o[u*2]=(o[u*2-2]+o[u*2]*2+o[u*2+2])/4,o[u*2+1]=(o[u*2-1]+o[u*2+1]*2+o[u*2+3])/4;return f}function ob(i,t,e,n){for(let s=1;s<e;s++){const r=Uo[s*2-2],a=Uo[s*2-1],o=Uo[s*2]-r,c=Uo[s*2+1]-a,l=Math.ceil(Math.hypot(o,c))||1;for(let h=0;h<=l;h++){const f=r+o*h/l,u=a+c*h/l;for(let d=0;d<4;d++){const p=f+(d===0?n:d===1?-n:0),_=u+(d===2?n:d===3?-n:0);Os(i,t,p,_)&&(t=(t|fh(i,p,_)&-fh(i,p,_))>>>0)}}}return t}const hh=(i,t,e)=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3];function fh(i,t,e){let n=0;for(let s=0;s<i.roads.length&&s<32;s++)hh(i.roads[s],t,e)&&(n|=1<<s);return n>>>0}function Op(i,t,e,n,s,r){if(!i.roads.length||i.roads.length>32)return oi;t.field(s,r,Rc);let a=t.openCell(e,n);if(Rc[a]<0)return oi;let o=0;for(;o<ig;){A0[o++]=a;const l=t.downhill(a,Rc);if(l===a)break;a=l}let c=fh(i,e,n)|fh(i,s,r);for(let l=0;l<o;){let h=-1,f=l;for(let u=0;u<i.roads.length;u++){let d=l;for(;d<o&&hh(i.roads[u],Hi(A0[d]),Gi(A0[d]));)d++;(d>f||d===f&&d>l&&c&1<<u)&&(f=d,h=u)}if(h<0){l++;continue}c|=1<<h,l=f}return ob(i,c>>>0,sg(i,t,Rc,e,n,s,r,Uo),t.radius)}function Os(i,t,e,n){let s=!1;for(let a=0;a<i.roads.length;a++)if(hh(i.roads[a],e,n)){if(t&1<<a)return!1;s=!0}if(!s)return!1;const r=i.street.gullies;for(let a=0;a<r.length;a++)if(hh(r[a],e,n))return!1;return!0}function Lc(i,t,e,n,s){return Os(i,t,e+s,n)||Os(i,t,e-s,n)||Os(i,t,e,n+s)||Os(i,t,e,n-s)}function rg(i,t,e,n,s,r){if(n===oi||i.deck||i.air>0||!e.roads.length||!Lc(e,n,i.x,i.z,t)||Lc(e,n,s,r,t))return 0;Lc(e,n,i.x,r,t)?Lc(e,n,s,i.z,t)?(i.x=s,i.z=r):i.x=s:i.z=r;const a=Math.abs(i.speed);return i.knockX=i.knockZ=0,i.speed*=.6,a}function cb(i,t,e){if(t!==oi)for(let n=0;n<i.roads.length;n++){if(!(t&1<<n))continue;const[s,r,a,o]=i.roads[n];for(let c=s+1;c<a;c+=2)Os(i,t,c,r-.5)&&e(c,r,0),Os(i,t,c,o+.5)&&e(c,o,0);for(let c=r+1;c<o;c+=2)Os(i,t,s-.5,c)&&e(s,c,Math.PI/2),Os(i,t,a+.5,c)&&e(a,c,Math.PI/2)}}class lb{constructor(t,e){this.map=t,this.nav=e,this.reset()}map;nav;x=0;z=0;rotation=0;target=null;ticks=0;heading=1;route=new Int16Array(ki);routeCell=-1;aim={x:0,z:0};reset(){const{axis:t,lane:e,from:n}=this.map.street.rto;this.x=t==="x"?n:e,this.z=t==="x"?e:n,this.target=null,this.routeCell=-1}step(t,e,n){let s=this.target;if(s?.towed){this.drag(s);return}if((!s||!s.towable)&&(s=this.pick(t)),this.target=s,!s)return this.patrol();this.drive(s.x,s.z,Lp),!(Math.hypot(s.x-this.x,s.z-this.z)>qS||s.freeze<=0)&&(s.towed=!0,s.towable=!1,this.ticks=YS,n(s),e(z.TOWED,s.id,s.x,s.z))}pick(t){let e=null,n=1/0;for(let s=0;s<t.length;s++){const r=t[s];if(!r.towable||r.towed||r.deck)continue;const a=Math.hypot(r.x-this.x,r.z-this.z);a<n&&(n=a,e=r)}return e}drag(t){const e=this.map.spawns[t.id];this.drive(e.x,e.z,Lp*.8);const n=Math.hypot(e.x-this.x,e.z-this.z)<2||--this.ticks<=0;t.x=n?e.x:this.x-Math.sin(this.rotation)*3,t.z=n?e.z:this.z-Math.cos(this.rotation)*3,t.rotation=n?(e.rotation+Math.PI*2)%(Math.PI*2):this.rotation,t.speed=0,t.deck=!1,t.y=0,t.knockX=0,t.knockZ=0,t.freeze=n?0:.5,n&&(t.towed=!1,this.target=null)}patrol(){const{axis:t,lane:e,from:n,to:s}=this.map.street.rto,r=this.heading>0?s:n,a=t==="x"?r:e,o=t==="x"?e:r;this.drive(a,o,KS),Math.hypot(a-this.x,o-this.z)<3&&(this.heading=-this.heading)}drive(t,e,n){if(this.aim.x=t,this.aim.z=e,zr(this.map,this.x,this.z,t,e,1)<1){const c=qh(t,e);c!==this.routeCell&&(this.routeCell=c,this.nav.field(t,e,this.route)),this.nav.waypoint(this.x,this.z,this.route,this.aim)}const s=this.aim.x-this.x,r=this.aim.z-this.z,a=Math.hypot(s,r);if(a<.1)return;const o=Math.min(a,n*xe);this.x+=s/a*o,this.z+=r/a*o,this.rotation=(Math.atan2(s,r)+Math.PI*2)%(Math.PI*2)}}function Bf(i,t=0){const e=Ws(i,t);return{id:i,vehicleClass:e,spec:Fu(e,t),name:"",squad:0,reserved:0,reservedTicks:0,plank:!1,run:0,crown:!1,grumbleTicks:0,tapriTicks:0,tapriCooldown:0,draftCharge:0,raidTicks:0,seriesWins:0,seriesScore:0,air:0,draft:0,wading:!1,deck:!1,y:0,helmet:!1,misal:0,pass:!1,cctvTicks:0,bumpTicks:0,escortTicks:0,towable:!1,towed:!1,atPump:!1,snacks:0,nearMask:0,touchMask:0,nearCooldown:0,sonicCooldown:0,rematchVote:!1,startSpeed:0,teaseCooldown:0,routeMask:oi,routeKey:0,routeDrop:0,nakaCooldown:0,nakaHeld:!1,nakaQueued:!1,isBot:!0,benched:!1,input:Vh(),lastSeq:-1,pickupTarget:-1,pickupTicks:0,graceTicks:0,x:0,z:0,rotation:0,speed:0,knockX:0,knockZ:0,boost:1,boostCooldown:0,turbo:0,slow:0,stun:0,chai:0,flat:0,freeze:0,boosting:!1,loaded:!1,cargo:0,wet:!1,slipX:0,slipZ:0,startX:0,startZ:0,contactAuto:-1,contactSpeed:0,hitBy:-1,whistleTicks:0,chappalCooldown:0,chappalHeld:!1,throwQueued:!1,streak:0,boostHeld:!1,honkQueued:!1,shieldTicks:0,signalZone:-1,skin:0,plate:"",sticker:0,taunt:0,tauntTicks:0,tauntCooldown:0,tauntQueued:0,recoilTicks:0,stuckTicks:0,reverseTicks:0,anchorX:0,anchorZ:0,anchorTicks:0,carefulTicks:0,patrolIndex:i,route:new Int16Array(ki),routeCell:-1}}function ag(i){i.boost=1,i.boostCooldown=0,i.turbo=0,i.slow=0,i.stun=0,i.chappalCooldown=0,i.throwQueued=!1,i.streak=0,i.plank=!1,i.run=0,i.crown=!1,i.grumbleTicks=0,i.tapriTicks=0,i.tapriCooldown=0,i.draftCharge=0,i.raidTicks=0,i.air=0,i.draft=0,i.wading=!1,i.deck=!1,i.y=0,i.helmet=!1,i.misal=0,i.pass=!1,i.cctvTicks=0,i.bumpTicks=0,i.escortTicks=0,i.towable=!1,i.towed=!1,i.atPump=!1,i.nearMask=0,i.touchMask=0,i.nearCooldown=0,i.sonicCooldown=0,i.startSpeed=0,i.teaseCooldown=0,i.routeMask=oi,i.routeKey=0,i.nakaCooldown=0,i.nakaQueued=!1,i.chai=0,i.flat=0,i.freeze=0,i.honkQueued=!1,i.shieldTicks=0,i.signalZone=-1,i.taunt=0,i.tauntTicks=0,i.tauntCooldown=0,i.tauntQueued=0,i.boosting=!1,i.cargo=0,i.slipX=0,i.slipZ=0,i.whistleTicks=0,i.graceTicks=0,i.pickupTarget=-1,i.pickupTicks=0,i.recoilTicks=0,i.stuckTicks=0,i.reverseTicks=0,i.anchorTicks=0,i.carefulTicks=0,i.routeCell=-1}function T0(i,t){i.isBot=t,i.lastSeq=-1,i.input.seqNumber=0,i.input.throttle=0,i.input.steer=0,i.input.boostPressed=!1,i.input.chappalPressed=!1,i.input.taunt=0,i.input.nakaPressed=!1,i.nakaHeld=!1,t&&(i.skin=0,i.plate="",i.sticker=0,i.name="",i.squad=0),i.chappalHeld=!1,i.boostHeld=!1,ag(i)}function cr(i,t,e,n){i.knockX+=t*n,i.knockZ+=e*n;const s=Math.hypot(i.knockX,i.knockZ);s>v0&&(i.knockX*=v0/s,i.knockZ*=v0/s)}function Ic(i,t,e){i.contactAuto>=0&&e<=i.contactSpeed||(i.contactAuto=t.id,i.contactSpeed=e)}function hb(i,t=!1){for(let e=0;e<i.length;e++){const n=i[e];for(let s=e+1;s<i.length;s++){const r=i[s];if(n.air>0||r.air>0||Math.abs(n.y-r.y)>2||!t&&n.vehicleClass===J.AUTO&&r.vehicleClass===J.AUTO)continue;const a=r.x-n.x,o=r.z-n.z,c=n.spec.radius+r.spec.radius,l=a*a+o*o;if(l>=c*c)continue;const h=Math.sqrt(l),f=h>1e-6?a/h:1,u=h>1e-6?o/h:0,d=c-h,p=r.spec.mass/(n.spec.mass+r.spec.mass);n.x-=f*d*p,n.z-=u*d*p,r.x+=f*d*(1-p),r.z+=u*d*(1-p);const _=Math.sin(n.rotation)*n.speed+n.knockX-Math.sin(r.rotation)*r.speed-r.knockX,x=Math.cos(n.rotation)*n.speed+n.knockZ-Math.cos(r.rotation)*r.speed-r.knockZ,m=_*f+x*u;if(t?(n.loaded&&Ic(n,r,m),r.loaded&&Ic(r,n,m)):n.vehicleClass!==r.vehicleClass&&(n.vehicleClass===J.BIKE?Ic(n,r,m):Ic(r,n,m)),m<=ZM)continue;const v=!t&&Bp(n,r),E=!t&&Bp(r,n);cr(r,f,u,m*gp*n.spec.knockback*(n.misal>0?Cp:1)*(E?mp:1)),cr(n,-f,-u,m*gp*r.spec.knockback*(r.misal>0?Cp:1)*(v?mp:1)),!(m<=jM)&&(v||(n.speed*=_p),E||(r.speed*=_p))}}}function Bp(i,t){return i.vehicleClass===J.BIKE&&t.vehicleClass===J.AUTO&&i.loaded&&!k1(i.startSpeed,i.spec.maxSpeed,!1,!t.isBot,i.isBot)}const Pc={...wn[J.AUTO],radius:nh,maxSpeed:tb};class fb{constructor(t){this.map=t,this.nav=new Zu(t,wn[J.AUTO].radius),this.list=Array.from({length:Da},(e,n)=>{const s=t.drops[n%t.drops.length];return{...Bf(0),x:s.x,z:s.z,homeX:s.x,homeZ:s.z}})}map;list;nav;route=new Int16Array(Bf(0).route.length);aim={x:0,z:0};get states(){return this.list}spawn(){for(const t of this.list)t.x=t.homeX,t.z=t.homeZ,t.speed=t.knockX=t.knockZ=0}step(t,e,n){for(let s=0;s<this.list.length;s++){const r=this.list[s];this.drive(r,s,t,e);for(let a=0;a<e.length;a++){const o=e[a];if(o.air>0||o.deck)continue;const c=o.x-r.x,l=o.z-r.z,h=o.spec.radius+nh;if(c*c+l*l>=h*h)continue;const f=Math.hypot(c,l)||1;Xh(o,o.spec.radius,r.x,r.z,nh,.5),cr(o,c/f,l/f,eb),o.loaded&&o.graceTicks===0&&n(o,r.x,r.z)}}}drive(t,e,n,s){const r=n*.05+e*Math.PI;let a=t.homeX+Math.sin(r)*Dp,o=t.homeZ+Math.cos(r)*Dp;for(let u=0;u<s.length;u++){const d=s[u];if(!(!d.loaded||Math.hypot(d.x-t.homeX,d.z-t.homeZ)>nb)){a=d.x,o=d.z;break}}this.aim.x=a,this.aim.z=o,zr(this.map,t.x,t.z,a,o,Pc.radius*.6)<1&&(this.nav.field(a,o,this.route),this.nav.waypoint(t.x,t.z,this.route,this.aim));const c=Math.atan2(this.aim.x-t.x,this.aim.z-t.z)-t.rotation,l=Math.atan2(Math.sin(c),Math.cos(c)),h=t.x,f=t.z;Zo(t,Pc,Math.max(.3,1-Math.abs(l)*.6),-l*2,!1,xe),jo(t,Pc.radius,this.map,h,f),$o(t,Pc,h,f,xe,this.map.half)}}const ub=1.5;class db{constructor(t,e=0){this.map=t,this.mods=e}map;mods;list=Array.from({length:Br},()=>({owner:Fi,x:0,z:0,rotation:0,travelled:0,spicy:!1,y:0}));busRect=[0,0,0,0];reset(){for(let t=0;t<this.list.length;t++)this.list[t].owner=Fi}throwFrom(t){let e=this.list[0];for(let n=0;n<this.list.length;n++){const s=this.list[n];if(s.owner===Fi){e=s;break}s.travelled>e.travelled&&(e=s)}e.owner=t.id,e.x=t.x,e.z=t.z,e.rotation=t.rotation,e.travelled=0,e.spicy=t.misal>0,e.y=t.y}step(t,e,n){n&&(this.busRect[0]=n.x-n.halfX,this.busRect[1]=n.z-n.halfZ,this.busRect[2]=n.x+n.halfX,this.busRect[3]=n.z+n.halfZ);for(let s=0;s<this.list.length;s++){const r=this.list[s];if(r.owner===Fi)continue;const a=Nl*(r.spicy?ub:1),o=Math.min(a*xe,If-r.travelled),c=r.x+Math.sin(r.rotation)*o,l=r.z+Math.cos(r.rotation)*o;let h=this.wallEntry(r.x,r.z,c,l);for(let d=0;r.y<2&&d<this.map.rampWalls.length;d++)h=Math.min(h,Us(r.x,r.z,c,l,this.map.rampWalls[d],0));n&&(h=Math.min(h,Us(r.x,r.z,c,l,this.busRect,0)));let f=h,u=null;for(let d=0;d<t.length;d++){const p=t[d];if(p.air>0||Math.abs(p.y-r.y)>2||ko(r.owner,p.id,this.mods))continue;const _=p.spec.radius+R2,x=p.x-r.x,m=p.z-r.z,v=x*x+m*m<=_*_?0:oh(r.x,r.z,c,l,p.x,p.z,_);v<1&&v<=f&&(f=v,u=p)}if(u){const d=r.owner;r.owner=Fi,e(d,u,r.rotation,r.travelled+o*f,r.spicy);continue}r.x=c,r.z=l,r.travelled+=o,(h<1||r.travelled>=If-1e-6)&&(r.owner=Fi)}}wallEntry(t,e,n,s){let r=1;for(let a=0;a<this.map.buildings.length;a++)r=Math.min(r,Us(t,e,n,s,this.map.buildings[a],0));for(let a=0;a<this.map.pillars.length;a++){const o=this.map.pillars[a];r=Math.min(r,oh(t,e,n,s,o.x,o.z,ii))}return r}}const hr={GREEN:0,YELLOW:1,RED:2},pb=240,zp=120,xb=160,uh=14,mb=.65;function dh(i,t){const e=(i+t*zp)%pb;return e<zp?hr.GREEN:e<xb?hr.YELLOW:hr.RED}const Fp=1400,y0=9,kp=4.5,Hp=1.35,gb=200,Fr=()=>({x:0,z:0,vx:0,vz:0,halfX:0,halfZ:0});function fc(i,t,e){const{axis:n,lane:s,from:r,to:a}=i.bus,c=(t+Fp-gb)%Fp*xe*y0;if(!i.hazards||c>Math.abs(a-r))return!1;const l=Math.sign(a-r),h=r+l*c,f=n==="x";return e.x=f?h:s,e.z=f?s:h,e.vx=f?l*y0:0,e.vz=f?0:l*y0,e.halfX=f?kp:Hp,e.halfZ=f?Hp:kp,!0}class _b{constructor(t,e,n=0){this.map=t,this.random=e,this.shutters=(n&Ce.SHUTTERS)!==0,this.reset()}map;random;flags=0;suvTimer=0;plankTimer=0;misalTimer=0;essayTimer=0;helmetTimers=[0,0];patrolling=!1;convoying=!1;jeep=Ua();convoy=Ua();scooter=Ua();asideTicks=[0,0,0];busRect=[0,0,0,0];ebus=0;push=0;ebusBox=Fr();shutters;reset(){this.flags=this.shutters?he.SHUTTERS:0,this.suvTimer=this.suvGap(),this.plankTimer=bp,this.misalTimer=Rp/2,this.essayTimer=zS,this.helmetTimers[0]=this.helmetTimers[1]=1,this.asideTicks.fill(0),this.push=0}honk(t,e,n){if(this.shutters||t.deck)return;const s=Math.sin(t.rotation),r=Math.cos(t.rotation);for(let a=0;a<Nr;a++){if(!Ku(this.map,e,a,this.scooter))continue;const o=this.scooter.x-t.x,c=this.scooter.z-t.z;o*o+c*c>Tp*Tp||o*s+c*r<=0||(this.asideTicks[a]===0&&n(z.LANE_CLEAR,t.id,this.scooter.x,this.scooter.z),this.asideTicks[a]=LS,this.flags|=he.ASIDE<<a)}}collide(t,e){const n=this.flags&he.EBUS;n&&X1(this.map,this.ebus,S0+this.push,this.ebusBox);const{from:s,to:r}=this.map.street.ebus,a=Math.sign(r-s);for(let o=0;o<t.length;o++){const c=t[o];if(c.deck||(Y1(c,c.spec.radius,this.map,e,this.flags),!n))continue;const l=(this.map.street.ebus.axis==="x"?c.x-this.ebusBox.x:c.z-this.ebusBox.z)*a,h=(this.map.street.ebus.axis==="x"?Math.sin(c.rotation):Math.cos(c.rotation))*a*c.speed;sh(c,c.spec.radius,this.ebusBox)>0&&c.vehicleClass===J.AUTO&&l<0&&h>0&&(this.push=XS-S0)}}step(t,e,n,s,r){this.schedule(t,e,r);for(let c=0;c<Nr;c++)this.asideTicks[c]>0&&--this.asideTicks[c]===0&&(this.flags&=~(he.ASIDE<<c));this.roll(t);const a=Jo(this.map,t,this.jeep),o=Xu(this.map,t,this.convoy);o&&!this.convoying&&r(z.CONVOY,0,this.convoy.x,this.convoy.z),this.convoying=o;for(let c=0;c<n.length;c++){const l=n[c];if(l.deck){l.raidTicks=l.draftCharge=l.tapriTicks=0;continue}this.shutters||this.pitStop(l,r),this.crates(l,r),this.pumps(l,r),this.slipstream(l,n,s,r),l.escortTicks>0&&l.escortTicks--,o&&this.escort(l,r),a?this.raid(l,s,r):l.raidTicks=0}}suvGap(){return Sp+Math.floor(this.random()*Sp)}schedule(t,e,n){const{jcb:s,suv:r}=this.map.street;this.map.hazards&&!(this.flags&he.JCB)&&e>=hS&&(this.flags|=he.JCB,n(z.JCB,0,s.x,s.z)),this.map.hazards&&--this.suvTimer<=0&&(this.flags&he.SUV?(this.flags&=-7,this.suvTimer=this.suvGap()):(this.flags|=he.SUV|he.CLOUT,this.suvTimer=fS,n(z.SUV,0,r.x,r.z))),this.plankTimer>0&&--this.plankTimer===0&&(this.flags|=he.PLANK),this.misalTimer>0&&--this.misalTimer===0&&(this.flags|=he.MISAL),this.essayTimer>0&&--this.essayTimer===0&&(this.flags|=he.ESSAY);for(let o=0;o<2;o++)this.helmetTimers[o]>0&&--this.helmetTimers[o]===0&&(this.flags|=he.HELMET_A<<o);const a=Jo(this.map,t,this.jeep);a&&!this.patrolling&&n(z.RTO_PATROL,0,this.jeep.x,this.jeep.z),this.patrolling=a}roll(t){const{from:e,to:n}=this.map.street.ebus,s=Math.sign(n-e);this.map.hazards&&t%VS===WS&&(this.flags|=he.EBUS,this.ebus=e),this.flags&he.EBUS&&(this.ebus+=s*(S0+this.push)*xe,this.push=Math.max(0,this.push-4*xe),(this.ebus-n)*s>=0&&(this.flags&=-257))}pitStop(t,e){t.tapriCooldown>0&&t.tapriCooldown--;let n=!1;const{tapris:s}=this.map.street;for(let r=0;r<s.length&&Math.abs(t.speed)<1.5;r++){const a=t.x-s[r].x,o=t.z-s[r].z;n||=a*a+o*o<=Uf*Uf}t.tapriTicks=n?t.tapriTicks+1:0,!(t.tapriTicks<mS||t.tapriCooldown>0)&&(t.tapriCooldown=gS,t.flat=0,t.chappalCooldown=0,t.boost=za,t.boostCooldown=0,e(z.TAPRI,t.id,t.x,t.z))}crates(t,e){if(t.air>0)return;const n=(l,h)=>(t.x-l)**2+(t.z-h)**2<=(t.spec.radius+SM)**2,{plank:s,suv:r}=this.map.street;if(this.flags&he.PLANK&&t.vehicleClass===J.BIKE&&!t.plank&&n(s.x,s.z)&&(this.flags&=-9,this.plankTimer=bp,t.plank=!0,e(z.PLANK,t.id,s.x,s.z)),this.flags&he.CLOUT){const l=K1(this.map.street);n(l.x,l.z)&&(this.flags&=-5,t.turbo=uS,t.boost=za,e(z.CLOUT,t.id,r.x,r.z))}const{misal:a,essay:o,helmets:c}=this.map.street;if(this.flags&he.MISAL&&n(a.x,a.z)&&(this.flags&=-17,this.misalTimer=Rp,t.misal=BS,e(z.MISAL,t.id,a.x,a.z)),this.flags&he.ESSAY&&!t.pass&&n(o.x,o.z)&&(this.flags&=-33,this.essayTimer=FS,t.pass=!0,e(z.ESSAY,t.id,o.x,o.z)),!(t.vehicleClass!==J.BIKE||t.helmet))for(let l=0;l<c.length;l++){const h=he.HELMET_A<<l;if(!(!(this.flags&h)||!n(c[l].x,c[l].z))){this.flags&=~h,this.helmetTimers[l]=OS,t.helmet=!0,e(z.HELMET,t.id,c[l].x,c[l].z);return}}}pumps(t,e){let n=!1;const{pumps:s}=this.map.street;for(let a=0;a<s.length;a++){const o=t.x-s[a].x,c=t.z-s[a].z;n||=t.air<=0&&o*o+c*c<=Nf*Nf}const r=n&&!t.atPump;if(t.atPump=n,!!n){if(t.vehicleClass===J.BIKE&&!og(t)){r&&e(z.NO_HELMET,t.id,t.x,t.z);return}t.boost>=1||(t.boost=Math.min(1,t.boost+US*xe),t.boostCooldown=Math.max(t.boostCooldown,xe*2))}}escort(t,e){C0(t,this.convoy.x,this.convoy.z,this.convoy.rotation,MM-6,3)&&(t.escortTicks===0&&e(z.ESCORT,t.id,t.x,t.z),t.escortTicks=20)}slipstream(t,e,n,s){if(t.vehicleClass!==J.BIKE||t.air>0||t.speed<4||t.draft>0){t.draftCharge=0;return}let r=!1;if(n){const a=Math.max(n.halfX,n.halfZ);r=C0(t,n.x,n.z,Math.atan2(n.vx,n.vz),a)}for(let a=0;a<e.length&&!r;a++){const o=e[a];o.vehicleClass!==J.AUTO||o.speed<4||(r=C0(t,o.x,o.z,o.rotation,o.spec.radius))}t.draftCharge=r?t.draftCharge+1:0,!(t.draftCharge<pS)&&(t.draftCharge=0,t.draft=xS,s(z.SLIPSTREAM,t.id,t.x,t.z))}raid(t,e,n){if(t.raidTicks<0){t.raidTicks++;return}const s=t.x-this.jeep.x,r=t.z-this.jeep.z,a=Math.hypot(s,r);let o=t.vehicleClass===J.BIKE&&t.loaded&&t.air<=0&&a<=V1;if(o){const c=Math.atan2(s,r)-this.jeep.rotation;o=Math.abs(Math.atan2(Math.sin(c),Math.cos(c)))<=Of&&zr(this.map,this.jeep.x,this.jeep.z,t.x,t.z,0)>=1}o&&e&&(this.busRect[0]=e.x-e.halfX,this.busRect[1]=e.z-e.halfZ,this.busRect[2]=e.x+e.halfX,this.busRect[3]=e.z+e.halfZ,o=Us(this.jeep.x,this.jeep.z,t.x,t.z,this.busRect,0)>=1),t.raidTicks=o?t.raidTicks+1:0,!(t.raidTicks<_S)&&(t.raidTicks=-100,t.freeze=vS,n(z.RAID,t.id,t.x,t.z))}}const og=i=>i.helmet||i.loaded&&i.cargo===si.IT_MANAGER;function C0(i,t,e,n,s,r=1.8){const a=i.x-t,o=i.z-e,c=a*Math.sin(n)+o*Math.cos(n),l=a*Math.cos(n)-o*Math.sin(n);return c<0&&c>=-(dS+s)&&Math.abs(l)<r}class vb{constructor(t){this.map=t,this.walkers=t.walks.map((e,n)=>({angry:!1,bumped:!1,bumpTicks:0,x:0,z:0,rotation:0,progress:n*.37%1,direction:1,angryTicks:0,calmTicks:0,restTicks:0})),this.moveWalkers()}map;walkers;pose=Fr();busActive=!1;get bus(){return this.busActive?this.pose:null}step(t,e,n){this.busActive=fc(this.map,t,this.pose);for(let s=0;s<e.length;s++){const r=e[s];if(r.honkQueued&&(r.honkQueued=!1,!r.deck))for(let a=0;a<this.walkers.length;a++){const o=this.walkers[a],c=o.x-r.x,l=o.z-r.z;o.calmTicks>0||c*c+l*l>jd*jd||(o.angryTicks=Ip,o.calmTicks=Ip+ZS,o.rotation=Math.atan2(-c,-l),n(z.HONKED,r.id,o.x,o.z))}}this.moveWalkers()}collide(t,e){for(let n=0;n<t.length;n++){const s=t[n];if(s.bumpTicks>0&&s.bumpTicks--,!s.deck){this.busActive&&sh(s,s.spec.radius,this.pose);for(let r=0;r<this.walkers.length;r++){const a=this.walkers[r];if(a.bumpTicks>0)continue;const o=Math.abs(s.speed);as(s,s.spec.radius,a.x,a.z,A1,.5)>0&&o>DS&&s.bumpTicks===0&&!s.towed&&this.bump(s,a,e)}}}}bump(t,e,n){if(e.bumpTicks=yp,e.angryTicks=0,e.direction=e.progress<.5?-1:1,t.bumpTicks=yp,t.pass){t.pass=!1,n(z.FREE_PASS,t.id,e.x,e.z,1);return}t.freeze=NS,t.speed=0,t.towable=!0,t.streak=0,t.run=0,t.crown=!1,n(z.PED_BUMP,t.id,e.x,e.z)}signals(t,e,n){const s=this.map.signals;for(let r=0;r<e.length;r++){const a=e[r];a.cctvTicks>0&&a.cctvTicks--;let o=-1;for(let l=0;!a.deck&&l<s.length;l++){const h=a.x-s[l].x,f=a.z-s[l].z;h*h+f*f<=uh*uh&&(o=l)}const c=o>=0&&o!==a.signalZone&&!a.towed;if(a.signalZone=o,!!c){if(dh(t,o)===hr.RED&&a.escortTicks===0&&Math.abs(a.speed)>a.spec.maxSpeed*mb){if(this.excused(a,n))continue;a.freeze=w2,a.speed=0,a.knockX=0,a.knockZ=0,a.towable=!0,n(z.CHALLAN,a.id,a.x,a.z)}else if(a.vehicleClass===J.BIKE&&a.cctvTicks===0&&Math.abs(a.speed)>GS&&(a.plank||!og(a))){if(a.cctvTicks=HS,this.excused(a,n))continue;a.slow=kS,n(z.CCTV,a.id,a.x,a.z)}}}}excused(t,e){return t.pass?(t.pass=!1,e(z.FREE_PASS,t.id,t.x,t.z),!0):!1}moveWalkers(){for(let t=0;t<this.walkers.length;t++){const e=this.walkers[t],{from:n,to:s}=this.map.walks[t],r=s.x-n.x,a=s.z-n.z;if(e.calmTicks>0&&e.calmTicks--,e.angry=e.angryTicks>0,e.bumped=e.bumpTicks>0,e.bumped)e.bumpTicks--,e.progress=Math.max(0,Math.min(1,e.progress+e.direction/(1/xe))),e.rotation=(e.rotation+Math.PI*4*xe)%(Math.PI*2),e.bumpTicks===0&&(e.direction=e.direction===1?-1:1);else if(e.angry)e.angryTicks--;else if(e.restTicks>0)e.restTicks--;else{const o=PS*xe/Math.hypot(r,a);e.progress+=o*e.direction,e.rotation=Math.atan2(r*e.direction,a*e.direction),(e.progress>=1||e.progress<=0)&&(e.progress=Math.max(0,Math.min(1,e.progress)),e.direction=e.direction===1?-1:1,e.restTicks=jS)}e.x=n.x+r*e.progress,e.z=n.z+a*e.progress}}}const Mb=10,Sb=8;class bb{constructor(t,e){this.map=t,this.nav=e}map;nav;x=0;z=0;rotation=0;ticks=0;field=new Int16Array(ki);centre={x:0,z:0};deploy(t,e){this.nav.field(e.x,e.z,this.field);let n=this.nav.openCell(t.x,t.z),s=t.x,r=t.z,a=s,o=r,c=0;for(;c<Kd;){const u=this.nav.downhill(n,this.field);if(u===n||this.field[u]===0)break;n=u,c+=Math.hypot(Hi(n)-s,Gi(n)-r),s=Hi(n),r=Gi(n),c<=Kd-Sb&&(a=s,o=r)}const l=Math.hypot(s-a,r-o);if(c<Mb||l===0)return!1;const h=(s-a)/l,f=(r-o)/l;return ng(this.map,s,r,h,f,this.centre),this.x=this.centre.x,this.z=this.centre.z,this.rotation=(Math.atan2(h,f)+Math.PI*2)%(Math.PI*2),this.ticks=Math.round(l2/xe),!0}step(){this.ticks>0&&this.ticks--}reset(){this.ticks=0}collide(t,e){return t.deck?0:q1(t,e,this)}}const cg=i=>x2+m2*i*xe,Gp=.2,Eb=.2,lg=i=>Math.round(i.rating*10);class Ab{constructor(t,e,n=!1,s=[]){this.map=t,this.random=e,this.derby=n,this.bikes=s,this.list=Array.from({length:ke},(r,a)=>({index:a,state:Zt.HIDDEN,carrier:null,x:0,z:0,timer:0,progress:0,kind:si.COMMUTER,mood:Ep,grumpy:!1,ride:0,calm:0,owner:Yi,drop:Ia,rating:Xd})),this.reset()}map;random;derby;bikes;list;reset(){for(let t=0;t<this.list.length;t++){const e=this.list[t];e.state=Zt.HIDDEN,e.carrier=null,e.owner=Yi}if(this.derby)return this.spawn(this.list[0]);for(let t=0;t<this.bikes.length;t++)this.book(this.list[this.bikes[t]],this.bikes[t])}carriedBy(t){for(let e=0;e<this.list.length;e++)if(this.list[e].carrier===t)return this.list[e];return null}release(t){for(let e=this.carriedBy(t);e;e=this.carriedBy(t))e.carrier=null,e.state=Zt.WAITING,e.progress=0;t.loaded=!1,t.pickupTarget=-1}strand(t){for(let e=this.carriedBy(t);e;e=this.carriedBy(t))e.carrier=null,e.state=Zt.WAITING,e.progress=0,e.timer=YM,e.x=t.x,e.z=t.z;t.loaded=!1,t.pickupTarget=-1,t.pickupTicks=0}countBy(t){let e=0;for(let n=0;n<this.list.length;n++)this.list[n].carrier===t&&e++;return e}grumpyAboard(t){return this.carriedBy(t)?.grumpy??!1}bump(t){let e=!1;for(let n=0;n<this.list.length;n++){const s=this.list[n];s.carrier===t&&(e=!0,s.mood=Math.max(0,s.mood-SS),s.grumpy||=s.mood<bS,s.calm=0)}return e&&this.penalise(t,TS),e}penalise(t,e){for(let n=0;n<this.list.length;n++){const s=this.list[n];s.carrier===t&&(s.rating=Math.max(wp,s.rating-e))}}scatter(t,e,n){const s=t.carrier;if(!s)return;s.loaded=!1,t.carrier=null,t.state=Zt.WAITING,t.progress=0,t.timer=lS;const r=s.x+e*Mp,a=s.z+n*Mp,o=Math.min(1,zr(this.map,s.x,s.z,r,a,.6))*.95;t.x=s.x+(r-s.x)*o,t.z=s.z+(a-s.z)*o}step(t,e,n){this.stepPlanks(t),this.stepPickups(t,e);for(let s=0;s<this.list.length;s++){const r=this.list[s];if(r.state===Zt.CARRIED){const a=r.carrier;if(r.x=a.x,r.z=a.z,r.ride++,r.mood=Math.min(100,r.mood+MS),r.rating=Math.max(wp,r.rating-xe/c2),a.air>0||!this.atDrop(r,a.x,a.z)||r.grumpy&&(r.calm=Math.abs(a.speed)<2?r.calm+1:0,r.calm<ES))continue;this.dropOff(a,e,n)}else r.state===Zt.WAITING?r.timer>0&&r.timer--:r.state===Zt.DROPPED&&--r.timer<=0&&this.rebook(r,t)}}dropOff(t,e,n){let s=0,r=0,a=!1,o=!1;for(let c=0;c<this.list.length;c++){const l=this.list[c];l.carrier!==t||!this.atDrop(l,t.x,t.z)||(s++,r+=k2[l.kind],a||=!this.derby&&cg(l.ride)>=g2,o||=!this.derby&&lg(l)>=S1*10,l.carrier=null,l.state=Zt.DROPPED,l.timer=KM,e(z.DELIVERY,t.id,t.x,t.z,l.kind))}t.loaded=this.countBy(t)>0,n(t,r,a,s>1,o)}stepPlanks(t){if(!this.derby)for(let e=0;e<this.bikes.length;e++){const n=this.bikes[e],s=this.list[n^1];t[n].plank?s.state===Zt.HIDDEN&&this.book(s,n):s.state===Zt.WAITING&&(s.state=Zt.HIDDEN)}}rebook(t,e){const{owner:n}=t;if(this.derby)return this.spawn(t);if(t.index===n||e[n].plank)return this.book(t,n);t.state=Zt.HIDDEN}book(t,e){this.spawn(t),t.owner=e;const n=this.list[e];t.drop=t!==n&&(n.state===Zt.WAITING||n.state===Zt.CARRIED)?n.drop:this.pickDrop(t.x,t.z)}pickDrop(t,e){const{drops:n}=this.map;let s=0,r=1/0;for(let a=0;a<n.length;a++){const o=Math.hypot(n[a].x-t,n[a].z-e),c=o<wS?1e4-o:o;c<r&&(r=c,s=a)}return s}stepPickups(t,e){for(let n=0;n<this.list.length;n++)this.list[n].progress=0;for(let n=0;n<t.length;n++){const s=t[n],r=s.loaded&&(!s.plank||this.countBy(s)>1);if(!this.derby&&s.vehicleClass!==J.BIKE||r||s.air>0)continue;const a=this.waitingNear(s);if(!a){s.pickupTarget=-1,s.pickupTicks=0;continue}if(s.pickupTarget!==a.index&&(s.pickupTicks=0),s.pickupTarget=a.index,s.pickupTicks++,s.pickupTicks<xp){a.progress=Math.max(a.progress,s.pickupTicks/xp);continue}a.state=Zt.CARRIED,a.carrier=s,a.progress=0,a.mood=Ep,a.grumpy=!1,a.ride=0,a.calm=0,a.rating=Xd,s.loaded=!0,s.graceTicks=eg,s.pickupTarget=-1,s.pickupTicks=0,e(z.PICKUP,s.id,a.x,a.z,a.kind)}}waitingNear(t){let e=null,n=Ql*Ql;for(let s=0;s<this.list.length;s++){const r=this.list[s];if(r.state!==Zt.WAITING||r.timer>0||r.owner!==Yi&&r.owner!==t.id)continue;const a=r.x-t.x,o=r.z-t.z,c=a*a+o*o;c<=n&&(e=r,n=c)}return e}atDrop(t,e,n){for(let s=0;s<this.map.drops.length;s++){if(t.drop!==Ia&&t.drop!==s)continue;const r=this.map.drops[s],a=e-r.x,o=n-r.z;if(a*a+o*o<=Dr*Dr)return!0}return!1}occupied(t,e,n){for(let s=0;s<this.list.length;s++){const r=this.list[s];if(!(r===n||r.state!==Zt.WAITING)&&r.x===t&&r.z===e)return!0}return!1}spawn(t){const{pickups:e}=this.map;let n=Math.floor(this.random()*e.length);for(let a=0;a<e.length;a++){const o=e[n%e.length];if(!this.occupied(o.x,o.z,t))break;n++}const s=e[n%e.length],r=this.random();t.kind=this.derby||r<Gp?si.IT_MANAGER:r<Gp+Eb?si.TOURIST:si.COMMUTER,t.state=Zt.WAITING,t.carrier=null,t.x=s.x,t.z=s.z,t.progress=0,t.timer=0}}const R0=Ns-1;function Vp(i,t){i.vehicleClass===J.BIKE&&(t&1)===0&&(i.hitBy=t)}class wb{constructor(t,e=0){this.map=t,this.mods=e}map;mods;respawn=Dl.map(()=>0);traps=Array.from({length:oc},()=>({owner:th,x:0,z:0,rotation:0,ticks:0}));barricades=Array.from({length:Hh},()=>({owner:Ns,x:0,z:0,rotation:0,ticks:0}));reset(){this.respawn.fill(0);for(let t=0;t<this.barricades.length;t++)this.remove(this.barricades[t]);for(let t=0;t<this.traps.length;t++)this.remove(this.traps[t])}get availableMask(){let t=0;for(let e=0;e<this.respawn.length;e++)this.respawn[e]===0&&(t|=1<<e);return t}disown(t){for(let e=0;e<this.barricades.length;e++){const n=this.barricades[e];n.owner===t&&(n.owner=R0)}for(let e=0;e<this.traps.length;e++){const n=this.traps[e];n.owner===t&&(n.owner=R0)}}collide(t){for(let e=0;e<this.barricades.length;e++){const n=this.barricades[e];if(n.owner!==Ns)for(let s=0;s<t.length;s++){const r=t[s];if(r.deck||ko(n.owner,r.id,this.mods))continue;G1(r,r.spec.radius,n,r.startX,r.startZ)>0&&n.owner!==R0&&Vp(r,n.owner)}}}step(t,e){for(let n=0;n<this.barricades.length;n++){const s=this.barricades[n];s.owner!==Ns&&--s.ticks<=0&&this.remove(s)}this.stepTraps(t,e);for(let n=0;n<Dl.length;n++){if(this.respawn[n]>0){this.respawn[n]--;continue}const s=this.map.crates[n];for(let r=0;r<t.length;r++){const a=t[r],o=a.x-s.x,c=a.z-s.z,l=a.spec.radius+I2;if(!(a.deck||o*o+c*c>l*l)){this.apply(Dl[n].type,a,t),this.respawn[n]=$M;break}}}}apply(t,e,n){if(t===un.METER)e.boost=1,e.boostCooldown=0,e.turbo=P2,e.slow=0;else if(t===un.BARRICADE)this.place(this.barricades,e,JM);else if(t===un.PATI)this.place(this.traps,e,$S);else if(t===un.CHAPPAL)e.chappalCooldown=0;else if(t===un.CHAI)e.boost=1,e.boostCooldown=0,e.chai=S2,e.slow=0;else if(t===un.VADA)e.shieldTicks=A2*v1;else{e.whistleTicks=tS;for(let s=0;s<n.length;s++){const r=n[s];if(ko(e.id,r.id,this.mods))continue;const a=r.x-e.x,o=r.z-e.z;a*a+o*o>Pf*Pf||(r.slow=D2,Vp(r,e.id))}}}stepTraps(t,e){for(let n=0;n<this.traps.length;n++){const s=this.traps[n];if(s.owner!==th){if(--s.ticks<=0){this.remove(s);continue}for(let r=0;r<t.length;r++){const a=t[r];if(a.deck||ko(s.owner,a.id,this.mods))continue;const o=a.x-s.x,c=a.z-s.z,l=a.spec.radius+E2;if(!(o*o+c*c>l*l)){a.flat=b2,e(z.FLAT,a.id,s.x,s.z),this.remove(s);break}}}}}place(t,e,n){let s=t[0];for(let c=1;c<t.length;c++)t[c].ticks<s.ticks&&(s=t[c]);const r=e.spec.radius+QM,a=this.map.half-1,o=this.map.half-1;s.owner=e.id,s.rotation=e.rotation,s.x=Math.max(-a,Math.min(a,e.x-Math.sin(e.rotation)*r)),s.z=Math.max(-o,Math.min(o,e.z-Math.cos(e.rotation)*r)),s.ticks=n}remove(t){t.owner=Ns,t.ticks=0}}const Wp=new Map;function Xp(i,t){const e=`${i.name}:${t}`;let n=Wp.get(e);return n||(n=new Zu(i,wn[t].radius),Wp.set(e,n)),n}const L0=E1/xe,Tb=3,yb=h2/xe,Cb=.05,I0=(i,t)=>k1(i.startSpeed,i.spec.maxSpeed,i.stun>0,t!==null&&!t.isBot,i.isBot);function Rb(i,t){i.ackSeq=t.input.seqNumber,i.selfSpeed=t.speed,i.selfKnockX=t.knockX,i.selfKnockZ=t.knockZ,i.selfBoost=t.boost,i.selfBoostCooldown=t.boostCooldown,i.selfTurbo=t.turbo,i.selfSlow=t.slow,i.selfStun=t.stun,i.selfChappal=t.chappalCooldown,i.selfChai=t.chai,i.selfFlat=t.flat,i.selfFreeze=t.freeze,i.selfSlipX=t.slipX,i.selfSlipZ=t.slipZ,i.selfAir=t.air,i.selfDraft=t.draft,i.selfSnacks=t.snacks,i.selfNaka=t.nakaCooldown*xe,i.selfRoute=t.routeMask}class Lb{constructor(t,e,n){this.code=t,this.mapId=e;const{random:s=Math.random,mods:r=0,warmup:a,bench:o=0}=n;this.drive=n.drive,this.endless=n.endless??!1,this.onEvent=n.onEvent,this.mods=r,this.warmup=a,this.weather=r&Ce.MONSOON?rn.MONSOON:n.weather??rn.CLEAR,this.derby=(r&Ce.DERBY)!==0,this.map=qs[e],this.players=Array.from({length:p2(r)},(l,h)=>Bf(h,r));for(const l of this.players)l.benched=(o&1<<l.id)!==0;this.points=Array.from({length:Rt},()=>0);const c=this.players.filter(l=>l.vehicleClass===J.BIKE&&!l.benched).map(l=>l.id);this.passengers=new Ab(this.map,s,this.derby,c),this.powerUps=new wb(this.map,r),this.chappals=new db(this.map,r),this.city=new vb(this.map),this.bosses=new fb(this.map),this.street=new _b(this.map,s,r),r&Ce.PRIX&&(this.prixRound=1),this.navs=[Xp(this.map,J.AUTO),Xp(this.map,J.BIKE)],this.tow=new lb(this.map,this.navs[J.AUTO]),this.naka=new bb(this.map,this.navs[J.BIKE]),this.players.forEach(l=>this.placeAtSpawn(l)),n.bosses&&(this.overtime=!0,this.bosses.spawn()),a&&(this.warmupTicks=a.ticks,this.snackMask=(1<<eh)-1)}code;mapId;map;players;passengers;powerUps;chappals;city;serverTick=0;weatherTick=-Pp;overtime=!1;matchTicks=b0;rematches=0;bosses;scores=[0,0];winner=Ye;rematchTicks=0;eventSeq=0;events=Array.from({length:Pa},()=>({seq:0,kind:z.NONE,actor:0,x:0,z:0,detail:0,distance:0}));navs;derby;points;street;naka;unionTarget=cs;prixRound=0;champion=zu;advance=!1;tow;warmupTicks=0;snackMask=0;weather;mods;warmup;drive;endless;onEvent;emit=(t,e,n,s,r=0,a=0)=>{this.eventSeq=this.eventSeq+1&255;const o=this.events[this.eventSeq%Pa];o.seq=this.eventSeq,o.kind=t,o.actor=e,o.x=n,o.z=s,o.detail=r,o.distance=a,this.onEvent?.(t,e,n,s,r,a)};get humanCount(){let t=0;for(let e=0;e<this.players.length;e++)this.players[e].isBot||t++;return t}addHuman(t,e=0,n="",s=0,r="",a=0){let o=null;for(const c of this.players)if(!(!c.isBot||c.benched||!this.derby&&c.vehicleClass!==t)){if(c.reservedTicks>0){if(c.reserved!==a)continue;o=c;break}(!o||o.loaded)&&(o=c)}return o?(this.passengers.release(o),this.powerUps.disown(o.id),T0(o,!1),o.skin=e,o.plate=n,o.sticker=s,o.name=r,o.squad=a,o.reservedTicks=0,a&&this.holdSeat(o),this.placeAtSpawn(o),o):null}removeHuman(t){const e=this.players[t];if(!e||e.isBot)return;this.passengers.release(e),this.powerUps.disown(t);const{squad:n}=e;T0(e,!0),n&&!this.players.some(s=>!s.isBot&&s.squad===n)&&this.releaseSeats(n)}holdSeat(t){if(this.releaseSeats(t.squad),this.players.some(n=>n!==t&&!n.isBot&&n.squad===t.squad))return;const e=this.players.find(n=>n.isBot&&n.vehicleClass===t.vehicleClass&&n.reservedTicks===0);e&&(e.reserved=t.squad,e.reservedTicks=IS)}releaseSeats(t){for(const e of this.players)e.reserved===t&&(e.reservedTicks=0)}adopt(t){const e=t.warmup!==void 0,n=e||t.prixRound>=qd.length;this.mods&Ce.PRIX&&(this.prixRound=n?1:t.prixRound+1),this.serverTick=t.serverTick,this.eventSeq=t.eventSeq,this.rematches=t.rematches+(e?0:1),this.weather=t.weather;for(const s of t.players){const r=this.players[s.id];n||(r.seriesWins=s.seriesWins,r.seriesScore=s.seriesScore),!s.isBot&&(T0(r,!1),r.skin=s.skin,r.plate=s.plate,r.sticker=s.sticker,r.name=s.name,r.squad=s.squad,e&&(r.boost=Math.min(za,1+s.snacks*.1)))}}switchFaction(t,e,n=0){if(this.derby)return null;const s=this.players[t],r=this.addHuman(e,n,s.plate,s.sticker,s.name,s.squad);return r&&this.removeHuman(t),r}setWeather(t){this.mods&Ce.MONSOON||t===this.weather||this.serverTick-this.weatherTick<Pp||(this.weather=t,this.weatherTick=this.serverTick)}applyInput(t,e){const n=this.players[t];!n||n.isBot||e.seqNumber<=n.lastSeq||(n.lastSeq=e.seqNumber,n.input.seqNumber=e.seqNumber,n.input.throttle=Math.max(-1,Math.min(1,e.throttle||0)),n.input.steer=Math.max(-1,Math.min(1,e.steer||0)),n.input.boostPressed=e.boostPressed,e.taunt&&!n.input.taunt&&(n.tauntQueued=e.taunt),n.input.taunt=e.taunt,e.boostPressed&&!n.boostHeld&&(n.honkQueued=!0),n.boostHeld=e.boostPressed,e.nakaPressed&&!n.nakaHeld&&(n.nakaQueued=!0),n.nakaHeld=e.nakaPressed,e.chappalPressed&&!n.chappalHeld&&(n.throwQueued=!0),n.chappalHeld=e.chappalPressed)}step(){const t=this.players;this.serverTick++;for(let e=0;e<t.length;e++)this.stepTaunt(t[e]);if(this.warmupTicks>0)return this.stepWarmup();this.updateUnionTarget();for(let e=0;e<t.length;e++){const n=t[e];n.sonicCooldown>0&&n.sonicCooldown--,n.honkQueued&&n.vehicleClass===J.AUTO&&(this.street.honk(n,this.serverTick,this.emit),this.sonicHorn(n))}this.city.step(this.serverTick,t,this.emit);for(let e=0;e<t.length;e++){const n=t[e];if(n.benched)continue;n.isBot&&this.drive(n,this,this.navs[n.vehicleClass]),this.stepNaka(n),n.startX=n.x,n.startZ=n.z,n.contactAuto=-1,n.hitBy=-1,n.whistleTicks>0&&n.whistleTicks--,n.graceTicks>0&&n.graceTicks--,n.shieldTicks>0&&n.shieldTicks--,n.chappalCooldown=Math.max(0,n.chappalCooldown-xe),n.chappalCooldown<1e-6&&(n.chappalCooldown=0),n.cargo=n.loaded?this.passengers.carriedBy(n)?.kind??0:0,n.wet=this.weather===rn.MONSOON;const{throttle:s,steer:r,boostPressed:a}=n.input,o=n.air>0;n.reservedTicks>0&&n.reservedTicks--,n.grumbleTicks>0&&n.grumbleTicks--,n.misal=Math.max(0,n.misal-xe),n.freeze<=0&&(n.towable=!1),U1(n,this.map),Zo(n,n.spec,s,r,a,xe),n.startSpeed=n.speed,o&&n.air===0&&this.emit(z.LAND,n.id,n.x,n.z),O1(n,n.spec,this.map)}hb(t,this.derby),this.powerUps.collide(t),this.city.collide(t,this.emit),this.street.collide(t,this.serverTick),this.overtime&&!this.derby&&this.bosses.step(this.serverTick,t,this.bossCatch);for(let e=0;e<t.length;e++){const n=t[e];if(n.benched)continue;const s=this.naka.collide(n,n.spec.radius),r=rg(n,n.spec.radius,this.map,n.routeMask,n.startX,n.startZ),a=Math.max(s,r,jo(n,n.spec.radius,this.map,n.startX,n.startZ));$o(n,n.spec,n.startX,n.startZ,xe,this.map.half),(a>Ap||n.contactAuto>=0&&n.contactSpeed>Ap)&&n.loaded&&n.grumbleTicks===0&&this.passengers.bump(n)&&(n.grumbleTicks=AS,this.emit(z.MOOD,n.id,n.x,n.z))}if(this.derby||this.nearMisses(),this.naka.step(),this.city.signals(this.serverTick,t,this.emit),this.tow.step(t,this.emit,this.unload),this.winner!==Ye){for(let e=0;e<t.length;e++)t[e].throwQueued=!1;--this.rematchTicks<=0&&this.rematch();return}this.powerUps.step(t,this.emit),this.street.step(this.serverTick,b0-this.matchTicks,t,this.city.bus,this.emit),this.throwChappals(),this.chappals.step(t,this.chappalHit,this.city.bus),this.derby?this.derbySteal():this.interceptions(),this.passengers.step(t,this.emit,this.delivered),this.planRoutes(),this.endless?this.matchTicks>L0+1&&this.matchTicks--:this.checkWinner()}planRoutes(){for(let t=0;t<this.players.length;t++){const e=this.players[t];if(e.isBot||e.vehicleClass!==J.BIKE||this.derby){e.routeMask=oi,e.routeKey=0;continue}const n=this.passengers.carriedBy(e),s=n?this.map.drops[n.drop]:void 0;let r=s?(1+n.drop)*1e9:0,a=s!==void 0;for(let h=0;h<this.passengers.list.length;h++){const f=this.passengers.list[h];f.state===Zt.WAITING&&(f.owner!==e.id&&f.owner!==Yi||(a||=f.owner===e.id,r=(r*31+Math.round(f.x*10)*1e4+Math.round(f.z*10))%1e15))}if(r===e.routeKey)continue;if(e.routeKey=r,!a){e.routeMask=oi;continue}const o=this.navs[J.BIKE],c=s?1+n.drop:0;let l=c===e.routeDrop&&e.routeMask!==oi?e.routeMask:0;e.routeDrop=c,s&&(l|=Op(this.map,o,e.x,e.z,s.x,s.z));for(let h=0;h<this.passengers.list.length;h++){const f=this.passengers.list[h];f.state===Zt.WAITING&&(f.owner!==e.id&&f.owner!==Yi||(l|=Op(this.map,o,e.x,e.z,f.x,f.z)))}e.routeMask=l>>>0}}sonicHorn(t){if(this.derby||t.sonicCooldown>0||this.winner!==Ye)return;const e=Math.sin(t.rotation),n=Math.cos(t.rotation);for(let s=0;s<this.players.length;s++){const r=this.players[s];if(r.vehicleClass!==J.BIKE||r.air>0||Math.abs(r.y-t.y)>2)continue;const a=r.x-t.x,o=r.z-t.z,c=Math.hypot(a,o);if(c>nS||a*e+o*n<c*iS)continue;if(t.sonicCooldown=rS,r.shieldTicks>0){this.useShield(r);continue}r.slow=Math.max(r.slow,sS);const l=this.serverTick&1?vp:-vp;cr(r,n,-e,l),this.emit(z.SONIC,t.id,r.x,r.z,r.id)}}voteRematch(t){const e=this.players[t];if(!(!e||e.isBot||this.winner===Ye)){e.rematchVote=!0;for(let n=0;n<this.players.length;n++){const s=this.players[n];if(!s.isBot&&!s.rematchVote)return}this.rematchTicks=1}}updateUnionTarget(){if(this.derby)return;const t=this.players[this.unionTarget];if(t?.loaded&&t.vehicleClass===J.BIKE)return;let e=cs,n=-1;for(let s=0;s<this.players.length;s++){const r=this.players[s];if(!r.loaded||r.vehicleClass!==J.BIKE)continue;const a=this.passengers.carriedBy(r)?.ride??0,o=r.crown?1/0:a;o>n&&(n=o,e=r.id)}this.unionTarget=e}stepNaka(t){if(t.nakaCooldown>0&&t.nakaCooldown--,!t.nakaQueued||(t.nakaQueued=!1,t.vehicleClass!==J.AUTO||this.derby||this.winner!==Ye))return;const e=this.players[this.unionTarget];if(!e||t.nakaCooldown>0||this.naka.ticks>0)return;const n=this.passengers.carriedBy(e),s=n&&this.map.drops[n.drop];if(!(!s||!this.naka.deploy(e,s))){t.nakaCooldown=yb;for(let r=0;t.isBot&&r<this.players.length;r++){const a=this.players[r];a.isBot&&(a.nakaCooldown=RS)}this.emit(z.NAKA,t.id,this.naka.x,this.naka.z,e.id)}}nearMisses(){for(let t=0;t<this.players.length;t++){const e=this.players[t];if(e.vehicleClass===J.BIKE){e.nearCooldown>0&&e.nearCooldown--;for(let n=0;n<this.players.length;n++){const s=this.players[n];if(s.vehicleClass!==J.AUTO)continue;const r=1<<n,a=Math.hypot(s.x-e.x,s.z-e.z)-s.spec.radius-e.spec.radius;if(a<=f2&&Math.abs(s.y-e.y)<2&&e.air===0){(a<=Cb||e.contactAuto===n)&&(e.touchMask|=r),Math.abs(e.speed)>e.spec.maxSpeed*u2&&(e.nearMask|=r);continue}const o=(e.nearMask&r)!==0&&(e.touchMask&r)===0;e.nearMask&=~r,e.touchMask&=~r,!(!o||e.nearCooldown>0||this.winner!==Ye)&&(e.boost=Math.min(za,e.boost+d2),e.nearCooldown=CS,this.emit(z.NEAR_MISS,e.id,e.x,e.z,s.id))}}}}unload=t=>{this.passengers.release(t),t.loaded=!1};stepWarmup(){for(let t=0;t<this.players.length;t++){const e=this.players[t];if(e.throwQueued=!1,e.honkQueued=!1,e.isBot)continue;const{x:n,z:s}=e,{throttle:r,steer:a,boostPressed:o}=e.input;Zo(e,e.spec,r,a,o,xe),jo(e,e.spec.radius,this.map,n,s),$o(e,e.spec,n,s,xe,this.map.half);for(let c=0;c<eh&&e.snacks<O2;c++){if(!(this.snackMask&1<<c))continue;const l=e.x-Do[c].x,h=e.z-Do[c].z,f=e.spec.radius+gM;l*l+h*h>f*f||(this.snackMask&=~(1<<c),e.snacks++,this.emit(z.SNACK,e.id,Do[c].x,Do[c].z,e.snacks))}}--this.warmupTicks===0&&(this.advance=!0)}derbySteal(){for(let t=0;t<this.players.length;t++){const e=this.players[t];if(!e.loaded||e.graceTicks>0||e.contactAuto<0||e.contactSpeed<=_0)continue;const n=this.players[e.contactAuto],s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r)||1;if(e.shieldTicks>0){cr(n,-s/a,-r/a,yc),this.useShield(e);continue}cr(e,s/a,r/a,yc),n.isBot&&(n.recoilTicks=M0),this.knockOff(e,n.id,s/a,r/a)}}knockOff(t,e,n,s){const r=this.passengers.carriedBy(t);r&&(this.passengers.scatter(r,n,s),t.speed*=.3,this.emit(z.SCATTER,e,t.x,t.z,t.id))}stepTaunt(t){t.tauntTicks>0&&--t.tauntTicks===0&&(t.taunt=0),t.tauntCooldown>0&&t.tauntCooldown--;const e=t.tauntQueued;t.tauntQueued=0,!(!e||t.tauntCooldown>0)&&(t.taunt=e,t.tauntTicks=JS,t.tauntCooldown=QS,t.honkQueued=!0)}writeSnapshot(t){t.serverTick=this.serverTick,t.playerCount=this.players.length;for(let e=0;e<this.players.length;e++){const n=this.players[e],s=t.players[e];s.id=n.id,s.vehicleClass=n.vehicleClass,s.x=n.x,s.z=n.z,s.rotation=n.rotation,s.hasPassenger=n.loaded,s.boosting=n.boosting,s.turbo=n.turbo>0||n.chai>0,s.slowed=n.slow>0||n.stun>0,s.whistling=n.whistleTicks>0,s.braking=H1(n.input.throttle,n.speed),s.chai=n.chai>0,s.shielded=n.shieldTicks>0,s.taunt=n.taunt,s.skin=n.skin,s.air=n.air,s.crown=n.crown,s.plank=n.plank,s.drafting=n.draft>0,s.grumpy=n.grumbleTicks>0,s.helmet=n.helmet,s.misal=n.misal>0,s.towed=n.towed,s.deck=n.deck}t.street=this.street.flags,t.ebus=this.street.ebus,t.van.x=this.tow.x,t.van.z=this.tow.z,t.van.rotation=this.tow.rotation,t.warmup=Math.ceil(this.warmupTicks*xe),t.snacks=this.warmupTicks>0?this.snackMask:0,t.prixRound=this.prixRound,t.champion=this.champion;for(let e=0;e<Rt;e++)t.prixWins[e]=this.players[e]?.seriesWins??0;for(let e=0;e<this.powerUps.traps.length;e++){const n=this.powerUps.traps[e],s=t.traps[e];s.owner=n.owner,s.x=n.x,s.z=n.z,s.rotation=n.rotation}t.walkerCount=this.city.walkers.length;for(let e=0;e<this.city.walkers.length;e++){const n=this.city.walkers[e],s=t.walkers[e];s.angry=n.angry,s.bumped=n.bumped,s.x=n.x,s.z=n.z,s.rotation=n.rotation}for(let e=0;e<this.chappals.list.length;e++){const n=this.chappals.list[e],s=t.chappals[e];s.owner=n.owner,s.x=n.x,s.z=n.z,s.rotation=n.rotation}for(let e=0;e<this.passengers.list.length;e++){const n=this.passengers.list[e],s=t.passengers[e];s.state=this.warmupTicks>0?Zt.HIDDEN:n.state,s.carrier=n.state===Zt.CARRIED?n.carrier.id:cs,s.x=n.x,s.z=n.z,s.progress=n.progress,s.kind=n.kind,s.mood=n.mood,s.fare=n.state===Zt.CARRIED?cg(n.ride):0,s.owner=n.owner,s.drop=n.drop,s.rating=lg(n)}t.unionTarget=this.unionTarget,t.naka.x=this.naka.x,t.naka.z=this.naka.z,t.naka.rotation=this.naka.rotation,t.naka.ticks=this.naka.ticks;for(let e=0;e<Pa;e++){const n=this.events[e],s=t.events[e];s.seq=n.seq,s.kind=n.kind,s.actor=n.actor,s.x=n.x,s.z=n.z,s.detail=n.detail,s.distance=n.distance}t.crates=this.warmupTicks>0?0:this.powerUps.availableMask,t.weather=this.weather,t.overtime=this.overtime,t.clock=Math.ceil(this.matchTicks*xe);for(let e=0;e<t.bosses.length;e++){const n=this.bosses.states[e],s=t.bosses[e];s.x=n.x,s.z=n.z,s.rotation=n.rotation}t.winner=this.winner,t.rematchSeconds=Math.ceil(this.rematchTicks*xe),t.teamScores[0]=this.scores[0],t.teamScores[1]=this.scores[1],t.mods=this.mods;for(let e=0;e<Rt;e++)t.points[e]=this.points[e];for(let e=0;e<this.powerUps.barricades.length;e++){const n=this.powerUps.barricades[e],s=t.barricades[e];s.owner=n.owner,s.x=n.x,s.z=n.z,s.rotation=n.rotation}}interceptions(){for(let t=0;t<this.players.length;t++){const e=this.players[t];if(e.teaseCooldown>0&&e.teaseCooldown--,e.shieldTicks>0&&this.shieldedRam(e)||!e.loaded||e.graceTicks>0||e.air>0)continue;const n=e.hitBy>=0&&Math.abs(e.speed)<e.spec.maxSpeed*b1,s=e.contactAuto>=0?this.players[e.contactAuto]:null;if(!n&&!I0(e,s)){this.tease(e);continue}const r=this.gheraoBy(e);let a=e.hitBy;a<0&&(a=e.contactAuto);const o=r??(a>=0?this.players[a]:null);if(!o)continue;const c=e.x-o.x,l=e.z-o.z,h=Math.hypot(c,l)||1;cr(e,c/h,l/h,yc),o.isBot&&(o.recoilTicks=M0),r?this.capture(e,o.id,cS,z.GHERAO):this.capture(e,o.id,1,z.INTERCEPT)}}tease(t){t.teaseCooldown>0||t.contactAuto<0||t.contactSpeed<=_0||(t.teaseCooldown=qM,this.emit(z.TEASE,t.contactAuto,t.x,t.z,t.id))}shieldedRam(t){if(t.vehicleClass!==J.BIKE||t.contactAuto<0)return!1;const e=t.loaded&&I0(t,this.players[t.contactAuto]);if(t.contactSpeed<=_0&&!e)return!1;const n=this.players[t.contactAuto],s=n.x-t.x,r=n.z-t.z,a=Math.hypot(s,r)||1;return cr(n,s/a,r/a,yc),n.isBot&&(n.recoilTicks=M0),this.useShield(t),!0}useShield(t){t.shieldTicks=0,t.graceTicks=Math.max(t.graceTicks,eg),this.emit(z.SHIELD,t.id,t.x,t.z,t.id)}gheraoBy(t){let e=null,n=No*No,s=0;for(let r=0;r<this.players.length;r++){const a=this.players[r];if(a.vehicleClass!==J.AUTO||Math.abs(a.y-t.y)>2)continue;const o=a.x-t.x,c=a.z-t.z,l=o*o+c*c;l>No*No||(s++,l<=n&&(e=a,n=l))}return s>=2?e:null}capture(t,e,n,s,r){if(!this.passengers.carriedBy(t))return;this.passengers.strand(t),t.crown&&(n=v2,s=z.BOUNTY),t.crown=t.plank=!1,t.run=t.streak=0,t.speed*=.3,n*=this.surge,this.scores[J.AUTO]+=n;const a=this.players[e];a&&(a.seriesScore+=n);const o=r??(a?Math.hypot(a.x-t.x,a.z-t.z):0);this.emit(s,e,t.x,t.z,t.id,o)}bossCatch=t=>{if(this.winner===Ye){if(t.shieldTicks>0)return this.useShield(t);I0(t,null)&&this.capture(t,Ir,1,z.INTERCEPT)}};throwChappals(){for(let t=0;t<this.players.length;t++){const e=this.players[t];e.throwQueued&&(e.throwQueued=!1,!(e.chappalCooldown>0||e.vehicleClass!==J.BIKE)&&(this.chappals.throwFrom(e),e.chappalCooldown=C2(this.mods)))}}chappalHit=(t,e,n,s,r)=>{if(!e.towed){if(e.shieldTicks>0)return this.useShield(e);r&&this.emit(z.SPICY,t,e.x,e.z,e.id,s),e.stun=L2,this.emit(z.CHAPPAL_STUN,t,e.x,e.z,e.id,s)}};get surge(){return!this.overtime&&this.matchTicks<=L0?2:1}delivered=(t,e,n,s,r)=>{if(this.derby){this.points[t.id]++,this.overtime&&this.finish(t.id);return}let a=e;s&&(a=Tb,t.plank=!1,this.emit(z.DOUBLE,t.id,t.x,t.z)),n&&(a++,this.emit(z.FARE,t.id,t.x,t.z)),r&&(a+=yS,this.emit(z.FIVE_STAR,t.id,t.x,t.z)),a*=this.surge,this.scores[J.BIKE]+=a,t.seriesScore+=a,++t.run>=_2&&!t.crown&&(t.crown=!0,this.emit(z.WANTED,t.id,t.x,t.z)),!(++t.streak<aS)&&(t.streak=0,this.scores[J.BIKE]+=oS,this.emit(z.STREAK,t.id,t.x,t.z))};checkDerby(){let t=0,e=-1,n=!1;for(let s=0;s<this.players.length;s++){const r=this.points[s];r>t?(t=r,e=s,n=!1):r===t&&(n=!0)}if(t>=T1)return this.finish(e);if(!(this.overtime||--this.matchTicks>0)){if(e>=0&&!n)return this.finish(e);this.overtime=!0,this.emit(z.OVERTIME,Ir,0,0)}}checkWinner(){if(this.winner!==Ye)return;if(this.derby)return this.checkDerby();const t=this.scores[J.AUTO],e=this.scores[J.BIKE];if(this.overtime){t!==e&&this.finish(e>t?J.BIKE:J.AUTO);return}Math.max(t,e)>=N2?this.finish(e>t?J.BIKE:J.AUTO):t===$d&&e===$d?this.startOvertime():--this.matchTicks<=0?t===e?this.startOvertime():this.finish(e>t?J.BIKE:J.AUTO):this.matchTicks===L0&&this.emit(z.SURGE,Ir,0,0)}finish(t){this.winner=t,this.rematchTicks=eS;for(const e of this.players)e.rematchVote=!1;this.prixRound&&this.scoreRound(t)}scoreRound(t){for(const e of this.players)(this.derby?e.id===t:e.vehicleClass===t)&&e.seriesWins++;this.prixRound<qd.length||(this.champion=this.players.reduce((e,n)=>n.seriesWins>e.seriesWins||n.seriesWins===e.seriesWins&&n.seriesScore>e.seriesScore?n:e).id)}startOvertime(){this.overtime=!0,this.bosses.spawn(),this.emit(z.OVERTIME,Ir,0,0)}rematch(){if(this.prixRound){this.advance=!0;return}this.winner=Ye,this.rematchTicks=0,this.overtime=!1,this.matchTicks=b0,this.rematches++,this.scores.fill(0),this.points.fill(0);for(let t=0;t<this.players.length;t++)this.placeAtSpawn(this.players[t]);this.powerUps.reset(),this.chappals.reset(),this.passengers.reset(),this.street.reset(),this.tow.reset(),this.naka.reset(),this.unionTarget=cs}placeAtSpawn(t){const e=this.map.spawns[t.id];t.x=e.x,t.z=e.z,t.benched&&(t.x=t.z=1e4+t.id*10),t.rotation=(e.rotation+Math.PI*2)%(Math.PI*2),this.warmupTicks>0&&!t.isBot&&(t.x=-52-(t.id>>1)*3,t.z=t.id&1?-15.5:-20.5,t.rotation=Math.PI/2),t.speed=0,t.knockX=0,t.knockZ=0,t.loaded=!1,ag(t)}}const Ib=[{id:1,area:"Swargate",objective:"Make 2 deliveries",map:3,seconds:150,goal:2,autos:2,bikes:2,pace:.45},{id:2,area:"Pune Station",objective:"2 deliveries, Autos on the prowl",map:0,seconds:150,goal:2,autos:2,bikes:2,pace:.55},{id:3,area:"Deccan Gymkhana",objective:"3 deliveries, obey the overhead red signals",map:2,seconds:150,goal:3,autos:3,bikes:2,pace:.6},{id:4,area:"Mandai Market",objective:"3 deliveries, Zebra Crossing Fine! (-1 Pt)",map:3,seconds:150,goal:3,autos:3,bikes:2,pace:.65},{id:5,area:"FC Road",objective:"3 deliveries through signals and crossings",map:4,seconds:210,goal:3,autos:3,bikes:3,pace:.65},{id:6,area:"Vanaz Flyover",objective:"4 deliveries, use the flyover",map:1,seconds:210,goal:4,autos:3,bikes:3,pace:.7},{id:7,area:"Hinjawadi Monsoon",objective:"3 deliveries while drifting in the rain",map:1,seconds:210,goal:3,autos:4,bikes:3,pace:.75,monsoon:!0},{id:8,area:"Civil Court",objective:"4 deliveries past signals and crowds",map:3,seconds:270,goal:4,autos:4,bikes:3,pace:.8},{id:9,area:"Koregaon Night",objective:"3 night runs",map:0,seconds:270,goal:3,autos:4,bikes:3,pace:.8,night:!0},{id:10,area:"Pune Lafda King",objective:"4 runs past the Boss Autos",map:2,seconds:270,goal:4,autos:4,bikes:3,pace:.85,monsoon:!0,bosses:!0}],Pb=[{id:1,area:"Swargate",objective:"Ram 2 passenger-carrying Bikes",map:3,seconds:150,goal:2,autos:2,bikes:2,pace:.4},{id:2,area:"Pune Station",objective:"Stop 2 Bikes on the station road",map:0,seconds:150,goal:2,autos:2,bikes:2,pace:.5},{id:3,area:"Deccan Gymkhana",objective:"Wobble a Bike with your Sonic Horn and stop 2",map:2,seconds:150,goal:2,autos:2,bikes:2,pace:.55,horns:1},{id:4,area:"Mandai Market",objective:"Stop 3 without bumping a Punekar",map:3,seconds:150,goal:3,autos:2,bikes:2,pace:.55},{id:5,area:"FC Road",objective:"Call a Union Naka (Q) and stop 2",map:4,seconds:210,goal:2,autos:3,bikes:3,pace:.6,nakas:1},{id:6,area:"Vanaz Flyover",objective:"2 Sonic Horn wobbles and 3 stops",map:1,seconds:210,goal:3,autos:3,bikes:3,pace:.65,horns:2},{id:7,area:"Hinjawadi Monsoon",objective:"A 2-Auto Union Gherao in the rain, and 3 stops",map:1,seconds:210,goal:3,autos:3,bikes:3,pace:.65,monsoon:!0,gheraos:1},{id:8,area:"Civil Court",objective:"Naka, Gherao and 3 stops, legally",map:3,seconds:270,goal:3,autos:3,bikes:3,pace:.7,nakas:1,gheraos:1},{id:9,area:"Koregaon Night",objective:"Stop a Most Wanted Boss Bike and 3 more",map:0,seconds:270,goal:4,autos:3,bikes:3,pace:.75,night:!0,wanted:1},{id:10,area:"Union President",objective:"2 Most Wanted Boss Bikes, a Gherao and 5 stops",map:2,seconds:270,goal:5,autos:3,bikes:3,pace:.8,monsoon:!0,wanted:2,gheraos:1}],P0=i=>i===J.BIKE?Ib:Pb,Db=30;function Nb(i,t,e){return i?1+(t===0?1:0)+(e>Db?1:0):0}const Ub=300,Ob=[[20,"Asli Punekar Legend"],[16,"Union President"],[12,"Chowk Ustad"],[8,"Signal Survivor"],[5,"Peth Gully Scout"],[3,"L-Board Rider"],[1,"RTO Learner"]];function hg(i){const t=1+Math.floor(Math.max(0,i)/Ub);return{level:t,title:Ob.find(([e])=>t>=e)[1]}}const Bb=(i,t)=>i*100+(i&&t?100:0),Kp=11,qp=.35,zb=16,Fb=24,vn={x:0,z:0},Ai={x:0,z:0},Yh=(i,t,e)=>(i.x-t)**2+(i.z-e)**2;function kb(i,t){let e=null,n=1/0;for(let s=0;s<t.players.length;s++){const r=t.players[s];if(!r.loaded||r.vehicleClass!==J.BIKE)continue;const a=Yh(i,r.x,r.z);a<n&&(n=a,e=r)}return e}function Yp(i,t){const e=t.map.patrol;let n=e[i.patrolIndex%e.length];Yh(i,n.x,n.z)<36&&(n=e[(i.patrolIndex+=3)%e.length]),vn.x=n.x,vn.z=n.z}function Hb(i,t,e){const n=t.players[e];if(i.vehicleClass===J.AUTO){const o=n.vehicleClass===J.BIKE&&(n.loaded||(i.id&2)===0)?n:kb(i,t);if(!o)return Yp(i,t),.65;vn.x=o.x+Math.sin(o.rotation)*o.speed*qp,vn.z=o.z+Math.cos(o.rotation)*o.speed*qp;const c=o.x-i.x,l=o.z-i.z,h=c*Math.sin(i.rotation)+l*Math.cos(i.rotation);return i.sonicCooldown===0&&c*c+l*l<Kp*Kp&&h>0&&(i.honkQueued=!0),1}const s=i.loaded?t.passengers.carriedBy(i):null,r=s&&t.map.drops[s.drop];if(r)return vn.x=r.x,vn.z=r.z,1;for(let a=0;a<t.passengers.list.length;a++){const o=t.passengers.list[a];if(!(o.owner!==i.id||o.state!==Zt.WAITING))return vn.x=o.x,vn.z=o.z,Yh(i,o.x,o.z)<64?.3:.9}return Yp(i,t),.6}function Gb(i){return(t,e,n)=>{const s=t.input;if(s.boostPressed=!1,t.reverseTicks>0||t.recoilTicks>0){t.reverseTicks>0?t.reverseTicks--:t.recoilTicks--,s.throttle=-.8,s.steer=t.id&2?.8:-.8;return}const r=Hb(t,e,i);if(Ai.x=vn.x,Ai.z=vn.z,zr(e.map,t.x,t.z,vn.x,vn.z,t.spec.radius*.8)<1){const l=qh(vn.x,vn.z);l!==t.routeCell&&(t.routeCell=l,n.field(vn.x,vn.z,t.route)),n.waypoint(t.x,t.z,t.route,Ai)}const a=Math.hypot(Ai.x-t.x,Ai.z-t.z);a>6&&Yh(t,vn.x,vn.z)>256&&ab(e.map,Ai.x,Ai.z,(Ai.x-t.x)/a,(Ai.z-t.z)/a,Ai);const o=Math.atan2(Ai.x-t.x,Ai.z-t.z)-t.rotation,c=Math.atan2(Math.sin(o),Math.cos(o));s.steer=Math.max(-1,Math.min(1,-c*2)),s.throttle=Math.max(.35,1-Math.abs(c)*.7)*r,t.stuckTicks=Math.abs(t.speed)<1&&r>.5&&t.freeze<=0&&t.stun<=0?t.stuckTicks+1:0,t.stuckTicks>Fb&&(t.stuckTicks=0,t.reverseTicks=zb)}}const ph={[J.AUTO]:[{name:"Classic Kaali-Peeli Auto",stars:0,swatch:["#ffc400","#17171b"]},{name:"Pimp-My-Rickshaw",stars:12,swatch:["#9b30ff","#39ff14"]},{name:"Golden Puneri Raja Auto",stars:36,swatch:["#ffd700","#8b0000"]}],[J.BIKE]:[{name:"Red Commuter Bike",stars:0,swatch:["#d62828","#b9bcc4"]},{name:"Delivery Ninja Matte Black",stars:9,swatch:["#1b1b1f","#ff6a00"]},{name:"Hinjawadi Superbike",stars:30,swatch:["#1565ff","#f4f4f0"]}]},ju=i=>Qo(kr())>=i.stars,fg=i=>`taxiLafdaSkin${i}`,ug="taxiLafdaPlate",dg="taxiLafdaSticker",pg="taxiLafdaName";function ti(i){try{return localStorage.getItem(i)??""}catch{return""}}function Pn(i,t){try{localStorage.setItem(i,t)}catch{}}function uc(i){const t=Number(ti(i));return Number.isInteger(t)&&t>0?t:0}const dc=(i,t)=>Pn(i,String(t)),Zp=()=>cc(ti(ug)),Vb=i=>Pn(ug,cc(i));function jp(){const i=uc(dg);return i<ka.length?i:0}const Wb=i=>dc(dg,i),$p=()=>Gh(ti(pg)),Xb=i=>Pn(pg,Gh(i)),xg="taxiLafdaCamera",Kb=()=>uc(xg),qb=i=>dc(xg,i),zf=["Classic Pune Peep-Peep","Dhol-Tasha Double Beat",'Musical "Dhoom" Reverse Horn',"Heavy Truck Air Horn"],Ff=[0,6,15,24],mg="taxiLafdaHorn";function gg(){const i=uc(mg);return i<zf.length&&Qo(kr())>=Ff[i]?i:0}const Yb=i=>dc(mg,i),_g="taxiLafdaCareer",Zb="taxiLafdaStage",vg=10,Jp=(i,t=0)=>Array.from({length:vg},(e,n)=>{const s=Array.isArray(i)?Number(i[n]):NaN;return Number.isInteger(s)&&s>=0&&s<=3?s:n<t?1:0});function kr(){let i={};try{i=JSON.parse(ti(_g)||"{}")}catch{}const t=i.bike?0:Math.min(vg,uc(Zb)),e=Number(i.xp);return{[J.AUTO]:Jp(i.auto),[J.BIKE]:Jp(i.bike,t),xp:Number.isFinite(e)&&e>0?e:0}}function Mg(i){Pn(_g,JSON.stringify({auto:i[J.AUTO],bike:i[J.BIKE],xp:i.xp}))}const Qo=i=>[...i[J.AUTO],...i[J.BIKE]].reduce((t,e)=>t+e,0);function Sg(i){const t=kr();t.xp+=i,Mg(t)}function jb(i,t,e){const n=kr(),s=Bb(e,n[i][t-1]===0);return n[i][t-1]=Math.max(n[i][t-1],e),n.xp+=s,Mg(n),s}const $b="taxiLafdaRtoLicense",Jb=()=>dc($b,1);function Qp(i){const t=uc(fg(i)),e=ph[i][t];return e&&ju(e)?t:0}function Qb(i,t){const e=ph[i][t];return!e||!ju(e)?!1:(dc(fg(i),t),!0)}const bg=500,tE=3,Eg="taxiLafdaDaily",eE=[{id:"deliver",text:"Deliver 5 passengers",target:5,counts:i=>i.kind==="delivery"},{id:"vip",text:"Deliver 2 VIPs",target:2,counts:i=>i.kind==="delivery"&&i.vip},{id:"vipMonsoon",text:"Deliver 3 VIPs in Pune Monsoon",target:3,counts:i=>i.kind==="delivery"&&i.vip&&i.monsoon},{id:"chappal",text:"Land 2 Flying Chappal shots on a Bike Taxi",target:2,counts:i=>i.kind==="chappal"},{id:"intercept",text:"Make 3 interceptions as an Auto",target:3,counts:i=>i.kind==="interception"},{id:"cleanWin",text:"Win a match with 0 Traffic Police Challans",target:1,counts:i=>i.kind==="win"&&i.challans===0},{id:"monsoonWin",text:"Win a match in Pune Monsoon",target:1,counts:i=>i.kind==="win"&&i.monsoon}];function Ag(i=new Date){const t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}function $u(i){let t=2166136261;for(let n=0;n<i.length;n++)t=Math.imul(t^i.charCodeAt(n),16777619)>>>0;const e=[...eE];return Array.from({length:tE},()=>(t=Math.imul(t,1664525)+1013904223>>>0,e.splice((t>>>16)%e.length,1)[0]))}function wg(i){const t=$u(i).map(e=>e.target);try{const e=JSON.parse(ti(Eg));if(e.date===i&&Array.isArray(e.counts)){const n=e.counts;return t.map((s,r)=>Math.min(s,Math.max(0,Number(n[r])||0)))}}catch{}return t.map(()=>0)}function tx(i,t=Ag()){const e=$u(t),n=wg(t);let s=!1;for(let a=0;a<e.length;a++){const{target:o,counts:c}=e[a];n[a]>=o||!c(i)||(n[a]++,s=!0)}if(!s)return!1;Pn(Eg,JSON.stringify({date:t,counts:n}));const r=e.every(({target:a},o)=>n[o]>=a);return r&&Sg(bg),r}const D0=()=>({deliveries:0,chappalHits:0,challans:0,interceptions:0});function nE(i,t){t===z.DELIVERY?i.deliveries++:t===z.CHALLAN?i.challans++:t===z.INTERCEPT||t===z.GHERAO||t===z.SCATTER||t===z.BOUNTY?i.interceptions++:(t===z.CHAPPAL_CATCH||t===z.CHAPPAL_STUN||t===z.CHAPPAL_BONK)&&i.chappalHits++}function iE(i){const t=[[i.challans,"Traffic Police's Favorite"],[i.chappalHits,"Chappal Sniper"],[i.interceptions,"Meter Down King"],[i.deliveries,"Asli Punekar"]];let e=0,n="Chai Tapri Philosopher";for(const[s,r]of t)s>e&&(e=s,n=r);return n}const R=Ts;(function(i,t){const e=Ts,n=i();for(;;)try{if(-parseInt(e(759))/1*(parseInt(e(669))/2)+-parseInt(e(556))/3+-parseInt(e(441))/4*(-parseInt(e(498))/5)+-parseInt(e(511))/6+parseInt(e(433))/7*(-parseInt(e(650))/8)+-parseInt(e(546))/9+parseInt(e(353))/10*(parseInt(e(671))/11)===t)break;n.push(n.shift())}catch{n.push(n.shift())}})(xh,410944);function xh(){const i=["qM9ZCYbbDxrV","Aw52AxrLtgLUAW","A2LUza","ugf0CM9SlIbxyxrJAcbMB3iGCgLJA3vWCY4","q0nuvG","Dg9HC3ruAw1LCG","iokaKYa","ihDPBNmG","u3DPDgnOihrViejPA2uGvgf4AsdWN4+n77Ip","C2v0qxvKAw8","C2v0vgLTzw91Da","BMfRyuj1DhrVBG","4PQHiej5ie1LDgvYie5HAgKGsMfUyxiG","8j+APYbvtKLptIbhsevsqu8GB24G","B25qCMv2Awv3","Dg9Nz2XLlxDLyxrOzxi","CgLJA1nRAw4","8j+mP++4JYbtDgfYDcbqDw5Lie1VBNnVB24Gkgv2zxj5B25Lkq","Dgf4AuXHzMrHtw9Kzq","pgi+","Cg9PBNrLCMrVD24","8j+APYboquTbia","C2v0v2vHDgHLCG","qMLRzsbuyxHPifnXDwfK","C3bHBG","4PIa77Ipifn3AxrJAcb0BYbKyxK","8j+pGsa","B25iB3jU","zgLZywjSzwq","8j+tSsbzB3vYigjVB2TPBMCG","igzPBMLZAgvKigeGrKLwrs1tvefsihjPzguHicSX","ihDVyMjSzwqG","C3bLzwqTBgLUzxm","zMfJDgLVBNm","isaOkZiP","C2nVCMuTyMLRzq","y2XVy2S","yM9VC3rPBMC","B25szw1HDgnO","y2fYzwvYlxbHBMvS","zhjPDMvYlxjHBMS","nJK2wND1uLzM","qvvutW","Aw52AxrL","ihDPBNmGvgf4AsbmywzKysbPBIa","ihrLyxnLzca","yMLUzeHVCM4","vw5SB2nRzwq","8j+mMsbtD2L0y2GGDg8GBMLNAhq","8j+PTcbdAgfWCgfSihjLywr5icHfic8GCMLNAhqTy2XPy2SP","DxbKyxrLu3vTBwfYEq","Bw9UC29VBG","B2jQzwn0AxzLvgv4Da","8j+oRYbbBgWGB2yGDg9KyxKNCYbqDw5LienOywXSzw5NzxmGzg9UzseGkW","zgvLzezVCG","8j+tOsbtzwvUigXPDMuGB24GuhvUzsbozxDZidi0","icb8ica","Dgf4AuXHzMrHr3jHCgHPy3m","qxv0BW","Bg9JA09U","ndeWmKn1whzhsa","yxjPys1LEhbHBMrLza","mtfHDw1rs04","4PYuifjPzgLUzW","C3rHDgu","ig9Mia","tfzmia","Cgf0Ag5HBwu","B25dBgLJAW","rwfYBIa","ChjPEc10B2DNBgu","z2f1z2u","8j+rKsbhB2XKzw4GvKLqoIa","ihDPDgGGDgHLifnVBMLJieHVCM4H","ihn0Dw5UzwqG","zgv0ywLS","Aw5Uzxjive1m","CgXHDgu","Dgf1BNrZ","y2fTzxjHlxrVz2DSzq","y2XHC3nmAxn0","q29WEsb0AgLZigLUDML0zsbSAw5R","ChjVz3jLC3m","ipcFJ4u","8j+tNsa","CMvTyxrJAa","C2v0twvZC2fNzq","u09osum","Dgf4AuXHzMrHq29UDhjVBhm","yxjPys1JAgvJA2vK","yMfYCMLJywrLCW","iejPA2vZienHCNj5Aw5Niq","Dgf1BNrnzw51","lZyWiokyHq","y2HHB3m","idu1jsK","igXHBMrLzcbHiezvteWGs0fuigHPDcbVBIa","ifHqimk3ia","Dg9Nz2XLlxjHzgLV","zw50CMLLCW","Dgv4Da","Dgf4AuXHzMrHtMLNAhq","C2vSzK5HA2e","y2HHBgXLBMDLCW","8j+APYbvtKLptIboquTbicHrkq","B25uyxvUDa","AgfZugfZC2vUz2vY","vfvsqK8","igDVDcbJyxvNAhqGAw4Gyw4GuLrpieLou1bfq1rjt04H","C2f3ugXHEq","Bg9JA0j1DhrVBG","4Q2qiduTu1rbuIbssurfuIbZDhjLywSGzM9Yia","ve9xruq","DxbKyxrL","ww91CIbYyw5RoIa","C3r1BG","Bw9KCW","B25bDwrPBW","CMvUzgvYsg9YBNm","CxvPDa","y2HHBMDL","yxbWzw5Kq2HPBgq","yMfUBMvYvgLTzxi","B3bLBLnLDhrPBMDZ","v2fPDgLUzYbMB3iGDgHLig90AgvYigrYAxzLCNpIGkyGka","lMrYAxzLCG","DMLZAwjSzq","C21HBgW","DMvOAwnSzunSyxnZ","ihbPy2TLzcb1CcbHigXHDguGsvqGtwfUywDLCJOGsKfmreKGq0Hbtcbcsefviq","ysbJB21TDxrLCIaOkZeP","zMfZDa","zhjPDMvYtMfTzq","q29WEq","DgvZDa","BwfWswq","twLZC2LUzYaJ","y2XVC2vtzxr0Aw5NCW","AM95C3rPy2S","8j+AMIa","yMX1CG","CMvTB3zL","ihvZzwqGysbguKvfifbbu1mH","igTUB2nRzwqGDgHLieDVBgrLBIbwsvaGB2zMia","pc9IpJXZCgfUpG","CMvJB3jK","B3b0Aw9UCW","BxvSDgK","tKflqq","y2XLyxjcyw5Uzxi","mtK4suvSswDg","Cgf1C2uTBwvUDq","ww91CIbIB29RzwqGzhjVCca","zxHLy0nVBw1HBMq","C2v0q29UDhjVBa","8j+tNca","CMvWBgfJzunOAwXKCMvU","CgXHEwvYCW","Bxv0zs1WCMvM","yMvZDca","ugfZC2vUz2vYCYb3ywL0Aw5N","4PIa77Ipifn0B3aGDgHLihjHAw4Gkgv2zxj5B25Lkq","B2jQzwn0AxzL","igDVDcbut1DfrcbutYbdse9xs0KH","Dg9vChbLCKnHC2u","y2XHC3noyw1L","uKfjra","yxjPys1WCMvZC2vK","AM9PBG","ysbwsvaGsvqGtwfUywDLCIaOkZiPiq","8j+QTsa","y2vSzwjYyxrLq2HHBgXLBMDLCW","r29SzgvUifzjuca","zxHPDej1DhrVBG","8j+oRYa","pc9ZCgfUpG","BgLNAhrPBMC","zMfJDgLVBG","CMfKAw9cDxr0B24","C3bLzwrmAw5LCW","ufjjwa","C3rYB25N","8j+APYbvBMLVBIbcyxjYAwnHzguGzgvWBg95zwq","8j+mTU+4JYa","C3bSAxq","v0foveve","qMLRzq","u1bjq1K","4PQHieHpteqGu1bbq0u","yxv0B1nJB3jL","C2v0tMLNAhq","BxvSDgKTCgfUzwW","8j+AKYdIGRK1mdaGq2HHBgXHBIeGrNjVEMvU","ywrKrxzLBNrmAxn0zw5LCG","u3DPDgnOihrVief1Dg8GuMLJA3nOyxCG8j+BUG","r2fYywDLimk3ienHCMvLCIbZDgfYCYb1BMXVy2SGC2TPBNm","y2HHBgXHBNm","z2fYywDLvgL0Bgu","zgvYyNK","y2HHChbHBc1ZDgf0Dxm","uevex0jvtva","C3vYz2u","C2H1DhrLCNmTDg9Nz2XL","Dg9VBhm","z2v0rwXLBwvUDej5swq","z2fYywDL","C2nHBgvyka","ihDPDgGGysbJAgfWCgfSiq","C3rHCNrcDxr0B24","revmsvzfuLK","B3bLBLn1Bw1HCNK","ugfZC2vUz2vYie9UyM9HCMqH","Bw9Kzq","C3rHCNm","Bg9JAY10yxjNzxq","Dg9Nz2XLCW","Dgf4AuXHzMrHu3f1ywq","C3DPDgnOvgLTzxi","CgfYzw50rwXLBwvUDa","Bxv0zuj1DhrVBG","C2HVD1rVB2XZ","Dg9VBhmTDg9Nz2XL","zMXVB3i","C3rYzwfRCW","imk3ihrHCcbPDcbVBIb0AguGBwfW","A2LSBgzLzwq","CM91Dgu","s2v5uG","DhjHBNnMB3jT","CMvUzgvYr2fYywDL","y3jLyxrLrwXLBwvUDa","q0Xfqvi","CxvLCNLtzwXLy3rVCG","y2XVC2u","y29UDhjVBhm","CMfKAw8TDg9Nz2XL","mNGGvhvYyM8GtwfKBMvZCW","C2vSzKnOyxbWywW","D2LUBMvY","Dg9HC3q","BgLUzwfYlwDYywrPzw50kdeZnwrLzYWG","su5urvjdrvbu","BM90Awz5","B3zLCNrPBwu","D3jPDgvuzxH0","mEkaKZqGue0Gu2H1DhrLCNmGrg93BG","u0nbvfrfuG","zgf0yxnLDa","CgfKu3rHCNq","q0Hbufbbtf9tvfvo","BgvUz3rO","rgvTB2XPDgLVBIbezxjIEq","DxbKyxrLugLSBa","ihb1BgXLzcbVzMyGysbet1vcteuGrevmsvzfuLKGkcSZkse","BwvZC2fNzq","8j+PTca","rLjfrv9qqvnt","CgXHEwvYq291BNq","yNv0Dg9UCW","y2HHChbHBfn0yxr1CW","uMvTyxrJAcbVBMnLigv2zxj5igrYAxzLCIbPCYbYzwfKEsaO","y2HLy2TLza","Dgf1BNruB2DNBgu","ks4k8j+pHsbnEsbqDw5LCMKGCMfUAZOG","z2f1z2uTzMLSBa","DgvHBvnJB3jLCW","icHcAwTLC+kaK0f1Dg9ZksbVBIa","C2TPBKzVCG","CM9Szq","ihDPDgGGysbgtfLjtKCGq0Hbufbbtce","ChjLDMvUDerLzMf1Bhq","ihrHA2vZigL0ia","r3jHBMqGuhjPEa","8j+oRYbiDw50Aw5NihLVDxiGBg9JA2vKiejPA2uGWRCG","yM9KEq","DgLSDa","C2HHCMu","Ag9YBG","y29YCMLKB3i","rhjVCcbAB25Lia","C3rHDhvZ","y2XVC2vZDa","iqRWN5U6ia","AhLWB3q","D2vHDgHLCG","DhvYyM8","yMLUzfnLDhrPBMDZ","B3zLCNrPBwvcyw5Uzxi","C2HPzwXKzwq","DMfSDwu","igrLBgL2zxjLzca","8j+AKYa","qKLlrq","ihnSyxbWzwqG","y29UDgfPBNm","cKPVAw4GBxKGC3f1ywq6ia","C3vTBwfYEq","oIbAzwjYysbdCM9ZC2LUzYbgAw5LisaOlteGuhqP","8j+yNca","CgvYzM9YBwfUy2u","8j+uHYbnDxrLigf1zgLV","C3vTBwfYEs10AxrSzq","C2TPBG","B3bLBG","ww91ihDLCMuGAw52AxrLzceGugLJAYbHihnXDwfKigfUzcbZDgfYDc4","ChjLCgvUza","BMv4DeXPBMu","y2XLyxi","zgvSAxzLCNK","q29WEsbMywLSzwq","B25oAwDODa","C2HVDW","8j+sPsa","Bg9JA2vK","DgL0Bgu","Ag9YBI1WCMv2Awv3","8j+mTU+4JYbwywrHifbHDIbtAgLLBgqGDxa","DgHLierLCMj5","8j+uIIbvBM11DguGyxvKAw8","8j+tOYbuCMfMzMLJifbVBgLJzsbxAgLZDgXLiq","mty4ndC1ndbSChjcBe0","AgLNAa","BMfRyq","v2fPDgLUzYbMB3iGEw91CIbUzxH0igjVB2TPBMFIGky","8j+tUYbsywrPBYbVzMy","CMfUA0XPBMu","Bwf4","B2zMC2v0v2LKDgG","ywrK","B25tDgfYDa","Ahr0Chm6lY93ys5Tzs8/Dgv4Dd0","Dgf4AuXHzMrHtxv0zwq","zMLSDgvY","DgfYz2v0","igDYywjIzwqG","C2vSzwn0","yxbWzw5K","y2vPBa","i2nOyw9ZigLUChv0w3r5Cgu9iMnOzwnRyM94iL0SicnZAhv0DgvYCY10B2DNBgu","D2HPC3rSAw5N","z2f1z2vgAwXS","Aw5JBhvKzxm","CgfZC2vUz2vYCW","C2HVD01Vzgu","uhvUzq","CM9VDa","igLZie1pu1qGv0foveveisaRmYbIB3vUDhKGB24GDgHLBq","rgvYyNK","C3DPDgnO","yMLUzfbSyxrL","Dg9VBhnuB2DNBgu","8j+tOIa","igrYB3bWzwqGB2zMihrOzsbhB2XKzw4GvKLqiq","B25dyw1LCMe","sw5MAw5PDguGq2HHChbHBhm","8j+uKIa","Dg9Nz2XLlw5Pz2H0","q09ntvvurvi","zgf5","CM91BMq","CxvLCNLtzwXLy3rVCKfSBa","CM9VBunVzgu","Cg9PBNrZ","BwLZC2LVBG","qK9pu1q","BMfTzq","8j+sSdj4ica","D2vHDgHLCKj1DhrVBG","q29WAwvKiq","DxbKyxrLrhjPDMvY","Aw5WDxrBDMfSDwvDoMnOzwnRzwq","Bgv2zwW","8j+oRYbvtKLptIbuqvjhrvq6ia","y2HHChbHBc1IDxr0B24","yMfKz2vuzxH0","ChjVBxb0","zMvLzeXPBMvZ","yNv0Dg9U","C3rHDhm","4PQHifn1zgrLBIbKzwf0Aa","CM9VBs1JB2rL","B3jPz2LU","Dw5PB25uyxjNzxq","C2v0DgLUz3mTB3bLBG","ueLds1vq","ihnLDcb1CcbHifvosu9oie5bs0eGzM9Yia","ugvYBwfUzw50ie1VBNnVB24","y29Kzq","rxnJyxbL","C2v0qNvZEq","zgL2","DhLWzq","CgXHEs1Hz2fPBG","imk3ig5LEhqGkfqP","C3f1ywq","CMvUzgvYq2HHBgXLBMDLCW","4PQHifnmsurfiokwSIbvua","CgLSBa","CMfKAw9uB2DNBgu","lIbeB24NDcbNzxqGCMfTBwvKiq","mZuXnJHWBxrPCu0","z2fYywDLlxrPDgXL","B250B3vJAhn0yxj0","sg9Wig9Uisa","8j+PTcbdAgfWCgfSigLUia","zMXHDa","zNjVBq","rKLwrv9tvefs","nezkBevWzq","Aw5Zzxj0qMvMB3jL","p3jVB209","DM90zwq","BwfW","C3DPDgnOqNv0Dg9U","Dg9Nz2XL","B25sywrPBW","Bw9Kzxm","CgXHEufNywLU","8j+QPYbqDw5LCMKGugf0AsbSywLK","v0fjveLorW","tu9ou09ptG","DhjPBq","C2nVCMuTyxv0BW","ww91","8j+BNIbqDw5LCMKGugf0AtOGzMXHDcb0ExjLCYe","zM9JDxm","8j+mP++4JYbqzxjTyw5LBNqGtw9UC29VBG","nhy0","svrFtufoquDfuG","C2v0DgLUz3m","y2HHCMDPBMC","Bxv0zwq","zNjLzxPL","y2HHB3mTy2HPCa","uMfTihrOzsbwsvaNCYbbDxrVisa","t1zfuLrjtuu","DgLJA3m","q0Hbufbbtf9ct05l","lIbeB2rNzsb0AguGqxv0B3mH","ChjLC3nqBgf5qwDHAw4","B25dB250CM9S","Aw5WDxq","qKLh","qxv0BYa","isaRmG","8j+rKsa","CMvWzwf0","Dg9Nz2XLlw11Dgu","Dgv4DenVBNrLBNq","yMfKz2u","y2HHB3ndAgLW","qK9vtLrz","CMfUAW","zhjPDMvYlw5HBwu","C2XVDW","D2LU","y2HHChbHBej1DhrVBG","oIb0B28GzMfZDcb0BYbNCMfIiq","yw5UB3vUy2u","ihbHC3nLBMDLCI4GtuvurviGre9xtIe","ipcFM7O","B25tD2L0y2G","yMLRzvnJB3jL","Dgf1BNqTDg9Nz2XL","AgLKzgvU","mte0ndm1ruLpB0jW","y2XVC2vtDw1Tyxj5","CMvMCMvZAa","8j+PTcbdAgfWCgfSihn0Dw4H","C2HVD01VzgfS","8j+AQcbtBg93zwqGzg93BG","8j+AQcbtvureru4GrevbveGHifrOzsbUzxH0igrYB3aTB2zMihDPBNmH","8j+AQcbpvKvsveLnrsbmquzeqseGqM9ZCYbbDxrVCYbHCMuGB3v0lIbozxH0ihbVAw50ihDPBNmH","C2HVD1rHDw50CW","Ew91ia","B25szxn1Bwu","B3zLCMXHEq","AhjLzG","mtCZota5nfDRBfj0CW","C2v0qxr0CMLIDxrL","CMfKAw8TChjLzG","Aw50zxjJzxb0Aw9U","u1rsrufl","B25xzwf0AgvY","BMLNAhq","B3DUzxi","CMvZDw1L","y29WEq","DgHLBG","C2v0uMfKAw8","BMLNAhrcDxr0B24","z2f1z2uTBgfIzwW","w2rHDgeTDMfSDwu9iG","C3r5Bgu","CMvZDwX0t3bLBG","Ew91CG","8j+ALca","CMfKAw8","CMvTyxrJAfnLy29Uzhm","8j+APYa","B25tDw1Tyxj5","vevbu0u","y2fTzxjHqNv0Dg9U","B25fEgL0","C3rPy2TLCG","zM9YrwfJAa","q0Hbufbbtf9dqvrdsa","yMfJA2DYB3vUza","4PIfigLUienHCMvLCIbmzxzLBhmGDg8GDw5SB2nRia","8j+sSca","yxjPys12ywX1zw5VDW","4O+X77Ipia","y29UDhjVBc1ZDhLSzq","mJe3nZu1uMnwAxrh","y2HPBgrYzw4","igDYywjIzwqGDgHLieDVBgrLBIbwsvaH","4PIvien1DhrPBMCGq2HHAsb0DxjIBYa","z2f1z2vmywjLBa","ifHq","Dgf4AuXHzMrHv2vHDgHLCG","8j+oRYbmB2nRigeGqMLRzsaOvcK","q0Hbufbbtfm","idu1jsWG","nde4ndaXAhjZtvnl","zxHPDc1SB2jIEq","y2HHAq","ifzjucbKCM9Wlw9MzNmGB24G","8j+BUIa","qsbUzxCGCM91BMqGAgfZigjLz3vUlIbuyxaGugXHEsbbz2fPBIb0BYbKCML2zs4","B25nDxrL","igDVDcbHiokcUtuWmcbdsefmtefoiq","8j+tOIbtB25PyYbiB3jUicHtCgfJzsKGD29IyMXLCYbcAwTLCYbQDxn0igfOzwfK","8j+pJE+4JYa","ihrHA2vZihrOzsbezw1VBgL0Aw9UierLCMj5ihDPDgGG","y2HHChbHBa","A2v5zg93BG","4PQHifnusunlifvq","u0HvvfrfuLm","ywn0B3i","C3DHDgnO","8j+pHIa","r0HfuKfp","y29WEs1PBNzPDgu","revsqLK","ignSywLTzwqGDgHLicSZie1fr0eGqK9vtLrzig9Uia","AhvK","CM9VBq","re9vqKXf","z3jHCgHPy3m","q0HbteXbtG","yxjPys1ZzwXLy3rLza","y2XLyxjuAw1LB3v0","yM9VC3q","8j+sVca","8j+tUcbbssbdq1rwiguTy2HHBgXHBMvKia","AgLKzq","yw5UB3vUy2vmAw5L","Dgf4AuXHzMrHvg9Nz2XLCW","B25rDwL0","zMXHC2HdB3b5","C2TPBKj1DhrVBNm","8j+tUYbsAwnRC2HHDYbgtsbVBG","C2XPy2u","B25hCMfWAgLJCW","Dgf4AuXHzMrHuMfKAw8","8j+mGca","C3rHCNq","imk3ia","C3vTBwfYEvrPDgXL","y2XPy2S","y2XPCgjVyxjK","Dgv4DgfYzwe","DhjHChm","qxv0BYbsAwnRC2HHDYbvBMLVBG","DgvSzw1LDhj5","ysbuB3vYAxn0igfUzcbHBgWGDgHLigX1z2DHz2uGkcSYkse"];return xh=function(){return i},xh()}const sE=1500,rE=2800,aE=3e3,ex=R(377),Tg=1500,oE=3,cE=[R(739),R(778),R(608)],Dn=(i,t,e=!1)=>{const n=R;return i===Ir?n(609):i===t?n(456):e?n(476)+(i+1):(Ws(i)===J[n(651)]?n(667):n(795))+" "+((i>>1)+1)},lE=(i,t)=>i===t?R(528):Dn(i,t)+"'s";function hE({kind:i,actor:t,detail:e},n){const s=R,r=Dn(t,n,!0);switch(i){case z[s(417)]:return s(478)+r+s(548);case z[s(818)]:return s(635)+r+s(385);case z[s(855)]:return s(345)+r+s(752)+Dn(e,n,!0)+"!";case z[s(858)]:return s(864)+r+s(683)+Dn(e,n,!0)+s(816);case z[s(468)]:return s(504);default:return null}}function fE(i,t,e){const n=R,s=e?hE(i,t):null;if(s)return s;const{kind:r,actor:a,detail:o}=i,c=Dn(a,t,e);switch(r){case z[n(417)]:return o===si[n(461)]?n(586)+c+n(738):"";case z[n(818)]:return n(635)+c+n(323)+cE[o];case z[n(539)]:return n(864)+c+n(326)+Dn(o,t)+n(302);case z[n(858)]:return n(864)+c+n(683)+Dn(o,t)+n(816);case z[n(850)]:return n(560)+c+n(367)+lE(o,t)+n(492);case z[n(574)]:return n(622)+Dn(o,t)+n(643);case z[n(515)]:return n(720)+c+n(477);case z[n(582)]:return n(324)+c+n(563);case z[n(794)]:return n(478)+c+n(379);case z[n(484)]:return n(542)+c+n(577)+Dn(o,t)+"!";case z[n(580)]:return n(779)+c+n(862);case z[n(775)]:return n(529)+c+n(717);case z[n(809)]:return n(693)+c+n(330);case z[n(865)]:return n(764)+c+n(751);case z[n(721)]:return n(748)+c+n(772);case z[n(796)]:return n(792)+c+n(705)+Dn(o,t)+"!";case z[n(613)]:return n(587)+c+"!";case z[n(468)]:return n(505);case z[n(757)]:return n(532)+c+n(418)+Dn(o,t)+"!";case z[n(440)]:return"⭐ "+c+n(639);case z[n(534)]:return n(331)+c+n(654)+Dn(o,t)+n(490);case z[n(696)]:return n(384)+c+n(640)+Dn(o,t)+n(682);default:return""}}const uE=[R(606),R(632)],_n={night:R(710),weather:R(552),controls:R(697),toggles:R(590),squad:R(825),radio:R(597),muted:R(364),graphics:R(666),mode:R(627)},dE=200,pE=60,xE=700,mE=.3,nx=3,gE=[[Ce[R(576)],R(860)],[Ce[R(554)],R(387)],[Ce[R(716)],R(845)],[Ce[R(453)],R(419)],[Ce[R(475)],R(460)],[Ce[R(789)],R(305)],[Ce[R(570)],R(854)]];function _E({points:i,playerCount:t},e){const n=R;let s=0;for(let a=0;a<t;a++)s=Math[n(359)](s,i[a]);const r=e>=0?n(507)+i[e]+n(600):"";return n(681)+r+n(768)+s+n(674)+T1}function Z(i){const t=R,e=document[t(813)](i);if(!e)throw new Error(t(745)+i);return e}function Yt(i,t){const e=R;i[e(481)]!==t&&(i[e(481)]=t)}async function vE(i){const t=R;if(navigator[t(603)])return navigator[t(603)][t(853)](i);const e=document[t(839)](t(604));e[t(322)]=i,document[t(307)][t(730)](e),e[t(368)]();const n=document[t(762)](t(520));if(e[t(750)](),!n)throw new Error(t(342))}function ao(i,t){const e=R;i[e(802)](e(629),n=>{n[e(303)](),t()}),i[e(802)](e(602),n=>{n[e(684)]===0&&t()})}function Ts(i,t){i=i-299;const e=xh();let n=e[i];if(Ts.tpJbPv===void 0){var s=function(c){const l="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let h="",f="";for(let u=0,d,p,_=0;p=c.charAt(_++);~p&&(d=u%4?d*64+p:p,u++%4)?h+=String.fromCharCode(255&d>>(-2*u&6)):0)p=l.indexOf(p);for(let u=0,d=h.length;u<d;u++)f+="%"+("00"+h.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(f)};Ts.AAziWg=s,Ts.psjSxv={},Ts.tpJbPv=!0}const r=e[0],a=i+r,o=Ts.psjSxv[a];return o?n=o:(n=Ts.AAziWg(n),Ts.psjSxv[a]=n),n}function oo(i,t,e){const n=R;for(const s of i[n(393)](n(410)))s[n(512)](e,String(s===t))}class ME{[R(786)]=J[R(325)];[R(517)]=!1;[R(317)]=rn[R(840)];[R(308)]=!1;[R(747)]=!1;[R(332)]=!1;[R(530)]=!1;[R(464)]=!1;[R(362)]=()=>{};[R(473)]=()=>{};[R(596)]=()=>{};[R(623)]=()=>{};[R(726)]=()=>{};[R(509)]=Z(R(509));[R(863)]=Z(R(863));[R(420)]=Z(R(413));[R(835)]=Z(R(835));[R(817)]=Z(R(599));[R(848)]=Z(R(848));[R(614)]=0;[R(806)]=Z(R(434));[R(358)]=Z(R(649));[R(593)];[R(462)]=Z(R(462));constructor(){const t=R;for(const[r,a]of qs[t(708)]()){const o=new Option(a[t(398)]+": "+a[t(835)],String(r));a[t(311)]?this[t(835)][t(442)](o,this[t(835)][t(755)][r-Wd]??null):this[t(835)][t(361)](o)}this[t(835)][t(322)]=String(Wd),this[t(835)][t(802)](t(729),()=>this[t(623)]());const e=Z(t(449));this[t(677)](e,t(410),r=>{const a=t;this[a(376)](r[a(856)][a(821)]===a(756)),Pn(_n[a(821)],r[a(856)][a(821)])}),this[t(376)](ti(_n[t(821)])===t(756));const n=Z(t(642));this[t(677)](n,t(734),r=>{const a=t;this[a(786)]=Number(r[a(856)][a(786)]),oo(n,r,a(698)),this[a(838)]()}),Z(t(416))[t(802)](t(602),()=>this[t(732)]()),this[t(593)]=[0,1,2][t(445)](r=>{const a=t,o=document[a(839)](a(410));return o[a(424)]=a(410),o[a(774)]=a(335),o[a(512)](a(301),a(530)),o[a(369)](document[a(839)]("i"),document[a(839)](a(790)),document[a(839)](a(736))),o[a(802)](a(602),()=>this[a(625)](r)),Z(a(814))[a(369)](o),o}),this[t(838)]();const s=Z(t(785));this[t(677)](s,t(410),r=>{const a=t;this[a(799)](r[a(856)][a(322)]===a(517)),Pn(_n[a(517)],r[a(856)][a(322)]),this[a(623)]()}),this[t(677)](Z(t(317)),t(410),r=>{const a=t;this[a(631)](r[a(856)][a(322)]===a(660)?rn[a(453)]:rn[a(840)]),Pn(_n[a(317)],r[a(856)][a(322)]),this[a(623)]()}),this[t(677)](Z(t(545)),t(410),r=>{const a=t;this[a(763)](r[a(856)][a(322)]),this[a(473)]()}),this[t(817)][t(802)](t(602),()=>this[t(362)]()),this[t(382)](),this[t(655)](),this[t(319)]()}[R(763)](t){const e=R;this[e(747)]=t===e(747),this[e(308)]=t===e(308);const n=this[e(747)]||this[e(308)]?t:e(867);Pn(_n[e(843)],n);const s=Z(e(545));oo(s,s[e(841)](e(525)+n+'"]'),e(776))}[R(319)](){const t=R;this[t(799)](ti(_n[t(517)])===t(517)),this[t(631)](ti(_n[t(317)])===t(660)?rn[t(453)]:rn[t(840)]),this[t(763)](ti(_n[t(843)]));const e=Z(t(581)),n=()=>{const c=t,l=this[c(332)]?c(332):c(354);oo(e,e[c(841)](c(525)+l+'"]'),c(776))};this[t(332)]=ti(_n[t(581)])===t(332),n(),this[t(677)](e,t(410),c=>{const l=t;this[l(332)]=c[l(856)][l(322)]===l(332),Pn(_n[l(581)],c[l(856)][l(322)]),n(),this[l(596)]()});const s=[...Z(t(462))[t(393)](t(371))],r=ti(_n[t(824)])[t(793)](",");for(const c of s){const l=c.id||c[t(322)];c[t(870)]=r[t(374)](l),c[t(802)](t(729),()=>{const h=t;Pn(_n[h(824)],s[h(365)](f=>f[h(870)])[h(445)](f=>f.id||f[h(322)])[h(777)](","))})}const a=Z(t(427));a[t(322)]=ti(_n[t(427)]),a[t(802)](t(474),()=>Pn(_n[t(427)],a[t(322)]));const o=(c,l,h)=>{const f=t,u=Z(c);u[f(870)]=ti(l)==="1",h(u[f(870)]),u[f(802)](f(729),()=>{const d=f;Pn(l,u[d(870)]?"1":"0"),h(u[d(870)]),this[d(726)]()})};o(t(513),_n[t(530)],c=>this[t(530)]=c),o(t(767),_n[t(464)],c=>this[t(464)]=c)}[R(618)](t,e){const n=R;this[n(530)]=t,this[n(464)]=e,Pn(_n[n(530)],t?"1":"0"),Pn(_n[n(464)],e?"1":"0"),Z(n(513))[n(870)]=t,Z(n(767))[n(870)]=e}[R(732)](){const t=R;this[t(838)](),this[t(727)](),this[t(462)][t(502)]()}[R(746)](){const t=R;this[t(462)][t(842)]()}get[R(686)](){return Zp()}get[R(537)](){return jp()}get[R(741)](){return $p()}get[R(725)](){const t=R;let e=Z(t(679))[t(870)]?Ce[t(789)]:0;Z(t(811))[t(870)]&&(e|=Ce[t(570)]);for(const n of Z(t(703))[t(393)](t(403)))e|=Number(n[t(322)])||0;return e}get[R(427)](){const t=R;return z2(Z(t(427))[t(322)])}[R(636)]=()=>{};[R(655)](){const t=R,e=Z(t(310));zf[t(538)]((s,r)=>e[t(361)](new Option(s,String(r)))),this[t(727)]();const n=()=>this[t(636)](Number(e[t(322)]));e[t(802)](t(729),()=>{Yb(Number(e[t(322)])),n()}),Z(t(348))[t(802)](t(602),n)}[R(727)](){const t=R,e=Z(t(310)),n=Qo(kr());zf[t(538)]((s,r)=>{const a=t,o=e[a(755)][r];o[a(637)]=n<Ff[r],o[a(709)]=o[a(637)]?a(388)+s+" ("+Ff[r]+"★)":s}),e[t(322)]=String(gg())}[R(382)](){const t=R,e=Z(t(686));e[t(322)]=Zp(),e[t(802)](t(474),()=>{const r=t;e[r(322)]=cc(e[r(322)]),Vb(e[r(322)])});const n=Z(t(537));ka[t(538)]((r,a)=>n[t(361)](new Option(r,String(a)))),n[t(322)]=String(jp()),n[t(802)](t(729),()=>Wb(Number(n[t(322)])));const s=Z(t(486));s[t(322)]=$p(),s[t(802)](t(474),()=>Xb(s[t(322)]))}[R(428)](){const t=R,e=Ag(),n=wg(e);Z(t(712))[t(765)](...$u(e)[t(445)](({text:r,target:a},o)=>{const c=t,l=document[c(839)]("li"),h=document[c(839)](c(633));h[c(481)]=(n[o]===a?"✅ ":"")+r;const f=document[c(839)](c(691));f[c(359)]=a,f[c(322)]=n[o];const u=document[c(839)](c(736));return u[c(481)]=n[o]+"/"+a,l[c(369)](h,f,u),l}))}get[R(744)](){const t=R;return Number(this[t(835)][t(322)])}[R(631)](t){const e=R;this[e(317)]=t;const n=Z(e(317)),s=n[e(841)](e(525)+(t===rn[e(453)]?e(660):e(340))+'"]');oo(n,s,e(776))}[R(799)](t){const e=R;this[e(517)]=t;const n=Z(e(785)),s=n[e(841)](e(525)+e(t?517:391)+'"]');oo(n,s,e(776))}get[R(394)](){const t=R;return this[t(420)][t(322)][t(454)]()[t(773)]()}[R(652)](t){const e=R;this[e(376)](!0),this[e(420)][e(322)]=t[e(595)](0,4)[e(773)](),this[e(695)](e(337))}[R(376)](t){const e=R;Z(e(800))[e(497)]=!t,Z(e(648))[e(497)]=t;for(const n of Z(e(449))[e(393)](e(410)))n[e(512)](e(583),String(n[e(856)][e(821)]===e(756)===t))}[R(695)](t){Yt(this[R(863)],t)}[R(422)](t){const e=R;this[e(817)][e(637)]=t}set[R(735)](t){const e=R;this[e(509)][e(497)]=!t,t&&this[e(838)]()}[R(300)](t){return Qp(t)}[R(625)](t){const e=R,n=ph[this[e(786)]][t];Qb(this[e(786)],t)?this[e(838)]():this[e(851)](e(678)+n[e(822)]+e(541)+n[e(398)]+".")}[R(838)](){const t=R;this[t(428)]();const e=kr(),n=hg(e.xp);Yt(this[t(358)],t(675)+n[t(404)]+" "+n[t(347)]+t(600)+e.xp+t(706)+Qo(e)+t(702));const s=Qp(this[t(786)]);Yt(this[t(806)],t(804)),ph[this[t(786)]][t(538)]((r,a)=>{const o=t,c=this[o(593)][a],[l,h,f]=c[o(547)],u=!ju(r);c[o(512)](o(698),String(a===s)),c[o(689)][o(447)](o(346),u),l[o(526)][o(540)]=o(849)+r[o(572)][0]+o(555)+r[o(572)][1]+o(704),Yt(h,r[o(398)]),Yt(f,u?o(388)+r[o(822)]+"★":o(a===s?672:656))})}[R(677)](t,e,n){const s=R;t[s(802)](s(602),r=>{const a=s,o=r[a(366)][a(314)](e);o&&n(o)})}[R(851)](t){const e=R;this[e(848)][e(481)]=t,this[e(848)][e(497)]=!1,window[e(584)](this[e(614)]),this[e(614)]=window[e(619)](()=>this[e(848)][e(497)]=!0,rE)}}class SE{[R(508)]=()=>{};[R(494)]=()=>{};[R(343)]=()=>{};[R(516)]=()=>{};[R(448)]=()=>{};[R(562)]=()=>{};[R(591)]=()=>{};[R(378)]=Z(R(760));[R(519)]=Z(R(519));[R(446)]=Z(R(381));[R(523)]=Z(R(389));[R(828)]=Z(R(480));[R(400)]=Z(R(624));[R(787)]=Z(R(707));[R(826)]=0;constructor(){const t=R;this[t(519)][t(802)](t(602),()=>this[t(508)]()),this[t(446)][t(802)](t(602),()=>{const e=t;this[e(446)][e(637)]=!0,window[e(584)](this[e(826)]),this[e(826)]=window[e(619)](()=>this[e(446)][e(637)]=!1,aE),this[e(494)]()}),this[t(523)][t(802)](t(602),()=>this[t(343)]()),this[t(400)][t(802)](t(602),()=>this[t(516)]()),this[t(787)][t(802)](t(602),()=>this[t(448)]()),this[t(828)][t(802)](t(602),()=>this[t(562)]()),Z(t(728))[t(802)](t(602),()=>this[t(591)]())}get[R(336)](){const t=R;return!this[t(378)][t(497)]}[R(344)](t,e){const n=R;this[n(500)](t,e),this[n(378)][n(497)]=!1,this[n(519)][n(458)]()}[R(500)](t,{night:e,muted:n,weather:s,radio:r,mods:a}){const o=R;this[o(446)][o(497)]=(a&Ce[o(576)])!==0,Yt(this[o(446)],t===J[o(325)]?o(803):o(617)),Yt(this[o(523)],o(e?634:657));const c=(a&Ce[o(453)])!==0;this[o(400)][o(637)]=c;const l=s===rn[o(453)]?o(770):o(626);Yt(this[o(400)],c?o(459):l),Yt(this[o(787)],o(r?357:594)),Yt(this[o(828)],o(n?351:333))}[R(588)](){const t=R;this[t(378)][t(497)]=!0}}class bE{[R(714)]=()=>{};[R(448)]=()=>{};[R(386)]=()=>{};[R(535)]=Z(R(688));[R(607)]=Z(R(607));[R(832)]=Z(R(641));[R(483)]=Z(R(466));[R(807)]=!1;[R(431)]=Z(R(844));[R(409)]=Array[R(439)]({length:oE},()=>{const t=R,e=document[t(839)](t(423));return Z(t(834))[t(369)](e),e});[R(339)]=0;[R(731)]=0;[R(871)]=Z(R(496));[R(701)]=Z(R(687));[R(485)]=Z(R(485));[R(411)]=D0();[R(718)]=!1;[R(378)]=Z(R(578));[R(579)]=Z(R(579));[R(520)]=Z(R(575));[R(495)]=Z(R(644));[R(798)]=Z(R(455));[R(313)]=Z(R(313));[R(771)]=Z(R(771));[R(680)]=Z(R(680));[R(373)]=Z(R(873));[R(550)]=Z(R(524));[R(430)]=Z(R(430));[R(810)]=Z(R(810));[R(812)]=Z(R(812));[R(383)]=Z(R(830));[R(396)]="";[R(482)]=Z(R(482));[R(329)]=Z(R(329));[R(601)]=Z(R(334));[R(309)]=Z(R(309));[R(694)]=Z(R(694));[R(450)]=Z(R(425));[R(782)]=Z(R(557));[R(444)]=!1;[R(533)]=()=>{};[R(647)]=()=>{};[R(536)]=()=>{};[R(868)]=Z(R(808));[R(489)]=Z(R(406));[R(620)]=Z(R(355));[R(719)]=Z(R(823));[R(445)]=qs[0];[R(610)]="";[R(847)]=Ye;[R(645)]=Z(R(645));[R(320)]=Z(R(852));[R(660)]=!1;constructor(){const t=R;this[t(520)][t(802)](t(602),()=>{const e=t;this[e(520)][e(749)](),vE(this[e(610)])[e(521)](()=>this[e(592)](e(401)),()=>window[e(408)](e(690),this[e(610)]))}),ao(this[t(871)],()=>this[t(506)](!!this[t(701)][t(497)])),this[t(450)][t(802)](t(602),()=>this[t(472)]()),this[t(782)][t(802)](t(602),()=>this[t(536)]()),ao(this[t(431)],()=>this[t(448)]()),ao(this[t(535)],()=>this[t(386)]()),ao(this[t(383)],()=>this[t(829)](!!this[t(812)][t(497)])),Fa[t(538)]((e,n)=>{const s=t,r=document[s(839)](s(410));r[s(424)]=s(410),r[s(685)]=s(628)+y1[n]+s(753)+(n+1)+s(600)+e+s(784),ao(r,()=>{const a=s;this[a(506)](!1),this[a(714)](n+1)}),this[s(701)][s(369)](r)}),window[t(802)](t(568),e=>{const n=t;this[n(378)][n(497)]||e[n(479)]||(e[n(420)]===n(836)?this[n(506)](!!this[n(701)][n(497)]):(/^(Digit|Numpad)[1-6]$/[n(743)](e[n(420)])||e[n(420)]===n(421))&&this[n(506)](!1))})}[R(506)](t){const e=R;this[e(701)][e(497)]=!t,this[e(871)][e(512)](e(670),String(t))}[R(522)](t){const e=R;this[e(431)][e(512)](e(776),String(t))}[R(788)](t){const e=R;this[e(832)][e(689)][e(447)](e(740),t>0),this[e(832)][e(689)][e(447)](e(585),t>1)}[R(589)](t){const e=R,n=this[e(409)][this[e(339)]];this[e(339)]=(this[e(339)]+1)%this[e(409)][e(859)],n[e(481)]=t,n[e(827)][e(338)](n),n[e(689)][e(750)](e(344)),n[e(360)],n[e(689)][e(361)](e(344))}[R(754)](t,e){const n=R;if(t[n(571)]===e){nE(this[n(411)],t[n(611)]);const r=this[n(663)](t);r&&tx(r)&&this[n(780)]()}const s=fE(t,e,this[n(807)]);s&&this[n(589)](s)}[R(663)]({kind:t,detail:e}){const n=R;switch(t){case z[n(818)]:return{kind:n(341),vip:e!==si[n(390)],monsoon:this[n(660)]};case z[n(539)]:case z[n(858)]:case z[n(470)]:return{kind:n(567)};case z[n(850)]:case z[n(574)]:case z[n(855)]:case z[n(484)]:return{kind:n(514)};default:return null}}[R(829)](t){const e=R;this[e(812)][e(497)]=!t,this[e(383)][e(512)](e(670),String(t)),t||this[e(506)](!1)}[R(758)](){const t=R;window[t(584)](this[t(731)]),this[t(499)]()}get[R(527)](){const t=R;return!this[t(329)][t(497)]}[R(344)](t,e,n){const s=R;this[s(445)]=e,this[s(807)]=(n&Ce[s(576)])!==0,this[s(607)][s(689)][s(447)](s(807),this[s(807)]);const r=gE[s(365)](([a])=>n&a)[s(445)](([,a])=>a);this[s(483)][s(497)]=!r[s(859)],Yt(this[s(483)],s(598)+r[s(777)](s(600))),this[s(847)]=Ye,this[s(718)]=!1,window[s(584)](this[s(731)]),this[s(444)]&&this[s(499)](),this[s(829)](!1),this[s(610)]=""+location[s(414)]+location[s(676)]+s(443)+t,Yt(this[s(579)],t),this[s(378)][s(497)]=!1}[R(588)](){const t=R;this[t(378)][t(497)]=!0,this[t(411)]=D0(),this[t(758)]();for(const e of this[t(409)])e[t(689)][t(750)](t(344))}[R(722)](t,e,n,s,r){const a=R;this[a(660)]=t[a(317)]===rn[a(453)],Yt(this[a(495)],String(t[a(874)][J[a(325)]])),Yt(this[a(798)],String(t[a(874)][J[a(651)]]));const o=Math[a(831)](t[a(645)]/60),c=String(t[a(645)]%60)[a(857)](2,"0");Yt(this[a(645)],t[a(852)]?a(412):a(544)+o+":"+c),this[a(320)][a(497)]=!t[a(852)]||t[a(847)]!==Ye;let l=0;for(let h=0;h<t[a(866)];h++)t[a(766)][h][a(715)]&&l++;Yt(this[a(313)],this[a(807)]?_E(t,e):l===0?a(769):l===1?a(820):l+a(700)),e>=0?this[a(402)](t,e,n,s,r):Yt(this[a(771)],""),this[a(861)](t),this[a(659)](t,e)}[R(861)](t){const e=R;let n=this[e(396)];if(!n){const r=t[e(852)]?e(412):String(Math[e(831)](t[e(645)]/60))[e(857)](2,"0")+":"+String(t[e(645)]%60)[e(857)](2,"0"),a=this[e(807)]?e(380):e(565)+t[e(874)][J[e(325)]]+e(615)+t[e(874)][J[e(651)]]+e(493);n=""+(this[e(810)][e(497)]?"":e(399))+r+e(665)+a}const s=this[e(771)][e(481)];Yt(this[e(430)],s?n+e(665)+s:n)}[R(402)](t,e,n,s,r){const a=R;Yt(this[a(771)],this[a(661)](t,e,n,s,r)),this[a(373)][a(526)][a(837)]=a(815)+n[a(585)]+")",this[a(680)][a(512)](a(543),String(Math[a(392)](n[a(585)]*100))),this[a(680)][a(689)][a(447)](a(646),n[a(646)]||n[a(318)]>0);const o=n[a(585)]>=mE&&!n[a(646)]&&n[a(318)]<=0&&n[a(558)]<=0&&n[a(487)]<=0&&n[a(724)]<=0&&n[a(465)]<=0;let c=a(397);o&&!(a(435)in window)?c=a(797):o&&(c=document[a(307)][a(689)][a(327)](a(747))?a(569):a(429)),Yt(this[a(550)],c);const l=this[a(407)](t,e,n);this[a(482)][a(497)]=!l,Yt(this[a(482)],l);const h=this[a(807)],f=t[a(766)][e][a(737)]===J[a(651)];if(this[a(489)][a(497)]=f||h,f)Yt(this[a(868)],h?"":a(564));else{const p=Math[a(370)](t[a(846)]);Yt(this[a(868)],p>0?a(437)+p+"s":a(658)),Yt(this[a(489)],p>0?p+"s":"🩴"),this[a(489)][a(689)][a(447)](a(463),p>0)}if(this[a(620)][a(497)]=!f||h,!f||h)return;const u=Math[a(370)](t[a(711)]),d=u===0&&t[a(415)]!==cs&&t[a(355)][a(469)]===0;Yt(this[a(620)],u>0?a(630)+u+"s":a(713)),this[a(620)][a(689)][a(447)](a(463),!d)}[R(661)](t,e,n,s,r){const a=R,o=t[a(766)][e],c=Math[a(392)](r)+" m";if(this[a(807)])return o[a(715)]?a(312)+c+a(432):s===nx?a(467)+c:a(781)+c;if(o[a(737)]===J[a(651)]){if(s===nx)return a(306)+c;const l=t[a(415)];return l===cs?a(612):a(405)+Dn(l,e)+a(833)}if(o[a(715)])return a(761)+c+a(471);for(let l=0;l<ke;l++){const h=t[a(375)][l];if(h[a(518)]===e&&!(h[a(673)]!==Zt[a(452)]||h[a(691)]<=0)&&!(Math[a(316)](h.x-n.x,h.z-n.z)>6))return a(436)+Math[a(392)](h[a(691)]*100)+"%"}return s?a(638)+c:a(356)}[R(659)](t,e){const n=R,{winner:s}=t;if(s!==this[n(847)]&&(this[n(847)]=s,window[n(584)](this[n(731)]),s!==Ye?(this[n(444)]=!1,this[n(491)](t,e),this[n(731)]=window[n(619)](()=>this[n(819)](),Tg)):(this[n(411)]=D0(),(this[n(444)]||e<0)&&this[n(499)]())),s===Ye){this[n(718)]=!0,this[n(329)][n(497)]||Yt(this[n(694)],n(561));return}const r=t[n(531)];Yt(this[n(694)],this[n(444)]?n(733)+r+"s)":n(869)+r+"s)")}[R(819)](){const t=R;this[t(450)][t(637)]=this[t(782)][t(637)]=!0,this[t(329)][t(497)]=!1,this[t(533)](!0),window[t(619)](()=>this[t(450)][t(637)]=this[t(782)][t(637)]=!1,xE)}[R(499)](){const t=R;this[t(329)][t(497)]||(this[t(329)][t(497)]=!0,this[t(533)](!1))}[R(472)](){const t=R;if(this[t(847)]===Ye)return this[t(499)]();this[t(444)]=!0,this[t(450)][t(637)]=!0,this[t(647)]()}[R(491)](t,e){const n=R,{winner:s}=t,r=this[n(807)]?Dn(s,-1,!0):uE[s],a=t[n(874)][J[n(325)]]+"–"+t[n(874)][J[n(651)]],o=this[n(807)]?r+n(566)+t[n(395)][s]+n(559)+this[n(445)][n(398)]:r+n(304)+a+n(299)+this[n(445)][n(398)];Yt(this[n(601)],r+n(616)+(this[n(807)]?n(350):ex)+"!");const c=e<0;if(this[n(309)][n(497)]=this[n(450)][n(497)]=c,c){Yt(this[n(485)],n(664));return}const l=iE(this[n(411)]),{vehicleClass:h}=t[n(766)][e],f=this[n(807)]?s===e:h===s;this[n(718)]&&(Sg(f?dE:pE),f&&tx({kind:n(488),challans:this[n(411)][n(805)],monsoon:this[n(660)]})&&this[n(780)]()),this[n(718)]=!1,Yt(this[n(485)],n(723)+l+n(692));const u=n(573)+r+n(653)+ex+n(315)+o+" ("+this[n(445)][n(835)]+n(872)+l+n(328)+this[n(610)];this[n(309)][n(510)]=n(363)+encodeURIComponent(u)}[R(668)](t,e,n){const s=R;let r=!1;for(let o=0;o<t[s(866)];o++){const c=t[s(766)][o];r||=c[s(715)]&&c[s(737)]===J[s(325)]}const a=!this[s(807)]&&e>=0&&t[s(766)][e][s(737)]===J[s(651)];this[s(719)][s(497)]=!a||!r,!this[s(719)][s(497)]&&Yt(this[s(719)],n<0?s(553):s(783)+Dn(n,e)+s(426))}[R(780)](){const t=R;this[t(589)](t(662)+bg+t(551))}[R(407)](t,e,n){const s=R;if(n[s(465)]>0)return s(801);if(n[s(724)]>0)return s(501);if(n[s(438)]>0)return s(457);if(n[s(487)]>0)return s(503);if(n[s(558)]>0)return s(549)+Math[s(370)](n[s(558)])+"s";if(n[s(318)]>0)return s(621)+Math[s(370)](n[s(318)])+"s";if(t[s(766)][e][s(321)])return s(349);if(t[s(766)][e][s(372)])return s(352);for(const r of t[s(605)])if(r[s(518)]===e)return s(451);for(const r of t[s(699)])if(r[s(518)]!==Ns&&r[s(518)]===e)return s(791);return""}[R(592)](t){const e=R;this[e(520)][e(481)]=t,setTimeout(()=>this[e(520)][e(481)]=e(742),sE)}}const EE=1600,AE=700;class wE{constructor(t,e){this.sound=t,this.host=e,Z("career-open").addEventListener("click",()=>this.open());for(const n of this.tabs.querySelectorAll("button"))n.addEventListener("click",()=>this.render(Number(n.dataset.track)));this.nextButton.addEventListener("click",()=>this.start(this.level.id)),this.retryButton.addEventListener("click",()=>this.start(this.level.id-1)),this.changeButton.addEventListener("click",()=>{this.host.leave(""),this.open()}),Z("level-menu").addEventListener("click",()=>this.host.leave("")),this.complete.addEventListener("cancel",n=>n.preventDefault())}sound;host;dialog=Z("career");complete=Z("level-complete");list=Z("level-list");tabs=Z("career-tabs");rankLine=Z("career-rank");nextButton=Z("level-next");retryButton=Z("level-retry");changeButton=Z("level-change");track=J.BIKE;level=null;match=null;done=0;horns=0;nakas=0;gheraos=0;wanted=0;penalties=0;stars=0;detail="";decided=!1;resultTimer=0;hudKey=-1;get active(){return this.match!==null}get showingResult(){return this.complete.open}open(){this.render(this.track),this.dialog.showModal()}render(t){this.track=t;for(const r of this.tabs.querySelectorAll("button"))r.setAttribute("aria-pressed",String(Number(r.dataset.track)===t));const e=kr(),n=hg(e.xp);Yt(this.rankLine,`LVL ${n.level} ${n.title} · ${e.xp} XP · ${Qo(e)}/60 ★`);const s=e[t];this.list.replaceChildren(...P0(t).map((r,a)=>{const o=document.createElement("li"),c=document.createElement("button");c.type="button",c.disabled=a>0&&s[a-1]===0;const l=document.createElement("strong");l.textContent=`${c.disabled?"🔒 ":""}${r.id}. ${r.area}`;const h=document.createElement("em");h.textContent="★".repeat(s[a])+"☆".repeat(3-s[a]);const f=document.createElement("small");return f.textContent=`${r.objective} · ${r.seconds}s · ${r.autos} AI Autos`,c.append(l,h,f),c.addEventListener("click",()=>{this.dialog.close(),this.start(a)}),o.append(c),o}))}start(t){const e=this.track,n=e===J.BIKE,s=P0(e)[t];this.reset(),this.level=s;const r=s.autos+(n?0:1),a=s.bikes+(n?1:0);let o=0;for(let h=0;h<8;h++)h>>1>=(h&1?a:r)&&(o|=1<<h);const c=n?1:0,l=new Lb("CAREER",s.map,{drive:Gb(c),mods:Ce.BIG,weather:s.monsoon?rn.MONSOON:rn.CLEAR,bench:o,endless:!0,bosses:s.bosses,onEvent:(h,f,u,d,p=0)=>this.record(l,c,h,f,u,d,p)});l.addHuman(e);for(const h of l.players)h.isBot&&h.vehicleClass===J.BIKE!==n&&Object.assign(h,{spec:{...h.spec,maxSpeed:h.spec.maxSpeed*s.pace}});this.match=this.host.play(l,c,s),this.crownWanted(),this.match.publish()}reset(){window.clearTimeout(this.resultTimer),this.complete.open&&this.complete.close(),this.match=null,this.done=this.horns=this.nakas=this.gheraos=this.wanted=this.penalties=this.stars=0,this.decided=!1,this.hudKey=-1,this.host.status("")}record(t,e,n,s,r,a,o){if(this.decided)return;const c=this.track===J.BIKE,l=s===e;if(n===z.CHALLAN||n===z.PED_BUMP)l&&this.penalties++;else if(c)l&&n===z.DELIVERY&&this.done++;else if(l&&n===z.SONIC)this.horns++;else if(l&&n===z.NAKA)this.nakas++;else if(l&&n===z.INTERCEPT)this.done++;else if(l&&n===z.BOUNTY)this.done++,this.wanted++;else if(n===z.GHERAO&&s!==Ir){const h=t.players[e];if(!l&&Math.hypot(h.x-r,h.z-a)>No)return;this.done++,this.gheraos++,t.players[o]?.crown&&this.wanted++}}crownWanted(){let t=(this.level.wanted??0)-this.wanted;const e=this.match.room.players;for(let n=1;t>0&&n<e.length;n+=2)e[n].benched||(e[n].crown=!0,t--)}met(){const t=this.level;return this.done>=t.goal&&this.horns>=(t.horns??0)&&this.nakas>=(t.nakas??0)&&this.gheraos>=(t.gheraos??0)&&this.wanted>=(t.wanted??0)}update(){const t=this.match;if(!t||this.decided)return;const e=this.level,n=t.room.serverTick*xe;if(e.wanted&&this.crownWanted(),this.met())return this.finish(!0,e.seconds-n);if(n>=e.seconds)return this.finish(!1,0);const s=Math.ceil(e.seconds-n),r=s*1e5+this.wanted*1e4+this.done*1e3+this.horns*100+this.nakas*10+this.gheraos;if(r===this.hudKey)return;this.hudKey=r;let a=`${this.done}/${e.goal} ${this.track===J.BIKE?"delivered":"stopped"}`;e.horns&&(a+=` · 📢 ${Math.min(this.horns,e.horns)}/${e.horns}`),e.nakas&&(a+=` · 🚧 ${Math.min(this.nakas,e.nakas)}/${e.nakas}`),e.gheraos&&(a+=` · 🤝 ${Math.min(this.gheraos,e.gheraos)}/${e.gheraos}`),e.wanted&&(a+=` · 👑 ${Math.min(this.wanted,e.wanted)}/${e.wanted}`);const o=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;this.host.status(`${o}  |  Score: ${a}`)}finish(t,e){if(this.decided=!0,this.match.paused=!0,this.host.freeze(),this.stars=Nb(t,this.penalties,e),t){const n=jb(this.track,this.level.id,this.stars);this.host.completed?.(this.level,this.level.seconds-e),this.sound.fanfare(),this.detail=`${this.penalties?`${this.penalties} penalties`:"No challans or fines"} · ${Math.ceil(e)}s to spare · +${n} XP`}else this.sound.grumble(),this.detail="Time up before the objective was met.";this.resultTimer=window.setTimeout(()=>this.showResult(),EE)}showResult(){const t=this.stars>0,{id:e}=this.level,n=e>=P0(this.track).length;Yt(Z("level-title"),t?`Level ${e} Complete!`:`Level ${e}: Time's Up!`),Yt(Z("level-stars"),"★".repeat(this.stars)+"☆".repeat(3-this.stars)),Yt(Z("level-detail"),this.detail),this.nextButton.hidden=!t||n,this.changeButton.hidden=t,this.retryButton.classList.toggle("primary",!t);const s=this.complete.querySelectorAll("button");for(const r of s)r.disabled=!0;this.complete.showModal(),window.setTimeout(()=>{for(const r of s)r.disabled=!1},AE)}}const ix=xe*1e3,TE=250;class Ju{constructor(t,e,n,s){this.room=t,this.slot=e,this.buffer=n,this.onSnapshot=s}room;slot;buffer;onSnapshot;input={ready:!0,send:t=>this.room.applyInput(this.slot,t)};paused=!1;accumulator=0;advance(t){if(this.paused)return this.buffer.pin(performance.now()-this.accumulator);for(this.accumulator=Math.min(this.accumulator+t,TE);this.accumulator>=ix;)this.accumulator-=ix,this.room.step(),this.publish()}publish(){const t=this.buffer.writeSlot;this.room.writeSnapshot(t),Rb(t,this.room.players[this.slot]);const e=performance.now()-this.accumulator;this.buffer.commit(e),this.buffer.pin(e),this.onSnapshot()}setWeather(t){this.room.setWeather(t)}switchFaction(){}queue(){}rematch(){}close(){this.paused=!0,this.input.ready=!1}}const yE=3200,CE=2500,RE=15,LE={[z.JCB]:"🚜 PMC JCB DIGGING AHEAD! DIVERSION!",[z.SUV]:"🎥 REEL SHOOT IN PROGRESS! ROAD BLOCKED!",[z.RTO_PATROL]:"🚓 RTO FLYING SQUAD on patrol!",[z.SURGE]:"💰 SURGE HOUR — ₹30 MINIMUM FARE! 2x points!",[z.CONVOY]:"🚨 VIP CONVOY! Tail the pilot jeep to skip red lights"},IE={[z.HELMET]:"⛑️ Safety Helmet on! Petrol is yours",[z.NO_HELMET]:"⛽ NO HELMET, NO PETROL!",[z.CCTV]:"📸 CLICK! AI E-CHALLAN!",[z.ESSAY]:"📜 FREE PASS collected!",[z.PED_BUMP]:"📝 Zebra Crossing Fine! (-1 Pt)",[z.TOWED]:"🚚 VEHICLE TOWED TO CHOWKI!",[z.MISAL]:"🌶️ KATAKIRR MISAL! Full kat power",[z.SPICY]:"🌶️ FULL KAT! SPICY HIT!",[z.ESCORT]:"🚨 VIP CONVOY ESCORT!",[z.LAND]:"🛫 FLYING LAFDA! +25% BOOST",[z.TAPRI]:"☕ FULL CUTTING OVERCHARGE!",[z.SLIPSTREAM]:"💨 SLIPSTREAM DRAFTING!",[z.MOOD]:"😠 Arre Aaram Se Bhau!",[z.FARE]:"🛺 Meter crossed ₹65! +1 fare bonus",[z.PLANK]:"🪵 JUGAAD PLANK! Two passengers fit",[z.RAID]:"🚔 RTO INSPECTION! Impounded",[z.CLOUT]:"📸 VIRAL CLOUT BOOST!",[z.WANTED]:"👑 You are MOST WANTED!",[z.NEAR_MISS]:"💨 CLOSE CALL! +25%",[z.FIVE_STAR]:"⭐ FIVE-STAR RIDE! +1 bonus point",[z.LANE_CLEAR]:"📣 SIDE DE! Lane cleared",[z.NAKA]:"🚧 UNION NAKA is up!"},N0=(i,t)=>i===Ir?"Boss Auto":i===t?"You":`${Ws(i)===J.AUTO?"Auto":"Bike"} ${(i>>1)+1}`;class PE{banner=Z("banner");meter=Z("auto-meter");fare=Z("fare");mood=Z("mood-fill");stars=Z("stars");surge=Z("surge");prix=Z("prix");card=Z("kalesh");cardText=Z("kalesh-text");cardIcon=Z("kalesh-icon");bannerTimer=0;cardTimer=0;flash=Z("flash");flashTimer=0;warmup=Z("warmup");alert(t){Yt(this.banner,t),this.banner.hidden=!1,window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>this.banner.hidden=!0,yE)}event(t,e){const{kind:n,actor:s,detail:r,distance:a}=t,o=n===z.FREE_PASS&&s===e?"📜 FREE PASS USED! NO FINE!":n===z.NAKA&&r===e?"🚧 UNION NAKA AHEAD! Take a bypass or a ramp!":n===z.SONIC&&r===e?"📢 SONIC HORN! Hold your line!":n===z.TEASE&&(s===e||r===e)?s===e?"😜 Too fast to grab! Slow them below 35% speed":"😜 Teased! Keep your speed up":LE[n]??(s===e?IE[n]:void 0);if(o&&this.alert(o),n===z.CCTV&&s===e&&(this.flash.hidden=!1,window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>this.flash.hidden=!0,220)),s!==e&&r!==e)return;const c=a>RE&&(n===z.CHAPPAL_CATCH||n===z.CHAPPAL_STUN);if(!c&&n!==z.GHERAO&&n!==z.BOUNTY)return;const l=c?"🩴💥":n===z.GHERAO?"🛺🚧🛺":"👑💰",h=c?"Long-range chappal":n===z.GHERAO?"Union Gherao":"+3 Bounty takedown";Yt(this.cardIcon,l),Yt(this.cardText,`${h}
${N0(s,e)} ➜ ${N0(r,e)} · ${a} m`),this.card.hidden=!1,window.clearTimeout(this.cardTimer),this.cardTimer=window.setTimeout(()=>this.card.hidden=!0,CE)}update(t,e){if(this.warmup.hidden=!t.warmup,t.warmup){const o=e>=0?` · ${t.selfSnacks} snacks = +${t.selfSnacks*10}% boost`:"";Yt(this.warmup,`🍔 FC ROAD WARM-UP · match in ${t.warmup}s${o}`)}let n=0,s=0,r=0;for(let o=0;o<t.passengers.length;o++){const c=t.passengers[o];if(c.state===Zt.CARRIED&&(c.carrier===e||c.fare>n)&&(n=c.fare,s=c.mood,c.carrier===e)){r=c.rating;break}}if(this.meter.hidden=!n&&!r,this.stars.hidden=!r,r&&(Yt(this.stars,`${(r/10).toFixed(1)} ★`),this.stars.classList.toggle("low",r<S1*10)),this.meter.hidden||(Yt(this.fare,`₹ ${n.toFixed(2)}`),this.mood.style.width=`${s}%`,this.mood.classList.toggle("grumpy",s<50)),this.surge.hidden=t.clock>E1||t.overtime||t.winner!==Ye,this.prix.hidden=!t.prixRound,!t.prixRound)return;const a=t.champion;Yt(this.prix,a!==zu?`🏆 PUNE GRAND PRIX CHAMPION: ${N0(a,e)}!`:`🏁 Grand Prix ${t.prixRound}/3${e>=0?` · your wins ${t.prixWins[e]}`:""}`)}reset(){this.banner.hidden=this.meter.hidden=this.card.hidden=this.surge.hidden=this.prix.hidden=!0,this.flash.hidden=this.warmup.hidden=!0}}const Qu="188",DE=0,sx=1,NE=2,Vo=1,UE=2,Oo=3,Hr=0,qn=1,pi=2,Ur=0,Wo=1,ps=2,rx=3,ax=4,OE=5,ba=100,BE=101,zE=102,FE=103,kE=104,HE=200,GE=201,VE=202,WE=203,yg=204,Cg=205,XE=206,KE=207,qE=208,YE=209,ZE=210,jE=211,$E=212,JE=213,QE=214,kf=0,Hf=1,Gf=2,tc=3,Vf=4,Wf=5,Xf=6,Kf=7,td=0,tA=1,eA=2,Hs=0,ed=1,nd=2,id=3,Zh=4,sd=5,rd=6,ad=7,Rg=300,ur=301,Gr=302,zl=303,Fl=304,mh=1e3,Bs=1001,qf=1002,Qe=1003,U0=1004,ox=1005,ri=1006,nA=1007,Ha=1008,xi=1009,Lg=1010,Ig=1011,ec=1012,od=1013,ji=1014,Xn=1015,Bn=1016,cd=1017,ld=1018,Ga=1020,Pg=35902,Dg=35899,Ng=1021,Ug=1022,Ri=1023,Xs=1026,Is=1027,hd=1028,jh=1029,Vr=1030,fd=1031,ud=1033,kl=33776,Hl=33777,Gl=33778,Vl=33779,Yf=35840,Zf=35841,jf=35842,$f=35843,Jf=36196,Qf=37492,tu=37496,eu=37488,nu=37489,gh=37490,iu=37491,su=37808,ru=37809,au=37810,ou=37811,cu=37812,lu=37813,hu=37814,fu=37815,uu=37816,du=37817,pu=37818,xu=37819,mu=37820,gu=37821,_u=36492,vu=36494,Mu=36495,Su=36283,bu=36284,_h=36285,Eu=36286,iA=3200,vh=0,sA=1,Ps="",ei="srgb",Mh="srgb-linear",Sh="linear",ye="srgb",O0=7680,rA=519,aA=512,oA=513,cA=514,Og=515,lA=516,hA=517,Bg=518,zg=519,Fg=35044,cx=35048,lx="300 es",Ki=2e3,nc=2001;function fA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hx(i,t){let e=i.length;for(i.push(t);e>0;){const n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function fx(i){const t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}function bh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uA(){const i=bh("canvas");return i.style.display="block",i}const ux={};function Eh(...i){const t="THREE."+i.shift()}function kg(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=kg(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace}}function Me(...i){i=kg(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace}}function qi(...i){const t=i.join(" ");t in ux||(ux[t]=!0,jt(...i))}function dA(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const pA={[kf]:kf,[Gf]:Xf,[Vf]:Vf,[tc]:Wf,[Hf]:Hf,[Xf]:Gf,[Kf]:Kf,[Wf]:tc};class qr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],B0=Math.PI/180,Au=180/Math.PI;function Yr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function xA(i,t){return(i%t+t)%t}function z0(i,t,e){return(1-e)*i+e*t}function wu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const yd=class yd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yd.prototype.isVector2=!0;let Ot=yd;class $i{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==d||h!==p){let x=c*u+l*d+h*p+f*_;x<0&&(u=-u,d=-d,p=-p,_=-_,x=-x);let m=1-o;if(x<.9995){const v=Math.acos(x),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+_*o}else{c=c*m+u*o,l=l*m+d*o,h=h*m+p*o,f=f*m+_*o;const v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cd=class Cd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dx.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dx.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return F0.copy(this).projectOnVector(t),this.sub(F0)}reflect(t){return this.sub(F0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;let N=Cd;const F0=new N,dx=new $i,Rd=class Rd{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],x=s[3],m=s[6],v=s[1],E=s[4],M=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*_+o*v+c*A,r[3]=a*x+o*E+c*b,r[6]=a*m+o*M+c*g,r[1]=l*_+h*v+f*A,r[4]=l*x+h*E+f*b,r[7]=l*m+h*M+f*g,r[2]=u*_+d*v+p*A,r[5]=u*x+d*E+p*b,r[8]=u*m+d*M+p*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(k0.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(k0.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(k0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rd.prototype.isMatrix3=!0;let te=Rd;const k0=new te,px=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xx=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mA(){const i={enabled:!0,workingColorSpace:Mh,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Ba(s.r),s.g=Ba(s.g),s.b=Ba(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Sh:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mh]:{primaries:t,whitePoint:n,transfer:Sh,toXYZ:px,fromXYZ:xx,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:px,fromXYZ:xx,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),i}const fe=mA();function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let jr;class gA{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jr===void 0&&(jr=bh("canvas")),jr.width=t.width,jr.height=t.height;const s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bh("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gs(e[n]/255)*255):e[n]=Gs(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _A=0;class dd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_A++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(H0(s[a].image)):r.push(H0(s[a]))}else r=H0(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function H0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}let vA=0;const G0=new N;class zn extends qr{constructor(t=zn.DEFAULT_IMAGE,e=zn.DEFAULT_MAPPING,n=Bs,s=Bs,r=ri,a=Ha,o=Ri,c=xi,l=zn.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=Yr(),this.name="",this.source=new dd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(G0).x}get height(){return this.source.getSize(G0).y}get depth(){return this.source.getSize(G0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mh:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case qf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mh:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case qf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Rg;zn.DEFAULT_ANISOTROPY=1;const Ld=class Ld{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ue(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,M=(d+1)/2,A=(m+1)/2,b=(h+u)/4,g=(f+_)/4,S=(p+x)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ld.prototype.isVector4=!0;let Ue=Ld;class MA extends qr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new dd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends MA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vg extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class SA extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Fh=class Fh{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,_,x)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,p,_,x){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fh().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),a=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,_=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){const u=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bA,t,EA)}lookAt(t,e,n){const s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Qs.crossVectors(n,hi),Qs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Qs.crossVectors(n,hi)),Qs.normalize(),Dc.crossVectors(hi,Qs),s[0]=Qs.x,s[4]=Dc.x,s[8]=hi.x,s[1]=Qs.y,s[5]=Dc.y,s[9]=hi.y,s[2]=Qs.z,s[6]=Dc.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],x=n[10],m=n[14],v=n[3],E=n[7],M=n[11],A=n[15],b=s[0],g=s[4],S=s[8],C=s[12],y=s[1],I=s[5],U=s[9],D=s[13],k=s[2],H=s[6],X=s[10],B=s[14],q=s[3],W=s[7],Q=s[11],ot=s[15];return r[0]=a*b+o*y+c*k+l*q,r[4]=a*g+o*I+c*H+l*W,r[8]=a*S+o*U+c*X+l*Q,r[12]=a*C+o*D+c*B+l*ot,r[1]=h*b+f*y+u*k+d*q,r[5]=h*g+f*I+u*H+d*W,r[9]=h*S+f*U+u*X+d*Q,r[13]=h*C+f*D+u*B+d*ot,r[2]=p*b+_*y+x*k+m*q,r[6]=p*g+_*I+x*H+m*W,r[10]=p*S+_*U+x*X+m*Q,r[14]=p*C+_*D+x*B+m*ot,r[3]=v*b+E*y+M*k+A*q,r[7]=v*g+E*I+M*H+A*W,r[11]=v*S+E*U+M*X+A*Q,r[15]=v*C+E*D+M*B+A*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],x=t[11],m=t[15],v=c*d-l*u,E=o*d-l*f,M=o*u-c*f,A=a*d-l*h,b=a*u-c*h,g=a*f-o*h;return e*(_*v-x*E+m*M)-n*(p*v-x*A+m*b)+s*(p*E-_*A+m*g)-r*(p*M-_*b+x*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],x=t[14],m=t[15],v=e*o-n*a,E=e*c-s*a,M=e*l-r*a,A=n*c-s*o,b=n*l-r*o,g=s*l-r*c,S=h*_-f*p,C=h*x-u*p,y=h*m-d*p,I=f*x-u*_,U=f*m-d*_,D=u*m-d*x,k=v*D-E*U+M*I+A*y-b*C+g*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/k;return t[0]=(o*D-c*U+l*I)*H,t[1]=(s*U-n*D-r*I)*H,t[2]=(_*g-x*b+m*A)*H,t[3]=(u*b-f*g-d*A)*H,t[4]=(c*y-a*D-l*C)*H,t[5]=(e*D-s*y+r*C)*H,t[6]=(x*M-p*g-m*E)*H,t[7]=(h*g-u*M+d*E)*H,t[8]=(a*U-o*y+l*S)*H,t[9]=(n*y-e*U-r*S)*H,t[10]=(p*b-_*M+m*v)*H,t[11]=(f*M-h*b-d*v)*H,t[12]=(o*C-a*I-c*S)*H,t[13]=(e*I-n*C+s*S)*H,t[14]=(_*E-p*A-x*v)*H,t[15]=(h*A-f*E+u*v)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,_=a*h,x=a*f,m=o*f,v=c*l,E=c*h,M=c*f,A=n.x,b=n.y,g=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+M)*A,s[2]=(p-E)*A,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+m))*b,s[6]=(x+v)*b,s[7]=0,s[8]=(p+E)*g,s[9]=(x-v)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$r.set(s[0],s[1],s[2]).length();const o=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);const l=1/a,h=1/o,f=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ki,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Ki)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===nc)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ki,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Ki)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===nc)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fh.prototype.isMatrix4=!0;let Jt=Fh;const $r=new N,Ui=new Jt,bA=new N(0,0,0),EA=new N(1,1,1),Qs=new N,Dc=new N,hi=new N,mx=new Jt,gx=new $i;class _i{constructor(t=0,e=0,n=0,s=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mx,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gx.setFromEuler(this),this.setFromQuaternion(gx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Wg{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let AA=0;const _x=new N,Jr=new $i,_s=new Jt,Nc=new N,co=new N,wA=new N,TA=new $i,vx=new N(1,0,0),Mx=new N(0,1,0),Sx=new N(0,0,1),bx={type:"added"},yA={type:"removed"},Qr={type:"childadded",child:null},V0={type:"childremoved",child:null};let W0=!0,X0=!0;class Yn extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AA++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const t=new N,e=new _i,n=new $i,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new te}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=W0,this.matrixWorldAutoUpdate=X0,this.matrixWorldNeedsUpdate=!1,this.layers=new Wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(vx,t)}rotateY(t){return this.rotateOnAxis(Mx,t)}rotateZ(t){return this.rotateOnAxis(Sx,t)}translateOnAxis(t,e){return _x.copy(t).applyQuaternion(this.quaternion),this.position.add(_x.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vx,t)}translateY(t){return this.translateOnAxis(Mx,t)}translateZ(t){return this.translateOnAxis(Sx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nc.copy(t):Nc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(co,Nc,this.up):_s.lookAt(Nc,co,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(_s),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bx),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yA),V0.child=t,this.dispatchEvent(V0),V0.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bx),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,wA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,TA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W0}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W0=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),X0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),X0=t}}Yn.DEFAULT_UP=new N(0,1,0);class zs extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CA={type:"move"};class K0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const x=e.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(CA)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function q0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=xA(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=q0(a,r,t+1/3),this.g=q0(a,r,t),this.b=q0(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ei){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ei){const n=Xg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return fe.workingToColorSpace(Ln.copy(this),t),Math.round(ue(Ln.r*255,0,255))*65536+Math.round(ue(Ln.g*255,0,255))*256+Math.round(ue(Ln.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ln.copy(this),e);const n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=ei){fe.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,n=Ln.g,s=Ln.b;return t!==ei?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(vr),Oi.s===0&&(Oi.h=vr.h),vr.s===0&&(vr.h=Oi.h);const n=z0(Oi.h,vr.h,e),s=z0(Oi.s,vr.s,e),r=z0(Oi.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new ft;ft.NAMES=Xg;class pd{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new pd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ex extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Bi=new N,vs=new N,Y0=new N,Ms=new N,ta=new N,ea=new N,Ax=new N,Z0=new N,j0=new N,$0=new N,J0=new Ue,Q0=new Ue,tf=new Ue;class Ds{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bi.subVectors(t,e),s.cross(Bi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bi.subVectors(s,e),vs.subVectors(n,e),Y0.subVectors(t,e);const a=Bi.dot(Bi),o=Bi.dot(vs),c=Bi.dot(Y0),l=vs.dot(vs),h=vs.dot(Y0),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(a,Ms.y),c.addScaledVector(o,Ms.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return J0.setScalar(0),Q0.setScalar(0),tf.setScalar(0),J0.fromBufferAttribute(t,e),Q0.fromBufferAttribute(t,n),tf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(J0,r.x),a.addScaledVector(Q0,r.y),a.addScaledVector(tf,r.z),a}static isFrontFacing(t,e,n,s){return Bi.subVectors(n,e),vs.subVectors(t,e),Bi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Bi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ds.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ds.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ds.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ds.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ds.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ta.subVectors(s,n),ea.subVectors(r,n),Z0.subVectors(t,n);const c=ta.dot(Z0),l=ea.dot(Z0);if(c<=0&&l<=0)return e.copy(n);j0.subVectors(t,s);const h=ta.dot(j0),f=ea.dot(j0);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ta,a);$0.subVectors(t,r);const d=ta.dot($0),p=ea.dot($0);if(p>=0&&d<=p)return e.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ea,o);const x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return Ax.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Ax,o);const m=1/(x+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(ta,a).addScaledVector(ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lo),Oc.subVectors(this.max,lo),na.subVectors(t.a,lo),ia.subVectors(t.b,lo),sa.subVectors(t.c,lo),!ef(RA,na,ia,sa,Oc)))return!1;tr.subVectors(ia,na),er.subVectors(sa,ia),Mr.subVectors(na,sa);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Mr.z,Mr.y,tr.z,0,-tr.x,er.z,0,-er.x,Mr.z,0,-Mr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Mr.y,Mr.x,0];return ef(e,na,ia,sa,Oc)?(Bc.crossVectors(tr,er),e=[Bc.x,Bc.y,Bc.z],ef(e,na,ia,sa,Oc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ss=[new N,new N,new N,new N,new N,new N,new N,new N],zi=new N,Uc=new Zi,na=new N,ia=new N,sa=new N,tr=new N,er=new N,Mr=new N,lo=new N,Oc=new N,Bc=new N,Sr=new N,RA=[1,0,0,0,1,0,0,0,1];function ef(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Sr.fromArray(i,r);const o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),c=t.dot(Sr),l=e.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const fn=new N,zc=new Ot;let LA=0;class an extends qr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fg,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zc.fromBufferAttribute(this,e),zc.applyMatrix3(t),this.setXY(e,zc.x,zc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hg(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gg(t,this.array)}}class Kg extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qg extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Te extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}const IA=new Zi,ho=new N,nf=new N;class fs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):IA.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(nf)),this.expandByPoint(ho.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let PA=0;const wi=new Jt,sf=new Yn,ra=new N,fi=new Zi,fo=new Zi,Qi=new N,Fc=new N,kc=new N;class je extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fA(t)?qg:Kg)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fc.addVectors(this.boundingBox.min,fi.min),kc.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Fc),this.boundingBox.expandByPoint(kc)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Fc.addVectors(fi.min,fo.min),kc.addVectors(fi.max,fo.max),fi.expandByPoint(Fc),fi.expandByPoint(kc)):(fi.expandByPoint(fo.min),fi.expandByPoint(fo.max))}fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qi));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Qi.fromBufferAttribute(o,l),c&&(ra.fromBufferAttribute(t,l),Qi.add(ra)),s=Math.max(s,n.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,c[C]=new N;const h=new N,f=new N,u=new N,d=new Ot,p=new Ot,_=new Ot,x=new N,m=new N;function v(C,y,I){l[C]=l[y]=l[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),_.sub(d);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(U),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(U),o[C].add(x),o[y].add(x),o[I].add(x),c[C].add(m),c[y].add(m),c[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,y=E.length;C<y;++C){const I=E[C],U=I.start,D=I.count;for(let k=U,H=Math.min(t.count,U+D);k<H;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new N,A=new N,b=new N,g=new N;function S(C){b.fromBufferAttribute(s,C),g.copy(b);const y=o[C];M.copy(y),M.sub(b.multiplyScalar(b.dot(y))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,y);const U=A.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,y=n.count;C<y;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let _=0,x=c.length;_<x;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new an(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class DA{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fg,this.updateRanges=[],this.version=0,this.uuid=Yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=wx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=wx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wx(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Gn=new N;class Ah{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Eh("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ah(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Eh("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hg(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gg(t,this.data.array)}}const rf=new N,NA=new N,UA=new te;class Cs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=rf.subVectors(n,e).cross(NA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||UA.getNormalMatrix(t),s=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let OA=0;class xr extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OA++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Wo,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yg,this.blendDst=Cg,this.blendEquation=ba,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=tc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=O0,this.stencilZFail=O0,this.stencilZPass=O0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Cs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wr extends xr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let aa;const uo=new N,oa=new N,ca=new N,la=new Ot,po=new Ot,Yg=new Jt,Hc=new N,xo=new N,Gc=new N,Tx=new Ot,af=new Ot,yx=new Ot;class ic extends Yn{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new je;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new DA(e,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new Ah(n,3,0,!1)),aa.setAttribute("uv",new Ah(n,2,3,!1))}this.geometry=aa,this.material=t,this.center=new Ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),Yg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-ca.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Vc(Hc.set(-.5,-.5,0),ca,a,oa,s,r),Vc(xo.set(.5,-.5,0),ca,a,oa,s,r),Vc(Gc.set(.5,.5,0),ca,a,oa,s,r),Tx.set(0,0),af.set(1,0),yx.set(1,1);let o=t.ray.intersectTriangle(Hc,xo,Gc,!1,uo);if(o===null&&(Vc(xo.set(-.5,.5,0),ca,a,oa,s,r),af.set(0,1),o=t.ray.intersectTriangle(Hc,Gc,xo,!1,uo),o===null))return;const c=t.ray.origin.distanceTo(uo);c<t.near||c>t.far||e.push({distance:c,point:uo.clone(),uv:Ds.getInterpolation(uo,Hc,xo,Gc,Tx,af,yx,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Vc(i,t,e,n,s,r){la.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(po.x=r*la.x-s*la.y,po.y=s*la.x+r*la.y):po.copy(la),i.copy(t),i.x+=po.x,i.y+=po.y,i.applyMatrix4(Yg)}const bs=new N,of=new N,Wc=new N,Xc=new N;class Zg{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){of.copy(t).add(e).multiplyScalar(.5),Wc.copy(e).sub(t).normalize(),Xc.copy(this.origin).sub(of);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Wc),o=Xc.dot(this.direction),c=-Xc.dot(Wc),l=Xc.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(of).addScaledVector(Wc,u),d}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);const n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,x=e.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(c),A=Math.abs(l),b=Math.abs(h);let g,S,C,y,I,U,D,k,H,X,B,q;if(M>=A&&M>=b?(C=c,U=f,H=p,q=m,c>=0?(g=l,S=h,y=u,I=d,D=_,k=x,X=v,B=E):(g=h,S=l,y=d,I=u,D=x,k=_,X=E,B=v)):A>=b?(C=l,U=u,H=_,q=v,l>=0?(g=h,S=c,y=d,I=f,D=x,k=p,X=E,B=m):(g=c,S=h,y=f,I=d,D=p,k=x,X=m,B=E)):(C=h,U=d,H=x,q=E,h>=0?(g=c,S=l,y=f,I=u,D=p,k=_,X=m,B=v):(g=l,S=c,y=u,I=f,D=_,k=p,X=v,B=m)),C===0)return null;const W=g/C,Q=S/C,ot=1/C,Ct=y-W*U,$t=I-Q*U,nt=D-W*H,At=k-Q*H,Dt=X-W*q,Vt=B-Q*q,wt=Dt*At-Vt*nt,ee=Ct*Vt-$t*Dt,cn=nt*$t-At*Ct;if(s){if(wt<0||ee<0||cn<0)return null}else if((wt<0||ee<0||cn<0)&&(wt>0||ee>0||cn>0))return null;const Wt=wt+ee+cn;if(Wt===0)return null;const Re=ot*(wt*U+ee*H+cn*q);return(Wt>0?Re<0:Re>0)?null:this.at(Re/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke extends xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cx=new Jt,br=new Zg,Kc=new fs,Rx=new N,qc=new N,Yc=new N,Zc=new N,Lx=new N,Ix=new N,Px=new N,jc=new Ot,$c=new Ot,Jc=new Ot,cf=new Ue,Qc=new Ue,Dx=new N,tl=new N;class He extends Yn{constructor(t=new je,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){Qc.setScalar(0);for(let l=0,h=a.length;l<h;l++){const f=c[l];f!==0&&(cf.fromBufferAttribute(a[l],e),o?Qc.addScaledVector(cf,f):Qc.addScaledVector(cf.sub(n),f))}n.add(Qc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Kc.containsPoint(br.origin)===!1&&(br.intersectSphere(Kc,Rx)===null||br.origin.distanceToSquared(Rx)>(t.far-t.near)**2))&&(Cx.copy(r).invert(),br.copy(t.ray).applyMatrix4(Cx),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const x=u[p],m=a[x.materialIndex],v=Math.max(x.start,d.start),E=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let M=v,A=E;M<A;M+=3){const b=o.getX(M),g=o.getX(M+1),S=o.getX(M+2);s=el(this,m,t,n,l,h,f,b,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){const v=o.getX(x),E=o.getX(x+1),M=o.getX(x+2);s=el(this,a,t,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const x=u[p],m=a[x.materialIndex],v=Math.max(x.start,d.start),E=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=v,A=E;M<A;M+=3){const b=M,g=M+1,S=M+2;s=el(this,m,t,n,l,h,f,b,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){const v=x,E=x+1,M=x+2;s=el(this,a,t,n,l,h,f,v,E,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function BA(i,t,e,n,s,r,a,o){let c;if(t.side===qn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Hr,o),c===null)return null;tl.copy(o),tl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(tl);return l<e.near||l>e.far?null:{distance:l,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,qc),i.getVertexAttribute("position",c,Yc),i.getVertexAttribute("position",l,Zc);const h=BA(i,t,e,n,qc,Yc,Zc,Dx);if(h){const f=new N;Ds.getBarycoord(Dx,qc,Yc,Zc,f),s&&(i.getVertexAttribute("uv",o,jc),i.getVertexAttribute("uv",c,$c),i.getVertexAttribute("uv",l,Jc),h.uv=new Ot().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(Jc,f.z)),r&&(i.getVertexAttribute("uv1",o,jc),i.getVertexAttribute("uv1",c,$c),i.getVertexAttribute("uv1",l,Jc),h.uv1=new Ot().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(Jc,f.z)),a&&(i.getVertexAttribute("normal",o,Lx),i.getVertexAttribute("normal",c,Ix),i.getVertexAttribute("normal",l,Px),h.normal=new N().addScaledVector(Lx,f.x).addScaledVector(Ix,f.y).addScaledVector(Px,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ds.getNormal(qc,Yc,Zc,u.normal),h.face=u,h.barycoord=f}return h}class Xo extends zn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Qe,h=Qe,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nx extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ha=new Jt,Ux=new Jt,nl=[],Ox=new Zi,zA=new Jt,mo=new He,go=new fs;class pc extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nx(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zA)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ha),Ox.copy(t.boundingBox).applyMatrix4(ha),this.boundingBox.union(Ox)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ha),go.copy(t.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),t.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),Ux.multiplyMatrices(n,ha),mo.matrixWorld=Ux,mo.raycast(t,nl);for(let a=0,o=nl.length;a<o;a++){const c=nl[a];c.instanceId=r,c.object=this,e.push(c)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Nx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,hd,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Er=new fs,FA=new Ot(.5,.5),il=new N;class Va{constructor(t=new Cs,e=new Cs,n=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ki,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],x=r[10],m=r[11],v=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,m-p,A-v).normalize(),s[1].setComponents(l+a,d+h,m+p,A+v).normalize(),s[2].setComponents(l+o,d+f,m+_,A+E).normalize(),s[3].setComponents(l-o,d-f,m-_,A-E).normalize(),n)s[4].setComponents(c,u,x,M).normalize(),s[5].setComponents(l-c,d-u,m-x,A-M).normalize();else if(s[4].setComponents(l-c,d-u,m-x,A-M).normalize(),e===Ki)s[5].setComponents(l+c,d+u,m+x,A+M).normalize();else if(e===nc)s[5].setComponents(c,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){Er.center.set(0,0,0);const e=FA.distanceTo(t.center);return Er.radius=.7071067811865476+e,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bx=new Jt;class Jh{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Bx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Va),n[s].setFromProjectionMatrix(Bx,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Va),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Jh().copy(this)}}function kA(i,t){return i-t}function HA(i,t){return i.z-t.z}function GA(i,t){return t.z-i.z}class VA{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}}const jn=new Jt,WA=new ft(1,1,1),XA=new Va,KA=new Jh,sl=new Zi,ts=new fs,lf=new N,zx=new N,Fx=new N,qA=new N,hf=new VA,In=new He,rl=[];function YA(i,t,e=0){const n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){const s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function es(i,t){if(i.constructor!==t.constructor){const e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{const e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}class jg extends He{constructor(t,e,n=e*2,s){super(new je,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;const e=this._indirectTextures;let n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t);return new Xo(e,t,t,jh,ji)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Xo(e,t,t,Ri,Xn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Xo(e,t,t,Ri,Xn);n.colorSpace=fe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const a=t.getAttribute(r),{array:o,itemSize:c,normalized:l}=a,h=new o.constructor(n*c),f=new an(h,c,l);e.setAttribute(r,f)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new an(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingBoxAt(r,sl).applyMatrix4(jn),t.union(sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,jn),this.getBoundingSphereAt(r,ts).applyMatrix4(jn),t.union(ts)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let s=null;this._availableInstanceIds.length>0?(s=fx(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;jn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(WA.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(c=fx(this._availableGeometryIds),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(const h in n.attributes){const f=e.getAttribute(h),u=n.getAttribute(h);YA(f,u,c);const d=f.itemSize;for(let p=f.count,_=l;p<_;p++){const x=c+p;for(let m=0;m<d;m++)u.setComponent(x,m,0)}u.needsUpdate=!0,u.addUpdateRange(c*d,l*d)}if(s){const h=o.indexStart,f=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,c+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,hx(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,hx(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){const c=s[a],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){const{indexStart:h,vertexStart:f,reservedIndexCount:u}=l,d=r.index,p=d.array,_=t-f;for(let x=h;x<h+u;x++)p[x]=p[x]+_;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){const{vertexStart:h,reservedVertexCount:f}=l,u=r.attributes;for(const d in u){const p=u[d],{array:_,itemSize:x}=p;_.copyWithin(t*x,h*x,(h+f)*x),p.addUpdateRange(t*x,f*x),p.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){const r=new Zi,a=n.index,o=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let h=c;a&&(h=a.getX(h)),r.expandByPoint(lf.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){const r=new fs;this.getBoundingBoxAt(t,sl),sl.getCenter(r.center);const a=n.index,o=n.attributes.position;let c=0;for(let l=s.start,h=s.start+s.count;l<h;l++){let f=l;a&&(f=a.getX(f)),lf.fromBufferAttribute(o,f),c=Math.max(c,r.center.distanceToSquared(lf))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(kA);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const s=new Int32Array(t),r=new Int32Array(t);es(this._multiDrawCounts,s),es(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(t),o=new Int32Array(t),c=new Int32Array(t);es(this._mergedDrawCounts,a),es(this._mergedDrawStarts,o),es(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=t;const l=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),es(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),es(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),es(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));const a=this.geometry;r.index&&es(r.index.array,a.index.array);for(const o in r.attributes)es(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){const n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(r),t.ray.intersectsSphere(ts)!==!1){In.material=this.material,In.geometry.index=a.index,In.geometry.attributes=a.attributes,In.geometry.boundingBox===null&&(In.geometry.boundingBox=new Zi),In.geometry.boundingSphere===null&&(In.geometry.boundingSphere=new fs);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;const l=n[o].geometryIndex,h=s[l];In.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,In.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,In.geometry.boundingBox),this.getBoundingSphereAt(l,In.geometry.boundingSphere),In.raycast(t,rl);for(let f=0,u=rl.length;f<u;f++){const d=rl[f];d.object=this,d.batchId=o,e.push(d)}rl.length=0}In.material=null,In.geometry.index=null,In.geometry.attributes={},In.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(const t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=e.getIndex();let o=a===null?1:a.array.BYTES_PER_ELEMENT,c=1;n.wireframe&&(c=2,o=e.attributes.position.count>65535?4:2);const l=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,x=this.perObjectFrustumCulled,m=r.image.data,v=t.isArrayCamera?KA:XA;x&&(t.isArrayCamera?v.setFromArrayCamera(t):(jn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(jn,t.coordinateSystem,t.reversedDepth)));let E=0,M=0;if(this.sortObjects){jn.copy(this.matrixWorld).invert(),zx.setFromMatrixPosition(t.matrixWorld).applyMatrix4(jn),Fx.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(jn);for(let g=0,S=l.length;g<S;g++)if(l[g].visible&&l[g].active){const C=l[g].geometryIndex;this.getMatrixAt(g,jn),this.getBoundingSphereAt(C,ts).applyMatrix4(jn);let y=!1;if(x&&(y=!v.intersectsSphere(ts)),!y){const I=_[C],U=qA.subVectors(ts.center,zx).dot(Fx);hf.push(I.start,I.count,U,g)}}const A=hf.list,b=this.customSort;b===null?A.sort(n.transparent?GA:HA):b.call(this,A,t);for(let g=0,S=A.length;g<S;g++){const C=A[g],y=C.start*o*c,I=C.count*c;s==="merged"?M>0&&u[M-1]===y&&d[M-1]===I?p[M-1]++:(u[M]=y,d[M]=I,p[M]=1,M++):(h[E]=y,f[E]=I),m[E]=C.index,E++}hf.reset()}else for(let A=0,b=l.length;A<b;A++)if(l[A].visible&&l[A].active){const g=l[A].geometryIndex;let S=!1;if(x&&(this.getMatrixAt(A,jn),this.getBoundingSphereAt(g,ts).applyMatrix4(jn),S=!v.intersectsSphere(ts)),!S){const C=_[g],y=C.start*o*c,I=C.count*c;s==="merged"?M>0&&u[M-1]===y&&d[M-1]===I?p[M-1]++:(u[M]=y,d[M]=I,p[M]=1,M++):(h[E]=y,f[E]=I),m[E]=A,E++}}r.needsUpdate=!0,this._multiDrawCount=E,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class $g extends xr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wh=new N,Th=new N,kx=new Jt,_o=new Zg,al=new fs,ff=new N,Hx=new N;class ZA extends Yn{constructor(t=new je,e=new $g){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wh.fromBufferAttribute(e,s-1),Th.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wh.distanceTo(Th);t.setAttribute("lineDistance",new Te(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;kx.copy(s).invert(),_o.copy(t.ray).applyMatrix4(kx);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=l){const m=h.getX(_),v=h.getX(_+1),E=ol(this,t,_o,c,m,v,_);E&&e.push(E)}if(this.isLineLoop){const _=h.getX(p-1),x=h.getX(d),m=ol(this,t,_o,c,_,x,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=l){const m=ol(this,t,_o,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=ol(this,t,_o,c,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ol(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(wh.fromBufferAttribute(o,s),Th.fromBufferAttribute(o,r),e.distanceSqToSegment(wh,Th,ff,Hx)>n)return;ff.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ff);if(!(l<t.near||l>t.far))return{distance:l,point:Hx.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Gx=new N,Vx=new N;class jA extends ZA{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gx.fromBufferAttribute(e,s),Vx.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gx.distanceTo(Vx);t.setAttribute("lineDistance",new Te(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jg extends zn{constructor(t=[],e=ur,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends zn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wa extends zn{constructor(t,e,n=ji,s,r,a,o=Qe,c=Qe,l,h=Xs,f=1){if(h!==Xs&&h!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qg extends Wa{constructor(t,e=ji,n=ur,s,r,a=Qe,o=Qe,c,l=Xs){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class t_ extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class me extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2));function p(_,x,m,v,E,M,A,b,g,S,C){const y=M/g,I=A/S,U=M/2,D=A/2,k=b/2,H=g+1,X=S+1;let B=0,q=0;const W=new N;for(let Q=0;Q<X;Q++){const ot=Q*I-D;for(let Ct=0;Ct<H;Ct++){const $t=Ct*y-U;W[_]=$t*v,W[x]=ot*E,W[m]=k,l.push(W.x,W.y,W.z),W[_]=0,W[x]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),f.push(Ct/g),f.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let ot=0;ot<g;ot++){const Ct=u+ot+H*Q,$t=u+ot+H*(Q+1),nt=u+(ot+1)+H*(Q+1),At=u+(ot+1)+H*Q;c.push(Ct,$t,At),c.push($t,nt,At),q+=6}o.addGroup(d,q,C),d+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qh extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new N,h=new Ot;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const _=[],x=n/2;let m=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2));function v(){const M=new N,A=new N;let b=0;const g=(e-t)/n;for(let S=0;S<=r;S++){const C=[],y=S/r,I=y*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,k=D*c+o,H=Math.sin(k),X=Math.cos(k);A.x=I*H,A.y=-y*n+x,A.z=I*X,f.push(A.x,A.y,A.z),M.set(H,g,X).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-y),C.push(p++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const y=_[C][S],I=_[C+1][S],U=_[C+1][S+1],D=_[C][S+1];(t>0||C!==0)&&(h.push(y,I,D),b+=3),(e>0||C!==r-1)&&(h.push(I,U,D),b+=3)}l.addGroup(m,b,0),m+=b}function E(M){const A=p,b=new Ot,g=new N;let S=0;const C=M===!0?t:e,y=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,x*y,0),u.push(0,y,0),d.push(.5,.5),p++;const I=p;for(let U=0;U<=s;U++){const k=U/s*c+o,H=Math.cos(k),X=Math.sin(k);g.x=C*X,g.y=x*y,g.z=C*H,f.push(g.x,g.y,g.z),u.push(0,y,0),b.x=H*.5+.5,b.y=X*.5*y+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){const D=A+U,k=I+U;M===!0?h.push(k,k+1,D):h.push(k+1,k,D),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends Lt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class md extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new N,M=new N,A=new N;for(let b=0;b<e.length;b+=3)d(e[b+0],E),d(e[b+1],M),d(e[b+2],A),c(E,M,A,v)}function c(v,E,M,A){const b=A+1,g=[];for(let S=0;S<=b;S++){g[S]=[];const C=v.clone().lerp(M,S/b),y=E.clone().lerp(M,S/b),I=b-S;for(let U=0;U<=I;U++)U===0&&S===b?g[S][U]=C:g[S][U]=C.clone().lerp(y,U/I)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){const y=Math.floor(C/2);C%2===0?(u(g[S][y+1]),u(g[S+1][y]),u(g[S][y])):(u(g[S][y+1]),u(g[S+1][y+1]),u(g[S+1][y]))}}function l(v){const E=new N;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){const v=new N;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const M=x(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){const E=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(E,M,A),g=Math.min(E,M,A);b>.9&&g<.1&&(E<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,E){const M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){const v=new N,E=new N,M=new N,A=new N,b=new Ot,g=new Ot,S=new Ot;for(let C=0,y=0;C<r.length;C+=9,y+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[y+0],a[y+1]),g.set(a[y+2],a[y+3]),S.set(a[y+4],a[y+5]),A.copy(v).add(E).add(M).divideScalar(3);const I=x(A);_(b,y+0,v,I),_(g,y+2,E,I),_(S,y+4,M,I)}}function _(v,E,M,A){A<0&&v.x===1&&(a[E]=v.x-1),M.x===0&&M.z===0&&(a[E]=A/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new md(t.vertices,t.indices,t.radius,t.detail)}}class t0 extends md{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new t0(t.radius,t.detail)}}class Tn extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],_=[],x=[];for(let m=0;m<h;m++){const v=m*u-a;for(let E=0;E<l;E++){const M=E*f-r;p.push(M,-v,0),_.push(0,0,1),x.push(E/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const E=v+l*m,M=v+l*(m+1),A=v+1+l*(m+1),b=v+1+l*m;d.push(E,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class gd extends je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new N,p=new Ot;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){const m=r+x/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let _=0;_<s;_++){const x=_*(n+1);for(let m=0;m<n;m++){const v=m+x,E=v,M=v+n+1,A=v+n+2,b=v+1;o.push(E,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new N,u=new N,d=[],p=[],_=[],x=[];for(let m=0;m<=n;m++){const v=[],E=m/n,M=a+E*o,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A);let g=0;m===0&&a===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const C=S/e,y=s+C*r;f.x=-b*Math.cos(y),f.y=A,f.z=b*Math.sin(y),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(C+g,1-E),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const E=h[m][v+1],M=h[m][v],A=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&d.push(E,M,b),(m!==n-1||c<Math.PI)&&d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],f=[],u=new N,d=new N,p=new N;for(let _=0;_<=n;_++){const x=a+_/n*o;for(let m=0;m<=s;m++){const v=m/s*r;d.x=(t+e*Math.cos(x))*Math.cos(v),d.y=(t+e*Math.cos(x))*Math.sin(v),d.z=e*Math.sin(x),l.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){const m=(s+1)*_+x-1,v=(s+1)*(_-1)+x-1,E=(s+1)*(_-1)+x,M=(s+1)*_+x;c.push(m,v,M),c.push(v,E,M)}this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Xa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Wx(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wx(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Vn(i){const t={};for(let e=0;e<i.length;e++){const n=Xa(i[e]);for(const s in n)t[s]=n[s]}return t}function Wx(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $A(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function e_(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Ka={clone:Xa,merge:Vn};var JA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JA,this.fragmentShader=QA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xa(t.uniforms),this.uniformsGroups=$A(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class n_ extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class e0 extends xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class i_ extends e0{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _d extends xr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=td,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tw extends xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ew extends xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class s_ extends Yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class nw extends s_{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const uf=new Jt,Xx=new N,Kx=new N;class iw{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Xx.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xx),Kx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uf,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===nc||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cl=new N,ll=new $i,ns=new N;class r_ extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,ll,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ll,ns.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(cl,ll,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ll,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const nr=new N,qx=new Ot,Yx=new Ot;class Vi extends r_{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Au*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(B0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Au*2*Math.atan(Math.tan(B0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,qx,Yx),e.subVectors(Yx,qx)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(B0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class vd extends r_{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sw extends iw{constructor(){super(new vd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zx extends s_{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new sw}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const fa=-90,ua=1;class Md extends Yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vi(fa,ua,t,e);s.layers=this.layers,this.add(s);const r=new Vi(fa,ua,t,e);r.layers=this.layers,this.add(r);const a=new Vi(fa,ua,t,e);a.layers=this.layers,this.add(a);const o=new Vi(fa,ua,t,e);o.layers=this.layers,this.add(o);const c=new Vi(fa,ua,t,e);c.layers=this.layers,this.add(c);const l=new Vi(fa,ua,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class rw extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class aw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ow.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ow(){this._document.hidden===!1&&this.reset()}function jx(i,t,e,n){const s=cw(n);switch(e){case Ng:return i*t;case hd:return i*t/s.components*s.byteLength;case jh:return i*t/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case fd:return i*t*2/s.components*s.byteLength;case Ug:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case ud:return i*t*4/s.components*s.byteLength;case kl:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zf:case $f:return Math.max(i,16)*Math.max(t,8)/4;case Yf:case jf:return Math.max(i,8)*Math.max(t,8)/2;case Jf:case Qf:case eu:case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tu:case gh:case iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _u:case vu:case Mu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Su:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _h:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cw(i){switch(i){case xi:case Lg:return{byteLength:1,components:1};case ec:case Ig:case Bn:return{byteLength:2,components:1};case cd:case ld:return{byteLength:2,components:4};case ji:case od:case Xn:return{byteLength:4,components:1};case Pg:case Dg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qu}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qu);function a_(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lw(i){const t=new WeakMap;function e(c,l){const h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){const f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){const _=u[d],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){const x=u[p];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var hw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_w=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ew=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Aw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Uw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ow=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fw="gl_FragColor = linearToOutputTexel( gl_FragColor );",kw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,eT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,nT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,cT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_T=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ST=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ET=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,AT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,TT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,RT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,DT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,FT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ZT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,QT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,my=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_y=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ey=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ly=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:hw,alphahash_pars_fragment:fw,alphamap_fragment:uw,alphamap_pars_fragment:dw,alphatest_fragment:pw,alphatest_pars_fragment:xw,aomap_fragment:mw,aomap_pars_fragment:gw,batching_pars_vertex:_w,batching_vertex:vw,begin_vertex:Mw,beginnormal_vertex:Sw,bsdfs:bw,iridescence_fragment:Ew,bumpmap_pars_fragment:Aw,clipping_planes_fragment:ww,clipping_planes_pars_fragment:Tw,clipping_planes_pars_vertex:yw,clipping_planes_vertex:Cw,color_fragment:Rw,color_pars_fragment:Lw,color_pars_vertex:Iw,color_vertex:Pw,common:Dw,defaultnormal_vertex:Nw,displacementmap_pars_vertex:Uw,displacementmap_vertex:Ow,emissivemap_fragment:Bw,emissivemap_pars_fragment:zw,colorspace_fragment:Fw,colorspace_pars_fragment:kw,envmap_fragment:Hw,envmap_common_pars_fragment:Gw,envmap_pars_fragment:Vw,envmap_pars_vertex:Ww,envmap_physical_pars_fragment:eT,envmap_vertex:Xw,fog_vertex:Kw,fog_pars_vertex:qw,fog_fragment:Yw,fog_pars_fragment:Zw,gradientmap_pars_fragment:jw,lightmap_pars_fragment:$w,lights_lambert_fragment:Jw,lights_lambert_pars_fragment:Qw,lights_pars_begin:tT,lights_toon_fragment:nT,lights_toon_pars_fragment:iT,lights_phong_fragment:sT,lights_phong_pars_fragment:rT,lights_physical_fragment:aT,lights_physical_pars_fragment:oT,lights_fragment_begin:cT,lights_fragment_maps:lT,lights_fragment_end:hT,lightprobes_pars_fragment:fT,logdepthbuf_fragment:uT,logdepthbuf_pars_fragment:dT,logdepthbuf_pars_vertex:pT,logdepthbuf_vertex:xT,map_fragment:mT,map_pars_fragment:gT,map_particle_fragment:_T,map_particle_pars_fragment:vT,metalnessmap_fragment:MT,metalnessmap_pars_fragment:ST,morphinstance_vertex:bT,morphcolor_vertex:ET,morphnormal_vertex:AT,morphtarget_pars_vertex:wT,morphtarget_vertex:TT,normal_fragment_begin:yT,normal_fragment_maps:CT,normal_pars_fragment:RT,normal_pars_vertex:LT,normal_vertex:IT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:DT,clearcoat_normal_fragment_maps:NT,clearcoat_pars_fragment:UT,iridescence_pars_fragment:OT,opaque_fragment:BT,packing:zT,premultiplied_alpha_fragment:FT,project_vertex:kT,dithering_fragment:HT,dithering_pars_fragment:GT,roughnessmap_fragment:VT,roughnessmap_pars_fragment:WT,shadowmap_pars_fragment:XT,shadowmap_pars_vertex:KT,shadowmap_vertex:qT,shadowmask_pars_fragment:YT,skinbase_vertex:ZT,skinning_pars_vertex:jT,skinning_vertex:$T,skinnormal_vertex:JT,specularmap_fragment:QT,specularmap_pars_fragment:ty,tonemapping_fragment:ey,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:cy,background_vert:ly,background_frag:hy,backgroundCube_vert:fy,backgroundCube_frag:uy,cube_vert:dy,cube_frag:py,depth_vert:xy,depth_frag:my,distance_vert:gy,distance_frag:_y,equirect_vert:vy,equirect_frag:My,linedashed_vert:Sy,linedashed_frag:by,meshbasic_vert:Ey,meshbasic_frag:Ay,meshlambert_vert:wy,meshlambert_frag:Ty,meshmatcap_vert:yy,meshmatcap_frag:Cy,meshnormal_vert:Ry,meshnormal_frag:Ly,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:Oy,points_vert:By,points_frag:zy,shadow_vert:Fy,shadow_frag:ky,sprite_vert:Hy,sprite_frag:Gy};class Sd extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jg(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new me(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ur});r.uniforms.tEquirect.value=e;const a=new He(s,r),o=e.minFilter;return e.minFilter===Ha&&(e.minFilter=ri),new Md(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class o_{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Md(1,10,null),this._boxMesh=new He(new me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ur||t.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$x(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$x(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yh(i,t,e){return new Sd(i,{minFilter:Ha,generateMipmaps:t,type:Bn,colorSpace:Mh,depthBuffer:e})}function Qa(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:qn,blending:Ur,depthTest:!1,depthWrite:!1})}function $x(i){return Qa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jx(i){return Qa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Vy=256,Qx=256,Wy=512;class Xy{constructor(t){this._cubeMapGenerator=new o_(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wu(6/r),16),Vy),o=Math.min(2*a,Qx),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yh(a,!1,!1),n.texture.minFilter=ri);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ky());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ur||t.mapping===Gr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wu(s),Qx),Wy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ky(){return Qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Et={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},rs={basic:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Vn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Vn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ft(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Vn([Et.points,Et.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Vn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Vn([Et.common,Et.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Vn([Et.sprite,Et.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Vn([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Vn([Et.lights,Et.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};rs.physical={uniforms:Vn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const hl={r:0,b:0,g:0},qy=new Jt,c_=new te;c_.set(-1,0,0,0,1,0,0,0,1);function Yy(i,t,e,n,s,r){const a=new ft(0);let o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const g=b.mapping;(g===ur||g===Gr||g===zl||g===Fl)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(A):b=t.get(b)}return b}function x(A){const b=A.background;let g=d.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(A,g));const S=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){const C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Xy(i)),g.renderTarget=p.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(A){let b=!1;const g=_(A);g===null?E(a,o):g&&g.isColor&&(E(g,1),b=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){const g=_(b);g&&g.isCubeTexture?(l===void 0&&(l=new He(new me(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Xa(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c_),l.material.toneMapped=fe.getTransfer(g.colorSpace)!==ye,(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new Tn(2,2),new Kn({name:"BackgroundMaterial",uniforms:Xa(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=fe.getTransfer(g.colorSpace)!==ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function E(A,b){A.getRGB(hl,e_(i)),e.buffers.color.setClear(hl.r,hl.g,hl.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:v,dispose:M}}function Zy(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(I,U,D,k,H){let X=!1;const B=f(I,k,D,U);r!==B&&(r=B,l(r.object)),X=d(I,k,D,H),X&&p(I,k,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(I,U,D,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,U,D,k){const H=k.wireframe===!0;let X=n[U.id];X===void 0&&(X={},n[U.id]=X);const B=I.isInstancedMesh===!0?I.id:0;let q=X[B];q===void 0&&(q={},X[B]=q);let W=q[D.id];W===void 0&&(W={},q[D.id]=W);let Q=W[H];return Q===void 0&&(Q=u(c()),W[H]=Q),Q}function u(I){const U=[],D=[],k=[];for(let H=0;H<e;H++)U[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:I,attributes:{},index:null}}function d(I,U,D,k){const H=r.attributes,X=U.attributes;let B=0;const q=D.getAttributes();for(const W in q)if(q[W].location>=0){const ot=H[W];let Ct=X[W];if(Ct===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Ct=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Ct=I.instanceColor)),ot===void 0||ot.attribute!==Ct||Ct&&ot.data!==Ct.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function p(I,U,D,k){const H={},X=U.attributes;let B=0;const q=D.getAttributes();for(const W in q)if(q[W].location>=0){let ot=X[W];ot===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));const Ct={};Ct.attribute=ot,ot&&ot.data&&(Ct.data=ot.data),H[W]=Ct,B++}r.attributes=H,r.attributesNum=B,r.index=k}function _(){const I=r.newAttributes;for(let U=0,D=I.length;U<D;U++)I[U]=0}function x(I){m(I,0)}function m(I,U){const D=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;D[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),H[I]!==U&&(i.vertexAttribDivisor(I,U),H[I]=U)}function v(){const I=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==I[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function E(I,U,D,k,H,X,B){B===!0?i.vertexAttribIPointer(I,U,D,H,X):i.vertexAttribPointer(I,U,D,k,H,X)}function M(I,U,D,k){_();const H=k.attributes,X=D.getAttributes(),B=U.defaultAttributeValues;for(const q in X){const W=X[q];if(W.location>=0){let Q=H[q];if(Q===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){const ot=Q.normalized,Ct=Q.itemSize,$t=t.get(Q);if($t===void 0)continue;const nt=$t.buffer,At=$t.type,Dt=$t.bytesPerElement,Vt=At===i.INT||At===i.UNSIGNED_INT||Q.gpuType===od;if(Q.isInterleavedBufferAttribute){const wt=Q.data,ee=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,cn=Q.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt,wt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)x(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Wt=0;Wt<W.locationSize;Wt++)E(W.location+Wt,Ct/W.locationSize,At,ot,ee*Dt,(cn+Ct/W.locationSize*Wt)*Dt,Vt)}else{if(Q.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let wt=0;wt<W.locationSize;wt++)x(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let wt=0;wt<W.locationSize;wt++)E(W.location+wt,Ct/W.locationSize,At,ot,Ct*Dt,Ct/W.locationSize*wt*Dt,Vt)}}else if(B!==void 0){const ot=B[q];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(W.location,ot);break;case 3:i.vertexAttrib3fv(W.location,ot);break;case 4:i.vertexAttrib4fv(W.location,ot);break;default:i.vertexAttrib1fv(W.location,ot)}}}}v()}function A(){C();for(const I in n){const U=n[I];for(const D in U){const k=U[D];for(const H in k){const X=k[H];for(const B in X)h(X[B].object),delete X[B];delete k[H]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const U=n[I.id];for(const D in U){const k=U[D];for(const H in k){const X=k[H];for(const B in X)h(X[B].object),delete X[B];delete k[H]}}delete n[I.id]}function g(I){for(const U in n){const D=n[U];for(const k in D){const H=D[k];if(H[I.id]===void 0)continue;const X=H[I.id];for(const B in X)h(X[B].object),delete X[B];delete H[I.id]}}}function S(I){for(const U in n){const D=n[U],k=I.isInstancedMesh===!0?I.id:0,H=D[k];if(H!==void 0){for(const X in H){const B=H[X];for(const q in B)h(B[q].object),delete B[q];delete H[X]}delete D[k],Object.keys(D).length===0&&delete n[U]}}}function C(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function jy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xi&&g!==Xn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:b}}function Jy(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Cs,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{const v=r?0:n,E=v*4;let M=m.clippingState||null;c.value=M,M=h(p,u,E,d);for(let A=0;A!==E;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const _=f!==null?f.length:0;let x=null;if(_!==0){if(x=c.value,p!==!0||x===null){const m=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,M=d;E!==_;++E,M+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}const tm=256,Qy=3,t3=20,l_=256,h_=16,e3=3,n3=new N,i3=new ft;class sc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o_(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=n3}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(i3));const x=new Md(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,wu(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===Gr?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=yh(t,!1,!1),n=Math.log2(t)-Qy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s3(),this._integrationMaterial=r3());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/h_);for(let a=0;a<=n;a++){const o=sc.lodToRoughness(a,n);if(a>n-e3)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(l_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a3());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function s3(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r3(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:h_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a3(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function o3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===zl||d===Fl)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new Sd(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===zl||d===Fl,_=d===ur||d===Gr;if(p||_){let x=e.get(u);const m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new sc(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{const v=u.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new sc(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===zl?u.mapping=ur:d===Fl&&(u.mapping=Gr),u}function c(u){let d=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function c3(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function l3(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const x in _)t.update(_[x],i.ARRAY_BUFFER)}function f(p){const _=p.index,x=p.attributes.position;let m=0;if(x===void 0)return;const v=_!==null?_.count:x.count-1,E=x.count>=65535?qg:Kg,M=new E(Math.ceil(v/3)*6,1),A=M.array;if(_!==null){const g=_.array;m=_.version;for(let S=0,C=0;S<v;S+=3){const y=g[S+0],I=g[S+1],U=g[S+2];A[C++]=y,A[C++]=I,A[C++]=I,A[C++]=U,A[C++]=U,A[C++]=y}}else{m=x.version;for(let g=0,S=0;g<v;g+=3){const C=g+0,y=g+1,I=g+2;A[S++]=C,A[S++]=y,A[S++]=y,A[S++]=I,A[S++]=I,A[S++]=C}}M.version=m;const b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){const _=r.get(p);if(_){const x=p.index;x!==null&&_.version<x.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function h3(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function f3(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u3(i,t,e){const n=new WeakMap,s=new Ue;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let y=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),_===!0&&(M=2),x===!0&&(M=3);let A=o.attributes.position.count*M,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const g=new Float32Array(A*b*4*f),S=new Vg(g,A,b,f);S.type=Xn,S.needsUpdate=!0;const C=M*4;for(let I=0;I<f;I++){const U=m[I],D=v[I],k=E[I],H=A*b*4*I;for(let X=0;X<U.count;X++){const B=X*C;p===!0&&(s.fromBufferAttribute(U,X),g[H+B+0]=s.x,g[H+B+1]=s.y,g[H+B+2]=s.z,g[H+B+3]=0),_===!0&&(s.fromBufferAttribute(D,X),g[H+B+4]=s.x,g[H+B+5]=s.y,g[H+B+6]=s.z,g[H+B+7]=0),x===!0&&(s.fromBufferAttribute(k,X),g[H+B+8]=s.x,g[H+B+9]=s.y,g[H+B+10]=s.z,g[H+B+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:S,size:new Ot(A,b)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function d3(i,t,e,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const p3={[ed]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function x3(i,t,e,n,s,r){const a=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new je;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));const f=new n_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),d=new vd(-1,1,1,-1,0,1);let p=null,_=null,x=!1,m,v=null,E=[],M=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),c!==null&&c.setSize(b,g);for(let S=0;S<E.length;S++){const C=E[S];C.setSize&&C.setSize(b,g)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;const g=a.width,S=a.height;E.length>0&&o===null&&(o=new Fn(g,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(g,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&E.some(y=>y.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Wa(g,S),r===!0&&(l.format=Is,l.type=Ga)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let y=0;y<E.length;y++){const I=E[y];I.setSize&&I.setSize(g,S),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(b,g){if(x||b.toneMapping===Hs&&E.length===0)return!1;if(v=g,g!==null){const S=g.width,C=g.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Hs,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,x=!0;const g=performance.now(),S=(g-A)/1e3;A=g;let C=a,y=o;for(let I=0;I<E.length;I++){const U=E[I];U.enabled!==!1&&(U.render(b,y,C,S),U.needsSwap!==!1&&(C=y,y=y===o?c:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},fe.getTransfer(p)===ye&&(f.defines.SRGB_TRANSFER="");const I=p3[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(u,d),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const f_=new zn,u_=new Wa(1,1),d_=new Qg(1),p_=new Vg,x_=new SA,m_=new Jg,em=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function to(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function n0(i,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function _3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function v3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function M3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(xn(e,n))return;rm.set(n),i.uniformMatrix2fv(this.addr,!1,rm),mn(e,n)}}function S3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(xn(e,n))return;sm.set(n),i.uniformMatrix3fv(this.addr,!1,sm),mn(e,n)}}function b3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(xn(e,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),mn(e,n)}}function E3(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function w3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function T3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function y3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function R3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function L3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function i0(i){return i.version===0&&(i.compareFunction=zg,i.needsUpdate=!0),i}function I3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=i0(u_):r=f_,e.setTexture2D(t||r,s)}function P3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x_,s)}function D3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=i0(d_):r=m_,e.setTextureCube(t||r,s)}function N3(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||p_,s)}function U3(i){switch(i){case 5126:return m3;case 35664:return g3;case 35665:return _3;case 35666:return v3;case 35674:return M3;case 35675:return S3;case 35676:return b3;case 5124:case 35670:return E3;case 35667:case 35671:return A3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return y3;case 36294:return C3;case 36295:return R3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return N3}}function O3(i,t){i.uniform1fv(this.addr,t)}function B3(i,t){const e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function z3(i,t){const e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function F3(i,t){const e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function k3(i,t){const e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H3(i,t){const e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G3(i,t){const e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V3(i,t){i.uniform1iv(this.addr,t)}function W3(i,t){i.uniform2iv(this.addr,t)}function X3(i,t){i.uniform3iv(this.addr,t)}function K3(i,t){i.uniform4iv(this.addr,t)}function q3(i,t){i.uniform1uiv(this.addr,t)}function Y3(i,t){i.uniform2uiv(this.addr,t)}function Z3(i,t){i.uniform3uiv(this.addr,t)}function j3(i,t){i.uniform4uiv(this.addr,t)}function $3(i,t,e){const n=this.cache,s=t.length,r=n0(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=i0(u_):a=f_;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J3(i,t,e){const n=this.cache,s=t.length,r=n0(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||x_,r[a])}function Q3(i,t,e){const n=this.cache,s=t.length,r=n0(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=i0(d_):a=m_;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tC(i,t,e){const n=this.cache,s=t.length,r=n0(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||p_,r[a])}function eC(i){switch(i){case 5126:return O3;case 35664:return B3;case 35665:return z3;case 35666:return F3;case 35674:return k3;case 35675:return H3;case 35676:return G3;case 5124:case 35670:return V3;case 35667:case 35671:return W3;case 35668:case 35672:return X3;case 35669:case 35673:return K3;case 5125:return q3;case 36294:return Y3;case 36295:return Z3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return $3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return Q3;case 36289:case 36303:case 36311:case 36292:return tC}}class nC{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U3(e.type)}}class iC{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eC(e.type)}}class sC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const df=/(\w+)(\])?(\[|\.)?/g;function am(i,t){i.seq.push(t),i.map[t.id]=t}function rC(i,t,e){const n=i.name,s=n.length;for(df.lastIndex=0;;){const r=df.exec(n),a=df.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){am(e,l===void 0?new nC(o,i,t):new iC(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new sC(o),am(e,f)),e=f}}}class Wl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);rC(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function om(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const aC=37297;let oC=0;function cC(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cm=new te;function lC(i){fe._getMatrix(cm,fe.workingColorSpace,i);const t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Sh:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cC(i.getShaderSource(t),o)}else return r}function hC(i,t){const e=lC(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fC={[ed]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[Zh]:"ACESFilmic",[rd]:"AgX",[ad]:"Neutral",[sd]:"Custom"};function uC(i,t){const e=fC[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fl=new N;function dC(){fe.getLuminanceCoefficients(fl);const i=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pC(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function xC(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mC(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Bo(i){return i!==""}function hm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(gC,_C)}function _C(i,t){const e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}const vC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(vC,MC)}function MC(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const SC={[Vo]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function bC(i){return SC[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EC={[Gr]:"ENVMAP_MODE_REFRACTION"};function AC(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EC[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wC={[td]:"ENVMAP_BLENDING_MULTIPLY",[tA]:"ENVMAP_BLENDING_MIX",[eA]:"ENVMAP_BLENDING_ADD"};function TC(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wC[i.combine]||"ENVMAP_BLENDING_NONE"}function yC(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=bC(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=AC(e),f=TC(e),u=pC(e),d=xC(r),p=s.createProgram();let _,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),x.length>0&&(x+=`
`)):(_=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),x=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hs?"#define TONE_MAPPING":"",e.toneMapping!==Hs?oe.tonemapping_pars_fragment:"",e.toneMapping!==Hs?uC("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,hC("linearToOutputTexel",e.outputColorSpace),dC(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),a=Tu(a),a=hm(a,e),a=fm(a,e),o=Tu(o),o=hm(o,e),o=fm(o,e),a=um(a),o=um(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===lx?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const v=m+_+a,E=m+x+o,M=om(s,s.VERTEX_SHADER,v),A=om(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(y){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",k=I.trim(),H=U.trim(),X=D.trim();let B=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{const W=lm(s,M,"vertex"),Q=lm(s,A,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+k+`
`+W+`
`+Q)}else k!==""?jt("WebGLProgram: Program Info Log:",k):(H===""||X==="")&&(q=!1);q&&(y.diagnostics={runnable:B,programLog:k,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:x}})}s.deleteShader(M),s.deleteShader(A),g=new Wl(s,p),S=mC(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,aC)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oC++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}let CC=0;class RC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new LC(t),e.set(t,n)),n}}class LC{constructor(t){this.id=CC++,this.code=t,this.usedTimes=0}}function IC(i){return i===Vr||i===gh||i===_h}function PC(i,t,e,n,s,r){const a=new Wg,o=new RC,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,S,C,y,I,U){const D=y.fog,k=I.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?y.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||H,X),q=u[g.type];let W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));const Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ot=Q!==void 0?Q.length:0;let Ct=0;k.morphAttributes.position!==void 0&&(Ct=1),k.morphAttributes.normal!==void 0&&(Ct=2),k.morphAttributes.color!==void 0&&(Ct=3);let $t,nt,At,Dt;if(q){const bt=rs[q];$t=bt.vertexShader,nt=bt.fragmentShader}else{$t=g.vertexShader,nt=g.fragmentShader;const bt=o.getVertexShaderStage(g),ae=o.getFragmentShaderStage(g);o.update(g,bt,ae),At=bt.id,Dt=ae.id}const Vt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),ee=I.isInstancedMesh===!0,cn=I.isBatchedMesh===!0,Wt=!!g.map,Re=!!g.matcap,Ge=!!B,de=Ge&&B.isPMREMTexture===!0,En=!!g.aoMap,$e=!!g.lightMap,vi=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,Ii=!!g.displacementMap,An=!!g.emissiveMap,li=!!g.metalnessMap,Mi=!!g.roughnessMap,Si=g.anisotropy>0,F=g.clearcoat>0,bi=g.diffuseRoughness>0,We=g.dispersion>0,Xe=g.retroreflectivity>0,pt=g.iridescence>0,dn=g.sheen>0,Xt=g.transmission>0,Qt=Si&&!!g.anisotropyMap,L=F&&!!g.clearcoatMap,w=F&&!!g.clearcoatNormalMap,G=F&&!!g.clearcoatRoughnessMap,st=bi&&!!g.diffuseRoughnessMap,it=pt&&!!g.iridescenceMap,ut=pt&&!!g.iridescenceThicknessMap,xt=dn&&!!g.sheenColorMap,tt=dn&&!!g.sheenRoughnessMap,et=!!g.specularMap,dt=!!g.specularColorMap,Pt=!!g.specularIntensityMap,P=Xt&&!!g.transmissionMap,$=Xt&&!!g.thicknessMap,rt=!!g.gradientMap,ct=!!g.alphaMap,_t=g.alphaTest>0,St=!!g.alphaHash,Kt=!!g.extensions;let at=Hs;g.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(at=i.toneMapping);const se=de?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,zt={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:$t,fragmentShader:nt,defines:g.defines,customVertexShaderID:At,customFragmentShaderID:Dt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:cn,batchingColor:cn&&I._colorsTexture!==null,instancing:ee,instancingColor:ee&&I.instanceColor!==null,instancingMorph:ee&&I.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Wt,matcap:Re,envMap:Ge,envMapMode:Ge&&B.mapping,envMapPMREM:de,envMapMaxLod:de?se.length-1:null,envMapSize:de?se[0].width:null,aoMap:En,lightMap:$e,bumpMap:vi,normalMap:Ve,displacementMap:Ii,emissiveMap:An,normalMapObjectSpace:Ve&&g.normalMapType===sA,normalMapTangentSpace:Ve&&g.normalMapType===vh,packedNormalMap:Ve&&g.normalMapType===vh&&IC(g.normalMap.format),metalnessMap:li,roughnessMap:Mi,anisotropy:Si,anisotropyMap:Qt,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:bi,diffuseRoughnessMap:st,dispersion:We,retroreflection:Xe,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:ut,sheen:dn,sheenColorMap:xt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:dt,specularIntensityMap:Pt,transmission:Xt,transmissionMap:P,thicknessMap:$,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Wo&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:St,combine:g.combine,mapUv:Wt&&d(g.map.channel),aoMapUv:En&&d(g.aoMap.channel),lightMapUv:$e&&d(g.lightMap.channel),bumpMapUv:vi&&d(g.bumpMap.channel),normalMapUv:Ve&&d(g.normalMap.channel),displacementMapUv:Ii&&d(g.displacementMap.channel),emissiveMapUv:An&&d(g.emissiveMap.channel),metalnessMapUv:li&&d(g.metalnessMap.channel),roughnessMapUv:Mi&&d(g.roughnessMap.channel),anisotropyMapUv:Qt&&d(g.anisotropyMap.channel),clearcoatMapUv:L&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(g.sheenRoughnessMap.channel),specularMapUv:et&&d(g.specularMap.channel),specularColorMapUv:dt&&d(g.specularColorMap.channel),specularIntensityMapUv:Pt&&d(g.specularIntensityMap.channel),transmissionMapUv:P&&d(g.transmissionMap.channel),thicknessMapUv:$&&d(g.thicknessMap.channel),alphaMapUv:ct&&d(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ve||Si),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Wt||ct),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Wt&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:An&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===pi,flipSided:g.side===qn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||cn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function _(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(x(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function x(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const S=u[g.type];let C;if(S){const y=rs[S];C=Ka.clone(y.uniforms)}else C=g.uniforms;return C}function E(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new yC(i,S,g,s),l.push(C),h.set(S,C)),C}function M(g){if(--g.usedTimes===0){const S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:b}}function DC(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function NC(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xm(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,x,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=x,v.group=m),t++,v}function c(u,d,p,_,x,m,v){v.reversedDepth===!0&&(x=-x);const E=o(u,d,p,_,x,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function l(u,d,p,_,x,m){const v=o(u,d,p,_,x,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||NC),n.length>1&&n.sort(d||pm),s.length>1&&s.sort(d||pm)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function UC(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new xm,i.set(n,[a])):s>=r.length?(a=new xm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function OC(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ft};break;case"SpotLight":e={position:new N,direction:new N,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function BC(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zC=0;function FC(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kC(i){const t=new OC,e=BC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Jt,a=new Jt;function o(l){let h=0,f=0,u=0,d=0,p=0,_=0,x=0,m=0,v=0,E=0,M=0,A=0,b=0,g=0,S=0,C=0;l.sort(FC);for(let I=0,U=l.length;I<U;I++){const D=l[I],k=D.color,H=D.intensity,X=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vr?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*H,f+=k.g*H,u+=k.b*H;else if(D.isSunLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=B;const ot=W.getViewportCount();for(let Ct=0;Ct<ot;Ct++)n.sunShadowMatrix[_+Ct]=W.getMatrix(Ct),n.sunShadowCascade[_+Ct]=W._cascadeData[Ct];_+=ot,p++}n.sun[d]=q,d++}else if(D.isDirectionalLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[x]=Q,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=D.shadow.matrix,A++}n.directional[x]=q,x++}else if(D.isSpotLight){const q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(k).multiplyScalar(H),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[v]=q;const W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=W.matrix,D.castShadow){const Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=B,g++}v++}else if(D.isRectAreaLight){const q=t.get(D);q.color.copy(k).multiplyScalar(H),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=q,E++}else if(D.isPointLight){const q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=q,m++}else if(D.isHemisphereLight){const q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(H),q.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const y=n.hash;(y.sunLength!==d||y.directionalLength!==x||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==E||y.hemiLength!==M||y.numSunShadows!==p||y.numDirectionalShadows!==A||y.numPointShadows!==b||y.numSpotShadows!==g||y.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=x,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,y.sunLength=d,y.directionalLength=x,y.pointLength=m,y.spotLength=v,y.rectAreaLength=E,y.hemiLength=M,y.numSunShadows=p,y.numDirectionalShadows=A,y.numPointShadows=b,y.numSpotShadows=g,y.numSpotMaps=S,n.version=zC++)}function c(l,h){let f=0,u=0,d=0,p=0,_=0,x=0;const m=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){const M=l[v];if(M.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(M.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const A=n.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function mm(i){const t=new kC(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function HC(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new mm(i),t.set(s,[o])):r>=a.length?(o=new mm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const GC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,WC=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],XC=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gm=new Jt,vo=new N,pf=new N;function KC(i,t,e){let n=new Va;const s=new Ot,r=new Ot,a=new Ue,o=new tw,c=new ew,l={},h=e.maxTextureSize,f={[Hr]:qn,[qn]:Hr,[pi]:pi},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:GC,fragmentShader:VC}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new je;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new He(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let m=this.type;this.render=function(b,g,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===UE&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vo);const C=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ur),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==this.type;D&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=b.length;k<H;k++){const X=b[k],B=X.shadow;if(B===void 0){jt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Oo){if(X.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Fn(s.x,s.y,{format:Vr,type:Bn,minFilter:ri,magFilter:ri,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Wa(s.x,s.y,Xn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Xs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe}else X.isPointLight?(B.map=new Sd(s.x),B.map.depthTexture=new Qg(s.x,ji)):(B.map=new Fn(s.x,s.y),B.map.depthTexture=new Wa(s.x,s.y,ji)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Xs,this.type===Vo?(B.map.depthTexture.compareFunction=W?Bg:Og,B.map.depthTexture.minFilter=ri,B.map.depthTexture.magFilter=ri):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);const ot=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Ct=0;Ct<Q;Ct++){const $t=B.getCamera(Ct);if(X.isPointLight){const nt=B.camera,At=B.matrix,Dt=X.distance||nt.far;Dt!==nt.far&&(nt.far=Dt,nt.updateProjectionMatrix()),vo.setFromMatrixPosition(X.matrixWorld),nt.position.copy(vo),pf.copy(nt.position),pf.add(WC[Ct]),nt.up.copy(XC[Ct]),nt.lookAt(pf),nt.updateMatrixWorld(),At.makeTranslation(-vo.x,-vo.y,-vo.z),gm.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gm,nt.coordinateSystem,nt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(B.map),i.clear());const nt=B.getViewport(Ct);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(a)}n=B.getFrustum(Ct),M(g,S,$t,X,ot,this.type)}B.isPointLightShadow!==!0&&this.type===Oo&&v(B,S),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(C,y,I)};function v(b,g){const S=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fn(s.x,s.y,{format:Vr,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,S,d,_,null)}function E(b,g,S,C){let y=null;const I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)y=I;else if(y=S.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const U=y.uuid,D=g.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let H=k[D];H===void 0&&(H=y.clone(),k[D]=H,g.addEventListener("dispose",A)),y=H}if(y.visible=g.visible,y.wireframe=g.wireframe,C===Oo?y.side=g.shadowSide!==null?g.shadowSide:g.side:y.side=g.shadowSide!==null?g.shadowSide:f[g.side],y.alphaMap=g.alphaMap,y.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,y.map=g.map,y.clipShadows=g.clipShadows,y.clippingPlanes=g.clippingPlanes,y.clipIntersection=g.clipIntersection,y.displacementMap=g.displacementMap,y.displacementScale=g.displacementScale,y.displacementBias=g.displacementBias,y.wireframeLinewidth=g.wireframeLinewidth,y.linewidth=g.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=S}return y}function M(b,g,S,C,y,I){if(b.visible===!1)return;if(b.layers.test(y)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Oo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const k=t.update(b),H=b.material;if(Array.isArray(H)){const X=k.groups;for(let B=0,q=X.length;B<q;B++){const W=X[B],Q=H[W.materialIndex];if(Q&&Q.visible){const ot=E(b,Q,C,I);b.onBeforeShadow(i,b,g,S,k,ot,W),i.renderBufferDirect(S,null,k,ot,b,W),b.onAfterShadow(i,b,g,S,k,ot,W)}}}else if(H.visible){const X=E(b,H,C,I);b.onBeforeShadow(i,b,g,S,k,X,null),i.renderBufferDirect(S,null,k,X,b,null),b.onAfterShadow(i,b,g,S,k,X,null)}}const D=b.children;for(let k=0,H=D.length;k<H;k++)M(D[k],g,S,C,y,I)}function A(b){b.target.removeEventListener("dispose",A);for(const S in l){const C=l[S],y=b.target.uuid;y in C&&(C[y].dispose(),delete C[y])}}}function qC(i,t){function e(){let P=!1;const $=new Ue;let rt=null;const ct=new Ue(0,0,0,0);return{setMask:function(_t){rt!==_t&&!P&&(i.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){P=_t},setClear:function(_t,St,Kt,at,se){se===!0&&(_t*=at,St*=at,Kt*=at),$.set(_t,St,Kt,at),ct.equals($)===!1&&(i.clearColor(_t,St,Kt,at),ct.copy($))},reset:function(){P=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,rt=null,ct=null,_t=null;return{setReversed:function(St){if($!==St){const Kt=t.get("EXT_clip_control");St?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),$=St;const at=_t;_t=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(St){St?wt(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(St){rt!==St&&!P&&(i.depthMask(St),rt=St)},setFunc:function(St){if($&&(St=pA[St]),ct!==St){switch(St){case kf:i.depthFunc(i.NEVER);break;case Hf:i.depthFunc(i.ALWAYS);break;case Gf:i.depthFunc(i.LESS);break;case tc:i.depthFunc(i.LEQUAL);break;case Vf:i.depthFunc(i.EQUAL);break;case Wf:i.depthFunc(i.GEQUAL);break;case Xf:i.depthFunc(i.GREATER);break;case Kf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=St}},setLocked:function(St){P=St},setClear:function(St){_t!==St&&(_t=St,$&&(St=1-St),i.clearDepth(St))},reset:function(){P=!1,rt=null,ct=null,_t=null,$=!1}}}function s(){let P=!1,$=null,rt=null,ct=null,_t=null,St=null,Kt=null,at=null,se=null;return{setTest:function(zt){P||(zt?wt(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(zt){$!==zt&&!P&&(i.stencilMask(zt),$=zt)},setFunc:function(zt,bt,ae){(rt!==zt||ct!==bt||_t!==ae)&&(i.stencilFunc(zt,bt,ae),rt=zt,ct=bt,_t=ae)},setOp:function(zt,bt,ae){(St!==zt||Kt!==bt||at!==ae)&&(i.stencilOp(zt,bt,ae),St=zt,Kt=bt,at=ae)},setLocked:function(zt){P=zt},setClear:function(zt){se!==zt&&(i.clearStencil(zt),se=zt)},reset:function(){P=!1,$=null,rt=null,ct=null,_t=null,St=null,Kt=null,at=null,se=null}}}const r=new e,a=new n,o=new s;let c={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],_=null,x=!1,m=null,v=null,E=null,M=null,A=null,b=null,g=null,S=new ft(0,0,0),C=0,y=!1,I=null,U=null,D=null,k=null,H=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let Q=null,ot={};const Ct=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),nt=new Ue().fromArray(Ct),At=new Ue().fromArray($t);function Dt(P,$,rt,ct){const _t=new Uint8Array(4),St=i.createTexture();i.bindTexture(P,St),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<rt;Kt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D($+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return St}const Vt={};Vt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(tc),Ve(!1),Ii(sx),wt(i.CULL_FACE),$e(Ur);function wt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ee(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function cn(P,$){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[P]===$?!1:(i.bindFramebuffer(P,$),u[P]=$,!0)}function Wt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Re(P,$){let rt=p,ct=!1;if(P){rt=d.get($),rt===void 0&&(rt=[],d.set($,rt));const _t=P.textures;if(rt.length!==_t.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Kt=_t.length;St<Kt;St++)rt[St]=i.COLOR_ATTACHMENT0+St;rt.length=_t.length,ct=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(rt)}function Ge(P){return _!==P?(i.useProgram(P),_=P,!0):!1}const de={[ba]:i.FUNC_ADD,[BE]:i.FUNC_SUBTRACT,[zE]:i.FUNC_REVERSE_SUBTRACT};de[FE]=i.MIN,de[kE]=i.MAX;const En={[HE]:i.ZERO,[GE]:i.ONE,[VE]:i.SRC_COLOR,[yg]:i.SRC_ALPHA,[ZE]:i.SRC_ALPHA_SATURATE,[qE]:i.DST_COLOR,[XE]:i.DST_ALPHA,[WE]:i.ONE_MINUS_SRC_COLOR,[Cg]:i.ONE_MINUS_SRC_ALPHA,[YE]:i.ONE_MINUS_DST_COLOR,[KE]:i.ONE_MINUS_DST_ALPHA,[jE]:i.CONSTANT_COLOR,[$E]:i.ONE_MINUS_CONSTANT_COLOR,[JE]:i.CONSTANT_ALPHA,[QE]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(P,$,rt,ct,_t,St,Kt,at,se,zt){if(P===Ur){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(wt(i.BLEND),x=!0),P!==OE){if(P!==m||zt!==y){if((v!==ba||A!==ba)&&(i.blendEquation(i.FUNC_ADD),v=ba,A=ba),zt)switch(P){case Wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case rx:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ax:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",P);break}else switch(P){case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rx:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ax:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",P);break}E=null,M=null,b=null,g=null,S.set(0,0,0),C=0,m=P,y=zt}return}_t=_t||$,St=St||rt,Kt=Kt||ct,($!==v||_t!==A)&&(i.blendEquationSeparate(de[$],de[_t]),v=$,A=_t),(rt!==E||ct!==M||St!==b||Kt!==g)&&(i.blendFuncSeparate(En[rt],En[ct],En[St],En[Kt]),E=rt,M=ct,b=St,g=Kt),(at.equals(S)===!1||se!==C)&&(i.blendColor(at.r,at.g,at.b,se),S.copy(at),C=se),m=P,y=!1}function vi(P,$){P.side===pi?ee(i.CULL_FACE):wt(i.CULL_FACE);let rt=P.side===qn;$&&(rt=!rt),Ve(rt),P.blending===Wo&&P.transparent===!1?$e(Ur):$e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),li(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function Ii(P){P!==DE?(wt(i.CULL_FACE),P!==U&&(P===sx?i.cullFace(i.BACK):P===NE?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),U=P}function An(P){P!==D&&(B&&i.lineWidth(P),D=P)}function li(P,$,rt){P?(wt(i.POLYGON_OFFSET_FILL),(k!==$||H!==rt)&&(k=$,H=rt,a.getReversed()&&($=-$,rt=-rt),i.polygonOffset($,rt))):ee(i.POLYGON_OFFSET_FILL)}function Mi(P){P?wt(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Si(P){P===void 0&&(P=i.TEXTURE0+X-1),Q!==P&&(i.activeTexture(P),Q=P)}function F(P,$,rt){rt===void 0&&(Q===null?rt=i.TEXTURE0+X-1:rt=Q);let ct=ot[rt];ct===void 0&&(ct={type:void 0,texture:void 0},ot[rt]=ct),(ct.type!==P||ct.texture!==$)&&(Q!==rt&&(i.activeTexture(rt),Q=rt),i.bindTexture(P,$||Vt[P]),ct.type=P,ct.texture=$)}function bi(){const P=ot[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(P){Me("WebGLState:",P)}}function Xe(){try{i.compressedTexImage3D(...arguments)}catch(P){Me("WebGLState:",P)}}function pt(){try{i.texSubImage2D(...arguments)}catch(P){Me("WebGLState:",P)}}function dn(){try{i.texSubImage3D(...arguments)}catch(P){Me("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Me("WebGLState:",P)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Me("WebGLState:",P)}}function L(){try{i.texStorage2D(...arguments)}catch(P){Me("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Me("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){Me("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Me("WebGLState:",P)}}function it(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ut(P,$){f[P]!==$&&(i.pixelStorei(P,$),f[P]=$)}function xt(P){nt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),nt.copy(P))}function tt(P){At.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),At.copy(P))}function et(P,$){let rt=l.get($);rt===void 0&&(rt=new WeakMap,l.set($,rt));let ct=rt.get(P);ct===void 0&&(ct=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,ct,ct),rt.set(P,ct))}function dt(P,$,rt){const _t=l.get($).get(P);c[_t]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,rt),c[_t]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,ot={},u={},c={},d=new WeakMap,p=[],_=null,x=!1,m=null,v=null,E=null,M=null,A=null,b=null,g=null,S=new ft(0,0,0),C=0,y=!1,I=null,U=null,D=null,k=null,H=null,nt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:ee,bindFramebuffer:cn,getBoundFramebuffer:Wt,drawBuffers:Re,useProgram:Ge,setBlending:$e,setMaterial:vi,setFlipSided:Ve,setCullFace:Ii,setLineWidth:An,setPolygonOffset:li,setScissorTest:Mi,activeTexture:Si,bindTexture:F,unbindTexture:bi,compressedTexImage2D:We,compressedTexImage3D:Xe,texImage2D:G,texImage3D:st,pixelStorei:ut,getParameter:it,updateUBOMapping:et,uniformBlockBinding:dt,texStorage2D:L,texStorage3D:w,texSubImage2D:pt,texSubImage3D:dn,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Qt,scissor:xt,viewport:tt,reset:Pt}}function YC(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return x?new OffscreenCanvas(L,w):bh("canvas")}function v(L,w,G){let st=1;const it=Qt(L);if((it.width>G||it.height>G)&&(st=G/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ut=Math.floor(st*it.width),xt=Math.floor(st*it.height);u===void 0&&(u=m(ut,xt));const tt=w?m(ut,xt):u;return tt.width=ut,tt.height=xt,tt.getContext("2d").drawImage(L,0,0,ut,xt),jt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ut+"x"+xt+")."),tt}else return"data"in L&&jt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function E(L){return L.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,G,st,it,ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&xt&&(tt=xt.R16_EXT),G===i.SHORT&&xt&&(tt=xt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),w===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&xt&&(tt=xt.RG16_EXT),G===i.SHORT&&xt&&(tt=xt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&xt&&(tt=xt.RGB16_EXT),G===i.SHORT&&xt&&(tt=xt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){const et=ut?Sh:fe.getTransfer(it);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=et===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xt&&(tt=xt.RGBA16_EXT),G===i.SHORT&&xt&&(tt=xt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(L,w){let G;return L?w===null||w===ji||w===Ga?G=i.DEPTH24_STENCIL8:w===Xn?G=i.DEPTH32F_STENCIL8:w===ec&&(G=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Ga?G=i.DEPTH_COMPONENT24:w===Xn?G=i.DEPTH_COMPONENT32F:w===ec&&(G=i.DEPTH_COMPONENT16),G}function S(L,w){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function C(L){const w=new WeakRef(L);n.get(L).__ref=w,p.add(w),_.register(L,w,w)}function y(L){const w=n.get(L).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function I(L){D(L.target)}function U(L){k(L.target)}function D(L){L.removeEventListener("dispose",I),y(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function k(L){L.removeEventListener("dispose",U),y(L),q(L)}function H(){for(const L of p){const w=L.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):D(w))}p.clear(),f.clear()}function X(L){const w=n.get(L);if(w.__webglInit===void 0)return;const G=L.source,st=d.get(G);if(st){const it=st[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(L),Object.keys(st).length===0&&d.delete(G)}n.remove(L)}function B(L){const w=n.get(L);i.deleteTexture(w.__webglTexture);const G=L.source,st=d.get(G);delete st[w.__cacheKey],a.memory.textures--}function q(L){const w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();const G=L.depthTexture;if(G&&G.renderTarget===L&&D(G),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ut=0;ut<w.__webglFramebuffer[it].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[it][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const st=L.textures;for(let it=0,ut=st.length;it<ut;it++){const xt=n.get(st[it]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(st[it])}n.remove(L)}let W=0;function Q(){W=0}function ot(){return W}function Ct(L){W=L}function $t(){const L=W;return L>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function nt(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function At(L,w){const G=n.get(L);if(L.isVideoTexture&&dn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const st=L.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(G,L,w);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function Dt(L,w){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){$e(G,L,w);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Vt(L,w){const G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){$e(G,L,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function wt(L,w){const G=n.get(L);if(L.version>0&&G.__version!==L.version){vi(G,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const ee={[mh]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[qf]:i.MIRRORED_REPEAT},cn={[Qe]:i.NEAREST,[U0]:i.NEAREST_MIPMAP_NEAREST,[ox]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[nA]:i.LINEAR_MIPMAP_NEAREST,[Ha]:i.LINEAR_MIPMAP_LINEAR},Wt={[aA]:i.NEVER,[zg]:i.ALWAYS,[oA]:i.LESS,[Og]:i.LEQUAL,[cA]:i.EQUAL,[Bg]:i.GEQUAL,[lA]:i.GREATER,[hA]:i.NOTEQUAL};function Re(L,w){let G=w.magFilter,st=w.minFilter;if(w.type===Xn&&w.format!==Xs&&w.format!==Is&&t.has("OES_texture_float_linear")===!1&&((G!==Qe||st!==Qe&&st!==U0)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Qe,st=st!==Qe&&st!==ri&&w.mipmaps.length>0?U0:Qe),i.texParameteri(L,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ee[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,cn[G]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,cn[st]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==ox&&w.minFilter!==Ha||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(L,w){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),C(w));const st=w.source;let it=d.get(st);it===void 0&&(it={},d.set(st,it));const ut=nt(w);if(ut!==L.__cacheKey){it[ut]===void 0&&(it[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[ut].usedTimes++;const xt=it[L.__cacheKey];xt!==void 0&&(it[L.__cacheKey].usedTimes--,xt.usedTimes===0&&B(w)),L.__cacheKey=ut,L.__webglTexture=it[ut].texture}return G}function de(L,w,G){return Math.floor(Math.floor(L/G)/w)}function En(L,w,G,st){const ut=L.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,st,w.data);else{ut.sort((Pt,P)=>Pt.start-P.start);let xt=0;for(let Pt=1;Pt<ut.length;Pt++){const P=ut[xt],$=ut[Pt],rt=P.start+P.count,ct=de($.start,w.width,4),_t=de(P.start,w.width,4);$.start<=rt+1&&ct===_t&&de($.start+$.count-1,w.width,4)===ct?P.count=Math.max(P.count,$.start+$.count-P.start):(++xt,ut[xt]=$)}ut.length=xt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Pt=0,P=ut.length;Pt<P;Pt++){const $=ut[Pt],rt=Math.floor($.start/4),ct=Math.ceil($.count/4),_t=rt%w.width,St=Math.floor(rt/w.width),Kt=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,_t,St,Kt,at,G,st,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function $e(L,w,G){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);const it=Ge(L,w),ut=w.source;e.bindTexture(st,L.__webglTexture,i.TEXTURE0+G);const xt=n.get(ut);if(ut.version!==xt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const at=fe.getPrimaries(fe.workingColorSpace),se=w.colorSpace===Ps?null:fe.getPrimaries(w.colorSpace),zt=w.colorSpace===Ps||at===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=v(w.image,!1,s.maxTextureSize);et=Xt(w,et);const dt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type);let P=b(w.internalFormat,dt,Pt,w.normalized,w.colorSpace,w.isVideoTexture);Re(st,w);let $;const rt=w.mipmaps,ct=w.isVideoTexture!==!0,_t=xt.__version===void 0||it===!0,St=ut.dataReady,Kt=S(w,et);if(w.isDepthTexture)P=g(w.format===Is,w.type),_t&&(ct?e.texStorage2D(i.TEXTURE_2D,1,P,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,P,et.width,et.height,0,dt,Pt,null));else if(w.isDataTexture)if(rt.length>0){ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,P,rt[0].width,rt[0].height);for(let at=0,se=rt.length;at<se;at++)$=rt[at],ct?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,Pt,$.data):e.texImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,dt,Pt,$.data);w.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(i.TEXTURE_2D,Kt,P,et.width,et.height),St&&En(w,et,dt,Pt)):e.texImage2D(i.TEXTURE_2D,0,P,et.width,et.height,0,dt,Pt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,P,rt[0].width,rt[0].height,et.depth);for(let at=0,se=rt.length;at<se;at++)if($=rt[at],w.format!==Ri)if(dt!==null)if(ct){if(St)if(w.layerUpdates.size>0){const zt=jx($.width,$.height,w.format,w.type);for(const bt of w.layerUpdates){const ae=$.data.subarray(bt*zt/$.data.BYTES_PER_ELEMENT,(bt+1)*zt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,bt,$.width,$.height,1,dt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,et.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,P,$.width,$.height,et.depth,0,$.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,et.depth,dt,Pt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,P,$.width,$.height,et.depth,0,dt,Pt,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,P,rt[0].width,rt[0].height);for(let at=0,se=rt.length;at<se;at++)$=rt[at],w.format!==Ri?dt!==null?ct?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,$.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,Pt,$.data):e.texImage2D(i.TEXTURE_2D,at,P,$.width,$.height,0,dt,Pt,$.data)}else if(w.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,P,et.width,et.height,et.depth),St)if(w.layerUpdates.size>0){const at=jx(et.width,et.height,w.format,w.type);for(const se of w.layerUpdates){const zt=et.data.subarray(se*at/et.data.BYTES_PER_ELEMENT,(se+1)*at/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,dt,Pt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,Pt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,et.width,et.height,et.depth,0,dt,Pt,et.data);else if(w.isData3DTexture)ct?(_t&&e.texStorage3D(i.TEXTURE_3D,Kt,P,et.width,et.height,et.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,Pt,et.data)):e.texImage3D(i.TEXTURE_3D,0,P,et.width,et.height,et.depth,0,dt,Pt,et.data);else if(w.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(i.TEXTURE_2D,Kt,P,et.width,et.height);else{let at=et.width,se=et.height;for(let zt=0;zt<Kt;zt++)e.texImage2D(i.TEXTURE_2D,zt,P,at,se,0,dt,Pt,null),at>>=1,se>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==at){at.appendChild(et),f.add(w),at.onpaint=ae=>{const ln=ae.changedElements;for(const Pi of f)ln.includes(Pi.image)&&(Pi.needsUpdate=!0)},at.requestPaint();return}let se;try{se=at.getElementImageDefaultSize(et)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;at.requestPaint();return}const zt=Math.ceil(se.width),bt=Math.ceil(se.height);if(zt===0||bt===0)return;(_t||L.__width!==zt||L.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=zt,L.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:zt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&_t){const at=Qt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,P,at.width,at.height)}for(let at=0,se=rt.length;at<se;at++)$=rt[at],ct?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt,Pt,$):e.texImage2D(i.TEXTURE_2D,at,P,dt,Pt,$);w.generateMipmaps=!1}else if(ct){if(_t){const at=Qt(et);e.texStorage2D(i.TEXTURE_2D,Kt,P,at.width,at.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Pt,et)}else e.texImage2D(i.TEXTURE_2D,0,P,dt,Pt,et);E(w)&&w.mipmapsAutoUpdate===!0&&M(st),xt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function vi(L,w,G){if(w.image.length!==6)return;const st=Ge(L,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);const ut=n.get(it);if(it.version!==ut.__version||st===!0){e.activeTexture(i.TEXTURE0+G);const xt=fe.getPrimaries(fe.workingColorSpace),tt=w.colorSpace===Ps?null:fe.getPrimaries(w.colorSpace),et=w.colorSpace===Ps||xt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const dt=w.isCompressedTexture||w.image[0].isCompressedTexture,Pt=w.image[0]&&w.image[0].isDataTexture,P=[];for(let bt=0;bt<6;bt++)!dt&&!Pt?P[bt]=v(w.image[bt],!0,s.maxCubemapSize):P[bt]=Pt?w.image[bt].image:w.image[bt],P[bt]=Xt(w,P[bt]);const $=P[0],rt=r.convert(w.format,w.colorSpace),ct=r.convert(w.type);let _t=b(w.internalFormat,rt,ct,w.normalized,w.colorSpace);const St=w.isVideoTexture!==!0,Kt=ut.__version===void 0||st===!0,at=it.dataReady;let se=S(w,$);Re(i.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(_t=g(w.format===Is,w.type),Kt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,$.width,$.height,0,rt,ct,null)}else if(dt){St&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,_t,$.width,$.height);for(let bt=0;bt<6;bt++){zt=P[bt].mipmaps;for(let ae=0;ae<zt.length;ae++){const ln=zt[ae];w.format!==Ri?rt!==null?St?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae,0,0,ln.width,ln.height,rt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae,_t,ln.width,ln.height,0,ln.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae,0,0,ln.width,ln.height,rt,ct,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae,_t,ln.width,ln.height,0,rt,ct,ln.data)}}}else{if(zt=w.mipmaps,St&&Kt){zt.length>0&&se++;const bt=Qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Pt){St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,P[bt].width,P[bt].height,rt,ct,P[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,P[bt].width,P[bt].height,0,rt,ct,P[bt].data);for(let ae=0;ae<zt.length;ae++){const Pi=zt[ae].image[bt].image;St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae+1,0,0,Pi.width,Pi.height,rt,ct,Pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae+1,_t,Pi.width,Pi.height,0,rt,ct,Pi.data)}}else{St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ct,P[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,rt,ct,P[bt]);for(let ae=0;ae<zt.length;ae++){const ln=zt[ae];St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae+1,0,0,rt,ct,ln.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ae+1,_t,rt,ct,ln.image[bt])}}}E(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ut.__version=it.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ve(L,w,G,st,it,ut){const xt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=b(G.internalFormat,xt,tt,G.normalized,G.colorSpace),dt=n.get(w),Pt=n.get(G);if(Pt.__renderTarget=w,!dt.__hasExternalTextures){const P=Math.max(1,w.width>>ut),$=Math.max(1,w.height>>ut);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ut,et,P,$,w.depth,0,xt,tt,null):e.texImage2D(it,ut,et,P,$,0,xt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,it,Pt.__webglTexture,0,Xe(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,it,Pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ii(L,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){const st=w.depthTexture,it=st&&st.isDepthTexture?st.type:null,ut=g(w.stencilBuffer,it),xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(w),ut,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,L)}else{const st=w.textures;for(let it=0;it<st.length;it++){const ut=st[it],xt=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),et=b(ut.internalFormat,xt,tt,ut.normalized,ut.colorSpace);pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(w),et,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function An(L,w,G){const st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(w.depthTexture);it.__renderTarget=w;const ut=st?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||ut.width!==w.width||ut.height!==w.height)&&(ut.width=w.width,ut.height=w.height,w.depthTexture.needsUpdate=!0),st?wt(w.depthTexture,0):At(w.depthTexture,0);const xt=it.__webglTexture,tt=Xe(w),et=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,dt=w.depthTexture.format===Is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xs)pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,et,xt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,et,xt,0);else if(w.depthTexture.format===Is)pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,et,xt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,et,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(L){const w=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const st=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=st}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)An(w.__webglFramebuffer[st],L,st);else L.texture.mipmaps.length>0?An(w.__webglFramebuffer[0],L,0):An(w.__webglFramebuffer,L,0);else if(G){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),Ii(w.__webglDepthbuffer[st],L,!1);else{const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ut)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ii(w.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mi(L,w,G){const st=n.get(L);w!==void 0&&Ve(st.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&li(L)}function Si(L){const w=L.texture,G=n.get(L),st=n.get(w);L.addEventListener("dispose",U),C(L);const it=L.textures,ut=L.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xt)for(let tt=0,et=it.length;tt<et;tt++){const dt=n.get(it[tt]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&pt(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){const et=it[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);const dt=r.convert(et.format,et.colorSpace),Pt=r.convert(et.type),P=b(et.internalFormat,dt,Pt,et.normalized,et.colorSpace,L.isXRRenderTarget===!0),$=Xe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ii(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Re(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Ve(G.__webglFramebuffer[tt][et],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Ve(G.__webglFramebuffer[tt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let tt=0,et=it.length;tt<et;tt++){const dt=it[tt],Pt=n.get(dt);let P=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Pt.__webglTexture),Re(P,dt),Ve(G.__webglFramebuffer,L,dt,i.COLOR_ATTACHMENT0+tt,P,0),E(dt)&&M(P)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,st.__webglTexture),Re(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Ve(G.__webglFramebuffer[et],L,w,i.COLOR_ATTACHMENT0,tt,et);else Ve(G.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,tt,0);E(w)?M(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&li(L)}function F(L){const w=L.textures;for(let G=0,st=w.length;G<st;G++){const it=w[G];if(E(it)&&it.mipmapsAutoUpdate===!0){const ut=A(L),xt=n.get(it).__webglTexture;e.bindTexture(ut,xt),M(ut),e.unbindTexture()}}}const bi=[];function We(L){if(L.samples>0){if(pt(L)===!1){const w=L.textures,G=L.width,st=L.height;let it=i.COLOR_BUFFER_BIT;const ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(L),tt=w.length>1;if(tt)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const Pt=n.get(w[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,it,i.NEAREST),c===!0&&(bi.length=0,bi.push(i.COLOR_ATTACHMENT0+dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bi.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const Pt=n.get(w[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Xe(L){return Math.min(s.maxSamples,L.samples)}function pt(L){const w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dn(L){const w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Xt(L,w){const G=L.colorSpace,st=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Mh&&G!==Ps&&(fe.getTransfer(G)===ye?(st!==Ri||it!==xi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",G)),w}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=$t,this.resetTextureUnits=Q,this.getTextureUnits=ot,this.setTextureUnits=Ct,this.setTexture2D=At,this.setTexture2DArray=Dt,this.setTexture3D=Vt,this.setTextureCube=wt,this.rebindTextures=Mi,this.setupRenderTarget=Si,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=pt,this.dispose=H}function ZC(i,t){function e(n,s=Ps){let r;const a=fe.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===cd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ld)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lg)return i.BYTE;if(n===Ig)return i.SHORT;if(n===ec)return i.UNSIGNED_SHORT;if(n===od)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Ng)return i.ALPHA;if(n===Ug)return i.RGB;if(n===Ri)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===hd)return i.RED;if(n===jh)return i.RED_INTEGER;if(n===Vr)return i.RG;if(n===fd)return i.RG_INTEGER;if(n===ud)return i.RGBA_INTEGER;if(n===kl||n===Hl||n===Gl||n===Vl)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yf||n===Zf||n===jf||n===$f)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$f)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jf||n===Qf||n===tu||n===eu||n===nu||n===gh||n===iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jf||n===Qf)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eu)return r.COMPRESSED_R11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gh)return r.COMPRESSED_RG11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===su||n===ru||n===au||n===ou||n===cu||n===lu||n===hu||n===fu||n===uu||n===du||n===pu||n===xu||n===mu||n===gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_u||n===vu||n===Mu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_u)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===bu||n===_h||n===Eu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$C=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class JC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new t_(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:jC,fragmentShader:$C,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QC extends qr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",x=new JC,m={},v=e.getContextAttributes();let E=null,M=null;const A=[],b=[],g=new Ot;let S=null,C=null;const y=new Vi;y.viewport=new Ue;const I=new Vi;I.viewport=new Ue;const U=[y,I],D=new rw;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let At=A[nt];return At===void 0&&(At=new K0,A[nt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(nt){let At=A[nt];return At===void 0&&(At=new K0,A[nt]=At),At.getGripSpace()},this.getHand=function(nt){let At=A[nt];return At===void 0&&(At=new K0,A[nt]=At),At.getHandSpace()};function X(nt){const At=b.indexOf(nt.inputSource);if(At===-1)return;const Dt=A[At];Dt!==void 0&&(Dt.update(nt.inputSource,nt.frame,l||a),Dt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let nt=0;nt<A.length;nt++){const At=b[nt];At!==null&&(b[nt]=null,A[nt].disconnect(At))}k=null,H=null,x.reset();for(const nt in m)delete m[nt];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){const nt=C.camera;nt.fov=C.fov,nt.zoom=C.zoom,nt.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Vt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=v.stencil?Is:Xs,Vt=v.stencil?Ga:ji);const ee={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ee),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Fn(u.textureWidth,u.textureHeight,{format:Ri,type:xi,depthTexture:new Wa(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(nt){for(let At=0;At<nt.removed.length;At++){const Dt=nt.removed[At],Vt=b.indexOf(Dt);Vt>=0&&(b[Vt]=null,A[Vt].disconnect(Dt))}for(let At=0;At<nt.added.length;At++){const Dt=nt.added[At];let Vt=b.indexOf(Dt);if(Vt===-1){for(let ee=0;ee<A.length;ee++)if(ee>=b.length){b.push(Dt),Vt=ee;break}else if(b[ee]===null){b[ee]=Dt,Vt=ee;break}if(Vt===-1)break}const wt=A[Vt];wt&&wt.connect(Dt)}}function W(nt,At){At===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(At.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let At=nt.near,Dt=nt.far;x.texture!==null&&(x.depthNear>0&&(At=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),D.near=I.near=y.near=At,D.far=I.far=y.far=Dt,(k!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=nt.layers.mask|6,y.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;const Vt=nt.parent,wt=D.cameras;W(D,Vt);for(let ee=0;ee<wt.length;ee++)W(wt[ee],Vt);D.projectionMatrix.copy(y.projectionMatrix),D.projectionMatrixInverse.copy(y.projectionMatrixInverse),C===null&&nt.isPerspectiveCamera&&(C={camera:nt,fov:nt.fov,zoom:nt.zoom}),Q(nt,D,Vt)};function Q(nt,At,Dt){Dt===null?nt.matrix.copy(At.matrixWorld):(nt.matrix.copy(Dt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(At.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(At.projectionMatrix),nt.projectionMatrixInverse.copy(At.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Au*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(nt){c=nt,u!==null&&(u.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(nt){return m[nt]};let ot=null;function Ct(nt,At){if(h=At.getViewerPose(l||a),p=At,h!==null){const Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Vt=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,Vt=!0);for(let Wt=0;Wt<Dt.length;Wt++){const Re=Dt[Wt];let Ge=null;if(d!==null)Ge=d.getViewport(Re);else{const En=f.getViewSubImage(u,Re);Ge=En.viewport,Wt===0&&(t.setRenderTargetTextures(M,En.colorTexture,En.depthStencilTexture),t.setRenderTarget(M))}let de=U[Wt];de===void 0&&(de=new Vi,de.layers.enable(Wt),de.viewport=new Ue,U[Wt]=de),de.matrix.fromArray(Re.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Re.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Wt===0&&(D.matrix.copy(de.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Vt===!0&&D.cameras.push(de)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Wt=f.getDepthInformation(Dt[0]);Wt&&Wt.isValid&&Wt.texture&&x.init(Wt,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<Dt.length;Wt++){const Re=Dt[Wt].camera;if(Re){let Ge=m[Re];Ge||(Ge=new t_,m[Re]=Ge);const de=f.getCameraImage(Re);Ge.sourceTexture=de}}}}for(let Dt=0;Dt<A.length;Dt++){const Vt=b[Dt],wt=A[Dt];Vt!==null&&wt!==void 0&&wt.update(Vt,At,l||a)}ot&&ot(nt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),p=null}const $t=new a_;$t.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){ot=nt},this.dispose=function(){}}}const tR=new Jt,g_=new te;g_.set(-1,0,0,0,1,0,0,0,1);function eR(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,e_(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,v,E):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===qn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===qn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const v=t.get(m),E=v.envMap,M=v.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(tR.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(g_),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,v,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=E*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,v){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){const v=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nR(i,t,e,n){let s={},r={};function a(v,E){const M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",x));const A=E.program;n.updateUBOMapping(v,A);const b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){const E=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){const E=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,g=M.length;b<g;b++){const S=M[b];if(Array.isArray(S))for(let C=0,y=S.length;C<y;C++)h(S[C],b,C,A);else h(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,A){if(u(v,E,M,A)===!0){const b=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){const y=g[C],I=_(y,!0);f(y,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,A){const b=v.value,g=E+"_"+M;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);const S=A[g];let C=!1;for(let y=0;y<b.length;y++)d(b[y],S,y)===!0&&(C=!0);return C}return d(b,A,g)}function d(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{const A=E[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){const E=v.uniforms;let M=0;const A=16;for(let g=0,S=E.length;g<S;g++){const C=Array.isArray(E[g])?E[g]:[E[g]];for(let y=0,I=C.length;y<I;y++){const U=C[y],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[g])||Array.isArray(U.value);let H=M;for(let B=0,q=D.length;B<q;B++){const W=D[B],Q=_(W,k),ot=M%A,Ct=ot%Q.boundary,$t=ot+Ct;M+=Ct,$t!==0&&A-$t<Q.storage&&(M+=A-$t),B===0&&(H=M),M+=Q.storage}const X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function _(v,E){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){const E=v.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const iR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let is=null;function sR(){return is===null&&(is=new Xo(iR,16,16,Vr,Bn),is.name="DFG_LUT",is.minFilter=ri,is.magFilter=ri,is.wrapS=Bs,is.wrapT=Bs,is.generateMipmaps=!1,is.needsUpdate=!0),is}class rR{constructor(t={}){const{canvas:e=uA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=d,x=new Set([ud,fd,jh]),m=new Set([xi,ji,ec,Ga,cd,ld]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const g=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let I=!1,U=null,D=null,k=null,H=null;this._outputColorSpace=ei;let X=0,B=0,q=null,W=-1,Q=null;const ot=new Ue,Ct=new Ue;let $t=null;const nt=new ft(0);let At=0,Dt=e.width,Vt=e.height,wt=1,ee=null,cn=null;const Wt=new Ue(0,0,Dt,Vt),Re=new Ue(0,0,Dt,Vt);let Ge=!1;const de=new Va,En=new Jh;let $e=!1,vi=!1;const Ve=new Jt,Ii=new N,An=new Ue,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mi=!1;function Si(){return q===null?wt:1}let F=n;function bi(T,O){return e.getContext(T,O)}let We,Xe,pt,dn,Xt,Qt,L,w,G,st,it,ut,xt,tt,et,dt,Pt,P,$,rt,ct,_t,St;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qu}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){const O="webgl2";if(F=bi(O,T),F===null)throw bi(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Me("WebGLRenderer: "+T.message),T}function Kt(){We=new c3(F),We.init(),ct=new ZC(F,We),Xe=new $y(F,We,t,ct),pt=new qC(F,We),Xe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),k=F.createFramebuffer(),H=F.createFramebuffer(),dn=new f3(F),Xt=new DC,Qt=new YC(F,We,pt,Xt,Xe,ct,dn),L=new o3(y),w=new lw(F),_t=new Zy(F,w),G=new l3(F,w,dn,_t),st=new d3(F,G,w,_t,dn),P=new u3(F,Xe,Qt),et=new Jy(Xt),it=new PC(y,L,We,Xe,_t,et),ut=new eR(y,Xt),xt=new UC,tt=new HC(We),Pt=new Yy(y,L,pt,st,p,c),dt=new KC(y,st,Xe),St=new nR(F,dn,Xe,pt),$=new jy(F,We,dn),rt=new h3(F,We,dn),dn.programs=it.programs,y.capabilities=Xe,y.extensions=We,y.properties=Xt,y.renderLists=xt,y.shadowMap=dt,y.state=pt,y.info=dn}_!==xi&&(C=new x3(_,e.width,e.height,o,s,r));const at=new QC(y,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=We.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=We.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(T){T===void 0||T===wt||(wt=T,this.setSize(Dt,Vt,!1))},this.getSize=function(T){return T.set(Dt,Vt)},this.setSize=function(T,O,Y=!0){if(at.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=T,Vt=O,e.width=Math.floor(T*wt),e.height=Math.floor(O*wt),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Dt*wt,Vt*wt).floor()},this.setDrawingBufferSize=function(T,O,Y){Dt=T,Vt=O,wt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===xi){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,O,Y,V){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,O,Y,V),pt.viewport(ot.copy(Wt).multiplyScalar(Si()).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,O,Y,V){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,Y,V),pt.scissor(Ct.copy(Re).multiplyScalar(Si()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){pt.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){cn=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let V=0;if(T){let K=!1;if(q!==null){const mt=q.texture.format;K=x.has(mt)}if(K){const mt=q.texture.type,Nt=m.has(mt),gt=Pt.getClearColor(),Tt=Pt.getClearAlpha(),Ht=gt.r,qt=gt.g,pe=gt.b;Nt?(v[0]=Ht,v[1]=qt,v[2]=pe,v[3]=Tt,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Ht,E[1]=qt,E[2]=pe,E[3]=Tt,F.clearBufferiv(F.COLOR,0,E))}else V|=F.COLOR_BUFFER_BIT}O&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),C!==null&&C.dispose(),Pt.dispose(),xt.dispose(),tt.dispose(),Qt.dispose(),Xt.dispose(),L.dispose(),st.dispose(),G.dispose(),_t.dispose(),St.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Pd),at.removeEventListener("sessionend",Dd),mr.stop()};function se(T){T.preventDefault(),Eh("WebGLRenderer: Context Lost."),I=!0}function zt(){Eh("WebGLRenderer: Context Restored."),I=!1;const T=dn.autoReset,O=dt.enabled,Y=dt.autoUpdate,V=dt.needsUpdate,K=dt.type;Kt(),dn.autoReset=T,dt.enabled=O,dt.autoUpdate=Y,dt.needsUpdate=V,dt.type=K}function bt(T){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){const O=T.target;O.removeEventListener("dispose",ae),ln(O)}function ln(T){Pi(T),Xt.remove(T)}function Pi(T){const O=Xt.get(T).programs;O!==void 0&&(O.forEach(function(Y){it.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,V,K,mt){O===null&&(O=li);const Nt=K.isMesh&&K.matrixWorld.determinantAffine()<0,gt=t2(T,O,Y,V,K);pt.setMaterial(V,Nt);let Tt=Y.index,Ht=1;if(V.wireframe===!0){if(Tt=G.getWireframeAttribute(Y),Tt===void 0)return;Ht=2}const qt=Y.drawRange,pe=Y.attributes.position;let Bt=qt.start*Ht,le=(qt.start+qt.count)*Ht;mt!==null&&(Bt=Math.max(Bt,mt.start*Ht),le=Math.min(le,(mt.start+mt.count)*Ht)),Tt!==null?(Bt=Math.max(Bt,0),le=Math.min(le,Tt.count)):pe!=null&&(Bt=Math.max(Bt,0),le=Math.min(le,pe.count));const Je=le-Bt;if(Je<0||Je===1/0)return;_t.setup(K,V,gt,Y,Tt);let Oe,De=$;if(Tt!==null&&(Oe=w.get(Tt),De=rt,De.setIndex(Oe)),K.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*Si()),De.setMode(F.LINES)):De.setMode(F.TRIANGLES);else if(K.isLine){let yn=V.linewidth;yn===void 0&&(yn=1),pt.setLineWidth(yn*Si()),K.isLineSegments?De.setMode(F.LINES):K.isLineLoop?De.setMode(F.LINE_LOOP):De.setMode(F.LINE_STRIP)}else K.isPoints?De.setMode(F.POINTS):K.isSprite&&De.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(We.get("WEBGL_multi_draw"))De.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const yn=K._multiDrawStarts,Ut=K._multiDrawCounts,Hn=K._multiDrawCount,Ae=Tt?w.get(Tt).bytesPerElement:1,gr=Xt.get(V).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)gr.setValue(F,"_gl_DrawID",Cn),De.render(yn[Cn]/Ae,Ut[Cn])}else if(K.isInstancedMesh)De.renderInstances(Bt,Je,K.count);else if(Y.isInstancedBufferGeometry){const yn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,yn);De.renderInstances(Bt,Je,Ut)}else De.render(Bt,Je)};function Id(T,O,Y,V){U!==null&&T.isNodeMaterial&&U.setObject(V,T),$e===!0&&et.setState(T,Y,!1),T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,so(T,O,V),T.side=Hr,T.needsUpdate=!0,so(T,O,V),T.side=pi):so(T,O,V)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),U!==null&&U.renderStart(T,O,Y),b=tt.get(Y),b.init(O),S.push(b),Y.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),T!==Y&&T.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),vi=this.localClippingEnabled,$e=et.init(this.clippingPlanes,vi),$e===!0&&et.setGlobalState(this.clippingPlanes,O),U!==null&&dt.render(b.state.shadowsArray,Y,O);const V=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const mt=K.material;if(mt)if(Array.isArray(mt))for(let Nt=0;Nt<mt.length;Nt++){const gt=mt[Nt];Id(gt,Y,O,K),V.add(gt)}else Id(mt,Y,O,K),V.add(mt)}),b=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(T,O,Y=null){const V=this.compile(T,O,Y);return new Promise(K=>{function mt(){if(V.forEach(function(Nt){const Tt=Xt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Nt)}),V.size===0){K(T);return}setTimeout(mt,10)}We.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let u0=null;function J_(T){u0&&u0(T)}function Pd(){mr.stop()}function Dd(){mr.start()}const mr=new a_;mr.setAnimationLoop(J_),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(T){u0=T,at.setAnimationLoop(T),T===null?mr.stop():mr.start()},at.addEventListener("sessionstart",Pd),at.addEventListener("sessionend",Dd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,O);const Y=at.enabled===!0&&at.isPresenting===!0,V=C!==null&&(q===null||Y)&&C.begin(y,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,q),b=tt.get(T,S.length),b.init(O),b.state.textureUnits=Qt.getTextureUnits(),S.push(b),Ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?En.setFromArrayCamera(O):de.setFromProjectionMatrix(Ve,Ki,O.reversedDepth),vi=this.localClippingEnabled,$e=et.init(this.clippingPlanes,vi),A=xt.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Nt=y.xr.getDepthSensingMesh();Nt!==null&&d0(Nt,O,-1/0,y.sortObjects)}d0(T,O,0,y.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),y.sortObjects===!0&&A.sort(ee,cn),Mi=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Mi&&Pt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),$e===!0&&et.beginShadows();const K=b.state.shadowsArray;if(dt.render(K,T,O),$e===!0&&et.endShadows(),(V&&C.hasRenderPass())===!1){const Nt=A.opaque,gt=A.transmissive;if(b.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(gt.length>0)for(let Ht=0,qt=Tt.length;Ht<qt;Ht++){const pe=Tt[Ht];Ud(Nt,gt,T,pe)}Mi&&Pt.render(T);for(let Ht=0,qt=Tt.length;Ht<qt;Ht++){const pe=Tt[Ht];Nd(A,T,pe,pe.viewport)}}else gt.length>0&&Ud(Nt,gt,T,O),Mi&&Pt.render(T),Nd(A,T,O)}q!==null&&B===0&&(Qt.updateMultisampleRenderTarget(q),Qt.updateRenderTargetMipmap(q)),V&&C.end(y),T.isScene===!0&&T.onAfterRender(y,T,O),_t.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Qt.setTextureUnits(b.state.textureUnits),$e===!0&&et.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,U!==null&&U.renderEnd()};function d0(T,O,Y,V){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Nt=O.isArrayCamera?En:de;if(!T.frustumCulled||T.intersectsFrustum(Nt)){V&&An.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ve);const gt=st.update(T),Tt=T.material;Tt.visible&&A.push(T,gt,Tt,Y,An.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Nt=O.isArrayCamera?En:de;if(!T.frustumCulled||T.intersectsFrustum(Nt)){const gt=st.update(T),Tt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),An.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),An.copy(gt.boundingSphere.center)),An.applyMatrix4(T.matrixWorld).applyMatrix4(Ve)),Array.isArray(Tt)){const Ht=gt.groups;for(let qt=0,pe=Ht.length;qt<pe;qt++){const Bt=Ht[qt],le=Tt[Bt.materialIndex];le&&le.visible&&A.push(T,gt,le,Y,An.z,Bt,O)}}else Tt.visible&&A.push(T,gt,Tt,Y,An.z,null,O)}}}const mt=T.children;for(let Nt=0,gt=mt.length;Nt<gt;Nt++)d0(mt[Nt],O,Y,V)}function Nd(T,O,Y,V){const{opaque:K,transmissive:mt,transparent:Nt}=T;b.setupLightsView(Y),$e===!0&&et.setGlobalState(y.clippingPlanes,Y),V&&pt.viewport(ot.copy(V)),K.length>0&&vc(K,O,Y),mt.length>0&&vc(mt,O,Y),Nt.length>0&&vc(Nt,O,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ud(T,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Bt=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Fn(1,1,{generateMipmaps:!0,type:Bt?Bn:xi,minFilter:Ha,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const mt=b.state.transmissionRenderTarget[V.id],Nt=V.viewport||ot;mt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);const gt=y.getRenderTarget(),Tt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(mt),y.getClearColor(nt),At=y.getClearAlpha(),At<1&&y.setClearColor(16777215,.5),y.clear(),Mi&&Pt.render(Y);const qt=y.toneMapping;y.toneMapping=Hs;const pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),$e===!0&&et.setGlobalState(y.clippingPlanes,V),vc(T,Y,V),Qt.updateMultisampleRenderTarget(mt),Qt.updateRenderTargetMipmap(mt),We.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let le=0,Je=O.length;le<Je;le++){const Oe=O[le],{object:De,geometry:yn,material:Ut,group:Hn}=Oe;if(Ut.side===pi&&De.layers.test(V.layers)){const Ae=Ut.side;Ut.side=qn,Ut.needsUpdate=!0,Od(De,Y,V,yn,Ut,Hn),Ut.side=Ae,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(Qt.updateMultisampleRenderTarget(mt),Qt.updateRenderTargetMipmap(mt))}y.setRenderTarget(gt,Tt,Ht),y.setClearColor(nt,At),pe!==void 0&&(V.viewport=pe),y.toneMapping=qt}function vc(T,O,Y){const V=O.isScene===!0?O.overrideMaterial:null;for(let K=0,mt=T.length;K<mt;K++){const Nt=T[K],{object:gt,geometry:Tt,group:Ht}=Nt;let qt=Nt.material;qt.allowOverride===!0&&V!==null&&(qt=V),gt.layers.test(Y.layers)&&Od(gt,O,Y,Tt,qt,Ht)}}function Od(T,O,Y,V,K,mt){U!==null&&K.isNodeMaterial&&U.setObject(T,K),T.onBeforeRender(y,O,Y,V,K,mt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(y,O,Y,V,T,mt),K.transparent===!0&&K.side===pi&&K.forceSinglePass===!1?(K.side=qn,K.needsUpdate=!0,y.renderBufferDirect(Y,O,V,K,T,mt),K.side=Hr,K.needsUpdate=!0,y.renderBufferDirect(Y,O,V,K,T,mt),K.side=pi):y.renderBufferDirect(Y,O,V,K,T,mt),T.onAfterRender(y,O,Y,V,K,mt)}function Bd(T){let O=0;for(const Y of T)Y.texture!==null&&O++;return O}function so(T,O,Y){O.isScene!==!0&&(O=li);const V=Xt.get(T),K=b.state.lights,mt=b.state.shadowsArray,Nt=K.state.version,gt=it.getParameters(T,K.state,mt,O,Y,b.state.lightProbeGridArray),Tt=it.getProgramCacheKey(gt);let Ht=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=L.get(T.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",ae),Ht=new Map,V.programs=Ht,V.programVariants=new Map);let pe=Ht.get(Tt);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===Nt)return Fd(T,gt),pe}else gt.uniforms=it.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,Y,gt),T.onBeforeCompile(gt,y),pe=it.acquireProgram(gt,Tt),Ht.set(Tt,pe),V.uniforms=gt.uniforms;const Bt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=et.uniform),Fd(T,gt),V.needsLights=n2(T),V.lightsStateVersion=Nt,V.needsLights&&(Bt.ambientLightColor.value=K.state.ambient,Bt.sunLights.value=K.state.sun,Bt.sunLightShadows.value=K.state.sunShadow,Bt.directionalLights.value=K.state.directional,Bt.directionalLightShadows.value=K.state.directionalShadow,Bt.spotLights.value=K.state.spot,Bt.spotLightShadows.value=K.state.spotShadow,Bt.rectAreaLights.value=K.state.rectArea,Bt.ltc_1.value=K.state.rectAreaLTC1,Bt.ltc_2.value=K.state.rectAreaLTC2,Bt.pointLights.value=K.state.point,Bt.pointLightShadows.value=K.state.pointShadow,Bt.hemisphereLights.value=K.state.hemi,Bt.sunShadowMatrix.value=K.state.sunShadowMatrix,Bt.sunShadowCascade.value=K.state.sunShadowCascade,Bt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Bt.spotLightMatrix.value=K.state.spotLightMatrix,Bt.spotLightMap.value=K.state.spotLightMap,Bt.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=Bd(b.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function Q_(T,O,Y,V,K){const mt=Xt.get(T),Nt=mt.currentProgram.id+","+V+","+K;let gt=mt.programVariants.get(Nt);return gt===void 0?(gt=so(T,O,Y),mt.programVariants.set(Nt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=K),gt}function zd(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Wl.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Fd(T,O){const Y=Xt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function t2(T,O,Y,V,K){O.isScene!==!0&&(O=li),Qt.resetTextureUnits();const mt=O.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,gt=q===null?y.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:fe.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ht=L.get(V.envMap||Nt,Tt),qt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Bt=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color;let Oe=Hs;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=y.toneMapping);const De=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yn=De!==void 0?De.length:0,Ut=Xt.get(V),Hn=b.state.lights;if($e===!0&&(vi===!0||T!==Q)){const Fe=T===Q&&V.id===W;et.setState(V,T,Fe)}let Ae=!1,gr=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Hn.state.version||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==Ht||V.fog===!0&&Ut.fog!==mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==qt||Ut.vertexTangents!==pe||Ut.morphTargets!==Bt||Ut.morphNormals!==le||Ut.morphColors!==Je||Ut.morphTargetsCount!==yn||Ut.numLightProbeGrids!==Bd(b.state.lightProbeGridArray)?Ae=!0:(Ut.outputColorSpace!==gt||Ut.toneMapping!==Oe)&&(gr=!0):(Ae=!0,Ut.__version=V.version);let Cn=Ut.currentProgram;(Ae===!0||gr===!0)&&(Cn=gr===!0?Q_(V,O,K,gt,Oe):so(V,O,K),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Cn,Ut));let Mc=!1,Ys=!1,_r=!1;const ge=Cn.getUniforms(),gn=Ut.uniforms;if(pt.useProgram(Cn.program)&&(Mc=!0,Ys=!0,_r=!0),V.id!==W&&(W=V.id,Ys=!0),Mc||Q!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",T.projectionMatrix),ge.setValue(F,"viewMatrix",T.matrixWorldInverse);const pn=ge.map.cameraPosition;pn!==void 0&&pn.setValue(F,Ii.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ys=!0,_r=!0)}if(Ut.needsLights&&(Hn.state.sunShadowMap.length>0&&ge.setValue(F,"sunShadowMap",Hn.state.sunShadowMap,Qt),Hn.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",Hn.state.directionalShadowMap,Qt),Hn.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",Hn.state.spotShadowMap,Qt),Hn.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",Hn.state.pointShadowMap,Qt)),K.isSkinnedMesh){ge.setOptional(F,K,"bindMatrix"),ge.setOptional(F,K,"bindMatrixInverse");const Fe=K.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(F,"boneTexture",Fe.boneTexture,Qt))}K.isBatchedMesh&&(ge.setOptional(F,K,"batchingTexture"),ge.setValue(F,"batchingTexture",K._matricesTexture,Qt),ge.setOptional(F,K,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",K._indirectTexture,Qt),ge.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",K._colorsTexture,Qt));const Di=Y.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&P.update(K,Y,Cn),(Ys||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,ge.setValue(F,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(gn.envMapIntensity.value=O.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=sR()),Ys){if(ge.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&e2(gn,_r),mt&&V.fog===!0&&ut.refreshFogUniforms(gn,mt),ut.refreshMaterialUniforms(gn,V,wt,Vt,b.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const Fe=M;let pn=0;for(const Ji of b.state.lightProbeGridArray)Ji.texture!==null&&(Fe.textures[pn]=Ji.texture,Fe.min[pn]=Ji.boundingBox.min,Fe.max[pn]=Ji.boundingBox.max,Fe.resolution[pn]=Ji.resolution,Fe.intensity[pn]=Ji.intensity,pn++);for(const Ji in Fe)Fe[Ji].length=pn;gn.probesSH.value=Fe.textures,gn.probesMin.value=Fe.min,gn.probesMax.value=Fe.max,gn.probesResolution.value=Fe.resolution,gn.probesIntensity.value=Fe.intensity}Wl.upload(F,zd(Ut),gn,Qt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Wl.upload(F,zd(Ut),gn,Qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(F,"center",K.center),ge.setValue(F,"modelViewMatrix",K.modelViewMatrix),ge.setValue(F,"normalMatrix",K.normalMatrix),ge.setValue(F,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){const Fe=V.uniformsGroups;for(let pn=0,Ji=Fe.length;pn<Ji;pn++){const Hd=Fe[pn];St.update(Hd,Cn),St.bind(Hd,Cn)}}return Cn}function e2(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function n2(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,O,Y){const V=Xt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=O,Xt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const Y=Xt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){q=T,X=O,B=Y;let V=null,K=!1,mt=!1;if(T){const gt=Xt.get(T);if(gt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),ot.copy(T.viewport),Ct.copy(T.scissor),$t=T.scissorTest,pt.viewport(ot),pt.scissor(Ct),pt.setScissorTest($t),W=-1;return}else if(gt.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Qt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qt=T.depthTexture;if(gt.__boundDepthTexture!==qt){if(qt!==null&&Xt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}const Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(mt=!0);const Ht=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?V=Ht[O][Y]:V=Ht[O],K=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?V=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[Y]:V=Ht,ot.copy(T.viewport),Ct.copy(T.scissor),$t=T.scissorTest}else ot.copy(Wt).multiplyScalar(wt).round(),Ct.copy(Re).multiplyScalar(wt).round(),$t=Ge;if(Y!==0&&(V=D),pt.bindFramebuffer(F.FRAMEBUFFER,V)&&pt.drawBuffers(T,V),pt.viewport(ot),pt.scissor(Ct),pt.setScissorTest($t),K){const gt=Xt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,Y)}else if(mt){const gt=O;for(let Tt=0;Tt<T.textures.length;Tt++){const Ht=Xt.get(T.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,Ht.__webglTexture,Y,gt)}}else if(T!==null&&Y!==0){const gt=Xt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,Y)}W=-1};function kd(T){const O=Xt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Xe.textureFormatReadable(T.format),O.__typeReadable=Xe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Y,V,K,mt,Nt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){const Ht=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{const qt=T.textures[gt],pe=qt.format,Bt=qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);const le=kd(qt);if(le.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-K&&F.readPixels(O,Y,V,K,ct.convert(pe),ct.convert(Bt),mt)}finally{pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,V,K,mt,Nt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-K){const Ht=pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);const qt=T.textures[gt],pe=qt.format,Bt=qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);const le=kd(qt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(O,Y,V,K,ct.convert(pe),ct.convert(Bt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);const Oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dA(F,Oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(Oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){const V=Math.pow(2,-Y),K=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),Nt=O!==null?O.x:0,gt=O!==null?O.y:0;Qt.setTexture2D(T,0),pt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Nt,gt,K,mt),pt.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,V=null,K=0,mt=0){let Nt,gt,Tt,Ht,qt,pe,Bt,le,Je;const Oe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(Y!==null)Nt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{const ge=Math.pow(2,-K);Nt=Math.floor(T.width*ge),gt=Math.floor(T.height*ge),T.isDataArrayTexture?Tt=Oe.depth:T.isData3DTexture?Tt=Math.floor(Oe.depth*ge):Tt=1,Ht=0,qt=0,pe=0}V!==null?(Bt=V.x,le=V.y,Je=V.z):(Bt=0,le=0,Je=0);const De=ct.convert(O.format),yn=ct.convert(O.type);let Ut;O.isData3DTexture?(Qt.setTexture3D(O,0),Ut=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qt.setTexture2DArray(O,0),Ut=F.TEXTURE_2D_ARRAY):(Qt.setTexture2D(O,0),Ut=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Hn=pt.getParameter(F.UNPACK_ROW_LENGTH),Ae=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),gr=pt.getParameter(F.UNPACK_SKIP_PIXELS),Cn=pt.getParameter(F.UNPACK_SKIP_ROWS),Mc=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Oe.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),pt.pixelStorei(F.UNPACK_SKIP_ROWS,qt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,pe);const Ys=T.isDataArrayTexture||T.isData3DTexture,_r=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ge=Xt.get(T),gn=Xt.get(O),Di=Xt.get(ge.__renderTarget),Fe=Xt.get(gn.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Di.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let pn=0;pn<Tt;pn++)Ys&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,K,pe+pn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,mt,Je+pn)),F.blitFramebuffer(Ht,qt,Ht+Nt,qt+gt,Bt,le,Bt+Nt,le+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Xt.has(T)){const ge=Xt.get(T),gn=Xt.get(O);pt.bindFramebuffer(F.READ_FRAMEBUFFER,k),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Di=0;Di<Tt;Di++)Ys?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.__webglTexture,K,pe+Di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,K),_r?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,mt,Je+Di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,mt),K!==0?F.blitFramebuffer(Ht,qt,Ht+Nt,qt+gt,Bt,le,Bt+Nt,le+gt,F.COLOR_BUFFER_BIT,F.NEAREST):_r?F.copyTexSubImage3D(Ut,mt,Bt,le,Je+Di,Ht,qt,Nt,gt):F.copyTexSubImage2D(Ut,mt,Bt,le,Ht,qt,Nt,gt);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _r?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ut,mt,Bt,le,Je,Nt,gt,Tt,De,yn,Oe.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,mt,Bt,le,Je,Oe.width,Oe.height,Tt,De,Oe.data):F.texSubImage3D(Ut,mt,Bt,le,Je,Nt,gt,Tt,De,yn,Oe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Bt,le,Nt,gt,De,yn,Oe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Bt,le,Oe.width,Oe.height,De,Oe.data):F.texSubImage2D(F.TEXTURE_2D,mt,Bt,le,Nt,gt,De,yn,Oe);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,gr),pt.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Mc),mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),pt.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){X=0,B=0,q=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}function s0(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new je;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0,d=0;if(e!==(f.index!==null))return null;for(const p in f.attributes){if(!n.has(p))return null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size||o!==f.morphTargetsRelative)return null;for(const p in f.morphAttributes){if(!s.has(p)||f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=_m(r[h]);if(!f)return null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);const p=_m(d);if(!p)return null;c.morphAttributes[h].push(p)}}}return c}function _m(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor||(e===void 0&&(e=h.itemSize),e!==h.itemSize)||(n===void 0&&(n=h.normalized),n!==h.normalized))return null;const f=h.isInterleavedBufferAttribute?Xn:h.gpuType;if(s===-1&&(s=f),s!==f)return null;r+=h.count*e}const a=new t(r),o=new an(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const aR=new Float64Array(1);new Int32Array(aR.buffer);const Mo=new N;function Ti(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Mo.copy(t),Mo[n]=0,Mo.normalize();const l=.5*a/(a+o),h=1-Mo.angleTo(i)/c;return Math.sign(Mo[e])===1?h*l:o/(a+o)+l+l*(1-h)}class bd extends me{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new N,l=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new N,x=.5/a;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[v+0]=Ti(_,l,"z","y",r,n),d[v+1]=1-Ti(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-Ti(_,l,"z","y",r,n),d[v+1]=1-Ti(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-Ti(_,l,"x","z",r,t),d[v+1]=Ti(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Ti(_,l,"x","z",r,t),d[v+1]=1-Ti(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Ti(_,l,"x","y",r,t),d[v+1]=1-Ti(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=Ti(_,l,"x","y",r,t),d[v+1]=1-Ti(_,l,"y","x",r,e);break}}static fromJSON(t){return new bd(t.width,t.height,t.depth,t.segments,t.radius)}}const __=[];function us(i,t,e,n=!1){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"));const r=new xd(s);return r.colorSpace=n?Ps:ei,r.anisotropy=4,__.push(r),r}let vm=7;const On=()=>(vm=vm*16807%2147483647)/2147483647;function xc(i,t,e,n,s,r){for(let a=0;a<s;a++){const o=On()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${r*On()})`,i.fillRect(t+On()*n,e+On()*n,1+On()*2,1+On()*2)}}const bn={PLAIN:0,YELLOW:1,WHITE:2,TRACKS:3},oR=us(512,512,i=>{for(let t=0;t<4;t++){const e=t%2*256,n=Math.floor(t/2)*256;if(i.fillStyle=t===bn.YELLOW?"#e2b422":t===bn.WHITE?"#d9d8d2":"#262930",i.fillRect(e,n,256,256),xc(i,e,n,252,2600,t===bn.YELLOW||t===bn.WHITE?.35:.14),t===bn.TRACKS)for(const s of[62,92,164,194])i.fillStyle="rgba(8,9,11,0.28)",i.fillRect(e,n+s,256,14)}});function v_(i){return t=>{for(let e=0;e<4;e++){const n=e%2*256,s=Math.floor(e/2)*256,r=e===bn.YELLOW||e===bn.WHITE;if(t.fillStyle=i?r?"#8c8c8c":"#d0d0d0":"#808080",t.fillRect(n,s,256,256),xc(t,n,s,252,r?700:3200,i?.35:.9),e===bn.TRACKS&&i){t.fillStyle="rgba(40,40,40,0.55)";for(const a of[62,92,164,194])t.fillRect(n,s+a,256,14)}if(!(r||!i))for(let a=0;a<4;a++){t.fillStyle="rgba(20,20,20,0.85)",t.beginPath();const o=n+40+On()*176,c=s+40+On()*176;t.ellipse(o,c,8+On()*26,5+On()*12,On()*3,0,Math.PI*2),t.fill()}}}}const cR=us(512,512,v_(!0),!0),lR=us(512,512,v_(!1),!0),hR=[{label:"मेट्रो स्टेशन",color:"#2a0f4a",neon:"#00e5ff"},{label:"चहा & स्नॅक्स",color:"#3a0a22",neon:"#ff3fb4"},{label:"PUNE CENTRAL",color:"#2b1d05",neon:"#ffd23f"}],dr=5,M_=3,Ch=4,fR=i=>`#${i.slice(3,5).repeat(3)}`;function r0(i){return t=>{const e=i==="glow",n=i==="surface",s=i==="bump";i!=="color"&&(t.fillStyle=e?"#000":s?"#a0a0a0":"rgb(0,220,0)",t.fillRect(0,0,512,512*dr));const r=(a,o,c,l,h,f,u=!1)=>{t.fillStyle=e?o:n?u?"rgb(255,45,180)":"rgb(0,220,0)":s?u?"#303030":fR(a):a,t.fillRect(c,l,h,f)};for(let a=0;a<dr;a++){const o=a*512,c=a===Ch;if(r(c?"#24384d":"#e9e2d4","#000",0,o,512,512,c),r(c?"#9aa6b4":"#b9ae9b","#000",0,o+238,512,18),c)for(let u=0;u<8;u++)for(let d=0;d<2;d++){const p=(u*3+d*5)%4===0?"#9fd6ff":(u+d)%5===0?"#ffc766":"#000";r(d?"#2f5573":"#4a7a9c",p,u*64+4,o+8+d*114,56,106,!0)}else if((a===1?[[40,110],[201,110],[362,110]]:[[60,170],[282,170]]).forEach(([_,x],m)=>{r("#8a7f70","#000",_-14,o+34,x+28,160),r("#3f372e","#000",_-8,o+40,x+16,148);const v=(m+a)%3!==1?"#ffc766":"#000";r("#47687f",v,_,o+50,x,130,!0),r("#a9c4d6",v,_+8,o+58,x*.3,60,!0),r("#5b5145","#000",_+x/2-3,o+50,6,130),r("#5b5145","#000",_,o+108,x,5),r("#d8cfbf","#000",_-16,o+190,x+32,9)}),a!==1){const _=a===0?40:262;r("#8d8272","#000",_,o+196,210,14);for(let x=0;x<=10;x++)r("#3d3a36","#000",_+x*20,o+150,5,48);r("#3d3a36","#000",_,o+148,205,6)}const l=o+256,h=hR[a%3],f=a===M_;if(r(f?"#7a1f12":h.color,f?"#3a1008":"#12081a",14,l+10,484,76),!n&&!s){t.strokeStyle=f?e?"#000":"#a8432f":h.neon,t.lineWidth=6,t.strokeRect(20,l+16,472,64),t.fillStyle=f?e?"#ffd98a":"#fff4d0":e?h.neon:"#fff4d0",t.font='800 50px "Noto Sans Devanagari", "Nirmala UI", system-ui, sans-serif',t.textAlign="center",t.textBaseline="middle";const u=f?"दुपारी १ ते ४ बंद":c?"मेडिकल · सुपर मार्केट":h.label;t.fillText(u,256,l+50,440)}r("#3b3f47","#000",30,l+96,452,160),f||r("#2a211a","#d99a45",270,l+104,204,152,!0);for(let u=104;u<(f?250:180);u+=14)r("#9aa0aa","#000",36,l+u,f?440:226,10)}i==="color"&&xc(t,0,0,508,1500,.1)}}const uR=us(512,512*dr,r0("color")),dR=us(512,512*dr,r0("glow")),xf=us(512,512*dr,r0("surface"),!0),pR=us(512,512*dr,r0("bump"),!0);function xR(i){return t=>{t.fillStyle=i==="color"?"#6f665a":i==="rough"?"#f0f0f0":"#303030",t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=e%2?-48:0;n<512;n+=96){const s=185+Math.floor(On()*45);t.fillStyle=i==="color"?`rgb(${s},${s-8},${s-20})`:i==="rough"?`rgb(${s},${s},${s})`:`rgb(${s-60},${s-60},${s-60})`,t.fillRect(n+3,e*64+3,90,58)}xc(t,0,0,508,9e3,i==="color"?.22:.5)}}function mR(i){return t=>{t.fillStyle=i==="color"?"#e4e1da":i==="rough"?"#d8d8d8":"#808080",t.fillRect(0,0,512,512),xc(t,0,0,508,7e3,i==="color"?.18:.6),t.fillStyle=i==="color"?"rgba(70,65,55,0.5)":"#404040";for(let e=0;e<512;e+=256){t.fillRect(e,0,3,512),t.fillRect(0,e,512,3);for(const n of[40,216])for(const s of[40,216])t.beginPath(),t.arc(e+n,s,6,0,Math.PI*2),t.arc(e+n,256+s,6,0,Math.PI*2),t.fill()}if(i!=="bump")for(let e=0;e<24;e++)t.fillStyle=i==="color"?"rgba(60,55,45,0.14)":"rgba(60,60,60,0.35)",t.fillRect(On()*500,On()*300,4+On()*10,60+On()*200)}}function S_(i){const t={map:us(512,512,i("color")),roughnessMap:us(512,512,i("rough"),!0),bumpMap:us(512,512,i("bump"),!0)};for(const e of Object.values(t))e.wrapS=e.wrapT=mh;return t}const Rh=new e0({map:oR,roughnessMap:cR,roughness:1,metalness:.12,bumpMap:lR,bumpScale:1.2}),Ed=new i_({map:uR,vertexColors:!0,emissive:16777215,emissiveMap:dR,emissiveIntensity:0,roughness:1,metalness:1,roughnessMap:xf,metalnessMap:xf,clearcoat:1,clearcoatMap:xf,clearcoatRoughness:.1,bumpMap:pR,bumpScale:1.5}),b_=new e0({...S_(xR),bumpScale:2,vertexColors:!0}),E_=new e0({...S_(mR),bumpScale:1,vertexColors:!0});function A_(i,t,e,n,s){const r=i.getAttribute("uv");for(let a=0;a<r.count;a++)r.setXY(a,t+r.getX(a)*n,e+r.getY(a)*s)}const Lh=(i,t)=>A_(i,t%2*.5+.01,(t<2?.5:0)+.01,.48,.48),gR=(i,t)=>1-(i+(t?.5:1))/dr,_R=.5/dr,w_=(i,t,e)=>A_(i,0,gR(t,e),1,_R);function vR(){for(const i of __)i.dispose();for(const i of[Rh,Ed,b_,E_])i.dispose()}const Xi=1513243,hs=16053488,rc=12986408,Fs=7028514,zo=10765615,Ih=15258536,MR=13209194,ul=9073731,ac=16768138,SR={south:0,north:Math.PI,east:Math.PI/2,west:-Math.PI/2};function bR(i,t){i.box(10325885,12,.5,12,0,.25,0);for(const e of[-4.2,4.2]){i.box(Ih,3.4,5,7,e,2.75,-1).box(zo,3.8,.5,7.4,e,5.45,-1);for(const n of[-.9,.9])t.add(new Lt(.5,.5,.05,12),ac,e+n,3.2,2.52,Math.PI/2)}i.box(Ih,4.6,13,4.6,0,6.5,.5).box(zo,5,.45,5,0,6,.5).box(zo,5,.45,5,0,10.2,.5).box(zo,5.2,.6,5.2,0,13.2,.5).add(new nn(3.6,3.6,4),8072486,0,15.3,.5,0,Math.PI/4).add(new Lt(.08,.08,1.8,6),Xi,0,17.8,.5);for(let e=0;e<4;e++){const n=e*Math.PI/2,s=(r,a,o,c,l)=>{r.translate(0,o,c).rotateY(n).translate(0,0,.5),l.add(r,a,0,0,0)};s(new Lt(1.35,1.35,.08,20).rotateX(Math.PI/2),hs,11.7,2.34,t),s(new me(.14,.95,.04).translate(0,.4,0),Xi,11.7,2.41,i),s(new me(.7,.14,.04).translate(.28,0,0),Xi,11.7,2.41,i)}return 4.6}function ER(i,t,e,n){i.box(9147036,11.6,3.4,11.6,0,1.7,0);for(let s=3.4;s<27;s+=2.4){i.box(13624564,9.14,.18,9.14,0,s,0);for(let r=0;r<4;r++){const a=r*Math.PI/2,o=new Tn(9,2.4);w_(o,Ch,!0),n.add(o,14413823,Math.sin(a)*4.5,s+1.2,Math.cos(a)*4.5,0,a)}Math.round(s)%3===0&&t.box(6203862,9.1,.06,9.1,0,s+.12,0)}return i.box(4161461,9,.4,9,0,27.6,0),i.box(7041918,4,1.2,4,0,28,0).add(new Lt(.1,.1,3,6),rc,0,30,0),4.4}function AR(i,t){i.box(14207920,12,.25,12,0,.12,0).box(Ih,10.6,4.4,7.4,0,2.4,-1.8).box(8072486,11,.5,7.8,0,4.85,-1.8).add(new me(10.6,.12,2),rc,0,3.35,2.7,.28);for(let e=-4.4;e<=4.4;e+=2.2)i.add(new me(.55,.14,2.02),hs,e,3.37,2.7,.28);for(const e of[-3.2,3.2])t.box(ac,3,2.2,.06,e,1.8,1.93);i.box(Fs,1.6,2.6,.12,0,1.4,1.93);for(const e of[-3.4,0,3.4]){i.add(new Lt(.6,.6,.08,12),hs,e,1.05,4.3).add(new Lt(.07,.07,.8,6),Xi,e,.65,4.3);for(const n of[-1,1])i.box(Fs,.5,.1,.5,e+n*.95,.75,4.3).box(Fs,.1,.9,.5,e+n*1.18,1.1,4.3)}return 5.9}function wR(i,t,e){e.masonry(14075558,15.6,7,4,0,3.5,5).masonry(12167304,15.6,3,11,0,1.5,-2.5);for(let n=-5.2;n<=5.2;n+=1.3)e.masonry(14075558,.7,.8,.5,n,7.4,6.75);for(const n of[-5.9,5.9]){const s=new Lt(2,2.3,8.4,14),r=s.getAttribute("uv");for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*3.4,r.getY(a)*2.1);e.add(s,12890513,n,4.2,5.5);for(let a=0;a<8;a++){const o=a/8*Math.PI*2;e.masonry(14075558,.6,.8,.6,n+Math.cos(o)*1.7,8.8,5.5+Math.sin(o)*1.7)}}i.box(5918013,5.8,6,.3,0,3,7.05).add(new Lt(2.45,2.45,.3,16,1,!1,Math.PI/2,Math.PI),Fs,0,3.9,7.2,Math.PI/2).box(Fs,4.9,3.9,.3,0,1.95,7.2).box(Xi,.12,6.2,.1,0,3.1,7.4);for(const n of[1,2.1,3.2,4.3]){i.box(3881792,4.9,.16,.1,0,n,7.36);for(let s=-2.1;s<=2.1;s+=.6)i.add(new nn(.11,.55,6),5592412,s,n,7.62,Math.PI/2)}i.box(Fs,7,.3,2,0,7.2,6.6).box(8014378,6.4,1.8,.4,0,8.2,6).box(4860952,7.4,.35,2.4,0,9.3,6.5);for(let n=-3;n<=3;n+=1.5)i.box(Fs,.18,1.8,.18,n,8.2,7.4);return 10.6}function TR(i,t){i.box(12102029,15.6,.3,15.6,0,.15,0).add(new Lt(4.6,4.6,5,8),zo,0,2.8,-1.5).add(new nn(5.6,3,8),9190184,0,6.8,-1.5).add(new Lt(1.4,1.6,3,8),Ih,0,9,-1.5).add(new nn(1.9,2.2,8),9190184,0,11.6,-1.5);for(let s=0;s<8;s++){const r=s/8*Math.PI*2,a=new Tn(1.4,2).translate(0,2.6,4.28).rotateY(r).translate(0,0,-1.5);t.add(a,ac,0,0,0)}const e=[1808779,16015414,3038890,14100029],n=[5613104,16747520,13631488,16764928];for(let s=0;s<4;s++){const r=-5.4+s*3.6;i.box(Fs,2.6,.9,1.3,r,.75,5.8).add(new me(3,.1,2),e[s],r,2.8,5.9,.25);for(const a of[-1.3,1.3])i.box(Fs,.1,2.5,.1,r+a,1.55,6.3);for(let a=0;a<9;a++)i.add(new Ee(.22,6,4),n[(s+Math.floor(a/3))%4],r-1+a%3,1.35,5.45+Math.floor(a/3)*.35)}return 4.9}const yR={clockTower:bR,glassTower:ER,goodluckCafe:AR,shaniwarWada:wR,mandai:TR},Mm={clockTower:{width:7,out:.34},glassTower:{width:9,out:.49},goodluckCafe:{width:9.6,out:.17},shaniwarWada:{width:9,out:.49},mandai:{width:8,out:.24}};function CR(i,t,e,n,s){const[r,a,o,c]=i.rect,l=(r+o)/2,h=(a+c)/2,f=SR[i.front],u=new kt,d=new kt,p=new kt,_=new kt,x=yR[i.kind](u,d,p,_),m=Math.min(o-r,c-a)/16.5;t.place(u.scale(m),f,l,h),e.place(d.scale(m),f,l,h),n.place(p.scale(m),f,l,h),s.place(_.scale(m),f,l,h);const{out:v}=Mm[i.kind],E=Mm[i.kind].width*m,M=i.front==="north"||i.front==="south"?c-a:o-r;return{label:i.label,width:E,height:E/4,x:l+Math.sin(f)*M*v,y:x*m,z:h+Math.cos(f)*M*v,yaw:f,twoSided:!1}}function RR(i,t,e,n){const[s,r]=$1(i,t),a=t.along==="x",o=(s+r)/2,c=r-s+.8,l=new kt;if(t.kind==="market"){for(const u of[-1,1])l.box(rc,.5,7,.5,u*c/2,3.5,0).box(16764928,.6,.5,.6,u*c/2,2,0).box(1808779,.6,.5,.6,u*c/2,5,0);[14100029,16764928,1808779].forEach((u,d)=>l.add(new on(c/2-d*.35,.18,6,24,Math.PI),u,0,7,0));for(let u=1;u<12;u++){const d=-c/2+c*u/12;n.add(new Ee(.22,6,5),u%2?16750592:16766464,a?t.x:o+d,6.7-Math.sin(u/12*Math.PI)*.5,a?o+d:t.z)}}else{const f=t.length/2,u=d=>.8+Math.sin(Math.PI*d)*7.2;for(const d of[-1,1]){const p=d*c/2;for(let _=0;_<12;_++){const x=_/12,m=-f+t.length*x,v=m+t.length/12,E=u(x+1/12)-u(x),M=Math.hypot(v-m,E);l.add(new me(.32,.32,M),5992322,p,(u(x)+u(x+1/12))/2,(m+v)/2,-Math.atan2(E,v-m)),_&&l.box(8228771,.16,u(x),.16,p,u(x)/2,m)}l.box(5992322,.4,.5,t.length,p,.25,0)}for(const d of[-f*.35,0,f*.35])l.box(5992322,c,.22,.22,0,u((d+f)/t.length),d)}const h=a?Math.PI/2:0;return e.place(l,h,a?t.x:o,a?o:t.z),{label:t.label,width:Math.min(c*.85,9),height:1.9,x:a?t.x:o,y:t.kind==="market"?8.2:9.3,z:a?o:t.z,yaw:h,twoSided:!0}}function LR(i,t,e,n,s){return[...i.sites.map(r=>CR(r,t,e,n,s)),...i.arches.map(r=>RR(i,r,t,e))]}function IR(i,t,e,n,s){let r=1;for(;r<24&&Ja(i.roads,t+n*r,e+s*r);)r++;return[t+n*(r+.3),e+s*(r+.3)]}const dl=7304060,So=6.4;function PR(){const i=new kt;for(let t=0;t<12;t++)i.box(t%2?hs:16718362,1/12,.02,1,-.5+(t+.5)/12,0,0);return i.mesh(new Ke).geometry}function DR(i,t){const e=ds(new Ee(.3,8,6),new Ke,i.signals.length*6),n=ds(PR(),new Ke({vertexColors:!0}),i.signals.length*2),s=[],r=i.signals.map((l,h)=>{for(let A=0;A<28;A+=2){const b=A/28*Math.PI*2;t.add(new me(1.3,.02,.2),16764928,l.x+Math.cos(b)*uh,.02,l.z+Math.sin(b)*uh,0,Math.PI/2-b)}const f=new Jt,u=l.along==="x",d=l.high-l.low,p=(l.low+l.high)/2;[-1,1].forEach((A,b)=>{const g=(u?l.x:l.z)+A*RM,S=(X,B=0)=>u?g+B:X,C=(X,B=0)=>u?X:g+B,y=(X,B,q,W,Q,ot)=>t.box(X,u?W:ot,Q,u?ot:W,S(B),q,C(B));for(const X of[l.low-.35,l.high+.35])y(dl,X,So/2,.3,So,.3);y(dl,p,So,.3,.35,d+1),y(16764928,p,So+.22,.32,.1,d+1);const I=So-.6;y(dl,p,I,.2,.14,d+1);const U=Math.max(2,Math.round(d/2.4)),D=d/U,k=Math.atan2(.6,D);for(let X=0;X<U;X++){const B=l.low+D*(X+.5),q=X%2?k:-k,W=Math.hypot(D,.6);t.add(new me(u?.08:W,.08,u?W:.08),dl,S(B),I+.3,C(B),u?q:0,0,u?0:-q)}y(Xi,p,5.7,.3,.8,2.6),y(2829878,p+2.2,5.95,.6,.35,.45),t.add(new Ee(.13,8,6),6737151,S(p+2.2,A*.32),5.95,C(p+2.2,A*.32));for(let X=0;X<3;X++){const B=p+(X-1)*.8;e.setMatrixAt((h*2+b)*3+X,f.makeTranslation(S(B,A*.12),5.7,C(B,A*.12)))}const H=new Jt().makeRotationY(u?Math.PI/2:0).scale(new N(d,1,.8)).setPosition(S(p),.03,C(p));s.push(H),n.setMatrixAt(h*2+b,H)});const[_,x]=IR(i,l.x,l.z,-1,1),m=Math.atan2(l.x-_,l.z-x),v=new kt().box(Xi,.18,.1,.34,-.14,.05,.05).box(Xi,.18,.1,.34,.14,.05,.05).box(ul,.2,.85,.22,-.14,.52,0).box(ul,.2,.85,.22,.14,.52,0).box(ul,.58,.72,.34,0,1.3,0).box(hs,.6,.1,.36,0,.98,0).add(new Ee(.2,10,8),MR,0,1.87,0).box(Xi,.2,.06,.06,0,1.8,.19).add(new Lt(.22,.25,.2,10),hs,0,2.08,0).box(Xi,.3,.04,.16,0,1.99,.22);t.place(v,m,_,x);const E=Math.cos(m)*.37,M=Math.sin(m)*.37;return{x:_+E,z:x-M,leftX:_-E,leftZ:x+M,yaw:m}}),a=new ft;for(let l=0;l<e.count;l++)e.setColorAt(l,a);const o=new kt().box(ul,.15,.3,.15,0,-.12,0).box(hs,.16,.34,.16,0,-.43,0).box(hs,.2,.24,.07,0,-.71,0).mesh(pr),c=ds(o.geometry,pr,i.signals.length*2);return{lamps:e,stopLines:n,stopMatrices:s,arms:c,shoulders:r}}function NR(i){const t=new kt().box(rc,2.7,1.3,9,0,1.15,0).box(hs,2.66,1.3,8.96,0,2.45,0).box(rc,2.72,.16,9.02,0,3.1,0).box(2308173,2.72,.7,7.6,0,2.3,-.2).box(2308173,2.3,1,.06,0,2.3,4.5).box(4935511,1.8,.25,4,0,3.3,-1).box(ac,.45,.25,.08,-.85,.95,4.52).box(ac,.45,.25,.08,.85,.95,4.52);for(const e of[-1.4,1.4])t.box(hs,.05,2.1,.12,e,1.9,1.5);for(const e of[-1.25,1.25])for(const n of[-3,3])t.add(new Lt(.52,.52,.4,12),Xi,e,.52,n,0,0,Math.PI/2);return new zs().add(t.mesh(i))}function UR(i){const t=new Ke({color:16742938,transparent:!0,opacity:.32,blending:ps,depthWrite:!1});return ds(new t0(1,1),t,i)}function OR(i){const t=xs(512,256,r=>{r.fillStyle="#c4161c",r.fillRect(0,0,512,256),r.fillStyle="#ffffff",r.fillRect(18,18,476,220),r.fillStyle="#c4161c",r.font='800 54px "Noto Sans Devanagari", "Nirmala UI", system-ui, sans-serif',r.fillText("इथे गाडी लावू नये,",256,92,450),r.fillStyle="#111111",r.fillText("हवा काढली जाईल",256,176,450)}),e=[new Tn(2.4,1.2).translate(0,1.3,.03),new Tn(2.4,1.2).rotateY(Math.PI).translate(0,1.3,-.03)];for(const r of[-1,1]){const a=new me(.1,.75,.1).translate(r,.37,0),o=a.getAttribute("uv");for(let c=0;c<o.count;c++)o.setXY(c,.01,.01);e.push(a)}const n=s0(e);for(const r of e)r.dispose();const s=new Ke({map:t});return Array.from({length:i},()=>new He(n,s))}const j=ni;(function(i,t){const e=ni,n=i();for(;;)try{if(parseInt(e(455))/1*(parseInt(e(390))/2)+-parseInt(e(332))/3+parseInt(e(389))/4*(-parseInt(e(343))/5)+parseInt(e(353))/6*(parseInt(e(490))/7)+-parseInt(e(446))/8+parseInt(e(344))/9*(-parseInt(e(441))/10)+parseInt(e(350))/11===t)break;n.push(n.shift())}catch{n.push(n.shift())}})(Dh,935685);const yu=1,Cu=new _d({vertexColors:!0,flatShading:!0}),qa=new Ke({vertexColors:!0}),Sm=new Ke({vertexColors:!0}),pr=new _d({vertexColors:!0,flatShading:!0}),T_=()=>new Ke({vertexColors:!0,transparent:!0,opacity:.16,blending:ps,depthWrite:!1,side:pi,forceSinglePass:!0}),Ru=T_(),re=1513243,Ks=16761856,tn=16053488,Xl=2056160,BR=16732067,Ne=12172484,mf=9277593,Ph=6131632,ai=15020337,Lu=11117981,Ad=16774064,bm=5111658,zR=2217215,Em=[14262374,13201242,9413560,14731686,10256304,8367756,13939843];class kt{[j(421)]=[];[j(506)](t,e,n,s){const r=j;for(const a of t[r(421)])this[r(421)][r(354)](a[r(372)](e)[r(357)](n,0,s));return t[r(421)][r(474)]=0,this}get[j(496)](){const t=j;return!this[t(421)][t(474)]}[j(429)](t){const e=j;for(const n of this[e(421)])n[e(429)](t,t,t);return this}[j(393)](t,e,n,s,r,a=0,o=0,c=0){const l=j,{r:h,g:f,b:u}=new ft(e),d=t[l(391)](l(396))[l(397)],p=new Float32Array(d*3);for(let _=0;_<d;_++)p[l(436)]([h,f,u],_*3);return t[l(447)](l(454),new an(p,3)),t[l(468)](a)[l(372)](o)[l(327)](c)[l(357)](n,s,r),this[l(421)][l(354)](t),this}[j(399)](t,e,n,s,r,a,o,c=0){return this[j(393)](new me(e,n,s),t,r,a,o,c)}[j(416)](t,e,n,s,r,a,o){const c=j,l=new me(e,n,s),h=l[c(391)]("uv");for(let f=0;f<h[c(397)];f++){const u=f>>2,d=u<2?s:e,p=u===2||u===3?s:n;h[c(331)](f,h[c(461)](f)*d/4,h[c(519)](f)*p/4)}return this[c(393)](l,t,r,a,o)}[j(472)](t,e,n,s,r,a,o){const c=j,l=new Lt(e,e,n,10,1,!0,a,o-a);return this[c(393)](l,t,0,s,r,0,0,Math.PI/2)}[j(469)](t){const e=j,n=s0(this[e(421)]);for(const r of this[e(421)])r[e(303)]();const s=new He(n,t);return s[e(501)]=!1,s}}const Kl=i=>new Ee(i,10,8),ve=[.2,.7,1,0],ze=[.75,.1,0,0],Se=[.24,.95,0,0],Ya=[.06,.8,1,0],Le=[.88,0,0,0],Un=i=>[.4,0,0,i],Iu=.45;function Dh(){const i=["4ksf4ksU4kwd4ksK4ksK4kwb4ksY4kwn4ksViocKMUcKUEcKVIaViefnuLvuvuXzqsbdsefj","Cg9ZAxrPB24","y291BNq","ic8G","yM94","zM9YrwfJAa","C2v0twf0CML4qxq","ChvTChm","CMfTCa","AgfZ","otaWidqWChGGsw1Wywn0lcbZExn0zw0TDwKSihnHBNmTC2vYAwy","DxnLCKrHDge","C3rYB2TLuMvJDa","C2LNBG","BgLUzvDPzhrO","uKLerq","mtGWChGGiLnLz29LifvjievTB2PPiIWGiKfWCgXLienVBg9YievTB2PPiIWGiK5VDg8Gq29SB3iGrw1VAMKIlcbZyw5ZlxnLCMLM","y29SB3jtCgfJzq","iZeXmq","D2fSA3m","BgLUzvrV","BwfZB25YEq","v0Hju1rmrq","zMXVB2q","y3jLyxrLtgLUzwfYr3jHzgLLBNq","i2zMowyWma","z2vVBwv0CMLLCW","CMvJDa","C3rVCeXPBMvZ","yNvPBgq","nZaWidKYChGGiK5VDg8Gu2fUCYbezxzHBMfNyxjPiIWGiK5PCM1HBgeGvuKIlcbZExn0zw0TDwKSihnHBNmTC2vYAwy","BMvVBJRGPkRGPyhGPkpGPyCG4ks44kwh4ksc4ksF4kwn4ksW4ksYic8Gufvorsbdru5uuKfm","y29TCg9Zzq","y3jLyxrLrwXLBwvUDa","C2nHBgu","CMfUzg9T","i2m4mtaYzq","C2v0wfLA","B3zHBa","DgfWCMLZ","yxjTCW","C2v0","tuGGmtiG","BgvYCa","otaWidu2ChGGsw1Wywn0lcbZExn0zw0TDwKSihnHBNmTC2vYAwy","zM9UDa","mtm1ode4mZbhDMrHywG","i2zMm2y4nG","D2LKDgG","y2fUDMfZ","C29MDa","mtmYodC1nZzUD25IC0G","C2v0qxr0CMLIDxrL","AgvPz2H0","zwXSAxbZzq","qKLlrq","i2zMmMjKnG","4ksY4ksv4ksH4kwaiocKQUcLGUcKSIaVieXbs0rjifbvta","i2zMyZiZzG","y29SB3i","odKYmtaYEMrVCKPq","8j+sVcaRmG","yNvPBgrPBMDZ","AgfSzLDPzhrO","C2L0zxm","z2v0q29UDgv4Da","z2v0wa","AgfSzKrLChrO","Bwf0zxjPywW","zMLUza","zgL2AwrLu2nHBgfY","iZDJzMy0zG","y29TChv0zvzLCNrLEe5VCM1HBhm","CM90yxrLwa","BwvZAa","zgvSzxrLqxr0CMLIDxrL","zNjVBq","yxjJAa","C3vYzMfJzq","BgvUz3rO","iZbInMiZyq","yxHPCW","zNj1C3r1Bun1BgXLza","z3vSBgLLCW","i2zMzMzMzG","C29Tzq","BMfTzq","i2zMzdiXzG","otaWidq2ChGGsw1Wywn0lcbZExn0zw0TDwKSihnHBNmTC2vYAwy","odaWidCYChGGC3LZDgvTlxvPlcbZyw5ZlxnLCMLM","BwLK","zMLSBfrLEhq","CMDIysGYntuSmJqWlde4mcWWkq","z2v0wG","CM91BMq","mtrlug9Isu8","ywnYB3nZ","zMLSBfn0EwXL","C2v0rNjVBvvUAxrwzwn0B3jZ","BMvLzhnvCgrHDgu","C2v0sw5KzxG","zw1WDhK","DMLZAwjSzq","8j+NSYaRmG","BMvVBJRGPjRGPlNGPl4GjIdGPlJGPy3GPkJGPyxGPjxGPy3GPlGGlYbdsefjicyGu05bq0Tt","BgfIzwW","Bwf0CML4qxv0B1vWzgf0zq","q0Hbsq","ueXbsu4","y2fZDfnOywrVDW","Aw1Hz2u","CgXHy2u","z2vVBwv0CNK","y29Z","qvvutW","C2XPy2u","CM9Hzhm","yxrHBJi","otaWiduYChGGsw1Wywn0lcbZExn0zw0TDwKSihnHBNmTC2vYAwy","CMvJzwL2zvnOywrVDW","zgvJA0HHBgy","yxbWBhLrDwf0zxjUAw9U","Bwf0zxjPywXZ","uefusq","z2v0wq","tuvurvi","zMLSBa","BMvVBJRGPk7GPyFGPj/GPy3GPldGPySG4ks44kwn4ksF4kwh4ks24ksOic8GtuvuuK8Gu1rbveLptG","C2v0wa","zgLZCg9Zzq","Dgv4DejHC2vSAw5L","C3bSAxq","C3rYB2TL","Aw5KzxHpzG","i2iZodHMzG","CMDIysGYntuSmJqWlde4mcWWlJa1kq","8j+zGIaRmq","iZaWztvMzG","zhjVChm","i2y3zJrLoa","ywjZ","C2LU","BgLTyG","iZbJmdyXoa","C3rYB2TLu3r5Bgu","z2v0sgv4","C3rYzwv0","v0Hjveu","zMLSBfjLy3q","CM91BMrszwn0","C2v0rNjVBuv1BgvY","i2q1mdaWma","BwLU","CM90yxrLwG","vKfeqq","CgLJA3vWCW","zMXVB3i","C2v0wfK","ntq4mdG5mKreDu10Ea","odaWidmYChGGiKfYAwfSie5HCNjVDYiSiefYAwfSlcbZyw5ZlxnLCMLM","4ks44ks/4ksF4kwaiocKRocKUcaVienjvfKGqLvt","C2v0u2nHBgfY","BMvVBJO","i2iZmtiXzG","CM90yxrPB24","i2zMztyWma","AhLWB3q","zw5HyMXL","vfjbq0Tt","mtbRAwj6EfG","oujLu09eAa","zMXHDa","CMvWBgfJzq","y2HPBgrYzw4","C2v0q29SB3jbDa","yMvNAw5qyxrO","ntaZmZm5mJfsvhfwEMi","C2v0wG","iZjMognMzG","ntK3nZu2zhjcvhjq","ChvZAa","Dgv4DefSAwDU","BwLKzgXL","DhjHBNnSyxrL","ywXVBMC","DMLHzhvJDa","4ksQ4kwh4ksF4kwn4ksW4kwl4ksYiocKQUcKGUcKQIaVie5pieHfte1fvcbotYbqrvrst0W","yw5PC290CM9WEq","rgvJy2fUieXHzMrH","BwfW","otaWidq2ChGGC3LZDgvTlxvPlcbZyw5ZlxnLCMLM","Ewf3","CMfTChm","Bwf4","CgfYDhm","Bw92zvrV","odaWidq2ChGGiKfYAwfSie5HCNjVDYiSiefYAwfSlcbZyw5ZlxnLCMLM","Dg9oB25jBMrLEgvK","CM90yxrLwq","CgLSBgfYCW","8j+oRYbvtKLptIbuqvjhrvq","Aw5KzxG","ywrKq29SB3jtDg9W","CMDIysGYntuSmJqWlde4mcWWlJu1kq","C2v0wq","yNjPzgDL","DhDVu2LKzwq","iZe3mtiWyW","Bgf5zxjZ","y2XVC2vqyxrO","qKfsuKLdqurf","BwvKAwfUCW","BgfTChm","y2vUDgvY","C3rHCNrZv2L0Aa","mtu1ndK3nM9er1DPBq","nffMqwfTrq","z2v0qxr0CMLIDxrL","y2XLyxjszwn0","ywrK","zMX5B3zLCG"];return Dh=function(){return i},Dh()}const FR=new N(0,1,0),gf=new N,kR=new $i;class kn{[j(368)]=[];[j(393)](t,e,n,s=0,r=0,a=0,o=0,c=0,l=0,h=1){const f=j,u=t[f(375)]?t[f(371)]():t;u!==t&&t[f(303)](),u[f(470)]("uv");const d=u[f(391)](f(396))[f(397)],{r:p,g:_,b:x}=new ft(e),m=new Float32Array(d*4),v=new Float32Array(d*4);for(let E=0;E<d;E++)m[f(436)]([p,_,x,h],E*4),v[f(436)](n,E*4);return u[f(447)](f(454),new an(m,4)),u[f(447)](f(473),new an(v,4)),this[f(368)][f(354)](u[f(468)](o)[f(372)](c)[f(327)](l)[f(357)](s,r,a)),this}[j(399)](t,e,n,s,r,a,o,c,l=0){return this[j(393)](new me(n,s,r),t,e,a,o,c,l)}[j(445)](t,e,n,s,r,a,o,c,l=0){const h=j,f=Math[h(326)](n,s,r)*.32;return this[h(393)](new bd(n,s,r,2,f),t,e,a,o,c,l)}[j(433)](t,e,n,s,r,a,o,c,l=0){const h=j;return this[h(393)](new Ee(1,14,10)[h(429)](n,s,r),t,e,a,o,c,l)}[j(316)](t,e,n,s,r){const a=j;gf[a(436)](r[0]-s[0],r[1]-s[1],r[2]-s[2]);const o=gf[a(474)](),c=new Lt(n,n*.85,o,8);return c[a(516)](kR[a(493)](FR,gf[a(465)](o))),this[a(393)](c,t,e,(s[0]+r[0])/2,(s[1]+r[1])/2,(s[2]+r[2])/2)}[j(424)](){const t=j,e=s0(this[t(368)]);for(const n of this[t(368)])n[t(303)]();return e}}function HR(i){const t=j,e=[Ks,9317858,14263296,13631488][i],n=[re,re,7147290,re][i],s=[2039588,2755146,9109504,789518][i],r=[15906565,9317858,16766720,16761856][i],a=new kn()[t(399)](n,ze,1.6,.16,2,0,.52,-.2)[t(445)](n,ve,.14,.3,.95,-.76,.72,.03)[t(445)](n,ve,.14,.3,.95,.76,.72,.03)[t(445)](n,ve,.16,.86,.78,-.75,1.02,-.82)[t(445)](n,ve,.16,.86,.78,.75,1.02,-.82)[t(445)](e,ve,1.64,.56,.22,0,.84,-1.14)[t(445)](n,ve,1.62,.92,.16,0,1.54,-1.16)[t(399)](Ph,Ya,.85,.3,.02,0,1.68,-1.25)[t(399)](8007471,Le,1.3,.26,.5,0,.98,-.78)[t(399)](8007471,Le,1.3,.55,.14,0,1.32,-1.03)[t(433)](e,ve,.64,.44,.52,0,.98,.82)[t(445)](e,ve,1.18,.46,.44,0,.78,.86)[t(393)](new Lt(.45,.45,.44,14,1,!0,.15,Math.PI*.85),n,ve,0,.32,1.22,0,0,Math.PI/2)[t(445)](n,ve,1.36,.09,.1,0,1.93,.77)[t(399)](n,ze,1.34,.08,.09,0,1.27,.915,-.22)[t(399)](n,ze,.08,.74,.08,-.63,1.6,.845,-.22)[t(399)](n,ze,.08,.74,.08,.63,1.6,.845,-.22)[t(399)](re,ze,.8,.07,.07,0,1.36,.6)[t(399)](re,ze,.08,.35,.08,0,1.2,.64)[t(445)](e,ve,1.74,.09,2.14,0,2,-.17)[t(445)](s,ze,1.66,.26,2.06,0,2.13,-.17);for(const o of[-1,1])a[t(399)](n,ze,.09,.95,.09,o*.76,1.55,-.46)[t(399)](n,ze,.09,.95,.09,o*.68,1.55,.6)[t(316)](re,Se,.02,[o*.68,1.55,.82],[o*.92,1.62,.86])[t(445)](n,ve,.1,.18,.09,o*.94,1.62,.86)[t(316)](Ne,Se,.028,[o*.6,2.42,-1],[o*.6,2.42,.66])[t(399)](Ne,Se,.05,.18,.05,o*.6,2.33,-.95)[t(399)](Ne,Se,.05,.18,.05,o*.6,2.33,.6)[t(445)](ai,ve,.08,.16,.24,o*.67,.5,-.66)[t(399)](16751872,Un(1.6),.1,.1,.05,o*.56,1.04,1.24)[t(433)](Ad,Un(2.6),.14,.11,.07,o*.3,.98,1.31)[t(399)](r,ve,.04,.05,1.9,o*.875,2,-.17);for(const o of[-.9,-.2,.55])a[t(316)](Ne,Se,.022,[-.62,2.42,o],[.62,2.42,o]);a[t(445)](ai,ve,.08,.14,.2,.17,.46,1.12)[t(445)](14677247,Un(3),.72,.06,.05,0,1.2,1.3)[t(399)](14211288,Se,.7,.1,.03,0,.78,1.09)[t(399)](n,ze,.05,.7,.06,0,1.6,.85,-.22)[t(445)](e,ve,1.42,.06,.26,0,1.97,.88,.22)[t(393)](new Lt(.095,.095,.44,10),Ne,Se,.34,.4,-1.1,0,0,Math.PI/2)[t(316)](5592670,Se,.04,[.56,.4,-1.1],[.62,.38,-1.36]);for(const o of[-1.02,-.72,-.42,-.12,.18,.48,.74])a[t(399)](r,ze,1.6,.035,.05,0,2.262,o);for(const o of[-1,1])a[t(393)](new Lt(.43,.43,.3,14,1,!0,.2,Math.PI*.82),e,ve,o*.83,.34,-.8,0,0,Math.PI/2)[t(399)](Ph,Ya,.08,.14,.01,o*.94,1.62,.81);if(i===1){for(const o of[-.84,.84])a[t(399)](3800852,Un(2.4),.04,.06,2,o,.5,-.2)[t(399)](3800852,Un(2.4),.04,.04,2.1,o*1.05,2.02,-.17);a[t(399)](16722902,Un(3),1.9,.05,.08,0,2.66,-1.3)[t(445)](9317858,ve,1.9,.09,.42,0,2.6,-1.14);for(const o of[-.6,.6])a[t(399)](re,ze,.08,.32,.16,o,2.42,-1.1)}else if(i===2){for(const o of[-.84,.84])a[t(399)](16766720,Se,.05,.08,2,o,.62,-.2);a[t(393)](new Lt(.34,.4,.2,12),16766720,Se,0,2.54,-.2);for(let o=0;o<8;o++){const c=o/8*Math.PI*2;a[t(393)](new nn(.08,.26,6),16766720,Se,Math[t(508)](c)*.3,2.75,-.2+Math[t(315)](c)*.3)}a[t(433)](16717636,Un(2.5),.11,.11,.11,0,2.8,-.2)}return a[t(424)]()}function ni(i,t){i=i-303;const e=Dh();let n=e[i];if(ni.ToGTTa===void 0){var s=function(c){const l="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let h="",f="";for(let u=0,d,p,_=0;p=c.charAt(_++);~p&&(d=u%4?d*64+p:p,u++%4)?h+=String.fromCharCode(255&d>>(-2*u&6)):0)p=l.indexOf(p);for(let u=0,d=h.length;u<d;u++)f+="%"+("00"+h.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(f)};ni.CeixEU=s,ni.qmMtCj={},ni.ToGTTa=!0}const r=e[0],a=i+r,o=ni.qmMtCj[a];return o?n=o:(n=ni.CeixEU(n),ni.qmMtCj[a]=n),n}function GR(i){const t=j,e=[14034984,1776415,1402367][i],n=new kn()[t(393)](new Lt(.41,.41,.17,14,1,!0,.3,Math.PI*.75-.3),e,ve,0,.34,.66,0,0,Math.PI/2)[t(393)](new Lt(.41,.41,.23,14,1,!0,Math.PI*.25,Math.PI*.55),e,ve,0,.34,-.62,0,0,Math.PI/2)[t(445)](4474446,Se,.3,.3,.52,0,.45,0)[t(399)](Ne,Se,.36,.025,.34,0,.5,.06)[t(399)](Ne,Se,.36,.025,.34,0,.42,.06)[t(399)](Ne,Se,.36,.025,.34,0,.34,.06)[t(433)](e,ve,.23,.19,.36,0,.82,.18,.14)[t(445)](re,Le,.3,.13,.74,0,.77,-.3)[t(393)](new nn(.19,.56,8),e,ve,0,.84,-.72,-Math.PI/2+.28)[t(433)](e,ve,.24,.23,.2,0,.98,.56,-.35)[t(433)](Ad,Un(3),.13,.075,.06,0,.97,.75,-.3)[t(399)](14677247,Un(2.6),.26,.025,.04,0,1.08,.72,-.3)[t(316)](Ne,Se,.028,[-.34,1.11,.4],[.34,1.11,.4])[t(316)](3355706,ze,.045,[-.44,1.11,.4],[-.3,1.11,.4])[t(316)](3355706,ze,.045,[.3,1.11,.4],[.44,1.11,.4])[t(399)](16722463,Un(2),.2,.045,.04,0,.93,-.99)[t(393)](new Lt(.055,.055,.035,10),Ne,Se,0,1,.18,.14)[t(399)](3355706,Se,.34,.07,.1,0,.98,.47)[t(316)](Ne,Se,.022,[-.17,.86,-.82],[.17,.86,-.82]);for(const s of[-1,1])n[t(316)](e,ve,.055,[s*.13,.66,.565],[s*.13,.96,.47])[t(445)](re,ze,.04,.16,.24,s*.21,.82,.1,.14)[t(316)](Ne,Se,.018,[s*.17,.86,-.82],[s*.15,.78,-.55]);for(const s of[-1,1])n[t(316)](Ne,Se,.038,[s*.13,.34,.66],[s*.13,1.05,.44])[t(316)](5592670,Se,.04,[s*.13,.34,-.62],[s*.13,.5,-.08])[t(399)](e,ve,.07,.26,.5,s*.19,.66,.24,.25)[t(445)](ai,ve,.07,.15,.12,s*.12,.48,.56)[t(316)](re,Se,.015,[s*.26,1.12,.42],[s*.4,1.3,.46])[t(445)](re,Ya,.12,.08,.04,s*.41,1.31,.46)[t(316)](Ne,Se,.075,[s*.21,.4,-.18],[s*.21,.47,-.96])[t(393)](new Lt(.05,.05,.05,8),657932,ze,s*.21,.47,-.975,Math.PI/2);if(i===1)for(const s of[-.23,.23])n[t(399)](16738816,Un(1.8),.02,.07,.55,s,.8,.18)[t(399)](16738816,Un(1.8),.02,.05,.4,s*.7,.86,-.62);else if(i===2){for(const s of[-.22,.22])n[t(445)](e,ve,.09,.38,.95,s,.55,.22)[t(399)](tn,ve,.1,.07,.96,s,.6,.22);n[t(433)](e,ve,.2,.18,.16,0,.88,.66)[t(399)](tn,ve,.06,.24,.42,0,1,-.84,-.35)}return n[t(424)]()}function VR(){const i=j,t=new kn()[i(393)](new on(.74,.26,8,20)[i(372)](Math.PI/2)[i(429)](1.92,1,1),1315864,ze)[i(393)](new Lt(.54,.54,.55,16),3816516,Se,0,0,0,0,0,Math.PI/2)[i(393)](new on(.52,.05,4,20),Ne,Se,.32,0,0,0,Math.PI/2)[i(393)](new on(.52,.05,4,20),Ne,Se,-.32,0,0,0,Math.PI/2)[i(393)](new Lt(.16,.16,.95,8),16761856,Se,0,0,0,0,0,Math.PI/2);for(let e=0;e<5;e++)t[i(393)](new me(.72,.46,.14)[i(357)](0,.28,0),Ne,Se,0,0,0,e/5*Math.PI*2);return t[i(424)]()}function WR(){const i=j,t=new kn()[i(393)](new on(.84,.16,8,24)[i(372)](Math.PI/2)[i(429)](3.1,1,1),1315864,ze)[i(393)](new on(.66,.05,4,24)[i(372)](Math.PI/2)[i(429)](4,1,1),16761856,Se)[i(393)](new Lt(.14,.14,1.3,8),Ne,Se,0,0,0,0,0,Math.PI/2);for(let e=0;e<10;e++)t[i(393)](new me(.22,.66,.05)[i(357)](0,.34,0),Ne,Se,0,0,0,e/10*Math.PI*2);return t[i(424)]()}function Am(i){const t=j,e=new kn;for(const n of i)e[t(393)](new nn(.11,.9,8,1,!0)[t(357)](0,.45,0),16742938,Un(2.4),n,0,0,-Math.PI/2,0,0,.75)[t(393)](new nn(.065,.5,8,1,!0)[t(357)](0,.25,0),4168703,Un(3.4),n,0,0,-Math.PI/2);return e[t(424)]()}const Or=13209194,Nh=[2381782,2829104,16053488,11112277,3120783,7166928,14972474,16248796],XR=[tn,1447450,1402367,16761856];function KR(i,t){const e=j,n=Nh[i];return new kn()[e(445)](2434348,Le,.36,.2,.28,0,.04,0)[e(445)](n,Le,.44,.5,.28,0,.34,0)[e(433)](n,Le,.27,.13,.16,0,.5,0)[e(399)](1381658,ze,.04,.42,.02,0,.34,.145)[e(445)](t,Le,.34,.4,.18,0,.34,-.22)[e(399)](16181153,Un(.5),.36,.035,.02,0,.4,-.315)[e(424)]()}function qR(i){const t=j;return new kn()[t(316)](Nh[i],Le,.075,[0,0,0],[0,0,Iu-.07])[t(433)](i<4?1513243:Or,Le,.065,.065,.07,0,0,Iu-.03)[t(424)]()}const YR=i=>new kn()[j(433)](i,ve,.21,.21,.23,0,0,0)[j(433)](1054242,Ya,.19,.085,.11,0,.01,.14)[j(399)](re,ze,.3,.05,.28,0,-.17,0)[j(424)](),ZR=i=>new kn()[j(433)](Or,Le,.17,.19,.17,0,0,0)[j(433)](i,Le,.18,.12,.19,0,.1,-.025)[j(399)](2759959,Le,.04,.03,.02,-.07,.02,.165)[j(399)](2759959,Le,.04,.03,.02,.07,.02,.165)[j(424)]();function pl(i,t,e){const n=j,s=new kn;for(const r of[-1,1]){const a=([o,c,l])=>[o*r,c,l];s[n(316)](2896720,Le,.09,a(i),a(t))[n(316)](2896720,Le,.075,a(t),a(e))[n(445)](1513243,ze,.14,.1,.24,e[0]*r,e[1],e[2]+.05)}return s[n(424)]()}function jR(){const i=j;return new kn()[i(399)](2899814,Le,.2,.75,.22,-.13,.38,0)[i(399)](2899814,Le,.2,.75,.22,.13,.38,0)[i(399)](1776415,ze,.2,.09,.3,-.13,.05,.04)[i(399)](1776415,ze,.2,.09,.3,.13,.05,.04)[i(445)](3120783,Le,.54,.78,.3,0,1.12,0)[i(445)](3816774,Le,.36,.46,.16,0,1.2,-.22)[i(399)](3120783,Le,.13,.3,.13,-.35,1.32,0)[i(399)](Or,Le,.1,.36,.1,-.35,.99,0)[i(433)](Or,Le,.19,.21,.19,0,1.72,0)[i(433)](1905679,Le,.205,.13,.215,0,1.85,-.02)[i(399)](2759959,Le,.04,.03,.02,-.07,1.74,.185)[i(399)](2759959,Le,.04,.03,.02,.07,1.74,.185)[i(424)]()}const $R=()=>new kn()[j(399)](3120783,Le,.13,.3,.13,0,-.13,0)[j(399)](Or,Le,.1,.32,.1,0,-.44,0)[j(433)](Or,Le,.08,.08,.08,0,-.6,0)[j(399)](Or,Le,.05,.18,.05,0,-.74,0)[j(424)](),JR=()=>new kn()[j(445)](1402304,ve,.7,.45,.34,0,1.05,-.56)[j(445)](9259563,ze,.6,.38,.3,.03,1.47,-.56)[j(445)](12986408,ve,.45,.32,.26,-.04,1.82,-.56)[j(399)](Ks,ze,.72,.06,.36,0,1.08,-.56)[j(399)](re,ze,.18,.08,.06,-.04,2.02,-.56)[j(424)]();function QR(){const i=j,t=(e,n,s,r)=>new kn()[i(399)](16777215,Un(r),e,n,s,0,0,0)[i(424)]();return{autos:[0,1,2,3][i(363)](HR),bikes:[0,1,2][i(363)](GR),autoGlass:new kn()[i(393)](new me(1.18,.66,.02),9425134,Ya,0,1.6,.845,-.22,0,0,.3)[i(424)](),bikeGlass:new kn()[i(393)](new Ee(1,12,8)[i(429)](.17,.16,.03),10475775,Ya,0,1.19,.61,-.55,0,0,.45)[i(424)](),autoWheel:VR(),bikeWheel:WR(),lamp:t(1,1,.05,2),siren:t(.6,.35,.5,2.6),autoFlame:Am([0]),bikeFlame:Am([-.21,.21]),torsos:Nh[i(363)]((e,n)=>KR(n,[1776415,16738816,2830138,7031346,14239759,14239759,2896720,9067051][n])),arms:Nh[i(363)]((e,n)=>qR(n)),helmets:XR[i(363)](YR),heads:[7031346,2759959,1380364,5913122][i(363)](ZR),bikeLegs:pl([.13,.9,-.18],[.23,.8,.24],[.22,.43,.3]),autoLegs:pl([.14,.95,.15],[.2,.94,.56],[.2,.62,.72]),pillionLegs:pl([.14,.92,-.62],[.27,.86,-.25],[.3,.45,-.26]),standingLegs:pl([.12,.86,0],[.13,.46,.01],[.13,.06,0]),walker:jR(),walkerArm:$R(),luggage:JR()}}const Uh={[J[j(509)]]:{wheels:[{x:0,y:.32,z:1.22,radius:.32,width:.22},{x:-.82,y:.34,z:-.8,radius:.34,width:.26},{x:.82,y:.34,z:-.8,radius:.34,width:.26}],brakes:[{x:-.62,y:.98,z:-1.27,width:.3,height:.09},{x:.62,y:.98,z:-1.27,width:.3,height:.09}],plate:{y:.72,z:-1.26,width:1,height:.56},beam:{y:1,z:1.3,spread:1.4},shadow:{width:2.5,length:3.2}},[J[j(450)]]:{wheels:[{x:0,y:.34,z:.66,radius:.34,width:.16},{x:0,y:.34,z:-.62,radius:.34,width:.2}],brakes:[{x:0,y:.86,z:-1,width:.22,height:.05}],plate:{y:.62,z:-1.02,width:.6,height:.34},beam:{y:.95,z:.78,spread:1},shadow:{width:1.2,length:2.4}}};function ds(i,t,e){const n=j,s=new pc(i,t,e);return s[n(477)]=!1,s}function xs(i,t,e){const n=j,s=document[n(428)](n(444));s[n(443)]=i,s[n(448)]=t;const r=s[n(460)]("2d");r[n(355)]=n(387),r[n(304)]=n(356),e(r);const a=new xd(s);return a[n(412)]=ei,a}const tL={width:256,height:144};function eL(i){const t=j,{width:e,height:n}=tL,s=n/2,r=xs(e,n*i,()=>{});r[t(361)]=4;const a=r[t(505)][t(460)]("2d"),o=new je,c=new Float32Array(i*8),l=[];for(let u=0;u<i;u++){const d=1-u/i,p=1-(u+1)/i;c[t(436)]([0,d,1,d,0,p,1,p],u*8);const _=u*4;l[t(354)](_,_+2,_+1,_+2,_+3,_+1)}o[t(447)](t(396),new an(new Float32Array(i*12),3)),o[t(447)]("uv",new an(c,2)),o[t(495)](l);const h=new He(o,new Ke({map:r}));h[t(477)]=!1,h[t(501)]=!1;const f=(u,d,p,_)=>{const x=t,m=u*n;a[x(492)]=x(313),a[x(322)](0,m,e,s),a[x(409)]=6,a[x(318)]=x(413),a[x(407)](3,m+3,e-6,s-6),a[x(492)]=x(413),a[x(440)]=x(370);const v=d||(_===J[x(450)]?x(410):x(509));a[x(486)](x(437)+v,e/2,m+s/2+2,e-20),a[x(492)]=x(337),a[x(322)](0,m+s,e,s),a[x(492)]=x(339),a[x(440)]=x(333),a[x(486)](ka[p]??ka[0],e/2,m+s*1.5,e-14),r[x(494)]=!0};for(let u=0;u<i;u++)f(u,"",0,Ws(u));return{mesh:h,paint:f}}const xl=2039588;function wm(i){const t=j,e=new kt,n=new kt,s=(o,c,l,h,f,u,d=0)=>o[t(393)](new me(l,h,.02),c,f,u,-1,0,0,d),r=(o,c,l,h,f,u)=>o[t(393)](new Lt(l,l,.02,14),c,h,f,u,Math.PI/2);if(i===J[t(509)]){s(e,xl,2.4,.16,0,.6),s(e,Ks,2.4,.03,0,.51),s(e,xl,.1,1.4,-.86,0,-.08),s(e,xl,.1,1.4,.86,0,.08),s(e,xl,2.4,.22,0,-.57),s(e,Ks,2.4,.04,0,-.45),r(e,Ne,.07,-.42,-.5,-.98),s(e,ai,.012,.07,-.42,-.48,-.6),s(e,ai,.16,.08,.5,-.52);for(let o=0;o<=30;o++){const c=.48-.08*Math[t(314)](Math[t(315)](o/30*Math.PI*2));n[t(393)](new Ee(.03,6,5),o%2?16747520:16765471,-.81+o*.054,c,-.98)}s(n,Ne,.012,.14,.12,.4),s(n,Ne,.22,.09,.12,.31),s(n,Ph,.19,.065,.12,.31),s(n,Ne,.9,.04,0,-.37),s(n,re,.18,.08,-.5,-.37),s(n,re,.18,.08,.5,-.37),s(n,re,.06,.12,0,-.42)}else{s(e,re,2.6,.16,0,.63),s(e,re,.6,.16,-.82,.53,.5),s(e,re,.6,.16,.82,.53,-.5),s(e,re,.18,1.3,-1.02,0,-.1),s(e,re,.18,1.3,1.02,0,.1),s(e,re,.62,.14,-.82,-.57,-.35),s(e,re,.62,.14,.82,-.57,.35),s(e,re,1.2,.08,0,-.66),s(n,ai,.34,.22,0,-.62),r(n,re,.09,0,-.42,-.98),r(n,Ne,.06,0,-.42,-.96),s(n,ai,.01,.06,.012,-.4,-.7),s(n,5592670,1.2,.05,0,-.47);for(const o of[-1,1])s(n,re,.2,.08,o*.6,-.47),s(n,2381782,.14,.12,o*.55,-.46,o*-.2),s(n,Ne,.025,.22,o*.46,-.35,o*-.45),r(n,re,.085,o*.52,-.25,-.99),r(n,Ph,.065,o*.52,-.25,-.97)}const a=new zs()[t(393)](n[t(469)](qa));return{root:new zs()[t(393)](e[t(469)](qa),a),sway:a}}function nL(i){const t=j,e=new Lt(.12,1.3,6,12,1,!0),n=new kt()[t(393)](e,Ad,0,-.45,3,-Math.PI/2+.14)[t(469)](Ru),s=n[t(507)][t(391)](t(396)),r=n[t(507)][t(391)](t(454));for(let a=0;a<s[t(397)];a++){const o=Math[t(367)](0,1-s[t(488)](a)/6);r[t(432)](a,r[t(461)](a)*o,r[t(519)](a)*o,r[t(488)](a)*o)}return ds(n[t(507)],T_(),i)}function iL(i){const t=j,e=new kt()[t(399)](16761856,1.96,.75,.55,0,.38,0)[t(399)](1513243,.5,.77,.57,-.45,.38,0)[t(399)](1513243,.5,.77,.57,.55,.38,0)[t(399)](16738816,.18,.18,.18,0,.85,0)[t(469)](pr),n=ds(e[t(507)],pr,i);return n[t(397)]=0,n}function sL(i){const t=j,e=(s,r)=>new Lt(s,s,r,14)[t(429)](1,1,2.1),n=new kt()[t(393)](e(.25,.09),Xl,0,0,0)[t(393)](e(.235,.06),tn,0,.07,0)[t(393)](new Lt(.035,.035,.1,8),Xl,0,.14,.3);for(const s of[-1,1]){const r=Math[t(512)](s*.2,-.36);n[t(393)](new me(.07,.05,.42),Xl,s*.1,.17,.12,0,r)}return ds(n[t(469)](pr)[t(507)],pr,i)}function rL(){const i=j,t=new kt()[i(393)](new on(Ql,.11,4,48),16777215,0,0,0,Math.PI/2)[i(469)](Sm);return ds(t[i(507)],Sm,ke)}function aL(i){const t=j,e=new kt;if(i===un[t(520)])e[t(399)](Ks,1.2,1.2,1.2,0,0,0)[t(399)](tn,1.24,.14,1.24,0,0,0),e[t(399)](re,1.26,.3,.5,0,.3,0)[t(399)](re,.5,.3,1.26,0,-.3,0);else if(i===un[t(384)])for(let n=0;n<4;n++)e[t(399)](n%2?tn:ai,1.2,.3,1.2,0,-.45+n*.3,0);else if(i===un[t(417)])e[t(399)](3107839,1.2,1.2,1.2,0,0,0)[t(399)](tn,1.24,.3,1.24,0,0,0),e[t(393)](new on(.28,.1,6,16),re,0,.85,0);else if(i===un[t(502)])e[t(399)](12084507,1.2,.7,1.2,0,-.25,0)[t(399)](tn,1.24,.12,1.24,0,-.1,0),e[t(393)](new Lt(.34,.25,.75,10),14256701,0,.5,0),e[t(393)](new Lt(.36,.34,.1,10),tn,0,.92,0);else if(i===un[t(518)])e[t(399)](tn,1.3,1,.3,0,.1,0)[t(399)](ai,1.42,.16,.34,0,.66,0),e[t(399)](ai,1.42,.16,.34,0,-.46,0)[t(399)](ai,1,.14,.34,0,.3,0),e[t(399)](re,.9,.14,.34,0,-.05,0)[t(399)](re,.14,.6,.14,0,-.75,0);else if(i===un[t(328)])e[t(393)](Kl(.72)[t(429)](1,.45,1),15913098,0,-.35,0),e[t(393)](Kl(.6)[t(429)](1,.6,1),14250765,0,0,0),e[t(393)](Kl(.72)[t(429)](1,.45,1),15251818,0,.38,0),e[t(393)](new nn(.1,.65,6),3841315,.2,.86,0,0,0,-1.1);else{e[t(399)](BR,1.2,1.2,1.2,0,0,0)[t(399)](tn,1.24,.16,1.24,0,0,0),e[t(393)](new Lt(.25,.25,.12,14)[t(429)](1,1,2.1),tn,0,.72,0);for(const n of[-1,1]){const s=Math[t(512)](n*.2,-.36);e[t(393)](new me(.08,.06,.42),Xl,n*.1,.8,.1,0,s)}}return e[t(469)](qa)}function oL(){const i=j,t=new kt,e=Lr*2;for(let n=0;n<8;n++){const s=-Lr+(n+.5)*(e/8),r=n%2?tn:ai;t[i(399)](r,e/8,.35,.18,s,1.05,0)[i(399)](r,e/8,.25,.18,s,.55,0)}for(const n of[-Lr+.2,Lr-.2])t[i(399)](re,.14,1.25,.14,n,.62,0)[i(399)](re,.16,.1,w1*2,n,.05,0);return t[i(393)](Kl(.14),16753152,0,1.36,0),t[i(469)](qa)}function cL(i){return xs(512,256,t=>{const e=ni;t[e(349)]();for(let n=0;n<32;n++){const s=n/32*Math.PI*2,r=n%2?.78:1;t[e(415)](256+Math[e(508)](s)*250*r,128+Math[e(315)](s)*124*r)}t[e(383)](),t[e(492)]=e(482),t[e(521)](),t[e(409)]=10,t[e(318)]=e(431),t[e(306)](),t[e(492)]=e(381),t[e(440)]=e(483),t[e(486)](i,256,130,420)})}function Tm(i){return xs(512,160,t=>{const e=ni;t[e(349)](),t[e(323)](6,6,500,112,44),t[e(492)]=e(479),t[e(521)](),t[e(409)]=9,t[e(318)]=e(381),t[e(306)](),t[e(349)](),t[e(369)](226,114),t[e(415)](256,156),t[e(415)](290,114),t[e(521)](),t[e(306)](),t[e(322)](230,104,56,12),t[e(492)]=e(381),t[e(440)]=e(513),t[e(486)](i,256,64,460)})}function lL(i,t){return xs(512,384,e=>{const n=ni;e[n(440)]=n(411),e[n(486)](i,256,110),e[n(349)](),e[n(323)](6,222,500,112,44),e[n(492)]=n(479),e[n(521)](),e[n(409)]=9,e[n(318)]=n(381),e[n(306)](),e[n(349)](),e[n(369)](226,332),e[n(415)](256,378),e[n(415)](290,332),e[n(521)](),e[n(306)](),e[n(322)](230,322,56,12),e[n(492)]=n(381),e[n(440)]=n(439),e[n(486)](t,256,280,460)})}const ym=700,Ta={width:40,height:24};function hL(){const i=j,t=new Float32Array(ym*2*2*3);for(let r=0;r<ym;r++){const a=(Math[i(430)]()-.5)*Ta[i(443)],o=(Math[i(430)]()-.5)*Ta[i(443)],c=Math[i(430)]()*Ta[i(448)],l=.6+Math[i(430)]()*.7;for(let h=0;h<2;h++){const f=c+h*Ta[i(448)];t[i(436)]([a,f,o,a+.08,f+l,o],(r*2+h)*6)}}const e=new je;e[i(447)](i(396),new an(t,3));const n=new $g({color:11125984,transparent:!0,opacity:.5}),s=new jA(e,n);return s[i(477)]=!1,s[i(497)]=!1,s}function fL(i){const t=j,e=xs(64,256,r=>{const a=ni,o=r[a(419)](0,0,0,256);o[a(376)](0,a(487)),o[a(376)](.35,a(377)),o[a(376)](1,a(309)),r[a(492)]=o,r[a(349)](),r[a(449)](32,128,28,126,0,0,Math.PI*2),r[a(521)]()}),n=new Ke({map:e,transparent:!0,blending:ps,depthWrite:!1}),s=ds(new Tn(1.6,7)[t(468)](-Math.PI/2)[t(357)](0,.04,4.6),n,i);return s[t(497)]=!1,s}const Pu=[j(311),j(466),j(442),j(308)],Du=i=>Pu[(i>>1)%Pu[j(474)]];function uL(i){const t=j,e=[],n=Array[t(471)]({length:i},()=>{const s=t,r=xs(384,96,a=>e[s(354)](a));return new Wr({map:r,depthTest:!1})});return{materials:n,label(s,r,a){const o=t,c=e[s];c[o(392)](0,0,384,96),c[o(349)](),c[o(323)](4,4,376,88,30),c[o(492)]=o(381),c[o(521)](),c[o(409)]=8,c[o(318)]=a,c[o(306)](),c[o(492)]=o(479),c[o(440)]=o(405),c[o(355)]=o(387),c[o(304)]=o(356),c[o(486)](r,192,50,350),n[s][o(363)][o(494)]=!0}}}function dL(){const i=j,t=xs(384,96,n=>{const s=ni;n[s(349)](),n[s(323)](4,4,376,88,16),n[s(492)]=s(325),n[s(521)](),n[s(492)]=s(479),n[s(440)]=s(483),n[s(355)]=s(387),n[s(304)]=s(356),n[s(486)](s(374),192,50,350)}),e=new ic(new Wr({map:t,depthTest:!1}));return e[i(429)][i(436)](3.6,.9,1),e[i(497)]=!1,e}function pL(){const i=j,t=new He(new Lt(1.2,1.2,70,14,1,!0),new Ke({transparent:!0,opacity:.3,blending:ps,depthWrite:!1,fog:!1,side:pi,forceSinglePass:!0}));return t[i(396)].y=35,t[i(497)]=!1,t}function xL(i){const t=j,e=[0,0,.6],n=[0,0,.1],s=[.85,0,-.15],r=[.85,0,-.65],a=[-.85,0,-.15],o=[-.85,0,-.65],c=[s,e,n,s,n,r,e,a,o,e,o,n],l=new je;l[t(447)](t(396),new an(new Float32Array(c[t(345)]()),3));const h=new Ke({transparent:!0,opacity:.85,blending:ps,depthWrite:!1,side:pi,forceSinglePass:!0}),f=new pc(l,h,i),u=new ft(16777215);for(let d=0;d<i;d++)f[t(348)](d,u);return f[t(397)]=0,f[t(477)]=!1,f}const y_=[j(339),j(420),j(352)],mL=[j(310),j(456),j(498)];function gL(i){const t=j,e=mL[t(363)]((n,s)=>new Wr({map:xs(192,96,r=>{const a=t;r[a(349)](),r[a(323)](4,4,184,88,30),r[a(492)]=y_[s],r[a(521)](),r[a(409)]=7,r[a(318)]=a(381),r[a(306)](),r[a(492)]=a(381),r[a(440)]=a(364),r[a(486)](n,96,52,170)}),depthTest:!1}));return Array[t(471)]({length:i},()=>{const n=t,s=new ic(e[0]);return s[n(406)][n(517)]=e,s[n(429)][n(436)](1.5,.75,1),s[n(497)]=!1,s})}const Wi=(i,t)=>{const e=j,n=Math[e(315)](i*12.9898+t*78.233)*43758.5453;return n-Math[e(330)](n)},Vs=(i,t,e)=>Ja(i[j(511)],t,e);function Oh(i,t,e,n,s,r,a){const o=j,c=r>=a,l=new Tn(c?r:a,c?a:r);Lh(l,t),l[o(468)](-Math.PI/2),i[o(393)](l,tn,e,n,s,0,c?0:Math.PI/2)}function C_(i,t,e,n){const s=j,r=new me(i,t,e),a=r[s(391)](s(396));for(let o=0;o<a[s(397)];o++)a[s(519)](o)<0||(a[s(523)](o,a[s(461)](o)*(1-n*2/i)),a[s(351)](o,a[s(488)](o)*(1-n*2/e)));return r[s(467)](),r}function _L(i,t,e){const n=j,{width:s,depth:r}=Ie;t[n(399)](4539981,s,.2,r,0,-.12,0)[n(399)](7038558,s+60,.1,r+60,0,-.22,0);const a=ce/2,o=l=>l[2]-l[0]>=l[3]-l[1],c=(l,h,f)=>h>l[0]&&h<l[2]&&f>l[1]&&f<l[3];for(let l=-Ie[n(458)]+a;l<Ie[n(458)];l+=ce)for(let h=-Ie[n(462)]+a;h<Ie[n(462)];h+=ce){if(!Vs(i,l,h))continue;const f=i[n(511)][n(480)](p=>c(p,l,h)&&o(p)),u=i[n(511)][n(480)](p=>c(p,l,h)&&!o(p)),d=new Tn(ce,ce);Lh(d,f&&u?bn[n(503)]:bn[n(342)]),d[n(468)](-Math.PI/2),e[n(393)](d,tn,l,.004,h,0,f?0:Math.PI/2)}for(const l of i[n(511)]){const[h,f,u,d]=l,p=o(l),_=p?u-h:d-f,x=p?(f+d)/2:(h+u)/2,m=p?d-f:u-h,v=m/2-2.4,E=(b,g)=>p?[h+b,x+g]:[x+g,f+b],M=(b,g)=>!i[n(511)][n(480)](S=>o(S)!==p&&c(S,b,g)),A=(b,g,S,C)=>{const y=n,[I,U]=E(b,g);M(I,U)&&Oh(e,bn[y(321)],I,.012,U,p?S:C,p?C:S)};for(let b=2;b<_;b+=4)for(const g of[-1,1])A(b,g*.22,4,.14),m>=20&&A(b,g*v,4,.14);if(!(m<20)){for(let b=3;b<_-2;b+=6)for(const g of[-1,1])A(b,g*v/2,2.8,.16);for(let b=14;b<_-4;b+=28)for(const g of[-1,1]){const S=g*(p?-1:1)*(v/4),[C,y]=E(b,S);if(!M(C,y))continue;A(b-g*.9,S,1.8,.2);const I=new Qh(.6,3);Lh(I,bn[n(321)]),I[n(468)](-Math.PI/2),e[n(393)](I,tn,C,.013,y,0,p?g>0?0:Math.PI:-g*Math.PI/2)}}}for(let l=-Ie[n(458)]+a;l<Ie[n(458)];l+=ce)for(let h=-Ie[n(462)]+a;h<Ie[n(462)];h+=ce)if(Vs(i,l,h))for(const[f,u]of[[1,0],[-1,0],[0,1],[0,-1]]){if(Vs(i,l+f*ce,h+u*ce))continue;for(const p of[-1,1]){const _=l+f*a+(u?p:0),x=h+u*a+(f?p:0),m=C_(u?2:.4,Ci,f?2:.4,.09);t[n(393)](m,p>0?ai:tn,_,Ci/2,x)}const d=a-.45;Oh(e,bn[n(321)],l+f*d,.01,h+u*d,u?ce:.14,f?ce:.14)}}function vL(i,t){const e=j,n=[];for(const a of i[e(511)])for(const o of i[e(511)]){if(a[2]-a[0]<a[3]-a[1]||o[2]-o[0]>=o[3]-o[1])continue;const c=[Math[e(367)](a[0],o[0]),Math[e(367)](a[1],o[1]),Math[e(326)](a[2],o[2]),Math[e(326)](a[3],o[3])];c[2]-c[0]>=8&&c[3]-c[1]>=8&&n[e(354)](c)}const s=(a,o)=>n[e(480)](([c,l,h,f])=>a>c&&a<h&&o>l&&o<f),r=new Set;for(const[a,o,c,l]of n){const h=(a+c)/2,f=(o+l)/2,u=[{x:a-1.8,z:f,alongX:!0,from:o,to:l},{x:c+1.8,z:f,alongX:!0,from:o,to:l},{x:h,z:o-1.8,alongX:!1,from:a,to:c},{x:h,z:l+1.8,alongX:!1,from:a,to:c}];for(const{x:d,z:p,alongX:_,from:x,to:m}of u){const v=d+","+p;if(!(r[e(404)](v)||!Vs(i,d,p)||s(d,p))){r[e(393)](v);for(let E=x+.8;E<=m-.8;E+=1.3)Oh(t,bn[e(321)],_?d:E,.015,_?E:p,_?2.4:.6,_?.6:2.4)}}}for(const{from:a,to:o}of i[e(414)]){const c=Math[e(314)](o.z-a.z)>Math[e(314)](o.x-a.x),l=c?o.z-a.z:o.x-a.x;for(let h=.4;h<=Math[e(314)](l)-.4;h+=1.3){const f=h*Math[e(408)](l);Oh(t,bn[e(321)],c?a.x:a.x+f,.018,c?a.z+f:a.z,c?2.4:.6,c?.6:2.4)}}}function ML(i,t,e){const n=j,s=i[n(391)]("uv");for(let r=0;r<s[n(397)];r++)s[n(378)](r,(s[n(519)](r)+e-1-t)/e)}const Cm=[j(522),j(499),j(426)],SL=9;function bL(i,t,e,n,s){const r=j,a=[];for(const o of i[r(457)]){if(i[r(459)][r(480)](q=>q[r(422)]===o))continue;const[c,l,h,f]=o,u=(c+h)/2,d=(l+f)/2,p=h-c,_=f-l;if(t[r(399)](12037534,p,Ci,_,u,Ci/2-.01,d),i[r(481)]===r(362)&&Math[r(314)](u)<12){t[r(399)](5147198,p,.1,_,u,.24,d),Wi(u,d)>.35&&t[r(393)](new Lt(.25,.3,2,6),7031346,u,1,d)[r(393)](new nn(1.8,3.4,8),3107636,u,3.4,d);continue}const x=.7,m=5+Math[r(330)](Wi(c,l)*4)*1.8,v=Em[Math[r(330)](Wi(l,h)*Em[r(474)])];if(t[r(399)](v,p-x*2,m,_-x*2,u,m/2,d)[r(399)](6051408,p-x*2-.6,.3,_-x*2-.6,u,m+.15,d),EL(i,t,e,o,x,m,v,s),p<6||_<6)continue;const E=Wi(h,l),M=u+(E-.5)*(p-5),A=d+(Wi(f,c)-.5)*(_-5),b=u-(E-.5)*(p-5),g=d+(A>d?-1:1)*Math[r(326)](2,_/2-2),S=E>.3?2303275:2842526;if(t[r(399)](7038558,1.3,.5,1.3,b,m+.55,g)[r(393)](new Lt(.68,.72,1.2,12),S,b,m+1.4,g)[r(393)](new Lt(.22,.26,.14,8),S,b,m+2.06,g),t[r(399)](13158852,1.3,.7,.9,M,m+.65,A)[r(399)](5593182,.9,.08,.6,M,m+1.04,A),E>.55&&(t[r(399)](3882565,.08,2.6,.08,M+1.2,m+1.6,A)[r(399)](3882565,.9,.05,.05,M+1.2,m+2.3,A),n[r(393)](new Ee(.11,6,5),16722463,M+1.2,m+2.95,A)),a[r(474)]>=SL||Wi(c*2,f)<.55)continue;const C=[[0,-1,u,l+x+.2,h-c],[0,1,u,f-x-.2,h-c],[-1,0,c+x+.2,d,f-l],[1,0,h-x-.2,d,f-l]],y=C[r(464)](([q,W,Q,ot])=>Vs(i,Q+q*(x+1),ot+W*(x+1)));if(!y)continue;const[I,U,D,k,H]=y,X=Math[r(326)](8,H-x*2-.5);if(X<4)continue;const B=U>0?0:U<0?Math.PI:I*Math.PI/2;for(const q of[-X/3,X/3])t[r(399)](3882565,.16,1.4,.16,D+Math[r(508)](B)*q-I*.15,m+.7,k-Math[r(315)](B)*q-U*.15);a[r(354)]({label:Cm[a[r(474)]%Cm[r(474)]],x:D,y:m+1.4+X/8,z:k,width:X,height:X/4,yaw:B,twoSided:!1})}return a}const Es=2.8,Rm=[14034984,2062924,2056160,15906565];function EL(i,t,e,n,s,r,a,o){const c=j,[l,h,f,u]=n,d=[{nx:0,nz:-1,length:f-l,x:l,z:h+s},{nx:0,nz:1,length:f-l,x:l,z:u-s},{nx:-1,nz:0,length:u-h,x:l+s,z:h},{nx:1,nz:0,length:u-h,x:f-s,z:h}],p=new ft(a)[c(438)](new ft(16777215),.45)[c(319)](),_=new ft(a)[c(438)](new ft(0),.25)[c(319)]();for(const x of d){const m=x.nx?x.x:(l+f)/2,v=x.nz?x.z:(h+u)/2,E=x[c(474)]-s*2;if(E<1||!Vs(i,m+x.nx*(s+1),v+x.nz*(s+1)))continue;const M=x.nz>0?0:x.nz<0?Math.PI:x.nx*Math.PI/2,A=Math[c(367)](1,Math[c(489)](E/4.5)),b=E/A,g=Math[c(367)](1,Math[c(489)]((r-Es)/2.2)),S=(r-Es)/g,C=(y,I,U,D,k,H,X,B=0)=>t[c(393)](new me(I,U,D),y,m+Math[c(508)](M)*k+x.nx*H,X,v-Math[c(315)](M)*k+x.nz*H,B,M);for(let y=0;y<=g;y++)C(_,E,.1,.2,0,.1,Es+S*y);for(let y=0;y<=A;y++)C(_,.18,r-Es,.16,-E/2+b*y,.08,(r+Es)/2);for(let y=0;y<A;y++){const I=-E/2+b*(y+.5),U=m+Math[c(508)](M)*I+x.nx*.03,D=v-Math[c(315)](M)*I+x.nz*.03,k=Math[c(330)](Wi(m+y,v-y)*3),H=r>8&&Wi(f,u)>.45?Ch:k,X=(q,W,Q,ot)=>{const Ct=c,$t=new Tn(b,Q);w_($t,q,W),e[Ct(393)]($t,p,U,ot,D,0,M)},B=Es-Ci;X(o?M_:k,!1,B,Ci+B/2);for(let q=0;q<g;q++)X(H,!0,S,Es+S*(q+.5));if(C(Rm[(k+y)%Rm[c(474)]],b*.82,.07,.62,I,.34,Es-.35,.32),!(H===Ch||Wi(v+y,m)<.6))for(let q=0;q<g;q++){const W=Es+S*q,Q=b*.7;C(14210252,Q,.1,.62,I,.31,W+.08),C(3948358,Q,.06,.05,I,.6,W+.75);for(const ot of[-Q/2,0,Q/2])C(3948358,.05,.66,.05,I+ot,.6,W+.43)}}}}function AL(i,t,e){const n=j,{axis:s,at:r}=i[n(359)],a=(p,_)=>Math[n(314)]((s==="x"?_:p)-r)<1;for(const{x:p,z:_}of i[n(373)]){const x=a(p,_)?10:6,m=(E,M,A,b)=>t[n(393)](new Lt(E,E,M,16),A,p,b,_),v=new Lt(ii,ii,x,16);R_(v,Math.PI*2*ii/4,x/4),e[n(393)](v,Lu,p,x/2,_),m(ii+.04,.45,Ks,.5),m(ii+.04,.45,re,.95),m(ii+.3,.6,9276036,x+.2)}const o=Ie[n(443)]+30,c=s==="x",l=(p,_,x,m,v)=>t[n(399)](p,c?o:_,x,c?_:o,c?0:r+m,v,c?r+m:0);l(13223356,4.4,.8,0,10.9),l(11775652,.3,.9,-2.1,11.7),l(11775652,.3,.9,2.1,11.7),l(8077237,.12,.3,-2.3,11.2),l(8077237,.12,.3,2.3,11.2);for(let p=-Ie[n(458)]+4;p<Ie[n(458)];p+=20){const _=c?p:r,x=c?r:p;Vs(i,_,x)||t[n(399)](Lu,1.4,10.5,1.4,_,5.25,x)}const h=(p,_,x,m,v,E,M)=>t[n(399)](p,c?_:m,x,c?m:_,c?v:r+E,M,c?r+E:v);for(const p of[-1,1]){h(14210252,32,.35,1.8,0,p*3.2,11.1),h(8077237,32,.08,.08,0,p*4,12.4);for(let _=-16;_<=16;_+=2)h(9277593,.08,1.15,.08,_,p*4,11.85)}h(8077237,30,.2,9,0,0,14.8);for(let p=-14;p<=14;p+=7)for(const _ of[-1,1])h(9277593,.18,3.5,.18,p,_*3.9,13.05);const{halfWidth:f,halfDepth:u,width:d}=Ie;for(const p of[-1,1])t[n(399)](9406332,d+1,1.2,.5,0,.6,p*(u+.25))[n(399)](9406332,.5,1.2,d+1,p*(f+.25),.6,0)}function R_(i,t,e){const n=j,s=i[n(391)]("uv");for(let r=0;r<s[n(397)];r++)s[n(331)](r,s[n(461)](r)*t,s[n(519)](r)*e)}function wL(i,t,e,n,s,r){const a=j;if(!i[a(394)])return;const o=i[a(394)],{deckHalf:c,ramp:l,halfWidth:h,mid:f}=o,u=o[a(476)]==="x",d=u?Math.PI/2:0,p=c+l,_=(v,E)=>u?f+E:o[a(491)]+v,x=(v,E)=>u?o[a(491)]+v:f+E;let m=0;for(let v=-p;v<p;v+=3){const E=Math[a(326)](p,v+3),M=Na(o,v),A=Na(o,E),b=Math[a(340)](E-v,A-M)+.02,g=-Math[a(512)](A-M,E-v),S=(v+E)/2,C=(M+A)/2,y=(D,k,H,X,B)=>t[a(393)](new me(k,H,b),D,_(X,S),B,x(X,S),g,d),I=(D,k,H,X,B)=>{const q=a,W=new Tn(k,H);Lh(W,D),W[q(468)](-Math.PI/2)[q(372)](-Math.PI/2),e[q(393)](W,tn,_(X,S),C+B,x(X,S),g,d)},U=new me(h*2,.4,b);R_(U,h/2,b/4),r[a(393)](U,Lu,_(0,S),C-.21,x(0,S),g,d),I(bn[a(342)],b,h*2-.5,0,.01),m%2===0&&I(bn[a(321)],b*.6,.18,0,.025);for(const D of[-1,1])if(y(13223356,.25,.8,D*(h-.1),C+.4),y((m+(D>0?1:0))%2?ai:tn,.3,.18,D*(h-.1),C+.85),I(bn[a(321)],b,.12,D*(h-.45),.025),!(m%2))for(const[k,H]of[[-.11,.75],[.11,-.75]]){const X=new me(.03,.42,.14)[a(468)](H)[a(357)](0,k,0);s[a(393)](X,16765471,_(D*(h+.04),S),C+.42,x(D*(h+.04),S),g,d)}m++}for(const v of[-1,1])for(let E=c+l/2;E<p;E+=3){const M=v*Math[a(326)](E+1.5,p-.1),A=Na(o,M)-.3;if(A<.2)continue;const b=Math[a(326)](3,p-E);n[a(416)](14209216,u?b:h*2,A,u?h*2:b,_(0,M),A/2,x(0,M))}}const TL=()=>new kt()[j(393)](C_(.55,.75,1.15,.12),Ks,0,.375,0)[j(399)](re,.56,.2,.3,0,.3,-.3)[j(399)](re,.56,.2,.3,0,.3,.3),yL=()=>new kt()[j(393)](new nn(.24,.75,8),16738816,0,.4,0)[j(393)](new Lt(.12,.16,.14,8),tn,0,.42,0)[j(399)](16738816,.5,.06,.5,0,.03,0);function CL(){const i=j,t=new kt()[i(399)](2837659,.3,.28,.75,0,.62,.05)[i(399)](re,.24,.12,.55,0,.8,-.3)[i(399)](Ne,.62,.05,.08,0,1.02,.45)[i(393)](new Lt(.04,.04,.75,6),Ne,0,.66,.55,-.4)[i(399)](5592670,.2,.22,.4,0,.4,0);for(const e of[-.6,.65])t[i(393)](new on(.27,.08,6,12),re,0,.34,e,0,Math.PI/2);return t}const RL=()=>new kt()[j(393)](new Lt(.11,.13,.72,8),2829878,0,.36,0)[j(393)](new Lt(.115,.115,.12,8),16765471,0,.56,0)[j(393)](new Ee(.11,8,4),2829878,0,.72,0),LL=()=>new kt()[j(393)](new Lt(.11,.18,2.4,6),7031346,0,1.2,0)[j(393)](new Ee(1.05,8,6),3107636,0,2.9,0)[j(393)](new Ee(.75,8,5),5809733,.25,3.65,.15)[j(393)](new Ee(.55,6,5),4164154,-.6,3.25,-.3),IL=()=>new kt()[j(393)](new Lt(.16,.22,.4,8),2040102,0,.2,0)[j(393)](new Lt(.06,.09,4.4,6),2040102,0,2.4,0)[j(393)](new on(.3,.035,4,10,Math.PI),2040102,0,4.6,.3,0,Math.PI/2)[j(393)](new on(.16,.025,4,10),2040102,0,4.3,.2,0,Math.PI/2)[j(393)](new nn(.3,.22,6),2040102,0,4.75,.6);function PL(i,t,e){const n=j,s=[],r=[],a=[],o=[],c=[],l=[],h=i[n(394)],f=h?.[n(476)]==="x",u=h?h[n(515)]+h[n(403)]:0,d=(m,v)=>h!==void 0&&Math[n(314)]((f?v:m)-h[n(491)])<h[n(458)]+2.2&&Math[n(314)]((f?m:v)-h[n(485)])<u+2,p=ce/2;let _=0;for(let m=-Ie[n(458)]+p;m<Ie[n(458)];m+=ce)for(let v=-Ie[n(462)]+p;v<Ie[n(462)];v+=ce)if(Vs(i,m,v))for(const[E,M]of[[1,0],[0,1],[-1,0],[0,-1]]){if(Vs(i,m+E*ce,v+M*ce))continue;const A=_++%8,b=m+E*(p+.4),g=v+M*(p+.4);if(!d(b,g))if(A===0||A===4)s[n(354)](b+E*.15,Ci,g+M*.15,Wi(m,v)*6,.85+Wi(v,m)*.3);else if(A===2){const S=Math[n(512)](-E,-M);r[n(354)](b,Ci,g,S,1);const C=b+Math[n(315)](S)*.6,y=g+Math[n(508)](S)*.6;t[n(393)](new Ee(.2,8,6),16767370,C,4.82,y),e[n(393)](new Lt(.25,2.4,4.5,10,1,!0),16767370,C,2.35,y)}else if(A===5)a[n(354)](m+E*(p+.3),Ci,v+M*(p+.3),E?0:Math.PI/2,1);else if(A===7)o[n(354)](b-E*.15,Ci,g-M*.15,0,1);else for(const S of[-1,1])l[n(354)](m+E*(p+.45)+(M?S:0),Ci,v+M*(p+.45)+(E?S:0),0,1)}const x=i[n(379)];for(const[m,v,E,M]of i[n(385)]){if(x&&m===x[0]&&E===x[2])continue;const A=E-m>=M-v,b=A?E-m:M-v;for(let g=.6;g<b;g+=1.2)c[n(354)](A?m+g:(m+E)/2,0,A?(v+M)/2:v+g,A?Math.PI/2:0,1)}for(const m of h?[-1,1]:[]){const v=h[n(491)]+m*(h[n(458)]+.35);for(const E of[-1,1]){for(let M=h[n(515)]+h[n(403)]/2;M<u;M+=2.4){const A=h[n(485)]+E*M;c[n(354)](f?A:v,0,f?v:A,f?Math.PI/2:0,1)}for(const M of[.4,1.6]){const A=h[n(485)]+E*(u+M);o[n(354)](f?A:v,0,f?v:A,0,1)}}}return[da(TL(),c),da(yL(),o),da(CL(),a),da(LL(),s),da(IL(),r),da(RL(),l)]}function da(i,t){const e=j,n=i[e(469)](pr)[e(507)],s=ds(n,pr,t[e(474)]/5),r=new Jt,a=new N,o=new $i,c=new _i,l=new N;for(let h=0;h<s[e(397)];h++){const[f,u,d,p,_]=t[e(510)](h*5,h*5+5);r[e(427)](l[e(436)](f,u,d),o[e(324)](c[e(436)](0,p,0)),a[e(335)](_)),s[e(401)](h,r)}return s}function DL(i){const t=j;return xs(1024,256*i[t(474)],e=>{const n=t;i[n(400)]((s,r)=>{const a=n,o=r*256,c=s[a(388)](a(336)),l=[a(311),a(451),a(453)][r%3];e[a(492)]=a(c?317:475),e[a(322)](0,o,1024,256),e[a(409)]=12,e[a(318)]=c?l:a(479),e[a(407)](14,o+14,996,228);const[h="",f=""]=s[a(346)](a(336),"")[a(305)](a(398));e[a(492)]=c?l:a(479),e[a(440)]=a(425),e[a(486)](h,512,o+86,940),e[a(492)]=a(479),e[a(440)]=a(484),e[a(486)](f,512,o+184,940)})})}const NL=j(334);function UL(i,t,e){const n=j,{gantries:s}=i,r=[...new Set([...s[n(363)](d=>d[n(500)]),...e[n(363)](d=>d[n(500)]),NL])],a=DL(r),o=[],c=(d,p,_,x,m)=>{const v=n,E=new Tn(p,_);return ML(E,d,r[v(474)]),E[v(357)](0,0,m)[v(372)](x)};s[n(400)](d=>{const p=n,_=r[p(307)](d[p(500)]),[x,m]=$1(i,d),v=d[p(358)]==="x",E=(x+m)/2,M=v?d.x:E,A=v?E:d.z;for(const C of[x-.35,m+.35])t[p(399)](mf,.36,10.3,.36,v?M:C,5.15,v?C:A);const b=m-x+1;t[p(399)](mf,v?.36:b,.4,v?b:.36,M,10.1,A);const g=Math[p(326)]((m-x)*.85,13);for(const C of[-g/3,g/3])t[p(399)](mf,.15,.4,.15,v?M:M+C,9.8,v?A+C:A);const S=v?Math.PI/2:0;for(const C of[0,Math.PI])o[p(354)](c(_,g,2.6,S+C,.06)[p(357)](M,8.4,A))}),e[n(400)](d=>{const p=n,_=r[p(307)](d[p(500)]);for(const x of d[p(380)]?[0,Math.PI]:[0])o[p(354)](c(_,d[p(443)],d[p(448)],d[p(365)]+x,.12)[p(357)](d.x,d.y,d.z))});const l=r[n(474)]-1,h=[c(l,3.6,.7,Math.PI/2,1.39)[n(357)](0,1.35,0),c(l,3.6,.7,-Math.PI/2,1.39)[n(357)](0,1.35,0),c(l,2.2,.45,0,4.53)[n(357)](0,1.5,0),c(l,2.2,.45,Math.PI,4.53)[n(357)](0,1.5,0)],f=new Ke({map:a}),u=[o,h][n(363)](d=>{const p=n,_=new He(s0(d),f);for(const x of d)x[p(303)]();return _[p(501)]=!1,_});return{sign:u[0],busSign:u[1],texture:a}}function OL(){const i=j,t=new kt;for(let s=-1;s<=1;s++){const r=s*8.2;t[i(399)](15659252,2.6,2.4,7.8,0,0,r)[i(399)](8077237,2.66,.4,7.8,0,-.55,r)[i(399)](2765636,2.68,.7,6.6,0,.35,r)[i(399)](10396330,2.2,.25,7.2,0,1.32,r)}const e=t[i(469)](Cu);e[i(501)]=!0;const n=new kt;for(const s of[-12.16,12.16]){for(const r of[-.8,.8])n[i(399)](16774856,.45,.3,.1,r,-.65,s);n[i(399)](16774856,1.4,.16,.1,0,.95,s)}return e[i(393)](n[i(469)](qa)),e}function BL(i,t,e){const n=j;for(const[s,r,a,o]of i[n(320)][n(478)]){const c=a-s>o-r,l=c?a-s:o-r,h=c?(r+o)/2:(s+a)/2,f=c?s:r,u=(d,p)=>c?[f+d,h+p]:[h+p,f+d];for(let d=.4;d<l;d+=.8)for(const p of[-.55,.55]){const[_,x]=u(d+(p>0?.3:0),p);t[n(399)](Math[n(489)](d*5)%3?9275260:7301729,.7,.05,.7,_,.03,x)}for(let d=2;d<l;d+=3.2){const[p,_]=u(d,0);t[n(399)](re,c?.03:2.4,.03,c?2.4:.03,p,3.1,_);for(let x=0;x<6;x++){const[m,v]=u(d,-1+x*.4),E=[16747520,3129201,15221388,Ks][x%4];e[n(393)](new nn(.14,.34,3),E,m,2.92,v,Math.PI)}}}for(const s of i[n(320)][n(366)])for(const r of[-1,1])for(let a=0;a<4;a++){const o=new me(3.4,.12,.55)[n(357)](0,0,r*(.3+a*.55));o[n(468)](r*.24)[n(357)](0,.54,0),t[n(393)](o,a%2?re:Ks,s.x,0,s.z,0,s[n(338)])}return i[n(320)][n(434)][n(363)](({x:s,z:r})=>{const a=n;e[a(393)](new on(Uf,.12,4,32),16751872,s,.06,r,Math.PI/2);for(const o of[-3,3])for(const c of[-3,3])t[a(399)](7162927,.16,3.4,.16,s+o,1.7,r+c);t[a(399)](12084507,6.4,.18,6.4,s,3.5,r),t[a(393)](new Lt(.45,.32,.9,10),14256701,s,4.05,r);for(let o=0;o<3;o++)e[a(393)](new Ee(.14-o*.03,6,5),tn,s+o*.12,4.75+o*.3,r);return{label:a(395),x:s,y:3,z:r+3.25,width:5,height:1.25,yaw:0,twoSided:!0}})}function zL(i,t,e){const n=j,s=[];if(i[n(379)]){const[r,a,o,c]=i[n(379)],l=(c-a-Z1)/2;for(const[h,f]of[[a,a+l],[c-l,c]]){const u=(h+f)/2;t[n(399)](9206629,o-r,1.3,f-h,(r+o)/2,.65,u);for(let d=r+1;d<o;d+=2.6)t[n(399)](7299150,.6,.3,f-h+.1,d,1.45,u),e[n(393)](new on(.75,.09,4,10,Math.PI),4931637,d+.8,.1,f>22?f+.03:h-.03)}for(const h of[r,o]){for(const f of[a+.3,c-.3])t[n(399)](9206629,.5,4.6,.5,h,2.3,f);s[n(354)]({label:n(452),x:h,y:4.6,z:(a+c)/2,width:7,height:1.4,yaw:Math.PI/2,twoSided:!0}),t[n(399)](3948358,.2,.2,c-a,h,3.9,(a+c)/2)}}for(const{x:r,z:a}of i[n(320)][n(402)]){e[n(393)](new on(Nf,.12,4,32),3530858,r,.06,a,Math.PI/2);for(const o of[-1,1]){const c=r+o*2.7;t[n(399)](14034984,.55,1.5,.45,c,.75,a)[n(399)](tn,.57,.35,.47,c,1.2,a),t[n(399)](9277593,.16,3.6,.16,c,1.8,a-.8)}t[n(399)](2062924,6,.25,2.4,r,3.7,a-.8)[n(399)](16053488,6.02,.08,2.42,r,3.55,a-.8),s[n(354)]({label:n(360),x:r,y:4.5,z:a-.8,width:5.4,height:1.35,yaw:0,twoSided:!0})}return s}function FL(i,t,e){const n=j;for(const s of i[n(312)])t[n(393)](new on(Dr,.18,4,64),bm,s.x,.08,s.z,Math.PI/2),e[n(393)](new Lt(Dr,Dr,6,32,1,!0),bm,s.x,3,s.z);for(const s of i[n(329)])t[n(393)](new on(1.2,.1,4,24),zR,s.x,.05,s.z,Math.PI/2)}function kL(i,t,e,n,s,r,a,o,c=null){const l=j,h=new zs()[l(393)](...i,...r,n[l(386)],n[l(423)],n[l(435)],s);return e&&h[l(393)](e),c&&h[l(393)](c),{root:h,night:t,train:e,signals:n,bus:s,sign:a[l(463)],dispose(){const f=l;for(const u of i)u[f(507)][f(303)]();c?.[f(507)][f(303)](),c?.[f(463)]?.[f(303)](),e?.[f(507)][f(303)]();for(const u of e?.[f(347)]??[])u[f(507)][f(303)]();for(const u of s[f(347)])u[f(507)][f(303)]();for(const u of[n[f(386)],n[f(423)],n[f(435)],...r])u[f(507)][f(303)](),u[f(303)]();n[f(386)][f(463)][f(303)](),n[f(423)][f(463)][f(303)](),a[f(463)][f(303)](),o[f(303)]()}}}function HL(i,t=!1){const e=j,n=new kt,s=new kt,r=new kt,a=new kt,o=new kt,c=new kt,l=new kt,h=new kt;_L(i,n,o),vL(i,o);const f=bL(i,n,c,s,t);AL(i,n,h),wL(i,n,o,l,s,h);const u=PL(i,s,a),d=[...f,...LR(i,n,s,l,c),...BL(i,n,s),...zL(i,n,s)],p=DR(i,n),{sign:_,busSign:x,texture:m}=UL(i,n,d),v=NR(Cu)[e(393)](x);let E=null;if(i[e(418)]){const[I,U,D,k]=i[e(418)];E=new He(new Tn(D-I,k-U)[e(468)](-Math.PI/2)[e(357)]((I+D)/2,.07,(U+k)/2),new Ke({color:4161476,transparent:!0,opacity:.55,depthWrite:!1})),E[e(501)]=!1}FL(i,s,r);const M=a[e(469)](Ru),A=n[e(469)](Cu),b=o[e(469)](Rh),g=c[e(469)](Ed),S=s[e(469)](qa);for(const I of[A,g,S,_,p[e(386)]])I[e(382)][e(341)](yu);A[e(504)]=!0,A[e(514)]=b[e(514)]=g[e(514)]=!0,u[3][e(504)]=!0;const C=[A,S,r[e(469)](Ru),M,_,b,g];if(!l[e(496)]){const I=l[e(469)](b_);I[e(514)]=!0,C[e(354)](I)}if(!h[e(496)]){const I=h[e(469)](E_);I[e(504)]=I[e(514)]=!0,C[e(354)](I)}const y=OL();return i[e(359)][e(476)]==="x"&&(y[e(338)].y=Math.PI/2),kL(C,M,y,p,v,u,_,m,E)}const Lm=[176,220],Im=[62,86],ml=4,gl=4,GL=14,Pm=16,pa=Math.PI*2,Wn={NONE:0,PASSENGER:1,DROP:2,RUNNER:3},VL=["","#F6C31B","#22C55E","#ff5a36"],WL=["","rgba(255,225,77,0.45)","rgba(61,255,122,0.45)","rgba(255,90,54,0.5)"],XL=["#22ff66","#ffb300","#ff2418"],Dm={clockTower:"CLOCK TOWER",glassTower:"IT PARK",goodluckCafe:"GOODLUCK",shaniwarWada:"SHANIWAR WADA",mandai:"MANDAI",bridge:"SANGAM BRIDGE",market:"TULSHIBAUG"};class KL{constructor(t){this.canvas=t,this.context=t.getContext("2d"),this.resize()}canvas;context;layer=document.createElement("canvas");ratio=Math.min(window.devicePixelRatio,2);map=null;nav=null;inner=Lm[0]-ml*2;viewRadius=Im[0];expanded=!1;field=new Int16Array(ki);fieldCell=-1;path=new Float32Array(lh*2);pathLength=0;split=0;lockTarget=-1;targetKind=Wn.NONE;targetDistance=0;version=0;routeX=0;routeZ=0;toEnd=new Float32Array(lh);dropIndex=-1;cos=1;sin=0;heading=0;centreX=0;centreZ=0;bus=Fr();jeep=Ua();marks=[];toggle(){this.expanded=!this.expanded,this.resize()}resize(){const t=Lm[Number(this.expanded)];this.inner=t-ml*2,this.viewRadius=Im[Number(this.expanded)],this.canvas.width=this.canvas.height=Math.round(this.inner*this.ratio),this.canvas.style.width=this.canvas.style.height=`${t}px`,this.canvas.classList.toggle("large",this.expanded)}setMap(t){this.map=t,this.marks=[...t.sites.map(({kind:e,rect:n})=>({label:Dm[e],x:(n[0]+n[2])/2,z:(n[1]+n[3])/2})),...t.arches.map(({kind:e,x:n,z:s})=>({label:Dm[e],x:n,z:s}))],this.nav=new Zu(t,wn[J.BIKE].radius),this.fieldCell=-1,this.lockTarget=-1,this.clearRoute(),this.drawLayer(t)}plan(t,e,n){const s=this.map;let r=0,a=0,o=Wn.NONE,c=-1,l=1/0;const h=(_,x,m,v=-1)=>{const M=m===this.targetKind&&_===this.routeX&&x===this.routeZ?-1:(_-n.x)**2+(x-n.z)**2;M>=l||(l=M,r=_,a=x,o=m,c=v)},f=t.players[e],u=(t.mods&Ce.DERBY)!==0;if(f.hasPassenger){let _=Ia;for(let x=0;x<ke;x++){const m=t.passengers[x];m.carrier===e&&(_=m.drop)}for(let x=0;x<s.drops.length;x++)_!==Ia&&_!==x||h(s.drops[x].x,s.drops[x].z,Wn.DROP,x)}else if(u)for(let _=0;_<t.playerCount;_++){const x=t.players[_];x.hasPassenger&&h(x.x,x.z,Wn.RUNNER)}else if(f.vehicleClass===J.AUTO){const _=this.lockTarget>=0?t.players[this.lockTarget]:void 0;_?.hasPassenger?h(_.x,_.z,Wn.RUNNER):this.lockTarget=-1}if(!f.hasPassenger&&(f.vehicleClass===J.BIKE||u&&l===1/0))for(let _=0;_<ke;_++){const x=t.passengers[_];(x.owner===e||x.owner===Yi)&&x.state===Zt.WAITING&&h(x.x,x.z,Wn.PASSENGER)}const d=o;this.dropIndex=c===Ia?-1:c,d===this.targetKind&&(d===Wn.NONE||(d===Wn.RUNNER?Math.hypot(r-this.routeX,a-this.routeZ)<GL:r===this.routeX&&a===this.routeZ))||(this.targetKind=d,this.routeX=r,this.routeZ=a,this.pathLength=0,d!==Wn.NONE&&this.lay(n.x,n.z,r,a),this.split=d===Wn.DROP?0:this.pathLength,this.version++),this.targetDistance=this.remaining(n.x,n.z)}remaining(t,e){let n=1/0,s=0;for(let r=0;r<this.pathLength;r++){const a=Math.hypot(this.path[r*2]-t,this.path[r*2+1]-e);a>=n||(n=a,s=a+this.toEnd[r])}return s}cycleLock(t){for(let e=this.lockTarget+1;e<t.playerCount;e++){const n=t.players[e];if(n.hasPassenger&&n.vehicleClass===J.BIKE){this.lockTarget=e;return}}this.lockTarget=-1}pick(t,e,n,s){if(e<0||t.players[e].vehicleClass!==J.AUTO)return!1;for(let r=0;r<t.playerCount;r++){const a=t.players[r];if(!a.hasPassenger||a.vehicleClass!==J.BIKE)continue;const o=this.screenX(a.x,a.z)+ml-n,c=this.screenY(a.x,a.z)+ml-s;if(!(o*o+c*c>Pm*Pm))return this.lockTarget=this.lockTarget===r?-1:r,!0}return!1}draw(t,e,n,s,r){const a=this.map,o=this.context,c=this.ratio,l=this.inner,h=l/2,f=h/this.viewRadius;this.cos=Math.cos(r),this.sin=Math.sin(r),this.heading=r,this.centreX=n,this.centreZ=s,o.setTransform(c,0,0,c,0,0),o.clearRect(0,0,l,l),o.save(),o.beginPath(),o.arc(h,h,h,0,pa),o.clip(),o.fillStyle="#0d0f13",o.fillRect(0,0,l,l);const u=f/gl,d=this.cos,p=this.sin,_=n+a.half,x=s+a.half;o.setTransform(-u*d*c,-u*p*c,u*p*c,-u*d*c,(h+f*(_*d-x*p))*c,(h+f*(_*p+x*d))*c),o.drawImage(this.layer,0,0),o.setTransform(c,0,0,c,0,0),this.drawRoute(),this.drawCity(t,a),this.drawLabels(a),this.drawBlips(t,e,a),o.restore(),e>=0&&this.drawArrow(h,h,0,-1,10,"#ffffff")}clearRoute(){this.targetKind=Wn.NONE,this.pathLength=this.split=0,this.dropIndex=-1,this.version++}screenX(t,e){const n=this.inner/2/this.viewRadius;return this.inner/2+(-(t-this.centreX)*this.cos+(e-this.centreZ)*this.sin)*n}screenY(t,e){const n=this.inner/2/this.viewRadius;return this.inner/2-((t-this.centreX)*this.sin+(e-this.centreZ)*this.cos)*n}lay(t,e,n,s){const r=this.nav,a=this.field,o=qh(n,s);this.fieldCell!==o&&(this.fieldCell=o,r.field(n,s,a)),this.pathLength=sg(this.map,r,a,t,e,n,s,this.path),this.toEnd[this.pathLength-1]=0;for(let c=this.pathLength-2;c>=0;c--){const l=Math.hypot(this.path[c*2+2]-this.path[c*2],this.path[c*2+3]-this.path[c*2+1]);this.toEnd[c]=this.toEnd[c+1]+l}}drawRoute(){this.pathLength&&this.stroke(this.targetKind)}stroke(t){const e=this.context;e.beginPath();for(let n=0;n<this.pathLength;n++){const s=this.path[n*2],r=this.path[n*2+1];e.lineTo(this.screenX(s,r),this.screenY(s,r))}e.lineJoin=e.lineCap="round",e.lineWidth=12,e.strokeStyle=WL[t],e.stroke(),e.lineWidth=5,e.strokeStyle=VL[t],e.stroke()}dot(t,e,n,s){const r=this.context;r.beginPath(),r.arc(this.screenX(t,e),this.screenY(t,e),n,0,pa),r.fillStyle=s,r.fill()}ring(t,e,n,s){const r=this.context;r.beginPath(),r.arc(this.screenX(t,e),this.screenY(t,e),n,0,pa),r.lineWidth=2.5,r.strokeStyle=s,r.stroke()}drawArrow(t,e,n,s,r,a){const o=this.context,c=r*.7;o.beginPath(),o.moveTo(t+n*r,e+s*r),o.lineTo(t-n*c-s*c,e-s*c+n*c),o.lineTo(t-n*r*.25,e-s*r*.25),o.lineTo(t-n*c+s*c,e-s*c-n*c),o.closePath(),o.fillStyle=a,o.fill(),o.lineWidth=1.5,o.strokeStyle="#000000",o.stroke()}outside(t,e){const n=this.inner/2;return Math.hypot(t-n,e-n)>n-10}drawCity(t,e){const n=this.context;for(let o=0;o<e.signals.length;o++){const c=e.signals[o];this.dot(c.x,c.z,4,XL[dh(t.serverTick,o)])}fc(e,t.serverTick,this.bus)&&(this.dot(this.bus.x,this.bus.z,6,"#ffffff"),this.dot(this.bus.x,this.bus.z,4,"#d50000")),n.font="800 10px system-ui, sans-serif",n.textAlign="center";const{tapris:s,jcb:r,suv:a}=e.street;for(let o=0;o<s.length;o++)n.fillStyle="#ff9d00",n.fillText("☕",this.screenX(s[o].x,s[o].z),this.screenY(s[o].x,s[o].z)+3);t.street&he.JCB&&this.dot(r.x,r.z,5,"#ffc400"),t.street&he.SUV&&this.dot(a.x,a.z,5,"#ffffff"),Jo(e,t.serverTick,this.jeep)&&this.dot(this.jeep.x,this.jeep.z,5,"#ffffff"),t.naka.ticks>0&&(this.dot(t.naka.x,t.naka.z,7,"#d50000"),this.dot(t.naka.x,t.naka.z,3,"#ffffff")),n.lineWidth=3,n.strokeStyle="#000000";for(let o=0;o<this.marks.length;o++){const c=this.marks[o],l=this.screenX(c.x,c.z),h=this.screenY(c.x,c.z);this.outside(l,h)||(n.fillStyle="#ff9f43",n.fillRect(l-3.5,h-3.5,7,7),n.strokeText(c.label,l,h-6),n.fillText(c.label,l,h-6))}}drawLabels(t){const e=this.context;e.font="800 10px system-ui, sans-serif",e.textAlign="center",e.lineWidth=3,e.strokeStyle="#000000",e.fillStyle="#fff6d8";for(let n=0;n<t.landmarks.length;n++){const s=t.landmarks[n],r=this.screenX(s.x,s.z),a=this.screenY(s.x,s.z);this.outside(r,a)||(e.strokeText(s.label,r,a),e.fillText(s.label,r,a))}}drawBlips(t,e,n){const s=this.context,r=e>=0&&t.players[e].vehicleClass===J.AUTO;if(t.overtime&&!(t.mods&Ce.DERBY))for(let l=0;l<t.bosses.length;l++){const h=t.bosses[l];this.dot(h.x,h.z,8,"#ffffff"),this.dot(h.x,h.z,6,"#ff1111")}const a=7+Math.sin(performance.now()*.012)*2.5;for(let l=0;l<ke;l++){const h=t.passengers[l],f=r&&h.kind===si.IT_MANAGER;if(h.state===Zt.CARRIED&&f){const p=t.players[h.carrier];this.dot(p.x,p.z,a,"rgba(255,190,0,0.75)")}if(h.state!==Zt.WAITING)continue;f&&this.dot(h.x,h.z,a,"rgba(255,190,0,0.75)");const u=h.owner===e,d=h.owner===Yi?"#ffd200":Du(h.owner);this.dot(h.x,h.z,u?6.5:4.5,"#ffffff"),this.dot(h.x,h.z,u?4.5:3,d)}for(let l=0;l<t.playerCount;l++){const h=t.players[l];if(r&&l===t.unionTarget&&h.hasPassenger&&this.ring(h.x,h.z,a+4,"#ff2418"),l===e||Math.abs(h.x)>n.half)continue;h.crown&&r&&this.ring(h.x,h.z,a+2,"#ffd700"),h.hasPassenger&&this.dot(h.x,h.z,7,"rgba(255,90,54,0.85)");const f=this.heading-h.rotation,u=h.vehicleClass===J.BIKE;this.drawArrow(this.screenX(h.x,h.z),this.screenY(h.x,h.z),Math.sin(f),-Math.cos(f),u?6:7.5,u?Du(l):"#ffc400")}const o=this.inner/2,c=o-9;for(let l=0;l<n.drops.length;l++){const h=n.drops[l];let f=this.screenX(h.x,h.z)-o,u=this.screenY(h.x,h.z)-o;const d=l===this.dropIndex,p=Math.hypot(f,u);if(p>c){if(!d&&this.dropIndex>=0)continue;f*=c/p,u*=c/p}s.beginPath(),s.arc(o+f,o+u,d?7:4,0,pa),s.lineWidth=d?3:1.5,s.strokeStyle="#3dff7a",s.stroke(),d&&(s.font="900 10px system-ui, sans-serif",s.lineWidth=3,s.strokeStyle="#000000",s.fillStyle="#3dff7a",s.strokeText("DROP",o+f,o+u-10),s.fillText("DROP",o+f,o+u-10))}}drawLayer(t){const e=t.half*2*gl;this.layer.width=this.layer.height=e;const n=this.layer.getContext("2d");n.fillStyle="#0d0f13",n.fillRect(0,0,e,e),n.setTransform(gl,0,0,gl,e/2,e/2),n.strokeStyle="#d9dce4",n.lineWidth=2;for(const[s,r,a,o]of t.roads)n.strokeRect(s,r,a-s,o-r);n.fillStyle="#5b6274";for(const[s,r,a,o]of t.roads)n.fillRect(s,r,a-s,o-r);n.fillStyle="#f2ecd9";for(const[s,r,a,o]of t.medians)n.fillRect(s,r,a-s,o-r);n.fillStyle="#c2c6cf";for(const s of t.pillars)n.beginPath(),n.arc(s.x,s.z,ii,0,pa),n.fill();n.strokeStyle="#ffb347",n.lineWidth=1.6,n.setLineDash([2.5,2]);for(const[s,r,a,o]of t.street.gullies){const c=a-s>o-r;n.beginPath(),n.moveTo(c?s:(s+a)/2,c?(r+o)/2:r),n.lineTo(c?a:(s+a)/2,c?(r+o)/2:o),n.stroke()}if(n.setLineDash([]),t.flyover){const{axis:s,across:r,mid:a,deckHalf:o,ramp:c,halfWidth:l}=t.flyover,h=a-o-c,f=(o+c)*2;n.fillStyle="rgba(200,205,215,0.55)",n.strokeStyle="#111318",n.lineWidth=.6;const u=s==="x",[d,p]=u?[h,r-l]:[r-l,h],[_,x]=u?[f,l*2]:[l*2,f];n.fillRect(d,p,_,x),n.strokeRect(d,p,_,x)}n.fillStyle="#ffd200";for(const s of t.street.ramps)n.fillRect(s.x-1.6,s.z-1.6,3.2,3.2);n.strokeStyle="#3ddc6a",n.fillStyle="rgba(61,220,106,0.25)",n.lineWidth=.8;for(const s of t.drops)n.beginPath(),n.arc(s.x,s.z,Dr,0,pa),n.fill(),n.stroke()}}const qL=[85,110],YL=1.6,ZL=75,jL=1,$L=Rt,JL=10,QL=1.5,Nm=.6,tI=.7,eI=["CHALA PUNE!","1","2","3"];class nI{constructor(t,e){this.sound=t,this.view=e}sound;view;speedo=Z("speedo");value=Z("speed-value");count=Z("countdown");countText=Z("countdown-text");stamp=Z("meter-stamp");shown=0;kmh=-1;phase=-1;stampTimer=0;cooldown=0;fare=-1;near=new Uint8Array(Rt+1);touched=new Uint8Array(Rt+1);bus=Fr();setCruise(t){this.speedo.classList.toggle("locked",t)}countdown(t){const e=t/Nm,n=e<3?3-Math.floor(e):t<3*Nm+tI?0:-1;return n===this.phase||(this.phase=n,this.count.hidden=n<0,n>=0&&(this.count.dataset.phase=String(n),this.countText.textContent=eI[n],this.sound.countdown(n===0))),n}meterDown(){this.sound.meterDown(),this.stamp.hidden=!1,window.clearTimeout(this.stampTimer),this.stampTimer=window.setTimeout(()=>this.stamp.hidden=!0,1100)}rest(){this.sound.screech(0),this.sound.echo(!1),this.view.setBeacon(!1),this.view.framing=!1}reset(){this.rest(),this.countdown(1/0),this.near.fill(0),this.touched.fill(0),this.fare=-1,this.shown=0,this.stamp.hidden=!0}drive(t,e,n,s,r,a,o,c){const l=t.players[e],h=Math.abs(n.speed),f=wn[l.vehicleClass].maxSpeed,u=qL[l.vehicleClass],d=Math.min(u,h/(f*B1)*u);this.shown+=(d-this.shown)*Math.min(1,c*8);const p=Math.round(this.shown);p!==this.kmh&&(this.kmh=p,this.value.textContent=String(p),this.sound.rev(p));const _=h>f*.6?Math.max(0,Math.abs(s)-.6)*2.5:0;this.sound.screech(Math.round(Math.min(1,_)*10)/10),this.sound.echo(this.view.underBridge||n.wading);const{targetKind:x,targetDistance:m}=o,v=x===Wn.PASSENGER||x===Wn.DROP;this.view.framing=v&&m<JL,this.view.setBeacon(v,o.routeX,o.routeZ,x===Wn.DROP,m),this.nearMisses(t,e,n,r,a,c),this.meter(t,e)}nearMisses(t,e,n,s,r,a){this.cooldown=Math.max(0,this.cooldown-a);const o=wn[t.players[e].vehicleClass].radius;for(let h=0;h<t.playerCount;h++){if(h===e||t.players[h].vehicleClass!==J.AUTO)continue;const f=s[h],u=Math.hypot(f.x-n.x,f.z-n.z)-o-wn[J.AUTO].radius;this.shave(h,u,Math.cos(f.rotation-n.rotation)<-.3)}if(!fc(r,t.serverTick,this.bus))return;const c=Math.max(0,Math.abs(n.x-this.bus.x)-this.bus.halfX),l=Math.max(0,Math.abs(n.z-this.bus.z)-this.bus.halfZ);this.shave($L,Math.hypot(c,l)-o,!0)}shave(t,e,n){if(e<YL){n&&this.kmh>ZL&&(this.near[t]=1),e<.15&&(this.touched[t]=1);return}this.near[t]&&!this.touched[t]&&this.cooldown===0&&(this.cooldown=jL,this.sound.windWhoosh(),this.view.punch()),this.near[t]=this.touched[t]=0}meter(t,e){let n=-1;for(let s=0;s<ke;s++){const r=t.passengers[s];r.carrier===e&&(n=Math.floor(r.fare/QL))}n>this.fare&&this.fare>=0&&this.sound.meterTick(),this.fare=n}}const iI=1.5,ql=1/a2,Ar=60,sI=.25,bo=.2,rI=5,_f=Math.PI*2;function Ko(i,t,e){const n=((t-i+Math.PI)%_f+_f)%_f-Math.PI;return i+n*e}const qo=()=>({x:0,z:0,rotation:0,speed:0,knockX:0,knockZ:0,boost:1,boostCooldown:0,turbo:0,slow:0,stun:0,chai:0,flat:0,freeze:0,boosting:!1,loaded:!1,cargo:0,wet:!1,slipX:0,slipZ:0,air:0,draft:0,wading:!1,deck:!1,y:0});class L_{current=qo();previous=qo();ready=!1;replay=qo();spec=wn[J.AUTO];seqs=new Uint32Array(Ar);throttles=new Float32Array(Ar);steers=new Float32Array(Ar);boosts=new Uint8Array(Ar);barricades=Po().barricades;walkers=Po().walkers;naka=Po().naka;walkerCount=0;bosses=Po().bosses;overtime=!1;mods=0;street=0;ebus=0;routeMask=oi;ebusBox=Fr();bus=Fr();baseTick=0;baseSeq=0;selfId=0;latestSeq=0;map=qs[0];apply(t){const e=t.seqNumber%Ar;this.seqs[e]=t.seqNumber,this.throttles[e]=t.throttle,this.steers[e]=t.steer,this.boosts[e]=t.boostPressed?1:0,this.latestSeq=t.seqNumber,this.ready&&(this.previous.x=this.current.x,this.previous.z=this.current.z,this.step(this.current,t.throttle,t.steer,t.boostPressed,t.seqNumber))}reconcile(t,e){const n=Fu(e.vehicleClass,t.mods),s=n!==this.spec;this.spec=n,this.mods=t.mods;const r=this.replay;r.x=e.x,r.z=e.z,r.rotation=e.rotation,r.speed=t.selfSpeed,r.knockX=t.selfKnockX,r.knockZ=t.selfKnockZ,r.boost=t.selfBoost,r.boostCooldown=t.selfBoostCooldown,r.turbo=t.selfTurbo,r.slow=t.selfSlow,r.stun=t.selfStun,r.chai=t.selfChai,r.flat=t.selfFlat,r.freeze=t.selfFreeze,r.boosting=e.boosting,r.loaded=e.hasPassenger,r.cargo=0;for(let f=0;f<t.passengers.length;f++){const u=t.passengers[f];u.carrier===e.id&&(r.cargo=u.kind)}r.wet=t.weather===rn.MONSOON,r.slipX=t.selfSlipX,r.slipZ=t.selfSlipZ,r.air=t.selfAir,r.draft=t.selfDraft,r.deck=e.deck,r.y=e.deck?qu(this.map,e.x,e.z,!0):0,this.street=t.street,this.ebus=t.ebus,this.routeMask=t.selfRoute,this.selfId=e.id;for(let f=0;f<this.barricades.length;f++)Object.assign(this.barricades[f],t.barricades[f]);this.walkerCount=t.walkerCount,Object.assign(this.naka,t.naka);for(let f=0;f<this.walkers.length;f++)Object.assign(this.walkers[f],t.walkers[f]);this.overtime=t.overtime&&!(t.mods&Ce.DERBY);for(let f=0;f<this.bosses.length;f++)Object.assign(this.bosses[f],t.bosses[f]);this.baseTick=t.serverTick,this.baseSeq=t.ackSeq;const a=Math.max(t.ackSeq+1,this.latestSeq-Ar+1);for(let f=a;!e.towed&&f<=this.latestSeq;f++){const u=f%Ar;this.seqs[u]===f&&this.step(r,this.throttles[u],this.steers[u],this.boosts[u]===1,f)}const o=this.current,c=r.x-o.x,l=r.z-o.z,h=Math.sqrt(c*c+l*l);if(!this.ready||s||e.towed||h>rI){Object.assign(o,r),Object.assign(this.previous,r),this.ready=!0;return}h>sI&&(o.x+=c*bo,o.z+=l*bo,this.previous.x+=c*bo,this.previous.z+=l*bo),o.rotation=Ko(o.rotation,r.rotation,bo),o.speed=r.speed,o.knockX=r.knockX,o.knockZ=r.knockZ,o.boost=r.boost,o.boostCooldown=r.boostCooldown,o.turbo=r.turbo,o.slow=r.slow,o.stun=r.stun,o.chai=r.chai,o.flat=r.flat,o.freeze=r.freeze,o.boosting=r.boosting,o.loaded=r.loaded,o.cargo=r.cargo,o.wet=r.wet,o.slipX=r.slipX,o.slipZ=r.slipZ,o.air=r.air,o.draft=r.draft,o.wading=r.wading,o.deck=r.deck,o.y=r.y}step(t,e,n,s,r){const{x:a,z:o}=t;U1(t,this.map),Zo(t,this.spec,e,n,s,ql),O1(t,this.spec,this.map);const c=this.baseTick+(r-this.baseSeq)*(ql/xe);t.deck||this.bounceOffGroundThings(t,a,o,c),jo(t,this.spec.radius,this.map,a,o),rg(t,this.spec.radius,this.map,this.routeMask,a,o),$o(t,this.spec,a,o,ql,this.map.half)}bounceOffGroundThings(t,e,n,s){for(let r=0;r<this.barricades.length;r++){const a=this.barricades[r];a.owner===Ns||ko(a.owner,this.selfId,this.mods)||G1(t,this.spec.radius,a,e,n)}fc(this.map,s,this.bus)&&sh(t,this.spec.radius,this.bus);for(let r=0;r<this.walkerCount;r++){const a=this.walkers[r];as(t,this.spec.radius,a.x,a.z,A1,.5)}if(Y1(t,this.spec.radius,this.map,s,this.street),q1(t,this.spec.radius,this.naka),this.street&he.EBUS&&sh(t,this.spec.radius,X1(this.map,this.ebus,iI,this.ebusBox)),this.overtime)for(let r=0;r<this.bosses.length;r++){const a=this.bosses[r];as(t,this.spec.radius,a.x,a.z,nh,.5)}}}const ir=1/60,Um=30,Om=1.5,Bm=Math.PI*1.5,_l={x:-38,z:58},Eo={x:-22,z:62},Ao={x:-56,z:62},vl=["Step 1/3 · Pick up the commuter at Pune Station. Stay in the ring.","Step 2/3 · Dodge the parked Auto, then throw a Hawai Chappal (E) at the cone.","Step 3/3 · Park in the green Drop Zone by Bund Garden. Follow the arrow."];class aI{constructor(t,e,n){this.view=t,this.controls=e,this.sound=n,Z("tutorial-exit").addEventListener("click",()=>this.exit()),Z("license-done").addEventListener("click",()=>this.exit())}view;controls;sound;active=!1;onExit=()=>{};root=Z("tutorial");stepText=Z("tutorial-step");timerText=Z("tutorial-time");arrow=Z("tutorial-arrow");license=Z("license");map=qs[0];bike=qo();input=Vh();chappal={x:0,z:0,rotation:0,flown:0,live:!1};step=0;left=Um;boarding=0;accumulator=0;shown=-1;threw=!1;start(){this.active=!0,this.reset(),this.view.setMap(this.map),this.view.setSelf(0),this.view.setClass(0,J.BIKE),this.view.setClass(1,J.AUTO),this.root.hidden=!1,document.body.classList.add("tutorial"),this.controls.enabled=!0}exit(){this.active&&(this.active=!1,this.root.hidden=this.license.hidden=!0,document.body.classList.remove("tutorial"),this.controls.enabled=!1,this.controls.reset(),this.view.hideMatch(),this.onExit())}reset(){Object.assign(this.bike,qo(),{x:-30,z:68,rotation:Bm}),this.step=0,this.left=Um,this.boarding=0,this.chappal.live=!1,this.license.hidden=!0,this.say(0)}say(t){Yt(this.stepText,vl[t])}advance(t){if(this.step=t,this.sound.chime(),t<vl.length)return this.say(t);Jb(),this.sound.fanfare(),this.controls.enabled=!1,this.controls.reset(),this.license.hidden=!1,Yt(this.stepText,"Passed! Licence issued.")}simulate(){const{bike:t,input:e,chappal:n}=this,s=wn[J.BIKE];this.controls.read(e);const r=t.x,a=t.z;if(Zo(t,s,e.throttle,e.steer,e.boostPressed,ir),Xh(t,s.radius,_l.x,_l.z,wn[J.AUTO].radius,.5),jo(t,s.radius,this.map,r,a),$o(t,s,r,a,ir),e.chappalPressed&&!this.threw&&!n.live&&(n.live=!0,n.x=t.x,n.z=t.z,n.rotation=t.rotation,n.flown=0,this.sound.whoosh()),this.threw=e.chappalPressed,n.live){n.x+=Math.sin(n.rotation)*Nl*ir,n.z+=Math.cos(n.rotation)*Nl*ir,n.flown+=Nl*ir;const o=(n.x-Eo.x)**2+(n.z-Eo.z)**2<4;o&&this.sound.slap(),(o||n.flown>If)&&(n.live=!1),o&&this.step===1&&this.advance(2)}if(this.step===0){const o=Math.hypot(t.x-Ao.x,t.z-Ao.z)<=Ql;this.boarding=o?this.boarding+ir:0,this.boarding>=Om&&(t.loaded=!0,this.advance(1))}else if(this.step===2){const o=this.map.drops[1];Math.hypot(t.x-o.x,t.z-o.z)<=Dr&&Math.abs(t.speed)<2&&(t.loaded=!1,this.advance(3))}}frame(t,e){if(this.step<vl.length){for(this.accumulator=Math.min(this.accumulator+e,.1);this.accumulator>=ir;)this.accumulator-=ir,this.simulate();this.left-=e,this.left<=0&&(this.reset(),Yt(this.stepText,"Time up! The RTO lets you try again. "+vl[0]))}const n=Math.max(0,Math.ceil(this.left));n!==this.shown&&(this.shown=n,Yt(this.timerText,`⏱️ ${n}s`));const{bike:s,view:r,chappal:a,map:o}=this;r.setVehicle(0,s.x,s.z,s.rotation,!1,!1,t,e,s.y,s.y),r.setVehicle(1,_l.x,_l.z,Bm,!0,!1,t,e);const c=s.loaded;r.setPassenger(0,c?Zt.CARRIED:this.step===0?Zt.WAITING:Zt.HIDDEN,si.COMMUTER,Ao.x,Ao.z,s.x,s.z,s.rotation,r.leanOf(0),this.boarding/Om,t,e),r.setChappal(0,a.live,a.x,a.z,t),r.props.setTarget(this.step<=1,Eo.x,Eo.z),r.chase(s.x,s.z,s.rotation,e);const l=o.drops[1],h=this.step===0?Ao:this.step===1?Eo:l,f=Math.atan2(h.x-s.x,h.z-s.z)-s.rotation;this.arrow.style.transform=`rotate(${-f}rad)`}}const zm={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"boost",KeyE:"chappal",KeyF:"chappal",ShiftLeft:"descend",ShiftRight:"descend",KeyQ:"naka"},Fm=2,oI=8,km=4,cI=28,lI=.85,hI=.4,fI={Digit1:1,Digit2:2,Digit3:3,Digit4:4,Digit5:5,Digit6:6,Numpad1:1,Numpad2:2,Numpad3:3,Numpad4:4,Numpad5:5,Numpad6:6},Hm=()=>({forward:!1,back:!1,left:!1,right:!1,boost:!1,chappal:!1,descend:!1,naka:!1});class uI{enabled=!1;onBoostPress=()=>{};meter=1;pace=0;onCruise=()=>{};cruise=0;steer=0;slideBoost=!1;joyBoost=!1;resting=!1;hornTap=0;slideSpot;stick;keys=Hm();touch=Hm();joyThrottle=0;joySteer=0;throwQueued=!1;tauntQueued=0;nakaQueued=!1;pads=0;padThrottle=0;padSteer=0;padBoost=!1;padChappal=!1;locked=!1;tilting=!1;tiltSteer=0;onTilt=t=>{const e=screen.orientation?.angle??0,n=e===90?t.beta??0:e===270?-(t.beta??0):t.gamma??0,s=Math.max(0,Math.abs(n)-km);this.tiltSteer=Math.sign(n)*Math.min(1,s/(cI-km))};async setTilt(t){if(this.tiltSteer=0,t===this.tilting)return!0;if(this.tilting=t,!t)return window.removeEventListener("deviceorientation",this.onTilt),!0;const e=window.DeviceOrientationEvent;try{if(!e||e.requestPermission&&await e.requestPermission()!=="granted")return this.tilting=!1,!1}catch{return this.tilting=!1,!1}return window.addEventListener("deviceorientation",this.onTilt),!0}taunt(t){this.enabled&&(this.tauntQueued=t)}naka(){this.enabled&&(this.nakaQueued=!0)}toggleCruise(){if(this.cruise)return this.setCruise(0);this.enabled&&this.setCruise(this.pace<.2?.5:Math.min(1,this.pace))}setCruise(t){t!==this.cruise&&(this.cruise=t,this.onCruise(t>0))}constructor(t){window.addEventListener("gamepadconnected",()=>this.pads++),window.addEventListener("gamepaddisconnected",()=>this.pads--),window.addEventListener("keydown",n=>this.onKey(n,!0)),window.addEventListener("keyup",n=>this.onKey(n,!1)),window.addEventListener("blur",()=>this.reset()),window.addEventListener("mousedown",n=>{this.enabled&&n.button===Fm&&this.press(this.keys,"chappal")}),window.addEventListener("mouseup",n=>{n.button===Fm&&(this.keys.chappal=!1)}),window.addEventListener("contextmenu",n=>{this.enabled&&n.preventDefault()});for(const n of t.querySelectorAll("[data-action]")){const s=n.dataset.action,r=()=>this.touch[s]=!1;n.addEventListener("pointerdown",a=>{n.setPointerCapture(a.pointerId),this.press(this.touch,s)}),n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("lostpointercapture",r),n.addEventListener("contextmenu",a=>a.preventDefault())}this.stick=t.querySelector("#joystick"),this.stick&&this.bindJoystick(this.stick),this.slideSpot=t.querySelector("#boost-slide");const e=t.querySelector('[data-action="forward"]');e&&this.slideSpot&&this.bindSlideBoost(e,this.slideSpot)}bindSlideBoost(t,e){let n=-1,s=0;const r=o=>{o&&!this.slideBoost&&this.onBoostPress(),this.slideBoost=o,e.classList.toggle("active",o)};t.addEventListener("pointerdown",o=>{this.enabled&&(n=o.pointerId,s=e.getBoundingClientRect().bottom-oI)}),t.addEventListener("pointermove",o=>{o.pointerId===n&&r(this.enabled&&o.clientY<=s)});const a=()=>{n=-1,r(!1)};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a)}reset(){for(const t of Object.values(zm))this.keys[t]=this.touch[t]=!1;this.joyThrottle=this.joySteer=0,this.throwQueued=!1,this.tauntQueued=0,this.nakaQueued=!1,this.slideBoost=this.joyBoost=this.resting=!1,this.stick?.classList.remove("boosting"),this.slideSpot?.classList.remove("active"),this.setCruise(0),this.hornTap=0,this.steer=0,this.meter=1}get lift(){const{keys:t,touch:e}=this,n=t.descend||t.chappal||e.chappal;return Number(t.boost||e.boost)-Number(n)}read(t){const{keys:e,touch:n}=this;this.readPad();const s=Number(e.forward||n.forward)-Number(e.back||n.back),r=Number(e.right||n.right)-Number(e.left||n.left),a=Math.max(-1,Math.min(1,s+this.joyThrottle+this.padThrottle));(e.back||n.back||a<-.2)&&this.setCruise(0),t.throttle=this.cruise?Math.max(a,this.cruise):a,this.steer=fM(this.steer,Math.max(-1,Math.min(1,r+this.joySteer+this.padSteer+this.tiltSteer))),t.steer=this.steer,this.meter<=.01?this.resting=!0:this.meter>=hI&&(this.resting=!1);const o=(this.slideBoost||this.joyBoost)&&!this.resting;t.boostPressed=e.boost||n.boost||this.padBoost||o,this.hornTap>0&&(t.boostPressed=--this.hornTap===0),t.chappalPressed=e.chappal||n.chappal||this.padChappal||this.throwQueued,this.throwQueued=!1,t.taunt=this.tauntQueued,this.tauntQueued=0,t.nakaPressed=e.naka||n.naka||this.nakaQueued,this.nakaQueued=!1,this.locked&&(t.throttle=0,t.boostPressed=!1)}readPad(){const t=this.padBoost,e=this.padChappal;if(this.padThrottle=this.padSteer=0,this.padBoost=this.padChappal=!1,!this.pads||!this.enabled)return;const n=navigator.getGamepads();for(let s=0;s<n.length;s++){const r=n[s];if(!r)continue;const a=r.axes[0]??0;this.padSteer=Math.abs(a)<.15?0:a,this.padThrottle=(r.buttons[7]?.value??0)-(r.buttons[6]?.value??0),this.padBoost=r.buttons[0]?.pressed??!1,this.padChappal=r.buttons[1]?.pressed??!1;break}this.padBoost&&!t&&this.onBoostPress(),this.padChappal&&!e&&(this.throwQueued=!0)}bindJoystick(t){const e=t.firstElementChild;let n=-1;const s=a=>{if(a.pointerId!==n)return;const o=t.getBoundingClientRect(),c=o.width/2;let l=(a.clientX-o.left-c)/c,h=(a.clientY-o.top-c)/c;const f=Math.hypot(l,h);f>1&&(l/=f,h/=f),this.joySteer=Math.abs(l)<.15?0:l,this.joyThrottle=Math.abs(h)<.15?0:-h;const u=-h>lI;u&&!this.joyBoost&&this.onBoostPress(),this.joyBoost=u,t.classList.toggle("boosting",u),e.style.transform=`translate(${l*c*.6}px, ${h*c*.6}px)`},r=a=>{a.pointerId===n&&(n=-1,this.joyThrottle=this.joySteer=0,this.joyBoost=!1,t.classList.remove("boosting"),e.style.transform="")};t.addEventListener("pointerdown",a=>{n=a.pointerId,t.setPointerCapture(n),s(a)}),t.addEventListener("pointermove",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),t.addEventListener("contextmenu",a=>a.preventDefault())}onKey(t,e){const n=fI[t.code];n&&e&&!t.repeat&&this.taunt(n),t.code==="KeyC"&&e&&!t.repeat&&!t.ctrlKey&&!t.metaKey&&this.toggleCruise();const s=zm[t.code];!s||!this.enabled||(t.preventDefault(),e?this.press(this.keys,s):this.keys[s]=!1)}press(t,e){const n=this.keys.boost||this.touch.boost;e==="chappal"&&!t.chappal&&(this.throwQueued=!0),e==="naka"&&(this.nakaQueued=!0),t[e]=!0,e==="boost"&&(this.slideBoost||this.joyBoost)&&(this.hornTap=2),e==="boost"&&!n&&this.onBoostPress()}}class dI{onQueue=()=>{};root=Z("drone");ticker=Z("ticker");join=[...Z("drone").querySelectorAll(".join button")];pedals=[Z("touch").querySelector('[data-action="boost"]'),Z("chappal-button")];labels=this.pedals.map(t=>t.textContent);constructor(){for(const t of this.join)t.addEventListener("click",()=>{for(const e of this.join)e.setAttribute("aria-pressed",String(e===t));t.blur(),this.onQueue(Number(t.dataset.faction))})}show(){this.root.hidden=!1,document.body.classList.add("spectating"),this.pedals[0].textContent="▲ UP",this.pedals[1].textContent="▼ DOWN"}hide(){if(!this.root.hidden){this.root.hidden=!0,document.body.classList.remove("spectating");for(const t of this.join)t.setAttribute("aria-pressed","false");this.pedals.forEach((t,e)=>t.textContent=this.labels[e])}}update(t,e){const[n,s]=t.teamScores;let r=0;for(let a=0;a<t.playerCount;a++)t.players[a].hasPassenger&&r++;Yt(this.ticker,`BREAKING: Lafda on ${e} • Bike Taxi ${s} – ${n} Auto Rickshaw • ${r} passenger${r===1?"":"s"} on the run • `+(t.overtime?"OVERTIME! Boss Autos sighted • ":"")+"Traffic Police urge everyone to honk less.")}}const xa=96,Ml=.8,ma=64,Sl=.35,pI=14,xI=14,wo=3,bl=.55,To=4,El=1.6,mI=[...U2,"PHATAAK! CHAPPAL HIT!","CHAPPAL STUN!","PHATAAK!","5-STAR RIDER! +2","UNION GHERAO! +2","₹500 CHALLAN!","Kuthla Ghai Ahe?!","VADA PAV SHIELD!","हवा काढली! FLAT TYRE!","JALDI CHAL BHAU!","ARRE BAGHUN CHALAV!","FULL KAT! SPICY HIT!","TOWED TO CHOWKI!"],ui={CATCH:2,STUN:3,BONK:4,STREAK:5,GHERAO:6,CHALLAN:7,HONKED:8,SHIELD:9,FLAT:10,RUSH:11,BUMPED:12,SPICY:13,TOWED:14},ya=new Jt,gI=new N;class vf{constructor(t=1184276,e=1,n=.6,s=.6){this.size=e,this.height=n;const r=new Ke({color:t,transparent:!0,opacity:s,depthWrite:!1});this.mesh=new pc(new t0(.3,0),r,xa),this.mesh.frustumCulled=!1,this.clear()}size;height;mesh;x=new Float32Array(xa);z=new Float32Array(xa);age=new Float32Array(xa).fill(Ml);next=0;emit(t,e){const n=this.next;this.x[n]=t+(Math.random()-.5)*.3,this.z[n]=e+(Math.random()-.5)*.3,this.age[n]=0,this.next=(n+1)%xa}update(t){let e=!1;for(let n=0;n<xa;n++){const s=Math.min(Ml,this.age[n]+t);this.age[n]=s;const r=s/Ml,a=r<1?(.5+r*2)*(1-r*r)*this.size:0;r<1&&(e=!0),ya.makeScale(a,a,a).setPosition(this.x[n],this.height+r*1.2*this.size,this.z[n]),this.mesh.setMatrixAt(n,ya)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=e}clear(){this.age.fill(Ml),this.update(0)}}class _I{mesh;position=new Float32Array(ma*3);velocity=new Float32Array(ma*3);age=new Float32Array(ma).fill(Sl);next=0;constructor(){const t=new Ke({color:new ft(16756768).multiplyScalar(2.5)});this.mesh=new pc(new me(.07,.07,.22),t,ma),this.mesh.frustumCulled=!1,this.clear()}burst(t,e,n){for(let s=0;s<pI;s++){const r=this.next;this.next=(r+1)%ma;const a=Math.random()*Math.PI*2,o=3+Math.random()*6;this.position[r*3]=t,this.position[r*3+1]=e,this.position[r*3+2]=n,this.velocity[r*3]=Math.cos(a)*o,this.velocity[r*3+1]=1.5+Math.random()*4,this.velocity[r*3+2]=Math.sin(a)*o,this.age[r]=0}}update(t){let e=!1;for(let n=0;n<ma;n++){const s=Math.min(Sl,this.age[n]+t);this.age[n]=s;const r=1-s/Sl;r>0&&(e=!0),this.velocity[n*3+1]-=xI*t;for(let a=0;a<3;a++)this.position[n*3+a]+=this.velocity[n*3+a]*t;ya.makeRotationY(Math.atan2(this.velocity[n*3],this.velocity[n*3+2])),ya.scale(gI.setScalar(r)),ya.setPosition(this.position[n*3],Math.max(.05,this.position[n*3+1]),this.position[n*3+2]),this.mesh.setMatrixAt(n,ya)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=e}clear(){this.age.fill(Sl),this.update(0)}}class vI{sprites;textures=mI.map(cL);age=new Float32Array(To).fill(El);baseY=4.2;next=0;constructor(){this.sprites=Array.from({length:To},()=>{const t=new Wr({map:this.textures[0],depthTest:!1}),e=new ic(t);return e.visible=!1,e.renderOrder=1,e})}show(t,e,n){const s=this.next,r=this.sprites[s];r.material.map=this.textures[n%this.textures.length],r.position.set(t,this.baseY,e),this.age[s]=0,this.next=(s+1)%To}update(t){for(let e=0;e<To;e++){const n=this.sprites[e],s=Math.min(El,this.age[e]+t);this.age[e]=s;const r=s/El;n.visible=r<1;const a=Math.min(1,s*6)*(1+Math.sin(Math.min(1,s*4)*Math.PI)*.25);n.scale.set(5.6*a,2.8*a,1),n.position.y=this.baseY+r*1.5,n.material.opacity=r<.7?1:(1-r)/.3}}clear(){this.age.fill(El);for(let t=0;t<To;t++)this.sprites[t].visible=!1}}class MI{root=new zs;popups=new vI;smoke=new vf;spray=new vf(15398655);tyreDust=new vf(10130829,.45,.15,.4);sparks=new _I;rings;ringAge=new Float32Array(wo).fill(bl);nextRing=0;constructor(){const t=new gd(.85,1,48).rotateX(-Math.PI/2);this.rings=Array.from({length:wo},()=>{const e=new Ke({color:7320831,transparent:!0,depthWrite:!1,side:pi,forceSinglePass:!0}),n=new He(t,e);return n.visible=!1,n}),this.root.add(this.smoke.mesh,this.spray.mesh,this.tyreDust.mesh,this.sparks.mesh,...this.rings,...this.popups.sprites)}spark(t,e,n){this.sparks.burst(t,e,n)}drift(t,e){this.tyreDust.emit(t,e)}popup(t,e,n){this.popups.show(t,e,n)}puff(t,e){this.smoke.emit(t,e)}splash(t,e){this.spray.emit(t,e)}shockwave(t,e){const n=this.nextRing;this.rings[n].position.set(t,.4,e),this.ringAge[n]=0,this.nextRing=(n+1)%wo}update(t){this.popups.update(t),this.smoke.update(t),this.spray.update(t),this.tyreDust.update(t),this.sparks.update(t);for(let e=0;e<wo;e++){const n=this.rings[e],s=Math.min(bl,this.ringAge[e]+t);this.ringAge[e]=s;const r=s/bl;n.visible=r<1;const a=1+(Pf-1)*r;n.scale.set(a,1,a),n.material.opacity=1-r}}clear(){this.popups.clear(),this.smoke.clear(),this.spray.clear(),this.tyreDust.clear(),this.sparks.clear(),this.ringAge.fill(bl);for(let t=0;t<wo;t++)this.rings[t].visible=!1}}const Gm="taxi_lafda_rules_seen";class SI{onToggle=()=>{};root=Z("rules");constructor(){Z("rules-close").addEventListener("click",()=>this.close()),Z("rules-open").addEventListener("click",()=>this.open())}get isOpen(){return!this.root.hidden}showOnce(){ti(Gm)!=="1"&&this.open()}open(){this.root.hidden=!1,Z("rules-close").focus(),this.onToggle(!0)}close(){this.root.hidden||(this.root.hidden=!0,Pn(Gm,"1"),this.onToggle(!1))}}const bI=1.5,Mf=(i,t)=>{const e=i-t&255;return e>0&&e<128};class I_{started=!1;lastSeq=0;knock=0;whistling=0;chappalOwners=new Uint8Array(Br).fill(Fi);taunts=new Uint8Array(Rt);observe(t,e){let n=0;for(let a=0;a<t.playerCount;a++){const o=t.players[a];o.whistling&&(n|=1<<a),this.started&&o.whistling&&!(this.whistling&1<<a)&&e.whistle(a),this.started&&o.taunt&&o.taunt!==this.taunts[a]&&e.taunt(a,o.taunt),this.taunts[a]=o.taunt}for(let a=0;a<Br;a++){const{owner:o}=t.chappals[a];this.started&&o!==Fi&&o!==this.chappalOwners[a]&&e.thrown(o),this.chappalOwners[a]=o}let s=this.lastSeq;for(let a=0;a<Pa;a++){const o=t.events[a];if(o.kind!==z.NONE){if(!this.started){(s===this.lastSeq||Mf(o.seq,s))&&(s=o.seq);continue}Mf(o.seq,this.lastSeq)&&(Mf(o.seq,s)&&(s=o.seq),e.moment(o))}}this.lastSeq=s;const r=Math.hypot(t.selfKnockX,t.selfKnockZ);this.started&&r-this.knock>bI&&e.impact(r-this.knock),this.knock=r,this.whistling=n,this.started=!0}}const wr=32,Sf=xe*1e3,EI=500,AI=4;class P_{ring=Array.from({length:wr},Po);head=0;count=0;clockOffset=0;from=this.ring[0];to=this.ring[0];alpha=0;get writeSlot(){return this.ring[this.head]}get latest(){return this.count?this.ring[(this.head+wr-1)%wr]:null}commit(t){const e=t-this.writeSlot.serverTick*Sf;!this.count||Math.abs(e-this.clockOffset)>EI?this.clockOffset=e:this.clockOffset+=(e-this.clockOffset)*.05,this.head=(this.head+1)%wr,this.count=Math.min(this.count+1,wr-1)}pin(t){const e=this.latest;e&&(this.clockOffset=t-e.serverTick*Sf)}sample(t){if(!this.count)return!1;const e=(t-this.clockOffset-M1)/Sf;let n=this.latest,s=n;for(let a=1;a<=this.count&&(s=this.ring[(this.head+wr-a)%wr],!(s.serverTick<=e));a++)n=s;this.from=s,this.to=n;const r=n.serverTick-s.serverTick;return this.alpha=r>0?Math.max(0,Math.min(1,(e-s.serverTick)/r)):1,!0}pose(t,e){const n=this.from.players[t],s=this.to.players[t],a=Math.abs(s.x-n.x)+Math.abs(s.z-n.z)>AI?1:this.alpha;e.x=n.x+(s.x-n.x)*a,e.z=n.z+(s.z-n.z)*a,e.rotation=Ko(n.rotation,s.rotation,a)}}const wI=256;class TI{constructor(t){this.socket=t}socket;ready=!1;view=new DataView(new ArrayBuffer(C1));send(t){!this.ready||this.socket.readyState!==WebSocket.OPEN||this.socket.bufferedAmount>wI||(Mv(this.view,t),this.socket.send(this.view))}}const _e=ys;(function(i,t){const e=ys,n=i();for(;;)try{if(parseInt(e(484))/1+parseInt(e(493))/2*(-parseInt(e(533))/3)+parseInt(e(510))/4*(-parseInt(e(497))/5)+-parseInt(e(502))/6*(parseInt(e(509))/7)+parseInt(e(537))/8+parseInt(e(501))/9*(-parseInt(e(517))/10)+parseInt(e(495))/11===t)break;n.push(n.shift())}catch{n.push(n.shift())}})(Bh,240753);function ys(i,t){i=i-480;const e=Bh();let n=e[i];if(ys.ftdQrH===void 0){var s=function(c){const l="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let h="",f="";for(let u=0,d,p,_=0;p=c.charAt(_++);~p&&(d=u%4?d*64+p:p,u++%4)?h+=String.fromCharCode(255&d>>(-2*u&6)):0)p=l.indexOf(p);for(let u=0,d=h.length;u<d;u++)f+="%"+("00"+h.charCodeAt(u).toString(16)).slice(-2);return decodeURIComponent(f)};ys.IUJJKq=s,ys.zSlPqK={},ys.ftdQrH=!0}const r=e[0],a=i+r,o=ys.zSlPqK[a];return o?n=o:(n=ys.IUJJKq(n),ys.zSlPqK[a]=n),n}const yI={[Cr[_e(535)]]:_e(522),[Cr[_e(544)]]:_e(542),[Cr[_e(518)]]:_e(538),[Cr[_e(543)]]:_e(531),[Cr[_e(499)]]:_e(523),[Cr[_e(528)]]:_e(505)};function Bh(){const i=["qKfex1jfuvvfu1q","B25tCgvJDgf0Aw5N","mZe3nZzYAMHMvg0","vgHHDcbYB29TigLZigz1BgWU","zgf0yq","zMfPBa","u2vYDMvYigvYCM9YlG","tM8GCM9VBsb3AxrOihrOyxqGy29Kzs4","u0vsvKvsx0zvteW","uK9ptv9ot1rFrK9vtKq","yNL0zuXLBMD0Aa","CMvTyxrJAa","C2v0v2vHDgHLCG","C2vUza","B25VCgvU","mtCWmZaXB2zRyuTx","B25kB2LUzwq","CMvJzwL2zq","Ahr0Chm6","q29UBMvJDgLVBIbSB3n0lG","D3jPDgvtBg90","yNvMzMvY","q291BgqGBM90ihjLywnOihrOzsbNyw1LihnLCNzLCI4","ChjVDg9JB2W","mJrgywHJv0i","v09sterFu05bufnit1q","mta3nZi3odrPAK5Ys2e","D3nZoG","mtC2nuPIrxDyyq","yxjYyxLIDwzMzxi","veLnrurFt1vu","D3m6","mtG2mdG0EMrLDNvn","nZaYu0vkvhHX","B25tBMfWC2HVDa","C29JA2v0","vgHHDcbZCxvHzcbPCYbMDwXSigLUihrOAxmGCM9VBs4GsM9PBIb0AguGB3rOzxiGB25Liq","B25sB3n0zxi","y2XVC2u","CxvLDwu","mty5nJfgzgnjt2G","mtuYne1xBwn5wG","AgfUzgXLCNm","CMvHzhLtDgf0zq","t1bftG","C3DPDgnOrMfJDgLVBG","B25JBg9Zzq","B25oB3rPy2u","mtKWu1P5rKTv","uK9ptv9gvuXm","Ag9ZDa","l3DZ","B25TzxnZywDL","vgHLihnLCNzLCIbYzwPLy3rLzcb0AguGCMvXDwvZDc4","rgLZy29UBMvJDgvKigzVCIbIzwLUzYbZAwXLBNqGDg9VigXVBMCU","Aw5WDxq","BM93","y29TBwL0","CMvHzhK","rKfdveLptL9gvuXm","y2XVC2vK","yMLUyxj5vhLWzq","vgHLihnLCNzLCIbPCYbMDwXSlIbuCNKGywDHAw4GC29VBI4","z2v0vwLUDdG","mJu1mdLky1jkzKe","B25dBg9Zzwq"];return Bh=function(){return i},Bh()}function CI(){const i=_e;return(location[i(492)]===i(487)?i(496):i(500))+"//"+location[i(519)]+i(520)}class RI{constructor(t,e,n){const s=_e;this[s(490)]=e,this[s(511)]=n,this[s(504)]=new WebSocket(CI()),this[s(524)]=new TI(this[s(504)]),this[s(504)][s(530)]=s(498),this[s(504)][s(483)]=()=>this[s(504)][s(482)](Uv(t)),this[s(504)][s(521)]=r=>this[s(486)](r[s(539)]),this[s(504)][s(515)]=()=>this[s(540)](this[s(524)][s(527)]?s(488):s(491))}[_e(490)];[_e(511)];[_e(524)];[_e(504)];[_e(529)]=!1;[_e(514)](t,e){const n=_e;this[n(524)][n(527)]&&this[n(504)][n(512)]===WebSocket[n(513)]&&this[n(504)][n(482)](Lv(t,e))}[_e(480)](){const t=_e;this[t(524)][t(527)]&&this[t(504)][t(512)]===WebSocket[t(513)]&&this[t(504)][t(482)](Cv())}[_e(481)](t){const e=_e;this[e(524)][e(527)]&&this[e(504)][e(512)]===WebSocket[e(513)]&&this[e(504)][e(482)](Rv(t))}[_e(508)](t,e){const n=_e;this[n(524)][n(527)]&&this[n(504)][n(512)]===WebSocket[n(513)]&&this[n(504)][n(482)](yv(t,e))}[_e(507)](){const t=_e;this[t(529)]=!0,this[t(524)][t(527)]=!1,this[t(504)][t(507)]()}[_e(540)](t){const e=_e;this[e(529)]||(this[e(507)](),this[e(511)][e(534)](t))}[_e(486)](t){const e=_e;if(this[e(529)])return;const n=new DataView(t);if(n[e(545)]&&n[e(532)](0)===gi[e(494)]){if(!Sv(n,this[e(490)][e(489)]))return;this[e(490)][e(526)](performance[e(525)]()),this[e(511)][e(503)]();return}const s=Ov(n);if(s){this[e(524)][e(527)]=!0,this[e(511)][e(485)](s);return}const r=Tv(n);if(r){this[e(524)][e(527)]=!0,this[e(511)][e(536)](r);return}const a=wv(n);if(a)return this[e(511)][e(506)](a);const o=Bv(n);if(o===null)return;const c=yI[o]??e(541);o===Cr[e(528)]&&this[e(524)][e(527)]?this[e(511)][e(516)](c):this[e(540)](c)}}function LI(i,t){if("serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0)return;let n=null;window.addEventListener("beforeinstallprompt",s=>{s.preventDefault(),n=s,i.hidden=!1}),window.addEventListener("appinstalled",()=>i.hidden=!0),/iPhone|iPad|iPod/.test(navigator.userAgent)&&(i.hidden=!1),i.addEventListener("click",()=>{if(!n)return t('In Safari, tap Share, then "Add to Home Screen".');n.prompt(),n=null,i.hidden=!0})}async function II(i){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{i("Full screen is not available here. Add the game to your Home Screen instead.")}}async function PI(i){const t=screen.orientation;try{const e=t.type.startsWith("portrait")?"landscape":"portrait";document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),await t.lock(e)}catch{i("This browser cannot rotate the screen. Turn your phone instead.")}}function DI(i){for(const t of document.querySelectorAll("[data-screen]"))t.addEventListener("click",()=>{t.blur(),t.dataset.screen==="full"?II(i):PI(i)})}const Yl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class eo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){}dispose(){}}const NI=new vd(-1,1,1,-1,0,1);class UI extends je{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const OI=new UI;class wd{constructor(t){this._mesh=new He(OI,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,NI)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class D_ extends eo{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Kn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ka.clone(t.uniforms),this.material=new Kn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wd(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vm extends eo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class BI extends eo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class zI{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new D_(Yl),this.copyPass.material.blending=Ur,this.timer=new aw}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vm!==void 0&&(a instanceof Vm?n=!0:a instanceof BI&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Al={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class FI extends eo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ka.clone(Al.uniforms),this.material=new n_({name:Al.name,uniforms:this.uniforms,vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader}),this._fsQuad=new wd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ed?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===id?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kI extends eo{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ft}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}class a0 extends He{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=e.color!==void 0?new ft(e.color):new ft(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||a0.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Cs,f=new N,u=new N,d=new N,p=new Jt,_=new N(0,0,-1),x=new Ue,m=new N,v=new N,E=new Ue,M=new Jt,A=new Fn(r,a,{samples:l,type:Bn}),b=new Kn({name:c.name!==void 0?c.name:"unspecified",uniforms:Ka.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(g,S,C){const y=this.getReflectionCamera(C);if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(C.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(u,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(u),p.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),v.subVectors(u,_),v.reflect(f).negate(),v.add(u),y.position.copy(m),y.up.set(0,1,0),y.up.applyMatrix4(p),y.up.reflect(f),y.lookAt(v),y.far=C.far,y.updateMatrixWorld(),y.projectionMatrix.copy(C.projectionMatrix),y.projectionMatrix.elements[8]*=-1,y.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(y.projectionMatrix),M.multiply(y.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(y.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const U=y.projectionMatrix;y.isOrthographicCamera?(E.x=(Math.sign(x.x)+U.elements[8])/U.elements[0],E.y=(Math.sign(x.y)+U.elements[9])/U.elements[5],E.z=-C.far,E.w=1):(E.x=(Math.sign(x.x)+U.elements[8])/U.elements[0],E.y=(Math.sign(x.y)+U.elements[9])/U.elements[5],E.z=-1,E.w=(1+U.elements[10])/U.elements[14]),x.multiplyScalar(2/x.dot(E)),U.elements[2]=x.x,U.elements[6]=x.y,y.isOrthographicCamera?(U.elements[10]=x.z-o,U.elements[14]=x.w-1):(U.elements[10]=x.z+1-o,U.elements[14]=x.w),n.visible=!1;const D=g.getRenderTarget(),k=g.xr.enabled,H=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(A),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(S,y),g.xr.enabled=k,g.shadowMap.autoUpdate=H,g.setRenderTarget(D);const X=C.viewport;X!==void 0&&g.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let S=this._reflectionCameras.get(g);return S===void 0&&(S=g.clone(),this._reflectionCameras.set(g,S)),S}}}a0.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const HI={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Za extends eo{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(r,a,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Fn(r,a,{type:Bn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Fn(r,a,{type:Bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=HI;this.highPassUniforms=Ka.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ka.clone(Yl.uniforms),this.blendMaterial=new Kn({uniforms:this.copyUniforms,vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new Ke,this._fsQuad=new wd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Za.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Za.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],c=a+1<t?e[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Kn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Kn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Za.BlurDirectionX=new Ot(1,0);Za.BlurDirectionY=new Ot(0,1);const ga=3,bf=2,Ef=2,GI=3,wl=3,VI=4,WI=3,Qn=new Jt,$n=new Jt,yo=new Jt,Nu=new N,Zl=new N,XI=new N(1,1,1),sr=new N,rr=new N,Af=new N,KI=new N(0,0,1),qI=new N(1,0,0),Fo=new $i,N_=new _i,YI=new ft(16722463).multiplyScalar(2.4),ZI=new ft(6950157),jI=new ft(16753152).multiplyScalar(3),$I=new ft(7029248),JI=[{x:.76,y:1.12,z:-1.28},{x:.2,y:.86,z:-.98}],QI=new ft(16716049),tP=new ft(2776063),eP=new ft(2230292),nP=new ft(16777215),iP=[{hipY:.95,hipZ:.15,lean:.12,gripX:.33,gripY:1.36,gripZ:.6},{hipY:.9,hipZ:-.18,lean:.5,gripX:.34,gripY:1.11,gripZ:.4}],sP=[[.45,.45,-1.22],[0,.47,-.99]];function rP(){const i=new i_({vertexColors:!0,clearcoat:1,clearcoatRoughness:.08,transparent:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surface;
varying vec4 vSurface;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurface = surface;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSurface;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vSurface.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurface.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= vSurface.z;
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vSurface.w;`)},i.customProgramCacheKey=()=>"fleet",i}class aP{mesh;vehicles=[];bosses=[];people=[];walkers=[];torsos=Array.from({length:Rt},()=>new Jt);shapes;ids;constructor(){const t=QR(),e=[];for(const c of Object.values(t))Array.isArray(c)?e.push(...c):e.push(c);const n=e.reduce((c,l)=>c+l.getAttribute("position").count,0),s=Rt*(8+Ef+ga+bf)+Da*(3+ga)+ke*6+Ho*2;this.mesh=new jg(s,n,0,rP()),this.mesh.sortObjects=!1,this.mesh.perObjectFrustumCulled=!1,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.renderOrder=-1;const r=c=>{const l=this.mesh.addGeometry(c);return c.dispose(),l};this.ids={autos:t.autos.map(r),bikes:t.bikes.map(r),autoGlass:r(t.autoGlass),bikeGlass:r(t.bikeGlass),autoWheel:r(t.autoWheel),bikeWheel:r(t.bikeWheel),lamp:r(t.lamp),siren:r(t.siren),autoFlame:r(t.autoFlame),bikeFlame:r(t.bikeFlame),torsos:t.torsos.map(r),arms:t.arms.map(r),helmets:t.helmets.map(r),heads:t.heads.map(r),bikeLegs:r(t.bikeLegs),autoLegs:r(t.autoLegs),pillionLegs:r(t.pillionLegs),standingLegs:r(t.standingLegs),walker:r(t.walker),walkerArm:r(t.walkerArm),luggage:r(t.luggage)},this.shapes=new Int32Array(s);const a=c=>{const l=this.mesh.addInstance(c);return this.shapes[l]=c,this.mesh.setColorAt(l,nP),this.mesh.setVisibleAt(l,!1),l},o=this.ids;for(let c=0;c<Rt;c++)this.vehicles.push({body:a(o.autos[0]),wheels:[a(o.autoWheel),a(o.autoWheel),a(o.autoWheel)],brakes:[a(o.lamp),a(o.lamp)],flame:a(o.autoFlame),torso:a(o.torsos[wl]),head:a(o.heads[0]),arms:[a(o.arms[wl]),a(o.arms[wl])],legs:a(o.autoLegs),glass:-1,blinkers:[a(o.lamp),a(o.lamp)]});for(let c=0;c<Da;c++)this.bosses.push({body:a(o.autos[GI]),wheels:[a(o.autoWheel),a(o.autoWheel),a(o.autoWheel)],sirens:[a(o.siren),a(o.siren)]});for(let c=0;c<ke;c++){const l=VI+c%3;this.people.push({torso:a(o.torsos[l]),head:a(o.heads[1+c%3]),arms:[a(o.arms[l]),a(o.arms[l])],legs:a(o.standingLegs),luggage:a(o.luggage)})}for(let c=0;c<Ho;c++)this.walkers.push({body:a(o.walker),arm:a(o.walkerArm)});for(let c=0;c<Rt;c++)this.vehicles[c].glass=a(o.autoGlass)}shape(t,e){this.shapes[t]!==e&&(this.shapes[t]=e,this.mesh.setGeometryIdAt(t,e))}put(t,e){this.mesh.setMatrixAt(t,e),this.mesh.setVisibleAt(t,!0)}hide(t){this.mesh.setVisibleAt(t,!1)}reach(t,e,n){Af.subVectors(n,e);const s=Math.max(.05,Af.length());Fo.setFromUnitVectors(KI,Af.divideScalar(s)),this.put(t,Qn.compose(e,Fo,Zl.set(1,1,s/Iu)))}joint(t,e,n,s,r,a=0,o=0){return $n.compose(Nu.set(n,s,r),Fo.setFromEuler(N_.set(a,0,o,"XYZ")),XI),t.multiplyMatrices(e,$n)}drive(t,e,n,s,r,a,o,c,l,h,f,u=0){const d=this.vehicles[t],p=Uh[e],_=e===J.BIKE,x=this.ids,m=n<3?n:0,v=iP[e],E=this.joint(this.torsos[t],s,0,v.hipY,v.hipZ,v.lean+h,f);if(o)return this.hideVehicle(t);this.shape(d.body,_?x.bikes[m]:x.autos[m]),this.put(d.body,s),this.shape(d.glass,_?x.bikeGlass:x.autoGlass),this.put(d.glass,s);const M=_?x.bikeWheel:x.autoWheel;for(let S=0;S<ga;S++){const C=p.wheels[S],y=d.wheels[S];if(!C){this.hide(y);continue}this.shape(y,M),$n.compose(Nu.set(C.x,C.y,C.z),Fo.setFromAxisAngle(qI,r),Zl.set(C.width,C.radius,C.radius)),this.put(y,Qn.multiplyMatrices(s,$n))}const A=a?1.35:1;for(let S=0;S<bf;S++){const C=p.brakes[S],y=d.brakes[S];if(!C){this.hide(y);continue}$n.makeScale(C.width*A,C.height*A,1).setPosition(C.x,C.y,C.z),this.put(y,Qn.multiplyMatrices(s,$n)),this.mesh.setColorAt(y,a?YI:ZI)}const b=JI[e];for(let S=0;S<Ef;S++){const C=S?1:-1,y=u===C,I=d.blinkers[S];$n.makeScale(y?.16:.09,y?.11:.07,1.4).setPosition(C*b.x,b.y,b.z),this.put(I,Qn.multiplyMatrices(s,$n)),this.mesh.setColorAt(I,y?jI:$I)}if(c){const S=sP[e],C=.9+Math.sin(l*.06+t*2)*.22+Math.sin(l*.17)*.12;$n.makeScale(1,1,C).setPosition(S[0],S[1],S[2]),this.shape(d.flame,_?x.bikeFlame:x.autoFlame),this.put(d.flame,Qn.multiplyMatrices(s,$n))}else this.hide(d.flame);const g=_?m:wl;this.shape(d.torso,x.torsos[g]),this.put(d.torso,E),this.shape(d.head,_?x.helmets[m]:x.heads[0]),this.put(d.head,this.joint(Qn,E,0,.76,.02,-v.lean*.8,-f*.5)),this.shape(d.legs,_?x.bikeLegs:x.autoLegs),this.put(d.legs,s);for(let S=0;S<2;S++){const C=S?-1:1;this.shape(d.arms[S],x.arms[g]),sr.set(C*.24,.48,.02).applyMatrix4(E),rr.set(C*v.gripX,v.gripY,v.gripZ).applyMatrix4(s),this.reach(d.arms[S],sr,rr)}}hideVehicle(t){const e=this.vehicles[t];this.hide(e.body),this.hide(e.glass);for(let n=0;n<ga;n++)this.hide(e.wheels[n]);for(let n=0;n<bf;n++)this.hide(e.brakes[n]);for(let n=0;n<Ef;n++)this.hide(e.blinkers[n]);this.hide(e.flame),this.hide(e.torso),this.hide(e.head),this.hide(e.arms[0]),this.hide(e.arms[1]),this.hide(e.legs)}boss(t,e,n){const s=this.bosses[t];yo.copy(e).scale(Zl.set(x0,x0,x0)),this.put(s.body,yo);const{wheels:r}=Uh[J.AUTO];for(let a=0;a<ga;a++){const{x:o,y:c,z:l,radius:h,width:f}=r[a];$n.makeScale(f,h,h).setPosition(o,c,l),this.put(s.wheels[a],Qn.multiplyMatrices(yo,$n))}for(let a=0;a<2;a++){const o=s.sirens[a];$n.makeTranslation(a?.6:-.6,3.75,-.3),this.put(o,Qn.multiplyMatrices(e,$n)),this.mesh.setColorAt(o,a===n?a?tP:QI:eP)}}hideBosses(){for(let t=0;t<Da;t++){const e=this.bosses[t];this.hide(e.body);for(let n=0;n<ga;n++)this.hide(e.wheels[n]);this.hide(e.sirens[0]),this.hide(e.sirens[1])}}stand(t,e,n,s,r){const a=this.people[t],o=this.joint(yo,e,0,.86,0);this.put(a.torso,o),this.shape(a.head,this.ids.heads[1+t%3]),this.put(a.head,this.joint(Qn,o,0,.74,0)),this.shape(a.legs,this.ids.standingLegs),this.put(a.legs,e),sr.set(-.25,.48,0).applyMatrix4(o),rr.set(-.31,-.02,.03).applyMatrix4(o),this.reach(a.arms[0],sr,rr),sr.set(.25,.48,0).applyMatrix4(o),rr.set(.25+n,.48+s,r).applyMatrix4(o),this.reach(a.arms[1],sr,rr)}ride(t,e,n,s,r){const a=this.people[t],o=-.6-s*.36,c=this.joint(yo,e,0,.93,o,.3+r);this.put(a.torso,c),this.shape(a.head,this.ids.helmets[WI]),this.put(a.head,this.joint(Qn,c,0,.77,.02,-.2)),this.shape(a.legs,this.ids.pillionLegs),this.put(a.legs,s?this.joint(Qn,e,0,0,-.36):e);const l=this.torsos[n];for(let h=0;h<2;h++){const f=h?-1:1;sr.set(f*.23,.46,0).applyMatrix4(c),rr.set(f*.2,.22,-.06).applyMatrix4(l),this.reach(a.arms[h],sr,rr)}}luggage(t,e){this.put(this.people[t].luggage,e)}hideLuggage(t){this.hide(this.people[t].luggage)}hidePassenger(t){const e=this.people[t];this.hide(e.torso),this.hide(e.head),this.hide(e.arms[0]),this.hide(e.arms[1]),this.hide(e.legs),this.hide(e.luggage)}walker(t,e,n){const s=this.walkers[t];this.put(s.body,e),this.put(s.arm,n)}hideAll(){for(let t=0;t<Rt;t++)this.hideVehicle(t);this.hideBosses();for(let t=0;t<ke;t++)this.hidePassenger(t);for(let t=0;t<Ho;t++)this.hide(this.walkers[t].body),this.hide(this.walkers[t].arm)}}class oP{mesh;colors=[new ft(16751135),new ft(58879),new ft(16761856)];shown=new Int8Array(Rt).fill(-1);constructor(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,4,32,32,32);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.45,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Ke({map:new xd(t),transparent:!0,blending:ps,depthWrite:!1});this.mesh=new pc(new Tn(1,1).rotateX(-Math.PI/2),s,Rt),this.mesh.frustumCulled=!1;for(let r=0;r<Rt;r++)this.mesh.setColorAt(r,this.colors[0]),this.hide(r)}set strength(t){this.mesh.material.opacity=t}place(t,e,n,s,r,a){const o=e===J.BIKE,c=o?t>>1&1?2:1:0;this.shown[t]!==c&&(this.shown[t]=c,this.mesh.setColorAt(t,this.colors[c]),this.mesh.instanceColor.needsUpdate=!0),Qn.compose(Nu.set(n,s+.06,r),Fo.setFromEuler(N_.set(0,a,0,"YXZ")),Zl.set(o?1.7:2.7,1,o?2.8:3.6)),this.mesh.setMatrixAt(t,Qn),this.mesh.instanceMatrix.needsUpdate=!0}hide(t){this.mesh.setMatrixAt(t,Qn.makeScale(0,0,0)),this.mesh.instanceMatrix.needsUpdate=!0}}const _a=256,Co=1.4,Wm=.09,wf=Rt*2;class cP{mesh;positions=new an(new Float32Array(_a*18),3).setUsage(cx);colors=new an(new Float32Array(_a*18),3).setUsage(cx);ages=new Float32Array(_a).fill(Co);tints=new Uint8Array(_a);lastX=new Float32Array(wf);lastZ=new Float32Array(wf);drawing=new Uint8Array(wf);next=0;live=0;palette=[new ft(16742938),new ft(2676991)];constructor(){const t=new je;t.setAttribute("position",this.positions),t.setAttribute("color",this.colors),this.mesh=new He(t,new Ke({vertexColors:!0,transparent:!0,blending:ps,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}lift(t){this.drawing[t]=0}mark(t,e,n,s,r){const a=this.lastX[t],o=this.lastZ[t],c=e-a,l=s-o,h=Math.hypot(c,l),f=!this.drawing[t]||h>3;if(!f&&h<.35||(this.drawing[t]=1,this.lastX[t]=e,this.lastZ[t]=s,f))return;const u=-l/h*Wm,d=c/h*Wm,p=this.next;this.next=(p+1)%_a,this.ages[p]=0,this.tints[p]=r;const _=p*6,x=n+.05;this.positions.setXYZ(_,a-u,x,o-d),this.positions.setXYZ(_+1,a+u,x,o+d),this.positions.setXYZ(_+2,e+u,x,s+d),this.positions.setXYZ(_+3,a-u,x,o-d),this.positions.setXYZ(_+4,e+u,x,s+d),this.positions.setXYZ(_+5,e-u,x,s-d),this.positions.needsUpdate=!0}update(t){let e=0;for(let n=0;n<_a;n++){const s=this.ages[n];if(s>=Co)continue;const r=Math.min(Co,s+t);this.ages[n]=r;const a=1-r/Co,o=this.palette[this.tints[n]],c=a*a*1.6;for(let l=n*6;l<n*6+6;l++)this.colors.setXYZ(l,o.r*c,o.g*c,o.b*c);e++}(e||this.live)&&(this.colors.needsUpdate=!0),this.live=e,this.mesh.visible=e>0}clear(){this.ages.fill(Co),this.drawing.fill(0),this.colors.array.fill(0),this.colors.needsUpdate=!0,this.live=0,this.mesh.visible=!1}}const mi=1513243,Ca=16761856,Uu=16738816,ci=16053488,mc=6131632,Xm=new N,Km=new N,qm=new $i,Ym=new _i,Tf=new Jt,Zm=new Jt,Ze=i=>i.mesh(new Ke).geometry;function o0(i,t,e,n){for(const s of n)for(const r of[-e,e])i.add(new Lt(t,t,.25,10),mi,r,t,s,0,0,Math.PI/2);return i}function lP(){const i=new kt().box(mi,3,.55,.45,-.3,.3,-.8).box(mi,3,.55,.45,-.3,.3,.8).box(Ca,2.4,.6,1.5,-.3,.85,0).box(Ca,1.1,1.3,1.2,-.9,1.8,0).box(mc,.9,.7,1.24,-.9,1.95,0).add(new me(2.2,.32,.3),Ca,1,2,0,0,0,.45).add(new me(.28,1.6,.28),Ca,2.1,1.8,0,0,0,.2).box(5592670,.7,.55,1.1,2.35,.95,0).add(new nn(1.2,1.1,9),9132587,2.6,.55,0);for(const[t,e]of[[-2.6,1.3],[.4,1.7],[3.4,-1.4]])i.add(new nn(.3,.8,8),Uu,t,.4,e).add(new Lt(.17,.2,.14,8),ci,t,.42,e).box(Uu,.55,.08,.55,t,.04,e);return Ze(i)}function hP(){const i=o0(new kt,.5,1.15,[-1.4,1.4]).box(mi,2.3,.9,4.4,0,1,0).box(mi,2.1,.8,2.6,0,1.85,-.4).box(mc,2.14,.5,2.3,0,1.9,-.4);for(let t=0;t<=10;t++)i.add(new Ee(.14,6,5),t%2?16747520:16765471,-1+t*.2,1.5,2.22);for(const t of[-1.2,1.2]){i.box(ci,.55,.18,.4,t,3.4,0).add(new Ee(.12,6,5),16722463,t,3.25,.2);for(const e of[-.35,.35])i.box(5592670,.4,.03,.1,t+e,3.52,0)}return Ze(i)}function fP(){return Ze(o0(new kt,.45,1,[-1.1,1.1]).box(ci,2,.8,3.4,0,.95,0).box(16752640,2.04,.22,3.42,0,1.05,0).box(ci,1.9,.75,1.8,0,1.7,-.5).box(mc,1.94,.45,1.5,0,1.75,-.45).box(16752640,1.3,.2,.35,0,2.2,-.2))}function uP(){const i=new kt().box(3129201,.45,.4,1.2,0,.6,0).box(3129201,.5,.8,.18,0,.9,.62).box(12597547,.45,.7,.35,0,1.25,-.1).add(new Ee(.24,8,6),Ca,0,1.8,-.05).add(new Ee(.1,6,5),16774064,0,1.15,.74);for(const t of[-.6,.65])i.add(new Lt(.28,.28,.16,10),mi,0,.28,t,0,0,Math.PI/2);return Ze(i)}function dP(){const i=new kt().add(new Lt(.32,.36,.18,10,1,!0),16766720,0,0,0);for(let t=0;t<6;t++){const e=t/6*Math.PI*2;i.add(new nn(.08,.3,5),16766720,Math.cos(e)*.3,.22,Math.sin(e)*.3),i.add(new Ee(.05,5,4),16717636,Math.cos(e)*.3,.4,Math.sin(e)*.3)}return i.add(new on(.62,.05,4,20),16769126,0,.05,0,Math.PI/2),Ze(i)}const pP=()=>Ze(new kt().box(11104572,1.5,.09,.42,0,0,0).box(7292191,1.5,.1,.05,0,0,0)),xP=()=>Ze(new kt().box(ci,.05,.05,2.4,-.6,.6,-2.6).box(ci,.05,.05,3.2,.55,1.1,-3).box(ci,.05,.05,1.8,.1,1.7,-2.3)),mP=()=>Ze(new kt().box(11104572,1.3,1.3,1.3,0,0,0).box(7292191,1.36,.16,1.36,0,.42,0).box(7292191,1.36,.16,1.36,0,-.42,0)),gP=()=>Ze(new kt().box(15221388,1.1,1.1,1.1,0,0,0).box(ci,.7,.45,1.14,0,0,0).add(new Lt(.16,.16,1.2,10),mi,0,0,0,Math.PI/2)),_P=()=>Ze(new kt().add(new nn(.6,1.7,10),Uu,0,.85,0).add(new Lt(.34,.4,.28,10),ci,0,.8,0)),vP=12986408;function U_(i,t){return o0(new kt,.45,1,[-1.2,1.2]).box(i,2,.8,3.6,0,.95,0).box(t,2.04,.22,3.62,0,1.05,0).box(i,1.9,.8,1.7,0,1.7,-.6).box(mc,1.94,.45,1.4,0,1.75,-.55)}const MP=()=>Ze(new kt().add(new Lt(.7,.4,.5,14),vP,0,0,0).add(new Lt(.64,.64,.06,14),16734720,0,.27,0).add(new nn(.2,.55,8),3116858,.2,.55,.1).add(new Ee(.16,8,6),16765471,-.25,.4,-.1)),SP=()=>Ze(new kt().box(16766720,1,1.25,.12,0,0,0).box(7031296,.7,.06,.14,0,.35,0).box(7031296,.7,.06,.14,0,.12,0).box(7031296,.7,.06,.14,0,-.11,0).add(new Lt(.1,.1,1.2,8),13212160,0,.66,0,0,0,Math.PI/2).add(new Lt(.1,.1,1.2,8),13212160,0,-.66,0,0,0,Math.PI/2)),bP=()=>Ze(new kt().add(new Ee(.34,10,8,0,Math.PI*2,0,Math.PI*.62),2063103,0,0,0).box(ci,.1,.05,.6,0,.33,0).box(mi,.46,.14,.1,0,-.02,.3)),EP=()=>Ze(U_(16761856,2052048).box(2052048,1.5,.3,.4,0,2.2,-.6).add(new me(.18,.18,2.2),5592670,0,1.9,-2.2,-.4).box(1513243,.05,.9,.05,0,1.05,-3.2).add(new on(.2,.05,4,10,Math.PI*1.5),12172484,0,.55,-3.2)),AP=()=>{const i=new kt().box(2072149,2.6,1.3,8,0,1.15,0).box(ci,2.56,1.2,7.96,0,2.4,0).box(2072149,2.62,.16,8.02,0,3.05,0).box(2308173,2.62,.65,6.8,0,2.25,-.2).box(2308173,2.2,.9,.06,0,2.25,4);for(const t of[-1.2,1.2])for(const e of[-2.7,2.7])i.add(new Lt(.5,.5,.4,12),mi,t,.5,e,0,0,Math.PI/2);return Ze(i)},wP=()=>{const i=new kt().box(mi,1.45,.75,2.4,0,.75,0).box(Ca,1.5,.3,2.1,0,1.95,-.1).box(mc,1.2,.6,.08,0,1.45,.95);for(const t of[-.68,.68])i.box(mi,.08,.75,.08,t,1.45,.9).box(mi,.08,.75,.08,t,1.45,-1);for(let t=-2;t<=2;t++)i.box(t%2?ci:13840175,.06,.45,.42,.76,.85,t*.42);return i.add(new Ee(.16,8,6),16722463,0,2.25,0),o0(i,.34,.68,[-.8]),i.add(new Lt(.34,.34,.25,10),mi,0,.34,1.05,0,0,Math.PI/2),Ze(i)},TP=()=>{const i=new kt;for(const t of[-1.1,1.1]){for(const e of[-4.03,4.03])i.box(16752640,.3,.22,.06,t,1.3,e);i.box(16752640,.25,.18,.25,t*.6,3.22,3.4)}return Ze(i)},yP=()=>Ze(U_(ci,2308173).box(2308173,1.3,.12,.35,0,2.16,-.6)),CP=()=>Ze(new kt().box(2845695,.4,.3,.35,-.45,2.36,-.6).box(2845695,.4,.3,.35,.45,2.36,-.6)),RP=()=>Ze(new kt().add(new nn(.28,1.1,7),16722432,0,.7,-1.7,-Math.PI/2).add(new nn(.15,.75,6),16756736,0,.7,-1.5,-Math.PI/2)),LP=[()=>Ze(new kt().add(new Ee(.42,10,6).scale(1,.45,1),14263130,0,.18,0).add(new Ee(.34,10,6),15245855,0,0,0).add(new Ee(.42,10,6).scale(1,.45,1),14263130,0,-.18,0)),()=>{const i=new kt;for(let t=0;t<3;t++)i.add(new Lt(.3,.3,.26,10),13203231,(t-1)*.3,t%2*.22,0,Math.PI/2),i.add(new on(.17,.05,4,10),8011020,(t-1)*.3,t%2*.22,.14);return Ze(i)},()=>Ze(new kt().add(new Lt(.3,.2,.62,10),13208139,0,0,0).add(new Lt(.33,.31,.08,10),ci,0,.33,0))];class IP{mesh;cone;crates;jcb;suv;jeep;scooters;crowns;planks;streaks;plankCrate;clout;target;misal;essay;helmets;riderHelmets;flames;van;ebus;hazards;convoy;beacons;snacks;naka;pose=Ua();map=null;constructor(){const t=Dl.map(E=>aL(E.type).geometry),e=[lP(),hP(),fP(),mP(),gP(),_P(),MP(),SP(),EP(),AP(),TP(),yP(),CP()],[n,s,r,a,o,c,l]=[uP(),dP(),pP(),xP(),bP(),RP(),wP()],h=LP.map(E=>E()),f=[...t,...e,...h,n,s,r,a,o,c,l],u=f.reduce((E,M)=>E+M.getAttribute("position").count,0),d=f.reduce((E,M)=>E+M.index.count,0),p=t.length+e.length+Nr+Rt*5+4+eh;this.mesh=new jg(p,u,d,new _d({vertexColors:!0,flatShading:!0})),this.mesh.sortObjects=!1,this.mesh.perObjectFrustumCulled=!1,this.mesh.frustumCulled=!1;const _=(E,M)=>{const A=this.mesh.addGeometry(E);return E.dispose(),Array.from({length:M},()=>this.mesh.addInstance(A))};this.crates=t.map(E=>_(E,1)[0]),[this.jcb,this.suv,this.jeep,this.plankCrate,this.clout,this.target,this.misal,this.essay,this.van,this.ebus,this.hazards,this.convoy,this.beacons]=e.map(E=>_(E,1)[0]),this.scooters=_(n,Nr),this.crowns=_(s,Rt),this.planks=_(r,Rt),this.streaks=_(a,Rt);const x=this.mesh.addGeometry(o);o.dispose(),this.helmets=[this.mesh.addInstance(x),this.mesh.addInstance(x)],this.riderHelmets=Array.from({length:Rt},()=>this.mesh.addInstance(x)),this.flames=_(c,Rt),this.naka=_(l,2);const m=h.map(E=>{const M=this.mesh.addGeometry(E);return E.dispose(),M});this.snacks=Array.from({length:eh},(E,M)=>this.mesh.addInstance(m[M%3]));const v=new Qh(V1,16,-Math.PI/2-Of,Of*2).rotateX(-Math.PI/2).translate(0,.12,0);this.cone=new He(v,new Ke({color:16761856,transparent:!0,opacity:.3,depthWrite:!1})),this.hide()}setMap(t){this.map=t,this.hide()}hide(){for(let t=0;t<this.mesh.instanceCount;t++)this.mesh.setVisibleAt(t,!1);this.cone.visible=!1}put(t,e,n,s,r){Tf.compose(Xm.set(e,n,s),qm.setFromEuler(Ym.set(0,r,0)),Km.set(1,1,1)),this.mesh.setMatrixAt(t,Tf),this.mesh.setVisibleAt(t,!0)}setCrates(t,e){const n=this.map;if(n)for(let s=0;s<this.crates.length;s++){const r=this.crates[s],a=n.crates[s];(t&1<<s)===0?this.mesh.setVisibleAt(r,!1):this.put(r,a.x,1.1+Math.sin(e*.003+s*2)*.2,a.z,e*.0015)}}update(t,e,n){const s=this.map;if(!s)return;const{jcb:r,suv:a,plank:o}=s.street;if(t&he.JCB?this.put(this.jcb,r.x,0,r.z,r.along==="x"?0:Math.PI/2):this.mesh.setVisibleAt(this.jcb,!1),t&he.SUV?this.put(this.suv,a.x,0,a.z,Math.PI/4):this.mesh.setVisibleAt(this.suv,!1),t&he.CLOUT){const d=K1(s.street);this.put(this.clout,d.x,1,d.z,n*.003)}else this.mesh.setVisibleAt(this.clout,!1);t&he.PLANK?this.put(this.plankCrate,o.x,1.1,o.z,n*.0012):this.mesh.setVisibleAt(this.plankCrate,!1);const c=Jo(s,e,this.pose);this.cone.visible=c,c?(this.put(this.jeep,this.pose.x,0,this.pose.z,this.pose.rotation),this.cone.position.set(this.pose.x,0,this.pose.z),this.cone.rotation.y=this.pose.rotation):this.mesh.setVisibleAt(this.jeep,!1);for(let d=0;d<Nr;d++){const p=this.scooters[d];!(t&he.SHUTTERS)&&Ku(s,e,d,this.pose,t)?this.put(p,this.pose.x,0,this.pose.z,this.pose.rotation):this.mesh.setVisibleAt(p,!1)}const{misal:l,essay:h,helmets:f}=s.street,u=1.2+Math.sin(n*.004)*.2;t&he.MISAL?this.put(this.misal,l.x,u,l.z,n*.002):this.mesh.setVisibleAt(this.misal,!1),t&he.ESSAY?this.put(this.essay,h.x,u+.2,h.z,n*.0025):this.mesh.setVisibleAt(this.essay,!1);for(let d=0;d<this.helmets.length;d++){const p=this.helmets[d];t&he.HELMET_A<<d?this.put(p,f[d].x,u,f[d].z,n*.0015):this.mesh.setVisibleAt(p,!1)}Xu(s,e,this.pose)?(this.put(this.convoy,this.pose.x,0,this.pose.z,this.pose.rotation),this.put(this.beacons,this.pose.x,0,this.pose.z,this.pose.rotation),this.mesh.setVisibleAt(this.beacons,n%260<150)):(this.mesh.setVisibleAt(this.convoy,!1),this.mesh.setVisibleAt(this.beacons,!1))}setNaka(t){for(let e=0;e<this.naka.length;e++){const n=e?-Jl:Jl;if(t.ticks<=0)this.mesh.setVisibleAt(this.naka[e],!1);else{const s=t.x+Math.cos(t.rotation)*n,r=t.z-Math.sin(t.rotation)*n;this.put(this.naka[e],s,0,r,t.rotation+Math.PI/2)}}}setVan(t,e,n){this.put(this.van,t,0,e,n)}setEbus(t,e,n,s,r){if(!t){this.mesh.setVisibleAt(this.ebus,!1),this.mesh.setVisibleAt(this.hazards,!1);return}this.put(this.ebus,e,0,n,s),this.put(this.hazards,e,0,n,s),this.mesh.setVisibleAt(this.hazards,r%800<400)}setSnacks(t,e){for(let n=0;n<this.snacks.length;n++){const s=this.snacks[n],r=Do[n];t&1<<n?this.put(s,r.x,1+Math.sin(e*.004+n)*.2,r.z,e*.002):this.mesh.setVisibleAt(s,!1)}}attach(t,e,n,s,r,a,o=0){this.mesh.setVisibleAt(t,e),e&&(Zm.compose(Xm.set(0,s,r),qm.setFromEuler(Ym.set(0,a,o)),Km.set(1,1,1)),this.mesh.setMatrixAt(t,Tf.multiplyMatrices(n,Zm)))}decorate(t,e,n,s,r,a,o=!1,c=!1){this.attach(this.riderHelmets[t],o,e,1.88,-.12,0),this.attach(this.flames[t],c&&a%120<90,e,0,0,0),this.attach(this.crowns[t],n,e,2.45+Math.sin(a*.006)*.1,.2,a*.003),this.attach(this.planks[t],s,e,.98,-.62,0,Math.sin(a*.009+t)*.14),this.attach(this.streaks[t],r,e,0,0,0)}setTarget(t,e=0,n=0){t?this.put(this.target,e,0,n,0):this.mesh.setVisibleAt(this.target,!1)}}const Tl=160,Tr={golden:{top:4873392,horizon:16747110,ground:16761996,fog:14258302,fill:16765627,bounce:7030360,ambient:1.1,sun:3,sunColor:16753244,sunDir:[.72,.42,.52],rim:.9,rimColor:16736162,env:.55},night:{top:329504,horizon:4399226,ground:1511470,fog:1774658,fill:7043800,bounce:3481660,ambient:1.05,sun:.7,sunColor:9808639,sunDir:[-.42,.74,.36],rim:1,rimColor:16722902,env:.75},rain:{top:5068904,horizon:9147554,ground:7041664,fog:7042692,fill:12109014,bounce:4868690,ambient:1.3,sun:.8,sunColor:13227754,sunDir:[.5,.7,.4],rim:.3,rimColor:10467583,env:.6},rainNight:{top:263693,horizon:1711156,ground:724503,fog:921888,fill:6976688,bounce:2761268,ambient:1,sun:.4,sunColor:9149648,sunDir:[-.4,.75,.35],rim:.7,rimColor:51455,env:.7},nap:{top:5937372,horizon:16766608,ground:16769712,fog:15779466,fill:16772554,bounce:8018488,ambient:1.2,sun:3.2,sunColor:16760166,sunDir:[.4,.78,.3],rim:.4,rimColor:16754027,env:.55}},va=62,PP=1.2,DP=4,NP=3,UP=.25,OP=.18,BP=78,O_=.18,zP=.42,FP=.02,kP=.5,HP={name:"RoadMirror",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},opacity:{value:O_}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float opacity;
    varying vec4 vUv;
    void main() {
      gl_FragColor = vec4(texture2DProj(tDiffuse, vUv).rgb, opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},GP={name:"ColorGrade",uniforms:{tDiffuse:{value:null},night:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float night;
    varying vec2 vUv;
    void main() {
      vec3 color = texture2D(tDiffuse, vUv).rgb;
      float light = dot(color, vec3(0.2126, 0.7152, 0.0722));
      vec3 golden = mix(vec3(0.98, 0.99, 1.03), vec3(1.07, 1.01, 0.91), smoothstep(0.2, 0.85, light));
      vec3 neon = mix(vec3(0.84, 1.03, 1.08), vec3(1.1, 0.98, 1.02), smoothstep(0.12, 0.7, light));
      color *= mix(golden, neon, night);
      color = mix(vec3(light), color, 1.06 + 0.14 * night);
      vec2 edge = vUv - 0.5;
      color *= 1.0 - 0.3 * smoothstep(0.16, 0.5, dot(edge, edge));
      gl_FragColor = vec4(color, 1.0);
    }`},jm=58,VP=3,Ro=34,yl=70,WP=2,XP=3,zh=["Arcade Chase Cam","Low Action Cam","Driver Cam"],KP=2,Ma=[{back:9.5,side:0,height:6.5,ahead:4.5,aim:1,stiffness:7},{back:4.2,side:1.7,height:1.8,ahead:7,aim:1.1,stiffness:14}],qP=[{back:-.15,side:0,height:1.66,ahead:9,aim:1.35,stiffness:600},{back:-.4,side:0,height:1.76,ahead:9,aim:1.3,stiffness:600}],YP=.8,ZP=24,$m=.5,jP=.045,Jm=.45,$P=1.35,JP=.028,QP=.011,t4=.4,ar=Math.PI*2,e4=[new ft(16720920).multiplyScalar(2),new ft(16757504).multiplyScalar(1.6),new ft(2293606).multiplyScalar(1.6)],n4=[new ft(3803912),new ft(3811846),new ft(537622)],Lo=Fr(),yr=new Jt,i4=180,Qm=y_.map(i=>new ft(i)),t1=Pu.map(i=>new ft(i)),Cl=160,s4=45,e1=4,r4=3.2,a4=[new ft(16171803),new ft(2278750),new ft(16730666)],o4=22,n1=7.5,c4=3.6,l4=4.5,h4=2.4,i1=320,Rl=new N,or=new N,Ll=new N,s1=1.8,f4=48,r1=30,a1=18,u4=3,o1=.25,d4=4,p4=-.21,x4=.105,m4=.7,g4=260,Jn=new Jt,Ra=new Jt,Il=new Jt().makeScale(0,0,0),qe=new N,Ea=new N,di=new $i,ss=new _i,_4=new N(1,0,0),Io=new N(1,1,1),c1=(i,t)=>Math.max(-t,Math.min(t,i));function v4(i,t,e,n,s,r,a,o,c,l){Ra.compose(qe.set(n,s,r),di.setFromAxisAngle(_4,l),Ea.set(a,o,c)),i.setMatrixAt(t,Jn.multiplyMatrices(e,Ra))}function M4(){return new Kn({uniforms:{top:{value:new ft},horizon:{value:new ft},ground:{value:new ft},sunColor:{value:new ft},sunDir:{value:new N(0,1,0)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 top, horizon, ground, sunColor, sunDir;
      varying vec3 vDirection;
      void main() {
        vec3 d = normalize(vDirection);
        vec3 color = d.y > 0.0 ? mix(horizon, top, pow(min(1.0, d.y * 1.8), 0.7)) : mix(horizon, ground, min(1.0, -d.y * 4.0));
        float facing = max(0.0, dot(d, sunDir));
        color += sunColor * (pow(facing, 900.0) * 1.6 + pow(facing, 12.0) * 0.22);
        gl_FragColor = vec4(color, 1.0);
      }`,side:qn,depthWrite:!1,fog:!1})}class S4{renderer=new rR({antialias:!1,powerPreference:"high-performance"});scene=new Ex;camera=new Vi(va,1,.5,1500);skyMaterial=M4();sky=new He(new Ee(900,24,12),this.skyMaterial);envScene=new Ex;neon=[];pmrem;environment=null;mood=null;hemisphere=new nw;sun=new Zx(16777215,1.8);rim=new Zx(16777215,.5);composer;bloom=new Za(new Ot(256,256),.48,.55,.85);grade=new D_(GP);mirror=new a0(new Tn(1,1),{clipBias:.003,multisample:0,shader:HP});performance=!1;drawHold=0;focusX=0;focusZ=0;map=null;arena=null;night=!1;monsoon=!1;rain=hL();glare=fL(Rt);badges=gL(ke);tags=uL(ke);tagKeys=new Int32Array(ke).fill(-1);names=Array.from({length:Rt},()=>"");chevrons=xL(Cl);routeBarriers=iL(i1);barriedMask=oi;lowered=0;unionMarker=dL();fleet=new aP;underglow=new oP;skids=new cP;bases=Array.from({length:Rt},()=>new Jt);speeds=new Float32Array(Rt);accels=new Float32Array(Rt);pitches=new Float32Array(Rt);nitro=new Uint8Array(Rt);passengerState=new Uint8Array(ke);passengerSince=new Float64Array(ke);passengerFromX=new Float32Array(ke);passengerFromZ=new Float32Array(ke);passengerX=new Float32Array(ke);passengerY=new Float32Array(ke);passengerZ=new Float32Array(ke);passengerYaw=new Float32Array(ke);rings=rL();auras=UR(Rt);traps=OR(oc);auraMask=0;chappalMask=0;tagCount=0;bubbleCount=0;speedRatio=0;lights=new Uint8Array(4).fill(255);skins=new Uint8Array(Rt);bubbleMaterials=[...Fa.map((t,e)=>lL(y1[e],t)),Tm("Arre Aaram Se Bhau!")].map(t=>new Wr({map:t,depthTest:!1}));ebusSign=new ic(new Wr({map:Tm("LOW BATTERY — PUSHING!")}));shutters=!1;bubbles=Array.from({length:Rt},()=>{const t=new ic(this.bubbleMaterials[0]);return t.visible=!1,t.renderOrder=1,t});bubbleTaunt=new Uint8Array(Rt);bubbleSince=new Float64Array(Rt);plates=eL(Rt);plateCorners=this.plates.mesh.geometry.getAttribute("position");bossesShown=!1;beams=nL(Rt);chappals=sL(Br);lastX=new Float32Array(Rt);lastZ=new Float32Array(Rt);lastRotation=new Float32Array(Rt);wheelSpin=new Float32Array(Rt);lean=new Float32Array(Rt);props=new IP;barricades=Array.from({length:Hh},oL);effects=new MI;drawn=new Uint8Array(Rt);sparkWait=new Float32Array(Rt);driftFrames=new Uint8Array(Rt);smokeTimers=new Float32Array(Rt);intro=1/0;holdIntro=!1;beacon=pL();framing=!1;framed=0;punchLeft=0;underBridge=!1;chassis=new Float32Array(Rt);get introTime(){return this.intro}punch(){this.punchLeft=o1}setBeacon(t,e=0,n=0,s=!1,r=0){this.beacon.visible=t,t&&(this.beacon.position.x=e,this.beacon.position.z=n,this.beacon.material.color.setHex(s?2278750:16755487),this.beacon.material.opacity=.08+Math.max(0,Math.min(1,(r-15)/45))*.3)}cameraBase=new N;startIntro(){this.intro=0}shakeStrength=0;classes=new Uint8Array(Rt);lifts=new Float32Array(Rt);floors=new Float32Array(Rt);cockpits=[wm(J.AUTO),wm(J.BIKE)];self=-1;cameraMode=0;inside=!1;back=Ma[0].back;side=0;height=Ma[0].height;ahead=Ma[0].ahead;aim=Ma[0].aim;stiffness=Ma[0].stiffness;lastHeading=0;sway=0;fov=va;constructor(t){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=Zh,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vo,this.renderer.info.autoReset=!1,t.appendChild(this.renderer.domElement),this.scene.fog=new pd(0,90,260),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sun.castShadow=!0;const e="ontouchstart"in window,n=this.sun.shadow;n.mapSize.set(e?1024:2048,e?1024:2048),n.camera.left=n.camera.bottom=-Ro,n.camera.right=n.camera.top=Ro,n.camera.near=1,n.camera.far=yl*2.4,n.bias=-4e-4,n.normalBias=.04,n.radius=3,this.scene.add(this.sky,this.hemisphere,this.sun,this.sun.target,this.rim),this.pmrem=new sc(this.renderer),this.envScene.add(new He(new Ee(40,24,12),this.skyMaterial));const s=new Ee(1,8,6);for(let o=0;o<10;o++){const c=new He(s,new Ke),l=o/10*ar;c.position.set(Math.cos(l)*16,2+o%3*2,Math.sin(l)*16),this.neon.push(c),this.envScene.add(c)}const r=new Fn(1,1,{type:Bn,samples:e?2:4});this.composer=new zI(this.renderer,r),this.bloom.nMips=3,this.composer.addPass(new kI(this.scene,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new FI),this.composer.addPass(this.grade);const a=this.mirror.material;a.transparent=!0,a.depthWrite=!1,this.mirror.rotation.x=-Math.PI/2,this.mirror.position.y=FP,this.mirror.getReflectionCamera(this.camera).layers.set(yu);for(const o of[this.sky,this.fleet.mesh,this.hemisphere,this.sun,this.rim])o.layers.enable(yu);this.scene.add(this.mirror);for(let o=0;o<Rt;o++)this.classes[o]=Ws(o);for(const o of this.cockpits)this.camera.add(o.root);this.scene.add(this.camera);for(let o=0;o<ke;o++)this.rings.setColorAt(o,Qm[0]);this.scene.add(this.rings,this.fleet.mesh,this.underglow.mesh,this.skids.mesh,this.plates.mesh,this.beams,this.chappals,this.auras,...this.traps,...this.bubbles,this.rain,this.glare,...this.badges,this.chevrons,this.beacon,this.routeBarriers,this.unionMarker,this.effects.root,this.props.mesh,this.props.cone,...this.barricades,this.ebusSign),this.ebusSign.scale.set(5,1.56,1),this.setNight(!1),this.hideMatch(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("pagehide",o=>{o.persisted||vR()}),this.resize()}setMap(t,e=!1){this.map===t&&this.shutters===e||(this.arena&&(this.scene.remove(this.arena.root),this.arena.dispose()),this.map=t,this.shutters=e,this.lights.fill(255),this.arena=HL(t,e),this.scene.add(this.arena.root),this.mirror.scale.set(t.half*2,t.half*2,1),this.props.setMap(t),this.routeBarriers.count=0,this.barriedMask=oi,this.applyAtmosphere())}setRouteMask(t){const e=this.map;if(t===this.barriedMask)return;this.barriedMask=t;let n=0;cb(e,t,(s,r,a)=>{n>=i1||(qe.set(s,0,r),di.setFromEuler(ss.set(0,a,0,"YXZ")),this.routeBarriers.setMatrixAt(n++,Jn.compose(qe,di,Ea.set(1,1,1))))}),this.routeBarriers.count=n,this.routeBarriers.instanceMatrix.needsUpdate=!0}setPerformance(t){this.performance=t,this.sun.castShadow=!t,this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio,2)),this.resize()}setNight(t){this.night=t,this.applyAtmosphere()}setMonsoon(t){this.monsoon!==t&&(this.monsoon=t,this.applyAtmosphere())}applyAtmosphere(){const{night:t,monsoon:e}=this,n=this.shutters&&!t&&!e,s=e?t?Tr.rainNight:Tr.rain:t?Tr.night:n?Tr.nap:Tr.golden,{uniforms:r}=this.skyMaterial;r.top.value.set(s.top),r.horizon.value.set(s.horizon),r.ground.value.set(s.ground),r.sunColor.value.set(s.sunColor).multiplyScalar(e?.15:t?.6:1),r.sunDir.value.set(...s.sunDir).normalize();const a=this.scene.fog;a.color.set(s.fog);const o=(this.map?.half??Tl)/Tl;a.near=(e?35:90)*o,a.far=(e?165:270)*o,this.hemisphere.color.set(s.fill),this.hemisphere.groundColor.set(s.bounce),this.hemisphere.intensity=s.ambient,this.sun.color.set(s.sunColor),this.sun.intensity=s.sun,this.rim.color.set(s.rimColor),this.rim.intensity=s.rim,this.rim.position.set(-s.sunDir[0],.35,-s.sunDir[2]),Ed.emissiveIntensity=t?1.6:e?.8:.15,this.mirror.material.uniforms.opacity.value=e?zP:O_,this.grade.uniforms.night.value=t?1:0,Rh.roughness=e?.45:1,Rh.metalness=e?.35:.12,this.underglow.strength=t?.9:e?.7:.4,this.arena&&(this.arena.night.visible=t||e,this.arena.sign.color.setScalar(t?1.8:1.15)),this.beams.visible=t||e,this.beams.material.opacity=e?.3:.24,this.rain.visible=e,this.glare.visible=e,this.reflect(s)}reflect(t){if(t===this.mood)return;this.mood=t;const e=t===Tr.night||t===Tr.rainNight;for(let s=0;s<this.neon.length;s++){const r=this.neon[s];r.visible=e||s%3===0,r.material.color.set([58879,16722902,16761407][s%3]).multiplyScalar(e?6:1.5)}const n=this.environment;this.environment=this.pmrem.fromScene(this.envScene,.02,.1,100),this.scene.environment=this.environment.texture,this.scene.environmentIntensity=t.env,n?.dispose()}setVehicle(t,e,n,s,r,a,o,c,l=0,h=0){this.lifts[t]=l,this.drawn[t]=1,this.floors[t]=h;const f=this.classes[t],u=Uh[f],d=f===J.BIKE,p=e-this.lastX[t],_=n-this.lastZ[t],x=Math.abs(p)+Math.abs(_)<4?p*Math.sin(s)+_*Math.cos(s):0,m=((s-this.lastRotation[t])%ar+ar+Math.PI)%ar-Math.PI;this.lastX[t]=e,this.lastZ[t]=n,this.lastRotation[t]=s,this.wheelSpin[t]=(this.wheelSpin[t]+x/u.wheels[0].radius)%ar;let v=this.speeds[t],E=0;if(c>0){E=m/c;const ot=v;v+=(x/c-v)*Math.min(1,c*8),this.speeds[t]=v,this.accels[t]+=((v-ot)/c-this.accels[t])*Math.min(1,c*6)}const M=d?c1(-E*(x/(c||1))*QP,t4):0;this.lean[t]+=(M-this.lean[t])*Math.min(1,c*8);const A=this.accels[t],b=this.pitches[t]=Math.max(-.2,Math.min(.26,-A*.016)),g=d?this.lean[t]*.3:c1(E*v*.006,.18),S=r&&Math.abs(v)>3?x4:0,C=d&&this.nitro[t]===1?p4:S,y=this.chassis[t]+=(C-this.chassis[t])*Math.min(1,c*9),I=a?Math.sin(o*.09+t)*.07:0,U=this.bases[t];U.compose(qe.set(e+I*Math.cos(s),Math.abs(I)*.6+l+Math.abs(y)*(y<0?.62:.3),n-I*Math.sin(s)),di.setFromEuler(ss.set(y,s,this.lean[t],"YXZ")),Io);const D=this.inside&&t===this.self,k=this.nitro[t]===1,X=Math.abs(E)>m4&&Math.abs(v)>2&&Math.floor(o/g4)%2===0?Math.sign(E):0;this.fleet.drive(t,f,this.skins[t],U,this.wheelSpin[t],r,D,k,o,b,g,X),D?this.underglow.hide(t):this.underglow.place(t,f,e,h,n,s),this.skid(t,d,h,l-h<.05,r,v,E),t===this.self&&(this.speedRatio=Math.abs(v)/wn[f].maxSpeed);const{y:B,z:q,width:W,height:Q}=u.plate;for(let ot=0;ot<4;ot++)qe.set(ot%2?-W/2:W/2,B+(ot<2?Q:-Q)/2,q),qe.applyMatrix4(U),this.plateCorners.setXYZ(t*4+ot,qe.x,qe.y,qe.z);v4(this.beams,t,U,0,u.beam.y,u.beam.z,u.beam.spread,1,1,0),this.glare.setMatrixAt(t,U)}skid(t,e,n,s,r,a,o){const c=Math.abs(o),l=s&&Math.abs(a)>8&&(c>PP||r&&c>.8),h=Uh[e?J.BIKE:J.AUTO].wheels,f=l&&++this.driftFrames[t]%DP===0;for(let u=0;u<2;u++){const d=t*2+u,p=h[e?1:1+u];if(!l||e&&u){this.skids.lift(d);continue}qe.set(p.x,0,p.z).applyMatrix4(this.bases[t]),this.skids.mark(d,qe.x,n,qe.z,e?1:0),f&&this.effects.drift(qe.x,qe.z)}}scrapes(t){for(let e=0;e<Rt;e++)if(this.sparkWait[e]=Math.max(0,this.sparkWait[e]-t),!(!this.drawn[e]||this.sparkWait[e]>0))for(let n=e+1;n<Rt;n++){if(!this.drawn[n]||Math.abs(this.lifts[e]-this.lifts[n])>1.5||Math.max(Math.abs(this.speeds[e]),Math.abs(this.speeds[n]))<NP)continue;const s=wn[this.classes[e]].radius+wn[this.classes[n]].radius+UP,r=this.lastX[n]-this.lastX[e],a=this.lastZ[n]-this.lastZ[e];if(!(r*r+a*a>s*s)){this.effects.spark(this.lastX[e]+r/2,this.lifts[e]+.8,this.lastZ[e]+a/2),this.sparkWait[e]=this.sparkWait[n]=OP;break}}this.drawn.fill(0)}setNitro(t,e){this.nitro[t]=e?1:0}setClass(t,e){this.classes[t]=e}setSelf(t){this.self=t}setCameraMode(t){this.cameraMode=t}setRoster(t){t.forEach(({plate:e,sticker:n,name:s},r)=>{this.plates.paint(r,e,n,this.classes[r]),this.names[r]=s}),this.tagKeys.fill(-1)}setRoute(t,e,n,s){const r=this.map;let a=0;for(let u=1;u<e;u++)a+=Math.hypot(t[u*2]-t[u*2-2],t[u*2+1]-t[u*2-1]);const o=Math.max(r4,(a-e1)/(Cl-1));let c=t[0],l=t[1],h=e1,f=0;for(let u=1;u<e&&f<Cl;u++){const d=t[u*2],p=t[u*2+1],_=d-c,x=p-l,m=Math.hypot(_,x);for(;h<=m&&f<Cl;h+=o,f++){const v=c+_*h/m,E=l+x*h/m;qe.set(v,qu(r,v,E)+.09,E),di.setFromEuler(ss.set(0,Math.atan2(_,x),0,"YXZ")),this.chevrons.setMatrixAt(f,Jn.compose(qe,di,Ea.set(1,1,1))),this.chevrons.setColorAt(f,a4[u>=n?1:s?2:0])}h-=m,c=d,l=p}this.chevrons.count=f,this.chevrons.instanceMatrix.needsUpdate=!0,this.chevrons.instanceColor.needsUpdate=!0}setUnionTarget(t,e=0,n=0,s=0,r=0){this.unionMarker.visible=t,t&&this.unionMarker.position.set(e,n+3.9+Math.sin(r*.006)*.15,s)}setNaka(t){this.props.setNaka(t)}setBosses(t){this.bossesShown!==t&&(this.bossesShown=t,t||this.fleet.hideBosses())}setBoss(t,e,n,s,r){yr.compose(qe.set(e,0,n),di.setFromEuler(ss.set(0,s,0,"YXZ")),Io),this.fleet.boss(t,yr,Math.floor(r/i4)%2)}leanOf(t){return this.lean[t]}setPassenger(t,e,n,s,r,a,o,c,l,h,f,u,d=0,p=0,_=Yi,x=0){const m=this.passengerState[t];e!==m&&(this.passengerState[t]=e,this.passengerSince[t]=f,(m===Zt.HIDDEN||e===Zt.WAITING)&&(this.passengerX[t]=s,this.passengerY[t]=0,this.passengerZ[t]=r),this.passengerFromX[t]=this.passengerX[t],this.passengerFromZ[t]=this.passengerZ[t]);const v=(f-this.passengerSince[t])/1e3,E=f/1e3;let M=0,A=0,b=this.passengerYaw[t],g=this.passengerX[t],S=this.passengerY[t],C=this.passengerZ[t],y=.06,I=-.5,U=.03;if(e===Zt.CARRIED){const B=Math.min(1,v/Jm),q=.6+p*.36,W=a-Math.sin(c)*q,Q=o-Math.cos(c)*q,ot=this.passengerFromX[t],Ct=this.passengerFromZ[t];g=ot+(W-ot)*B,S=d+Math.sin(Math.PI*B)*1.3,C=Ct+(Q-Ct)*B,b=c,A=l*B}else if(e===Zt.WAITING)g=s,S=Math.abs(Math.sin(E*3+t))*.06,C=r,b=t*2.1+Math.sin(E+t)*.3,y=.22+Math.sin(E*8+t*2)*.18,I=.36,M=1-h*.35+Math.sin(E*5)*.03;else if(e===Zt.FLEEING){const B=g,q=C,W=Math.min(1,u*10);g+=(s-B)*W,C+=(r-q)*W,S=v<.45?Math.sin(v/.45*Math.PI)*1.5:Math.abs(Math.sin(E*14))*.18,Math.abs(s-B)+Math.abs(r-q)>.05&&(b=Math.atan2(s-B,r-q)),y=.15,I=Math.sin(E*16)*.3,U=.25}else if(e===Zt.DROPPED){const B=Math.min(1,v/.4),q=this.passengerFromX[t],W=this.passengerFromZ[t];g=q+(s+Math.cos(b)*1.6-q)*B,S=Math.sin(Math.PI*B)*.9,C=W+(r-Math.sin(b)*1.6-W)*B,y=.16+Math.sin(E*9)*.18,I=.4}this.passengerX[t]=g,this.passengerY[t]=S,this.passengerZ[t]=C,this.passengerYaw[t]=b;const D=e===Zt.CARRIED&&v>Jm*.6;yr.compose(qe.set(g,S,C),di.setFromEuler(ss.set(0,b,A,"YXZ")),Io),e===Zt.HIDDEN?this.fleet.hidePassenger(t):D?this.fleet.ride(t,this.bases[x],x,p,this.pitches[x]):this.fleet.stand(t,yr,y,I,U),_===this.self&&(M*=1.25),Jn.makeScale(M,M>0?1:0,M).setPosition(s,.12,r),this.rings.setMatrixAt(t,Jn),this.rings.setColorAt(t,_===Yi?Qm[n]:t1[(_>>1)%t1.length]);const k=this.badges[t],H=_===this.self,X=H||Math.hypot(s-this.camera.position.x,r-this.camera.position.z)<s4;if(k.visible=e===Zt.WAITING&&X&&(H||this.tagCount++<WP),_===Yi)k.material=k.userData.materials[n],k.scale.set(1.5,.75,1);else if(k.visible){const B=_*8+n+(H?64:0);if(this.tagKeys[t]!==B){this.tagKeys[t]=B;const q=H?"YOU":this.names[_]||`BIKE ${(_>>1)+1}`;this.tags.label(t,`RIDE FOR: ${q.toUpperCase()}${n?" · 2x":""}`,Du(_))}k.material=this.tags.materials[t],k.scale.set(3.4,.85,1)}if(k.position.set(s,2.75+Math.sin(E*3+t)*.12,r),n!==si.TOURIST||e===Zt.HIDDEN)return this.fleet.hideLuggage(t);D?yr.multiplyMatrices(this.bases[x],Ra.makeTranslation(0,0,-.5)):e===Zt.WAITING&&yr.multiply(Ra.makeTranslation(.75,-.85,.56)),this.fleet.luggage(t,yr)}setChappal(t,e,n,s,r,a=0){const o=1<<t;if(this.chappalMask=e?this.chappalMask|o:this.chappalMask&~o,!e){this.chappals.setMatrixAt(t,Il);return}Jn.compose(qe.set(n,$P+a,s),di.setFromEuler(ss.set(.35,r*JP+t,.2,"YXZ")),Ea.set(1.15,1.15,1.15)),this.chappals.setMatrixAt(t,Jn)}setSkin(t,e){this.skins[t]=e}setBubble(t,e,n,s,r){const a=this.bubbles[t];if(s!==this.bubbleTaunt[t]&&(this.bubbleTaunt[t]=s,this.bubbleSince[t]=r,s&&(a.material=this.bubbleMaterials[s-1]??this.bubbleMaterials[0])),a.visible=s>0&&!(this.inside&&t===this.self)&&(t===this.self||this.bubbleCount++<XP),!s)return;const o=(r-this.bubbleSince[t])/1e3,c=Math.min(1,o*7)*(1+Math.sin(Math.min(1,o*5)*Math.PI)*.2);if(s<=Fa.length){const l=c*(1+Math.sin(o*9)*.05);a.scale.set(3.6*l,2.7*l,1),a.position.set(e,4+this.lifts[t],n)}else a.scale.set(4.2*c,1.31*c,1),a.position.set(e,3.3+this.lifts[t],n)}setShield(t,e,n,s,r){if(!s||this.inside&&t===this.self){this.auraMask&=~(1<<t),this.auras.setMatrixAt(t,Il);return}this.auraMask|=1<<t;const a=(this.classes[t]===J.BIKE?1.35:1.9)*(1+Math.sin(r*.012)*.05);Jn.compose(qe.set(e,1+this.lifts[t],n),di.setFromEuler(ss.set(0,r*.002,0,"YXZ")),Ea.set(a,a,a)),this.auras.setMatrixAt(t,Jn)}mamaArm(t,e,n,s,r,a,o){Jn.compose(qe.set(n,1.55,s),di.setFromEuler(ss.set(a,r,o,"YXZ")),Ea.set(1,1,1)),t.setMatrixAt(e,Jn)}setSignals(t,e){const n=this.arena?.signals;if(!n)return;let s=!1;for(let r=0;r<n.shoulders.length;r++){const a=dh(t,r);if(this.lights[r]!==a){this.lights[r]=a,s=!0;for(let h=0;h<6;h++){const f=h%3;n.lamps.setColorAt(r*6+h,(f===2-a?e4:n4)[f])}}const o=n.shoulders[r],c=a===hr.RED,l=a===hr.GREEN;this.mamaArm(n.arms,r*2,o.x,o.z,o.yaw,c?-2.75+Math.sin(e*.01)*.08:0,0),this.mamaArm(n.arms,r*2+1,o.leftX,o.leftZ,o.yaw,l?-1.5:a===hr.YELLOW?-1.2:0,l?.5+Math.sin(e*.008)*.9:0)}if(n.arms.instanceMatrix.needsUpdate=!0,s){n.lamps.instanceColor.needsUpdate=!0;for(let r=0;r<n.stopMatrices.length;r++){const a=dh(t,r>>1)===hr.RED;n.stopLines.setMatrixAt(r,a?n.stopMatrices[r]:Il)}n.stopLines.instanceMatrix.needsUpdate=!0}}setBus(t){const e=this.arena?.bus;!e||!this.map||(e.visible=fc(this.map,t,Lo),e.visible&&(e.position.set(Lo.x,0,Lo.z),e.rotation.y=Math.atan2(Lo.vx,Lo.vz)))}setWalker(t,e,n,s,r,a,o=!1){const c=o?a*.014:0;Jn.compose(qe.set(e,o?.35:r?0:Math.abs(Math.sin(a*.008+t))*.06,n),di.setFromEuler(ss.set(0,s+c,0,"YXZ")),Io);const l=r?-2.3:Math.sin(a*.008+t)*.5;Ra.compose(qe.set(.36,1.42,0),di.setFromEuler(ss.set(l,0,r?Math.sin(a*.02)*.45:0,"YXZ")),Io),this.fleet.walker(t,Jn,Ra.premultiply(Jn))}setTrap(t,e){const n=this.traps[t];n.visible=e.owner!==th,n.position.set(e.x,0,e.z),n.rotation.y=e.rotation,n.updateMatrix()}hideMatch(){for(let t=0;t<Rt;t++)this.lean[t]=0,this.lastX[t]=1/0,this.underglow.hide(t);this.speeds.fill(0),this.accels.fill(0),this.pitches.fill(0),this.chassis.fill(0),this.beacon.visible=!1,this.nitro.fill(0),this.speedRatio=0,this.auraMask=this.chappalMask=0,this.fleet.hideAll(),this.skids.clear(),this.passengerState.fill(Zt.HIDDEN);for(const t of[this.rings,this.beams,this.chappals,this.auras,this.glare]){for(let e=0;e<t.count;e++)t.setMatrixAt(e,Il);t.instanceMatrix.needsUpdate=!0}this.plateCorners.array.fill(0),this.setBosses(!1),this.showCockpit(-1),this.props.hide();for(const t of this.barricades)t.visible=!1;for(const t of this.traps)t.visible=!1;for(const t of this.badges)t.visible=!1;this.chevrons.count=0,this.routeBarriers.count=0,this.barriedMask=oi,this.lowered=0,this.unionMarker.visible=!1,this.tagKeys.fill(-1);for(let t=0;t<this.bubbles.length;t++)this.bubbles[t].visible=!1,this.bubbleTaunt[t]=0,this.setSkin(t,0);this.arena&&(this.arena.bus.visible=!1),this.ebusSign.visible=!1,this.effects.clear()}setCrates(t,e){this.props.setCrates(t,e)}decorate(t,e,n,s,r,a=!1,o=!1){const c=this.inside&&t===this.self,l=this.classes[t]===J.BIKE;this.props.decorate(t,this.bases[t],e&&!c,n,s,r,a&&l&&!c,o&&!c)}setVan(t,e,n){this.props.setVan(t,e,n)}setEbus(t,e,n){const s=this.map;if(this.ebusSign.visible=t&&!!s,!s||!t)return this.props.setEbus(!1,0,0,0,n);const{axis:r,lane:a,from:o,to:c}=s.street.ebus,l=r==="x"?e:a,h=r==="x"?a:e,f=r==="x"?c>o?Math.PI/2:-Math.PI/2:c>o?0:Math.PI;this.props.setEbus(!0,l,h,f,n),this.ebusSign.position.set(l,4.3,h)}setStreet(t,e,n){this.props.update(t,e,n)}setBarricade(t,e){const n=this.barricades[t];n.visible=e.owner!==Ns,n.position.set(e.x,0,e.z),n.rotation.y=e.rotation,n.updateMatrix()}smoke(t,e,n,s,r){this.smokeTimers[t]+=r,!(this.smokeTimers[t]<jP)&&(this.smokeTimers[t]=0,this.effects.puff(e-Math.sin(s)*1.3,n-Math.cos(s)*1.3))}dust(t,e){for(let n=0;n<6;n++)this.effects.puff(t+Math.cos(n)*.9,e+Math.sin(n)*.9)}splash(t,e){this.effects.splash(t,e)}shockwave(t,e){this.effects.shockwave(t,e)}popup(t,e,n){this.effects.popup(t,e,n)}overview(t){this.showCockpit(-1),this.widen(va,1),this.focusX=this.focusZ=0;const e=t*6e-5,n=(this.map?.half??Tl)/Tl;this.cameraBase.set(Math.sin(e)*90*n,95*n,Math.cos(e)*90*n),this.camera.position.copy(this.cameraBase),this.camera.lookAt(0,0,0)}orbit(t,e,n){this.showCockpit(-1),this.widen(va,1),this.focusX=t,this.focusZ=e,this.cameraBase.set(t+Math.sin(n)*n1,c4,e+Math.cos(n)*n1),this.camera.position.copy(this.cameraBase),this.avoidScenery(t,e),or.set(t,1.1,e),this.camera.lookAt(or)}drone(t,e,n,s){this.showCockpit(-1),this.widen(va,1),this.cameraBase.set(t,e,n),this.camera.position.copy(this.cameraBase),this.focusX=t+Math.sin(s)*e,this.focusZ=n+Math.cos(s)*e,or.set(t+Math.sin(s)*e*1.3,0,n+Math.cos(s)*e*1.3),this.camera.lookAt(or)}widen(t,e){this.fov+=(t-this.fov)*e,!(Math.abs(this.fov-this.camera.fov)<.05)&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}chase(t,e,n,s){const r=this.classes[this.self],a=this.cameraMode===KP?qP[r]:Ma[this.cameraMode],o=this.nitro[this.self]===1;this.widen(o?BP:va,1-Math.exp(-(o?6:3.5)*s)),this.punchLeft>0&&(this.punchLeft=Math.max(0,this.punchLeft-s),this.camera.fov=this.fov+d4*Math.sin(Math.PI*(this.punchLeft/o1)),this.camera.updateProjectionMatrix()),this.framed+=((this.framing&&!this.inside?1:0)-this.framed)*(1-Math.exp(-7.5*s)),this.focusX=t+Math.sin(n)*Ro*.45,this.focusZ=e+Math.cos(n)*Ro*.45;const c=1-Math.exp(-7*s);this.back+=(a.back-this.back)*c,this.side+=(a.side-this.side)*c,this.height+=(a.height-this.height)*c,this.ahead+=(a.ahead-this.ahead)*c,this.aim+=(a.aim-this.aim)*c,this.stiffness+=(a.stiffness-this.stiffness)*c,this.showCockpit(this.back<YP?r:-1);const l=Math.sin(n),h=Math.cos(n),f=this.floors[this.self],u=f<l4&&(this.underDeck(t,e,f)||this.underDeck(t-l*this.back,e-h*this.back,f));this.underBridge=u,this.lowered+=((u?1:0)-this.lowered)*(1-Math.exp(-6*s));const d=this.height+(h4-this.height)*(this.inside?0:this.lowered),p=this.back+1.5*this.framed,_=this.side+3.5*this.framed;if(Rl.set(t-l*p-h*_,d+f+this.framed,e-h*p+l*_),this.cameraBase.distanceToSquared(Rl)>ZP**2?this.cameraBase.copy(Rl):this.cameraBase.lerp(Rl,1-Math.exp(-this.stiffness*s)),this.camera.position.copy(this.cameraBase),!this.inside&&f<2&&this.avoidScenery(t,e),or.set(t+l*this.ahead,this.aim+f,e+h*this.ahead),this.intro<u4&&!this.holdIntro&&(this.intro+=s),this.intro<s1){const v=Math.min(1,this.intro/s1),E=v*v*(3-2*v);Ll.set(t-l*r1,f4,e-h*r1),this.camera.position.lerpVectors(Ll,this.camera.position,E),Ll.set(t+l*a1,0,e+h*a1),or.lerpVectors(Ll,or,E)}this.camera.lookAt(or);const x=((n-this.lastHeading)%ar+ar+Math.PI)%ar-Math.PI;this.lastHeading=n,s>0&&(this.sway+=(Math.max(-.1,Math.min(.1,x/s*.04))-this.sway)*c),this.inside&&(this.cockpits[r].sway.rotation.z=this.sway,this.camera.rotateZ(this.lean[this.self]*.6)),this.shakeStrength*=Math.exp(-6*s);let m=this.inside?this.shakeStrength*.3:this.shakeStrength;o&&(m+=.045),this.camera.position.x+=(Math.random()-.5)*m,this.camera.position.y+=(Math.random()-.5)*m}underDeck(t,e,n){const s=this.map?.flyover;if(!s)return!1;const r=s.axis==="x",a=(r?e:t)-s.across;return Math.abs(a)>s.halfWidth+1?!1:Na(s,(r?t:e)-s.mid)-n>2.5}showCockpit(t){this.inside=t>=0;for(let e=0;e<this.cockpits.length;e++)this.cockpits[e].root.visible=e===t}shake(t){this.shakeStrength=Math.min(.8,Math.max(this.shakeStrength,t*.06))}render(t,e){this.scrapes(e),this.effects.update(e);const n=this.arena;if(n?.train&&this.map?.viaduct){const s=Ie.width-30,r=t*.012%(s*2),a=(r<s?r:s*2-r)-s/2,{axis:o,at:c}=this.map.viaduct;n.train.position.set(o==="x"?a:c,12.6,o==="x"?c:a)}if(this.rings.instanceMatrix.needsUpdate=!0,this.rings.instanceColor.needsUpdate=!0,this.chevrons.material.opacity=.65+Math.sin(t*.008)*.3,this.glare.instanceMatrix.needsUpdate=!0,this.monsoon){const s=t*.001*o4%Ta.height;this.rain.position.set(this.camera.position.x,this.camera.position.y-Ta.height/2-s,this.camera.position.z)}this.plateCorners.needsUpdate=!0,this.beams.instanceMatrix.needsUpdate=!0,this.chappals.instanceMatrix.needsUpdate=!0,this.auras.instanceMatrix.needsUpdate=!0,this.chappals.visible=this.chappalMask!==0,this.auras.visible=this.auraMask!==0,this.skids.update(e),this.sky.position.copy(this.camera.position),this.aimSun(),this.draw(e),this.tagCount=this.bubbleCount=0}aimSun(){const t=Ro*2/this.sun.shadow.mapSize.x,e=Math.round(this.focusX/t)*t,n=Math.round(this.focusZ/t)*t,s=this.skyMaterial.uniforms.sunDir.value;this.sun.position.set(e+s.x*yl,s.y*yl,n+s.z*yl),this.sun.target.position.set(e,0,n),this.sun.target.updateMatrixWorld()}draw(t){const{info:e,shadowMap:n}=this.renderer;this.bloom.enabled=this.mirror.visible=!this.performance&&this.drawHold<=0,n.autoUpdate=e.render.calls<=jm,e.reset(),this.composer.render(t),this.drawHold=e.render.calls>jm?VP:Math.max(0,this.drawHold-t)}avoidScenery(t,e){const n=this.map;if(!n)return;const s=this.camera.position,r=s.x,a=s.z;let o=1;for(let c=0;c<n.buildings.length;c++)o=Math.min(o,Us(t,e,r,a,n.buildings[c],$m));for(let c=0;c<n.pillars.length;c++){const l=n.pillars[c],h=ii+$m;o=Math.min(o,oh(t,e,r,a,l.x,l.z,h))}o>=1||(s.x=t+(r-t)*o,s.z=e+(a-e)*o,s.y=this.height+(1-o)*4)}resize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(window.innerWidth,window.innerHeight);const t=this.renderer.getPixelRatio()*kP;this.mirror.getRenderTarget().setSize(window.innerWidth*t,window.innerHeight*t);for(const e of this.cockpits)e.root.scale.x=this.camera.aspect/1.5}}const jl=ql*1e3,b4=4,E4=250,A4=4,l1=35,w4=8,h1=.35,T4=.006,y4=26,C4=16,R4=1.8,B_=32,L4=7,I4=55,yf=(i,t,e)=>Math.min(e,Math.max(t,i)),P4=[z.DELIVERY,z.INTERCEPT,z.GHERAO,z.BOUNTY],D4=[z.DELIVERY,z.INTERCEPT,z.GHERAO,z.CHAPPAL_CATCH,z.STREAK,z.BOUNTY],N4=[z.INTERCEPT,z.GHERAO,z.CHAPPAL_CATCH,z.SCATTER,z.BOUNTY],U4=[z.CHAPPAL_CATCH,z.CHAPPAL_STUN,z.CHAPPAL_BONK],O4=[z.TAPRI,z.FARE,z.DOUBLE,z.PLANK,z.CLOUT,z.HELMET,z.MISAL,z.ESSAY,z.ESCORT,z.SNACK,z.FREE_PASS],B4=.06,Cf=new Float32Array(Rt),f1=new Float32Array(Rt),u1=new Float32Array(Rt);let d1=!1,p1=0;function z_(i){i!==p1&&(p1=i,en.speedLines(i))}const x1=30,Rf=[50,40,50],m1=120,Rr=i=>{"vibrate"in navigator&&navigator.vibrate(i)},vt=new S4(Z("app")),Mn=new KL(Z("minimap")),Mt=new ME,en=new bE,gc=new dI,sn=new SE,It=new XM,Pe=new uI(Z("touch")),_c=new PE,Xr=new aI(vt,Pe,It),c0=new wE(It,{play:(i,t,e)=>H4(i,t,e),leave:i=>f0(i),status:i=>en.mission=i,freeze:()=>{sn.hide(),Pe.enabled=!1,Pe.reset()},completed:(i,t)=>l0("complete",{faction:yt?.vehicleClass??0,level:i.id,durationSec:Math.round(t)})});It.hornStyle=gg();It.muted=Mt.muted;"ontouchstart"in window&&document.body.classList.add("touch");let Yo=0;function l0(i,t={}){const e=JSON.stringify({event:i,...t});navigator.sendBeacon("/api/event",new Blob([e],{type:"application/json"}))||fetch("/api/event",{method:"POST",body:e,headers:{"Content-Type":"application/json"},keepalive:!0}).catch(()=>{})}let yt=null,ms=Mt.radio,os=Kb()%zh.length;const La=Vh(),Lf=Vh(),Sn={x:0,y:B_,z:-40,yaw:0},yi={x:0,z:0,rotation:0},Sa=Array.from({length:Rt},()=>({x:0,z:0,rotation:0})),Pl=new Float32Array(Rt);Pe.onBoostPress=()=>{if(Xr.active)return It.horn(J.BIKE),Rr(x1);yt?.connection.input.ready&&!yt.spectating&&(It.horn(yt.vehicleClass),Rr(x1))};en.onTaunt=i=>Pe.taunt(i);const F_=document.querySelectorAll("[data-cruise]");for(const i of F_)i.addEventListener("pointerdown",t=>{t.preventDefault(),Pe.toggleCruise()});Pe.onCruise=i=>{for(const t of F_)t.setAttribute("aria-pressed",String(i));Kr.setCruise(i)};Z("control-toggle").addEventListener("click",()=>{Mt.setControl(Mt.joystick?"buttons":Mt.tilt?"joystick":"tilt"),no()});Mt.onControl=()=>no();function no(){Pe.reset(),document.body.classList.toggle("joystick",Mt.joystick),document.body.classList.toggle("tilt",Mt.tilt),Pe.setTilt(Mt.tilt).then(i=>{i||(Mt.setControl("buttons"),Mt.notify("Tilt needs the motion sensor. Using buttons."),no())})}const Kr=new nI(It,vt);function Td(){vt.holdIntro=sn.open||ja.isOpen,yt?.connection instanceof Ju&&(yt.connection.paused=vt.holdIntro||Pe.locked)}const k_=()=>{yt&&!yt.spectating&&!sn.open&&io(!0)};window.addEventListener("blur",k_);document.addEventListener("visibilitychange",()=>{document.hidden&&(k_(),yt&&!yt.spectating&&Yo&&(l0("session_end",{durationSec:Math.round((performance.now()-Yo)/1e3)}),Yo=0))});const ja=new SI;ja.onToggle=i=>{yt&&(Td(),Pe.enabled=!i&&!sn.open&&!en.resultOpen,Pe.reset())};gc.onQueue=i=>yt?.connection.queue(i,Mt.skinFor(i));en.onSummary=i=>{yt&&(i&&sn.hide(),Pe.enabled=!i&&!sn.open,Pe.reset())};en.onRematch=()=>yt?.connection.rematch();en.onExit=()=>{yt?.connection.close(),f0("Match over. See you on the road!")};function z4(i){const t=(n,s)=>{const r=i().spectating?Sn:i().predictor.current;return Math.hypot(r.x-n,r.z-s)};return{impact:n=>{It.thud(n),n>A4&&(vt.shake(n),Rr(Rf))},moment:n=>{const{kind:s,x:r,z:a}=n,o=i().playerId;if(en.record(n,o),_c.event(n,o),n.actor===o&&P4.includes(s)&&Kr.meterDown(),s===z.OVERTIME)return It.siren();if(s===z.CHALLAN&&n.actor===o?Rr(m1):U4.includes(s)&&n.detail===o&&Rr(Rf),D4.includes(s)&&n.actor<Rt&&(i().scorer=n.actor),s===z.PICKUP)return n.detail!==si.IT_MANAGER?It.chime():(vt.popup(r,a,ui.RUSH),It.hurry());if(s===z.DELIVERY)return It.fanfare();if(s===z.STREAK)return vt.popup(r,a,ui.STREAK),It.chime();if(s===z.CHALLAN)return vt.popup(r,a,ui.CHALLAN),It.whistle();if(s===z.HONKED)return vt.popup(r,a,ui.HONKED),It.grumble();if(s===z.SHIELD)return vt.popup(r,a,ui.SHIELD),It.boing();if(s===z.FLAT)return vt.popup(r,a,ui.FLAT),It.hiss();if(s===z.CHAPPAL_STUN||s===z.CHAPPAL_BONK)return vt.popup(r,a,s===z.CHAPPAL_STUN?ui.STUN:ui.BONK),It.slap();if(!N4.includes(s)){s===z.LAND?(vt.dust(r,a),It.boing()):s===z.MOOD?It.grumble():s===z.SLIPSTREAM?It.whoosh():s===z.RAID?It.whistle():s===z.SONIC?n.detail===o&&(It.horn(J.AUTO),Rr(Rf)):s===z.NAKA?(n.actor===o||n.detail===o)&&It.whistle():s===z.NEAR_MISS?n.actor===o&&It.whoosh():s===z.LANE_CLEAR?n.actor===o&&It.chime():s===z.FIVE_STAR?It.chime():s===z.WANTED||s===z.SURGE||s===z.CONVOY?It.siren():s===z.PED_BUMP?(vt.popup(r,a,ui.BUMPED),It.boing(),It.whistle(),n.actor===o&&Rr(m1)):s===z.TOWED?(vt.popup(r,a,ui.TOWED),n.actor===o&&It.siren()):s===z.SPICY?vt.popup(r,a,ui.SPICY):s===z.CCTV||s===z.NO_HELMET?n.actor===o&&It.grumble():O4.includes(s)&&(s!==z.SNACK||n.actor===o)&&It.chime();return}s===z.CHAPPAL_CATCH?(vt.popup(r,a,ui.CATCH),It.slap()):(vt.popup(r,a,s===z.GHERAO?ui.GHERAO:n.seq%2),It.horn(J.AUTO)),It.boing(),t(r,a)<w4&&vt.shake(10)},whistle:n=>{const s=i().buffer.latest.players[n];vt.shockwave(s.x,s.z),It.whistle()},thrown:n=>{const s=i().buffer.latest.players[n];t(s.x,s.z)<l1&&It.whoosh()},taunt:(n,s)=>{const r=i().buffer.latest.players[n];(n===i().playerId||t(r.x,r.z)<l1)&&(It.taunt(s),It.speak(Fa[s-1],r.vehicleClass===J.AUTO?.6:1.5))}}}function H_(i){const t=i.buffer.latest,{predictor:e,playerId:n}=i;if(i.spectating)i.watcher.observe(t,i.events),en.update(t,n,e.current,0,0),gc.update(t,e.map.name);else{if(e.reconcile(t,t.players[n]),i.watcher.observe(t,i.events),vt.setRouteMask(t.selfRoute),Mn.plan(t,n,e.current),Mn.version!==i.routeVersion){i.routeVersion=Mn.version;const s=Mn.targetKind===Wn.RUNNER;vt.setRoute(Mn.path,Mn.pathLength,Mn.split,s)}en.update(t,n,e.current,Mn.targetKind,Mn.targetDistance),en.lockOn(t,n,Mn.lockTarget)}if(_c.update(t,n),t.weather!==i.weather){const s=t.weather===rn.MONSOON;i.weather!==-1&&en.announceLine(s?"🌧️ Pune Monsoon rolls in!":"☀️ The rain has stopped."),i.weather=t.weather,Mt.setWeather(t.weather),vt.setMonsoon(s)}t.winner!==i.winner&&(i.winner!==Ye&&t.winner===Ye&&vt.startIntro(),i.winner=t.winner,i.finishStart=t.winner===Ye?0:performance.now(),t.winner!==Ye&&(i.scorer=F4(i)))}function F4({winner:i,scorer:t,playerId:e,mods:n}){return n&Ce.DERBY?i:Ws(t)===i?t:e>=0&&Ws(e)===i?e:i===J.AUTO?0:1}function G_(i){ms=i,It.radio=i,en.setRadio(i),Mt.setAudio(i,It.muted)}const h0=()=>({night:Mt.night,muted:It.muted,weather:Mt.weather,radio:ms,mods:yt?.mods??0});function V_(){!yt||yt.spectating||(os=(os+1)%zh.length,vt.setCameraMode(os),qb(os),en.announceLine(`📷 ${zh[os]}`))}function W_(i,t){const e=qs[t.mapId];i.playerId=t.playerId,i.mods=t.mods??0,i.vehicleClass=Ws(t.playerId,i.mods),i.spectating=!1,gc.hide(),X_(i,e,t.roomCode),It.startEngine(i.vehicleClass),It.radio=ms}function k4(i,t,e,n){i.playerId=-1,i.spectating=!0,i.mods=n,X_(i,qs[t],e),Mn.clearRoute(),Object.assign(Sn,{x:0,y:B_,z:-40,yaw:0}),gc.show(),It.radio=ms}function X_(i,t,e){i.predictor=new L_,i.predictor.map=t,i.watcher=new I_,i.weather=-1,i.winner=Ye,i.finishStart=0,i.lastTime=performance.now(),vt.setMap(t,(i.mods&Ce.SHUTTERS)!==0),vt.setNight(Mt.night),vt.setSelf(i.playerId),vt.setCameraMode(os);for(let n=0;n<Rt;n++)vt.setClass(n,Ws(n,i.mods));Mn.setMap(t),i.routeVersion=-1,vt.startIntro(),Mt.visible=!1,en.show(e,t,i.mods),_c.reset(),en.setRadio(ms),no(),document.activeElement?.blur(),Pe.enabled=!en.resultOpen,Kr.reset(),It.setPaused(!1),ja.showOnce()}function f0(i){yt?.career&&K_(),c0.reset(),yt=null,Pe.enabled=!1,Pe.reset(),sn.hide(),ja.close(),gc.hide(),vt.hideMatch(),en.hide(),z_(0),_c.reset(),Kr.reset(),Pe.locked=!1,It.stopEngine(),It.setPaused(!1),It.radio=!1,Mt.visible=!0,Mt.setMessage(i),Mt.setBusy(!1),Mt.onPreview()}let $l=null;function K_(){yt.connection.close(),document.body.classList.remove("career"),Mt.setNight($l.night),Mt.setWeather($l.weather),$l=null}function H4(i,t,e){yt?.career&&(K_(),en.hide(),sn.hide(),Pe.reset()),It.unlock(),$l={night:Mt.night,weather:Mt.weather},Mt.setNight(!!e.night),Mt.setWeather(i.weather);const n=new P_,s=q_(i.players[t].vehicleClass,n),r=new Ju(i,t,n,()=>H_(s));return s.connection=r,s.career=!0,yt=s,Yo=performance.now(),l0("start",{faction:s.vehicleClass,level:e.id}),W_(s,{playerId:t,mapId:e.map,roomCode:"",mods:i.mods}),i.players[t].skin=Mt.skinFor(s.vehicleClass),vt.setRoster(i.players.map(a=>a.id===t?{plate:Mt.plate,sticker:Mt.sticker,name:Mt.driverName}:{plate:"",sticker:0,name:""})),r}function q_(i,t){const e={career:!1,vehicleClass:i,buffer:t,predictor:new L_,watcher:new I_,events:z4(()=>e),playerId:0,seq:0,accumulator:0,lastTime:0,weather:-1,winner:Ye,scorer:0,finishStart:0,spectating:!1,mods:0};return e}function io(i){!yt?.connection.input.ready||en.resultOpen||c0.showingResult||(Pe.enabled=!i,Pe.reset(),i?sn.show(yt.vehicleClass,h0()):(sn.hide(),document.activeElement?.blur()),Td(),It.setPaused(i))}function G4(){const i=Mt.roomCode;if(i&&!/^[A-Z]{4}$/.test(i)){Mt.setMessage("Room codes are 4 letters.");return}It.unlock(),Mt.tilt&&no(),Mt.setBusy(!0),Mt.setMessage("Connecting…");const t=Mt.faction,e=new P_,n=q_(t,e),s={roomCode:i||null,vehicleClass:t,mapId:Mt.mapId,skin:Mt.skinFor(t),weather:Mt.weather,plate:Mt.plate,sticker:Mt.sticker,name:Mt.driverName,mods:Mt.mods,squad:Mt.squad};n.connection=new RI(s,e,{onJoined:r=>W_(n,r),onSpectating:({mapId:r,roomCode:a,mods:o})=>k4(n,r,a,o),onRoster:r=>vt.setRoster(r),onSnapshot:()=>H_(n),onNotice:r=>Mt.notify(r),onClosed:f0}),yt=n,Yo=performance.now(),l0("start",{faction:t,level:0})}function Y_(){if(!yt?.connection.input.ready)return;const i=performance.now(),t=i-yt.lastTime;yt.lastTime=i;const e=yt.connection instanceof Ju?yt.connection:null;if(e?.paused)return e.advance(0);yt.accumulator+=t;for(let n=0;n<b4&&yt.accumulator>=jl;n++)yt.accumulator-=jl,Pe.meter=yt.predictor.current.boost,Pe.pace=yt.predictor.current.speed/Fu(yt.vehicleClass,yt.mods).maxSpeed,Pe.read(La),La.seqNumber=++yt.seq,yt.connection.input.send(La),yt.spectating||yt.predictor.apply(La);yt.accumulator%=jl,e?.advance(t)}function V4(i){Pe.read(Lf),Sn.yaw-=Lf.steer*R4*i;const t=Lf.throttle*y4*i,e=yt.predictor.map.half;Sn.x=yf(Sn.x+Math.sin(Sn.yaw)*t,-e,e),Sn.z=yf(Sn.z+Math.cos(Sn.yaw)*t,-e,e),Sn.y=yf(Sn.y+Pe.lift*C4*i,L4,I4)}function W4(i,t,e,n){const{buffer:s,predictor:r,playerId:a,spectating:o}=i,c=s.latest,l=i.accumulator/jl,{previous:h}=r;yi.x=h.x+(r.current.x-h.x)*l,yi.z=h.z+(r.current.z-h.z)*l,yi.rotation=r.current.rotation;for(let M=0;M<c.playerCount;M++){const A=Sa[M];let b,g;M===a&&!n?(A.x=yi.x,A.z=yi.z,A.rotation=yi.rotation,b=r.current.turbo>0,g=H1(La.throttle,r.current.speed)):(s.pose(M,A),b=s.to.players[M].turbo,g=s.to.players[M].braking);const{chai:S,shielded:C,skin:y,taunt:I,vehicleClass:U,crown:D,plank:k,drafting:H,grumpy:X,helmet:B,misal:q}=c.players[M],W=M===a&&!n?r.current.air:s.from.players[M].air+(s.to.players[M].air-s.from.players[M].air)*s.alpha,Q=M===a&&!n?r.current.y:s.to.players[M].deck?qu(i.predictor.map,A.x,A.z,!0):0,ot=Pl[M]=Q+Wv(W);vt.setClass(M,U),vt.setSkin(M,y);const Ct=b||(M===a&&!n?r.current.boosting:s.to.players[M].boosting);vt.setNitro(M,Ct),vt.setVehicle(M,A.x,A.z,A.rotation,g,S,t,e,ot,Q),M===a&&z_(o||n?0:Ct?2:vt.speedRatio>.92?1:0),vt.decorate(M,D,k,H,t,B,q);const $t=i.predictor.map.flood;Cf[M]+=e,$t&&Cf[M]>B4&&Math.abs(A.x-f1[M])+Math.abs(A.z-u1[M])>.3&&(Cf[M]=0,f1[M]=A.x,u1[M]=A.z,A.x>$t[0]&&A.x<$t[2]&&A.z>$t[1]&&A.z<$t[3]&&vt.splash(A.x-Math.sin(A.rotation),A.z-Math.cos(A.rotation))),vt.setShield(M,A.x,A.z,C,t),vt.setBubble(M,A.x,A.z,X?Fa.length+1:I,t),b&&vt.smoke(M,A.x,A.z,A.rotation,e)}const f=s.from.serverTick+(s.to.serverTick-s.from.serverTick)*s.alpha+M1/1e3/xe;vt.setBus(f),vt.setStreet(c.street,f,t),vt.setSignals(c.serverTick,t);const{from:u,to:d,alpha:p}=s;vt.setVan(u.van.x+(d.van.x-u.van.x)*p,u.van.z+(d.van.z-u.van.z)*p,Ko(u.van.rotation,d.van.rotation,p));const _=(c.street&he.EBUS)!==0;vt.setEbus(_,u.street&he.EBUS?u.ebus+(d.ebus-u.ebus)*p:c.ebus,t),vt.props.setSnacks(c.snacks,t);const x=!o&&r.current.wading;x&&!d1&&_c.alert("💻 LAPTOP SAFE! WADING THROUGH!"),d1=x;for(let M=0;M<c.walkerCount;M++){const A=s.to.walkers[M],b=s.from.walkers[M];vt.setWalker(M,b.x+(A.x-b.x)*p,b.z+(A.z-b.z)*p,Ko(b.rotation,A.rotation,p),A.angry,t,A.bumped)}for(let M=0;M<oc;M++)vt.setTrap(M,c.traps[M]);vt.setNaka(c.naka);const m=c.unionTarget;!o&&c.players[a].vehicleClass===J.AUTO&&m!==cs&&c.players[m].hasPassenger?vt.setUnionTarget(!0,Sa[m].x,Pl[m],Sa[m].z,t):vt.setUnionTarget(!1);for(let M=0;M<ke;M++){const A=c.passengers[M],b=s.to.passengers[M],g=A.carrier===a||b.carrier===a?A:b,S=g.carrier===cs?null:Sa[g.carrier];let C=0;for(let y=0;y<M;y++){const I=s.to.passengers[y];I.state===Zt.CARRIED&&I.carrier===g.carrier&&(C=1)}vt.setPassenger(M,g.state,g.kind,g.x,g.z,S?S.x:0,S?S.z:0,S?S.rotation:0,S?vt.leanOf(g.carrier):0,g.progress,t,e,S?Pl[g.carrier]:0,C,g.owner,S?g.carrier:0)}for(let M=0;M<Br;M++){const A=s.to.chappals[M],b=s.from.chappals[M],g=b.owner===A.owner?s.alpha:1;vt.setChappal(M,A.owner!==Fi,b.x+(A.x-b.x)*g,b.z+(A.z-b.z)*g,t,A.owner!==Fi?Pl[A.owner]:0)}vt.setCrates(c.crates,t);for(let M=0;M<c.barricades.length;M++)vt.setBarricade(M,c.barricades[M]);const E=c.overtime&&!(c.mods&Ce.DERBY);if(vt.setBosses(E),E)for(let M=0;M<c.bosses.length;M++){const A=s.to.overtime?s.to.bosses[M]:c.bosses[M],b=s.from.overtime?s.from.bosses[M]:A,g=s.alpha,S=b.x+(A.x-b.x)*g,C=b.z+(A.z-b.z)*g;vt.setBoss(M,S,C,Ko(b.rotation,A.rotation,g),t)}if(n){const M=Sa[i.scorer];vt.orbit(M.x,M.z,(t-i.finishStart)*T4)}else o?(V4(e),vt.drone(Sn.x,Sn.y,Sn.z,Sn.yaw)):vt.chase(yi.x,yi.z,yi.rotation,e);o||n?Kr.rest():Kr.drive(c,a,r.current,La.steer,Sa,r.map,Mn,e),o?Mn.draw(c,a,Sn.x,Sn.z,Sn.yaw):Mn.draw(c,a,yi.x,yi.z,yi.rotation)}let g1=performance.now();function Z_(){requestAnimationFrame(Z_);let i=performance.now(),t=Math.min((i-g1)/1e3,.1);if(g1=i,Xr.active){Xr.frame(i,t),vt.render(i,t);return}Y_(),yt?.career&&c0.update();const e=yt?.finishStart??0,n=e>0&&i-e<Tg;if(n&&(i=e+(i-e)*h1,t*=h1),yt&&(yt.spectating||yt.predictor.ready)&&yt.buffer.sample(i)?W4(yt,i,t,n):vt.overview(i),yt&&!yt.spectating){const s=Kr.countdown(vt.introTime)>0;s!==Pe.locked&&(Pe.locked=s,Td())}vt.render(i,t)}Mt.onStart=G4;Mt.onGraphics=()=>vt.setPerformance(Mt.performance);vt.setPerformance(Mt.performance);Mt.onPreview=()=>{yt||(vt.setMap(qs[Mt.mapId],(Mt.mods&Ce.SHUTTERS)!==0),vt.setNight(Mt.night),vt.setMonsoon(Mt.weather===rn.MONSOON))};Z("pause").addEventListener("click",()=>io(!0));window.addEventListener("keydown",i=>{if(!(i.repeat||!yt||c0.showingResult)){if(ja.isOpen){i.code==="Escape"&&ja.close();return}if(i.code==="KeyV"&&!yt.spectating&&!sn.open&&!i.ctrlKey&&!i.metaKey)return V_();i.code!=="Escape"&&i.code!=="KeyP"||(i.preventDefault(),io(!sn.open))}});en.onCamera=V_;Z("naka").addEventListener("pointerdown",()=>Pe.naka());const j_=()=>{yt&&Mn.toggle()};Z("minimap").addEventListener("pointerdown",i=>{const t=yt?.buffer.latest;t&&Mn.pick(t,yt.playerId,i.offsetX,i.offsetY)||j_()});const $_=()=>{const i=yt?.buffer.latest;i&&!yt.spectating&&Mn.cycleLock(i)};Z("lock-target").addEventListener("pointerdown",$_);window.addEventListener("keydown",i=>{i.code==="KeyT"&&!i.repeat&&!(i.target instanceof HTMLInputElement)&&$_()});window.addEventListener("keydown",i=>{i.code==="KeyM"&&!i.repeat&&!(i.target instanceof HTMLInputElement)&&j_()});sn.onResume=()=>io(!1);sn.onSwitch=()=>{if(!yt)return;const i=yt.vehicleClass===J.BIKE?J.AUTO:J.BIKE;yt.connection.switchFaction(i,Mt.skinFor(i)),io(!1)};sn.onNight=()=>{yt&&(Mt.setNight(!Mt.night),vt.setNight(Mt.night),sn.refresh(yt.vehicleClass,h0()))};sn.onWeather=()=>{yt?.connection.setWeather(Mt.weather===rn.MONSOON?rn.CLEAR:rn.MONSOON),io(!1)};sn.onRadio=()=>{yt&&(G_(!ms),sn.refresh(yt.vehicleClass,h0()))};en.onRadio=()=>G_(!ms);Z("mute-toggle").addEventListener("click",()=>{It.muted=!It.muted,Mt.setAudio(ms,It.muted),Z("mute-toggle").setAttribute("aria-pressed",String(It.muted))});sn.onMute=()=>{yt&&(It.muted=!It.muted,Mt.setAudio(ms,It.muted),sn.refresh(yt.vehicleClass,h0()))};sn.onQuit=()=>{yt?.connection.close(),f0("You left the match.")};Z("tutorial-start").addEventListener("click",()=>{yt||(Mt.closeSettings(),It.unlock(),Mt.visible=!1,vt.setNight(Mt.night),vt.setMonsoon(!1),vt.setCameraMode(os),no(),document.activeElement?.blur(),Xr.start())});Xr.onExit=()=>{Mt.visible=!0,Mt.onPreview()};Mt.onAudio=()=>{ms=Mt.radio,It.muted=Mt.muted};Z("shutters-toggle").addEventListener("change",()=>Mt.onPreview());Mt.onHorn=i=>{It.unlock(),It.hornStyle=i,It.horn(J.BIKE)};window.addEventListener("keydown",i=>{!Xr.active||i.repeat||(i.code==="Escape"?Xr.exit():i.code==="KeyV"&&(os=(os+1)%zh.length,vt.setCameraMode(os)))});const _1=new URLSearchParams(location.search).get("room");_1&&Mt.invite(_1);Mt.onPreview();LI(Z("install"),i=>Mt.notify(i));DI(i=>Mt.notify(i));setInterval(Y_,E4);requestAnimationFrame(Z_);
