var Il=Object.defineProperty;var Ul=(s,e,t)=>e in s?Il(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var P=(s,e,t)=>Ul(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Fi="web";class Nl{constructor(){P(this,"id",Fi);P(this,"memoryStore",new Map);P(this,"storageReady",!1);P(this,"dyArchiveLoaded",!1);P(this,"dyArchiveTimer",null);P(this,"dyLastVibrateAt",0);P(this,"preparedPosterPath",null);P(this,"preparedPosterSource",null)}get isXhs(){return Fi==="xhs"}get isDouyin(){return Fi==="douyin"}get isWeb(){return Fi==="web"}getPlatformName(){return"网页版"}async preloadStorageKeys(e){if(!this.storageReady){this.storageReady=!0;try{for(const t of e){const n=window.localStorage.getItem(t);n!==null&&this.memoryStore.set(t,n)}}catch{}}}storageGet(e){if(this.memoryStore.has(e))return this.memoryStore.get(e)??null;try{const t=window.localStorage.getItem(e);return t!==null&&this.memoryStore.set(e,t),t}catch{return null}return null}storageSet(e,t){this.memoryStore.set(e,t);{try{window.localStorage.setItem(e,t)}catch{}return}}vibrate(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}async shareChallenge(e){try{const t=new URL(window.location.href);if(t.searchParams.set("seed",e),navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t.toString()),"copied"}catch{}return"manual"}preparePosterTempFile(e){this.preparedPosterPath=null,this.preparedPosterSource=e}bindSavePosterButton(e,t,n,i){{e.addEventListener("click",()=>{try{const r=document.createElement("a");r.href=t(),r.download=n,document.body.appendChild(r),r.click(),r.remove(),i("已开始下载海报 PNG")}catch{i("请长按或右键保存海报图片")}});return}}getDailySeedFromUrl(){try{const t=new URLSearchParams(window.location.search).get("seed");if(t&&t.trim().length>0&&t.length<=32)return t.trim()}catch{}return null}}const nt=new Nl;class Fl{constructor(){P(this,"ctx",null);P(this,"noiseBuf",null);P(this,"enabled",!0);P(this,"voiceEnabled",!1);P(this,"lastTickAt",0);P(this,"ambientTimer",null);P(this,"ambientStep",0);P(this,"currentZoneId","table");this.syncFromStorage()}syncFromStorage(){nt.storageGet("jing_daren_sound")==="0"?this.enabled=!1:nt.storageGet("jing_daren_sound")==="1"&&(this.enabled=!0),this.voiceEnabled=nt.storageGet("jing_daren_voice")==="1"}isEnabled(){return this.enabled}isVoiceEnabled(){return this.voiceEnabled}toggle(){return this.enabled=!this.enabled,nt.storageSet("jing_daren_sound",this.enabled?"1":"0"),this.enabled?(this.unlock(),this.playClick(),this.startAmbient()):(this.stopAmbient(),this.cancelSpeech()),this.enabled}toggleVoice(){return this.voiceEnabled=!this.voiceEnabled,nt.storageSet("jing_daren_voice",this.voiceEnabled?"1":"0"),this.voiceEnabled?this.enabled&&this.speak("人声已开",1.15,1):this.cancelSpeech(),this.voiceEnabled}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.buildNoiseBuffer())}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.enabled&&this.ambientTimer===null&&this.ctx&&this.startAmbient()}setSceneZone(e){this.currentZoneId=e}buildNoiseBuffer(){const e=this.ctx;if(!e)return;const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;this.noiseBuf=n}startAmbient(){if(this.ambientTimer!==null)return;const e=()=>{if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;const t=this.currentZoneId;let n,i=1150,r=.022;t==="underworld"||t==="tomb"?(n=[220,261.63,293.66,329.63,392,440],i=1550,r=.018):t==="cellar"||t==="sewer"?(n=[293.66,329.63,392,440,523.25],i=1320,r=.019):(n=[261.63,293.66,329.63,392,440,523.25],i=1080,r=.021);const a=[0,2,3,5,4,2,1,3],o=a[this.ambientStep%a.length]%n.length,l=n[o]*(this.ambientStep%16>=8?1:.5);this.pluckGuzheng(l,r,t==="underworld"||t==="tomb"?1.8:1.15),(t==="sewer"||t==="cellar")&&this.ambientStep%5===2&&this.playWaterDrop(),this.ambientStep++,this.ambientTimer=window.setTimeout(e,i)};this.ambientTimer=window.setTimeout(e,500)}stopAmbient(){this.ambientTimer!==null&&(window.clearTimeout(this.ambientTimer),this.ambientTimer=null)}pluckGuzheng(e,t,n){const i=this.ctx;if(!i)return;const r=i.currentTime,a=i.createOscillator(),o=i.createOscillator(),l=i.createBiquadFilter(),c=i.createGain();a.type="triangle",o.type="sawtooth",a.frequency.setValueAtTime(e,r),o.frequency.setValueAtTime(e*2,r),l.type="lowpass",l.frequency.setValueAtTime(e*5.2,r),l.frequency.exponentialRampToValueAtTime(e*1.1,r+n*.7),c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(t,r+.015),c.gain.exponentialRampToValueAtTime(6e-4,r+n);const h=i.createGain();h.gain.value=.25,a.connect(l),o.connect(h).connect(l),l.connect(c).connect(i.destination),a.start(r),o.start(r),a.stop(r+n+.05),o.stop(r+n+.05)}playWaterDrop(){const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(1480,t+.09),i.gain.setValueAtTime(.02,t),i.gain.exponentialRampToValueAtTime(6e-4,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.16)}speak(e,t=1.15,n=.92){if(!(!this.enabled||!this.voiceEnabled))try{const i=window.speechSynthesis;if(!i)return;i.cancel();const r=new SpeechSynthesisUtterance(e);r.lang="zh-CN",r.rate=t,r.pitch=n,r.volume=.78;const a=i.getVoices(),o=a.find(l=>l.lang.toLowerCase().startsWith("zh-cn"))||a.find(l=>l.lang.toLowerCase().startsWith("zh"));o&&(r.voice=o),i.speak(r)}catch{}}cancelSpeech(){try{window.speechSynthesis?.cancel()}catch{}}vibrate(e){this.enabled&&nt.vibrate(e)}playClick(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(620,t),n.frequency.exponentialRampToValueAtTime(860,t+.045),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.075),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.085)}playCue(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;[0,.11].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type="triangle";const o=t+n;r.frequency.setValueAtTime(i===0?780:1040,o),r.frequency.exponentialRampToValueAtTime(i===0?390:520,o+.055),a.gain.setValueAtTime(i===0?.14:.18,o),a.gain.exponentialRampToValueAtTime(8e-4,o+.075),r.connect(a).connect(e.destination),r.start(o),r.stop(o+.085)}),this.vibrate(14)}playDrum(e){if(!this.enabled)return;this.unlock();const t=this.ctx;if(!t)return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine";const a=e===3?168:e===2?128:108;if(i.frequency.setValueAtTime(a*1.65,n),i.frequency.exponentialRampToValueAtTime(a*.52,n+.19),r.gain.setValueAtTime(e===3?.36:.25,n),r.gain.exponentialRampToValueAtTime(8e-4,n+(e===3?.28:.22)),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.3),this.noiseBuf){const c=t.createBufferSource();c.buffer=this.noiseBuf;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=e===3?1400:880,h.Q.value=1.4;const m=t.createGain();m.gain.setValueAtTime(e===3?.18:.1,n),m.gain.exponentialRampToValueAtTime(8e-4,n+.07),c.connect(h).connect(m).connect(t.destination),c.start(n),c.stop(n+.08)}const o=t.createOscillator(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(e===3?980:680,n),o.frequency.exponentialRampToValueAtTime(280,n+.045),l.gain.setValueAtTime(e===3?.16:.09,n),l.gain.exponentialRampToValueAtTime(8e-4,n+.055),o.connect(l).connect(t.destination),o.start(n),o.stop(n+.06),e===1&&this.speak("敬",1.15,.9),e===2&&this.speak("大",1.05,.95),e===3&&this.speak("人！",1.3,1.1)}playPressDown(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;if(this.noiseBuf){const n=e.createBufferSource();n.buffer=this.noiseBuf;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(260,t+.09);const r=e.createGain();r.gain.setValueAtTime(.065,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.1),n.connect(i).connect(r).connect(e.destination),n.start(t),n.stop(t+.11)}this.vibrate(10)}playRelease(){if(!this.enabled)return;const e=this.ctx;if(!e||e.state!=="running")return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(220,t+.04),i.gain.setValueAtTime(.045,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.05),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.055)}playHoldTick(e){if(!this.enabled)return;const t=performance.now();if(t-this.lastTickAt<85)return;this.lastTickAt=t;const n=this.ctx;if(!n||n.state!=="running")return;const i=n.currentTime,r=n.createOscillator(),a=n.createGain();r.type="triangle";const o=260+Math.min(280,e*4.2);r.frequency.setValueAtTime(o,i),r.frequency.exponentialRampToValueAtTime(o*.72,i+.03),a.gain.setValueAtTime(.022,i),a.gain.exponentialRampToValueAtTime(6e-4,i+.035),r.connect(a).connect(n.destination),r.start(i),r.stop(i+.04)}playEnterZone(e){if(!this.enabled)return;const t=this.ctx;if(!t||t.state!=="running")return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine";const a=e?1318.5:1046.5;i.frequency.setValueAtTime(a,n),r.gain.setValueAtTime(.055,n),r.gain.exponentialRampToValueAtTime(6e-4,n+.22),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.24),this.vibrate(12)}playClink(e){if(!this.enabled)return;this.unlock();const t=this.ctx;if(!t)return;const n=t.currentTime,i=e?1560:1380;if([1,2.76,5.4].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(i*a,n),c.gain.setValueAtTime(.14/(o+1),n),c.gain.exponentialRampToValueAtTime(6e-4,n+(e?.85:.52)/(o*.5+1)),l.connect(c).connect(t.destination),l.start(n),l.stop(n+.92)}),this.noiseBuf){const a=t.createBufferSource();a.buffer=this.noiseBuf;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=3200;const l=t.createGain();l.gain.setValueAtTime(.14,n),l.gain.exponentialRampToValueAtTime(8e-4,n+.025),a.connect(o).connect(l).connect(t.destination),a.start(n),a.stop(n+.03)}e&&([523.25,659.25,783.99,1046.5,1318.5].forEach((a,o)=>{window.setTimeout(()=>this.pluckGuzheng(a,.065,.75),40+o*50)}),this.speak("绝妙！",1.25,1.15)),this.vibrate(e?[22,20,38]:22)}playPromote(){if(!this.enabled)return;this.unlock(),[523.25,659.25,783.99,1046.5].forEach((t,n)=>{window.setTimeout(()=>this.pluckGuzheng(t,.075,.8),n*65)})}playFailHigh(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;if([164,219,287,369].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type=i===0?"sawtooth":"square",r.frequency.setValueAtTime(n*1.04,t),r.frequency.exponentialRampToValueAtTime(n*.86,t+.75),a.gain.setValueAtTime(.065/(i*.4+1),t),a.gain.exponentialRampToValueAtTime(8e-4,t+.78),r.connect(a).connect(e.destination),r.start(t),r.stop(t+.82)}),this.noiseBuf){const n=e.createBufferSource();n.buffer=this.noiseBuf;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=650;const r=e.createGain();r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.38),n.connect(i).connect(r).connect(e.destination),n.start(t),n.stop(t+.4)}this.speak("大不敬！",1.05,.72),this.vibrate([85,35,130])}playFailLow(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(135,t+.52),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.55),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.58),this.speak("落空啦！",1.15,1.05),this.vibrate([55,45,95])}playPardon(){this.enabled&&(this.unlock(),[440,587.33,880,1174.66].forEach((e,t)=>{window.setTimeout(()=>this.pluckGuzheng(e,.1,1.15),t*85)}),this.speak("免罪金牌！",1.1,1),this.vibrate([40,30,40,30,70]))}playFeint(){if(!this.enabled)return;const e=this.ctx;if(!e||e.state!=="running")return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(700,t+.12),i.gain.setValueAtTime(.075,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.16),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.18)}}const os=[{id:"first_toast",stamp:"初饮",name:"初入官场",desc:"完成首次敬酒碰杯",rarity:"common"},{id:"under_table",stamp:"钻桌",name:"桌底寻鞋",desc:"下潜至八仙桌底（40cm+）",rarity:"common"},{id:"rookie_freeze",stamp:"呆若",name:"愣头青",desc:"一动不动输给从九品巡检",rarity:"common"},{id:"high_miss",stamp:"失仪",name:"案上失仪",desc:"因「大不敬」惨遭散席",rarity:"common"},{id:"low_miss",stamp:"扑空",name:"捞月落空",desc:"压太低挥空导致散席",rarity:"common"},{id:"perfect_3",stamp:"巧手",name:"丹书铁券",desc:"攒满 3 次绝妙获得免罪金牌",rarity:"rare"},{id:"pardon_used",stamp:"免死",name:"逢凶化吉",desc:"触发免罪金牌逃过散席",rarity:"rare"},{id:"inspector_win",stamp:"钦差",name:"钦差赏识",desc:"成功接住「钦差巡宴」连升两级",rarity:"rare"},{id:"emperor_disguise",stamp:"识驾",name:"识破圣驾",desc:"在「微服私访」中稳稳接杯",rarity:"rare"},{id:"cellar_reach",stamp:"地窖",name:"地窖酒仙",desc:"深度突破 120cm 进入酒楼地窖",rarity:"rare"},{id:"beat_emperor",stamp:"伴君",name:"午门幸存者",desc:"与「至尊·圣上」碰杯成功",rarity:"epic"},{id:"underworld_reach",stamp:"九幽",name:"阎王座上宾",desc:"喝穿 650cm 抵达九幽阎王殿",rarity:"epic"}],ca="guan_kanpai_achievements_v1";function Fa(){try{const s=nt.storageGet(ca);if(!s)return new Set;const e=JSON.parse(s);return Array.isArray(e)?new Set(e):new Set}catch{return new Set}}function Ol(s){try{nt.storageSet(ca,JSON.stringify([...s]))}catch{}}const Oi=[{id:"table",name:"宴桌之上",minCm:0,maxCm:40,endTitle:"【案上失仪者】",bgTop:"#2d160e",bgMid:"#452214",bgBot:"#29130b",accent:"#f0b94b",lanternColor:"#e84a27",desc:"红木八仙桌，灯笼暖酒香"},{id:"under_table",name:"八仙桌底",minCm:40,maxCm:120,endTitle:"【桌底潜行客】",bgTop:"#20100a",bgMid:"#301a11",bgBot:"#1b0d08",accent:"#d99a3e",lanternColor:"#c93c22",desc:"穿过雕花桌板，脚边官靴林立"},{id:"cellar",name:"酒楼地窖",minCm:120,maxCm:240,endTitle:"【地窖偷香仙】",bgTop:"#1c1816",bgMid:"#2e2621",bgBot:"#171210",accent:"#c97e42",lanternColor:"#d97625",desc:"红布泥封女儿红，满屋陈酿香"},{id:"sewer",name:"地下暗渠",minCm:240,maxCm:400,endTitle:"【暗渠摸鱼臣】",bgTop:"#121d21",bgMid:"#1c2f36",bgBot:"#0d1518",accent:"#5ca9b8",lanternColor:"#d98836",desc:"青石砖拱火把摇曳，暗流潺潺"},{id:"tomb",name:"秦陵地宫",minCm:400,maxCm:650,endTitle:"【喝穿地宫之臣】",bgTop:"#1c1914",bgMid:"#2d2820",bgBot:"#14120e",accent:"#b89f68",lanternColor:"#56c496",desc:"长明幽灯照陶俑，古陵敬千杯"},{id:"underworld",name:"九幽阎王殿",minCm:650,maxCm:99999,endTitle:"【九幽敬酒第一人】",bgTop:"#1a0c12",bgMid:"#2d111a",bgBot:"#10060a",accent:"#f05c6e",lanternColor:"#ff3b5c",desc:"一路喝穿地府，阎王也要让半分"}];function ki(s){for(let e=Oi.length-1;e>=0;e--)if(s>=Oi[e].minCm)return Oi[e];return Oi[0]}const ii=[{id:1,grade:"从九品",title:"巡检",fullTitle:"从九品·巡检",sleeveMain:"#527366",sleeveDark:"#31473e",sleeveTrim:"#8ea89c",sleeveAccent:"#b8ccc2",vessel:"clay",reactionDelay:.55,pressSpeed:19,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["同僚客气，先请！","卑职新来，请多关照"],linesYield:["哎呀使不得！","岂敢高过兄台"],linesFeint:["再来半分！"],linesWin:["痛快！好酒量！","兄台好礼数"],linesLoseHigh:["咦？兄台这是何意","杯子压太高啦"],linesLoseLow:["哎哟扑了个空！","兄台手滑太猛啦"]},{id:2,grade:"正九品",title:"主簿",fullTitle:"正九品·主簿",sleeveMain:"#467a5c",sleeveDark:"#274a36",sleeveTrim:"#8ac09e",sleeveAccent:"#c4e0cd",vessel:"clay",reactionDelay:.52,pressSpeed:21,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["记账的也懂礼数","慢点压，莫急"],linesYield:["使不得使不得！","账房不能居上"],linesFeint:["还差一点！"],linesWin:["记上一笔佳话！","不错不错"],linesLoseHigh:["这杯我记账上了","比我还高？"],linesLoseLow:["这都钻哪去了？","够不着呀！"]},{id:3,grade:"从八品",title:"县丞",fullTitle:"从八品·县丞",sleeveMain:"#367565",sleeveDark:"#1c473c",sleeveTrim:"#79bdac",sleeveAccent:"#bde3d9",vessel:"clay",reactionDelay:.49,pressSpeed:23,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["县衙薄酒，将就喝","看准了再压"],linesYield:["贤弟过谦了！","让我再低一寸"],linesFeint:["再压一点点！"],linesWin:["果然是个人才！","清爽！"],linesLoseHigh:["连县丞都敢压？","礼数欠佳啊"],linesLoseLow:["桌底下有银子？","空了空了！"]},{id:4,grade:"正八品",title:"教谕",fullTitle:"正八品·教谕",sleeveMain:"#2d6a56",sleeveDark:"#173e31",sleeveTrim:"#6fb39a",sleeveAccent:"#e2c57e",vessel:"celadon",reactionDelay:.47,pressSpeed:25,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"slow",linesIdle:["酒席亦讲孔孟礼","莫慌，稳住气息"],linesYield:["斯文人哪敢居上","你低我也低"],linesFeint:["且慢，礼未至！"],linesWin:["深得礼仪三昧！","可造之材"],linesLoseHigh:["有辱斯文啊！","尊卑有序懂否"],linesLoseLow:["过犹不及也！","太过谦卑反失态"]},{id:5,grade:"从七品",title:"经历",fullTitle:"从七品·经历",sleeveMain:"#336b7a",sleeveDark:"#1b3e47",sleeveTrim:"#80b5c4",sleeveAccent:"#d9c68a",vessel:"celadon",reactionDelay:.44,pressSpeed:27,feintChance:.08,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["公事繁多，痛饮一杯","今日不醉不归"],linesYield:["哎哟，别让啦","本官不能输阵"],linesFeint:["嘿，没完呢！"],linesWin:["够意思！干了！","好身手！"],linesLoseHigh:["胆子见长嘛","竟然高过我？"],linesLoseLow:["捞月亮去了？","挥空啦！"]},{id:6,grade:"正七品",title:"知县",fullTitle:"正七品·知县",sleeveMain:"#2d5c88",sleeveDark:"#163552",sleeveTrim:"#8fb9e0",sleeveAccent:"#e8c468",vessel:"porcelain",reactionDelay:.42,pressSpeed:29,feintChance:.14,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["今夜无礼讲，放开喝","贤弟请吧"],linesYield:["使不得，贤弟过谦","岂敢岂敢！"],linesFeint:["且慢，再低半分！"],linesWin:["哦？颇懂门道嘛","来年考评加分！"],linesLoseHigh:["好大的胆子！","竟敢高过父母官？"],linesLoseLow:["人呢？钻桌底了？","这也太低了些"]},{id:7,grade:"从六品",title:"通判",fullTitle:"从六品·通判",sleeveMain:"#31548a",sleeveDark:"#192e4f",sleeveTrim:"#9ab4db",sleeveAccent:"#e8c876",vessel:"porcelain",reactionDelay:.39,pressSpeed:31,feintChance:.18,fakeHumbleChance:.1,wobbleAmp:0,tempo:"fast",linesIdle:["速战速决，本官赶差","跟上我的节拍"],linesYield:["慢着慢着！","这杯我必须低"],linesFeint:["虚晃一枪，看招！"],linesWin:["干脆利落！","不错，跟得紧"],linesLoseHigh:["连我这关都过不了","没看准呢"],linesLoseLow:["慌什么？过头了！","白白洒了好酒"]},{id:8,grade:"正六品",title:"主事",fullTitle:"正六品·主事",sleeveMain:"#334685",sleeveDark:"#1a264d",sleeveTrim:"#a8b8e6",sleeveAccent:"#f0ce6e",vessel:"porcelain",reactionDelay:.37,pressSpeed:33,feintChance:.22,fakeHumbleChance:.14,wobbleAmp:.45,tempo:"normal",linesIdle:["京官酒局，讲究火候","手稍微有点晃…"],linesYield:["不敢当不敢当","还是我低些"],linesFeint:["以为停了？嘿！"],linesWin:["京城混得开啊","有两下子！"],linesLoseHigh:["规矩忘了不成？","来年述职再聊"],linesLoseLow:["怎么趴地上去了","扑空可不好看"]},{id:9,grade:"从五品",title:"同知",fullTitle:"从五品·同知",sleeveMain:"#9c363e",sleeveDark:"#591b20",sleeveTrim:"#e09fa4",sleeveAccent:"#f0cc6c",vessel:"jade",reactionDelay:.34,pressSpeed:35,feintChance:.26,fakeHumbleChance:.18,wobbleAmp:.55,tempo:"normal",linesIdle:["绯袍饮酒，步步惊心","切莫急躁"],linesYield:["好说好说！","再让一分！"],linesFeint:["老夫再低三寸！"],linesWin:["确实稳重！","好一个后生！"],linesLoseHigh:["放肆！高过五品？","好不晓事！"],linesLoseLow:["太低反显谄媚了","够不到啦！"]},{id:10,grade:"正五品",title:"郎中",fullTitle:"正五品·郎中",sleeveMain:"#a62d36",sleeveDark:"#61161b",sleeveTrim:"#e3b286",sleeveAccent:"#f5d06a",vessel:"jade",reactionDelay:.32,pressSpeed:37,feintChance:.3,fakeHumbleChance:.22,wobbleAmp:.65,tempo:"slow",linesIdle:["急什么…慢慢喝…","看你沉得住气否"],linesYield:["岂敢受你此礼","老夫还撑得住"],linesFeint:["且慢，还没到底！"],linesWin:["心性极佳！","配得上这杯羊脂玉"],linesLoseHigh:["哼，到底还是嫩了","高半分也是失礼"],linesLoseLow:["一惊一乍，扑空了","白瞎这壶女儿红"]},{id:11,grade:"从四品",title:"知府",fullTitle:"从四品·知府",sleeveMain:"#b82d26",sleeveDark:"#6b1612",sleeveTrim:"#d8dce3",sleeveAccent:"#f5cc64",vessel:"bronze",reactionDelay:.29,pressSpeed:39,feintChance:.34,fakeHumbleChance:.26,wobbleAmp:.72,tempo:"fast",linesIdle:["一府之长，雷厉风行","手速可得跟上！"],linesYield:["哇，这小子厉害","本府绝不输面子"],linesFeint:["看好了，再降！"],linesWin:["不愧是栋梁之才！","好酒！"],linesLoseHigh:["目无尊长！","本府记下你了！"],linesLoseLow:["吓得杯子掉了？","差得远呢！"]},{id:12,grade:"正四品",title:"少卿",fullTitle:"正四品·少卿",sleeveMain:"#bf2620",sleeveDark:"#6e120e",sleeveTrim:"#f2c864",sleeveAccent:"#ffe294",vessel:"bronze",reactionDelay:.27,pressSpeed:41,feintChance:.36,fakeHumbleChance:.28,wobbleAmp:.8,tempo:"normal",linesIdle:["朝堂酒席，如履薄冰","屏息凝神吧"],linesYield:["绝妙的压杯！","老夫也拼了"],linesFeint:["嘿嘿，没猜到吧！"],linesWin:["妙哉妙哉！","好一手分寸！"],linesLoseHigh:["公堂之上见分晓","敢压少卿一头？"],linesLoseLow:["过低则失体统","扑了个大空！"]},{id:13,grade:"从三品",title:"盐运使",fullTitle:"从三品·盐运使",sleeveMain:"#633380",sleeveDark:"#361947",sleeveTrim:"#d8dbe6",sleeveAccent:"#f2cd6d",vessel:"enamel",reactionDelay:.24,pressSpeed:43,feintChance:.4,fakeHumbleChance:.3,wobbleAmp:.88,tempo:"slow",linesIdle:["银子多，规矩更多","喝这杯得看准时机"],linesYield:["哎呦好险好险","看我再压三分"],linesFeint:["盐商都不敢这么押！"],linesWin:["这手艺值万两银子","痛快痛快！"],linesLoseHigh:["你这是砸场子呢？","礼数不到位啊"],linesLoseLow:["想捞盐引去了？","挥空咯！"]},{id:14,grade:"正三品",title:"侍郎",fullTitle:"正三品·侍郎",sleeveMain:"#5a247a",sleeveDark:"#2f1042",sleeveTrim:"#f2c864",sleeveAccent:"#ffe28f",vessel:"enamel",reactionDelay:.22,pressSpeed:45,feintChance:.42,fakeHumbleChance:.32,wobbleAmp:.92,tempo:"fast",linesIdle:["紫袍玉带，不容差池","跟紧本侍郎！"],linesYield:["真能熬啊你","岂能教你占先！"],linesFeint:["还差最后一下！"],linesWin:["不错，荐你入阁！","好定力！"],linesLoseHigh:["侍郎面前岂容僭越","明日递折子吧"],linesLoseLow:["手抖过头了！","失仪失仪！"]},{id:15,grade:"从二品",title:"巡抚",fullTitle:"从二品·巡抚",sleeveMain:"#8f1d32",sleeveDark:"#4f0c18",sleeveTrim:"#f5cc64",sleeveAccent:"#ffe399",vessel:"jade",reactionDelay:.2,pressSpeed:47,feintChance:.44,fakeHumbleChance:.34,wobbleAmp:.96,tempo:"fast",linesIdle:["封疆大吏，杀伐果断","快跟上！"],linesYield:["好胆色！","看谁压得更低！"],linesFeint:["军中突袭，看杯！"],linesWin:["虎父无犬子！","佩服佩服！"],linesLoseHigh:["敢在我辖区撒野？","拖出去醒酒！"],linesLoseLow:["杯子挖地道去了？","空了！"]},{id:16,grade:"正二品",title:"尚书",fullTitle:"正二品·尚书",sleeveMain:"#7d1424",sleeveDark:"#420811",sleeveTrim:"#ffcf5c",sleeveAccent:"#fff0ad",vessel:"enamel",reactionDelay:.18,pressSpeed:49,feintChance:.46,fakeHumbleChance:.36,wobbleAmp:1,tempo:"slow",linesIdle:["老夫阅人无数…","别以为稳了…"],linesYield:["小狐狸挺难缠！","绝妙！我也压！"],linesFeint:["岂敢岂敢，再低！"],linesWin:["堪当大任！","老夫服气！"],linesLoseHigh:["还嫩了三十年！","无礼至极！"],linesLoseLow:["太急躁了年轻人","扑空丢人现眼！"]},{id:17,grade:"从一品",title:"少师",fullTitle:"从一品·少师",sleeveMain:"#2e2b3d",sleeveDark:"#161421",sleeveTrim:"#f5c85b",sleeveAccent:"#ffe8a3",vessel:"dragon",reactionDelay:.17,pressSpeed:51,feintChance:.48,fakeHumbleChance:.38,wobbleAmp:1.05,tempo:"normal",linesIdle:["两朝元老，微醺而已","试你几分深浅"],linesYield:["居然逼退老夫","再来再来！"],linesFeint:["老夫还能再弯腰！"],linesWin:["国之柱石也！","精妙绝伦！"],linesLoseHigh:["荒唐！欺师灭祖？","罚俸三年！"],linesLoseLow:["礼过则谄啊！","够不到咯！"]},{id:18,grade:"正一品",title:"宰相",fullTitle:"正一品·宰相",sleeveMain:"#1e2130",sleeveDark:"#0d0f18",sleeveTrim:"#ffd159",sleeveAccent:"#fff2b3",vessel:"dragon",reactionDelay:.16,pressSpeed:53,feintChance:.5,fakeHumbleChance:.4,wobbleAmp:1.1,tempo:"slow",linesIdle:["一人之下，万人之上","这一杯关乎前程"],linesYield:["果然是个老狐狸","好！陪你到底！"],linesFeint:["且慢，相府再让！"],linesWin:["后生可畏，荐于圣上","绝世酒才！"],linesLoseHigh:["你这乌纱不想要了？","好个大胆狂徒！"],linesLoseLow:["相爷都够不着你！","钻桌底算怎么回事"]},{id:19,grade:"至尊",title:"圣上",fullTitle:"至尊·圣上",sleeveMain:"#d9a416",sleeveDark:"#8a6006",sleeveTrim:"#fff2a6",sleeveAccent:"#c4241f",vessel:"dragon",reactionDelay:.15,pressSpeed:56,feintChance:.52,fakeHumbleChance:.42,wobbleAmp:1.1,tempo:"fast",linesIdle:["伴君如伴虎，敬朕吧","莫让朕失望！"],linesYield:["爱卿好胆识！","朕竟被逼低了？"],linesFeint:["朕赐你个惊喜！"],linesWin:["平身！封赏！","天下第一酒臣！"],linesLoseHigh:["大胆！推出午门！","竟敢高过天子！"],linesLoseLow:["护驾！爱卿钻地了？","滑稽！退下吧！"]}],Ds=[{grade:"太上",title:"太上皇",fullTitle:"太上·太上皇",sleeveMain:"#c98818",sleeveDark:"#754906",sleeveTrim:"#fff0ad",sleeveAccent:"#a81f24",vessel:"dragon",reactionDelay:.145,pressSpeed:58,feintChance:.54,fakeHumbleChance:.42,wobbleAmp:1.12,tempo:"slow",linesIdle:["朕退位了，酒可没退","陪老头子喝到地老"],linesYield:["好小子真能压","不服老！再低！"],linesFeint:["哎哟闪着腰还要压！"],linesWin:["比当今那小子强！","痛快！"],linesLoseHigh:["连太上皇都敢欺？","打入冷宫喝白水！"],linesLoseLow:["都挖进龙脉了！","挥空啦！"]},{grade:"仙界",title:"凌霄玉帝",fullTitle:"仙界·凌霄玉帝",sleeveMain:"#e0b83a",sleeveDark:"#876912",sleeveTrim:"#ffffff",sleeveAccent:"#69b8ff",vessel:"dragon",reactionDelay:.14,pressSpeed:60,feintChance:.56,fakeHumbleChance:.44,wobbleAmp:1.15,tempo:"fast",linesIdle:["喝穿九幽，惊动凌霄","接朕一杯琼浆"],linesYield:["天庭都得敬你三分","再降三丈！"],linesFeint:["瑶池法术，再低！"],linesWin:["封你为敬酒真君！","仙酿管够！"],linesLoseHigh:["天条不容僭越！","罚你下凡醒酒！"],linesLoseLow:["掉回人间去了！","空也！"]},{grade:"酒仙",title:"混沌酒仙",fullTitle:"无尽·混沌酒仙",sleeveMain:"#6952ad",sleeveDark:"#362666",sleeveTrim:"#ffe078",sleeveAccent:"#7ce5ff",vessel:"dragon",reactionDelay:.14,pressSpeed:62,feintChance:.58,fakeHumbleChance:.45,wobbleAmp:1.18,tempo:"normal",linesIdle:["古来圣贤皆寂寞","惟有低杯留其名！"],linesYield:["逢敌手矣！哈哈！","乾坤都跟着压低！"],linesFeint:["醉里乾坤，突降！"],linesWin:["千杯不醉万丈深！","绝代酒神！"],linesLoseHigh:["道心未稳啊","杯高一寸差千里"],linesLoseLow:["压穿混沌了！","哈哈哈扑空啦！"]}],Oa=ii[18];function hn(s){if(s<=ii.length)return ii[Math.max(0,s-1)];const e=(s-ii.length-1)%Ds.length,t=Ds[e],n=Math.floor((s-ii.length-1)/Ds.length)+1;return{...t,id:s,fullTitle:n>1?`${t.grade}·${t.title}${n}重`:t.fullTitle}}const ka=[{minWins:0,grade:"白身",title:"秀才",sleeveMain:"#62857a",sleeveDark:"#3b544c",sleeveTrim:"#cbd6d0",vessel:"clay"},{minWins:2,grade:"九品",title:"巡检",sleeveMain:"#3d825f",sleeveDark:"#204d36",sleeveTrim:"#9fd4b6",vessel:"celadon"},{minWins:5,grade:"七品",title:"知县",sleeveMain:"#306d8f",sleeveDark:"#193f54",sleeveTrim:"#98cceb",vessel:"porcelain"},{minWins:9,grade:"五品",title:"郎中",sleeveMain:"#a6333c",sleeveDark:"#5e181e",sleeveTrim:"#f0b6ba",vessel:"jade"},{minWins:13,grade:"三品",title:"侍郎",sleeveMain:"#6b3291",sleeveDark:"#391752",sleeveTrim:"#f5ce6b",vessel:"enamel"},{minWins:17,grade:"一品",title:"重臣",sleeveMain:"#24293d",sleeveDark:"#111420",sleeveTrim:"#ffd866",vessel:"dragon"}];function Ba(s){let e=ka[0];for(const t of ka)s>=t.minWins&&(e=t);return e}class Is{constructor(e){P(this,"state");e?this.state=kl(e):this.state=(Date.now()^Math.floor(Math.random()*4294967295))>>>0}next(){this.state=this.state+1831565813>>>0;let e=Math.imul(this.state^this.state>>>15,1|this.state);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}pick(e){return e[Math.floor(this.next()*e.length)%e.length]}}function kl(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Wo(){const s=new Date,e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),n=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${n}`}function vr(){return nt.getDailySeedFromUrl()||Wo()}const _r="guan_kanpai_best_career_v1",xr="guan_kanpai_best_daily_v1_",za=["先压一压气势…","莫拘束，来，试试","这杯我先低半分","急什么，喝着聊","且看你沉得住否"],Bl=["来了！准备敬杯！","满饮此杯，请！","好！接稳了！"];class zl{constructor(e,t){P(this,"sound");P(this,"cb");P(this,"mode","career");P(this,"theme","ink");P(this,"phase","title");P(this,"time",0);P(this,"phaseTimer",0);P(this,"round",1);P(this,"wins",0);P(this,"maxRank",hn(1));P(this,"dailySeed",vr());P(this,"dailySeedOverride",null);P(this,"rng",new Is);P(this,"cachedCareerBest",0);P(this,"cachedDailyBest",0);P(this,"cameraDepthCm",1);P(this,"cameraVel",0);P(this,"playerDepthCm",1);P(this,"playerVisualBounceCm",0);P(this,"playerBounceVel",0);P(this,"bossDepthCm",1);P(this,"bossVel",0);P(this,"bossWobbleCm",0);P(this,"toleranceCm",10.5);P(this,"bossEnterProgress",1);P(this,"bossExitProgress",0);P(this,"pressSpeedNorm",0);P(this,"pressX",.5);P(this,"pressY",.72);P(this,"pressRipple",0);P(this,"clinkRing",0);P(this,"prevInZone",!1);P(this,"prevInPerfect",!1);P(this,"hasEverMoved",!1);P(this,"lastZoneId","table");P(this,"isHoldingP1",!1);P(this,"isHoldingP2",!1);P(this,"holdTimeP1",0);P(this,"holdTimeP2",0);P(this,"dragActiveTimer",0);P(this,"movedThisRoundP1",!1);P(this,"playerTilt",0);P(this,"bossTilt",0);P(this,"liquidSloshPlayer",0);P(this,"liquidSloshBoss",0);P(this,"shakeIntensity",0);P(this,"flashAlpha",0);P(this,"flashColor","#ffe680");P(this,"particles",[]);P(this,"bossRank",hn(1));P(this,"visualBossRank",hn(1));P(this,"eventKind","none");P(this,"eventRevealed",!1);P(this,"bossSpeech","同僚客气，先请！");P(this,"chantText","");P(this,"chantPulse",0);P(this,"bossBelowTimer",0);P(this,"bossTargetDepth",1);P(this,"bossYieldCooldown",0);P(this,"chant1PushDone",!1);P(this,"chant2PushDone",!1);P(this,"bossFakeHumbleActive",!1);P(this,"bossFeintPlanned",!1);P(this,"bossFeintDone",!1);P(this,"bossFeintTimer",0);P(this,"teasePullTimer",0);P(this,"teasePullsLeft",0);P(this,"chantDuration1",.85);P(this,"chantDuration2",.85);P(this,"chantDuration3",.62);P(this,"bossWobblePhase",0);P(this,"judgeGrade",null);P(this,"lastDiffCm",0);P(this,"pardonCharge",0);P(this,"hasPardon",!1);P(this,"pardonFlash",0);P(this,"duelP1Wins",0);P(this,"duelP2Wins",0);P(this,"duelBestOf",3);P(this,"duelToleranceCm",12);P(this,"duelMessage","");P(this,"unlocked",Fa());P(this,"sessionNewUnlocked",[]);this.sound=e,this.cb=t,this.reloadBestCaches()}reloadBestCaches(){const e=Number(nt.storageGet(_r)||"0");this.cachedCareerBest=Number.isFinite(e)?e:0;const t=Number(nt.storageGet(`${xr}${this.dailySeed}`)||"0");this.cachedDailyBest=Number.isFinite(t)?t:0,this.unlocked=Fa()}setTheme(e){this.theme=e,this.cb.onStateChange(this.getRenderState())}getTheme(){return this.theme}getMode(){return this.mode}getPhase(){return this.phase}getDailySeed(){return this.dailySeed}setDailySeedOverride(e){const t=e?e.trim().slice(0,32):"";this.dailySeedOverride=t||null,this.dailySeedOverride&&(this.dailySeed=this.dailySeedOverride,this.reloadBestCaches())}getBestDepth(e="career"){return e==="daily"?this.cachedDailyBest:this.cachedCareerBest}getLobbyBestRank(){const e=Math.min(18,Math.floor(this.cachedCareerBest/18));return Ba(e)}saveBestDepth(e,t){const n=this.getBestDepth(e),i=Math.round(t*10)/10;if(i>n){e==="daily"?this.cachedDailyBest=i:this.cachedCareerBest=i;const r=e==="daily"?`${xr}${this.dailySeed}`:_r;return nt.storageSet(r,String(i)),!0}return!1}getUnlockedIds(){return new Set(this.unlocked)}unlock(e){if(this.unlocked.has(e))return;const t=os.find(n=>n.id===e);t&&(this.unlocked.add(e),this.sessionNewUnlocked.push(t),Ol(this.unlocked))}startGame(e){this.sound.unlock(),this.sound.playClick(),this.mode=e,e==="daily"?(this.dailySeed=this.dailySeedOverride||vr()||Wo(),this.reloadBestCaches(),this.rng=new Is(`daily:${this.dailySeed}`)):this.rng=new Is,this.round=1,this.wins=0,this.cameraDepthCm=1,this.cameraVel=0,this.playerDepthCm=1,this.playerVisualBounceCm=0,this.playerBounceVel=0,this.bossDepthCm=1,this.bossVel=0,this.bossWobbleCm=0,this.toleranceCm=10.5,this.pardonCharge=0,this.hasPardon=!1,this.pardonFlash=0,this.duelP1Wins=0,this.duelP2Wins=0,this.duelToleranceCm=12,this.duelMessage="",this.sessionNewUnlocked=[],this.particles=[],this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.pressSpeedNorm=0,this.pressRipple=0,this.clinkRing=0,this.hasEverMoved=!1,this.maxRank=hn(1),this.bossExitProgress=0,this.setupRound(!0),this.cb.onStateChange(this.getRenderState())}returnToTitle(){this.phase="title",this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.pressSpeedNorm=0,this.chantText="",this.playerDepthCm=1,this.bossDepthCm=1,this.cameraDepthCm=1,this.bossVel=0,this.cameraVel=0,this.bossWobbleCm=0,this.bossEnterProgress=1,this.bossExitProgress=0,this.bossRank=hn(6),this.visualBossRank=this.bossRank,this.eventKind="none",this.eventRevealed=!1,this.bossSpeech="使不得，贤弟过谦了",this.judgeGrade=null,this.toleranceCm=9.3,this.lastZoneId="table",this.sound.setSceneZone("table"),this.cb.onStateChange(this.getRenderState())}setPointerPos(e,t){this.pressX=Math.max(.05,Math.min(.95,e)),this.pressY=Math.max(.05,Math.min(.95,t))}setHoldingP1(e){if(this.phase==="title"||this.phase==="gameover"||this.phase==="duel_over"){this.isHoldingP1=!1,this.holdTimeP1=0;return}e?(this.sound.unlock(),this.isHoldingP1||(this.isHoldingP1=!0,this.holdTimeP1=0,this.pressRipple=.01,this.sound.playPressDown())):(this.isHoldingP1&&(this.liquidSloshPlayer+=.65,this.playerBounceVel=-12,this.sound.playRelease()),this.isHoldingP1=!1,this.holdTimeP1=0)}applyDragDelta(e,t){if(e<=0||t<=1||this.phase!=="ready"&&this.phase!=="tease"&&this.phase!=="cue"&&this.phase!=="chant1"&&this.phase!=="chant2"&&this.phase!=="chant3")return;const n=Math.min(1.6,e/t*20);this.playerDepthCm+=n,this.dragActiveTimer=.095,this.pressSpeedNorm=Math.min(1,n/1.1),this.movedThisRoundP1=!0,this.hasEverMoved=!0,this.liquidSloshPlayer=Math.min(1.3,this.liquidSloshPlayer+n*.22)}setHoldingP2(e){this.mode==="duel"&&(e?(this.sound.unlock(),this.isHoldingP2||(this.isHoldingP2=!0,this.holdTimeP2=0,this.sound.playPressDown())):(this.isHoldingP2&&(this.liquidSloshBoss+=.65,this.sound.playRelease()),this.isHoldingP2=!1,this.holdTimeP2=0))}setupRound(e=!1){if(this.phase="ready",this.phaseTimer=this.mode==="duel"?.65:e?.78:.54,this.chantText="",this.chantPulse=0,this.judgeGrade=null,this.movedThisRoundP1=!1,this.bossBelowTimer=0,this.bossYieldCooldown=0,this.chant1PushDone=!1,this.chant2PushDone=!1,this.bossFeintDone=!1,this.bossFeintTimer=0,this.eventKind="none",this.eventRevealed=!1,this.pardonFlash=0,this.prevInZone=!1,this.prevInPerfect=!1,this.bossVel=0,this.bossEnterProgress=0,this.bossExitProgress=0,this.mode==="duel"){const o=Math.max(this.playerDepthCm,this.bossDepthCm);this.playerDepthCm=o,this.bossDepthCm=o,this.bossTargetDepth=o,this.bossWobbleCm=0,this.duelToleranceCm=Math.max(6,12-(this.round-1)*1.4),this.toleranceCm=this.duelToleranceCm,this.bossRank=hn(6),this.visualBossRank=this.bossRank,this.bossSpeech="双方就位，待起杯！",this.chantDuration1=this.rng.range(.76,.92),this.chantDuration2=this.rng.range(.78,.98),this.chantDuration3=.62;return}const t=Math.max(1,this.playerDepthCm);this.bossDepthCm=Math.max(1,t-(e?0:.9)),this.bossTargetDepth=Math.max(1,t-.1),this.bossWobbleCm=0,this.bossRank=hn(this.round),this.visualBossRank=this.bossRank,this.bossRank.id>this.maxRank.id&&(this.maxRank=this.bossRank);let n=Math.max(5.2,10.5-this.wins*.3);if(this.round>=3&&this.round<=15){const o=this.rng.next();this.round<=12&&o<.085?(this.eventKind="emperor_disguise",this.visualBossRank=hn(1),this.bossRank=Oa,this.bossSpeech="卑职只是个小巡检…请！"):o<.19&&(this.eventKind="inspector",n=Math.max(4.6,n*.82),this.bossSpeech="钦差巡宴！接稳连升两级！")}this.toleranceCm=Math.round(n*10)/10,this.eventKind==="none"&&(this.bossSpeech=this.rng.pick(this.bossRank.linesIdle)),this.teasePullsLeft=e?1:this.rng.next()<.65?2:1,this.teasePullTimer=this.rng.range(.55,.95);const i=this.bossRank.tempo,r=this.rng.range(.88,1.15),a=this.rng.range(.88,1.16);i==="fast"?(this.chantDuration1=.68*r,this.chantDuration2=.72*a,this.chantDuration3=.56):i==="slow"?(this.chantDuration1=.88*r,this.chantDuration2=1.24*a,this.chantDuration3=.62):(this.chantDuration1=.82*r,this.chantDuration2=.88*a,this.chantDuration3=.6),this.bossFakeHumbleActive=this.rng.next()<this.bossRank.fakeHumbleChance,this.bossFeintPlanned=this.rng.next()<this.bossRank.feintChance,this.bossFeintTimer=this.rng.range(.28,.62)}update(e){const t=Math.min(.05,Math.max(.001,e));this.time+=t,this.dragActiveTimer>0&&(this.dragActiveTimer=Math.max(0,this.dragActiveTimer-t)),this.shakeIntensity=Math.max(0,this.shakeIntensity-t*26),this.flashAlpha=Math.max(0,this.flashAlpha-t*3.4),this.liquidSloshPlayer*=Math.pow(.06,t),this.liquidSloshBoss*=Math.pow(.06,t),this.chantPulse=Math.max(0,this.chantPulse-t*3.6),this.pardonFlash>0&&(this.pardonFlash=Math.max(0,this.pardonFlash-t*.7)),this.clinkRing>0&&(this.clinkRing=Math.max(0,this.clinkRing-t*1.35)),this.isHoldingP1?this.pressRipple=(this.pressRipple+t*1.55)%1:this.pressRipple=Math.max(0,this.pressRipple-t*3.5);const n=-this.playerVisualBounceCm*140-this.playerBounceVel*18;this.playerBounceVel+=n*t,this.playerVisualBounceCm+=this.playerBounceVel*t,this.phase!=="success"&&(this.playerTilt*=Math.pow(.02,t),this.bossTilt*=Math.pow(.02,t)),this.bossEnterProgress<1&&(this.bossEnterProgress=Math.min(1,this.bossEnterProgress+t/.48));for(let r=this.particles.length-1;r>=0;r--){const a=this.particles[r];if(a.life-=t,a.life<=0){this.particles.splice(r,1);continue}a.x+=a.vx*t,a.y+=a.vy*t,(a.kind==="drop"||a.kind==="spark"||a.kind==="gold")&&(a.vy+=1.45*t)}const i=ki(this.playerDepthCm);if(i.id!==this.lastZoneId&&(this.lastZoneId=i.id,this.sound.setSceneZone(i.id)),this.phase==="title"){this.bossWobbleCm=Math.sin(this.time*1.2)*.35,this.playerDepthCm=5.2+Math.sin(this.time*.95)*.9,this.bossDepthCm=1.2+Math.sin(this.time*1.15+.8)*.3,this.cameraDepthCm=2,this.pressSpeedNorm=0,this.cb.onStateChange(this.getRenderState());return}if(this.phase==="success"){this.phaseTimer-=t,this.pressSpeedNorm*=Math.pow(.02,t);const r=Math.max(0,1-this.phaseTimer/1.15),a=Math.sin(Math.min(1,r*2.2)*Math.PI);this.playerTilt=a*.25,this.bossTilt=-a*.22,this.phaseTimer<.28&&(this.bossExitProgress=1-this.phaseTimer/.28),this.phaseTimer<=0&&(this.mode==="duel"?this.duelP1Wins>=2||this.duelP2Wins>=2?this.finishDuel():(this.round++,this.setupRound()):this.setupRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState());return}if(this.phase==="pardon"){this.phaseTimer-=t,this.pressSpeedNorm*=Math.pow(.02,t),this.phaseTimer<=0&&(this.playerDepthCm=this.bossDepthCm+this.toleranceCm*.5,this.round++,this.setupRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState());return}if(this.phase==="gameover"||this.phase==="duel_over"){this.pressSpeedNorm=0,this.cb.onStateChange(this.getRenderState());return}if(this.isHoldingP1&&this.dragActiveTimer<=0){this.holdTimeP1+=t;const r=4.6+Math.min(22,16*Math.pow(this.holdTimeP1,1.25));this.playerDepthCm+=r*t,this.pressSpeedNorm=Math.min(1,r/26),this.movedThisRoundP1=!0,this.hasEverMoved=!0,this.liquidSloshPlayer=Math.min(1.35,this.liquidSloshPlayer+t*2.8),this.sound.playHoldTick(r),this.rng.next()<.24&&this.spawnDrop(.3,.54)}else!this.isHoldingP1&&this.dragActiveTimer<=0&&(this.pressSpeedNorm*=Math.pow(.015,t));if(this.mode==="duel"&&this.isHoldingP2){this.holdTimeP2+=t;const r=4.6+Math.min(22,16*Math.pow(this.holdTimeP2,1.25));this.bossDepthCm+=r*t,this.liquidSloshBoss=Math.min(1.35,this.liquidSloshBoss+t*2.8),this.sound.playHoldTick(r),this.rng.next()<.24&&this.spawnDrop(.7,.54)}if(this.mode!=="duel"){this.updateBossAI(t);const r=this.bossDepthCm+this.bossWobbleCm,a=this.playerDepthCm-r,o=a>.1&&a<=this.toleranceCm,l=o&&a<=Math.min(2.3,this.toleranceCm*.28);o&&!this.prevInZone?this.sound.playEnterZone(l):l&&!this.prevInPerfect&&this.sound.playEnterZone(!0),this.prevInZone=o,this.prevInPerfect=l}this.phaseTimer-=t,this.phaseTimer<=0&&(this.phase==="ready"?(this.phase="tease",this.phaseTimer=this.mode==="duel"?this.rng.range(1.2,2.2):this.round===1?this.rng.range(1.8,2.6):this.rng.range(1.9,3.6),this.chantText="",this.mode!=="duel"&&this.eventKind==="none"&&(this.bossSpeech=this.rng.pick(za))):this.phase==="tease"?(this.phase="cue",this.phaseTimer=.36,this.chantText="起杯!",this.chantPulse=.7,this.sound.playCue(),this.mode!=="duel"&&(this.bossSpeech=this.rng.pick(Bl))):this.phase==="cue"?(this.phase="chant1",this.phaseTimer=this.chantDuration1,this.chantText="敬",this.chantPulse=1,this.sound.playDrum(1)):this.phase==="chant1"?(this.phase="chant2",this.phaseTimer=this.chantDuration2,this.chantText=this.bossRank.tempo==="slow"?"大——":"大",this.chantPulse=1,this.sound.playDrum(2),this.eventKind==="emperor_disguise"&&!this.eventRevealed&&(this.eventRevealed=!0,this.visualBossRank=Oa,this.bossSpeech="朕微服私访，岂敢敷衍！",this.flashAlpha=.22,this.flashColor="#ffd84d",this.shakeIntensity=7,this.sound.playFeint(),this.spawnBurst(.66,.52,"#ffd84d",18,"gold")),this.bossFakeHumbleActive&&this.mode!=="duel"&&(this.bossFakeHumbleActive=!1,this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2.2,3.8)),this.bossSpeech="岂敢岂敢，还是老夫低些！",this.sound.playFeint())):this.phase==="chant2"?(this.phase="chant3",this.phaseTimer=this.chantDuration3,this.chantText="人！",this.chantPulse=1.25,this.sound.playDrum(3)):this.phase==="chant3"&&this.evaluateRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState())}updateBossAI(e){const t=this.playerDepthCm>120?Math.max(this.bossRank.wobbleAmp,.55):this.bossRank.wobbleAmp;if(t>0?(this.bossWobblePhase+=e*(2.2+Math.min(1.4,this.round*.08)),this.bossWobbleCm=Math.sin(this.bossWobblePhase)*t):this.bossWobbleCm=0,this.phase==="chant3"&&this.phaseTimer<.34){this.bossVel*=Math.pow(.004,e);return}if(this.bossYieldCooldown>0&&(this.bossYieldCooldown=Math.max(0,this.bossYieldCooldown-e)),this.phase==="tease"&&this.teasePullsLeft>0&&(this.teasePullTimer-=e,this.teasePullTimer<=0)){this.teasePullsLeft--,this.teasePullTimer=this.rng.range(.75,1.35);const a=this.rng.range(2.4,5.8);this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm-1.5))+a,this.bossSpeech=this.rng.pick(za)}if(!(this.bossFakeHumbleActive&&(this.phase==="ready"||this.phase==="tease"||this.phase==="cue"||this.phase==="chant1"))){if(this.playerDepthCm-this.bossDepthCm>.55?(this.bossBelowTimer+=e,this.bossYieldCooldown<=0&&this.bossBelowTimer>=this.bossRank.reactionDelay&&(this.bossTargetDepth=Math.max(this.bossTargetDepth,this.playerDepthCm+this.rng.range(1.8,3.5)),this.bossYieldCooldown=Math.max(.22,this.bossRank.reactionDelay*.85),this.bossBelowTimer=0,this.bossSpeech=this.rng.pick(this.bossRank.linesYield))):this.bossBelowTimer=Math.max(0,this.bossBelowTimer-e*.5),this.phase==="chant1"&&!this.chant1PushDone&&this.phaseTimer<this.chantDuration1*.85&&(this.chant1PushDone=!0,this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2.2,4.2)),this.bossSpeech=this.rng.pick(this.bossRank.linesYield)),this.phase==="chant2"&&!this.chant2PushDone&&this.phaseTimer<this.chantDuration2*.65){this.chant2PushDone=!0;const o=this.playerDepthCm-(this.bossDepthCm+this.bossWobbleCm),l=o>-1.2&&o<=this.toleranceCm,c=Math.max(.6,.55+this.bossRank.id*.025);(l||this.rng.next()<c)&&(this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2,4.4)),this.bossSpeech=this.rng.pick(this.bossRank.linesYield))}this.bossFeintPlanned&&!this.bossFeintDone&&this.phase==="chant2"&&(this.bossFeintTimer-=e,this.bossFeintTimer<=0&&(this.bossFeintDone=!0,this.bossTargetDepth=Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(3.8,6),this.bossSpeech=this.rng.pick(this.bossRank.linesFeint),this.sound.playFeint(),this.shakeIntensity=3.2))}const r=this.bossTargetDepth-this.bossDepthCm;if(Math.abs(r)>.02||Math.abs(this.bossVel)>.04){const a=this.phase==="tease",o=this.bossFeintDone?52:a?16:34,l=this.bossFeintDone?10:a?7.2:8.8,c=r*o-this.bossVel*l;this.bossVel+=c*e;const h=a?13:Math.min(34,this.bossRank.pressSpeed*(this.bossFeintDone?1.05:.82));this.bossVel=Math.max(-h*.35,Math.min(h,this.bossVel)),this.bossDepthCm+=this.bossVel*e,Math.abs(this.bossVel)>1.5&&(this.liquidSloshBoss=Math.min(1.25,this.liquidSloshBoss+e*1.9))}}evaluateRound(){if(this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.mode==="duel"){this.evaluateDuelRound();return}const e=this.bossDepthCm+this.bossWobbleCm,t=this.playerDepthCm-e;if(this.lastDiffCm=Math.round(t*10)/10,t>.1&&t<=this.toleranceCm){const h=t<=Math.min(2.3,this.toleranceCm*.28),m=t>=this.toleranceCm*.8;this.judgeGrade=h?"perfect":m?"close":"good",this.wins++,this.sound.playClink(h),this.shakeIntensity=h?7:4,this.flashAlpha=h?.15:.08,this.flashColor="#ffd859",this.clinkRing=1,this.spawnBurst(.5,.52,h?"#ffd84d":"#fff0a6",h?26:16,"gold"),this.unlock("first_toast"),this.playerDepthCm>=40&&this.unlock("under_table"),this.playerDepthCm>=120&&this.unlock("cellar_reach"),this.playerDepthCm>=650&&this.unlock("underworld_reach"),this.bossRank.id===19&&this.eventKind!=="emperor_disguise"&&this.unlock("beat_emperor"),this.eventKind==="emperor_disguise"?(this.unlock("emperor_disguise"),this.playerDepthCm+=25,this.bossSpeech="好胆识！赏深二十五寸！",this.round++):this.eventKind==="inspector"?(this.unlock("inspector_win"),this.round+=2,this.bossSpeech="钦差大悦，破格连升两级！"):(this.round++,this.bossSpeech=this.rng.pick(this.bossRank.linesWin)),h&&!this.hasPardon?(this.pardonCharge++,this.pardonCharge>=3?(this.pardonCharge=0,this.hasPardon=!0,this.unlock("perfect_3"),this.sound.playPromote(),this.chantText="赐免罪金牌!"):this.chantText="绝妙！"):(this.chantText=h?"绝妙！":m?"好险！":"锵！",this.wins%2===0&&this.sound.playPromote()),this.chantPulse=1.35,this.phase="success",this.phaseTimer=1.15;return}const n=t<=.1;if(this.hasPardon){this.hasPardon=!1,this.pardonFlash=1,this.unlock("pardon_used"),this.sound.playPardon(),this.shakeIntensity=7,this.flashAlpha=.2,this.flashColor="#ffd24d",this.clinkRing=1,this.chantText="免罪金牌!",this.chantPulse=1.4,this.bossSpeech="罚酒三杯，下不为例！",this.spawnBurst(.5,.45,"#ffd859",28,"gold"),this.phase="pardon",this.phaseTimer=1.6;return}this.judgeGrade=n?"high":"low",this.chantText=n?"大不敬！":"落空！",this.chantPulse=1.45,this.shakeIntensity=12,this.flashAlpha=.24,this.flashColor=n?"#e0392d":"#5889a8",n?(this.sound.playFailHigh(),this.unlock("high_miss"),this.round===1&&!this.movedThisRoundP1&&this.unlock("rookie_freeze")):(this.sound.playFailLow(),this.unlock("low_miss"));const i=this.rng.pick(n?this.bossRank.linesLoseHigh:this.bossRank.linesLoseLow);this.bossSpeech=i,this.phase="gameover",this.cb.onStateChange(this.getRenderState());const r=this.cb.captureSnapshot(),a=ki(this.playerDepthCm),o=this.saveBestDepth(this.mode,this.playerDepthCm),l=this.getSpecialEndTitle(a.endTitle,n),c={mode:this.mode,depthCm:Math.round(this.playerDepthCm*10)/10,wins:this.wins,maxRank:this.maxRank,zone:a,endTitle:l,reason:n?"high":"low",diffCm:Math.round(Math.abs(t)*10)/10,bossLine:i,isNewBest:o,bestDepthCm:this.getBestDepth(this.mode),dailySeed:this.dailySeed,newlyUnlocked:[...this.sessionNewUnlocked],snapshotUrl:r};window.setTimeout(()=>{this.phase==="gameover"&&this.cb.onEnd(c)},520)}getSpecialEndTitle(e,t){return this.bossRank.id===19&&t?"【推出午门者】":this.round===1&&!this.movedThisRoundP1&&t?"【初席愣头青】":this.playerDepthCm>=40&&this.playerDepthCm<120&&!t?"【桌底寻鞋客】":e}evaluateDuelRound(){const e=this.playerDepthCm-this.bossDepthCm,t=Math.abs(e);this.lastDiffCm=Math.round(t*10)/10,t<.35?(this.judgeGrade="draw",this.chantText="平手!",this.duelMessage="分毫不差，再来一回合！",this.sound.playClink(!1)):t<=this.duelToleranceCm?(e>0?(this.duelP1Wins++,this.judgeGrade="p1win",this.chantText="下席胜!",this.duelMessage=`下席低 ${this.lastDiffCm}cm，礼数绝佳！`):(this.duelP2Wins++,this.judgeGrade="p2win",this.chantText="上席胜!",this.duelMessage=`上席低 ${this.lastDiffCm}cm，压制成功！`),this.clinkRing=1,this.sound.playClink(!0),this.spawnBurst(.5,.5,"#ffd84d",22,"gold")):(e>0?(this.duelP2Wins++,this.judgeGrade="p2win",this.chantText="下席落空!",this.duelMessage=`下席钻桌底 ${this.lastDiffCm}cm，上席赢！`):(this.duelP1Wins++,this.judgeGrade="p1win",this.chantText="上席落空!",this.duelMessage=`上席钻桌底 ${this.lastDiffCm}cm，下席赢！`),this.sound.playFailLow()),this.chantPulse=1.3,this.shakeIntensity=6,this.phase="success",this.phaseTimer=1.45}finishDuel(){this.phase="duel_over";const e=this.duelP1Wins>this.duelP2Wins;this.chantText=e?"下席称尊!":"上席称尊!",this.sound.playPromote(),this.cb.onStateChange(this.getRenderState());const t=this.cb.captureSnapshot(),n=ki(Math.max(this.playerDepthCm,this.bossDepthCm)),i={mode:"duel",depthCm:Math.round(Math.max(this.playerDepthCm,this.bossDepthCm)*10)/10,wins:Math.max(this.duelP1Wins,this.duelP2Wins),maxRank:this.bossRank,zone:n,endTitle:e?"【下席酒桌霸主】":"【上席酒桌霸主】",reason:"high",diffCm:this.lastDiffCm,bossLine:`${e?"下席":"上席"}以 ${this.duelP1Wins} : ${this.duelP2Wins} 赢得本局！`,isNewBest:!1,bestDepthCm:this.cachedCareerBest,dailySeed:this.dailySeed,newlyUnlocked:[],snapshotUrl:t,duelWinner:e?"p1":"p2",duelScore:`${this.duelP1Wins} : ${this.duelP2Wins}`};this.cb.onEnd(i)}smoothCamera(e){const t=Math.max(1,(this.playerDepthCm+this.bossDepthCm)*.5-1.5),n=5.4,i=n*e,r=1/(1+i+.48*i*i+.235*i*i*i),a=this.cameraDepthCm-t,o=(this.cameraVel+n*a)*e;this.cameraVel=(this.cameraVel-n*o)*r,this.cameraDepthCm=t+(a+o)*r}spawnDrop(e,t){this.particles.length>52||this.particles.push({x:e+(Math.random()-.5)*.08,y:t,vx:(Math.random()-.5)*.14,vy:-.22-Math.random()*.16,life:.45,maxLife:.45,size:2.5+Math.random()*2.5,color:"#ffdf75",kind:"drop"})}spawnBurst(e,t,n,i,r){for(let a=0;a<i;a++){const o=Math.PI*2*a/i+(Math.random()-.5)*.4,l=.22+Math.random()*.5;this.particles.push({x:e,y:t,vx:Math.cos(o)*l,vy:Math.sin(o)*l-.16,life:.55+Math.random()*.35,maxLife:.9,size:3+Math.random()*4.5,color:n,kind:r})}}getRenderState(){const e=this.bossDepthCm+this.bossWobbleCm,t=this.playerDepthCm-e,n=t>.1&&t<=this.toleranceCm,i=n&&t<=Math.min(2.3,this.toleranceCm*.28),r=t>this.toleranceCm,a=this.phase==="tease"||this.phase==="cue",o=this.mode!=="duel"&&this.round===1&&!this.hasEverMoved&&(this.phase==="ready"||this.phase==="tease"||this.phase==="cue"||this.phase==="chant1");return{mode:this.mode,phase:this.phase,theme:this.theme,time:this.time,round:this.round,wins:this.wins,cameraDepthCm:this.cameraDepthCm,playerDepthCm:this.playerDepthCm,playerVisualBounceCm:this.playerVisualBounceCm,bossDepthCm:this.bossDepthCm,bossWobbleCm:this.bossWobbleCm,toleranceCm:this.toleranceCm,bossEnterProgress:this.bossEnterProgress,bossExitProgress:this.bossExitProgress,pressSpeedNorm:this.pressSpeedNorm,pressX:this.pressX,pressY:this.pressY,pressRipple:this.pressRipple,clinkRing:this.clinkRing,isHoldingP1:this.isHoldingP1,isHoldingP2:this.isHoldingP2,inZone:n,inPerfectZone:i,tooLow:r,isTeasing:a,showFirstHint:o,playerTilt:this.playerTilt,bossTilt:this.bossTilt,liquidSloshPlayer:this.liquidSloshPlayer,liquidSloshBoss:this.liquidSloshBoss,shakeIntensity:this.shakeIntensity,flashAlpha:this.flashAlpha,flashColor:this.flashColor,playerRank:Ba(this.wins),lobbyBestRank:this.getLobbyBestRank(),bossRank:this.bossRank,visualBossRank:this.visualBossRank,eventKind:this.eventKind,eventRevealed:this.eventRevealed,bossSpeech:this.bossSpeech,chantText:this.chantText,chantPulse:this.chantPulse,zone:ki(this.playerDepthCm),judgeGrade:this.judgeGrade,lastDiffCm:this.lastDiffCm,pardonCharge:this.pardonCharge,hasPardon:this.hasPardon,pardonFlash:this.pardonFlash,duelP1Wins:this.duelP1Wins,duelP2Wins:this.duelP2Wins,duelBestOf:this.duelBestOf,duelToleranceCm:this.duelToleranceCm,duelMessage:this.duelMessage,particles:this.particles}}}const gi=1,vi=2,Hl=!1,Vl="DeepSeek-V4.1-Flash-1017",Gl=9490,Wl=9530,Ha=["这手压杯尚欠三分火候，大人眉峰微蹙，再喝三杯好生悟道。","礼数险险过关，席间众僚暗暗称奇，下次再低半寸必得圣眷！","酒爵未稳先惊了案几，快去桌底寻回你的官帽与体面吧。","好个玲珑心窍！低眉顺眼又不失分寸，官场酒局算是被你拿捏了。","礼部观礼官批曰：此子敢与上官抢低位，胆识可嘉，罚酒继续！"];function ls(){return null}function Hn(){const s=ls();return s&&s.miniTool?s.miniTool:null}function Us(s){if(!s||typeof s!="object")return;const e=s.errCode;return typeof e=="number"&&Number.isFinite(e)?Math.floor(e):void 0}function Xl(s){if(!s||typeof s!="object")return String(s||"");const e=s;return String(e.errMsg||e.message||"")}function Va(s){if(!s||typeof s!="object")return 0;const e=s.miniToolEnv;return Number(e&&e.buildVersion)||0}function cs(s,e){const t=String(s||"").trim();return t.length<=e?t:t.slice(0,e)}function ql(s){if(s.depthCm>=120)return`好家伙，一路敬穿至${s.depthCm}cm！连${s.maxRank.title}都自叹弗如，赐号${s.endTitle}。`;if(s.reason==="high"&&s.wins===0)return"首轮便高过大人杯沿，礼部尚书连夜把你名字写进了《反面教材录》。";const e=Math.abs(Math.round(s.depthCm*10+s.wins))%Ha.length;return Ha[e]}function Yl(s){if(!s)return null;let e=null;if(typeof s=="string")try{e=JSON.parse(s)}catch{return null}else typeof s=="object"&&(e=s);if(!e)return null;const t=Number(e.depth),n=typeof e.seed=="string"?e.seed.trim():"",i=e.mode,r=i==="daily"||i==="duel"?i:"career",a=typeof e.rank=="string"?e.rank.trim():"上官";return!Number.isFinite(t)||t<=0||n.length>32?null:{v:Number(e.v)||1,mode:r,seed:n,depth:Math.round(t*10)/10,rank:cs(a||"上官",16)}}class $l{constructor(){P(this,"initialized",!1);P(this,"buildVersion",0);P(this,"pendingScore",null);P(this,"keepScreenState",null);P(this,"sharePending",!1);P(this,"friendRankOpening",!1);P(this,"lastFriendBest",0);P(this,"rewardPending",!1);P(this,"challengeSnapshot",null);P(this,"rankCache",new Map)}get isXhs(){return Hl}async init(){}async readBuildVersion(){const e=ls(),t=Va(e&&e.launchOptions);if(t)return t;const n=Hn();if(!n||typeof n.getLaunchOptions!="function")return 0;try{const i=await n.getLaunchOptions();return Va(i)}catch{return 0}}isVersionSupported(e){return!1}isRankAvailable(){return!1}isFriendRankAvailable(){return!1}isCommentAvailable(){return!1}isPostNoteAvailable(){return!1}isShareAvailable(){return!1}isRewardAvailable(){return!1}async rewardAuthor(){return{ok:!1,message:"仅小红书端支持赞赏"}}async setCloseRetention(e){}isAiAvailable(){return!1}getChallengeSnapshot(){return this.challengeSnapshot}clearChallengeSnapshot(){this.challengeSnapshot=null}async readChallengeSnapshotInternal(){const e=ls();let t=e&&e.launchOptions||null;if(!t){const a=Hn();if(a&&typeof a.getLaunchOptions=="function")try{t=await a.getLaunchOptions()}catch{t=null}}if(!t||typeof t!="object")return null;const n=t.query,i=t.extra,r=[t.miniToolSnapshotInfo,n&&n.miniToolSnapshotInfo,i&&i.miniToolSnapshotInfo];for(let a=0;a<r.length;a++){const o=Yl(r[a]);if(o)return o}return null}async applyWindowSafeInsets(){}async setKeepScreenOn(e){}invalidateBoardCache(e){const t=`${e}:`,n=[];this.rankCache.forEach((i,r)=>{r.indexOf(t)===0&&n.push(r)});for(let i=0;i<n.length;i++)this.rankCache.delete(n[i])}async submitDepthScore(e,t){return{ok:!1,message:"非小红书环境"}}async submitFriendRankScore(e){return{ok:!1,message:"非小红书环境"}}async openFriendRankList(){return{ok:!1,message:"仅小红书端支持好友榜"}}async requestRankWithPendingRetry(e,t,n=!0,i){if(this.pendingScore){const r=this.pendingScore,a=await this.submitDepthScore(r.board,r.depthCm);if(a.unauthorized)return{ok:!1,board:e,period:t,list:[],my:{status:"NOT_PARTICIPATING",rank:null,score:null},unauthorized:!0,errCode:a.errCode,message:"尚未授权头像和昵称，点击下方按钮重新授权即可查看全民排行"};this.invalidateBoardCache(r.board)}return this.fetchLeaderboard(e,t,n,i)}async fetchLeaderboard(e,t,n=!1,i){return{ok:!1,board:e,period:t,list:[],my:{status:"NOT_PARTICIPATING",rank:null,score:null},message:"仅小红书客户端支持全民排行榜"}}async requestAiCritique(e){const t=ql(e),n=ls();if(!n||!n.AI||typeof n.AI.createModel!="function")return{ok:!1,text:t,reason:"unavailable",notice:"当前环境未启用 AI 赐评，已献上礼官锦囊评语"};const i=e.mode==="daily"?"每日御宴":e.mode==="duel"?"双人同屏":"仕途无尽",r=e.mode==="duel"?e.bossLine:e.reason==="high"?`杯沿高过上官 ${e.diffCm}cm（大不敬）`:`压太低挥空 ${e.diffCm}cm（落空）`;try{const o=await n.AI.createModel(Vl).generateText({messages:[{role:"system",content:"你是古代酒局中的「礼部尚书兼毒舌评酒官」，负责用幽默古风口吻点评玩家刚刚结束的一局《敬大人》碰杯游戏。要求：纯文本、不使用 Markdown 或书名号堆砌、不超过 42 个汉字、贴合小红书轻松好玩的调性、既调侃又有鼓励。"},{role:"user",content:`模式：${i}；压杯深度：${e.depthCm}cm；连敬成功：${e.wins}轮；最高见官：${e.maxRank.fullTitle}；到达场景：${e.zone.name}；结局称号：${e.endTitle}；失误情况：${r}。请给一句本局判词！`}],max_output_tokens:120,temperature:.85}),l=o&&o.choices&&o.choices[0]&&o.choices[0].message&&typeof o.choices[0].message.content=="string"?o.choices[0].message.content.trim():"";return l?{ok:!0,text:l.replace(/\r?\n/g," ").slice(0,80),requestId:o&&o.request_id}:{ok:!1,text:t,requestId:o&&o.request_id,reason:"empty",notice:"大人沉吟未语，已代宣礼官批语"}}catch(a){const o=Xl(a);return o.indexOf("AI_NOT_ALLOWED")!==-1?{ok:!1,text:t,reason:"not_allowed",notice:"当前版本未开启 AI 对话能力，已切换本地赐评"}:o.indexOf("AI_QUOTA_EXCEEDED")!==-1?{ok:!1,text:t,reason:"quota",notice:"今日 AI 赐评次数已用完，已献上本地评语"}:o.indexOf("AI_CONTENT_BLOCKED")!==-1?{ok:!1,text:t,reason:"blocked",notice:"原评语被礼官拦截，已换为安全赐评"}:{ok:!1,text:t,reason:"error",notice:"礼官暂忙，已献上备选判词"}}}async toTempFilePath(e){if(!e||e.indexOf("data:")!==0)return null;const t=Hn();if(!t||typeof t.writeTempFile!="function")return null;try{const n=await t.writeTempFile({data:e});return n&&typeof n.filePath=="string"&&n.filePath?n.filePath:null}catch{return null}}async postCommentChallenge(e,t,n){const i=Hn();if(!i||typeof i.interactionOpenApi!="function"||!this.isVersionSupported(Gl))return{ok:!1,message:"请升级小红书至 9.49+ 发起评论区 PK"};const r=t?await this.toTempFilePath(t):null,a={v:1,mode:e.mode==="daily"?"daily":"career",seed:e.dailySeed,depth:Math.round(e.depthCm*10)/10,rank:cs(e.maxRank.title,12)},o=`我在《敬大人》把酒杯压到了 ${e.depthCm}cm（连敬 ${e.wins} 轮，喜提${e.endTitle}）！`+(n?`礼部赐评：「${cs(n,36)}」`:"")+"谁敢比我更低半寸？点进来接招！";try{const l=await i.interactionOpenApi({payload:{action:"post_comment",content:o,media_bean:r?[{media_type:"image",cover_image_url:r}]:void 0,miniToolSnapshotInfo:JSON.stringify(a)},saveToAlbum:!!r});return l&&l.routed===!1?{ok:!1,message:"评论区暂未成功拉起，请稍后再试"}:{ok:!0,message:"已为你带图前往评论区发战书！"}}catch(l){return{ok:!1,errCode:Us(l),message:"未能打开评论区，可先保存海报晒图"}}}async publishResultNote(e,t,n){const i=Hn();if(!i||typeof i.postNote!="function")return{ok:!1,message:"当前环境暂不支持一键发笔记"};if(!t)return{ok:!1,message:"海报还在绘制中，请稍候"};const a=await this.toTempFilePath(t)||t,o=cs(`敬大人压到${e.depthCm}cm！谁敢接招`,20),l=`在小红书小工具《敬大人》挑战古代官场碰杯礼仪：
· 压杯深度：${e.depthCm}cm（${e.zone.name}）
· 连敬成功：${e.wins} 位大人，最高见 ${e.maxRank.fullTitle}
· 结算称号：${e.endTitle}
`+(n?`· 礼官赐评：「${n}」
`:"")+"#敬大人 #小红书小工具 #魔性小游戏";try{return await i.postNote({title:o,content:l,pageType:"photo_publish",mediaInfo:{image_resources:[{url:a}]}}),{ok:!0,message:"已唤起笔记发布页！"}}catch(c){return{ok:!1,errCode:Us(c),message:"未唤起发布页，请保存海报后手动发布"}}}async shareMiniToolCard(e){const t=Hn();if(!t||typeof t.share!="function"||!this.isVersionSupported(Wl))return{ok:!1,message:"请升级小红书至 9.53+ 使用分享功能"};if(this.sharePending)return{ok:!1,message:"分享面板正在打开，请勿重复点击"};this.sharePending=!0;try{if(e){const n=await this.toTempFilePath(e);await t.share({type:"image",image_resource:n||e})}else await t.share({type:"miniTool"});return{ok:!0,message:"已拉起分享面板！"}}catch(n){const i=Us(n);return i===15503?{ok:!1,errCode:i,message:"今日分享次数已达上限（10次）"}:i===15502?{ok:!1,errCode:i,message:"请在小红书全屏模式下发起分享"}:{ok:!1,errCode:i,message:"暂时无法拉起分享面板"}}finally{this.sharePending=!1}}}const Ue=new $l;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ha="169",Kl=0,Ga=1,Zl=2,Xo=1,Jl=2,sn=3,Sn=0,bt=1,It=2,xn=0,ri=1,Wa=2,Xa=3,qa=4,jl=5,In=100,Ql=101,ec=102,tc=103,nc=104,ic=200,sc=201,rc=202,ac=203,yr=204,Sr=205,oc=206,lc=207,cc=208,hc=209,dc=210,uc=211,fc=212,pc=213,mc=214,Mr=0,br=1,Tr=2,li=3,Er=4,wr=5,Ar=6,Cr=7,qo=0,gc=1,vc=2,yn=0,_c=1,xc=2,yc=3,Rr=4,Sc=5,Mc=6,bc=7,Yo=300,ci=301,hi=302,Pr=303,Lr=304,bs=306,Dr=1e3,Nn=1001,Ir=1002,Ut=1003,Tc=1004,Bi=1005,zt=1006,Ns=1007,Fn=1008,ln=1009,$o=1010,Ko=1011,Ci=1012,da=1013,kn=1014,an=1015,Ri=1016,ua=1017,fa=1018,di=1020,Zo=35902,Jo=1021,jo=1022,Vt=1023,Qo=1024,el=1025,ai=1026,ui=1027,tl=1028,pa=1029,nl=1030,ma=1031,ga=1033,hs=33776,ds=33777,us=33778,fs=33779,Ur=35840,Nr=35841,Fr=35842,Or=35843,kr=36196,Br=37492,zr=37496,Hr=37808,Vr=37809,Gr=37810,Wr=37811,Xr=37812,qr=37813,Yr=37814,$r=37815,Kr=37816,Zr=37817,Jr=37818,jr=37819,Qr=37820,ea=37821,ps=36492,ta=36494,na=36495,il=36283,ia=36284,sa=36285,ra=36286,Ec=3200,wc=3201,sl=0,Ac=1,_n="",Wt="srgb",bn="srgb-linear",va="display-p3",Ts="display-p3-linear",vs="linear",tt="srgb",_s="rec709",xs="p3",Vn=7680,Ya=519,Cc=512,Rc=513,Pc=514,rl=515,Lc=516,Dc=517,Ic=518,Uc=519,$a=35044,Ka="300 es",on=2e3,ys=2001;class pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fs=Math.PI/180,aa=180/Math.PI;function Pi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gt[s&255]+gt[s>>8&255]+gt[s>>16&255]+gt[s>>24&255]+"-"+gt[e&255]+gt[e>>8&255]+"-"+gt[e>>16&15|64]+gt[e>>24&255]+"-"+gt[t&63|128]+gt[t>>8&255]+"-"+gt[t>>16&255]+gt[t>>24&255]+gt[n&255]+gt[n>>8&255]+gt[n>>16&255]+gt[n>>24&255]).toLowerCase()}function pt(s,e,t){return Math.max(e,Math.min(t,s))}function Nc(s,e){return(s%e+e)%e}function Os(s,e,t){return(1-t)*s+t*e}function _i(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(e,t,n,i,r,a,o,l,c){Ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],u=n[5],g=n[8],_=i[0],p=i[3],d=i[6],b=i[1],y=i[4],E=i[7],C=i[2],w=i[5],S=i[8];return r[0]=a*_+o*b+l*C,r[3]=a*p+o*y+l*w,r[6]=a*d+o*E+l*S,r[1]=c*_+h*b+m*C,r[4]=c*p+h*y+m*w,r[7]=c*d+h*E+m*S,r[2]=f*_+u*b+g*C,r[5]=f*p+u*y+g*w,r[8]=f*d+u*E+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*m+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=m*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ks.makeScale(e,t)),this}rotate(e){return this.premultiply(ks.makeRotation(-e)),this}translate(e,t){return this.premultiply(ks.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ks=new Ie;function al(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fc(){const s=Ss("canvas");return s.style.display="block",s}const Za={};function ms(s){s in Za||(Za[s]=!0,console.warn(s))}function Oc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function kc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ja=new Ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ja=new Ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xi={[bn]:{transfer:vs,primaries:_s,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Wt]:{transfer:tt,primaries:_s,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ts]:{transfer:vs,primaries:xs,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(ja),fromReference:s=>s.applyMatrix3(Ja)},[va]:{transfer:tt,primaries:xs,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(ja),fromReference:s=>s.applyMatrix3(Ja).convertLinearToSRGB()}},zc=new Set([bn,Ts]),Ye={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!zc.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=xi[e].toReference,i=xi[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return xi[s].primaries},getTransfer:function(s){return s===_n?vs:xi[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(xi[e].luminanceCoefficients)}};function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Gn;class Hc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gn===void 0&&(Gn=Ss("canvas")),Gn.width=e.width,Gn.height=e.height;const n=Gn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ss("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vc=0;class ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(zs(i[a].image)):r.push(zs(i[a]))}else r=zs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function zs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gc=0;class Tt extends pi{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=Nn,i=Nn,r=zt,a=Fn,o=Vt,l=ln,c=Tt.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Pi(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Yo;Tt.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,i=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],m=l[8],f=l[1],u=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,E=(u+1)/2,C=(d+1)/2,w=(h+f)/4,S=(m+_)/4,R=(g+p)/4;return y>E&&y>C?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=S/n):E>C?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=w/i,r=R/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=S/r,i=R/r),this.set(n,i,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(m-_)*(m-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(m-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wc extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ll extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xc extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Li{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],m=n[i+3];const f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(m!==_||l!==f||c!==u||h!==g){let p=1-o;const d=l*f+c*u+h*g+m*_,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const C=Math.sqrt(y),w=Math.atan2(C,d*b);p=Math.sin(p*w)/C,o=Math.sin(o*w)/C}const E=o*b;if(l=l*p+f*E,c=c*p+u*E,h=h*p+g*E,m=m*p+_*E,p===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=C,c*=C,h*=C,m*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],m=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*u-c*f,e[t+1]=l*g+h*f+c*m-o*u,e[t+2]=c*g+h*u+o*f-l*m,e[t+3]=h*g-o*m-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),m=o(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*m+c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m-f*u*g;break;case"YXZ":this._x=f*h*m+c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m+f*u*g;break;case"ZXY":this._x=f*h*m-c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m-f*u*g;break;case"ZYX":this._x=f*h*m-c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m+f*u*g;break;case"YZX":this._x=f*h*m+c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m-f*u*g;break;case"XZY":this._x=f*h*m-c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],f=n+o+m;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>m){const u=2*Math.sqrt(1+n-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>m){const u=2*Math.sqrt(1+o-n-m);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+m-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),m=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*m+this._w*f,this._x=n*m+this._x*f,this._y=i*m+this._y*f,this._z=r*m+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=i+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hs=new D,Qa=new Li;class Di{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ot):Ot.fromBufferAttribute(r,a),Ot.applyMatrix4(e.matrixWorld),this.expandByPoint(Ot);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zi.copy(n.boundingBox)),zi.applyMatrix4(e.matrixWorld),this.union(zi)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ot),Ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yi),Hi.subVectors(this.max,yi),Wn.subVectors(e.a,yi),Xn.subVectors(e.b,yi),qn.subVectors(e.c,yi),dn.subVectors(Xn,Wn),un.subVectors(qn,Xn),En.subVectors(Wn,qn);let t=[0,-dn.z,dn.y,0,-un.z,un.y,0,-En.z,En.y,dn.z,0,-dn.x,un.z,0,-un.x,En.z,0,-En.x,-dn.y,dn.x,0,-un.y,un.x,0,-En.y,En.x,0];return!Vs(t,Wn,Xn,qn,Hi)||(t=[1,0,0,0,1,0,0,0,1],!Vs(t,Wn,Xn,qn,Hi))?!1:(Vi.crossVectors(dn,un),t=[Vi.x,Vi.y,Vi.z],Vs(t,Wn,Xn,qn,Hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ot).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ot).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const jt=[new D,new D,new D,new D,new D,new D,new D,new D],Ot=new D,zi=new Di,Wn=new D,Xn=new D,qn=new D,dn=new D,un=new D,En=new D,yi=new D,Hi=new D,Vi=new D,wn=new D;function Vs(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wn.fromArray(s,r);const o=i.x*Math.abs(wn.x)+i.y*Math.abs(wn.y)+i.z*Math.abs(wn.z),l=e.dot(wn),c=t.dot(wn),h=n.dot(wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qc=new Di,Si=new D,Gs=new D;class _a{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Si.subVectors(e,this.center);const t=Si.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Si,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Si.copy(e.center).add(Gs)),this.expandByPoint(Si.copy(e.center).sub(Gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qt=new D,Ws=new D,Gi=new D,fn=new D,Xs=new D,Wi=new D,qs=new D;class Yc{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qt.copy(this.origin).addScaledVector(this.direction,t),Qt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ws.copy(e).add(t).multiplyScalar(.5),Gi.copy(t).sub(e).normalize(),fn.copy(this.origin).sub(Ws);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Gi),o=fn.dot(this.direction),l=-fn.dot(Gi),c=fn.lengthSq(),h=Math.abs(1-a*a);let m,f,u,g;if(h>0)if(m=a*l-o,f=a*o-l,g=r*h,m>=0)if(f>=-g)if(f<=g){const _=1/h;m*=_,f*=_,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f<=-g?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c):f<=g?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(Ws).addScaledVector(Gi,f),u}intersectSphere(e,t){Qt.subVectors(e.center,this.origin);const n=Qt.dot(this.direction),i=Qt.dot(Qt)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qt)!==null}intersectTriangle(e,t,n,i,r){Xs.subVectors(t,e),Wi.subVectors(n,e),qs.crossVectors(Xs,Wi);let a=this.direction.dot(qs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fn.subVectors(this.origin,e);const l=o*this.direction.dot(Wi.crossVectors(fn,Wi));if(l<0)return null;const c=o*this.direction.dot(Xs.cross(fn));if(c<0||l+c>a)return null;const h=-o*fn.dot(qs);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,i,r,a,o,l,c,h,m,f,u,g,_,p){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,m,f,u,g,_,p)}set(e,t,n,i,r,a,o,l,c,h,m,f,u,g,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=m,d[14]=f,d[3]=u,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Yn.setFromMatrixColumn(e,0).length(),r=1/Yn.setFromMatrixColumn(e,1).length(),a=1/Yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const f=a*h,u=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=u+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,u=l*m,g=c*h,_=c*m;t[0]=f+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,u=l*m,g=c*h,_=c*m;t[0]=f-_*o,t[4]=-a*m,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,u=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+_,t[1]=l*m,t[5]=_*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*m,t[8]=g*m+u,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*m+g,t[10]=f-_*m}else if(e.order==="XZY"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=f*m+_,t[5]=a*h,t[9]=u*m-g,t[2]=g*m-u,t[6]=o*h,t[10]=_*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($c,e,Kc)}lookAt(e,t,n){const i=this.elements;return Ct.subVectors(e,t),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),pn.crossVectors(n,Ct),pn.lengthSq()===0&&(Math.abs(n.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),pn.crossVectors(n,Ct)),pn.normalize(),Xi.crossVectors(Ct,pn),i[0]=pn.x,i[4]=Xi.x,i[8]=Ct.x,i[1]=pn.y,i[5]=Xi.y,i[9]=Ct.y,i[2]=pn.z,i[6]=Xi.z,i[10]=Ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],u=n[13],g=n[2],_=n[6],p=n[10],d=n[14],b=n[3],y=n[7],E=n[11],C=n[15],w=i[0],S=i[4],R=i[8],z=i[12],v=i[1],T=i[5],B=i[9],H=i[13],X=i[2],K=i[6],V=i[10],J=i[14],W=i[3],ce=i[7],he=i[11],_e=i[15];return r[0]=a*w+o*v+l*X+c*W,r[4]=a*S+o*T+l*K+c*ce,r[8]=a*R+o*B+l*V+c*he,r[12]=a*z+o*H+l*J+c*_e,r[1]=h*w+m*v+f*X+u*W,r[5]=h*S+m*T+f*K+u*ce,r[9]=h*R+m*B+f*V+u*he,r[13]=h*z+m*H+f*J+u*_e,r[2]=g*w+_*v+p*X+d*W,r[6]=g*S+_*T+p*K+d*ce,r[10]=g*R+_*B+p*V+d*he,r[14]=g*z+_*H+p*J+d*_e,r[3]=b*w+y*v+E*X+C*W,r[7]=b*S+y*T+E*K+C*ce,r[11]=b*R+y*B+E*V+C*he,r[15]=b*z+y*H+E*J+C*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],f=e[10],u=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+r*l*m-i*c*m-r*o*f+n*c*f+i*o*u-n*l*u)+_*(+t*l*u-t*c*f+r*a*f-i*a*u+i*c*h-r*l*h)+p*(+t*c*m-t*o*u-r*a*m+n*a*u+r*o*h-n*c*h)+d*(-i*o*h-t*l*m+t*o*f+i*a*m-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],f=e[10],u=e[11],g=e[12],_=e[13],p=e[14],d=e[15],b=m*p*c-_*f*c+_*l*u-o*p*u-m*l*d+o*f*d,y=g*f*c-h*p*c-g*l*u+a*p*u+h*l*d-a*f*d,E=h*_*c-g*m*c+g*o*u-a*_*u-h*o*d+a*m*d,C=g*m*l-h*_*l-g*o*f+a*_*f+h*o*p-a*m*p,w=t*b+n*y+i*E+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return e[0]=b*S,e[1]=(_*f*r-m*p*r-_*i*u+n*p*u+m*i*d-n*f*d)*S,e[2]=(o*p*r-_*l*r+_*i*c-n*p*c-o*i*d+n*l*d)*S,e[3]=(m*l*r-o*f*r-m*i*c+n*f*c+o*i*u-n*l*u)*S,e[4]=y*S,e[5]=(h*p*r-g*f*r+g*i*u-t*p*u-h*i*d+t*f*d)*S,e[6]=(g*l*r-a*p*r-g*i*c+t*p*c+a*i*d-t*l*d)*S,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*u+t*l*u)*S,e[8]=E*S,e[9]=(g*m*r-h*_*r-g*n*u+t*_*u+h*n*d-t*m*d)*S,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*S,e[11]=(h*o*r-a*m*r-h*n*c+t*m*c+a*n*u-t*o*u)*S,e[12]=C*S,e[13]=(h*_*i-g*m*i+g*n*f-t*_*f-h*n*p+t*m*p)*S,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*p-t*o*p)*S,e[15]=(a*m*i-h*o*i+h*n*l-t*m*l-a*n*f+t*o*f)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,f=r*c,u=r*h,g=r*m,_=a*h,p=a*m,d=o*m,b=l*c,y=l*h,E=l*m,C=n.x,w=n.y,S=n.z;return i[0]=(1-(_+d))*C,i[1]=(u+E)*C,i[2]=(g-y)*C,i[3]=0,i[4]=(u-E)*w,i[5]=(1-(f+d))*w,i[6]=(p+b)*w,i[7]=0,i[8]=(g+y)*S,i[9]=(p-b)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Yn.set(i[0],i[1],i[2]).length();const a=Yn.set(i[4],i[5],i[6]).length(),o=Yn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kt.copy(this);const c=1/r,h=1/a,m=1/o;return kt.elements[0]*=c,kt.elements[1]*=c,kt.elements[2]*=c,kt.elements[4]*=h,kt.elements[5]*=h,kt.elements[6]*=h,kt.elements[8]*=m,kt.elements[9]*=m,kt.elements[10]*=m,t.setFromRotationMatrix(kt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=on){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),m=(t+e)/(t-e),f=(n+i)/(n-i);let u,g;if(o===on)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ys)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=on){const l=this.elements,c=1/(t-e),h=1/(n-i),m=1/(a-r),f=(t+e)*c,u=(n+i)*h;let g,_;if(o===on)g=(a+r)*m,_=-2*m;else if(o===ys)g=r*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yn=new D,kt=new it,$c=new D(0,0,0),Kc=new D(1,1,1),pn=new D,Xi=new D,Ct=new D,eo=new it,to=new Li;class Kt{constructor(e=0,t=0,n=0,i=Kt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],m=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return to.setFromEuler(this),this.setFromQuaternion(to,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kt.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zc=0;const no=new D,$n=new Li,en=new it,qi=new D,Mi=new D,Jc=new D,jc=new Li,io=new D(1,0,0),so=new D(0,1,0),ro=new D(0,0,1),ao={type:"added"},Qc={type:"removed"},Kn={type:"childadded",child:null},Ys={type:"childremoved",child:null};class mt extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new D,t=new Kt,n=new Li,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new Ie}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $n.setFromAxisAngle(e,t),this.quaternion.multiply($n),this}rotateOnWorldAxis(e,t){return $n.setFromAxisAngle(e,t),this.quaternion.premultiply($n),this}rotateX(e){return this.rotateOnAxis(io,e)}rotateY(e){return this.rotateOnAxis(so,e)}rotateZ(e){return this.rotateOnAxis(ro,e)}translateOnAxis(e,t){return no.copy(e).applyQuaternion(this.quaternion),this.position.add(no.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(io,e)}translateY(e){return this.translateOnAxis(so,e)}translateZ(e){return this.translateOnAxis(ro,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qi.copy(e):qi.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Mi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Mi,qi,this.up):en.lookAt(qi,Mi,this.up),this.quaternion.setFromRotationMatrix(en),i&&(en.extractRotation(i.matrixWorld),$n.setFromRotationMatrix(en),this.quaternion.premultiply($n.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ao),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qc),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),en.multiply(e.parent.matrixWorld)),e.applyMatrix4(en),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ao),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,e,Jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mi,jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new D(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bt=new D,tn=new D,$s=new D,nn=new D,Zn=new D,Jn=new D,oo=new D,Ks=new D,Zs=new D,Js=new D,js=new Je,Qs=new Je,er=new Je;class Ht{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bt.subVectors(e,t),i.cross(Bt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bt.subVectors(i,t),tn.subVectors(n,t),$s.subVectors(e,t);const a=Bt.dot(Bt),o=Bt.dot(tn),l=Bt.dot($s),c=tn.dot(tn),h=tn.dot($s),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const f=1/m,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return js.setScalar(0),Qs.setScalar(0),er.setScalar(0),js.fromBufferAttribute(e,t),Qs.fromBufferAttribute(e,n),er.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(js,r.x),a.addScaledVector(Qs,r.y),a.addScaledVector(er,r.z),a}static isFrontFacing(e,t,n,i){return Bt.subVectors(n,t),tn.subVectors(e,t),Bt.cross(tn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Bt.cross(tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ht.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ht.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ht.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ht.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ht.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Zn.subVectors(i,n),Jn.subVectors(r,n),Ks.subVectors(e,n);const l=Zn.dot(Ks),c=Jn.dot(Ks);if(l<=0&&c<=0)return t.copy(n);Zs.subVectors(e,i);const h=Zn.dot(Zs),m=Jn.dot(Zs);if(h>=0&&m<=h)return t.copy(i);const f=l*m-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Zn,a);Js.subVectors(e,r);const u=Zn.dot(Js),g=Jn.dot(Js);if(g>=0&&u<=g)return t.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Jn,o);const p=h*g-u*m;if(p<=0&&m-h>=0&&u-g>=0)return oo.subVectors(r,i),o=(m-h)/(m-h+(u-g)),t.copy(i).addScaledVector(oo,o);const d=1/(p+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Zn,a).addScaledVector(Jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function tr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Nc(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tr(a,r,e+1/3),this.g=tr(a,r,e),this.b=tr(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=hl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ye.fromWorkingColorSpace(vt.copy(this),e),Math.round(pt(vt.r*255,0,255))*65536+Math.round(pt(vt.g*255,0,255))*256+Math.round(pt(vt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(vt.copy(this),t);const n=vt.r,i=vt.g,r=vt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(i-r)/m+(i<r?6:0);break;case i:l=(r-n)/m+2;break;case r:l=(n-i)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=Wt){Ye.fromWorkingColorSpace(vt.copy(this),e);const t=vt.r,n=vt.g,i=vt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(Yi);const n=Os(mn.h,Yi.h,t),i=Os(mn.s,Yi.s,t),r=Os(mn.l,Yi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vt=new Ne;Ne.NAMES=hl;let eh=0;class Ii extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ri,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Sr,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vn,this.stencilZFail=Vn,this.stencilZPass=Vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Sr&&(n.blendDst=this.blendDst),this.blendEquation!==In&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lt=new D,$i=new ae;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$i.fromBufferAttribute(this,t),$i.applyMatrix3(e),this.setXY(t,$i.x,$i.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$a&&(e.usage=this.usage),e}}class dl extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ul extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let th=0;const Dt=new it,nr=new mt,jn=new D,Rt=new Di,bi=new Di,ut=new D;class Nt extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(al(e)?ul:dl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dt.makeRotationFromQuaternion(e),this.applyMatrix4(Dt),this}rotateX(e){return Dt.makeRotationX(e),this.applyMatrix4(Dt),this}rotateY(e){return Dt.makeRotationY(e),this.applyMatrix4(Dt),this}rotateZ(e){return Dt.makeRotationZ(e),this.applyMatrix4(Dt),this}translate(e,t,n){return Dt.makeTranslation(e,t,n),this.applyMatrix4(Dt),this}scale(e,t,n){return Dt.makeScale(e,t,n),this.applyMatrix4(Dt),this}lookAt(e){return nr.lookAt(e),nr.updateMatrix(),this.applyMatrix4(nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jn).negate(),this.translate(jn.x,jn.y,jn.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Rt.setFromBufferAttribute(r),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];bi.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(Rt.min,bi.min),Rt.expandByPoint(ut),ut.addVectors(Rt.max,bi.max),Rt.expandByPoint(ut)):(Rt.expandByPoint(bi.min),Rt.expandByPoint(bi.max))}Rt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ut.fromBufferAttribute(o,c),l&&(jn.fromBufferAttribute(e,c),ut.add(jn)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const c=new D,h=new D,m=new D,f=new ae,u=new ae,g=new ae,_=new D,p=new D;function d(R,z,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,z),m.fromBufferAttribute(n,v),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,z),g.fromBufferAttribute(r,v),h.sub(c),m.sub(c),u.sub(f),g.sub(f);const T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(m,-u.y).multiplyScalar(T),p.copy(m).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(T),o[R].add(_),o[z].add(_),o[v].add(_),l[R].add(p),l[z].add(p),l[v].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,z=b.length;R<z;++R){const v=b[R],T=v.start,B=v.count;for(let H=T,X=T+B;H<X;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new D,E=new D,C=new D,w=new D;function S(R){C.fromBufferAttribute(i,R),w.copy(C);const z=o[R];y.copy(z),y.sub(C.multiplyScalar(C.dot(z))).normalize(),E.crossVectors(w,z);const T=E.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,T)}for(let R=0,z=b.length;R<z;++R){const v=b[R],T=v.start,B=v.count;for(let H=T,X=T+B;H<X;H+=3)S(e.getX(H+0)),S(e.getX(H+1)),S(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,m=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),m.subVectors(i,r),h.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),m.subVectors(i,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,m=o.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[u++]}return new $t(f,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){const u=c[m];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],m=r[c];for(let f=0,u=m.length;f<u;f++)h.push(m[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lo=new it,An=new Yc,Ki=new _a,co=new D,Zi=new D,Ji=new D,ji=new D,ir=new D,Qi=new D,ho=new D,es=new D;class Le extends mt{constructor(e=new Nt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Qi.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],m=r[l];h!==0&&(ir.fromBufferAttribute(m,e),a?Qi.addScaledVector(ir,h):Qi.addScaledVector(ir.sub(t),h))}t.add(Qi)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere),Ki.applyMatrix4(r),An.copy(e.ray).recast(e.near),!(Ki.containsPoint(An.origin)===!1&&(An.intersectSphere(Ki,co)===null||An.origin.distanceToSquared(co)>(e.far-e.near)**2))&&(lo.copy(r).invert(),An.copy(e.ray).applyMatrix4(lo),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,An)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],b=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let E=b,C=y;E<C;E+=3){const w=o.getX(E),S=o.getX(E+1),R=o.getX(E+2);i=ts(this,d,e,n,c,h,m,w,S,R),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,d=_;p<d;p+=3){const b=o.getX(p),y=o.getX(p+1),E=o.getX(p+2);i=ts(this,a,e,n,c,h,m,b,y,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],b=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let E=b,C=y;E<C;E+=3){const w=E,S=E+1,R=E+2;i=ts(this,d,e,n,c,h,m,w,S,R),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,d=_;p<d;p+=3){const b=p,y=p+1,E=p+2;i=ts(this,a,e,n,c,h,m,b,y,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function nh(s,e,t,n,i,r,a,o){let l;if(e.side===bt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Sn,o),l===null)return null;es.copy(o),es.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(es);return c<t.near||c>t.far?null:{distance:c,point:es.clone(),object:s}}function ts(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Zi),s.getVertexPosition(l,Ji),s.getVertexPosition(c,ji);const h=nh(s,e,t,n,Zi,Ji,ji,ho);if(h){const m=new D;Ht.getBarycoord(ho,Zi,Ji,ji,m),i&&(h.uv=Ht.getInterpolatedAttribute(i,o,l,c,m,new ae)),r&&(h.uv1=Ht.getInterpolatedAttribute(r,o,l,c,m,new ae)),a&&(h.normal=Ht.getInterpolatedAttribute(a,o,l,c,m,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Ht.getNormal(Zi,Ji,ji,f.normal),h.face=f,h.barycoord=m}return h}class Yt extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],m=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(m,2));function g(_,p,d,b,y,E,C,w,S,R,z){const v=E/S,T=C/R,B=E/2,H=C/2,X=w/2,K=S+1,V=R+1;let J=0,W=0;const ce=new D;for(let he=0;he<V;he++){const _e=he*T-H;for(let Ge=0;Ge<K;Ge++){const $e=Ge*v-B;ce[_]=$e*b,ce[p]=_e*y,ce[d]=X,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[p]=0,ce[d]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),m.push(Ge/S),m.push(1-he/R),J+=1}}for(let he=0;he<R;he++)for(let _e=0;_e<S;_e++){const Ge=f+_e+K*he,$e=f+_e+K*(he+1),q=f+(_e+1)+K*(he+1),Q=f+(_e+1)+K*he;l.push(Ge,$e,Q),l.push($e,q,Q),W+=6}o.addGroup(u,W,z),u+=W,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _t(s){const e={};for(let t=0;t<s.length;t++){const n=fi(s[t]);for(const i in n)e[i]=n[i]}return e}function ih(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const sh={clone:fi,merge:_t};var rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=ih(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class pl extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=on}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gn=new D,uo=new ae,fo=new ae;class Pt extends pl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,uo,fo),t.subVectors(fo,uo)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qn=-90,ei=1;class oh extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Pt(Qn,ei,e,t);i.layers=this.layers,this.add(i);const r=new Pt(Qn,ei,e,t);r.layers=this.layers,this.add(r);const a=new Pt(Qn,ei,e,t);a.layers=this.layers,this.add(a);const o=new Pt(Qn,ei,e,t);o.layers=this.layers,this.add(o);const l=new Pt(Qn,ei,e,t);l.layers=this.layers,this.add(l);const c=new Pt(Qn,ei,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(m,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ml extends Tt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ci,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lh extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ml(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yt(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bt,blending:xn});r.uniforms.tEquirect.value=t;const a=new Le(i,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=zt),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const sr=new D,ch=new D,hh=new Ie;class Ln{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=sr.subVectors(n,t).cross(ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(sr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hh.getNormalMatrix(e),i=this.coplanarPoint(sr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cn=new _a,ns=new D;class xa{constructor(e=new Ln,t=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],m=i[6],f=i[7],u=i[8],g=i[9],_=i[10],p=i[11],d=i[12],b=i[13],y=i[14],E=i[15];if(n[0].setComponents(l-r,f-c,p-u,E-d).normalize(),n[1].setComponents(l+r,f+c,p+u,E+d).normalize(),n[2].setComponents(l+a,f+h,p+g,E+b).normalize(),n[3].setComponents(l-a,f-h,p-g,E-b).normalize(),n[4].setComponents(l-o,f-m,p-_,E-y).normalize(),t===on)n[5].setComponents(l+o,f+m,p+_,E+y).normalize();else if(t===ys)n[5].setComponents(o,m,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){return Cn.center.set(0,0,0),Cn.radius=.7071067811865476,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ns.x=i.normal.x>0?e.max.x:e.min.x,ns.y=i.normal.y>0?e.max.y:e.min.y,ns.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gl(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dh(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,m=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){const h=l.array,m=l.updateRanges;if(s.bindBuffer(c,o),m.length===0)s.bufferSubData(c,0,h);else{m.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<m.length;u++){const g=m[f],_=m[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,m[f]=_)}m.length=f+1;for(let u=0,g=m.length;u<g;u++){const _=m[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Xt extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,m=e/o,f=t/l,u=[],g=[],_=[],p=[];for(let d=0;d<h;d++){const b=d*f-a;for(let y=0;y<c;y++){const E=y*m-r;g.push(E,-b,0),_.push(0,0,1),p.push(y/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){const y=b+c*d,E=b+c*(d+1),C=b+1+c*(d+1),w=b+1+c*d;u.push(y,E,w),u.push(E,C,w)}this.setIndex(u),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.widthSegments,e.heightSegments)}}var uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fh=`#ifdef USE_ALPHAHASH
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
#endif`,ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_h=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Th=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eh=`#ifdef USE_IRIDESCENCE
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
#endif`,wh=`#ifdef USE_BUMPMAP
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Oh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,sd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eu=`#ifdef USE_SKINNING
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
#endif`,tu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,su=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ru=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,au=`#ifdef USE_TRANSMISSION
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
#endif`,ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uu=`uniform sampler2D t2D;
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
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vu=`#include <common>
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
}`,_u=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xu=`#define DISTANCE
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
}`,yu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bu=`uniform float scale;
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
}`,Tu=`uniform vec3 diffuse;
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
}`,Eu=`#include <common>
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
}`,wu=`uniform vec3 diffuse;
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
}`,Au=`#define LAMBERT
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
}`,Cu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ru=`#define MATCAP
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
}`,Pu=`#define MATCAP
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
}`,Lu=`#define NORMAL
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
}`,Du=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iu=`#define PHONG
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
}`,Uu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nu=`#define STANDARD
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
}`,Fu=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ou=`#define TOON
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
}`,ku=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bu=`uniform float size;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Hu=`#include <common>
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
}`,Vu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gu=`uniform float rotation;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:uh,alphahash_pars_fragment:fh,alphamap_fragment:ph,alphamap_pars_fragment:mh,alphatest_fragment:gh,alphatest_pars_fragment:vh,aomap_fragment:_h,aomap_pars_fragment:xh,batching_pars_vertex:yh,batching_vertex:Sh,begin_vertex:Mh,beginnormal_vertex:bh,bsdfs:Th,iridescence_fragment:Eh,bumpmap_pars_fragment:wh,clipping_planes_fragment:Ah,clipping_planes_pars_fragment:Ch,clipping_planes_pars_vertex:Rh,clipping_planes_vertex:Ph,color_fragment:Lh,color_pars_fragment:Dh,color_pars_vertex:Ih,color_vertex:Uh,common:Nh,cube_uv_reflection_fragment:Fh,defaultnormal_vertex:Oh,displacementmap_pars_vertex:kh,displacementmap_vertex:Bh,emissivemap_fragment:zh,emissivemap_pars_fragment:Hh,colorspace_fragment:Vh,colorspace_pars_fragment:Gh,envmap_fragment:Wh,envmap_common_pars_fragment:Xh,envmap_pars_fragment:qh,envmap_pars_vertex:Yh,envmap_physical_pars_fragment:sd,envmap_vertex:$h,fog_vertex:Kh,fog_pars_vertex:Zh,fog_fragment:Jh,fog_pars_fragment:jh,gradientmap_pars_fragment:Qh,lightmap_pars_fragment:ed,lights_lambert_fragment:td,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:ad,lights_phong_fragment:od,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:dd,lights_fragment_maps:ud,lights_fragment_end:fd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:vd,map_fragment:_d,map_pars_fragment:xd,map_particle_fragment:yd,map_particle_pars_fragment:Sd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:bd,morphinstance_vertex:Td,morphcolor_vertex:Ed,morphnormal_vertex:wd,morphtarget_pars_vertex:Ad,morphtarget_vertex:Cd,normal_fragment_begin:Rd,normal_fragment_maps:Pd,normal_pars_fragment:Ld,normal_pars_vertex:Dd,normal_vertex:Id,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Nd,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:Od,iridescence_pars_fragment:kd,opaque_fragment:Bd,packing:zd,premultiplied_alpha_fragment:Hd,project_vertex:Vd,dithering_fragment:Gd,dithering_pars_fragment:Wd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:$d,shadowmap_vertex:Kd,shadowmask_pars_fragment:Zd,skinbase_vertex:Jd,skinning_pars_vertex:jd,skinning_vertex:Qd,skinnormal_vertex:eu,specularmap_fragment:tu,specularmap_pars_fragment:nu,tonemapping_fragment:iu,tonemapping_pars_fragment:su,transmission_fragment:ru,transmission_pars_fragment:au,uv_pars_fragment:ou,uv_pars_vertex:lu,uv_vertex:cu,worldpos_vertex:hu,background_vert:du,background_frag:uu,backgroundCube_vert:fu,backgroundCube_frag:pu,cube_vert:mu,cube_frag:gu,depth_vert:vu,depth_frag:_u,distanceRGBA_vert:xu,distanceRGBA_frag:yu,equirect_vert:Su,equirect_frag:Mu,linedashed_vert:bu,linedashed_frag:Tu,meshbasic_vert:Eu,meshbasic_frag:wu,meshlambert_vert:Au,meshlambert_frag:Cu,meshmatcap_vert:Ru,meshmatcap_frag:Pu,meshnormal_vert:Lu,meshnormal_frag:Du,meshphong_vert:Iu,meshphong_frag:Uu,meshphysical_vert:Nu,meshphysical_frag:Fu,meshtoon_vert:Ou,meshtoon_frag:ku,points_vert:Bu,points_frag:zu,shadow_vert:Hu,shadow_frag:Vu,sprite_vert:Gu,sprite_frag:Wu},ne={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},qt={basic:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:_t([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:_t([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:_t([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:_t([ne.points,ne.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:_t([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:_t([ne.common,ne.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:_t([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:_t([ne.sprite,ne.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:_t([ne.common,ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:_t([ne.lights,ne.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};qt.physical={uniforms:_t([qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const is={r:0,b:0,g:0},Rn=new Kt,Xu=new it;function qu(s,e,t,n,i,r,a){const o=new Ne(0);let l=r===!0?0:1,c,h,m=null,f=0,u=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const E=g(b);E===null?d(o,l):E&&E.isColor&&(d(E,1),y=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===bs)?(h===void 0&&(h=new Le(new Yt(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:fi(qt.backgroundCube.uniforms),vertexShader:qt.backgroundCube.vertexShader,fragmentShader:qt.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Rn.copy(y.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xu.makeRotationFromEuler(Rn)),h.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tt,(m!==E||f!==E.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,m=E,f=E.version,u=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Le(new Xt(2,2),new Mn({name:"BackgroundMaterial",uniforms:fi(qt.background.uniforms),vertexShader:qt.background.vertexShader,fragmentShader:qt.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(m!==E||f!==E.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,m=E,f=E.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,y){b.getRGB(is,fl(s)),n.buffers.color.setClear(is.r,is.g,is.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:_,addToRenderList:p}}function Yu(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(v,T,B,H,X){let K=!1;const V=m(H,B,T);r!==V&&(r=V,c(r.object)),K=u(v,H,B,X),K&&g(v,H,B,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(v,T,B,H),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function m(v,T,B){const H=B.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let K=X[T.id];K===void 0&&(K={},X[T.id]=K);let V=K[H];return V===void 0&&(V=f(l()),K[H]=V),V}function f(v){const T=[],B=[],H=[];for(let X=0;X<t;X++)T[X]=0,B[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:H,object:v,attributes:{},index:null}}function u(v,T,B,H){const X=r.attributes,K=T.attributes;let V=0;const J=B.getAttributes();for(const W in J)if(J[W].location>=0){const he=X[W];let _e=K[W];if(_e===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(v,T,B,H){const X={},K=T.attributes;let V=0;const J=B.getAttributes();for(const W in J)if(J[W].location>=0){let he=K[W];he===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));const _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),X[W]=_e,V++}r.attributes=X,r.attributesNum=V,r.index=H}function _(){const v=r.newAttributes;for(let T=0,B=v.length;T<B;T++)v[T]=0}function p(v){d(v,0)}function d(v,T){const B=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;B[v]=1,H[v]===0&&(s.enableVertexAttribArray(v),H[v]=1),X[v]!==T&&(s.vertexAttribDivisor(v,T),X[v]=T)}function b(){const v=r.newAttributes,T=r.enabledAttributes;for(let B=0,H=T.length;B<H;B++)T[B]!==v[B]&&(s.disableVertexAttribArray(B),T[B]=0)}function y(v,T,B,H,X,K,V){V===!0?s.vertexAttribIPointer(v,T,B,X,K):s.vertexAttribPointer(v,T,B,H,X,K)}function E(v,T,B,H){_();const X=H.attributes,K=B.getAttributes(),V=T.defaultAttributeValues;for(const J in K){const W=K[J];if(W.location>=0){let ce=X[J];if(ce===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){const he=ce.normalized,_e=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;const $e=Ge.buffer,q=Ge.type,Q=Ge.bytesPerElement,ge=q===s.INT||q===s.UNSIGNED_INT||ce.gpuType===da;if(ce.isInterleavedBufferAttribute){const de=ce.data,Re=de.stride,be=ce.offset;if(de.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)d(W.location+ke,de.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let ke=0;ke<W.locationSize;ke++)y(W.location+ke,_e/W.locationSize,q,he,Re*Q,(be+_e/W.locationSize*ke)*Q,ge)}else{if(ce.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)d(W.location+de,ce.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let de=0;de<W.locationSize;de++)p(W.location+de);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let de=0;de<W.locationSize;de++)y(W.location+de,_e/W.locationSize,q,he,_e*Q,_e/W.locationSize*de*Q,ge)}}else if(V!==void 0){const he=V[J];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(W.location,he);break;case 3:s.vertexAttrib3fv(W.location,he);break;case 4:s.vertexAttrib4fv(W.location,he);break;default:s.vertexAttrib1fv(W.location,he)}}}}b()}function C(){R();for(const v in n){const T=n[v];for(const B in T){const H=T[B];for(const X in H)h(H[X].object),delete H[X];delete T[B]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const T=n[v.id];for(const B in T){const H=T[B];for(const X in H)h(H[X].object),delete H[X];delete T[B]}delete n[v.id]}function S(v){for(const T in n){const B=n[T];if(B[v.id]===void 0)continue;const H=B[v.id];for(const X in H)h(H[X].object),delete H[X];delete B[v.id]}}function R(){z(),a=!0,r!==i&&(r=i,c(r.object))}function z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function $u(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,m){m!==0&&(s.drawArraysInstanced(n,c,h,m),t.update(h,n,m))}function o(c,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,m);let u=0;for(let g=0;g<m;g++)u+=h[g];t.update(u,n,1)}function l(c,h,m,f){if(m===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,m);let g=0;for(let _=0;_<m;_++)g+=h[_];for(let _=0;_<f.length;_++)t.update(g,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ku(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==Vt&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const R=S===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ln&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==an&&!R)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}const u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:C,maxSamples:w}}function Zu(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ln,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const u=m.length!==0||f||n!==0||i;return i=f,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=h(m,f,0)},this.setState=function(m,f,u){const g=m.clippingPlanes,_=m.clipIntersection,p=m.clipShadows,d=s.get(m);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const b=r?0:n,y=b*4;let E=d.clippingState||null;l.value=E,E=h(g,f,y,u);for(let C=0;C!==y;++C)E[C]=t[C];d.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,f,u,g){const _=m!==null?m.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const d=u+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,E=u;y!==_;++y,E+=4)a.copy(m[y]).applyMatrix4(b,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Ju(s){let e=new WeakMap;function t(a,o){return o===Pr?a.mapping=ci:o===Lr&&(a.mapping=hi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pr||o===Lr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new lh(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class vl extends pl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const si=4,po=[.125,.215,.35,.446,.526,.582],Un=20,rr=new vl,mo=new Ne;let ar=null,or=0,lr=0,cr=!1;const Dn=(1+Math.sqrt(5))/2,ti=1/Dn,go=[new D(-Dn,ti,0),new D(Dn,ti,0),new D(-ti,0,Dn),new D(ti,0,Dn),new D(0,Dn,-ti),new D(0,Dn,ti),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ar=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),lr=this._renderer.getActiveMipmapLevel(),cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ar,or,lr),this._renderer.xr.enabled=cr,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ci||e.mapping===hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ar=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),lr=this._renderer.getActiveMipmapLevel(),cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ri,format:Vt,colorSpace:bn,depthBuffer:!1},i=_o(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_o(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ju(r)),this._blurMaterial=Qu(r,e,t)}return i}_compileMaterial(e){const t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,rr)}_sceneToCubeUV(e,t,n,i){const o=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,f=h.toneMapping;h.getClearColor(mo),h.toneMapping=yn,h.autoClear=!1;const u=new rn({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),g=new Le(new Yt,u);let _=!1;const p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,_=!0):(u.color.copy(mo),_=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const y=this._cubeSize;ss(i,b*y,d>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=m,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ci||e.mapping===hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,rr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=go[(i-r-1)%go.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,m=new Le(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Un-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Un;p>Un&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Un}`);const d=[];let b=0;for(let S=0;S<Un;++S){const R=S/_,z=Math.exp(-R*R/2);d.push(z),S===0?b+=z:S<p&&(b+=2*z)}for(let S=0;S<d.length;S++)d[S]=d[S]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const E=this._sizeLods[i],C=3*E*(i>y-si?i-y+si:0),w=4*(this._cubeSize-E);ss(t,C,w,3*E,2*E),l.setRenderTarget(t),l.render(m,rr)}}function ju(s){const e=[],t=[],n=[];let i=s;const r=s-si+1+po.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-si?l=po[a-s+si-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,m=1+c,f=[h,h,m,h,m,m,h,h,m,m,h,m],u=6,g=6,_=3,p=2,d=1,b=new Float32Array(_*g*u),y=new Float32Array(p*g*u),E=new Float32Array(d*g*u);for(let w=0;w<u;w++){const S=w%3*2/3-1,R=w>2?0:-1,z=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];b.set(z,_*g*w),y.set(f,p*g*w);const v=[w,w,w,w,w,w];E.set(v,d*g*w)}const C=new Nt;C.setAttribute("position",new $t(b,_)),C.setAttribute("uv",new $t(y,p)),C.setAttribute("faceIndex",new $t(E,d)),e.push(C),i>si&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _o(s,e,t){const n=new Bn(s,e,t);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Qu(s,e,t){const n=new Float32Array(Un),i=new D(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function xo(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function yo(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function ya(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ef(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Pr||l===Lr,h=l===ci||l===hi;if(c||h){let m=e.get(o);const f=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new vo(s)),m=c?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&i(u)?(t===null&&(t=new vo(s)),m=c?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nf(s,e,t,n){const i={},r=new WeakMap;function a(m){const f=m.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete i[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(m,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(m){const f=m.attributes;for(const g in f)e.update(f[g],s.ARRAY_BUFFER);const u=m.morphAttributes;for(const g in u){const _=u[g];for(let p=0,d=_.length;p<d;p++)e.update(_[p],s.ARRAY_BUFFER)}}function c(m){const f=[],u=m.index,g=m.attributes.position;let _=0;if(u!==null){const b=u.array;_=u.version;for(let y=0,E=b.length;y<E;y+=3){const C=b[y+0],w=b[y+1],S=b[y+2];f.push(C,w,w,S,S,C)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,E=b.length/3-1;y<E;y+=3){const C=y+0,w=y+1,S=y+2;f.push(C,w,w,S,S,C)}}else return;const p=new(al(f)?ul:dl)(f,1);p.version=_;const d=r.get(m);d&&e.remove(d),r.set(m,p)}function h(m){const f=r.get(m);if(f){const u=m.index;u!==null&&f.version<u.version&&c(m)}else c(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function sf(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];t.update(p,n,1)}function m(f,u,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,u[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=u[b];for(let b=0;b<_.length;b++)t.update(d,n,_[b])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function rf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function af(s,e,t){const n=new WeakMap,i=new Je;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==m){let v=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var u=v;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),_===!0&&(E=2),p===!0&&(E=3);let C=o.attributes.position.count*E,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const S=new Float32Array(C*w*4*m),R=new ll(S,C,w,m);R.type=an,R.needsUpdate=!0;const z=E*4;for(let T=0;T<m;T++){const B=d[T],H=b[T],X=y[T],K=C*w*4*T;for(let V=0;V<B.count;V++){const J=V*z;g===!0&&(i.fromBufferAttribute(B,V),S[K+J+0]=i.x,S[K+J+1]=i.y,S[K+J+2]=i.z,S[K+J+3]=0),_===!0&&(i.fromBufferAttribute(H,V),S[K+J+4]=i.x,S[K+J+5]=i.y,S[K+J+6]=i.z,S[K+J+7]=0),p===!0&&(i.fromBufferAttribute(X,V),S[K+J+8]=i.x,S[K+J+9]=i.y,S[K+J+10]=i.z,S[K+J+11]=X.itemSize===4?i.w:1)}}f={count:m,texture:R,size:new ae(C,w)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function of(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,m=e.get(l,h);if(i.get(m)!==c&&(e.update(m),i.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return m}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class _l extends Tt{constructor(e,t,n,i,r,a,o,l,c,h=ai){if(h!==ai&&h!==ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ai&&(n=kn),n===void 0&&h===ui&&(n=di),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ut,this.minFilter=l!==void 0?l:Ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const xl=new Tt,So=new _l(1,1),yl=new ll,Sl=new Xc,Ml=new ml,Mo=[],bo=[],To=new Float32Array(16),Eo=new Float32Array(9),wo=new Float32Array(4);function mi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Mo[i];if(r===void 0&&(r=new Float32Array(i),Mo[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Es(s,e){let t=bo[e];t===void 0&&(t=new Int32Array(e),bo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2fv(this.addr,e),dt(t,e)}}function hf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;s.uniform3fv(this.addr,e),dt(t,e)}}function df(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4fv(this.addr,e),dt(t,e)}}function uf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ht(t,n))return;wo.set(n),s.uniformMatrix2fv(this.addr,!1,wo),dt(t,n)}}function ff(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ht(t,n))return;Eo.set(n),s.uniformMatrix3fv(this.addr,!1,Eo),dt(t,n)}}function pf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ht(t,n))return;To.set(n),s.uniformMatrix4fv(this.addr,!1,To),dt(t,n)}}function mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2iv(this.addr,e),dt(t,e)}}function vf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;s.uniform3iv(this.addr,e),dt(t,e)}}function _f(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4iv(this.addr,e),dt(t,e)}}function xf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2uiv(this.addr,e),dt(t,e)}}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;s.uniform3uiv(this.addr,e),dt(t,e)}}function Mf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4uiv(this.addr,e),dt(t,e)}}function bf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(So.compareFunction=rl,r=So):r=xl,t.setTexture2D(e||r,i)}function Tf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Sl,i)}function Ef(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ml,i)}function wf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||yl,i)}function Af(s){switch(s){case 5126:return lf;case 35664:return cf;case 35665:return hf;case 35666:return df;case 35674:return uf;case 35675:return ff;case 35676:return pf;case 5124:case 35670:return mf;case 35667:case 35671:return gf;case 35668:case 35672:return vf;case 35669:case 35673:return _f;case 5125:return xf;case 36294:return yf;case 36295:return Sf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Tf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return wf}}function Cf(s,e){s.uniform1fv(this.addr,e)}function Rf(s,e){const t=mi(e,this.size,2);s.uniform2fv(this.addr,t)}function Pf(s,e){const t=mi(e,this.size,3);s.uniform3fv(this.addr,t)}function Lf(s,e){const t=mi(e,this.size,4);s.uniform4fv(this.addr,t)}function Df(s,e){const t=mi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function If(s,e){const t=mi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Uf(s,e){const t=mi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Nf(s,e){s.uniform1iv(this.addr,e)}function Ff(s,e){s.uniform2iv(this.addr,e)}function Of(s,e){s.uniform3iv(this.addr,e)}function kf(s,e){s.uniform4iv(this.addr,e)}function Bf(s,e){s.uniform1uiv(this.addr,e)}function zf(s,e){s.uniform2uiv(this.addr,e)}function Hf(s,e){s.uniform3uiv(this.addr,e)}function Vf(s,e){s.uniform4uiv(this.addr,e)}function Gf(s,e,t){const n=this.cache,i=e.length,r=Es(t,i);ht(n,r)||(s.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||xl,r[a])}function Wf(s,e,t){const n=this.cache,i=e.length,r=Es(t,i);ht(n,r)||(s.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Sl,r[a])}function Xf(s,e,t){const n=this.cache,i=e.length,r=Es(t,i);ht(n,r)||(s.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ml,r[a])}function qf(s,e,t){const n=this.cache,i=e.length,r=Es(t,i);ht(n,r)||(s.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||yl,r[a])}function Yf(s){switch(s){case 5126:return Cf;case 35664:return Rf;case 35665:return Pf;case 35666:return Lf;case 35674:return Df;case 35675:return If;case 35676:return Uf;case 5124:case 35670:return Nf;case 35667:case 35671:return Ff;case 35668:case 35672:return Of;case 35669:case 35673:return kf;case 5125:return Bf;case 36294:return zf;case 36295:return Hf;case 36296:return Vf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return qf}}class $f{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Af(t.type)}}class Kf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yf(t.type)}}class Zf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const hr=/(\w+)(\])?(\[|\.)?/g;function Ao(s,e){s.seq.push(e),s.map[e.id]=e}function Jf(s,e,t){const n=s.name,i=n.length;for(hr.lastIndex=0;;){const r=hr.exec(n),a=hr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ao(t,c===void 0?new $f(o,s,e):new Kf(o,s,e));break}else{let m=t.map[o];m===void 0&&(m=new Zf(o),Ao(t,m)),t=m}}}class gs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Jf(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Co(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const jf=37297;let Qf=0;function ep(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function tp(s){const e=Ye.getPrimaries(Ye.workingColorSpace),t=Ye.getPrimaries(s);let n;switch(e===t?n="":e===xs&&t===_s?n="LinearDisplayP3ToLinearSRGB":e===_s&&t===xs&&(n="LinearSRGBToLinearDisplayP3"),s){case bn:case Ts:return[n,"LinearTransferOETF"];case Wt:case va:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ro(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ep(s.getShaderSource(e),a)}else return i}function np(s,e){const t=tp(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ip(s,e){let t;switch(e){case _c:t="Linear";break;case xc:t="Reinhard";break;case yc:t="Cineon";break;case Rr:t="ACESFilmic";break;case Mc:t="AgX";break;case bc:t="Neutral";break;case Sc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const rs=new D;function sp(){Ye.getLuminanceCoefficients(rs);const s=rs.x.toFixed(4),e=rs.y.toFixed(4),t=rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ei).join(`
`)}function ap(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function op(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ei(s){return s!==""}function Po(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(s){return s.replace(lp,hp)}const cp=new Map;function hp(s,e){let t=De[e];if(t===void 0){const n=cp.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oa(t)}const dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Do(s){return s.replace(dp,up)}function up(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Io(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===sn&&(e="SHADOWMAP_TYPE_VSM"),e}function pp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ci:case hi:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hi:e="ENVMAP_MODE_REFRACTION";break}return e}function gp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qo:e="ENVMAP_BLENDING_MULTIPLY";break;case gc:e="ENVMAP_BLENDING_MIX";break;case vc:e="ENVMAP_BLENDING_ADD";break}return e}function vp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function _p(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=fp(t),c=pp(t),h=mp(t),m=gp(t),f=vp(t),u=rp(t),g=ap(r),_=i.createProgram();let p,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ei).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ei).join(`
`),d.length>0&&(d+=`
`)):(p=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ei).join(`
`),d=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?De.tonemapping_pars_fragment:"",t.toneMapping!==yn?ip("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,np("linearToOutputTexel",t.outputColorSpace),sp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ei).join(`
`)),a=oa(a),a=Po(a,t),a=Lo(a,t),o=oa(o),o=Po(o,t),o=Lo(o,t),a=Do(a),o=Do(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=b+p+a,E=b+d+o,C=Co(i,i.VERTEX_SHADER,y),w=Co(i,i.FRAGMENT_SHADER,E);i.attachShader(_,C),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(T){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(_).trim(),H=i.getShaderInfoLog(C).trim(),X=i.getShaderInfoLog(w).trim();let K=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,w);else{const J=Ro(i,C,"vertex"),W=Ro(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+J+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||X==="")&&(V=!1);V&&(T.diagnostics={runnable:K,programLog:B,vertexShader:{log:H,prefix:p},fragmentShader:{log:X,prefix:d}})}i.deleteShader(C),i.deleteShader(w),R=new gs(i,_),z=op(i,_)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let z;this.getAttributes=function(){return z===void 0&&S(this),z};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,jf)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}let xp=0;class yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Sp(e),t.set(e,n)),n}}class Sp{constructor(e){this.id=xp++,this.code=e,this.usedTimes=0}}function Mp(s,e,t,n,i,r,a){const o=new cl,l=new yp,c=new Set,h=[],m=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,u=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,T,B,H,X){const K=H.fog,V=X.geometry,J=v.isMeshStandardMaterial?H.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||J),ce=W&&W.mapping===bs?W.image.height:null,he=_[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const _e=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ge=_e!==void 0?_e.length:0;let $e=0;V.morphAttributes.position!==void 0&&($e=1),V.morphAttributes.normal!==void 0&&($e=2),V.morphAttributes.color!==void 0&&($e=3);let q,Q,ge,de;if(he){const yt=qt[he];q=yt.vertexShader,Q=yt.fragmentShader}else q=v.vertexShader,Q=v.fragmentShader,l.update(v),ge=l.getVertexShaderID(v),de=l.getFragmentShaderID(v);const Re=s.getRenderTarget(),be=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,Ze=!!v.map,Be=!!v.matcap,L=!!W,Et=!!v.aoMap,Fe=!!v.lightMap,He=!!v.bumpMap,Ee=!!v.normalMap,Qe=!!v.displacementMap,Ce=!!v.emissiveMap,A=!!v.metalnessMap,x=!!v.roughnessMap,F=v.anisotropy>0,$=v.clearcoat>0,j=v.dispersion>0,Y=v.iridescence>0,xe=v.sheen>0,ie=v.transmission>0,ue=F&&!!v.anisotropyMap,Ve=$&&!!v.clearcoatMap,ee=$&&!!v.clearcoatNormalMap,fe=$&&!!v.clearcoatRoughnessMap,we=Y&&!!v.iridescenceMap,Ae=Y&&!!v.iridescenceThicknessMap,pe=xe&&!!v.sheenColorMap,Oe=xe&&!!v.sheenRoughnessMap,Pe=!!v.specularMap,je=!!v.specularColorMap,I=!!v.specularIntensityMap,oe=ie&&!!v.transmissionMap,G=ie&&!!v.thicknessMap,Z=!!v.gradientMap,se=!!v.alphaMap,le=v.alphaTest>0,ze=!!v.alphaHash,ot=!!v.extensions;let xt=yn;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(xt=s.toneMapping);const We={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:Q,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:ke,batchingColor:ke&&X._colorsTexture!==null,instancing:be,instancingColor:be&&X.instanceColor!==null,instancingMorph:be&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:bn,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:Be,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:ce,aoMap:Et,lightMap:Fe,bumpMap:He,normalMap:Ee,displacementMap:u&&Qe,emissiveMap:Ce,normalMapObjectSpace:Ee&&v.normalMapType===Ac,normalMapTangentSpace:Ee&&v.normalMapType===sl,metalnessMap:A,roughnessMap:x,anisotropy:F,anisotropyMap:ue,clearcoat:$,clearcoatMap:Ve,clearcoatNormalMap:ee,clearcoatRoughnessMap:fe,dispersion:j,iridescence:Y,iridescenceMap:we,iridescenceThicknessMap:Ae,sheen:xe,sheenColorMap:pe,sheenRoughnessMap:Oe,specularMap:Pe,specularColorMap:je,specularIntensityMap:I,transmission:ie,transmissionMap:oe,thicknessMap:G,gradientMap:Z,opaque:v.transparent===!1&&v.blending===ri&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:le,alphaHash:ze,combine:v.combine,mapUv:Ze&&p(v.map.channel),aoMapUv:Et&&p(v.aoMap.channel),lightMapUv:Fe&&p(v.lightMap.channel),bumpMapUv:He&&p(v.bumpMap.channel),normalMapUv:Ee&&p(v.normalMap.channel),displacementMapUv:Qe&&p(v.displacementMap.channel),emissiveMapUv:Ce&&p(v.emissiveMap.channel),metalnessMapUv:A&&p(v.metalnessMap.channel),roughnessMapUv:x&&p(v.roughnessMap.channel),anisotropyMapUv:ue&&p(v.anisotropyMap.channel),clearcoatMapUv:Ve&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:ee&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(v.sheenRoughnessMap.channel),specularMapUv:Pe&&p(v.specularMap.channel),specularColorMapUv:je&&p(v.specularColorMap.channel),specularIntensityMapUv:I&&p(v.specularIntensityMap.channel),transmissionMapUv:oe&&p(v.transmissionMap.channel),thicknessMapUv:G&&p(v.thicknessMap.channel),alphaMapUv:se&&p(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ee||F),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!V.attributes.uv&&(Ze||se),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:f,skinning:X.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:$e,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&Ye.getTransfer(v.map.colorSpace)===tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===It,flipSided:v.side===bt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function b(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)T.push(B),T.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(y(T,v),E(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function y(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function E(v,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.alphaToCoverage&&o.enable(20),v.push(o.mask)}function C(v){const T=_[v.type];let B;if(T){const H=qt[T];B=sh.clone(H.uniforms)}else B=v.uniforms;return B}function w(v,T){let B;for(let H=0,X=h.length;H<X;H++){const K=h[H];if(K.cacheKey===T){B=K,++B.usedTimes;break}}return B===void 0&&(B=new _p(s,T,v,r),h.push(B)),B}function S(v){if(--v.usedTimes===0){const T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function z(){l.dispose()}return{getParameters:d,getProgramCacheKey:b,getUniforms:C,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:z}}function bp(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Tp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Uo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function No(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(m,f,u,g,_,p){let d=s[e];return d===void 0?(d={id:m.id,object:m,geometry:f,material:u,groupOrder:g,renderOrder:m.renderOrder,z:_,group:p},s[e]=d):(d.id=m.id,d.object=m,d.geometry=f,d.material=u,d.groupOrder=g,d.renderOrder=m.renderOrder,d.z=_,d.group=p),e++,d}function o(m,f,u,g,_,p){const d=a(m,f,u,g,_,p);u.transmission>0?n.push(d):u.transparent===!0?i.push(d):t.push(d)}function l(m,f,u,g,_,p){const d=a(m,f,u,g,_,p);u.transmission>0?n.unshift(d):u.transparent===!0?i.unshift(d):t.unshift(d)}function c(m,f){t.length>1&&t.sort(m||Tp),n.length>1&&n.sort(f||Uo),i.length>1&&i.sort(f||Uo)}function h(){for(let m=e,f=s.length;m<f;m++){const u=s[m];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Ep(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new No,s.set(n,[a])):i>=r.length?(a=new No,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function wp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Ap(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Cp=0;function Rp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Pp(s){const e=new wp,t=Ap(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new it,a=new it;function o(c){let h=0,m=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,g=0,_=0,p=0,d=0,b=0,y=0,E=0,C=0,w=0,S=0;c.sort(Rp);for(let z=0,v=c.length;z<v;z++){const T=c[z],B=T.color,H=T.intensity,X=T.distance,K=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=B.r*H,m+=B.g*H,f+=B.b*H;else if(T.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(T.sh.coefficients[V],H);S++}else if(T.isDirectionalLight){const V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,W=t.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=T.shadow.matrix,b++}n.directional[u]=V,u++}else if(T.isSpotLight){const V=e.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(B).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,n.spot[_]=V;const J=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,J.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,T.castShadow){const W=t.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=K,E++}_++}else if(T.isRectAreaLight){const V=e.get(T);V.color.copy(B).multiplyScalar(H),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=V,p++}else if(T.isPointLight){const V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){const J=T.shadow,W=t.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=V,g++}else if(T.isHemisphereLight){const V=e.get(T);V.skyColor.copy(T.color).multiplyScalar(H),V.groundColor.copy(T.groundColor).multiplyScalar(H),n.hemi[d]=V,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==E||R.numSpotMaps!==C||R.numLightProbes!==S)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=E+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,R.directionalLength=u,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=E,R.numSpotMaps=C,R.numLightProbes=S,n.version=Cp++)}function l(c,h){let m=0,f=0,u=0,g=0,_=0;const p=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){const y=c[d];if(y.isDirectionalLight){const E=n.directional[m];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),m++}else if(y.isSpotLight){const E=n.spot[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),u++}else if(y.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const E=n.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Fo(s){const e=new Pp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lp(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Fo(s),e.set(i,[o])):r>=a.length?(o=new Fo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Dp extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ip extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Np=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fp(s,e,t){let n=new xa;const i=new ae,r=new ae,a=new Je,o=new Dp({depthPacking:wc}),l=new Ip,c={},h=t.maxTextureSize,m={[Sn]:bt,[bt]:Sn,[It]:It},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Up,fragmentShader:Np}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Le(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let d=this.type;this.render=function(w,S,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const z=s.getRenderTarget(),v=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),B=s.state;B.setBlending(xn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=d!==sn&&this.type===sn,X=d===sn&&this.type!==sn;for(let K=0,V=w.length;K<V;K++){const J=w[K],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ce=W.getFrameExtents();if(i.multiply(ce),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||H===!0||X===!0){const _e=this.type!==sn?{minFilter:Ut,magFilter:Ut}:{};W.map!==null&&W.map.dispose(),W.map=new Bn(i.x,i.y,_e),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const he=W.getViewportCount();for(let _e=0;_e<he;_e++){const Ge=W.getViewport(_e);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),B.viewport(a),W.updateMatrices(J,_e),n=W.getFrustum(),E(S,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===sn&&b(W,R),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(z,v,T)};function b(w,S){const R=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,R,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,R,u,_,null)}function y(w,S,R,z){let v=null;const T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)v=T;else if(v=R.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const B=v.uuid,H=S.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let K=X[H];K===void 0&&(K=v.clone(),X[H]=K,S.addEventListener("dispose",C)),v=K}if(v.visible=S.visible,v.wireframe=S.wireframe,z===sn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:m[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const B=s.properties.get(v);B.light=R}return v}function E(w,S,R,z,v){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===sn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const H=e.update(w),X=w.material;if(Array.isArray(X)){const K=H.groups;for(let V=0,J=K.length;V<J;V++){const W=K[V],ce=X[W.materialIndex];if(ce&&ce.visible){const he=y(w,ce,z,v);w.onBeforeShadow(s,w,S,R,H,he,W),s.renderBufferDirect(R,null,H,he,w,W),w.onAfterShadow(s,w,S,R,H,he,W)}}}else if(X.visible){const K=y(w,X,z,v);w.onBeforeShadow(s,w,S,R,H,K,null),s.renderBufferDirect(R,null,H,K,w,null),w.onAfterShadow(s,w,S,R,H,K,null)}}const B=w.children;for(let H=0,X=B.length;H<X;H++)E(B[H],S,R,z,v)}function C(w){w.target.removeEventListener("dispose",C);for(const R in c){const z=c[R],v=w.target.uuid;v in z&&(z[v].dispose(),delete z[v])}}}const Op={[Mr]:br,[Tr]:Ar,[Er]:Cr,[li]:wr,[br]:Mr,[Ar]:Tr,[Cr]:Er,[wr]:li};function kp(s){function e(){let I=!1;const oe=new Je;let G=null;const Z=new Je(0,0,0,0);return{setMask:function(se){G!==se&&!I&&(s.colorMask(se,se,se,se),G=se)},setLocked:function(se){I=se},setClear:function(se,le,ze,ot,xt){xt===!0&&(se*=ot,le*=ot,ze*=ot),oe.set(se,le,ze,ot),Z.equals(oe)===!1&&(s.clearColor(se,le,ze,ot),Z.copy(oe))},reset:function(){I=!1,G=null,Z.set(-1,0,0,0)}}}function t(){let I=!1,oe=!1,G=null,Z=null,se=null;return{setReversed:function(le){oe=le},setTest:function(le){le?ge(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(le){G!==le&&!I&&(s.depthMask(le),G=le)},setFunc:function(le){if(oe&&(le=Op[le]),Z!==le){switch(le){case Mr:s.depthFunc(s.NEVER);break;case br:s.depthFunc(s.ALWAYS);break;case Tr:s.depthFunc(s.LESS);break;case li:s.depthFunc(s.LEQUAL);break;case Er:s.depthFunc(s.EQUAL);break;case wr:s.depthFunc(s.GEQUAL);break;case Ar:s.depthFunc(s.GREATER);break;case Cr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=le}},setLocked:function(le){I=le},setClear:function(le){se!==le&&(s.clearDepth(le),se=le)},reset:function(){I=!1,G=null,Z=null,se=null}}}function n(){let I=!1,oe=null,G=null,Z=null,se=null,le=null,ze=null,ot=null,xt=null;return{setTest:function(We){I||(We?ge(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(We){oe!==We&&!I&&(s.stencilMask(We),oe=We)},setFunc:function(We,yt,Jt){(G!==We||Z!==yt||se!==Jt)&&(s.stencilFunc(We,yt,Jt),G=We,Z=yt,se=Jt)},setOp:function(We,yt,Jt){(le!==We||ze!==yt||ot!==Jt)&&(s.stencilOp(We,yt,Jt),le=We,ze=yt,ot=Jt)},setLocked:function(We){I=We},setClear:function(We){xt!==We&&(s.clearStencil(We),xt=We)},reset:function(){I=!1,oe=null,G=null,Z=null,se=null,le=null,ze=null,ot=null,xt=null}}}const i=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},m=new WeakMap,f=[],u=null,g=!1,_=null,p=null,d=null,b=null,y=null,E=null,C=null,w=new Ne(0,0,0),S=0,R=!1,z=null,v=null,T=null,B=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,V=0;const J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=V>=2);let W=null,ce={};const he=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Ge=new Je().fromArray(he),$e=new Je().fromArray(_e);function q(I,oe,G,Z){const se=new Uint8Array(4),le=s.createTexture();s.bindTexture(I,le),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<G;ze++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,se):s.texImage2D(oe+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,se);return le}const Q={};Q[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),r.setFunc(li),Fe(!1),He(Ga),ge(s.CULL_FACE),L(xn);function ge(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function de(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function Re(I,oe){return h[I]!==oe?(s.bindFramebuffer(I,oe),h[I]=oe,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function be(I,oe){let G=f,Z=!1;if(I){G=m.get(oe),G===void 0&&(G=[],m.set(oe,G));const se=I.textures;if(G.length!==se.length||G[0]!==s.COLOR_ATTACHMENT0){for(let le=0,ze=se.length;le<ze;le++)G[le]=s.COLOR_ATTACHMENT0+le;G.length=se.length,Z=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,Z=!0);Z&&s.drawBuffers(G)}function ke(I){return u!==I?(s.useProgram(I),u=I,!0):!1}const Ze={[In]:s.FUNC_ADD,[Ql]:s.FUNC_SUBTRACT,[ec]:s.FUNC_REVERSE_SUBTRACT};Ze[tc]=s.MIN,Ze[nc]=s.MAX;const Be={[ic]:s.ZERO,[sc]:s.ONE,[rc]:s.SRC_COLOR,[yr]:s.SRC_ALPHA,[dc]:s.SRC_ALPHA_SATURATE,[cc]:s.DST_COLOR,[oc]:s.DST_ALPHA,[ac]:s.ONE_MINUS_SRC_COLOR,[Sr]:s.ONE_MINUS_SRC_ALPHA,[hc]:s.ONE_MINUS_DST_COLOR,[lc]:s.ONE_MINUS_DST_ALPHA,[uc]:s.CONSTANT_COLOR,[fc]:s.ONE_MINUS_CONSTANT_COLOR,[pc]:s.CONSTANT_ALPHA,[mc]:s.ONE_MINUS_CONSTANT_ALPHA};function L(I,oe,G,Z,se,le,ze,ot,xt,We){if(I===xn){g===!0&&(de(s.BLEND),g=!1);return}if(g===!1&&(ge(s.BLEND),g=!0),I!==jl){if(I!==_||We!==R){if((p!==In||y!==In)&&(s.blendEquation(s.FUNC_ADD),p=In,y=In),We)switch(I){case ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case Xa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}d=null,b=null,E=null,C=null,w.set(0,0,0),S=0,_=I,R=We}return}se=se||oe,le=le||G,ze=ze||Z,(oe!==p||se!==y)&&(s.blendEquationSeparate(Ze[oe],Ze[se]),p=oe,y=se),(G!==d||Z!==b||le!==E||ze!==C)&&(s.blendFuncSeparate(Be[G],Be[Z],Be[le],Be[ze]),d=G,b=Z,E=le,C=ze),(ot.equals(w)===!1||xt!==S)&&(s.blendColor(ot.r,ot.g,ot.b,xt),w.copy(ot),S=xt),_=I,R=!1}function Et(I,oe){I.side===It?de(s.CULL_FACE):ge(s.CULL_FACE);let G=I.side===bt;oe&&(G=!G),Fe(G),I.blending===ri&&I.transparent===!1?L(xn):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),i.setMask(I.colorWrite);const Z=I.stencilWrite;a.setTest(Z),Z&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(I){z!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),z=I)}function He(I){I!==Kl?(ge(s.CULL_FACE),I!==v&&(I===Ga?s.cullFace(s.BACK):I===Zl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),v=I}function Ee(I){I!==T&&(K&&s.lineWidth(I),T=I)}function Qe(I,oe,G){I?(ge(s.POLYGON_OFFSET_FILL),(B!==oe||H!==G)&&(s.polygonOffset(oe,G),B=oe,H=G)):de(s.POLYGON_OFFSET_FILL)}function Ce(I){I?ge(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function A(I){I===void 0&&(I=s.TEXTURE0+X-1),W!==I&&(s.activeTexture(I),W=I)}function x(I,oe,G){G===void 0&&(W===null?G=s.TEXTURE0+X-1:G=W);let Z=ce[G];Z===void 0&&(Z={type:void 0,texture:void 0},ce[G]=Z),(Z.type!==I||Z.texture!==oe)&&(W!==G&&(s.activeTexture(G),W=G),s.bindTexture(I,oe||Q[I]),Z.type=I,Z.texture=oe)}function F(){const I=ce[W];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(I){Ge.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Ge.copy(I))}function pe(I){$e.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),$e.copy(I))}function Oe(I,oe){let G=l.get(oe);G===void 0&&(G=new WeakMap,l.set(oe,G));let Z=G.get(I);Z===void 0&&(Z=s.getUniformBlockIndex(oe,I.name),G.set(I,Z))}function Pe(I,oe){const Z=l.get(oe).get(I);o.get(oe)!==Z&&(s.uniformBlockBinding(oe,Z,I.__bindingPointIndex),o.set(oe,Z))}function je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},W=null,ce={},h={},m=new WeakMap,f=[],u=null,g=!1,_=null,p=null,d=null,b=null,y=null,E=null,C=null,w=new Ne(0,0,0),S=0,R=!1,z=null,v=null,T=null,B=null,H=null,Ge.set(0,0,s.canvas.width,s.canvas.height),$e.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:ge,disable:de,bindFramebuffer:Re,drawBuffers:be,useProgram:ke,setBlending:L,setMaterial:Et,setFlipSided:Fe,setCullFace:He,setLineWidth:Ee,setPolygonOffset:Qe,setScissorTest:Ce,activeTexture:A,bindTexture:x,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:fe,texImage3D:we,updateUBOMapping:Oe,uniformBlockBinding:Pe,texStorage2D:Ve,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:ie,compressedTexSubImage3D:ue,scissor:Ae,viewport:pe,reset:je}}function Oo(s,e,t,n){const i=Bp(n);switch(t){case Jo:return s*e;case Qo:return s*e;case el:return s*e*2;case tl:return s*e/i.components*i.byteLength;case pa:return s*e/i.components*i.byteLength;case nl:return s*e*2/i.components*i.byteLength;case ma:return s*e*2/i.components*i.byteLength;case jo:return s*e*3/i.components*i.byteLength;case Vt:return s*e*4/i.components*i.byteLength;case ga:return s*e*4/i.components*i.byteLength;case hs:case ds:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case us:case fs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nr:case Or:return Math.max(s,16)*Math.max(e,8)/4;case Ur:case Fr:return Math.max(s,8)*Math.max(e,8)/2;case kr:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $r:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zr:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case jr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qr:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ea:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ps:case ta:case na:return Math.ceil(s/4)*Math.ceil(e/4)*16;case il:case ia:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sa:case ra:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bp(s){switch(s){case ln:case $o:return{byteLength:1,components:1};case Ci:case Ko:case Ri:return{byteLength:2,components:1};case ua:case fa:return{byteLength:2,components:4};case kn:case da:case an:return{byteLength:4,components:1};case Zo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function zp(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap;let m;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return u?new OffscreenCanvas(A,x):Ss("canvas")}function _(A,x,F){let $=1;const j=Ce(A);if((j.width>F||j.height>F)&&($=F/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor($*j.width),xe=Math.floor($*j.height);m===void 0&&(m=g(Y,xe));const ie=x?g(Y,xe):m;return ie.width=Y,ie.height=xe,ie.getContext("2d").drawImage(A,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+xe+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function p(A){return A.generateMipmaps&&A.minFilter!==Ut&&A.minFilter!==zt}function d(A){s.generateMipmap(A)}function b(A,x,F,$,j=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),x===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),x===s.RGBA){const xe=j?vs:Ye.getTransfer($);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=xe===tt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(A,x){let F;return A?x===null||x===kn||x===di?F=s.DEPTH24_STENCIL8:x===an?F=s.DEPTH32F_STENCIL8:x===Ci&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===di?F=s.DEPTH_COMPONENT24:x===an?F=s.DEPTH_COMPONENT32F:x===Ci&&(F=s.DEPTH_COMPONENT16),F}function E(A,x){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ut&&A.minFilter!==zt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){const x=A.target;x.removeEventListener("dispose",C),S(x),x.isVideoTexture&&h.delete(x)}function w(A){const x=A.target;x.removeEventListener("dispose",w),z(x)}function S(A){const x=n.get(A);if(x.__webglInit===void 0)return;const F=A.source,$=f.get(F);if($){const j=$[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(A),Object.keys($).length===0&&f.delete(F)}n.remove(A)}function R(A){const x=n.get(A);s.deleteTexture(x.__webglTexture);const F=A.source,$=f.get(F);delete $[x.__cacheKey],a.memory.textures--}function z(A){const x=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let j=0;j<x.__webglFramebuffer[$].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[$][j]);else s.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)s.deleteFramebuffer(x.__webglFramebuffer[$]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=A.textures;for(let $=0,j=F.length;$<j;$++){const Y=n.get(F[$]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(A)}let v=0;function T(){v=0}function B(){const A=v;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),v+=1,A}function H(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function X(A,x){const F=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$e(F,A,x);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function K(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){$e(F,A,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function V(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){$e(F,A,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function J(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){q(F,A,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}const W={[Dr]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[Ir]:s.MIRRORED_REPEAT},ce={[Ut]:s.NEAREST,[Tc]:s.NEAREST_MIPMAP_NEAREST,[Bi]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[Ns]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},he={[Cc]:s.NEVER,[Uc]:s.ALWAYS,[Rc]:s.LESS,[rl]:s.LEQUAL,[Pc]:s.EQUAL,[Ic]:s.GEQUAL,[Lc]:s.GREATER,[Dc]:s.NOTEQUAL};function _e(A,x){if(x.type===an&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===zt||x.magFilter===Ns||x.magFilter===Bi||x.magFilter===Fn||x.minFilter===zt||x.minFilter===Ns||x.minFilter===Bi||x.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,W[x.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,W[x.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,W[x.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ce[x.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ut||x.minFilter!==Bi&&x.minFilter!==Fn||x.type===an&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ge(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));const $=x.source;let j=f.get($);j===void 0&&(j={},f.set($,j));const Y=H(x);if(Y!==A.__cacheKey){j[Y]===void 0&&(j[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[Y].usedTimes++;const xe=j[A.__cacheKey];xe!==void 0&&(j[A.__cacheKey].usedTimes--,xe.usedTimes===0&&R(x)),A.__cacheKey=Y,A.__webglTexture=j[Y].texture}return F}function $e(A,x,F){let $=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=s.TEXTURE_3D);const j=Ge(A,x),Y=x.source;t.bindTexture($,A.__webglTexture,s.TEXTURE0+F);const xe=n.get(Y);if(Y.version!==xe.__version||j===!0){t.activeTexture(s.TEXTURE0+F);const ie=Ye.getPrimaries(Ye.workingColorSpace),ue=x.colorSpace===_n?null:Ye.getPrimaries(x.colorSpace),Ve=x.colorSpace===_n||ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ee=_(x.image,!1,i.maxTextureSize);ee=Qe(x,ee);const fe=r.convert(x.format,x.colorSpace),we=r.convert(x.type);let Ae=b(x.internalFormat,fe,we,x.colorSpace,x.isVideoTexture);_e($,x);let pe;const Oe=x.mipmaps,Pe=x.isVideoTexture!==!0,je=xe.__version===void 0||j===!0,I=Y.dataReady,oe=E(x,ee);if(x.isDepthTexture)Ae=y(x.format===ui,x.type),je&&(Pe?t.texStorage2D(s.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,we,null));else if(x.isDataTexture)if(Oe.length>0){Pe&&je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Oe[0].width,Oe[0].height);for(let G=0,Z=Oe.length;G<Z;G++)pe=Oe[G],Pe?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,pe.width,pe.height,fe,we,pe.data):t.texImage2D(s.TEXTURE_2D,G,Ae,pe.width,pe.height,0,fe,we,pe.data);x.generateMipmaps=!1}else Pe?(je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height),I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,fe,we,ee.data)):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,we,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pe&&je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,Oe[0].width,Oe[0].height,ee.depth);for(let G=0,Z=Oe.length;G<Z;G++)if(pe=Oe[G],x.format!==Vt)if(fe!==null)if(Pe){if(I)if(x.layerUpdates.size>0){const se=Oo(pe.width,pe.height,x.format,x.type);for(const le of x.layerUpdates){const ze=pe.data.subarray(le*se/pe.data.BYTES_PER_ELEMENT,(le+1)*se/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,le,pe.width,pe.height,1,fe,ze,0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,pe.width,pe.height,ee.depth,fe,pe.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Ae,pe.width,pe.height,ee.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?I&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,pe.width,pe.height,ee.depth,fe,we,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,G,Ae,pe.width,pe.height,ee.depth,0,fe,we,pe.data)}else{Pe&&je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Oe[0].width,Oe[0].height);for(let G=0,Z=Oe.length;G<Z;G++)pe=Oe[G],x.format!==Vt?fe!==null?Pe?I&&t.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,G,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,pe.width,pe.height,fe,we,pe.data):t.texImage2D(s.TEXTURE_2D,G,Ae,pe.width,pe.height,0,fe,we,pe.data)}else if(x.isDataArrayTexture)if(Pe){if(je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,ee.width,ee.height,ee.depth),I)if(x.layerUpdates.size>0){const G=Oo(ee.width,ee.height,x.format,x.type);for(const Z of x.layerUpdates){const se=ee.data.subarray(Z*G/ee.data.BYTES_PER_ELEMENT,(Z+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,fe,we,se)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,we,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,fe,we,ee.data);else if(x.isData3DTexture)Pe?(je&&t.texStorage3D(s.TEXTURE_3D,oe,Ae,ee.width,ee.height,ee.depth),I&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,we,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,fe,we,ee.data);else if(x.isFramebufferTexture){if(je)if(Pe)t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height);else{let G=ee.width,Z=ee.height;for(let se=0;se<oe;se++)t.texImage2D(s.TEXTURE_2D,se,Ae,G,Z,0,fe,we,null),G>>=1,Z>>=1}}else if(Oe.length>0){if(Pe&&je){const G=Ce(Oe[0]);t.texStorage2D(s.TEXTURE_2D,oe,Ae,G.width,G.height)}for(let G=0,Z=Oe.length;G<Z;G++)pe=Oe[G],Pe?I&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,fe,we,pe):t.texImage2D(s.TEXTURE_2D,G,Ae,fe,we,pe);x.generateMipmaps=!1}else if(Pe){if(je){const G=Ce(ee);t.texStorage2D(s.TEXTURE_2D,oe,Ae,G.width,G.height)}I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,we,ee)}else t.texImage2D(s.TEXTURE_2D,0,Ae,fe,we,ee);p(x)&&d($),xe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function q(A,x,F){if(x.image.length!==6)return;const $=Ge(A,x),j=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);const Y=n.get(j);if(j.version!==Y.__version||$===!0){t.activeTexture(s.TEXTURE0+F);const xe=Ye.getPrimaries(Ye.workingColorSpace),ie=x.colorSpace===_n?null:Ye.getPrimaries(x.colorSpace),ue=x.colorSpace===_n||xe===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ve=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!Ve&&!ee?fe[Z]=_(x.image[Z],!0,i.maxCubemapSize):fe[Z]=ee?x.image[Z].image:x.image[Z],fe[Z]=Qe(x,fe[Z]);const we=fe[0],Ae=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),Oe=b(x.internalFormat,Ae,pe,x.colorSpace),Pe=x.isVideoTexture!==!0,je=Y.__version===void 0||$===!0,I=j.dataReady;let oe=E(x,we);_e(s.TEXTURE_CUBE_MAP,x);let G;if(Ve){Pe&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Oe,we.width,we.height);for(let Z=0;Z<6;Z++){G=fe[Z].mipmaps;for(let se=0;se<G.length;se++){const le=G[se];x.format!==Vt?Ae!==null?Pe?I&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,le.width,le.height,Ae,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Oe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,le.width,le.height,Ae,pe,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Oe,le.width,le.height,0,Ae,pe,le.data)}}}else{if(G=x.mipmaps,Pe&&je){G.length>0&&oe++;const Z=Ce(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Oe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){Pe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,Ae,pe,fe[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,fe[Z].width,fe[Z].height,0,Ae,pe,fe[Z].data);for(let se=0;se<G.length;se++){const ze=G[se].image[Z].image;Pe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,ze.width,ze.height,Ae,pe,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Oe,ze.width,ze.height,0,Ae,pe,ze.data)}}else{Pe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,pe,fe[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,Ae,pe,fe[Z]);for(let se=0;se<G.length;se++){const le=G[se];Pe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,Ae,pe,le.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Oe,Ae,pe,le.image[Z])}}}p(x)&&d(s.TEXTURE_CUBE_MAP),Y.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Q(A,x,F,$,j,Y){const xe=r.convert(F.format,F.colorSpace),ie=r.convert(F.type),ue=b(F.internalFormat,xe,ie,F.colorSpace);if(!n.get(x).__hasExternalTextures){const ee=Math.max(1,x.width>>Y),fe=Math.max(1,x.height>>Y);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,ue,ee,fe,x.depth,0,xe,ie,null):t.texImage2D(j,Y,ue,ee,fe,0,xe,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,n.get(F).__webglTexture,0,Fe(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,j,n.get(F).__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(A,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),x.depthBuffer){const $=x.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=y(x.stencilBuffer,j),xe=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=Fe(x);He(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Y,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,A)}else{const $=x.textures;for(let j=0;j<$.length;j++){const Y=$[j],xe=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ue=b(Y.internalFormat,xe,ie,Y.colorSpace),Ve=Fe(x);F&&He(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,ue,x.width,x.height):He(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,ue,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ue,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const $=n.get(x.depthTexture).__webglTexture,j=Fe(x);if(x.depthTexture.format===ai)He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(x.depthTexture.format===ui)He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Re(A){const x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=$}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");de(x.__webglFramebuffer,A)}else if(F){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=s.createRenderbuffer(),ge(x.__webglDepthbuffer[$],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ge(x.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(A,x,F){const $=n.get(A);x!==void 0&&Q($.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Re(A)}function ke(A){const x=A.texture,F=n.get(A),$=n.get(x);A.addEventListener("dispose",w);const j=A.textures,Y=A.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=x.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let ue=0;ue<x.mipmaps.length;ue++)F.__webglFramebuffer[ie][ue]=s.createFramebuffer()}else F.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)F.__webglFramebuffer[ie]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ie=0,ue=j.length;ie<ue;ie++){const Ve=n.get(j[ie]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&He(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){const ue=j[ie];F.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);const Ve=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),fe=b(ue.internalFormat,Ve,ee,ue.colorSpace,A.isXRRenderTarget===!0),we=Fe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,we,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),_e(s.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)Q(F.__webglFramebuffer[ie][ue],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ue);else Q(F.__webglFramebuffer[ie],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(x)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ie=0,ue=j.length;ie<ue;ie++){const Ve=j[ie],ee=n.get(Ve);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),_e(s.TEXTURE_2D,Ve),Q(F.__webglFramebuffer,A,Ve,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,0),p(Ve)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),_e(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)Q(F.__webglFramebuffer[ue],A,x,s.COLOR_ATTACHMENT0,ie,ue);else Q(F.__webglFramebuffer,A,x,s.COLOR_ATTACHMENT0,ie,0);p(x)&&d(ie),t.unbindTexture()}A.depthBuffer&&Re(A)}function Ze(A){const x=A.textures;for(let F=0,$=x.length;F<$;F++){const j=x[F];if(p(j)){const Y=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,xe=n.get(j).__webglTexture;t.bindTexture(Y,xe),d(Y),t.unbindTexture()}}}const Be=[],L=[];function Et(A){if(A.samples>0){if(He(A)===!1){const x=A.textures,F=A.width,$=A.height;let j=s.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(A),ie=x.length>1;if(ie)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const Ve=n.get(x[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ve,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,j,s.NEAREST),l===!0&&(Be.length=0,L.length=0,Be.push(s.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(Y),L.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const Ve=n.get(x[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Fe(A){return Math.min(i.maxSamples,A.samples)}function He(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ee(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Qe(A,x){const F=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==bn&&F!==_n&&(Ye.getTransfer(F)===tt?($!==Vt||j!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=T,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=be,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=He}function Hp(s,e){function t(n,i=_n){let r;const a=Ye.getTransfer(i);if(n===ln)return s.UNSIGNED_BYTE;if(n===ua)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zo)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$o)return s.BYTE;if(n===Ko)return s.SHORT;if(n===Ci)return s.UNSIGNED_SHORT;if(n===da)return s.INT;if(n===kn)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===Ri)return s.HALF_FLOAT;if(n===Jo)return s.ALPHA;if(n===jo)return s.RGB;if(n===Vt)return s.RGBA;if(n===Qo)return s.LUMINANCE;if(n===el)return s.LUMINANCE_ALPHA;if(n===ai)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===tl)return s.RED;if(n===pa)return s.RED_INTEGER;if(n===nl)return s.RG;if(n===ma)return s.RG_INTEGER;if(n===ga)return s.RGBA_INTEGER;if(n===hs||n===ds||n===us||n===fs)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ur||n===Nr||n===Fr||n===Or)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Or)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kr||n===Br||n===zr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kr||n===Br)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hr||n===Vr||n===Gr||n===Wr||n===Xr||n===qr||n===Yr||n===$r||n===Kr||n===Zr||n===Jr||n===jr||n===Qr||n===ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$r)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ps||n===ta||n===na)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ps)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===ia||n===sa||n===ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===di?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Vp extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class On extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gp={type:"move"};class dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xp=`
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

}`;class qp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:Wp,fragmentShader:Xp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yp extends pi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,f=null,u=null,g=null;const _=new qp,p=t.getContextAttributes();let d=null,b=null;const y=[],E=[],C=new ae;let w=null;const S=new Pt;S.layers.enable(1),S.viewport=new Je;const R=new Pt;R.layers.enable(2),R.viewport=new Je;const z=[S,R],v=new Vp;v.layers.enable(1),v.layers.enable(2);let T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=y[q];return Q===void 0&&(Q=new dr,y[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=y[q];return Q===void 0&&(Q=new dr,y[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=y[q];return Q===void 0&&(Q=new dr,y[q]=Q),Q.getHandSpace()};function H(q){const Q=E.indexOf(q.inputSource);if(Q===-1)return;const ge=y[Q];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",K);for(let q=0;q<y.length;q++){const Q=E[q];Q!==null&&(E[q]=null,y[q].disconnect(Q))}T=null,B=null,_.reset(),e.setRenderTarget(d),u=null,f=null,m=null,i=null,b=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",X),i.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Bn(u.framebufferWidth,u.framebufferHeight,{format:Vt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,ge=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?ui:ai,ge=p.stencil?di:kn);const Re={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};m=new XRWebGLBinding(i,t),f=m.createProjectionLayer(Re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Bn(f.textureWidth,f.textureHeight,{format:Vt,type:ln,depthTexture:new _l(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(q){for(let Q=0;Q<q.removed.length;Q++){const ge=q.removed[Q],de=E.indexOf(ge);de>=0&&(E[de]=null,y[de].disconnect(ge))}for(let Q=0;Q<q.added.length;Q++){const ge=q.added[Q];let de=E.indexOf(ge);if(de===-1){for(let be=0;be<y.length;be++)if(be>=E.length){E.push(ge),de=be;break}else if(E[be]===null){E[be]=ge,de=be;break}if(de===-1)break}const Re=y[de];Re&&Re.connect(ge)}}const V=new D,J=new D;function W(q,Q,ge){V.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(ge.matrixWorld);const de=V.distanceTo(J),Re=Q.projectionMatrix.elements,be=ge.projectionMatrix.elements,ke=Re[14]/(Re[10]-1),Ze=Re[14]/(Re[10]+1),Be=(Re[9]+1)/Re[5],L=(Re[9]-1)/Re[5],Et=(Re[8]-1)/Re[0],Fe=(be[8]+1)/be[0],He=ke*Et,Ee=ke*Fe,Qe=de/(-Et+Fe),Ce=Qe*-Et;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ce),q.translateZ(Qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const A=ke+Qe,x=Ze+Qe,F=He-Ce,$=Ee+(de-Ce),j=Be*Ze/x*A,Y=L*Ze/x*A;q.projectionMatrix.makePerspective(F,$,j,Y,A,x),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Q=q.near,ge=q.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),v.near=R.near=S.near=Q,v.far=R.far=S.far=ge,(T!==v.near||B!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,B=v.far);const de=q.parent,Re=v.cameras;ce(v,de);for(let be=0;be<Re.length;be++)ce(Re[be],de);Re.length===2?W(v,S,R):v.projectionMatrix.copy(S.projectionMatrix),he(q,v,de)};function he(q,Q,ge){ge===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=aa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let _e=null;function Ge(q,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let de=!1;ge.length!==v.cameras.length&&(v.cameras.length=0,de=!0);for(let be=0;be<ge.length;be++){const ke=ge[be];let Ze=null;if(u!==null)Ze=u.getViewport(ke);else{const L=m.getViewSubImage(f,ke);Ze=L.viewport,be===0&&(e.setRenderTargetTextures(b,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(b))}let Be=z[be];Be===void 0&&(Be=new Pt,Be.layers.enable(be),Be.viewport=new Je,z[be]=Be),Be.matrix.fromArray(ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),be===0&&(v.matrix.copy(Be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),de===!0&&v.cameras.push(Be)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const be=m.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&_.init(e,be,i.renderState)}}for(let ge=0;ge<y.length;ge++){const de=E[ge],Re=y[ge];de!==null&&Re!==void 0&&Re.update(de,Q,c||a)}_e&&_e(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const $e=new gl;$e.setAnimationLoop(Ge),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}}const Pn=new Kt,$p=new it;function Kp(s,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,fl(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,b,y,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&u(p,d,E)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,b,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===bt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===bt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const b=e.get(d),y=b.envMap,E=b.envMapRotation;y&&(p.envMap.value=y,Pn.copy(E),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),p.envMapRotation.value.setFromMatrix4($p.makeRotationFromEuler(Pn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,b,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=y*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const b=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zp(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const E=y.program;n.uniformBlockBinding(b,E)}function c(b,y){let E=i[b.id];E===void 0&&(g(b),E=h(b),i[b.id]=E,b.addEventListener("dispose",p));const C=y.program;n.updateUBOMapping(b,C);const w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){const y=m();b.__bindingPointIndex=y;const E=s.createBuffer(),C=b.__size,w=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,E),E}function m(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=i[b.id],E=b.uniforms,C=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,S=E.length;w<S;w++){const R=Array.isArray(E[w])?E[w]:[E[w]];for(let z=0,v=R.length;z<v;z++){const T=R[z];if(u(T,w,z,C)===!0){const B=T.__offset,H=Array.isArray(T.value)?T.value:[T.value];let X=0;for(let K=0;K<H.length;K++){const V=H[K],J=_(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,B+X,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(b,y,E,C){const w=b.value,S=y+"_"+E;if(C[S]===void 0)return typeof w=="number"||typeof w=="boolean"?C[S]=w:C[S]=w.clone(),!0;{const R=C[S];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[S]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(b){const y=b.uniforms;let E=0;const C=16;for(let S=0,R=y.length;S<R;S++){const z=Array.isArray(y[S])?y[S]:[y[S]];for(let v=0,T=z.length;v<T;v++){const B=z[v],H=Array.isArray(B.value)?B.value:[B.value];for(let X=0,K=H.length;X<K;X++){const V=H[X],J=_(V),W=E%C,ce=W%J.boundary,he=W+ce;E+=ce,he!==0&&C-he<J.storage&&(E+=C-he),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=J.storage}}}const w=E%C;return w>0&&(E+=C-w),b.__size=E,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const E=a.indexOf(y.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}class Jp{constructor(e={}){const{canvas:t=Fc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const u=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const d=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=yn,this.toneMappingExposure=1;const y=this;let E=!1,C=0,w=0,S=null,R=-1,z=null;const v=new Je,T=new Je;let B=null;const H=new Ne(0);let X=0,K=t.width,V=t.height,J=1,W=null,ce=null;const he=new Je(0,0,K,V),_e=new Je(0,0,K,V);let Ge=!1;const $e=new xa;let q=!1,Q=!1;const ge=new it,de=new it,Re=new D,be=new Je,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Be(){return S===null?J:1}let L=n;function Et(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ha}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",le,!1),L===null){const U="webgl2";if(L=Et(U,M),L===null)throw Et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Fe,He,Ee,Qe,Ce,A,x,F,$,j,Y,xe,ie,ue,Ve,ee,fe,we,Ae,pe,Oe,Pe,je,I;function oe(){Fe=new tf(L),Fe.init(),Pe=new Hp(L,Fe),He=new Ku(L,Fe,e,Pe),Ee=new kp(L),He.reverseDepthBuffer&&Ee.buffers.depth.setReversed(!0),Qe=new rf(L),Ce=new bp,A=new zp(L,Fe,Ee,Ce,He,Pe,Qe),x=new Ju(y),F=new ef(y),$=new dh(L),je=new Yu(L,$),j=new nf(L,$,Qe,je),Y=new of(L,j,$,Qe),Ae=new af(L,He,A),ee=new Zu(Ce),xe=new Mp(y,x,F,Fe,He,je,ee),ie=new Kp(y,Ce),ue=new Ep,Ve=new Lp(Fe),we=new qu(y,x,F,Ee,Y,f,l),fe=new Fp(y,Y,He),I=new Zp(L,Qe,He,Ee),pe=new $u(L,Fe,Qe),Oe=new sf(L,Fe,Qe),Qe.programs=xe.programs,y.capabilities=He,y.extensions=Fe,y.properties=Ce,y.renderLists=ue,y.shadowMap=fe,y.state=Ee,y.info=Qe}oe();const G=new Yp(y,L);this.xr=G,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=Fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(M){M!==void 0&&(J=M,this.setSize(K,V,!1))},this.getSize=function(M){return M.set(K,V)},this.setSize=function(M,U,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=M,V=U,t.width=Math.floor(M*J),t.height=Math.floor(U*J),O===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(K*J,V*J).floor()},this.setDrawingBufferSize=function(M,U,O){K=M,V=U,J=O,t.width=Math.floor(M*O),t.height=Math.floor(U*O),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(v)},this.getViewport=function(M){return M.copy(he)},this.setViewport=function(M,U,O,k){M.isVector4?he.set(M.x,M.y,M.z,M.w):he.set(M,U,O,k),Ee.viewport(v.copy(he).multiplyScalar(J).round())},this.getScissor=function(M){return M.copy(_e)},this.setScissor=function(M,U,O,k){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,U,O,k),Ee.scissor(T.copy(_e).multiplyScalar(J).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){Ee.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){W=M},this.setTransparentSort=function(M){ce=M},this.getClearColor=function(M){return M.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(M=!0,U=!0,O=!0){let k=0;if(M){let N=!1;if(S!==null){const te=S.texture.format;N=te===ga||te===ma||te===pa}if(N){const te=S.texture.type,re=te===ln||te===kn||te===Ci||te===di||te===ua||te===fa,me=we.getClearColor(),ve=we.getClearAlpha(),Me=me.r,Te=me.g,ye=me.b;re?(u[0]=Me,u[1]=Te,u[2]=ye,u[3]=ve,L.clearBufferuiv(L.COLOR,0,u)):(g[0]=Me,g[1]=Te,g[2]=ye,g[3]=ve,L.clearBufferiv(L.COLOR,0,g))}else k|=L.COLOR_BUFFER_BIT}U&&(k|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),O&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ue.dispose(),Ve.dispose(),Ce.dispose(),x.dispose(),F.dispose(),Y.dispose(),je.dispose(),I.dispose(),xe.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ca),G.removeEventListener("sessionend",Ra),Tn.stop()};function Z(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const M=Qe.autoReset,U=fe.enabled,O=fe.autoUpdate,k=fe.needsUpdate,N=fe.type;oe(),Qe.autoReset=M,fe.enabled=U,fe.autoUpdate=O,fe.needsUpdate=k,fe.type=N}function le(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){const U=M.target;U.removeEventListener("dispose",ze),ot(U)}function ot(M){xt(M),Ce.remove(M)}function xt(M){const U=Ce.get(M).programs;U!==void 0&&(U.forEach(function(O){xe.releaseProgram(O)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,O,k,N,te){U===null&&(U=ke);const re=N.isMesh&&N.matrixWorld.determinant()<0,me=Rl(M,U,O,k,N);Ee.setMaterial(k,re);let ve=O.index,Me=1;if(k.wireframe===!0){if(ve=j.getWireframeAttribute(O),ve===void 0)return;Me=2}const Te=O.drawRange,ye=O.attributes.position;let Ke=Te.start*Me,et=(Te.start+Te.count)*Me;te!==null&&(Ke=Math.max(Ke,te.start*Me),et=Math.min(et,(te.start+te.count)*Me)),ve!==null?(Ke=Math.max(Ke,0),et=Math.min(et,ve.count)):ye!=null&&(Ke=Math.max(Ke,0),et=Math.min(et,ye.count));const st=et-Ke;if(st<0||st===1/0)return;je.setup(N,k,me,O,ve);let wt,Xe=pe;if(ve!==null&&(wt=$.get(ve),Xe=Oe,Xe.setIndex(wt)),N.isMesh)k.wireframe===!0?(Ee.setLineWidth(k.wireframeLinewidth*Be()),Xe.setMode(L.LINES)):Xe.setMode(L.TRIANGLES);else if(N.isLine){let Se=k.linewidth;Se===void 0&&(Se=1),Ee.setLineWidth(Se*Be()),N.isLineSegments?Xe.setMode(L.LINES):N.isLineLoop?Xe.setMode(L.LINE_LOOP):Xe.setMode(L.LINE_STRIP)}else N.isPoints?Xe.setMode(L.POINTS):N.isSprite&&Xe.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Xe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Se=N._multiDrawStarts,ft=N._multiDrawCounts,qe=N._multiDrawCount,Ft=ve?$.get(ve).bytesPerElement:1,zn=Ce.get(k).currentProgram.getUniforms();for(let At=0;At<qe;At++)zn.setValue(L,"_gl_DrawID",At),Xe.render(Se[At]/Ft,ft[At])}else if(N.isInstancedMesh)Xe.renderInstances(Ke,st,N.count);else if(O.isInstancedBufferGeometry){const Se=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ft=Math.min(O.instanceCount,Se);Xe.renderInstances(Ke,st,ft)}else Xe.render(Ke,st)};function We(M,U,O){M.transparent===!0&&M.side===It&&M.forceSinglePass===!1?(M.side=bt,M.needsUpdate=!0,Ni(M,U,O),M.side=Sn,M.needsUpdate=!0,Ni(M,U,O),M.side=It):Ni(M,U,O)}this.compile=function(M,U,O=null){O===null&&(O=M),p=Ve.get(O),p.init(U),b.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==O&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const k=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let re=0;re<te.length;re++){const me=te[re];We(me,O,N),k.add(me)}else We(te,O,N),k.add(te)}),b.pop(),p=null,k},this.compileAsync=function(M,U,O=null){const k=this.compile(M,U,O);return new Promise(N=>{function te(){if(k.forEach(function(re){Ce.get(re).currentProgram.isReady()&&k.delete(re)}),k.size===0){N(M);return}setTimeout(te,10)}Fe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let yt=null;function Jt(M){yt&&yt(M)}function Ca(){Tn.stop()}function Ra(){Tn.start()}const Tn=new gl;Tn.setAnimationLoop(Jt),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(M){yt=M,G.setAnimationLoop(M),M===null?Tn.stop():Tn.start()},G.addEventListener("sessionstart",Ca),G.addEventListener("sessionend",Ra),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,S),p=Ve.get(M,b.length),p.init(U),b.push(p),de.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$e.setFromProjectionMatrix(de),Q=this.localClippingEnabled,q=ee.init(this.clippingPlanes,Q),_=ue.get(M,d.length),_.init(),d.push(_),G.enabled===!0&&G.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&Cs(te,U,-1/0,y.sortObjects)}Cs(M,U,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(W,ce),Ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ze&&we.addToRenderList(_,M),this.info.render.frame++,q===!0&&ee.beginShadows();const O=p.state.shadowsArray;fe.render(O,M,U),q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=_.opaque,N=_.transmissive;if(p.setupLights(),U.isArrayCamera){const te=U.cameras;if(N.length>0)for(let re=0,me=te.length;re<me;re++){const ve=te[re];La(k,N,M,ve)}Ze&&we.render(M);for(let re=0,me=te.length;re<me;re++){const ve=te[re];Pa(_,M,ve,ve.viewport)}}else N.length>0&&La(k,N,M,U),Ze&&we.render(M),Pa(_,M,U);S!==null&&(A.updateMultisampleRenderTarget(S),A.updateRenderTargetMipmap(S)),M.isScene===!0&&M.onAfterRender(y,M,U),je.resetDefaultState(),R=-1,z=null,b.pop(),b.length>0?(p=b[b.length-1],q===!0&&ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Cs(M,U,O,k){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||$e.intersectsSprite(M)){k&&be.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);const re=Y.update(M),me=M.material;me.visible&&_.push(M,re,me,O,be.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||$e.intersectsObject(M))){const re=Y.update(M),me=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),be.copy(M.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),be.copy(re.boundingSphere.center)),be.applyMatrix4(M.matrixWorld).applyMatrix4(de)),Array.isArray(me)){const ve=re.groups;for(let Me=0,Te=ve.length;Me<Te;Me++){const ye=ve[Me],Ke=me[ye.materialIndex];Ke&&Ke.visible&&_.push(M,re,Ke,O,be.z,ye)}}else me.visible&&_.push(M,re,me,O,be.z,null)}}const te=M.children;for(let re=0,me=te.length;re<me;re++)Cs(te[re],U,O,k)}function Pa(M,U,O,k){const N=M.opaque,te=M.transmissive,re=M.transparent;p.setupLightsView(O),q===!0&&ee.setGlobalState(y.clippingPlanes,O),k&&Ee.viewport(v.copy(k)),N.length>0&&Ui(N,U,O),te.length>0&&Ui(te,U,O),re.length>0&&Ui(re,U,O),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function La(M,U,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Bn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Ri:ln,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const te=p.state.transmissionRenderTarget[k.id],re=k.viewport||v;te.setSize(re.z,re.w);const me=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&we.render(O);const ve=y.toneMapping;y.toneMapping=yn;const Me=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),q===!0&&ee.setGlobalState(y.clippingPlanes,k),Ui(M,O,k),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ye=0,Ke=U.length;ye<Ke;ye++){const et=U[ye],st=et.object,wt=et.geometry,Xe=et.material,Se=et.group;if(Xe.side===It&&st.layers.test(k.layers)){const ft=Xe.side;Xe.side=bt,Xe.needsUpdate=!0,Da(st,O,k,wt,Xe,Se),Xe.side=ft,Xe.needsUpdate=!0,Te=!0}}Te===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}y.setRenderTarget(me),y.setClearColor(H,X),Me!==void 0&&(k.viewport=Me),y.toneMapping=ve}function Ui(M,U,O){const k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,te=M.length;N<te;N++){const re=M[N],me=re.object,ve=re.geometry,Me=k===null?re.material:k,Te=re.group;me.layers.test(O.layers)&&Da(me,U,O,ve,Me,Te)}}function Da(M,U,O,k,N,te){M.onBeforeRender(y,U,O,k,N,te),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(y,U,O,k,M,te),N.transparent===!0&&N.side===It&&N.forceSinglePass===!1?(N.side=bt,N.needsUpdate=!0,y.renderBufferDirect(O,U,k,N,M,te),N.side=Sn,N.needsUpdate=!0,y.renderBufferDirect(O,U,k,N,M,te),N.side=It):y.renderBufferDirect(O,U,k,N,M,te),M.onAfterRender(y,U,O,k,N,te)}function Ni(M,U,O){U.isScene!==!0&&(U=ke);const k=Ce.get(M),N=p.state.lights,te=p.state.shadowsArray,re=N.state.version,me=xe.getParameters(M,N.state,te,U,O),ve=xe.getProgramCacheKey(me);let Me=k.programs;k.environment=M.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(M.isMeshStandardMaterial?F:x).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Me===void 0&&(M.addEventListener("dispose",ze),Me=new Map,k.programs=Me);let Te=Me.get(ve);if(Te!==void 0){if(k.currentProgram===Te&&k.lightsStateVersion===re)return Ua(M,me),Te}else me.uniforms=xe.getUniforms(M),M.onBeforeCompile(me,y),Te=xe.acquireProgram(me,ve),Me.set(ve,Te),k.uniforms=me.uniforms;const ye=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=ee.uniform),Ua(M,me),k.needsLights=Ll(M),k.lightsStateVersion=re,k.needsLights&&(ye.ambientLightColor.value=N.state.ambient,ye.lightProbe.value=N.state.probe,ye.directionalLights.value=N.state.directional,ye.directionalLightShadows.value=N.state.directionalShadow,ye.spotLights.value=N.state.spot,ye.spotLightShadows.value=N.state.spotShadow,ye.rectAreaLights.value=N.state.rectArea,ye.ltc_1.value=N.state.rectAreaLTC1,ye.ltc_2.value=N.state.rectAreaLTC2,ye.pointLights.value=N.state.point,ye.pointLightShadows.value=N.state.pointShadow,ye.hemisphereLights.value=N.state.hemi,ye.directionalShadowMap.value=N.state.directionalShadowMap,ye.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ye.spotShadowMap.value=N.state.spotShadowMap,ye.spotLightMatrix.value=N.state.spotLightMatrix,ye.spotLightMap.value=N.state.spotLightMap,ye.pointShadowMap.value=N.state.pointShadowMap,ye.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Te,k.uniformsList=null,Te}function Ia(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ua(M,U){const O=Ce.get(M);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function Rl(M,U,O,k,N){U.isScene!==!0&&(U=ke),A.resetTextureUnits();const te=U.fog,re=k.isMeshStandardMaterial?U.environment:null,me=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:bn,ve=(k.isMeshStandardMaterial?F:x).get(k.envMap||re),Me=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Te=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!O.morphAttributes.position,Ke=!!O.morphAttributes.normal,et=!!O.morphAttributes.color;let st=yn;k.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(st=y.toneMapping);const wt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Xe=wt!==void 0?wt.length:0,Se=Ce.get(k),ft=p.state.lights;if(q===!0&&(Q===!0||M!==z)){const Lt=M===z&&k.id===R;ee.setState(k,M,Lt)}let qe=!1;k.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==ft.state.version||Se.outputColorSpace!==me||N.isBatchedMesh&&Se.batching===!1||!N.isBatchedMesh&&Se.batching===!0||N.isBatchedMesh&&Se.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Se.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Se.instancing===!1||!N.isInstancedMesh&&Se.instancing===!0||N.isSkinnedMesh&&Se.skinning===!1||!N.isSkinnedMesh&&Se.skinning===!0||N.isInstancedMesh&&Se.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Se.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Se.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Se.instancingMorph===!1&&N.morphTexture!==null||Se.envMap!==ve||k.fog===!0&&Se.fog!==te||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ee.numPlanes||Se.numIntersection!==ee.numIntersection)||Se.vertexAlphas!==Me||Se.vertexTangents!==Te||Se.morphTargets!==ye||Se.morphNormals!==Ke||Se.morphColors!==et||Se.toneMapping!==st||Se.morphTargetsCount!==Xe)&&(qe=!0):(qe=!0,Se.__version=k.version);let Ft=Se.currentProgram;qe===!0&&(Ft=Ni(k,U,N));let zn=!1,At=!1,Rs=!1;const at=Ft.getUniforms(),cn=Se.uniforms;if(Ee.useProgram(Ft.program)&&(zn=!0,At=!0,Rs=!0),k.id!==R&&(R=k.id,At=!0),zn||z!==M){He.reverseDepthBuffer?(ge.copy(M.projectionMatrix),kc(ge),Bc(ge),at.setValue(L,"projectionMatrix",ge)):at.setValue(L,"projectionMatrix",M.projectionMatrix),at.setValue(L,"viewMatrix",M.matrixWorldInverse);const Lt=at.map.cameraPosition;Lt!==void 0&&Lt.setValue(L,Re.setFromMatrixPosition(M.matrixWorld)),He.logarithmicDepthBuffer&&at.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&at.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),z!==M&&(z=M,At=!0,Rs=!0)}if(N.isSkinnedMesh){at.setOptional(L,N,"bindMatrix"),at.setOptional(L,N,"bindMatrixInverse");const Lt=N.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),at.setValue(L,"boneTexture",Lt.boneTexture,A))}N.isBatchedMesh&&(at.setOptional(L,N,"batchingTexture"),at.setValue(L,"batchingTexture",N._matricesTexture,A),at.setOptional(L,N,"batchingIdTexture"),at.setValue(L,"batchingIdTexture",N._indirectTexture,A),at.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&at.setValue(L,"batchingColorTexture",N._colorsTexture,A));const Ps=O.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&Ae.update(N,O,Ft),(At||Se.receiveShadow!==N.receiveShadow)&&(Se.receiveShadow=N.receiveShadow,at.setValue(L,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(cn.envMap.value=ve,cn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),At&&(at.setValue(L,"toneMappingExposure",y.toneMappingExposure),Se.needsLights&&Pl(cn,Rs),te&&k.fog===!0&&ie.refreshFogUniforms(cn,te),ie.refreshMaterialUniforms(cn,k,J,V,p.state.transmissionRenderTarget[M.id]),gs.upload(L,Ia(Se),cn,A)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(gs.upload(L,Ia(Se),cn,A),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&at.setValue(L,"center",N.center),at.setValue(L,"modelViewMatrix",N.modelViewMatrix),at.setValue(L,"normalMatrix",N.normalMatrix),at.setValue(L,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Lt=k.uniformsGroups;for(let Ls=0,Dl=Lt.length;Ls<Dl;Ls++){const Na=Lt[Ls];I.update(Na,Ft),I.bind(Na,Ft)}}return Ft}function Pl(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ll(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(M,U,O){Ce.get(M.texture).__webglTexture=U,Ce.get(M.depthTexture).__webglTexture=O;const k=Ce.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=O===void 0,k.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const O=Ce.get(M);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,O=0){S=M,C=U,w=O;let k=!0,N=null,te=!1,re=!1;if(M){const ve=Ce.get(M);if(ve.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),k=!1;else if(ve.__webglFramebuffer===void 0)A.setupRenderTarget(M);else if(ve.__hasExternalTextures)A.rebindTextures(M,Ce.get(M.texture).__webglTexture,Ce.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ye=M.depthTexture;if(ve.__boundDepthTexture!==ye){if(ye!==null&&Ce.has(ye)&&(M.width!==ye.image.width||M.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(M)}}const Me=M.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(re=!0);const Te=Ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Te[U])?N=Te[U][O]:N=Te[U],te=!0):M.samples>0&&A.useMultisampledRTT(M)===!1?N=Ce.get(M).__webglMultisampledFramebuffer:Array.isArray(Te)?N=Te[O]:N=Te,v.copy(M.viewport),T.copy(M.scissor),B=M.scissorTest}else v.copy(he).multiplyScalar(J).floor(),T.copy(_e).multiplyScalar(J).floor(),B=Ge;if(Ee.bindFramebuffer(L.FRAMEBUFFER,N)&&k&&Ee.drawBuffers(M,N),Ee.viewport(v),Ee.scissor(T),Ee.setScissorTest(B),te){const ve=Ce.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,O)}else if(re){const ve=Ce.get(M.texture),Me=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,Me)}R=-1},this.readRenderTargetPixels=function(M,U,O,k,N,te,re){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){Ee.bindFramebuffer(L.FRAMEBUFFER,me);try{const ve=M.texture,Me=ve.format,Te=ve.type;if(!He.textureFormatReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-k&&O>=0&&O<=M.height-N&&L.readPixels(U,O,k,N,Pe.convert(Me),Pe.convert(Te),te)}finally{const ve=S!==null?Ce.get(S).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(M,U,O,k,N,te,re){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){const ve=M.texture,Me=ve.format,Te=ve.type;if(!He.textureFormatReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-k&&O>=0&&O<=M.height-N){Ee.bindFramebuffer(L.FRAMEBUFFER,me);const ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ye),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),L.readPixels(U,O,k,N,Pe.convert(Me),Pe.convert(Te),0);const Ke=S!==null?Ce.get(S).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,Ke);const et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Oc(L,et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(ye),L.deleteSync(et),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,O=0){M.isTexture!==!0&&(ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const k=Math.pow(2,-O),N=Math.floor(M.image.width*k),te=Math.floor(M.image.height*k),re=U!==null?U.x:0,me=U!==null?U.y:0;A.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,re,me,N,te),Ee.unbindTexture()},this.copyTextureToTexture=function(M,U,O=null,k=null,N=0){M.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],U=arguments[2],N=arguments[3]||0,O=null);let te,re,me,ve,Me,Te;O!==null?(te=O.max.x-O.min.x,re=O.max.y-O.min.y,me=O.min.x,ve=O.min.y):(te=M.image.width,re=M.image.height,me=0,ve=0),k!==null?(Me=k.x,Te=k.y):(Me=0,Te=0);const ye=Pe.convert(U.format),Ke=Pe.convert(U.type);A.setTexture2D(U,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const et=L.getParameter(L.UNPACK_ROW_LENGTH),st=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wt=L.getParameter(L.UNPACK_SKIP_PIXELS),Xe=L.getParameter(L.UNPACK_SKIP_ROWS),Se=L.getParameter(L.UNPACK_SKIP_IMAGES),ft=M.isCompressedTexture?M.mipmaps[N]:M.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,me),L.pixelStorei(L.UNPACK_SKIP_ROWS,ve),M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,Me,Te,te,re,ye,Ke,ft.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,Me,Te,ft.width,ft.height,ye,ft.data):L.texSubImage2D(L.TEXTURE_2D,N,Me,Te,te,re,ye,Ke,ft),L.pixelStorei(L.UNPACK_ROW_LENGTH,et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,st),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Se),N===0&&U.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(M,U,O=null,k=null,N=0){M.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,k=arguments[1]||null,M=arguments[2],U=arguments[3],N=arguments[4]||0);let te,re,me,ve,Me,Te,ye,Ke,et;const st=M.isCompressedTexture?M.mipmaps[N]:M.image;O!==null?(te=O.max.x-O.min.x,re=O.max.y-O.min.y,me=O.max.z-O.min.z,ve=O.min.x,Me=O.min.y,Te=O.min.z):(te=st.width,re=st.height,me=st.depth,ve=0,Me=0,Te=0),k!==null?(ye=k.x,Ke=k.y,et=k.z):(ye=0,Ke=0,et=0);const wt=Pe.convert(U.format),Xe=Pe.convert(U.type);let Se;if(U.isData3DTexture)A.setTexture3D(U,0),Se=L.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)A.setTexture2DArray(U,0),Se=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const ft=L.getParameter(L.UNPACK_ROW_LENGTH),qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ft=L.getParameter(L.UNPACK_SKIP_PIXELS),zn=L.getParameter(L.UNPACK_SKIP_ROWS),At=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,st.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,st.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,Me),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Te),M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Se,N,ye,Ke,et,te,re,me,wt,Xe,st.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Se,N,ye,Ke,et,te,re,me,wt,st.data):L.texSubImage3D(Se,N,ye,Ke,et,te,re,me,wt,Xe,st),L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At),N===0&&U.generateMipmaps&&L.generateMipmap(Se),Ee.unbindTexture()},this.initRenderTarget=function(M){Ce.get(M).__webglFramebuffer===void 0&&A.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?A.setTextureCube(M,0):M.isData3DTexture?A.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?A.setTexture2DArray(M,0):A.setTexture2D(M,0),Ee.unbindTexture()},this.resetState=function(){C=0,w=0,S=null,Ee.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===va?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===Ts?"display-p3":"srgb"}}class Sa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new Sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jp extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,i=[],r=[],a=[],o=new D,l=new it;for(let u=0;u<=e;u++){const g=u/e;i[u]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),m=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(pt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(pt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ma extends Zt{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*m+this.aX,c=f*m+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qp extends Ma{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ba(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+m)+(l-o)/m;f*=h,u*=h,i(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const as=new D,ur=new ba,fr=new ba,pr=new ba;class em extends Zt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(as.subVectors(i[0],i[1]).add(i[0]),c=as);const m=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(as.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=as),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(m),u),_=Math.pow(m.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ur.initNonuniformCatmullRom(c.x,m.x,f.x,h.x,g,_,p),fr.initNonuniformCatmullRom(c.y,m.y,f.y,h.y,g,_,p),pr.initNonuniformCatmullRom(c.z,m.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(ur.initCatmullRom(c.x,m.x,f.x,h.x,this.tension),fr.initCatmullRom(c.y,m.y,f.y,h.y,this.tension),pr.initCatmullRom(c.z,m.z,f.z,h.z,this.tension));return n.set(ur.calc(l),fr.calc(l),pr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ko(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function tm(s,e){const t=1-s;return t*t*e}function nm(s,e){return 2*(1-s)*s*e}function im(s,e){return s*s*e}function wi(s,e,t,n){return tm(s,e)+nm(s,t)+im(s,n)}function sm(s,e){const t=1-s;return t*t*t*e}function rm(s,e){const t=1-s;return 3*t*t*s*e}function am(s,e){return 3*(1-s)*s*s*e}function om(s,e){return s*s*s*e}function Ai(s,e,t,n,i){return sm(s,e)+rm(s,t)+am(s,n)+om(s,i)}class bl extends Zt{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ai(e,i.x,r.x,a.x,o.x),Ai(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lm extends Zt{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ai(e,i.x,r.x,a.x,o.x),Ai(e,i.y,r.y,a.y,o.y),Ai(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tl extends Zt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cm extends Zt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class El extends Zt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(wi(e,i.x,r.x,a.x),wi(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hm extends Zt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(wi(e,i.x,r.x,a.x),wi(e,i.y,r.y,a.y),wi(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wl extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],m=i[a>i.length-3?i.length-1:a+2];return n.set(ko(o,l.x,c.x,h.x,m.x),ko(o,l.y,c.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Bo=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:em,CubicBezierCurve:bl,CubicBezierCurve3:lm,EllipseCurve:Ma,LineCurve:Tl,LineCurve3:cm,QuadraticBezierCurve:El,QuadraticBezierCurve3:hm,SplineCurve:wl});class dm extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Bo[i.type]().fromJSON(i))}return this}}class um extends dm{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Tl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new El(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new bl(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new Ma(e,t,n,i,r,a,o,l);if(this.curves.length>0){const m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ws extends Nt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,m=new D,f=new ae,u=new D,g=new D,_=new D;let p=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-p,u.z=d*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-p,u.z=d*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let b=0;b<=t;b++){const y=n+b*h*i,E=Math.sin(y),C=Math.cos(y);for(let w=0;w<=e.length-1;w++){m.x=e[w].x*E,m.y=e[w].y,m.z=e[w].x*C,a.push(m.x,m.y,m.z),f.x=b/t,f.y=w/(e.length-1),o.push(f.x,f.y);const S=l[3*w+0]*E,R=l[3*w+1],z=l[3*w+0]*C;c.push(S,R,z)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){const E=y+b*e.length,C=E,w=E+e.length,S=E+e.length+1,R=E+1;r.push(C,w,R),r.push(S,R,w)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.points,e.segments,e.phiStart,e.phiLength)}}class Ta extends ws{constructor(e=1,t=1,n=4,i=8){const r=new um;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ta(e.radius,e.length,e.capSegments,e.radialSegments)}}class Mt extends Nt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],m=[],f=[],u=[];let g=0;const _=[],p=n/2;let d=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(u,2));function b(){const E=new D,C=new D;let w=0;const S=(t-e)/n;for(let R=0;R<=r;R++){const z=[],v=R/r,T=v*(t-e)+e;for(let B=0;B<=i;B++){const H=B/i,X=H*l+o,K=Math.sin(X),V=Math.cos(X);C.x=T*K,C.y=-v*n+p,C.z=T*V,m.push(C.x,C.y,C.z),E.set(K,S,V).normalize(),f.push(E.x,E.y,E.z),u.push(H,1-v),z.push(g++)}_.push(z)}for(let R=0;R<i;R++)for(let z=0;z<r;z++){const v=_[z][R],T=_[z+1][R],B=_[z+1][R+1],H=_[z][R+1];e>0&&(h.push(v,T,H),w+=3),t>0&&(h.push(T,B,H),w+=3)}c.addGroup(d,w,0),d+=w}function y(E){const C=g,w=new ae,S=new D;let R=0;const z=E===!0?e:t,v=E===!0?1:-1;for(let B=1;B<=i;B++)m.push(0,p*v,0),f.push(0,v,0),u.push(.5,.5),g++;const T=g;for(let B=0;B<=i;B++){const X=B/i*l+o,K=Math.cos(X),V=Math.sin(X);S.x=z*V,S.y=p*v,S.z=z*K,m.push(S.x,S.y,S.z),f.push(0,v,0),w.x=K*.5+.5,w.y=V*.5*v+.5,u.push(w.x,w.y),g++}for(let B=0;B<i;B++){const H=C+B,X=T+B;E===!0?h.push(X,X+1,H):h.push(X+1,X,H),R+=3}c.addGroup(d,R,E===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ea extends Nt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let m=e;const f=(t-e)/i,u=new D,g=new ae;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const d=r+p/n*a;u.x=m*Math.cos(d),u.y=m*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}m+=f}for(let _=0;_<i;_++){const p=_*(n+1);for(let d=0;d<n;d++){const b=d+p,y=b,E=b+n+1,C=b+n+2,w=b+1;o.push(y,E,w),o.push(E,C,w)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vn extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],m=new D,f=new D,u=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){const b=[],y=d/n;let E=0;d===0&&a===0?E=.5/t:d===n&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){const w=C/t;m.x=-e*Math.cos(i+w*r)*Math.sin(a+y*o),m.y=e*Math.cos(a+y*o),m.z=e*Math.sin(i+w*r)*Math.sin(a+y*o),g.push(m.x,m.y,m.z),f.copy(m).normalize(),_.push(f.x,f.y,f.z),p.push(w+E,1-y),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const y=h[d][b+1],E=h[d][b],C=h[d+1][b],w=h[d+1][b+1];(d!==0||a>0)&&u.push(y,E,w),(d!==n-1||l<Math.PI)&&u.push(E,C,w)}this.setIndex(u),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wa extends Nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,m=new D,f=new D;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const _=g/i*r,p=u/n*Math.PI*2;m.x=(e+t*Math.cos(p))*Math.cos(_),m.y=(e+t*Math.cos(p))*Math.sin(_),m.z=t*Math.sin(p),o.push(m.x,m.y,m.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(m,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const _=(i+1)*u+g-1,p=(i+1)*(u-1)+g-1,d=(i+1)*(u-1)+g,b=(i+1)*u+g;a.push(_,p,b),a.push(p,d,b)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ct extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Aa extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fm extends Aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mr=new it,zo=new D,Ho=new D;class Al{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ho),t.updateMatrixWorld(),mr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vo=new it,Ti=new D,gr=new D;class pm extends Al{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ti.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ti),gr.copy(n.position),gr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gr),n.updateMatrixWorld(),i.makeTranslation(-Ti.x,-Ti.y,-Ti.z),Vo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo)}}class mm extends Aa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gm extends Al{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Go extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new gm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);function As(s){const e=Math.max(0,Math.min(1,s));return 1-Math.pow(1-e,3)}function Ms(s,e,t,n,i,r){const a=Math.min(r,n/2,i/2);s.beginPath(),s.moveTo(e+a,t),s.lineTo(e+n-a,t),s.quadraticCurveTo(e+n,t,e+n,t+a),s.lineTo(e+n,t+i-a),s.quadraticCurveTo(e+n,t+i,e+n-a,t+i),s.lineTo(e+a,t+i),s.quadraticCurveTo(e,t+i,e,t+i-a),s.lineTo(e,t+a),s.quadraticCurveTo(e,t,e+a,t),s.closePath()}function Cl(s,e,t,n,i,r,a,o){if(e.clinkRing>.01){const c=18+(1-e.clinkRing)*Math.min(t,n)*.36;s.save(),s.globalAlpha=e.clinkRing*.85,s.strokeStyle=a,s.lineWidth=Math.max(1.5,e.clinkRing*7),s.beginPath(),s.arc(t*.5,(r+n*.5)*.5,c,0,Math.PI*2),s.stroke(),s.restore()}if(e.pressSpeedNorm>.08&&e.phase!=="title"){s.save(),s.strokeStyle=a,s.lineWidth=2.2,s.lineCap="round",s.globalAlpha=Math.min(.7,e.pressSpeedNorm*.75);for(let c=0;c<4;c++){const h=i-28+c*18+Math.sin(e.time*12+c)*2,m=(e.time*160+c*17)%34,f=r-46+m;s.beginPath(),s.moveTo(h,f),s.lineTo(h,f-10-e.pressSpeedNorm*14),s.stroke()}s.restore()}if(e.pressRipple>.02&&e.phase!=="title"){const l=e.pressX*t,c=e.pressY*n,h=16+e.pressRipple*54;s.save(),s.globalAlpha=(1-e.pressRipple)*.65,s.strokeStyle=a,s.lineWidth=3,s.beginPath(),s.arc(l,c,h,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(l,c,Math.max(6,h*.52),0,Math.PI*2),s.fillStyle=a,s.globalAlpha=(1-e.pressRipple)*.22,s.fill(),s.restore()}if(e.showFirstHint){const l=Math.sin(e.time*5.2)*8,c=i,h=r+56+l;s.save(),s.strokeStyle=o||a,s.fillStyle=a,s.lineWidth=2.6,s.setLineDash([4,3]),s.beginPath(),s.moveTo(c,r+34),s.lineTo(c,h+12),s.stroke(),s.setLineDash([]),s.beginPath(),s.moveTo(c-9,h+8),s.lineTo(c+9,h+8),s.lineTo(c,h+20),s.closePath(),s.fill(),o&&s.stroke();const m="按住 / 下拉压杯";s.font='900 12px "PingFang SC", sans-serif';const f=s.measureText(m).width+18;s.fillStyle="rgba(20, 12, 8, 0.82)",Ms(s,c-f/2,h+26,f,24,12),s.fill(),s.strokeStyle=a,s.lineWidth=1.6,s.stroke(),s.fillStyle="#fff5d4",s.textAlign="center",s.textBaseline="middle",s.fillText(m,c,h+38),s.restore()}}function vm(s,e,t,n,i,r=20){s.save(),s.fillStyle=i;for(let a=0;a<r;a++){const o=((a*73.1+Math.sin(n*.4+a)*26)%e+e)%e,l=((a*97.7-n*(9+a%4*3))%t+t)%t,c=.16+.25*(.5+.5*Math.sin(n*1.9+a*1.3)),h=1.2+a%3*.9;s.globalAlpha=c,s.beginPath(),s.arc(o,l,h,0,Math.PI*2),s.fill()}s.restore()}const ni=.088;class _m{constructor(e,t){P(this,"theme","banquet3d");P(this,"renderer",null);P(this,"ownsRenderer",!0);P(this,"contextLost",!1);P(this,"fallbackCanvas",null);P(this,"scene");P(this,"camera");P(this,"playerGroup");P(this,"bossGroup");P(this,"playerSleeveMat");P(this,"playerTrimMat");P(this,"playerCupMat");P(this,"bossSleeveMat");P(this,"bossTrimMat");P(this,"bossCupMat");P(this,"bossJueExtras");P(this,"tmpColor",new Ne);P(this,"targetBandMesh");P(this,"targetBandEdgeTop");P(this,"targetBandEdgeBot");P(this,"targetBandPerf");P(this,"targetBandMat");P(this,"clinkRingMesh");P(this,"lanterns",[]);P(this,"lanternGlowLight");P(this,"sparkMeshes",[]);P(this,"lastBossVessel","jade");P(this,"width",390);P(this,"height",844);if(this.scene=new jp,this.scene.background=new Ne("#2c170f"),this.scene.fog=new Sa("#2c170f",9,26),this.camera=new Pt(44,9/16,.1,120),this.camera.position.set(0,.55,8.2),t)this.renderer=t,this.ownsRenderer=!1;else try{const o=new Jp({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),o.toneMapping=Rr,o.toneMappingExposure=1.22,o.domElement.className="stage-canvas",o.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.contextLost=!0}),o.domElement.addEventListener("webglcontextrestored",()=>{this.contextLost=!1}),e&&e.appendChild(o.domElement),this.renderer=o}catch{const o=document.createElement("canvas");o.className="stage-canvas",e&&e.appendChild(o),this.fallbackCanvas=o}this.scene.add(new fm("#ffebd0","#4f2814",1.25));const n=new Go("#fff2d4",1.65);n.position.set(3,7,6),this.scene.add(n);const i=new Go("#ff9a52",.85);i.position.set(-5,2,-4),this.scene.add(i),this.lanternGlowLight=new mm("#ffaa4a",18,18),this.lanternGlowLight.position.set(0,2.2,-1.6),this.scene.add(this.lanternGlowLight),this.playerSleeveMat=new ct({color:"#3d825f",roughness:.72}),this.playerTrimMat=new ct({color:"#b5dcc2",roughness:.35,metalness:.28}),this.playerCupMat=new ct({color:"#a3d4c7",roughness:.18,metalness:.15,transparent:!0,opacity:.94}),this.bossSleeveMat=new ct({color:"#a82a2a",roughness:.68}),this.bossTrimMat=new ct({color:"#f5c754",roughness:.26,metalness:.72}),this.bossCupMat=new ct({color:"#f7f2e3",roughness:.2,metalness:.22}),this.playerGroup=this.buildHandAndCup(!1),this.playerGroup.position.set(-1.12,0,.45),this.scene.add(this.playerGroup),this.bossJueExtras=new On,this.bossGroup=this.buildHandAndCup(!0),this.bossGroup.position.set(1.12,0,.45),this.scene.add(this.bossGroup),this.targetBandMat=new rn({color:"#ffd966",transparent:!0,opacity:.34,side:It,depthWrite:!1}),this.targetBandMesh=new Le(new Xt(3.2,1),this.targetBandMat),this.targetBandMesh.position.set(-.62,0,.35),this.scene.add(this.targetBandMesh),this.targetBandPerf=new Le(new Xt(3.2,.16),new rn({color:"#ffe86e",transparent:!0,opacity:.42,side:It,depthWrite:!1})),this.targetBandPerf.position.z=.37,this.scene.add(this.targetBandPerf);const r=new rn({color:"#ffe985"});this.targetBandEdgeTop=new Le(new Xt(3.2,.045),r),this.targetBandEdgeBot=new Le(new Xt(3.2,.045),r),this.targetBandEdgeTop.position.z=.38,this.targetBandEdgeBot.position.z=.38,this.scene.add(this.targetBandEdgeTop,this.targetBandEdgeBot),this.clinkRingMesh=new Le(new Ea(.45,.58,32),new rn({color:"#ffe266",transparent:!0,opacity:0,side:It})),this.scene.add(this.clinkRingMesh),this.buildWorld();const a=new Yt(.11,.11,.11);for(let o=0;o<36;o++){const l=new Le(a,new rn({color:"#ffe066",transparent:!0}));l.visible=!1,this.scene.add(l),this.sparkMeshes.push(l)}}buildHandAndCup(e){const t=new On,n=e?1:-1,i=e?this.bossSleeveMat:this.playerSleeveMat,r=e?this.bossTrimMat:this.playerTrimMat,a=e?this.bossCupMat:this.playerCupMat,o=new ct({color:"#f2c7a4",roughness:.62}),l=new ct({color:"#f7f2e6",roughness:.8}),c=new Mt(.58,.44,3.2,22);c.rotateZ(Math.PI/2);const h=new Le(c,i);h.position.set(n*2.45,-.18,0),t.add(h);const m=new Le(new Yt(1.9,.96,.72),i);m.position.set(n*2.25,-.78,-.02),t.add(m);const f=new Mt(.47,.47,.24,22);f.rotateZ(Math.PI/2);const u=new Le(f,r);u.position.set(n*.96,-.14,0),t.add(u);const g=new Mt(.4,.4,.16,18);g.rotateZ(Math.PI/2);const _=new Le(g,l);_.position.set(n*.82,-.14,0),t.add(_);const p=new Le(new vn(.3,16,14),o);p.scale.set(1.25,.85,.9),p.position.set(n*.56,-.16,.08),t.add(p);const d=new Le(new Ta(.09,.24,6,10),o);d.rotation.z=n*.55,d.position.set(n*.34,.04,.28),t.add(d);const b=[new ae(.01,-.42),new ae(.28,-.42),new ae(.24,-.28),new ae(.46,.08),new ae(.54,.48),new ae(.48,.48),new ae(.42,.1),new ae(.01,-.24)];t.add(new Le(new ws(b,32),a));const y=new Le(new Mt(.44,.36,.24,24),new ct({color:"#f0a92e",roughness:.12,emissive:"#b56d0f",emissiveIntensity:.28}));if(y.position.y=.24,t.add(y),e){const E=new ct({color:"#f7cc54",roughness:.22,metalness:.82}),C=new Le(new wa(.46,.055,10,28),E);C.rotation.x=Math.PI/2,C.position.y=.06,this.bossJueExtras.add(C);for(const[w,S]of[[-.26,.16],[.26,.16],[0,-.28]]){const R=new Le(new Mt(.045,.025,.62,10),E);R.position.set(w,-.66,S),R.rotation.z=-w*.42,this.bossJueExtras.add(R)}for(const w of[-.15,.15]){const S=new Le(new Mt(.032,.032,.38,10),E);S.position.set(w,.62,.02);const R=new Le(new vn(.072,12,10),E);R.position.set(w,.82,.02),this.bossJueExtras.add(S,R)}t.add(this.bossJueExtras)}return t}buildWorld(){const e=new Le(new Xt(18,92),new ct({color:"#3b1e13",roughness:.9}));e.position.set(0,-34,-4.6),this.scene.add(e);const t=new rn({color:"#d4954a",transparent:!0,opacity:.28});for(const p of[-2.4,2.4]){const d=new Le(new Xt(1.8,3.6),t);d.position.set(p,1,-4.45),this.scene.add(d)}const n=new ct({color:"#5c2618",roughness:.65});for(const p of[-3.3,3.3]){const d=new Le(new Mt(.28,.3,88,14),n);d.position.set(p,-33,-3.2),this.scene.add(d)}const i=new ct({color:"#783b21",roughness:.48}),r=new ct({color:"#452010",roughness:.62}),a=new Le(new Yt(7.2,.34,2.6),i);a.position.set(0,-3.62,-2.1),this.scene.add(a);const o=new Le(new Yt(2.2,.04,2.64),new ct({color:"#9e261f",roughness:.72}));o.position.set(0,-3.43,-2.1),this.scene.add(o);for(const p of[-2.9,2.9]){const d=new Le(new Yt(.32,4.4,.32),r);d.position.set(p,-5.9,-2.4),this.scene.add(d)}const l=new ct({color:"#f2f5f7",roughness:.22,metalness:.12}),c=new Le(new vn(.32,16,14),l);c.position.set(1.55,-3.15,-2.2);const h=new Le(new Mt(.11,.14,.36,12),l);h.position.set(1.55,-2.78,-2.2),this.scene.add(c,h);const m=new Le(new Mt(.38,.28,.08,18),l);m.position.set(-.25,-3.4,-2);const f=new ct({color:"#cf8238",roughness:.68});for(let p=0;p<5;p++){const d=new Le(new vn(.08,8,8),f);d.position.set(-.39+p*.08,-3.31,-2+p%2*.1),this.scene.add(d)}this.scene.add(m);const u=[[-1.55,2.35,-3.2,"#ff6830"],[1.55,2.35,-3.2,"#ff6830"],[-.78,1.85,-3.9,"#ff8e38"],[.78,1.85,-3.9,"#ff8e38"],[-2.2,-12,-2.8,"#e89535"],[2.2,-16,-2.8,"#e89535"],[-2.3,-26,-2.8,"#5eb8d4"],[2.3,-31,-2.8,"#5eb8d4"],[-2.2,-41,-2.8,"#54c99b"],[2.2,-47,-2.8,"#54c99b"],[-2.1,-60,-2.6,"#ff3f63"],[2.1,-66,-2.6,"#ff3f63"]];for(const[p,d,b,y]of u){const E=new On,C=new Le(new vn(.45,16,12),new rn({color:y}));C.scale.set(1,1.25,1);const w=new ct({color:"#d49d35",metalness:.7}),S=new Le(new Mt(.22,.25,.1,12),w);S.position.y=.56;const R=new Le(new Mt(.22,.22,.1,12),w);R.position.y=-.56,E.add(C,S,R),E.position.set(p,d,b),this.scene.add(E),this.lanterns.push(E)}const g=new ct({color:"#5c3b27",roughness:.75}),_=new ct({color:"#bf2e24",roughness:.6});for(let p=0;p<6;p++){const d=p%2===0?-2.2:2.2,b=-7.5-p*2.4,y=new Le(new vn(.55,14,12),g);y.scale.set(1,1.2,1),y.position.set(d,b,-2.2);const E=new Le(new Mt(.28,.3,.16,12),_);E.position.set(d,b+.64,-2.2),this.scene.add(y,E)}}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer&&this.ownsRenderer?(this.renderer.setSize(this.width,this.height,!1),this.renderer.domElement.style.width=`${this.width}px`,this.renderer.domElement.style.height=`${this.height}px`):!this.renderer&&this.fallbackCanvas&&(this.fallbackCanvas.width=this.width,this.fallbackCanvas.height=this.height)}render(e){if(!this.renderer||this.contextLost){if(this.fallbackCanvas){const p=this.fallbackCanvas.getContext("2d");p&&(p.fillStyle="#2d160e",p.fillRect(0,0,this.width,this.height),p.fillStyle="#ffd866",p.font="bold 16px sans-serif",p.textAlign="center",p.fillText("当前设备不支持 WebGL 3D，请切换水墨/像素/TOY风格",this.width/2,this.height/2))}return}const t=e.phase==="title";this.tmpColor.set(e.zone.bgMid),this.scene.background.lerp(this.tmpColor,.08),this.scene.fog.color.lerp(this.tmpColor,.08);const n=t?e.lobbyBestRank:e.playerRank;this.playerSleeveMat.color.set(n.sleeveMain),this.playerTrimMat.color.set(n.sleeveTrim);const i=e.visualBossRank;if(this.bossSleeveMat.color.set(i.sleeveMain),this.bossTrimMat.color.set(i.sleeveTrim),i.vessel!==this.lastBossVessel){this.lastBossVessel=i.vessel;const p={clay:"#b88d65",celadon:"#96cfc1",porcelain:"#f2f4f0",jade:"#f7f2e3",bronze:"#947e54",enamel:"#3a7c99",dragon:"#f5c63d"};this.bossCupMat.color.set(p[i.vessel])}this.bossJueExtras.visible=i.vessel==="jade"||i.vessel==="bronze"||i.vessel==="enamel"||i.vessel==="dragon";const r=-(e.playerDepthCm+e.playerVisualBounceCm)*ni,a=-(e.bossDepthCm+e.bossWobbleCm)*ni,o=-e.cameraDepthCm*ni,l=this.camera.aspect<.6?1.06:1.24;this.playerGroup.position.set(t?-l*.96:-l,r,.45),this.playerGroup.rotation.z=-e.playerTilt;const c=As(e.bossEnterProgress),h=e.bossExitProgress,m=(1-c)*3+h*2.4;this.bossGroup.position.set((t?l*.96:l)+m,a,.45),this.bossGroup.rotation.z=-e.bossTilt;const f=Math.max(8.2,4.9/Math.max(.42,this.camera.aspect)),u=e.shakeIntensity>.2?(Math.random()-.5)*e.shakeIntensity*.012:0,g=e.shakeIntensity>.2?(Math.random()-.5)*e.shakeIntensity*.012:0,_=t?Math.sin(e.time*.55)*.48:0;if(this.camera.position.set(_+u,o+(t?.85:.35)+g,t?f+.5:f),this.camera.lookAt(0,o-(t?.42:.12),0),this.lanternGlowLight.position.set(0,o+2.2,-1.6),this.lanternGlowLight.color.set(e.zone.lanternColor),this.targetBandMesh.visible=!t,this.targetBandEdgeTop.visible=!t,this.targetBandEdgeBot.visible=!t,this.targetBandPerf.visible=!t&&e.mode!=="duel",!t)if(e.mode==="duel"){const p=Math.max(r,a),d=Math.min(r,a),b=Math.max(.08,p-d),y=b<=e.duelToleranceCm*ni;this.targetBandMesh.scale.set(1.2,b,1),this.targetBandMesh.position.set(0,(p+d)*.5,.35),this.targetBandMat.color.set(y?"#ffd859":"#ff5e4d"),this.targetBandEdgeTop.position.set(0,p,.38),this.targetBandEdgeBot.position.set(0,d,.38)}else{const p=Math.max(.28,e.toleranceCm*ni),d=a-.02,b=d-p,y=Math.min(p*.35,Math.min(2.3,e.toleranceCm*.28)*ni);this.targetBandMesh.scale.set(1,p,1),this.targetBandMesh.position.set(-.62,(d+b)*.5,.35),this.targetBandPerf.scale.set(1,Math.max(.08,y)/.16,1),this.targetBandPerf.position.set(-.62,d-y*.5,.37),this.targetBandPerf.material.opacity=e.inPerfectZone?.78:.26,e.inZone?(this.targetBandMat.color.set("#ffe04d"),this.targetBandMat.opacity=.5):e.tooLow?(this.targetBandMat.color.set("#e85c4a"),this.targetBandMat.opacity=.28):(this.targetBandMat.color.set("#fff3c4"),this.targetBandMat.opacity=.28),this.targetBandEdgeTop.position.set(-.62,d,.38),this.targetBandEdgeBot.position.set(-.62,b,.38)}if(e.clinkRing>.02){const p=.6+(1-e.clinkRing)*3.8;this.clinkRingMesh.visible=!0,this.clinkRingMesh.position.set(0,(r+a)*.5,.3),this.clinkRingMesh.scale.setScalar(p),this.clinkRingMesh.material.opacity=e.clinkRing*.8}else this.clinkRingMesh.visible=!1;this.lanterns.forEach((p,d)=>{p.rotation.z=Math.sin(e.time*1.4+d)*.055});for(let p=0;p<this.sparkMeshes.length;p++){const d=this.sparkMeshes[p],b=e.particles[p];if(!b){d.visible=!1;continue}d.visible=!0,d.position.set((b.x-.5)*4.5,o+(.5-b.y)*7.2,.5),d.rotation.x=b.life*7,d.rotation.y=b.life*5,d.scale.setScalar(b.life/b.maxLife*1.2+.3),d.material.color.set(b.color),d.material.opacity=Math.max(0,b.life/b.maxLife)}this.ownsRenderer?this.renderer.render(this.scene,this.camera):(this.renderer.toneMapping=Rr,this.renderer.toneMappingExposure=1.22,this.renderer.render(this.scene,this.camera))}captureSnapshot(){try{if(this.renderer)return this.renderer.domElement.toDataURL("image/png");if(this.fallbackCanvas)return this.fallbackCanvas.toDataURL("image/png")}catch{}return""}dispose(){this.scene.traverse(e=>{const t=e;if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)i&&typeof i.dispose=="function"&&i.dispose()}}),this.ownsRenderer&&this.renderer&&(this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.remove()),this.fallbackCanvas&&this.fallbackCanvas.parentNode&&this.fallbackCanvas.remove()}}class xm{constructor(e){P(this,"theme","ink");P(this,"canvas");P(this,"ctx");P(this,"width",390);P(this,"height",844);P(this,"paperPattern",null);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas",e&&e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t,this.paperPattern=this.ctx.createPattern(this.createPaperTexture(),"repeat")}createPaperTexture(){const e=document.createElement("canvas");e.width=180,e.height=180;const t=e.getContext("2d");t.fillStyle="#f3e9d2",t.fillRect(0,0,180,180);for(let n=0;n<820;n++){const i=Math.random()*180,r=Math.random()*180,a=.02+Math.random()*.045;t.fillStyle=Math.random()>.45?`rgba(138, 108, 72, ${a})`:`rgba(255, 250, 236, ${a*1.4})`,t.fillRect(i,r,1+Math.random()*3,1)}for(let n=0;n<28;n++){t.strokeStyle=`rgba(122, 92, 58, ${.03+Math.random()*.035})`,t.lineWidth=.8,t.beginPath();const i=Math.random()*180,r=Math.random()*180;t.moveTo(i,r),t.quadraticCurveTo(i+8,r+(Math.random()-.5)*8,i+22,r+(Math.random()-.5)*10),t.stroke()}return e}resize(e,t,n=2){const i=Math.min(window.devicePixelRatio||1,n);this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.round(this.width*i),this.canvas.height=Math.round(this.height*i),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(i,0,0,i,0,0)}render(e){const t=this.ctx,n=this.width,i=this.height;if(t.save(),e.shakeIntensity>.2){const b=e.shakeIntensity*.55;t.translate((Math.random()-.5)*b,(Math.random()-.5)*b)}this.drawBackground(e,n,i),this.drawDepthWorld(e,n,i),vm(t,n,i,e.time,e.cameraDepthCm<40?"#b88530":"#f5d273",22);const r=Math.max(7.2,Math.min(11.5,i/76)),a=e.phase==="title",o=a?i*.59:i*.53,l=e.bossDepthCm+e.bossWobbleCm,c=o+(l-e.cameraDepthCm)*r,h=o+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*r;if(!a)e.mode==="duel"?this.drawDuelBand(e,n,h,c,r):this.drawTargetBand(e,n,c,r);else{const b=t.createRadialGradient(n*.5,o-6,12,n*.5,o-6,n*.48);b.addColorStop(0,"rgba(242, 202, 108, 0.36)"),b.addColorStop(1,"rgba(242, 202, 108, 0)"),t.fillStyle=b,t.beginPath(),t.arc(n*.5,o-6,n*.48,0,Math.PI*2),t.fill()}const m=a?e.lobbyBestRank:e.playerRank,f=a?n*.33:n*.3;this.drawPlayerSide(t,f,h,m.sleeveMain,m.sleeveDark,m.sleeveTrim,m.vessel,e.playerTilt,e.liquidSloshPlayer,e.time,n);const u=As(e.bossEnterProgress),g=e.bossExitProgress,_=(1-u)*n*.38+g*n*.25,p=(a?n*.67:n*.7)+_,d=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.05,Math.min(1,u*(1-g*.85))),this.drawBossSide(t,p,c,d.sleeveMain,d.sleeveDark,d.sleeveTrim,d.sleeveAccent,d.vessel,e.bossTilt,e.liquidSloshBoss,e.time,n),t.restore(),this.drawParticles(e,n,i),Cl(t,e,n,i,f,h,"#e6b84c","#4a2e16"),e.flashAlpha>.01&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.25,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawBackground(e,t,n){const i=this.ctx,r=e.cameraDepthCm;this.paperPattern?(i.fillStyle=this.paperPattern,i.fillRect(0,0,t,n)):(i.fillStyle="#f2e8d1",i.fillRect(0,0,t,n));const a=Math.min(1,Math.max(0,(r-32)/520)),o=i.createLinearGradient(0,0,0,n);if(r<40?(o.addColorStop(0,"rgba(222, 200, 162, 0.34)"),o.addColorStop(.52,"rgba(204, 178, 134, 0.14)"),o.addColorStop(1,"rgba(96, 66, 42, 0.34)")):r<240?(o.addColorStop(0,`rgba(42, 30, 22, ${.42+a*.22})`),o.addColorStop(.6,`rgba(74, 56, 40, ${.38+a*.18})`),o.addColorStop(1,`rgba(34, 24, 18, ${.52+a*.2})`)):r<650?(o.addColorStop(0,"rgba(24, 34, 38, 0.72)"),o.addColorStop(.55,"rgba(38, 46, 42, 0.62)"),o.addColorStop(1,"rgba(18, 22, 22, 0.78)")):(o.addColorStop(0,"rgba(42, 16, 22, 0.80)"),o.addColorStop(.55,"rgba(66, 24, 34, 0.68)"),o.addColorStop(1,"rgba(20, 8, 12, 0.84)")),i.fillStyle=o,i.fillRect(0,0,t,n),r<65){i.save(),i.globalAlpha=Math.max(0,1-(r-15)/50),i.fillStyle="rgba(72, 62, 52, 0.11)",i.beginPath(),i.moveTo(0,n*.62),i.quadraticCurveTo(t*.22,n*.44,t*.48,n*.54),i.quadraticCurveTo(t*.78,n*.4,t,n*.56),i.lineTo(t,n),i.lineTo(0,n),i.closePath(),i.fill(),i.fillStyle="rgba(92, 72, 54, 0.08)",i.beginPath(),i.moveTo(0,n*.68),i.quadraticCurveTo(t*.3,n*.54,t*.62,n*.62),i.quadraticCurveTo(t*.85,n*.5,t,n*.66),i.lineTo(t,n),i.lineTo(0,n),i.closePath(),i.fill();for(let l=0;l<3;l++){const c=t*(.2+l*.32)+Math.sin(e.time*.22+l)*14,h=n*.16+l*20;i.fillStyle="rgba(66, 54, 42, 0.09)",i.beginPath(),i.ellipse(c,h,t*.28,42,0,0,Math.PI*2),i.fill()}i.restore()}}drawDepthWorld(e,t,n){const i=this.ctx,r=e.cameraDepthCm,a=Math.max(7.2,Math.min(11.5,n/76)),o=(1-r)*a;if(r<80){i.save(),i.globalAlpha=Math.max(0,1-(r-12)/52),i.strokeStyle="rgba(92, 62, 38, 0.24)",i.lineWidth=2;const h=n*.22+o*.25;for(const f of[14,t-94]){i.fillStyle="rgba(255, 224, 152, 0.22)",i.fillRect(f,h,80,185),i.strokeRect(f,h,80,185);for(let u=1;u<4;u++)i.beginPath(),i.moveTo(f+u*20,h),i.lineTo(f+u*20,h+185),i.stroke();for(let u=1;u<7;u++)i.beginPath(),i.moveTo(f,h+u*26),i.lineTo(f+80,h+u*26),i.stroke()}const m=n*.14+o*.4;this.drawInkLantern(t*.13,m,21,e.time,"#d1432d"),this.drawInkLantern(t*.87,m+4,21,e.time+1.2,"#d1432d"),this.drawInkLantern(t*.28,m+34,13,e.time+.6,"#dc5b34"),this.drawInkLantern(t*.72,m+30,13,e.time+2,"#dc5b34"),i.restore()}const l=e.phase==="title"?n*.59:n*.53,c=e.phase==="title"?n*.77:l+(40-r)*a+28;if(c>-120&&c<n+80){i.save(),i.fillStyle="#3b2416",i.fillRect(t*.08,c+26,16,260),i.fillRect(t*.92-16,c+26,16,260);const h=i.createLinearGradient(0,c,0,c+44);h.addColorStop(0,"#855333"),h.addColorStop(.55,"#593420"),h.addColorStop(1,"#3d2214"),i.fillStyle=h,i.fillRect(0,c,t,38),i.strokeStyle="#2a160c",i.lineWidth=2.5,i.strokeRect(-2,c,t+4,38),i.fillStyle="#472818",i.fillRect(0,c+38,t,24),i.strokeStyle="#b4874b",i.lineWidth=1.2;for(let m=22;m<t-24;m+=48)i.strokeRect(m,c+44,30,12);this.drawInkWinePot(t*.74,c-6),this.drawInkDish(t*.27,c+12,"#823b26"),this.drawInkDish(t*.5,c+16,"#c27e35"),i.restore()}if(r>55&&r<320){const h=Math.min(.85,(r-55)/50)*Math.min(1,(320-r)/50);i.save(),i.globalAlpha=h;const m=-(r-120)*a*.38%140;for(let f=-1;f<4;f++){const u=n*.25+f*145+m;this.drawInkJar(t*.12,u),this.drawInkJar(t*.88,u+40)}i.restore()}if(r>210&&r<460){i.save(),i.strokeStyle="rgba(130, 182, 194, 0.18)",i.lineWidth=1.5;const h=-(r*a*.35)%44;for(let m=h;m<n;m+=44){i.beginPath(),i.moveTo(0,m),i.lineTo(t,m),i.stroke();const f=Math.round(m/44)%2*32;for(let u=f;u<t;u+=64)i.beginPath(),i.moveTo(u,m),i.lineTo(u,m+44),i.stroke()}i.restore()}if(r>380){i.save();const h=r>=650?"#e63c5a":"#4ec494",m=-(r*a*.28)%220;for(let f=0;f<4;f++){const u=f*220+m+80;this.drawInkLantern(t*.1,u,15,e.time+f,h),this.drawInkLantern(t*.9,u+70,15,e.time+f+1,h)}i.restore()}i.save(),i.strokeStyle=r<40?"rgba(90, 62, 36, 0.28)":"rgba(218, 185, 118, 0.24)",i.lineWidth=1.5,i.strokeRect(8,8,t-16,n-16),i.restore()}drawInkLantern(e,t,n,i,r){const a=this.ctx,o=Math.sin(i*1.4)*2.5;a.save(),a.translate(e+o,t);const l=a.createRadialGradient(0,0,n*.2,0,0,n*2.8);l.addColorStop(0,"rgba(255, 198, 92, 0.42)"),l.addColorStop(1,"rgba(255, 140, 60, 0)"),a.fillStyle=l,a.beginPath(),a.arc(0,0,n*2.8,0,Math.PI*2),a.fill(),a.strokeStyle="#5c3c22",a.lineWidth=1.5,a.beginPath(),a.moveTo(0,-n-42),a.lineTo(0,-n),a.stroke(),a.fillStyle=r,a.beginPath(),a.ellipse(0,0,n*.85,n*1.02,0,0,Math.PI*2),a.fill(),a.strokeStyle="#4f2014",a.lineWidth=1.4,a.stroke(),a.fillStyle="rgba(255, 232, 160, 0.58)",a.beginPath(),a.ellipse(0,0,n*.36,n*.62,0,0,Math.PI*2),a.fill(),a.fillStyle="#c89b3c",a.fillRect(-n*.42,-n*1.08,n*.84,4),a.fillRect(-n*.42,n*.96,n*.84,4),a.strokeStyle=r,a.lineWidth=2,a.beginPath(),a.moveTo(0,n*1.02),a.lineTo(0,n*1.72),a.stroke(),a.restore()}drawInkWinePot(e,t){const n=this.ctx;n.save(),n.translate(e,t),n.fillStyle="#f2f0e6",n.strokeStyle="#3b4a5e",n.lineWidth=1.6,n.beginPath(),n.ellipse(0,0,16,18,0,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle="#3c63a6",n.beginPath(),n.arc(0,2,8,.2,Math.PI-.2),n.stroke(),n.fillStyle="#f2f0e6",n.fillRect(-5,-27,10,12),n.strokeStyle="#3b4a5e",n.strokeRect(-5,-27,10,12),n.fillStyle="#3c63a6",n.fillRect(-7,-31,14,4),n.beginPath(),n.moveTo(-14,-4),n.quadraticCurveTo(-28,-10,-24,-22),n.stroke(),n.restore()}drawInkDish(e,t,n){const i=this.ctx;i.save(),i.translate(e,t),i.fillStyle="#f2efe6",i.strokeStyle="#475461",i.lineWidth=1.3,i.beginPath(),i.ellipse(0,0,24,7,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=n;for(let r=-2;r<=2;r++)i.beginPath(),i.ellipse(r*6,-3+Math.abs(r),5,3,0,0,Math.PI*2),i.fill();i.restore()}drawInkJar(e,t){const n=this.ctx;n.save(),n.translate(e,t),n.fillStyle="#5c3c28",n.strokeStyle="#26170e",n.lineWidth=1.6,n.beginPath(),n.ellipse(0,0,22,26,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#b32f24",n.beginPath(),n.ellipse(0,-24,11,5,0,0,Math.PI*2),n.fill(),n.fillStyle="#e8d7ae",n.beginPath(),n.moveTo(0,-10),n.lineTo(10,0),n.lineTo(0,10),n.lineTo(-10,0),n.closePath(),n.fill(),n.restore()}drawTargetBand(e,t,n,i){const r=this.ctx,a=n+1,o=Math.max(26,e.toleranceCm*i),l=t*.63,c=Math.min(o*.36,Math.min(2.3,e.toleranceCm*.28)*i);r.save();const h=r.createLinearGradient(0,a,l,a);e.inZone?(h.addColorStop(0,"rgba(246, 200, 74, 0.32)"),h.addColorStop(.55,"rgba(255, 214, 92, 0.60)"),h.addColorStop(1,"rgba(255, 232, 140, 0.78)")):e.tooLow?(h.addColorStop(0,"rgba(180, 72, 62, 0.14)"),h.addColorStop(1,"rgba(214, 88, 74, 0.36)")):(h.addColorStop(0,"rgba(235, 205, 132, 0.15)"),h.addColorStop(1,"rgba(252, 224, 148, 0.44)")),r.fillStyle=h,r.fillRect(0,a,l,o),r.fillStyle=e.inPerfectZone?"rgba(255, 238, 120, 0.78)":"rgba(255, 218, 92, 0.28)",r.fillRect(0,a,l,c),r.strokeStyle=e.inZone?"rgba(255, 248, 200, 0.78)":"rgba(194, 150, 74, 0.45)",r.lineWidth=1.4;const m=e.time*16%60;for(let f=-40+m;f<l-20;f+=68){const u=a+o*.56;r.beginPath(),r.arc(f,u,7,Math.PI,Math.PI*2),r.arc(f+12,u-2,9,Math.PI,Math.PI*2),r.stroke()}r.setLineDash([8,6]),r.strokeStyle=e.inZone?"#fff0a8":"#d6a444",r.lineWidth=e.inZone?2.4:1.7,r.beginPath(),r.moveTo(0,a),r.lineTo(l,a),r.moveTo(0,a+o),r.lineTo(l,a+o),r.stroke(),r.setLineDash([]),r.strokeStyle="#ffd666",r.lineWidth=2,r.beginPath(),r.moveTo(l,a),r.lineTo(l,a+o),r.stroke(),r.restore()}drawDuelBand(e,t,n,i,r){const a=this.ctx,o=Math.min(n,i),l=Math.max(n,i),c=l-o<=e.duelToleranceCm*r;a.save(),a.fillStyle=c?"rgba(245, 200, 74, 0.28)":"rgba(214, 72, 62, 0.25)",a.fillRect(t*.14,o,t*.72,Math.max(4,l-o)),a.strokeStyle=c?"#ffe072":"#ff6b5c",a.setLineDash([6,5]),a.lineWidth=2,a.beginPath(),a.moveTo(t*.14,o),a.lineTo(t*.86,o),a.moveTo(t*.14,l),a.lineTo(t*.86,l),a.stroke(),a.restore()}drawPlayerSide(e,t,n,i,r,a,o,l,c,h,m){e.save(),e.translate(t,n),e.rotate(l);const f=-t-18,u=e.createLinearGradient(0,-14,0,96);u.addColorStop(0,i),u.addColorStop(1,r),e.fillStyle=u,e.beginPath(),e.moveTo(f,8),e.lineTo(-42,4),e.quadraticCurveTo(-36,44,-44,78),e.quadraticCurveTo(-95,122,f,116),e.closePath(),e.fill(),e.strokeStyle="#332419",e.lineWidth=2.2,e.stroke(),e.strokeStyle="rgba(255, 250, 236, 0.22)",e.lineWidth=1.4,e.beginPath(),e.moveTo(-66,22),e.quadraticCurveTo(-110,28,f+10,20),e.stroke(),e.beginPath(),e.moveTo(-64,52),e.quadraticCurveTo(-115,62,f+10,58),e.stroke(),e.fillStyle=a,e.strokeStyle="#332419",e.lineWidth=2,e.fillRect(-52,4,12,68),e.strokeRect(-52,4,12,68),e.fillStyle="#f5f0e3",e.fillRect(-40,8,9,58),e.strokeRect(-40,8,9,58),e.fillStyle="#f2caa8",e.strokeStyle="#5c3c28",e.lineWidth=1.8,Ms(e,-34,14,34,24,9),e.fill(),e.stroke(),e.beginPath(),e.ellipse(-10,12,11,6,-.25,0,Math.PI*2),e.fill(),e.stroke(),this.drawVessel(e,0,0,o,!1,c,h,m>340?1:.92),e.restore()}drawBossSide(e,t,n,i,r,a,o,l,c,h,m,f){e.save(),e.translate(t,n),e.rotate(c);const u=f-t+180,g=e.createLinearGradient(0,-14,0,96);g.addColorStop(0,i),g.addColorStop(1,r),e.fillStyle=g,e.beginPath(),e.moveTo(u,6),e.lineTo(44,4),e.quadraticCurveTo(38,46,46,86),e.quadraticCurveTo(96,130,u,122),e.closePath(),e.fill(),e.strokeStyle="#332018",e.lineWidth=2.2,e.stroke(),e.strokeStyle="rgba(255, 224, 140, 0.25)",e.lineWidth=1.4,e.beginPath(),e.moveTo(72,24),e.quadraticCurveTo(120,30,190,22),e.stroke(),e.fillStyle=a,e.strokeStyle="#332018",e.lineWidth=2,e.fillRect(42,4,14,72),e.strokeRect(42,4,14,72),e.fillStyle=o;for(let _=0;_<3;_++)e.beginPath(),e.arc(49,20+_*20,3.2,0,Math.PI*2),e.fill();e.fillStyle="#f5f0e3",e.fillRect(33,8,9,60),e.strokeRect(33,8,9,60),e.fillStyle="#f2caa8",e.strokeStyle="#5c3c28",e.lineWidth=1.8,Ms(e,2,12,34,24,9),e.fill(),e.stroke(),this.drawVessel(e,0,0,l,!0,h,m,f>340?1:.92),e.restore()}drawVessel(e,t,n,i,r,a,o,l){e.save(),e.translate(t,n),e.scale(l,l);const c=Math.sin(o*9)*a*3.2;if(r&&(i==="jade"||i==="bronze"||i==="enamel"||i==="dragon")){const m=i==="dragon"?"#f0be38":i==="bronze"?"#8b7958":i==="enamel"?"#36758f":"#f5f1e4",f=i==="dragon"?"#fff0a3":"#d8a63c";e.fillStyle=m,e.strokeStyle="#332318",e.lineWidth=2,e.beginPath(),e.moveTo(-14,16),e.lineTo(-22,52),e.lineTo(-12,52),e.lineTo(-6,16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-3,18),e.lineTo(-4,46),e.lineTo(4,46),e.lineTo(3,18),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(8,16),e.lineTo(14,52),e.lineTo(24,52),e.lineTo(16,16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-24,-18),e.lineTo(24,-18),e.quadraticCurveTo(22,18,0,22),e.quadraticCurveTo(-22,18,-24,-18),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-22,-16),e.quadraticCurveTo(-40,-24,-46,-32),e.quadraticCurveTo(-30,-18,-20,-6),e.fill(),e.stroke(),e.beginPath(),e.moveTo(22,-15),e.quadraticCurveTo(38,-22,42,-26),e.lineTo(38,-14),e.lineTo(20,-6),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.42)",e.fillRect(-16,-15,7,26),e.fillStyle=f;for(const u of[-10,4])e.fillRect(u,-44,5,26),e.strokeRect(u,-44,5,26),e.beginPath(),e.arc(u+2.5,-45,5,0,Math.PI*2),e.fill(),e.stroke();e.fillRect(-22,-4,44,12),e.strokeRect(-22,-4,44,12),e.fillStyle="#e5a432",e.beginPath(),e.ellipse(0,-18+c*.4,21,5.5,0,0,Math.PI*2),e.fill(),e.strokeStyle="#332318",e.lineWidth=1.6,e.stroke()}else{const m={clay:["#b38963","#805b3c","#2b1c12"],celadon:["#a4d4c8","#73a89a","#26423a"],porcelain:["#f2f4f0","#cfd7d4","#2e4a73"],jade:["#f5f2e6","#d8d2bc","#4f4632"],bronze:["#a38d62","#6b593a","#261e12"],enamel:["#4c91ad","#285a6e","#d6a43c"],dragon:["#f2c23c","#b88318","#5c1812"]},[f,u,g]=m[i];e.fillStyle=u,e.strokeStyle=g,e.lineWidth=2,e.fillRect(-13,22,26,7),e.strokeRect(-13,22,26,7);const _=e.createLinearGradient(-24,0,24,0);_.addColorStop(0,f),_.addColorStop(.7,f),_.addColorStop(1,u),e.fillStyle=_,e.beginPath(),e.moveTo(-26,-12),e.lineTo(26,-12),e.lineTo(18,18),e.quadraticCurveTo(0,26,-18,18),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath(),e.moveTo(-18,-8),e.lineTo(-10,-8),e.lineTo(-7,16),e.lineTo(-13,15),e.closePath(),e.fill(),e.fillStyle="#f5f2ea",e.beginPath(),e.ellipse(0,-12,26,7.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#e5a432",e.beginPath(),e.ellipse(0,-11.5+c*.45,21,5,0,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 248, 198, 0.7)",e.beginPath(),e.ellipse(-6,-12.5+c*.35,8,1.8,0,0,Math.PI*2),e.fill()}e.restore()}drawParticles(e,t,n){const i=this.ctx;for(const r of e.particles){const a=Math.max(0,r.life/r.maxLife);i.save(),i.globalAlpha=a,i.fillStyle=r.color;const o=r.x*t,l=r.y*n;r.kind==="gold"?(i.translate(o,l),i.rotate(r.life*6),i.fillRect(-r.size*.5,-r.size*.5,r.size,r.size)):(i.beginPath(),i.arc(o,l,r.size*.65,0,Math.PI*2),i.fill()),i.restore()}}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}getCanvas(){return this.canvas}dispose(){this.canvas.parentNode&&this.canvas.remove()}}class ym{constructor(e){P(this,"theme","pixel");P(this,"canvas");P(this,"ctx");P(this,"W",180);P(this,"H",320);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas stage-canvas--pixel",this.canvas.width=this.W,this.canvas.height=this.H,e&&e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t,this.ctx.imageSmoothingEnabled=!1}resize(e,t){this.canvas.style.width=`${Math.max(1,e)}px`,this.canvas.style.height=`${Math.max(1,t)}px`}p(e,t,n,i,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.floor(e),Math.floor(t),Math.floor(n),Math.floor(i))}render(e){const t=this.ctx,n=this.W,i=this.H,r=e.phase==="title";t.imageSmoothingEnabled=!1;const a=e.shakeIntensity>.2?Math.round((Math.random()-.5)*e.shakeIntensity*.4):0,o=e.shakeIntensity>.2?Math.round((Math.random()-.5)*e.shakeIntensity*.4):0;t.save(),t.translate(a,o);const l=e.cameraDepthCm,c=e.zone;if(this.p(0,0,n,i,c.bgTop),this.p(0,56,n,170,c.bgMid),this.p(0,226,n,94,c.bgBot),l<220)for(let S=12;S<n;S+=15)this.p(S,32,1,204,"rgba(0,0,0,0.22)"),this.p(S+1,32,1,204,"rgba(255,205,130,0.06)");else{const S=Math.floor(-l*3.1%16);for(let R=S;R<i;R+=16){this.p(0,R,n,1,"rgba(0,0,0,0.3)");const z=Math.floor(R/16)%2*14;for(let v=z;v<n;v+=28)this.p(v,R,1,16,"rgba(0,0,0,0.3)")}}this.p(0,0,n,16,"#1a0c07"),this.p(0,16,n,9,"#3e1e11"),this.p(0,25,n,2,"#6d381c");for(let S=8;S<n;S+=24)this.p(S,18,12,5,"#592c16"),this.p(S+3,19,6,3,"#8d4c23");this.p(0,26,12,i,"#461a11"),this.p(2,26,3,i,"#6e2818"),this.p(n-12,26,12,i,"#461a11"),this.p(n-5,26,3,i,"#6e2818");const h=(1-l)*3.6;if(l<90){const S=84+h*.35;this.drawLatticeWindow(16,S,38,88),this.drawLatticeWindow(126,S,38,88),this.drawLantern(26,48+h*.4,!0,e.time,c.lanternColor),this.drawLantern(154,48+h*.4,!0,e.time+1,c.lanternColor),this.drawLantern(54,66+h*.4,!1,e.time+.5,c.lanternColor),this.drawLantern(126,66+h*.4,!1,e.time+1.5,c.lanternColor),this.drawCandle(68,162+h*.35,e.time),this.drawCandle(112,162+h*.35,e.time+1.6)}else{const S=Math.floor(-l*2.1%110);for(let R=0;R<4;R++)this.drawLantern(22,S+R*110+20,!1,e.time+R,c.lanternColor),this.drawLantern(158,S+R*110+60,!1,e.time+R+.8,c.lanternColor)}if(l>75&&l<280){const S=Math.floor((120-l)*1.4)%90;for(let R=0;R<3;R++)this.drawJar(18,90+R*86+S),this.drawJar(142,118+R*86+S)}const u=Math.floor(r?238:(r?186:178)+(40-l)*4.1+24);if(u>-65&&u<i+30){this.p(0,u,n,28,"#683017"),this.p(0,u,n,3,"#8b4724"),this.p(0,u+28,n,4,"#3a170c"),this.p(0,u+32,n,48,"#471e10"),this.p(12,u+38,156,18,"#38150b");for(let S=22;S<152;S+=26)this.p(S,u+42,16,10,"#5a2815");this.drawPot(122,u-12),this.p(46,u+13,22,4,"#e5ecef"),this.p(47,u+14,20,1,"#3b6db8"),this.p(48,u+9,14,4,"#8c371e"),this.p(88,u+15,18,4,"#e5ecef"),this.p(90,u+12,14,3,"#d48434")}for(let S=0;S<12;S++){const R=Math.floor((S*23+Math.sin(e.time*.6+S)*12)%n),z=Math.floor(((S*41-e.time*10)%i+i)%i);this.p(R,z,1,1,"#ffe896")}const g=4.1,_=r?186:178,p=_+(e.bossDepthCm+e.bossWobbleCm-e.cameraDepthCm)*g,d=_+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*g;if(!r)if(e.mode==="duel"){const S=Math.min(d,p),R=Math.max(4,Math.abs(d-p)),z=R<=e.duelToleranceCm*g;this.p(18,S,n-36,R,z?"rgba(255, 215, 65, 0.30)":"rgba(255, 90, 75, 0.28)");for(let v=18;v<n-18;v+=5)this.p(v,S,3,1,z?"#fff08a":"#ff8a7a"),this.p(v,S+R,3,1,z?"#fff08a":"#ff8a7a")}else{const S=Math.floor(p+1),R=Math.max(18,Math.floor(e.toleranceCm*g)),z=109,v=Math.max(4,Math.min(R*.35,Math.floor(Math.min(2.3,e.toleranceCm*.28)*g)));t.fillStyle=e.inZone?"rgba(255, 218, 66, 0.44)":e.tooLow?"rgba(220, 76, 60, 0.24)":"rgba(255, 215, 80, 0.24)",t.fillRect(4,S,z-4,R),this.p(4,S,z-4,v,e.inPerfectZone?"rgba(255, 245, 130, 0.65)":"rgba(255, 224, 96, 0.25)");for(let B=4;B<z;B+=5)this.p(B,S,3,1,e.inZone?"#ffffff":"#ffe47a"),this.p(B,S+R-1,3,1,e.inZone?"#ffffff":"#ffe47a");this.p(z,S,1,R,"#fff08a");const T=10+Math.floor(e.time*28%88);this.p(T,S+Math.floor(R*.5),2,2,"#fff8c2")}const b=r?e.lobbyBestRank:e.playerRank,y=r?60:56;this.drawLeftHand(y,d,b.sleeveMain,b.sleeveDark,b.sleeveTrim,b.vessel);const E=As(e.bossEnterProgress),C=Math.round((1-E)*56+e.bossExitProgress*44),w=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.08,Math.min(1,E*(1-e.bossExitProgress*.85))),this.drawRightHand((r?120:122)+C,p,w.sleeveMain,w.sleeveDark,w.sleeveTrim,w.sleeveAccent,w.vessel),t.restore();for(const S of e.particles)this.p(S.x*n-1,S.y*i-1,2,2,S.color);if(e.clinkRing>.04){const S=8+(1-e.clinkRing)*48;t.save(),t.globalAlpha=e.clinkRing*.75,t.strokeStyle="#ffe055",t.lineWidth=2,t.beginPath(),t.arc(n*.5,(d+p)*.5,S,0,Math.PI*2),t.stroke(),t.restore()}if(e.pressRipple>.02&&!r){const S=e.pressX*n,R=e.pressY*i,z=6+e.pressRipple*22;t.save(),t.globalAlpha=(1-e.pressRipple)*.65,t.strokeStyle="#ffd558",t.lineWidth=1.5,t.beginPath(),t.arc(S,R,z,0,Math.PI*2),t.stroke(),t.restore()}if(e.pressSpeedNorm>.08&&!r)for(let S=0;S<3;S++){const R=d-20+Math.floor((e.time*70+S*7)%16);this.p(y-10+S*10,R,1,4,"#ffe88a")}e.flashAlpha>.02&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.25,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawCandle(e,t,n){const i=Math.sin(n*9+e)>0?1:0;this.ctx.fillStyle="rgba(255, 196, 80, 0.2)",this.ctx.beginPath(),this.ctx.arc(e,t-2,10+i,0,Math.PI*2),this.ctx.fill(),this.p(e-1,t,3,5,"#f2e0bd"),this.p(e,t-3-i,1,2+i,"#ffae2a"),this.p(e,t-2,1,1,"#fff6b8")}drawLatticeWindow(e,t,n,i){this.p(e-2,t-2,n+4,i+4,"#210e09"),this.p(e,t,n,i,"#b87a36"),this.p(e+2,t+2,n-4,i-4,"#d99c4e");for(let r=e+9;r<e+n-2;r+=9)this.p(r,t,2,i,"#421e10");for(let r=t+10;r<t+i-2;r+=11)this.p(e,r,n,2,"#421e10")}drawLantern(e,t,n,i,r){const a=Math.round(Math.sin(i*1.4)*1.2),o=e+a,l=n?18:12;this.ctx.fillStyle="rgba(255, 165, 65, 0.16)",this.ctx.beginPath(),this.ctx.arc(o,t+l,l,0,Math.PI*2),this.ctx.fill(),this.p(o,16,1,Math.max(0,t-16),"#5c2c12"),n?(this.p(o-5,t,11,2,"#d49a2a"),this.p(o-8,t+2,17,16,r),this.p(o-4,t+4,9,12,"#ffbe4a"),this.p(o-2,t+6,5,8,"#fff29c"),this.p(o-5,t+18,11,2,"#d49a2a"),this.p(o,t+20,1,9,r)):(this.p(o-4,t,9,2,"#d49a2a"),this.p(o-6,t+2,13,12,r),this.p(o-3,t+4,7,8,"#ffd259"),this.p(o-3,t+14,7,2,"#d49a2a"),this.p(o,t+16,1,5,r))}drawJar(e,t){this.p(e,t,20,22,"#5c3c28"),this.p(e+2,t-3,16,4,"#b82d24"),this.p(e+7,t+7,6,6,"#e8d7ae")}drawPot(e,t){this.p(e+2,t+9,12,10,"#eef4f7"),this.p(e+4,t+12,3,2,"#2d5ca8"),this.p(e+9,t+13,3,2,"#2d5ca8"),this.p(e+5,t+3,6,6,"#f6fbff"),this.p(e+4,t+1,8,2,"#2d5ca8"),this.p(e-2,t+7,4,2,"#edf4f7")}drawLeftHand(e,t,n,i,r,a){const o=Math.floor(t);this.p(0,o+1,29,28,i),this.p(0,o+3,26,23,n),this.p(0,o+20,20,18,i),this.p(23,o+2,4,24,r),this.p(27,o+4,4,20,"#f0eee4"),this.p(30,o+6,18,9,"#2b150e"),this.p(31,o+7,16,7,"#f2ba94"),this.p(40,o+5,8,4,"#f7cba8");const l={clay:["#b38963","#7a5437"],celadon:["#8bc7ba","#538c80"],porcelain:["#eef2ee","#b8c4c0"],jade:["#f2eee0","#c4bca2"],bronze:["#9e875b","#635334"],enamel:["#4a8da8","#29576b"],dragon:["#f0bf3a","#b08016"]},[c,h]=l[a];this.p(e-10,o-9,20,19,"#192b24"),this.p(e-9,o-8,18,10,c),this.p(e-7,o+2,14,6,h),this.p(e-5,o+8,10,2,h),this.p(e-7,o-8,14,2,"#f0b83a"),this.p(e-7,o-6,2,9,"rgba(255,255,255,0.45)")}drawRightHand(e,t,n,i,r,a,o){const l=Math.floor(t);this.p(e+28,l-4,48,34,i),this.p(e+30,l-2,46,28,n),this.p(e+34,l+22,42,18,i),this.p(e+26,l-3,5,30,r),this.p(e+28,l+4,2,3,a),this.p(e+28,l+14,2,3,a),this.p(e+21,l-1,5,25,"#f2efe4"),this.p(e+8,l+3,14,10,"#2b150e"),this.p(e+9,l+4,12,8,"#f2ba94");const c=o==="jade"||o==="bronze"||o==="enamel"||o==="dragon",h=o==="dragon"?"#f2c43a":o==="bronze"?"#9e875b":o==="enamel"?"#3d7e99":"#f2eee0";c?(this.p(e-8,l+10,3,14,"#2b1a10"),this.p(e-7,l+10,1,13,h),this.p(e-1,l+10,3,12,"#2b1a10"),this.p(e,l+10,1,11,h),this.p(e+6,l+10,3,14,"#2b1a10"),this.p(e+7,l+10,1,13,h),this.p(e-11,l-10,22,20,"#2b1a10"),this.p(e-10,l-9,20,18,h),this.p(e-17,l-12,8,5,h),this.p(e+9,l-12,8,5,h),this.p(e-10,l-2,20,6,"#d99e28"),this.p(e-10,l-2,20,1,"#ffe88a"),this.p(e-5,l-20,2,10,"#ffd24d"),this.p(e+3,l-18,2,8,"#ffd24d"),this.p(e-6,l-21,4,2,"#ffe88a"),this.p(e+2,l-19,4,2,"#ffe88a")):(this.p(e-10,l-9,20,19,"#1f1610"),this.p(e-9,l-8,18,16,h),this.p(e-7,l-8,14,2,"#f0b83a"))}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}getCanvas(){return this.canvas}dispose(){this.canvas.parentNode&&this.canvas.remove()}}class Sm{constructor(e){P(this,"theme","toy");P(this,"canvas");P(this,"ctx");P(this,"width",390);P(this,"height",460);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas",e&&e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t}resize(e,t,n=2){const i=Math.min(window.devicePixelRatio||1,n);this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.round(this.width*i),this.canvas.height=Math.round(this.height*i),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(i,0,0,i,0,0)}render(e){const t=this.ctx,n=this.width,i=this.height,r=e.cameraDepthCm,a=e.phase==="title";t.save(),e.shakeIntensity>.2&&t.translate((Math.random()-.5)*e.shakeIntensity*.6,(Math.random()-.5)*e.shakeIntensity*.6);const o=[["#fffaf0","#fff0bf","#e6f6fe"],["#f7efe2","#ffe0ea","#fff3c4"],["#edf4f7","#d8f2fd","#e8e2ff"],["#f3e8f7","#ffe0ea","#d6f5dc"]],[l,c,h]=r<40?o[0]:r<120?o[1]:r<400?o[2]:o[3];t.fillStyle=l,t.fillRect(0,0,n,i),t.save(),t.rotate(-.46);for(let w=-i;w<n+i;w+=42)t.fillStyle=c,t.fillRect(w,-i,16,i*3),t.fillStyle=h,t.fillRect(w+24,-i,7,i*3);t.restore(),[[.1,.22,"#9463f7","sq"],[.88,.28,"#5bc5f2","dot"],[.5,.16,"#fce055","star"],[.82,.66,"#5dd36d","dot"]].forEach(([w,S,R,z],v)=>{const T=w*n,B=S*i+Math.sin(e.time*1.4+v)*5;if(t.save(),t.translate(T,B),t.rotate(e.time*.25*(v%2===0?1:-1)),t.fillStyle=R,t.strokeStyle="#141824",t.lineWidth=2.4,z==="sq")t.fillRect(-7,-7,14,14),t.strokeRect(-7,-7,14,14);else if(z==="dot")t.beginPath(),t.arc(0,0,7,0,Math.PI*2),t.fill(),t.stroke();else{t.beginPath();for(let H=0;H<5;H++){const X=Math.PI*2*H/5-Math.PI/2,K=X+Math.PI/5;t.lineTo(Math.cos(X)*11,Math.sin(X)*11),t.lineTo(Math.cos(K)*5,Math.sin(K)*5)}t.closePath(),t.fill(),t.stroke()}t.restore()});const f=(1-r)*6.5;r<85&&(this.drawPopLantern(n*.17,54+f*.25,22,e.time,"#f46b92"),this.drawPopLantern(n*.83,50+f*.25,20,e.time+1.1,"#f46b92"),!e.chantText&&!a&&(t.save(),t.translate(n*.5,62+f*.2),t.rotate(-.04),t.fillStyle="#141824",t.fillRect(-52,-13,108,30),t.fillStyle="#ffffff",t.strokeStyle="#141824",t.lineWidth=3,t.fillRect(-55,-16,108,30),t.strokeRect(-55,-16,108,30),t.fillStyle="#141824",t.font='900 15px "PingFang SC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("醉仙酒楼",-1,-1),t.restore()));const u=Math.max(6.2,Math.min(9.5,i/52)),g=a?i*.56:i*.5,_=a?i*.83:g+(40-r)*u+30;if(_>-60&&_<i+40){t.fillStyle="#8d4d2c",t.strokeStyle="#141824",t.lineWidth=3.5,t.fillRect(-2,_,n+4,80),t.strokeRect(-2,_,n+4,80),t.fillStyle="#b86b3f",t.fillRect(-2,_,n+4,22),t.strokeRect(-2,_,n+4,22);const w=["#fce055","#5bc5f2","#f46b92","#5dd36d","#9463f7"],S=(n-44)/5;w.forEach((R,z)=>{t.fillStyle=R,t.fillRect(22+z*S+4,_+34,S-8,16),t.strokeRect(22+z*S+4,_+34,S-8,16)}),t.fillStyle="#ffffff",t.beginPath(),t.ellipse(n*.44,_-2,26,7,0,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#fce055";for(const R of[-10,0,10])t.beginPath(),t.ellipse(n*.44+R,_-6,5,3.5,0,0,Math.PI*2),t.fill(),t.stroke()}const p=g+(e.bossDepthCm+e.bossWobbleCm-e.cameraDepthCm)*u,d=g+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*u;if(!a)if(e.mode==="duel"){const w=Math.min(d,p),S=Math.max(6,Math.abs(d-p)),R=S<=e.duelToleranceCm*u;t.fillStyle=R?"rgba(252, 224, 85, 0.65)":"rgba(244, 107, 146, 0.55)",t.fillRect(24,w,n-48,S),t.strokeStyle="#141824",t.lineWidth=3,t.setLineDash([12,7]),t.strokeRect(24,w,n-48,S),t.setLineDash([])}else{const w=p+1,S=Math.max(24,e.toleranceCm*u),R=n*.62,z=Math.min(S*.36,Math.min(2.3,e.toleranceCm*.28)*u);t.fillStyle=e.inZone?"rgba(252, 224, 85, 0.85)":e.tooLow?"rgba(244, 107, 146, 0.50)":"rgba(252, 224, 85, 0.45)",t.fillRect(0,w,R,S),t.fillStyle=e.inPerfectZone?"#5dd36d":"rgba(93, 211, 109, 0.32)",t.fillRect(0,w,R,z),t.strokeStyle="#141824",t.lineWidth=3,t.setLineDash([12,7]),t.beginPath(),t.moveTo(0,w),t.lineTo(R,w),t.moveTo(0,w+S),t.lineTo(R,w+S),t.stroke(),t.setLineDash([]),t.beginPath(),t.moveTo(R,w),t.lineTo(R,w+S),t.stroke(),e.inZone&&(t.save(),t.translate(42,w-16),t.rotate(-.12),t.fillStyle="#141824",t.fillRect(-26,-10,56,22),t.fillStyle=e.inPerfectZone?"#f46b92":"#5dd36d",t.strokeStyle="#141824",t.lineWidth=2.5,t.fillRect(-29,-13,56,22),t.strokeRect(-29,-13,56,22),t.fillStyle=e.inPerfectZone?"#ffffff":"#141824",t.font='900 12px "PingFang SC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e.inPerfectZone?"绝妙!":"刚好!",-1,-2),t.restore())}const b=a?n*.32:n*.3;this.drawPopLeft(b,d,e.playerTilt,e.playerRank.vessel);const y=As(e.bossEnterProgress),E=(1-y)*n*.36+e.bossExitProgress*n*.24,C=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.08,Math.min(1,y*(1-e.bossExitProgress*.85))),this.drawPopRight((a?n*.68:n*.7)+E,p,e.bossTilt,C.vessel,C.id>=19),t.restore();for(const w of e.particles){t.save(),t.translate(w.x*n,w.y*i),t.rotate(w.life*6),t.fillStyle=w.color,t.strokeStyle="#141824",t.lineWidth=1.6;const S=w.size*1.3;t.fillRect(-S/2,-S/2,S,S),t.strokeRect(-S/2,-S/2,S,S),t.restore()}Cl(t,e,n,i,b,d,"#5bc5f2","#141824"),e.flashAlpha>.02&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.22,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawPopLantern(e,t,n,i,r){const a=this.ctx;a.save(),a.translate(e+Math.sin(i*1.5)*2,t),a.strokeStyle="#141824",a.lineWidth=3.2,a.beginPath(),a.moveTo(0,-t),a.lineTo(0,-n),a.stroke(),a.fillStyle="#fce055",a.fillRect(-n*.52,-n-4,n*1.04,8),a.strokeRect(-n*.52,-n-4,n*1.04,8),a.fillStyle=r,Ms(a,-n*1.1,-n+4,n*2.2,n*1.85,n*.72),a.fill(),a.stroke(),a.fillStyle="#ffd9e5",a.fillRect(-n*.65,-n*.45,7,16),a.fillStyle="#fce055",a.fillRect(-n*.45,n*.9,n*.9,7),a.strokeRect(-n*.45,n*.9,n*.9,7),a.restore()}drawPopLeft(e,t,n,i){const r=this.ctx;r.save(),r.translate(e,t),r.rotate(n),r.strokeStyle="#141824",r.lineWidth=3.2,r.fillStyle="#141824",r.fillRect(-e-4,24,e-44,52),r.fillStyle="#5bc5f2",r.fillRect(-e-4,18,e-48,52),r.strokeRect(-e-4,18,e-48,52),r.fillStyle="#5dd36d",r.fillRect(-e-4,-12,e-46,46),r.strokeRect(-e-4,-12,e-46,46),r.fillStyle="#fce055",r.fillRect(-58,-12,13,46),r.strokeRect(-58,-12,13,46),r.fillStyle="#ffffff",r.fillRect(-45,-10,11,42),r.strokeRect(-45,-10,11,42),r.fillStyle="#ffd9bf",r.fillRect(-34,4,34,20),r.strokeRect(-34,4,34,20),r.fillStyle="#77bfba",r.fillRect(-15,22,30,8),r.strokeRect(-15,22,30,8),r.fillStyle="#90dcd5",r.beginPath(),r.moveTo(-27,-14),r.lineTo(27,-14),r.lineTo(19,22),r.lineTo(-19,22),r.closePath(),r.fill(),r.stroke(),r.fillStyle="#ffffff",r.beginPath(),r.ellipse(0,-14,27,7.5,0,0,Math.PI*2),r.fill(),r.stroke(),r.fillStyle="#fce055",r.beginPath(),r.ellipse(0,-13,21,4.5,0,0,Math.PI*2),r.fill(),r.stroke(),r.restore()}drawPopRight(e,t,n,i,r){const a=this.ctx,o=this.width;a.save(),a.translate(e,t),a.rotate(n),a.strokeStyle="#141824",a.lineWidth=3.2,a.fillStyle="#141824",a.fillRect(48,22,o-e+160,54),a.fillStyle="#9463f7",a.fillRect(44,16,o-e+160,54),a.strokeRect(44,16,o-e+160,54),a.fillStyle=r?"#fce055":"#f46b92",a.fillRect(44,-18,o-e+160,52),a.strokeRect(44,-18,o-e+160,52),a.fillStyle=r?"#f46b92":"#fce055",a.fillRect(42,-18,16,52),a.strokeRect(42,-18,16,52),["#f46b92","#5bc5f2","#5dd36d"].forEach((l,c)=>{a.fillStyle=l,a.fillRect(46,-10+c*15,8,8),a.strokeRect(46,-10+c*15,8,8)}),a.fillStyle="#ffffff",a.fillRect(31,-15,11,46),a.strokeRect(31,-15,11,46),a.fillStyle="#ffd9bf",a.fillRect(0,0,31,22),a.strokeRect(0,0,31,22),a.fillStyle="#faf7ed",a.fillRect(-16,18,8,24),a.strokeRect(-16,18,8,24),a.fillRect(-4,18,8,20),a.strokeRect(-4,18,8,20),a.fillRect(8,18,8,24),a.strokeRect(8,18,8,24),a.fillStyle=r?"#fce055":"#fffdf5",a.beginPath(),a.moveTo(-24,-18),a.lineTo(24,-18),a.lineTo(21,20),a.quadraticCurveTo(0,26,-21,20),a.closePath(),a.fill(),a.stroke(),a.beginPath(),a.moveTo(-22,-16),a.quadraticCurveTo(-40,-18,-44,-24),a.lineTo(-20,-6),a.closePath(),a.fill(),a.stroke(),a.beginPath(),a.moveTo(22,-15),a.quadraticCurveTo(36,-18,40,-22),a.lineTo(20,-6),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#fce055",a.fillRect(-23,-4,46,14),a.strokeRect(-23,-4,46,14),["#f46b92","#5bc5f2","#5dd36d"].forEach((l,c)=>{a.fillStyle=l,a.beginPath(),a.arc(-12+c*12,3,3.5,0,Math.PI*2),a.fill(),a.stroke()});for(const l of[-10,4])a.fillStyle="#fce055",a.fillRect(l,-38,6,20),a.strokeRect(l,-38,6,20),a.beginPath(),a.arc(l+3,-40,5.5,0,Math.PI*2),a.fill(),a.stroke();a.restore()}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}getCanvas(){return this.canvas}dispose(){this.canvas.parentNode&&this.canvas.remove()}}const Mm=[{id:"ink",label:"工笔水墨",shortLabel:"水墨",desc:"宣纸印章 · 祥云金箔"},{id:"banquet3d",label:"3D夜宴",shortLabel:"3D夜宴",desc:"暖调潮玩 · 纵深穿桌"},{id:"pixel",label:"国潮像素",shortLabel:"像素",desc:"32位街机 · 霓虹金带"},{id:"toy",label:"TOY拼贴",shortLabel:"TOY风",desc:"新粗野主义 · 复古窗口"}];async function bm(s,e){const i=document.createElement("canvas");i.width=720,i.height=1280;const r=i.getContext("2d"),o={ink:{bg:"#efe2c6",card:"#fbf4e2",stroke:"#8c6638",accent:"#9e241d",titleCol:"#8e1e18",text:"#2f1f14",sub:"#69472c",badgeBg:"#e8cf9c"},banquet3d:{bg:"#2b160e",card:"#fff8ea",stroke:"#d49d2e",accent:"#b32d22",titleCol:"#2e190e",text:"#2e190e",sub:"#7a5436",badgeBg:"#f7d87c"},pixel:{bg:"#1b0f0a",card:"#2c170f",stroke:"#f4c14e",accent:"#ffe156",titleCol:"#ffe156",text:"#fff3c7",sub:"#f0c473",badgeBg:"#9e241d"},toy:{bg:"#fbfbf7",card:"#ffffff",stroke:"#141824",accent:"#5bc5f2",titleCol:"#141824",text:"#141824",sub:"#4f566b",badgeBg:"#fce055"}}[e];if(r.fillStyle=o.bg,r.fillRect(0,0,720,1280),e==="toy"){r.strokeStyle="#e5e5dc",r.lineWidth=1.5;for(let y=0;y<720;y+=32)r.beginPath(),r.moveTo(y,0),r.lineTo(y,1280),r.stroke();for(let y=0;y<1280;y+=32)r.beginPath(),r.moveTo(0,y),r.lineTo(720,y),r.stroke()}const l=42,c=48,h=636,m=1184;(e==="toy"||e==="pixel")&&(r.fillStyle=e==="toy"?"#141824":"#0f0604",r.fillRect(l+12,c+12,h,m)),r.fillStyle=o.card,r.fillRect(l,c,h,m),r.strokeStyle=o.stroke,r.lineWidth=e==="toy"?6:4,r.strokeRect(l,c,h,m),e==="toy"&&(r.fillStyle="#e6f6fe",r.fillRect(l,c,h,58),r.strokeRect(l,c,h,58),["#f46b92","#fce055","#5dd36d"].forEach((y,E)=>{r.fillStyle=y,r.fillRect(l+22+E*30,c+19,20,20),r.strokeRect(l+22+E*30,c+19,20,20)})),r.textAlign="center",r.fillStyle=o.sub,r.font='800 24px "PingFang SC", sans-serif',r.fillText(s.mode==="daily"?`每日御宴 · ${s.dailySeed}`:s.mode==="duel"?"酒桌双人同屏战报":"官场敬酒战报",720/2,c+106),r.fillStyle=o.titleCol,r.font='900 58px "PingFang SC", sans-serif',r.fillText("《敬大人》",720/2,c+178);const f=l+44,u=c+218,g=h-88,_=440;if(r.fillStyle="#1b110c",r.fillRect(f,u,g,_),s.snapshotUrl)try{const y=await Tm(s.snapshotUrl),E=Math.max(g/y.width,_/y.height),C=g/E,w=_/E,S=(y.width-C)*.5,R=(y.height-w)*.5;r.drawImage(y,S,R,C,w,f,u,g,_)}catch{}r.strokeStyle=o.stroke,r.lineWidth=e==="toy"?5:3,r.strokeRect(f,u,g,_),r.fillStyle=o.accent,r.font='900 94px "PingFang SC", sans-serif',r.fillText(`${s.depthCm}cm`,720/2,u+_+108),r.fillStyle=o.text,r.font='900 34px "PingFang SC", sans-serif',r.fillText(s.endTitle,720/2,u+_+162);const p=[{lbl:"到达场景",val:s.zone.name},{lbl:"最高上官",val:s.maxRank.title},{lbl:"成功敬酒",val:`${s.wins} 次`}],d=(h-88-24)/3;p.forEach((y,E)=>{const C=l+44+E*(d+12),w=u+_+196;r.fillStyle=o.badgeBg,r.fillRect(C,w,d,92),r.strokeStyle=o.stroke,r.lineWidth=2.5,r.strokeRect(C,w,d,92),r.fillStyle=e==="pixel"?"#fff3c7":"#241810",r.font='900 28px "PingFang SC", sans-serif',r.fillText(y.val,C+d/2,w+44),r.font='700 18px "PingFang SC", sans-serif',r.fillText(y.lbl,C+d/2,w+74)}),r.fillStyle=o.sub,r.font='800 24px "PingFang SC", sans-serif';const b=s.mode==="duel"?s.bossLine:`${s.reason==="high"?"大不敬":"落空"}：「${s.bossLine}」`;return r.fillText(b.slice(0,24),720/2,u+_+340),r.font='700 20px "PingFang SC", sans-serif',r.fillStyle=o.sub,r.fillText("长按压杯 · 松手即停 · 不可抬高",720/2,c+m-46),e==="toy"&&["#5bc5f2","#f46b92","#fce055","#5dd36d","#9463f7"].forEach((E,C)=>{r.fillStyle=E,r.fillRect(720/5*C,1262,720/5,18)}),i.toDataURL("image/png")}function Tm(s){return new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=s})}function Gt(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Em=[{id:"day",label:"今日"},{id:"week",label:"本周"},{id:"month",label:"本月"},{id:"all",label:"全民总榜"}];class wm{constructor(e,t){P(this,"root");P(this,"actions");P(this,"stageLayer");P(this,"touchZone");P(this,"pressPadBtn");P(this,"pressFillEl");P(this,"pressLabelEl");P(this,"lobbyLayer");P(this,"profileRankEl");P(this,"profileBestEl");P(this,"profileSealEl");P(this,"hudLayer");P(this,"hudMainRow");P(this,"depthNumEl");P(this,"locEl");P(this,"tolEl");P(this,"pardonRowEl");P(this,"rankEl");P(this,"bubbleEl");P(this,"eventBannerEl");P(this,"chantLayerEl");P(this,"chantBigEl");P(this,"chantSubEl");P(this,"playerRankEl");P(this,"toyChromeTitleEl");P(this,"duelTopHudEl");P(this,"duelDividerEl");P(this,"soundBtns",[]);P(this,"voiceBtns",[]);P(this,"resultOverlay");P(this,"achOverlay");P(this,"rankOverlay");P(this,"leaderboardOverlay");P(this,"helpOverlay");P(this,"posterOverlay");P(this,"challengeBannerEl",null);P(this,"lastSummary",null);P(this,"lastPosterUrl","");P(this,"lastAiCritique","");P(this,"lastResultToken",0);P(this,"activeBoard",gi);P(this,"activePeriod","day");P(this,"leaderboardReqSeq",0);P(this,"currentTheme","ink");P(this,"cache",{});this.actions=t,e.innerHTML=`
      <div class="phone-shell">
        <div class="toy-chrome-bar">
          <div class="toy-dots">
            <span class="toy-dot p"></span>
            <span class="toy-dot y"></span>
            <span class="toy-dot g"></span>
          </div>
          <span class="toy-chrome-title" data-el="toyTitle">敬大人 · 宴桌之上</span>
        </div>

        <div class="stage-layer" data-el="stage"></div>
        <div class="pixel-scanlines"></div>
        <div class="touch-zone" data-el="touch"></div>

        <div class="duel-divider hidden" data-el="duelDivider"></div>
        <div class="duel-top-hud hidden" data-el="duelTopHud">
          <span class="duel-tag" data-el="duelP2Tag">上席 · 0胜</span>
          <span class="duel-tag">长按上半屏压杯</span>
        </div>

        <!-- 王者/吃鸡式全屏沉浸大厅（无居中弹框） -->
        <div class="lobby-layer" data-el="lobbyLayer">
          <div class="lobby-top">
            <div class="lobby-ctrl-row">
              <div class="theme-switcher" data-el="lobbyThemes"></div>
              <div style="display:flex;gap:4px;pointer-events:auto;">
                <button class="icon-btn" data-action="voice">声ON</button>
                <button class="icon-btn" data-action="sound">音ON</button>
              </div>
            </div>

            <div class="lobby-profile-row">
              <div class="lobby-profile-card">
                <div class="profile-seal" data-el="profileSeal">白</div>
                <div class="profile-info">
                  <span class="profile-rank" data-el="profileRank">白身 · 秀才</span>
                  <span class="profile-best" data-el="profileBest">最高纪录 0.0cm</span>
                </div>
              </div>
            </div>

            <div class="lobby-hero-title">
              <div class="lobby-kicker">古代官场敬酒反应手游</div>
              <h1 class="lobby-main-title">敬大人</h1>
              <div><span class="lobby-tagline">九品十八阶 · 伴君如伴虎</span></div>
            </div>
            <button class="challenge-banner hidden" data-el="challengeBanner" data-action="acceptChallenge" type="button"></button>
          </div>

          <div class="lobby-side-dock">
            <button class="dock-btn" data-action="openAch">
              <span class="dock-icon">印</span>
              <span class="dock-label" data-el="dockAchLabel">图鉴 0/12</span>
            </button>
            <button class="dock-btn" data-action="openRanks">
              <span class="dock-icon">阶</span>
              <span class="dock-label">官阶谱</span>
            </button>
            <button class="dock-btn" data-action="openHelp">
              <span class="dock-icon">礼</span>
              <span class="dock-label">玩法</span>
            </button>
            <button class="dock-btn hidden" data-el="dockShareBtn" data-action="shareTool">
              <span class="dock-icon">邀</span>
              <span class="dock-label">约友拼酒</span>
            </button>
            <button class="dock-btn dock-btn-reward hidden" data-el="dockRewardBtn" data-action="rewardAuthor">
              <span class="dock-icon">赏</span>
              <span class="dock-label">赞赏作者</span>
            </button>
          </div>

          <div class="lobby-bottom">
            <div class="lobby-rank-strip hidden" data-el="lobbyRankStrip">
              <button class="lobby-rank-cta hidden" data-el="lobbyRankBtn" data-action="openLeaderboard" type="button">
                <span class="rank-cta-badge">冲榜</span>
                <svg class="rank-cta-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#fff3b8" stroke="#6e3600" stroke-width="1.8" stroke-linejoin="round"/>
                  <path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17" fill="none" stroke="#6e3600" stroke-width="1.8" stroke-linecap="round"/>
                  <path d="M12 14v4M8.5 18h7" stroke="#6e3600" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span class="rank-cta-label">全民排行</span>
                <span class="rank-cta-arrow">›</span>
              </button>
              <button class="lobby-friend-cta hidden" data-el="lobbyFriendRankBtn" data-action="openFriendRank" type="button">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <circle cx="9" cy="8.5" r="3.4" fill="#fff"/>
                  <path d="M3.5 18.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" fill="#fff"/>
                  <circle cx="16.5" cy="9.5" r="2.6" fill="rgba(255,255,255,0.82)"/>
                  <path d="M14.2 14.5c2.2 0 4.3 1.4 4.8 4" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round" fill="none"/>
                </svg>
                <span>好友榜</span>
              </button>
            </div>
            <div class="lobby-action-grid">
              <div class="lobby-sub-modes">
                <button class="lobby-mini-btn" data-start="daily">
                  <span>每日御宴</span>
                  <span class="lobby-mini-sub" data-el="dailyDate">今日</span>
                </button>
                <button class="lobby-mini-btn" data-start="duel">
                  <span>双人同屏</span>
                  <span class="lobby-mini-sub">酒桌面对面</span>
                </button>
              </div>
              <button class="lobby-play-btn" data-start="career">
                <span>入席敬酒</span>
                <span class="lobby-play-sub">仕途无尽 · 开始 →</span>
              </button>
            </div>
            <div class="lobby-footer-hint">支持「长按屏幕」或「向下拖拽」压低酒杯</div>
          </div>
        </div>

        <!-- 局内 HUD -->
        <div class="hud-layer hidden" data-el="hud">
          <div>
            <div class="hud-top-bar">
              <div class="theme-switcher" data-el="hudThemes"></div>
              <div style="display:flex;gap:4px;pointer-events:auto;">
                <button class="icon-btn" data-action="voice">声ON</button>
                <button class="icon-btn" data-action="home" title="返回大厅">大厅</button>
                <button class="icon-btn" data-action="sound">音ON</button>
              </div>
            </div>

            <div class="hud-main-row" data-el="hudMainRow">
              <div class="hud-depth-box">
                <div><span class="hud-depth-num" data-el="depthNum">1.0</span><span class="hud-depth-unit">cm</span></div>
                <span class="hud-loc" data-el="loc">宴桌之上</span>
                <span class="hud-tol-pill" data-el="tol">容差 10.5cm</span>
                <div class="hud-pardon-row" data-el="pardonRow"></div>
              </div>

              <div class="hud-right-box">
                <div class="hud-rank-badge" data-el="rank">从九品·巡检</div>
                <div class="hud-bubble" data-el="bubble">同僚客气，先请！</div>
              </div>
            </div>
            <div style="display:flex;justify-content:center;">
              <div class="hud-event-banner hidden" data-el="eventBanner"></div>
            </div>
          </div>

          <div class="hud-bottom">
            <button class="press-pad-btn" data-el="pressPad" type="button">
              <span class="press-fill" data-el="pressFill"></span>
              <span class="press-label" data-el="pressLabel">👇 按住 或 下拉 压低酒杯</span>
            </button>
            <div class="hud-player-rank" data-el="playerRank">己方：白身·秀才</div>
          </div>
        </div>

        <div class="chant-layer hidden" data-el="chantLayer">
          <span class="chant-big" data-el="chantBig"></span>
          <span class="chant-sub-grade" data-el="chantSub"></span>
        </div>

        <!-- 弹窗容器 -->
        <div class="overlay-backdrop hidden" data-el="resultOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="achOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="rankOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="leaderboardOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="helpOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="posterOverlay"></div>

        <div class="toy-five-bar">
          <div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="c4"></div><div class="c5"></div>
        </div>
      </div>
    `,this.root=e,this.stageLayer=e.querySelector('[data-el="stage"]'),this.touchZone=e.querySelector('[data-el="touch"]'),this.pressPadBtn=e.querySelector('[data-el="pressPad"]'),this.pressFillEl=e.querySelector('[data-el="pressFill"]'),this.pressLabelEl=e.querySelector('[data-el="pressLabel"]'),this.lobbyLayer=e.querySelector('[data-el="lobbyLayer"]'),this.profileRankEl=e.querySelector('[data-el="profileRank"]'),this.profileBestEl=e.querySelector('[data-el="profileBest"]'),this.profileSealEl=e.querySelector('[data-el="profileSeal"]'),this.hudLayer=e.querySelector('[data-el="hud"]'),this.hudMainRow=e.querySelector('[data-el="hudMainRow"]'),this.depthNumEl=e.querySelector('[data-el="depthNum"]'),this.locEl=e.querySelector('[data-el="loc"]'),this.tolEl=e.querySelector('[data-el="tol"]'),this.pardonRowEl=e.querySelector('[data-el="pardonRow"]'),this.rankEl=e.querySelector('[data-el="rank"]'),this.bubbleEl=e.querySelector('[data-el="bubble"]'),this.eventBannerEl=e.querySelector('[data-el="eventBanner"]'),this.chantLayerEl=e.querySelector('[data-el="chantLayer"]'),this.chantBigEl=e.querySelector('[data-el="chantBig"]'),this.chantSubEl=e.querySelector('[data-el="chantSub"]'),this.playerRankEl=e.querySelector('[data-el="playerRank"]'),this.toyChromeTitleEl=e.querySelector('[data-el="toyTitle"]'),this.duelTopHudEl=e.querySelector('[data-el="duelTopHud"]'),this.duelDividerEl=e.querySelector('[data-el="duelDivider"]'),this.resultOverlay=e.querySelector('[data-el="resultOverlay"]'),this.achOverlay=e.querySelector('[data-el="achOverlay"]'),this.rankOverlay=e.querySelector('[data-el="rankOverlay"]'),this.leaderboardOverlay=e.querySelector('[data-el="leaderboardOverlay"]'),this.helpOverlay=e.querySelector('[data-el="helpOverlay"]'),this.posterOverlay=e.querySelector('[data-el="posterOverlay"]'),this.challengeBannerEl=e.querySelector('[data-el="challengeBanner"]');const n=e.querySelector('[data-el="dailyDate"]');n&&(n.textContent=t.getDailySeed().slice(5)),this.buildThemeSwitchers(),this.bindStaticEvents(),this.syncSoundLabels(),this.refreshLobbyMeta(),this.refreshSocialEntries()}refreshSocialEntries(){const e=nt.isXhs&&Ue.isRankAvailable(),t=nt.isXhs&&Ue.isFriendRankAvailable(),n=this.root.querySelector('[data-el="lobbyRankStrip"]'),i=this.root.querySelector('[data-el="lobbyRankBtn"]'),r=this.root.querySelector('[data-el="lobbyFriendRankBtn"]');n&&n.classList.toggle("hidden",!e&&!t),i&&i.classList.toggle("hidden",!e),r&&r.classList.toggle("hidden",!t);const a=this.root.querySelector('[data-el="dockShareBtn"]');a&&a.classList.toggle("hidden",!(nt.isXhs&&Ue.isShareAvailable()));const o=this.root.querySelector('[data-el="dockRewardBtn"]');if(o&&o.classList.toggle("hidden",!(nt.isXhs&&Ue.isRewardAvailable())),this.challengeBannerEl){const l=nt.isXhs?Ue.getChallengeSnapshot():null;if(l){const c=l.mode==="daily"?`每日御宴(${l.seed})`:"仕途无尽";this.challengeBannerEl.textContent=`收到战书：好友在${c}压到 ${l.depth}cm · 点此应战`,this.challengeBannerEl.classList.remove("hidden")}else this.challengeBannerEl.classList.add("hidden")}}getStageContainer(){return this.stageLayer}getTouchZone(){return this.touchZone}getPressPadButton(){return this.pressPadBtn}buildThemeSwitchers(){this.root.querySelectorAll(".theme-switcher").forEach(e=>{e.innerHTML=Mm.map(t=>`<button class="theme-pill" data-theme-btn="${t.id}">${t.shortLabel}</button>`).join("")})}bindStaticEvents(){this.root.addEventListener("click",e=>{const t=e.target,n=t.closest("[data-theme-btn]");if(n){this.actions.onSelectTheme(n.dataset.themeBtn);return}const i=t.closest("[data-start]");if(i){this.hideOverlays(),this.actions.onStartMode(i.dataset.start);return}const r=t.closest("[data-action]");if(r){const a=r.dataset.action;if(a==="sound")this.actions.onToggleSound(),this.syncSoundLabels();else if(a==="voice")this.actions.onToggleVoice(),this.syncSoundLabels();else if(a==="home")this.hideOverlays(),this.actions.onReturnTitle(),this.refreshLobbyMeta();else if(a==="openAch")this.openAchievements();else if(a==="closeAch")this.achOverlay.classList.add("hidden");else if(a==="openRanks")this.openRanks();else if(a==="closeRanks")this.rankOverlay.classList.add("hidden");else if(a==="openLeaderboard")this.openLeaderboard(this.activeBoard,this.activePeriod,!1);else if(a==="openFriendRank"){const l=r.querySelector("span:last-child");Ue.openFriendRankList().then(c=>{if(!c.ok&&l){const h=l.textContent||"好友榜";l.textContent=c.message.slice(0,6),window.setTimeout(()=>{l.textContent=h},1800)}})}else if(a==="rewardAuthor"){const o=r,l=o.querySelector(".dock-label")||o,c=l.textContent||"赞赏作者";Ue.rewardAuthor().then(h=>{l.textContent=h.message,window.setTimeout(()=>{l.textContent=c},1800)})}else if(a==="closeLeaderboard")this.leaderboardOverlay.classList.add("hidden");else if(a==="refreshLeaderboard")this.openLeaderboard(this.activeBoard,this.activePeriod,!0);else if(a==="lbBoard"){const o=Number(r.dataset.board)===vi?vi:gi;this.openLeaderboard(o,this.activePeriod,!1)}else if(a==="lbPeriod"){const o=r.dataset.period;(o==="all"||o==="month"||o==="week"||o==="day")&&this.openLeaderboard(this.activeBoard,o,!1)}else if(a==="shareTool"){const o=r.querySelector(".dock-label");Ue.shareMiniToolCard().then(l=>{if(o){const c=o.textContent||"约友拼酒";o.textContent=l.ok?"已唤起":"暂不可用",window.setTimeout(()=>{o.textContent=c},1800)}})}else if(a==="acceptChallenge"){const o=Ue.getChallengeSnapshot();o&&(Ue.clearChallengeSnapshot(),this.refreshSocialEntries(),this.hideOverlays(),this.actions.onAcceptChallenge?this.actions.onAcceptChallenge(o.mode,o.seed):this.actions.onStartMode(o.mode))}else if(a==="openHelp")this.openHelp();else if(a==="closeHelp")this.helpOverlay.classList.add("hidden");else if(a==="openPoster"&&this.lastSummary)this.openPoster(this.lastSummary);else if(a==="closePoster")this.posterOverlay.classList.add("hidden");else if(a==="copyDaily")this.actions.onCopyDailyLink().then(o=>{o==="copied"?r.textContent="已复制挑战链接!":o==="shared"?r.textContent="已发起分享!":r.textContent=`今日种子：${this.actions.getDailySeed()}（请手动告知好友）`});else if(a==="askAiCritique"&&this.lastSummary)this.handleAskAiCritique(r);else if(a==="commentPk"&&this.lastSummary)this.handleCommentPk(r);else if(a==="postNote"&&this.lastSummary)this.handlePostNote(r);else if(a==="sharePosterImage"&&this.lastPosterUrl){const o=r;o.disabled=!0,Ue.shareMiniToolCard(this.lastPosterUrl).then(l=>{o.textContent=l.message,o.disabled=!1})}}}),this.soundBtns=Array.from(this.root.querySelectorAll('[data-action="sound"]')),this.voiceBtns=Array.from(this.root.querySelectorAll('[data-action="voice"]'))}syncSoundLabels(){const e=this.actions.isSoundOn(),t=this.actions.isVoiceOn();this.soundBtns.forEach(n=>{n.textContent=e?"音ON":"静音"}),this.voiceBtns.forEach(n=>{n.textContent=t?"声ON":"声OFF"})}setTheme(e){this.currentTheme=e,this.root.setAttribute("data-theme",e),this.root.querySelectorAll("[data-theme-btn]").forEach(t=>{const n=t;n.classList.toggle("active",n.dataset.themeBtn===e)})}refreshLobbyMeta(){const e=this.actions.getBestDepth("career");this.profileBestEl.textContent=`最高纪录 ${e.toFixed(1)}cm`;const t=this.root.querySelector('[data-el="dockAchLabel"]');t&&(t.textContent=`图鉴 ${this.actions.getUnlockedIds().size}/${os.length}`)}hideOverlays(){this.resultOverlay.classList.add("hidden"),this.achOverlay.classList.add("hidden"),this.rankOverlay.classList.add("hidden"),this.leaderboardOverlay.classList.add("hidden"),this.helpOverlay.classList.add("hidden"),this.posterOverlay.classList.add("hidden")}setText(e,t,n){this.cache[t]!==n&&(this.cache[t]=n,e.textContent=n)}toggleClass(e,t,n,i){this.cache[n]!==i&&(this.cache[n]=i,e.classList.toggle(t,i))}update(e){const t=e.phase==="title",n=e.phase==="gameover"||e.phase==="duel_over";if(this.toggleClass(this.lobbyLayer,"hidden","lobbyHidden",!t),this.toggleClass(this.hudLayer,"hidden","hudHidden",t||n),this.toggleClass(this.chantLayerEl,"hidden","chantHidden",t||n||!e.chantText),t){this.toggleClass(this.duelTopHudEl,"hidden","duelTopHidden",!0),this.toggleClass(this.duelDividerEl,"hidden","duelDivHidden",!0),this.setText(this.toyChromeTitleEl,"toyTitle","敬大人 · 酒楼大厅");const l=e.lobbyBestRank;this.setText(this.profileRankEl,"profRank",`${l.grade} · ${l.title}`),this.setText(this.profileSealEl,"profSeal",l.grade.slice(0,1));return}this.setText(this.toyChromeTitleEl,"toyTitle",`敬大人 · ${e.zone.name} · 第${e.round}轮`);const i=e.mode==="duel";this.toggleClass(this.hudMainRow,"hidden","mainRowHidden",i),this.toggleClass(this.duelTopHudEl,"hidden","duelTopHidden",!i||n),this.toggleClass(this.duelDividerEl,"hidden","duelDivHidden",!i||n),this.toggleClass(this.pressPadBtn,"is-pressing","padPress",e.isHoldingP1),this.toggleClass(this.pressPadBtn,"is-inzone","padZone",!i&&e.inZone);const r=Math.round(e.pressSpeedNorm*100)/100;if(this.cache.pressSX!==r&&(this.cache.pressSX=r,this.pressFillEl.style.transform=`scaleX(${r})`),i){const l=this.duelTopHudEl.querySelector('[data-el="duelP2Tag"]');l&&this.setText(l,"p2Tag",`上席 ${e.duelP2Wins}胜 · 容差${e.duelToleranceCm.toFixed(0)}cm`),this.toggleClass(this.eventBannerEl,"hidden","evHidden",!0);const c=e.isHoldingP1?"⬇ 下席压杯中… 松手即停！":e.phase==="tease"?"推杯试探中… 先比比手劲！":e.phase==="cue"?"起杯！准备开喊！":e.duelMessage||`下席 ${e.duelP1Wins} : ${e.duelP2Wins} 上席 · 按住下半屏压杯`;this.setText(this.pressLabelEl,"pressLbl",c),this.setText(this.playerRankEl,"playerRank","三局两胜 · 勿压过头挥空")}else{this.setText(this.depthNumEl,"depthNum",Math.max(1,e.playerDepthCm).toFixed(1)),this.setText(this.locEl,"loc",e.zone.name),this.setText(this.tolEl,"tol",`容差 ${e.toleranceCm.toFixed(1)}cm`),this.setText(this.rankEl,"rank",e.visualBossRank.fullTitle),this.setText(this.bubbleEl,"bubble",e.bossSpeech),this.setText(this.playerRankEl,"playerRank",`己方：${e.playerRank.grade}·${e.playerRank.title}（已胜 ${e.wins} 轮）`);const l=e.hasPardon?"pardon:on":`pardon:${e.pardonCharge}`;if(this.cache.pardonKey!==l)if(this.cache.pardonKey=l,e.hasPardon)this.pardonRowEl.innerHTML='<span class="pardon-badge">免罪金牌就绪</span>';else{const h=[0,1,2].map(m=>`<span class="pardon-pip ${m<e.pardonCharge?"filled":""}"></span>`).join("");this.pardonRowEl.innerHTML=`${h}<span style="font-size:11px;font-weight:800;margin-left:3px;">绝妙${e.pardonCharge}/3</span>`}e.eventKind==="inspector"?(this.toggleClass(this.eventBannerEl,"hidden","evHidden",!1),this.setText(this.eventBannerEl,"evText","钦差巡宴 · 成功连升两级！")):e.eventKind==="emperor_disguise"&&e.eventRevealed?(this.toggleClass(this.eventBannerEl,"hidden","evHidden",!1),this.setText(this.eventBannerEl,"evText","圣上微服私访！接稳赏 25cm！")):this.toggleClass(this.eventBannerEl,"hidden","evHidden",!0);let c;e.phase==="success"?c=`承让！比上官低 ${e.lastDiffCm.toFixed(1)}cm`:e.phase==="pardon"?c="丹书铁券生效！罚酒三杯继续！":e.phase==="cue"?c="要喊「敬大人」了！稳住！":e.inPerfectZone?c="绝妙位置！快松手稳住！":e.inZone?c="好位置！稳住别松错！":e.tooLow?c="压太低了！赌大人跟下来！":e.isHoldingP1?c="正在压杯… 松手即停！":e.phase==="tease"?c="推杯试探中… 按住或下拉可先压杯":c="按住 或 下拉 压低酒杯",this.setText(this.pressLabelEl,"pressLbl",c)}this.setText(this.chantBigEl,"chantBig",e.chantText);const a=`${e.theme}:${(1+e.chantPulse*.22).toFixed(2)}`;if(this.cache.chantScale!==a){this.cache.chantScale=a;const l=1+e.chantPulse*.22;this.chantBigEl.style.transform=e.theme==="toy"?`rotate(-3deg) scale(${l})`:`scale(${l})`}const o=e.phase==="success"&&e.judgeGrade==="perfect"?`紧贴杯底 · 差 ${e.lastDiffCm.toFixed(1)}cm`:e.phase==="success"&&e.judgeGrade==="close"?`惊险压线 · 差 ${e.lastDiffCm.toFixed(1)}cm`:"";this.setText(this.chantSubEl,"chantSub",o)}showResult(e){this.lastSummary=e,this.lastPosterUrl="",this.lastAiCritique="";const t=++this.lastResultToken,n=e.mode==="duel",i=nt.isXhs,r=e.mode==="daily"?vi:gi,a=i&&!n&&Ue.isRankAvailable(),o=i&&Ue.isAiAvailable(),l=i&&Ue.isCommentAvailable(),c=e.newlyUnlocked.length>0?`<div class="new-badge-strip">${e.newlyUnlocked.map(h=>`<span class="ach-toast">新印章：${Gt(h.name)}</span>`).join("")}</div>`:"";this.resultOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div class="theme-switcher" data-el="resultThemes"></div>
          <button class="icon-btn" data-action="home">大厅</button>
        </div>

        <div class="result-header">
          <div>
            <div style="font-size:12px;font-weight:800;opacity:0.8;">${n?"双人同屏对决结束":e.mode==="daily"?`每日御宴 · ${Gt(e.dailySeed)}`:"散席结算"}${e.isNewBest?" · 刷新纪录!":""}</div>
            <div class="result-depth">${n?Gt(e.duelScore||""):`${e.depthCm}cm`}</div>
            <div class="result-title-tag">${Gt(e.endTitle)}</div>
          </div>
          ${e.snapshotUrl?`<img class="result-thumb" src="${e.snapshotUrl}" alt="定格画面" />`:""}
        </div>

        ${a?`<div class="rank-live-bar" data-el="resultRankBar">
                <span data-el="resultRankText">正在同步全民榜成绩…</span>
                <div style="display:flex;gap:8px;align-items:center;flex-shrink:0;">
                  ${Ue.isFriendRankAvailable()?'<button class="rank-mini-link" data-action="openFriendRank" type="button">好友榜</button>':""}
                  <button class="rank-mini-link" data-action="openLeaderboard" type="button">看全榜 →</button>
                </div>
              </div>`:""}

        <div class="result-quote">
          ${n?Gt(e.bossLine):`${e.reason==="high"?"大不敬":"落空"}（差 ${e.diffCm}cm）：「${Gt(e.bossLine)}」`}
        </div>

        ${o?`<div class="ai-critique-box hidden" data-el="aiCritiqueBox">
                <div class="ai-critique-head">礼部尚书赐评</div>
                <div class="ai-critique-text" data-el="aiCritiqueText"></div>
                <div class="ai-critique-note" data-el="aiCritiqueNote"></div>
              </div>`:""}

        <div class="result-stats">
          <div class="stat-cell"><div class="stat-val">${Gt(e.zone.name)}</div><div class="stat-lbl">到达深度</div></div>
          <div class="stat-cell"><div class="stat-val">${n?e.duelWinner==="p1"?"下席":"上席":Gt(e.maxRank.title)}</div><div class="stat-lbl">${n?"获胜方":"最高上官"}</div></div>
          <div class="stat-cell"><div class="stat-val">${e.wins}</div><div class="stat-lbl">成功敬酒</div></div>
        </div>

        ${c}

        <div class="mode-btn-group">
          <button class="primary-btn" data-start="${e.mode}">再来一局</button>
          <div class="secondary-row">
            <button class="secondary-btn" data-action="openPoster">战绩海报${i?"/发笔记":""}</button>
            <button class="secondary-btn" data-action="openAch">仕途图鉴</button>
          </div>
          ${o||l?`<div class="secondary-row">
                  ${o?'<button class="secondary-btn" data-action="askAiCritique">听大人赐评(AI)</button>':'<button class="secondary-btn" data-action="openLeaderboard">全民排行</button>'}
                  ${l?'<button class="secondary-btn" data-action="commentPk">发评论喊人PK</button>':'<button class="secondary-btn" data-action="openLeaderboard">全民排行</button>'}
                </div>`:""}
          ${e.mode==="daily"?'<button class="text-link-btn" data-action="copyDaily">邀请好友挑战今日御宴</button>':""}
          ${i&&Ue.isRewardAvailable()?'<button class="reward-cta-btn" data-action="rewardAuthor" type="button">♥ 请作者喝杯茶 · 赞赏支持</button>':""}
        </div>
      </div>
    `,this.buildThemeSwitchers(),this.setTheme(this.currentTheme),this.resultOverlay.classList.remove("hidden"),i&&Ue.isRewardAvailable()&&Ue.setCloseRetention(!0),a&&e.depthCm>=1&&this.syncResultRank(t,r,e.depthCm)}async syncResultRank(e,t,n){Ue.submitFriendRankScore(n);const i=await Ue.submitDepthScore(t,n);if(e!==this.lastResultToken)return;const r=this.resultOverlay.querySelector('[data-el="resultRankText"]'),a=this.resultOverlay.querySelector(".rank-mini-link");if(!r)return;if(i.unauthorized){r.textContent="未授权排行榜，点击右侧重新授权上榜",a&&(a.textContent="去授权 →");return}if(!i.ok){r.textContent=i.message||"成绩暂未同步至榜单";return}const o=await Ue.fetchLeaderboard(t,"day",!0);if(e===this.lastResultToken){if(o.unauthorized){r.textContent="未授权排行榜，点击右侧重新授权上榜",a&&(a.textContent="去授权 →");return}if(!o.ok){r.textContent=`已入榜！最佳 ${i.bestScore??n}cm`;return}this.activeBoard=t,o.my.status==="EXACT"&&o.my.rank!==null?r.textContent=`今日全民第 ${o.my.rank} 名 · 最佳 ${(o.my.score??n).toFixed(1)}cm`:o.my.status==="OVER_LIMIT"?r.textContent=`已上榜（今日 500+ 名）· 最佳 ${(i.bestScore??n).toFixed(1)}cm`:r.textContent=`已上报！总榜最佳 ${(i.bestScore??n).toFixed(1)}cm`}}async handleAskAiCritique(e){if(!this.lastSummary)return;const t=this.lastResultToken;e.disabled=!0;const n=e.textContent||"听大人赐评(AI)";e.textContent="大人斟酌中…";const i=this.resultOverlay.querySelector('[data-el="aiCritiqueBox"]'),r=this.resultOverlay.querySelector('[data-el="aiCritiqueText"]'),a=this.resultOverlay.querySelector('[data-el="aiCritiqueNote"]'),o=await Ue.requestAiCritique(this.lastSummary);t===this.lastResultToken&&(this.lastAiCritique=o.text,i&&r&&(r.textContent=`「${o.text}」`,a&&(a.textContent=o.notice||""),i.classList.remove("hidden")),e.textContent=o.ok?"再听大人赐评":n,e.disabled=!1)}async ensurePosterReady(){if(this.lastPosterUrl)return this.lastPosterUrl;if(!this.lastSummary)return"";const e=await bm(this.lastSummary,this.currentTheme);return this.lastPosterUrl=e,nt.preparePosterTempFile(e),e}async handleCommentPk(e){if(!this.lastSummary)return;e.disabled=!0,e.textContent="准备战书海报…";const t=await this.ensurePosterReady(),n=await Ue.postCommentChallenge(this.lastSummary,t,this.lastAiCritique);e.textContent=n.message,e.disabled=!1}async handlePostNote(e){if(!this.lastSummary)return;e.disabled=!0,e.textContent="正在准备笔记…";const t=await this.ensurePosterReady(),n=await Ue.publishResultNote(this.lastSummary,t,this.lastAiCritique);e.textContent=n.message,e.disabled=!1}async openLeaderboard(e,t,n){this.activeBoard=e,this.activePeriod=t;const i=++this.leaderboardReqSeq,r=Ue.isFriendRankAvailable(),a=(f,u)=>{this.leaderboardOverlay.innerHTML=`
        <div class="panel-card lb-panel">
          <div class="lb-head">
            <div class="lb-title-wrap">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#ffd84d" stroke="#8a4b00" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17" fill="none" stroke="#8a4b00" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M12 14v4M8.5 18h7" stroke="#8a4b00" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <h2 class="lb-title">全民排行</h2>
            </div>
            <div class="lb-head-actions">
              ${r?'<button class="lb-friend-pill" data-action="openFriendRank" type="button"><span>好友榜</span></button>':""}
              <button class="icon-btn" data-action="refreshLeaderboard" type="button">刷新</button>
              <button class="icon-btn" data-action="closeLeaderboard" type="button">关闭</button>
            </div>
          </div>

          <div class="lb-tabs">
            <button class="lb-tab ${e===gi?"active":""}" data-action="lbBoard" data-board="${gi}" type="button">仕途深度榜</button>
            <button class="lb-tab ${e===vi?"active":""}" data-action="lbBoard" data-board="${vi}" type="button">每日御宴榜</button>
          </div>

          <div class="lb-periods">
            ${Em.map(g=>`<button class="lb-period ${t===g.id?"active":""}" data-action="lbPeriod" data-period="${g.id}" type="button">${g.label}</button>`).join("")}
          </div>

          <div class="lb-my-card">${u}</div>
          <div class="lb-list">${f}</div>
        </div>
      `,this.leaderboardOverlay.classList.remove("hidden")},o=(f,u)=>{let g=2166136261;for(let C=0;C<f.length;C++)g^=f.charCodeAt(C),g=Math.imul(g,16777619);const _=Math.abs(g>>>0)%8,d=[{bg:"#fde8c8",robe:"#9f2a22",hat:"#2c1e16",trim:"#f2c14e"},{bg:"#d9f0ef",robe:"#1f6a66",hat:"#243433",trim:"#e8c468"},{bg:"#fde2e6",robe:"#b23b5e",hat:"#3d1e2b",trim:"#ffd166"},{bg:"#e6e0f8",robe:"#4f3a8c",hat:"#241b3d",trim:"#f4c95d"},{bg:"#e4f1d8",robe:"#3d6e35",hat:"#1f331c",trim:"#f2cc6b"},{bg:"#fff0c7",robe:"#b56e18",hat:"#3a2208",trim:"#ffe48c"},{bg:"#dce9fa",robe:"#26538d",hat:"#16283f",trim:"#f3c65f"},{bg:"#f7e0d4",robe:"#7a3e2e",hat:"#331c15",trim:"#e8b654"}][_],b=u===1?"r1":u===2?"r2":u===3?"r3":"",y=_%2===0,E=_===1||_===5;return`<div class="lb-avatar ${b}" style="background:${d.bg}">
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path d="M8 38c1.5-7 6-10 12-10s10.5 3 12 10Z" fill="${d.robe}"/>
          <path d="M16 28.5l4 4.5 4-4.5" fill="none" stroke="${d.trim}" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="20" cy="21" r="8.8" fill="#ffe1c4" stroke="#5a351e" stroke-width="1.2"/>
          ${y?`<rect x="2" y="12.5" width="9" height="3.2" rx="1.6" fill="${d.hat}"/><rect x="29" y="12.5" width="9" height="3.2" rx="1.6" fill="${d.hat}"/>`:""}
          <path d="M11 16c0-5 4-8.2 9-8.2s9 3.2 9 8.2v1.2H11V16Z" fill="${d.hat}"/>
          <rect x="16.5" y="11" width="7" height="2.4" rx="1.2" fill="${d.trim}"/>
          <circle cx="16.8" cy="21.4" r="1.4" fill="#2f1c11"/>
          <circle cx="23.2" cy="21.4" r="1.4" fill="#2f1c11"/>
          <circle cx="14.2" cy="23.8" r="1.6" fill="rgba(235,112,112,0.5)"/>
          <circle cx="25.8" cy="23.8" r="1.6" fill="rgba(235,112,112,0.5)"/>
          ${E?'<path d="M16 25.2q2-1.4 4 0q2-1.4 4 0" fill="none" stroke="#3b2618" stroke-width="1.3" stroke-linecap="round"/>':'<path d="M17.4 25q2.6 2 5.2 0" fill="none" stroke="#8a4430" stroke-width="1.3" stroke-linecap="round"/>'}
        </svg>
      </div>`},l=f=>{const u=f===1?"#ffd84d":f===2?"#e3ebf5":"#eab07b",g=f===1?"#9d5e00":f===2?"#61748d":"#854b1f";return`<svg viewBox="0 0 28 22" width="26" height="20" aria-hidden="true">
        <path d="M3 18L1.5 6l7 5L14 2l5.5 9 7-5L25 18Z" fill="${u}" stroke="${g}" stroke-width="1.8" stroke-linejoin="round"/>
        <text x="14" y="15.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="${g}">${f}</text>
      </svg>`};a('<div class="lb-empty">正在查阅礼部名册…</div>',"<span>我的名次：读取中…</span>");const c=await Ue.requestRankWithPendingRetry(e,t,n,f=>{i===this.leaderboardReqSeq&&a(`<div class="lb-empty">榜单正在生成，正在重试（${f}/3）…</div>`,"<span>我的名次：同步中…</span>")});if(i!==this.leaderboardReqSeq)return;if(c.unauthorized){a('<div class="lb-empty"><div style="margin-bottom:14px;line-height:1.6;">需要授权小红书头像和昵称后，才能查看全民排行并上传战绩。</div><button class="primary-btn" data-action="refreshLeaderboard" type="button">重新授权并查看榜单</button></div>',"<span>暂未授权排行榜</span><span>点击下方授权</span>");return}if(!c.ok){a(`<div class="lb-empty">${Gt(c.message||"暂时无法获取榜单")}</div>`,"<span>我的名次：暂不可用</span>");return}let h="";c.my.status==="EXACT"&&c.my.rank!==null?h=`<span>我的名次：<b>第 ${c.my.rank} 名</b></span><span><b>${(c.my.score??0).toFixed(1)} cm</b></span>`:c.my.status==="OVER_LIMIT"?h="<span>我的名次：<b>500+</b>（未进前 500）</span><span>继续冲榜</span>":c.my.status==="NO_SCORE"?h="<span>本期暂未上榜</span><span>去敬一杯</span>":h="<span>尚未入席上榜</span><span>开一局试试</span>";const m=c.list.length===0?'<div class="lb-empty">虚位以待，快来抢占榜首！</div>':c.list.map(f=>{const u=f.rank===1?"top1":f.rank===2?"top2":f.rank===3?"top3":"",g=f.rank<=3?l(f.rank):`#${f.rank}`;return`
                <div class="lb-row ${u}">
                  <span class="lb-rank-num">${g}</span>
                  ${o(f.nickname,f.rank)}
                  <span class="lb-name">${Gt(f.nickname)}</span>
                  <span class="lb-score">${f.score.toFixed(1)} cm</span>
                </div>
              `}).join("");a(m,h)}openAchievements(){const e=this.actions.getUnlockedIds();this.achOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">仕途图鉴（${e.size}/${os.length}）</h2>
          <button class="icon-btn" data-action="closeAch">关闭</button>
        </div>
        <div class="ach-grid">
          ${os.map(t=>{const n=e.has(t.id);return`
              <div class="ach-item ${n?"unlocked":""}">
                <div class="ach-stamp">${n?t.stamp:"未得"}</div>
                <div>
                  <div class="ach-name">${t.name}</div>
                  <div class="ach-desc">${t.desc}</div>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `,this.achOverlay.classList.remove("hidden")}openRanks(){this.rankOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">九品十八阶 · 官阶谱</h2>
          <button class="icon-btn" data-action="closeRanks">关闭</button>
        </div>
        <div class="rank-list">
          ${ii.map(e=>`
            <div class="rank-list-item">
              <div style="display:flex;align-items:center;gap:9px;">
                <span class="rank-swatch" style="background:${e.sleeveMain};box-shadow:inset 0 0 0 2px ${e.sleeveTrim};"></span>
                <div>
                  <div style="font-weight:900;">第${e.id}轮 · ${e.fullTitle}</div>
                  <div style="font-size:11px;opacity:0.78;">延迟 ${e.reactionDelay.toFixed(2)}s · 假动作 ${Math.round(e.feintChance*100)}%</div>
                </div>
              </div>
              <span style="font-size:11px;font-weight:900;opacity:0.85;">${e.tempo==="fast"?"急躁":e.tempo==="slow"?"老谋":"稳健"}</span>
            </div>
          `).join("")}
          <div class="rank-list-item">
            <div style="font-weight:900;">第20轮+ · 太上皇 / 玉帝 / 酒仙</div>
            <span style="font-size:11px;font-weight:900;">无尽</span>
          </div>
        </div>
      </div>
    `,this.rankOverlay.classList.remove("hidden")}openHelp(){this.helpOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">敬酒礼数 · 玩法说明</h2>
          <button class="icon-btn" data-action="closeHelp">知道了</button>
        </div>
        <div class="help-list">
          <div class="help-step">
            <span class="help-num">1</span>
            <span><b>按住屏幕 / 底部大按钮</b>，或<b>用手指往下拖拽</b>，均可压低你的酒杯；松手即刻停住，<b>不能往上抬高</b>。</span>
          </div>
          <div class="help-step">
            <span class="help-num">2</span>
            <span>听三拍鼓声<b>「敬・大・人！」</b>，在第三拍落下前把酒杯停在上官杯底的<b>金色发光带</b>里。进入金带会响起「叮」的玉磬提示。</span>
          </div>
          <div class="help-step">
            <span class="help-num">3</span>
            <span>贴近杯底可得<b>「绝妙」</b>，攒满 3 次自动获赐<b>【免罪金牌】</b>抵消一次失误！官阶越高，上官反应越快，还会假谦让与假动作。</span>
          </div>
        </div>
      </div>
    `,this.helpOverlay.classList.remove("hidden")}async openPoster(e){this.posterOverlay.innerHTML=`
      <div class="panel-card" style="text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <div style="padding:24px 0;font-weight:800;">正在绘制专属风格海报…</div>
      </div>
    `,this.posterOverlay.classList.remove("hidden");const t=await this.ensurePosterReady(),n=nt.isXhs,i=n&&Ue.isPostNoteAvailable(),r=n&&Ue.isCommentAvailable(),a=n&&Ue.isShareAvailable();this.posterOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <img class="poster-preview-img" src="${t}" alt="战绩海报" />
        <button class="primary-btn" data-action="savePoster">保存海报至相册</button>
        ${i||r?`<div class="secondary-row">
                ${i?'<button class="secondary-btn" data-action="postNote">发笔记晒战绩</button>':""}
                ${r?'<button class="secondary-btn" data-action="commentPk">发评论喊人PK</button>':""}
              </div>`:""}
        ${a?'<button class="secondary-btn" data-action="sharePosterImage">发给好友拼酒</button>':""}
        <div style="text-align:center;font-size:12px;opacity:0.75;">手机端也可长按图片直接保存</div>
      </div>
    `;const o=this.posterOverlay.querySelector('[data-action="savePoster"]');o&&nt.bindSavePosterButton(o,()=>this.lastPosterUrl,`jing-daren-${e.depthCm}cm.png`,l=>{o.textContent=l})}}const la="jing_daren_theme_v1";function Am(){const s=nt.storageGet(la);return s==="ink"||s==="banquet3d"||s==="pixel"||s==="toy"?s:"ink"}function Cm(s,e){switch(s){case"banquet3d":return new _m(e);case"pixel":return new ym(e);case"toy":return new Sm(e);case"ink":default:return new xm(e)}}async function Rm(){const s=document.getElementById("app");if(!s)return;const e=vr();await Promise.all([nt.preloadStorageKeys([la,"jing_daren_sound","jing_daren_voice",ca,_r,`${xr}${e}`]),Ue.init()]);const t=new Fl;t.syncFromStorage();let n=null,i=null;const r=new zl(t,{onStateChange:C=>{i=C,a.update(C),n?.render(C)},onEnd:C=>{Ue.setKeepScreenOn(!1),a.showResult(C)},captureSnapshot:()=>n&&i?(n.render(i),n.captureSnapshot()):""}),a=new wm(s,{onStartMode:C=>{Ue.setKeepScreenOn(!0),r.startGame(C)},onAcceptChallenge:(C,w)=>{C==="daily"&&w&&r.setDailySeedOverride(w),Ue.setKeepScreenOn(!0),r.startGame(C)},onSelectTheme:C=>f(C),onToggleSound:()=>t.toggle(),onToggleVoice:()=>t.toggleVoice(),onReturnTitle:()=>{Ue.setKeepScreenOn(!1),r.returnToTitle()},onCopyDailyLink:()=>nt.shareChallenge(r.getDailySeed()),getBestDepth:C=>r.getBestDepth(C),getUnlockedIds:()=>r.getUnlockedIds(),getDailySeed:()=>r.getDailySeed(),isSoundOn:()=>t.isEnabled(),isVoiceOn:()=>t.isVoiceEnabled()}),o=a.getStageContainer(),l=a.getTouchZone(),c=a.getPressPadButton();let h=o.getBoundingClientRect();function m(){const C=o.getBoundingClientRect();h=C,C.width>0&&C.height>0&&(n?.resize(C.width,C.height),i&&n?.render(i))}function f(C){nt.storageSet(la,C),a.setTheme(C),r.setTheme(C),n&&(n.dispose(),n=null),n=Cm(C,o),requestAnimationFrame(()=>{m(),i&&n?.render(i)})}f(Am()),r.returnToTitle(),window.addEventListener("resize",m),typeof ResizeObserver<"u"&&new ResizeObserver(()=>m()).observe(o);const u=new Set,g=new Set,_=new Map,p=C=>{const w=h;w.width>0&&w.height>0&&r.setPointerPos((C.clientX-w.left)/w.width,(C.clientY-w.top)/w.height)};document.addEventListener("contextmenu",C=>C.preventDefault()),document.addEventListener("selectstart",C=>C.preventDefault()),document.addEventListener("dragstart",C=>C.preventDefault()),document.addEventListener("gesturestart",C=>C.preventDefault());const d=(C,w)=>{const S=z=>{r.getPhase()!=="title"&&r.getPhase()!=="gameover"&&r.getPhase()!=="duel_over"&&(z.preventDefault(),window.getSelection?.()?.removeAllRanges())};C.addEventListener("touchstart",S,{passive:!1}),C.addEventListener("touchmove",S,{passive:!1}),C.addEventListener("pointerdown",z=>{if(r.getPhase()==="title"){t.unlock();return}if(z.preventDefault(),window.getSelection?.()?.removeAllRanges(),C.setPointerCapture?.(z.pointerId),p(z),_.set(z.pointerId,z.clientY),!w&&r.getMode()==="duel"&&z.clientY-h.top<h.height*.5){g.add(z.pointerId),r.setHoldingP2(!0);return}u.add(z.pointerId),r.setHoldingP1(!0)}),C.addEventListener("pointermove",z=>{if(!u.has(z.pointerId))return;p(z);const v=_.get(z.pointerId);if(v!==void 0){const T=z.clientY-v;_.set(z.pointerId,z.clientY),T>1.2&&r.getMode()!=="duel"&&r.applyDragDelta(T,h.height||600)}});const R=z=>{_.delete(z.pointerId),u.delete(z.pointerId)&&u.size===0&&r.setHoldingP1(!1),g.delete(z.pointerId)&&g.size===0&&r.setHoldingP2(!1)};C.addEventListener("pointerup",R),C.addEventListener("pointercancel",R),C.addEventListener("lostpointercapture",R)};d(l,!1),d(c,!0),window.addEventListener("keydown",C=>{(C.code==="Space"||C.code==="ArrowDown")&&!C.repeat&&r.getPhase()!=="title"&&r.getPhase()!=="gameover"&&r.getPhase()!=="duel_over"&&(C.preventDefault(),r.setHoldingP1(!0)),r.getMode()==="duel"&&C.code==="KeyW"&&!C.repeat&&r.setHoldingP2(!0)}),window.addEventListener("keyup",C=>{(C.code==="Space"||C.code==="ArrowDown")&&r.setHoldingP1(!1),C.code==="KeyW"&&r.setHoldingP2(!1)});let b=0,y=performance.now();const E=C=>{const w=(C-y)/1e3;y=C,r.update(w),b=requestAnimationFrame(E)};document.addEventListener("visibilitychange",()=>{if(document.hidden)b&&(cancelAnimationFrame(b),b=0),r.setHoldingP1(!1),r.setHoldingP2(!1),Ue.setKeepScreenOn(!1);else if(!b){const C=r.getPhase();C!=="title"&&C!=="gameover"&&C!=="duel_over"&&Ue.setKeepScreenOn(!0),y=performance.now(),b=requestAnimationFrame(E)}}),b=requestAnimationFrame(E)}Rm();
