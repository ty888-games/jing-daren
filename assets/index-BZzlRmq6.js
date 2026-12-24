var xl=Object.defineProperty;var Ml=(s,e,t)=>e in s?xl(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var N=(s,e,t)=>Ml(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();class Sl{constructor(){N(this,"ctx",null);N(this,"noiseBuf",null);N(this,"enabled",!0);N(this,"voiceEnabled",!1);N(this,"lastTickAt",0);N(this,"ambientTimer",null);N(this,"ambientStep",0);N(this,"currentZoneId","table");try{localStorage.getItem("jing_daren_sound")==="0"&&(this.enabled=!1),localStorage.getItem("jing_daren_voice")==="1"&&(this.voiceEnabled=!0)}catch{}}isEnabled(){return this.enabled}isVoiceEnabled(){return this.voiceEnabled}toggle(){this.enabled=!this.enabled;try{localStorage.setItem("jing_daren_sound",this.enabled?"1":"0")}catch{}return this.enabled?(this.unlock(),this.playClick(),this.startAmbient()):(this.stopAmbient(),this.cancelSpeech()),this.enabled}toggleVoice(){this.voiceEnabled=!this.voiceEnabled;try{localStorage.setItem("jing_daren_voice",this.voiceEnabled?"1":"0")}catch{}return this.voiceEnabled?this.enabled&&this.speak("人声已开",1.15,1):this.cancelSpeech(),this.voiceEnabled}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.buildNoiseBuffer())}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.enabled&&this.ambientTimer===null&&this.ctx&&this.startAmbient()}setSceneZone(e){this.currentZoneId=e}buildNoiseBuffer(){const e=this.ctx;if(!e)return;const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;this.noiseBuf=n}startAmbient(){if(this.ambientTimer!==null)return;const e=()=>{if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;const t=this.currentZoneId;let n,i=1150,r=.022;t==="underworld"||t==="tomb"?(n=[220,261.63,293.66,329.63,392,440],i=1550,r=.018):t==="cellar"||t==="sewer"?(n=[293.66,329.63,392,440,523.25],i=1320,r=.019):(n=[261.63,293.66,329.63,392,440,523.25],i=1080,r=.021);const a=[0,2,3,5,4,2,1,3],o=a[this.ambientStep%a.length]%n.length,l=n[o]*(this.ambientStep%16>=8?1:.5);this.pluckGuzheng(l,r,t==="underworld"||t==="tomb"?1.8:1.15),(t==="sewer"||t==="cellar")&&this.ambientStep%5===2&&this.playWaterDrop(),this.ambientStep++,this.ambientTimer=window.setTimeout(e,i)};this.ambientTimer=window.setTimeout(e,500)}stopAmbient(){this.ambientTimer!==null&&(window.clearTimeout(this.ambientTimer),this.ambientTimer=null)}pluckGuzheng(e,t,n){const i=this.ctx;if(!i)return;const r=i.currentTime,a=i.createOscillator(),o=i.createOscillator(),l=i.createBiquadFilter(),c=i.createGain();a.type="triangle",o.type="sawtooth",a.frequency.setValueAtTime(e,r),o.frequency.setValueAtTime(e*2,r),l.type="lowpass",l.frequency.setValueAtTime(e*5.2,r),l.frequency.exponentialRampToValueAtTime(e*1.1,r+n*.7),c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(t,r+.015),c.gain.exponentialRampToValueAtTime(6e-4,r+n);const h=i.createGain();h.gain.value=.25,a.connect(l),o.connect(h).connect(l),l.connect(c).connect(i.destination),a.start(r),o.start(r),a.stop(r+n+.05),o.stop(r+n+.05)}playWaterDrop(){const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(1480,t+.09),i.gain.setValueAtTime(.02,t),i.gain.exponentialRampToValueAtTime(6e-4,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.16)}speak(e,t=1.15,n=.92){if(!(!this.enabled||!this.voiceEnabled))try{const i=window.speechSynthesis;if(!i)return;i.cancel();const r=new SpeechSynthesisUtterance(e);r.lang="zh-CN",r.rate=t,r.pitch=n,r.volume=.78;const a=i.getVoices(),o=a.find(l=>l.lang.toLowerCase().startsWith("zh-cn"))||a.find(l=>l.lang.toLowerCase().startsWith("zh"));o&&(r.voice=o),i.speak(r)}catch{}}cancelSpeech(){try{window.speechSynthesis?.cancel()}catch{}}vibrate(e){if(this.enabled)try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}playClick(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(620,t),n.frequency.exponentialRampToValueAtTime(860,t+.045),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.075),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.085)}playCue(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;[0,.11].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type="triangle";const o=t+n;r.frequency.setValueAtTime(i===0?780:1040,o),r.frequency.exponentialRampToValueAtTime(i===0?390:520,o+.055),a.gain.setValueAtTime(i===0?.14:.18,o),a.gain.exponentialRampToValueAtTime(8e-4,o+.075),r.connect(a).connect(e.destination),r.start(o),r.stop(o+.085)}),this.vibrate(14)}playDrum(e){if(!this.enabled)return;this.unlock();const t=this.ctx;if(!t)return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine";const a=e===3?168:e===2?128:108;if(i.frequency.setValueAtTime(a*1.65,n),i.frequency.exponentialRampToValueAtTime(a*.52,n+.19),r.gain.setValueAtTime(e===3?.36:.25,n),r.gain.exponentialRampToValueAtTime(8e-4,n+(e===3?.28:.22)),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.3),this.noiseBuf){const c=t.createBufferSource();c.buffer=this.noiseBuf;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=e===3?1400:880,h.Q.value=1.4;const p=t.createGain();p.gain.setValueAtTime(e===3?.18:.1,n),p.gain.exponentialRampToValueAtTime(8e-4,n+.07),c.connect(h).connect(p).connect(t.destination),c.start(n),c.stop(n+.08)}const o=t.createOscillator(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(e===3?980:680,n),o.frequency.exponentialRampToValueAtTime(280,n+.045),l.gain.setValueAtTime(e===3?.16:.09,n),l.gain.exponentialRampToValueAtTime(8e-4,n+.055),o.connect(l).connect(t.destination),o.start(n),o.stop(n+.06),e===1&&this.speak("敬",1.15,.9),e===2&&this.speak("大",1.05,.95),e===3&&this.speak("人！",1.3,1.1)}playPressDown(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;if(this.noiseBuf){const n=e.createBufferSource();n.buffer=this.noiseBuf;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(260,t+.09);const r=e.createGain();r.gain.setValueAtTime(.065,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.1),n.connect(i).connect(r).connect(e.destination),n.start(t),n.stop(t+.11)}this.vibrate(10)}playRelease(){if(!this.enabled)return;const e=this.ctx;if(!e||e.state!=="running")return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(220,t+.04),i.gain.setValueAtTime(.045,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.05),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.055)}playHoldTick(e){if(!this.enabled)return;const t=performance.now();if(t-this.lastTickAt<85)return;this.lastTickAt=t;const n=this.ctx;if(!n||n.state!=="running")return;const i=n.currentTime,r=n.createOscillator(),a=n.createGain();r.type="triangle";const o=260+Math.min(280,e*4.2);r.frequency.setValueAtTime(o,i),r.frequency.exponentialRampToValueAtTime(o*.72,i+.03),a.gain.setValueAtTime(.022,i),a.gain.exponentialRampToValueAtTime(6e-4,i+.035),r.connect(a).connect(n.destination),r.start(i),r.stop(i+.04)}playEnterZone(e){if(!this.enabled)return;const t=this.ctx;if(!t||t.state!=="running")return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine";const a=e?1318.5:1046.5;i.frequency.setValueAtTime(a,n),r.gain.setValueAtTime(.055,n),r.gain.exponentialRampToValueAtTime(6e-4,n+.22),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.24),this.vibrate(12)}playClink(e){if(!this.enabled)return;this.unlock();const t=this.ctx;if(!t)return;const n=t.currentTime,i=e?1560:1380;if([1,2.76,5.4].forEach((a,o)=>{const l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(i*a,n),c.gain.setValueAtTime(.14/(o+1),n),c.gain.exponentialRampToValueAtTime(6e-4,n+(e?.85:.52)/(o*.5+1)),l.connect(c).connect(t.destination),l.start(n),l.stop(n+.92)}),this.noiseBuf){const a=t.createBufferSource();a.buffer=this.noiseBuf;const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=3200;const l=t.createGain();l.gain.setValueAtTime(.14,n),l.gain.exponentialRampToValueAtTime(8e-4,n+.025),a.connect(o).connect(l).connect(t.destination),a.start(n),a.stop(n+.03)}e&&([523.25,659.25,783.99,1046.5,1318.5].forEach((a,o)=>{window.setTimeout(()=>this.pluckGuzheng(a,.065,.75),40+o*50)}),this.speak("绝妙！",1.25,1.15)),this.vibrate(e?[22,20,38]:22)}playPromote(){if(!this.enabled)return;this.unlock(),[523.25,659.25,783.99,1046.5].forEach((t,n)=>{window.setTimeout(()=>this.pluckGuzheng(t,.075,.8),n*65)})}playFailHigh(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;if([164,219,287,369].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type=i===0?"sawtooth":"square",r.frequency.setValueAtTime(n*1.04,t),r.frequency.exponentialRampToValueAtTime(n*.86,t+.75),a.gain.setValueAtTime(.065/(i*.4+1),t),a.gain.exponentialRampToValueAtTime(8e-4,t+.78),r.connect(a).connect(e.destination),r.start(t),r.stop(t+.82)}),this.noiseBuf){const n=e.createBufferSource();n.buffer=this.noiseBuf;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=650;const r=e.createGain();r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.38),n.connect(i).connect(r).connect(e.destination),n.start(t),n.stop(t+.4)}this.speak("大不敬！",1.05,.72),this.vibrate([85,35,130])}playFailLow(){if(!this.enabled)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(135,t+.52),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.55),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.58),this.speak("落空啦！",1.15,1.05),this.vibrate([55,45,95])}playPardon(){this.enabled&&(this.unlock(),[440,587.33,880,1174.66].forEach((e,t)=>{window.setTimeout(()=>this.pluckGuzheng(e,.1,1.15),t*85)}),this.speak("免罪金牌！",1.1,1),this.vibrate([40,30,40,30,70]))}playFeint(){if(!this.enabled)return;const e=this.ctx;if(!e||e.state!=="running")return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(700,t+.12),i.gain.setValueAtTime(.075,t),i.gain.exponentialRampToValueAtTime(8e-4,t+.16),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.18)}}const es=[{id:"first_toast",stamp:"初饮",name:"初入官场",desc:"完成首次敬酒碰杯",rarity:"common"},{id:"under_table",stamp:"钻桌",name:"桌底寻鞋",desc:"下潜至八仙桌底（40cm+）",rarity:"common"},{id:"rookie_freeze",stamp:"呆若",name:"愣头青",desc:"一动不动输给从九品巡检",rarity:"common"},{id:"high_miss",stamp:"失仪",name:"案上失仪",desc:"因「大不敬」惨遭散席",rarity:"common"},{id:"low_miss",stamp:"扑空",name:"捞月落空",desc:"压太低挥空导致散席",rarity:"common"},{id:"perfect_3",stamp:"巧手",name:"丹书铁券",desc:"攒满 3 次绝妙获得免罪金牌",rarity:"rare"},{id:"pardon_used",stamp:"免死",name:"逢凶化吉",desc:"触发免罪金牌逃过散席",rarity:"rare"},{id:"inspector_win",stamp:"钦差",name:"钦差赏识",desc:"成功接住「钦差巡宴」连升两级",rarity:"rare"},{id:"emperor_disguise",stamp:"识驾",name:"识破圣驾",desc:"在「微服私访」中稳稳接杯",rarity:"rare"},{id:"cellar_reach",stamp:"地窖",name:"地窖酒仙",desc:"深度突破 120cm 进入酒楼地窖",rarity:"rare"},{id:"beat_emperor",stamp:"伴君",name:"午门幸存者",desc:"与「至尊·圣上」碰杯成功",rarity:"epic"},{id:"underworld_reach",stamp:"九幽",name:"阎王座上宾",desc:"喝穿 650cm 抵达九幽阎王殿",rarity:"epic"}],Ao="guan_kanpai_achievements_v1";function yl(){try{const s=localStorage.getItem(Ao);if(!s)return new Set;const e=JSON.parse(s);return Array.isArray(e)?new Set(e):new Set}catch{return new Set}}function bl(s){try{localStorage.setItem(Ao,JSON.stringify([...s]))}catch{}}const Pi=[{id:"table",name:"宴桌之上",minCm:0,maxCm:40,endTitle:"【案上失仪者】",bgTop:"#2d160e",bgMid:"#452214",bgBot:"#29130b",accent:"#f0b94b",lanternColor:"#e84a27",desc:"红木八仙桌，灯笼暖酒香"},{id:"under_table",name:"八仙桌底",minCm:40,maxCm:120,endTitle:"【桌底潜行客】",bgTop:"#20100a",bgMid:"#301a11",bgBot:"#1b0d08",accent:"#d99a3e",lanternColor:"#c93c22",desc:"穿过雕花桌板，脚边官靴林立"},{id:"cellar",name:"酒楼地窖",minCm:120,maxCm:240,endTitle:"【地窖偷香仙】",bgTop:"#1c1816",bgMid:"#2e2621",bgBot:"#171210",accent:"#c97e42",lanternColor:"#d97625",desc:"红布泥封女儿红，满屋陈酿香"},{id:"sewer",name:"地下暗渠",minCm:240,maxCm:400,endTitle:"【暗渠摸鱼臣】",bgTop:"#121d21",bgMid:"#1c2f36",bgBot:"#0d1518",accent:"#5ca9b8",lanternColor:"#d98836",desc:"青石砖拱火把摇曳，暗流潺潺"},{id:"tomb",name:"秦陵地宫",minCm:400,maxCm:650,endTitle:"【喝穿地宫之臣】",bgTop:"#1c1914",bgMid:"#2d2820",bgBot:"#14120e",accent:"#b89f68",lanternColor:"#56c496",desc:"长明幽灯照陶俑，古陵敬千杯"},{id:"underworld",name:"九幽阎王殿",minCm:650,maxCm:99999,endTitle:"【九幽敬酒第一人】",bgTop:"#1a0c12",bgMid:"#2d111a",bgBot:"#10060a",accent:"#f05c6e",lanternColor:"#ff3b5c",desc:"一路喝穿地府，阎王也要让半分"}];function Li(s){for(let e=Pi.length-1;e>=0;e--)if(s>=Pi[e].minCm)return Pi[e];return Pi[0]}const Qn=[{id:1,grade:"从九品",title:"巡检",fullTitle:"从九品·巡检",sleeveMain:"#527366",sleeveDark:"#31473e",sleeveTrim:"#8ea89c",sleeveAccent:"#b8ccc2",vessel:"clay",reactionDelay:.55,pressSpeed:19,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["同僚客气，先请！","卑职新来，请多关照"],linesYield:["哎呀使不得！","岂敢高过兄台"],linesFeint:["再来半分！"],linesWin:["痛快！好酒量！","兄台好礼数"],linesLoseHigh:["咦？兄台这是何意","杯子压太高啦"],linesLoseLow:["哎哟扑了个空！","兄台手滑太猛啦"]},{id:2,grade:"正九品",title:"主簿",fullTitle:"正九品·主簿",sleeveMain:"#467a5c",sleeveDark:"#274a36",sleeveTrim:"#8ac09e",sleeveAccent:"#c4e0cd",vessel:"clay",reactionDelay:.52,pressSpeed:21,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["记账的也懂礼数","慢点压，莫急"],linesYield:["使不得使不得！","账房不能居上"],linesFeint:["还差一点！"],linesWin:["记上一笔佳话！","不错不错"],linesLoseHigh:["这杯我记账上了","比我还高？"],linesLoseLow:["这都钻哪去了？","够不着呀！"]},{id:3,grade:"从八品",title:"县丞",fullTitle:"从八品·县丞",sleeveMain:"#367565",sleeveDark:"#1c473c",sleeveTrim:"#79bdac",sleeveAccent:"#bde3d9",vessel:"clay",reactionDelay:.49,pressSpeed:23,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["县衙薄酒，将就喝","看准了再压"],linesYield:["贤弟过谦了！","让我再低一寸"],linesFeint:["再压一点点！"],linesWin:["果然是个人才！","清爽！"],linesLoseHigh:["连县丞都敢压？","礼数欠佳啊"],linesLoseLow:["桌底下有银子？","空了空了！"]},{id:4,grade:"正八品",title:"教谕",fullTitle:"正八品·教谕",sleeveMain:"#2d6a56",sleeveDark:"#173e31",sleeveTrim:"#6fb39a",sleeveAccent:"#e2c57e",vessel:"celadon",reactionDelay:.47,pressSpeed:25,feintChance:0,fakeHumbleChance:0,wobbleAmp:0,tempo:"slow",linesIdle:["酒席亦讲孔孟礼","莫慌，稳住气息"],linesYield:["斯文人哪敢居上","你低我也低"],linesFeint:["且慢，礼未至！"],linesWin:["深得礼仪三昧！","可造之材"],linesLoseHigh:["有辱斯文啊！","尊卑有序懂否"],linesLoseLow:["过犹不及也！","太过谦卑反失态"]},{id:5,grade:"从七品",title:"经历",fullTitle:"从七品·经历",sleeveMain:"#336b7a",sleeveDark:"#1b3e47",sleeveTrim:"#80b5c4",sleeveAccent:"#d9c68a",vessel:"celadon",reactionDelay:.44,pressSpeed:27,feintChance:.08,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["公事繁多，痛饮一杯","今日不醉不归"],linesYield:["哎哟，别让啦","本官不能输阵"],linesFeint:["嘿，没完呢！"],linesWin:["够意思！干了！","好身手！"],linesLoseHigh:["胆子见长嘛","竟然高过我？"],linesLoseLow:["捞月亮去了？","挥空啦！"]},{id:6,grade:"正七品",title:"知县",fullTitle:"正七品·知县",sleeveMain:"#2d5c88",sleeveDark:"#163552",sleeveTrim:"#8fb9e0",sleeveAccent:"#e8c468",vessel:"porcelain",reactionDelay:.42,pressSpeed:29,feintChance:.14,fakeHumbleChance:0,wobbleAmp:0,tempo:"normal",linesIdle:["今夜无礼讲，放开喝","贤弟请吧"],linesYield:["使不得，贤弟过谦","岂敢岂敢！"],linesFeint:["且慢，再低半分！"],linesWin:["哦？颇懂门道嘛","来年考评加分！"],linesLoseHigh:["好大的胆子！","竟敢高过父母官？"],linesLoseLow:["人呢？钻桌底了？","这也太低了些"]},{id:7,grade:"从六品",title:"通判",fullTitle:"从六品·通判",sleeveMain:"#31548a",sleeveDark:"#192e4f",sleeveTrim:"#9ab4db",sleeveAccent:"#e8c876",vessel:"porcelain",reactionDelay:.39,pressSpeed:31,feintChance:.18,fakeHumbleChance:.1,wobbleAmp:0,tempo:"fast",linesIdle:["速战速决，本官赶差","跟上我的节拍"],linesYield:["慢着慢着！","这杯我必须低"],linesFeint:["虚晃一枪，看招！"],linesWin:["干脆利落！","不错，跟得紧"],linesLoseHigh:["连我这关都过不了","没看准呢"],linesLoseLow:["慌什么？过头了！","白白洒了好酒"]},{id:8,grade:"正六品",title:"主事",fullTitle:"正六品·主事",sleeveMain:"#334685",sleeveDark:"#1a264d",sleeveTrim:"#a8b8e6",sleeveAccent:"#f0ce6e",vessel:"porcelain",reactionDelay:.37,pressSpeed:33,feintChance:.22,fakeHumbleChance:.14,wobbleAmp:.45,tempo:"normal",linesIdle:["京官酒局，讲究火候","手稍微有点晃…"],linesYield:["不敢当不敢当","还是我低些"],linesFeint:["以为停了？嘿！"],linesWin:["京城混得开啊","有两下子！"],linesLoseHigh:["规矩忘了不成？","来年述职再聊"],linesLoseLow:["怎么趴地上去了","扑空可不好看"]},{id:9,grade:"从五品",title:"同知",fullTitle:"从五品·同知",sleeveMain:"#9c363e",sleeveDark:"#591b20",sleeveTrim:"#e09fa4",sleeveAccent:"#f0cc6c",vessel:"jade",reactionDelay:.34,pressSpeed:35,feintChance:.26,fakeHumbleChance:.18,wobbleAmp:.55,tempo:"normal",linesIdle:["绯袍饮酒，步步惊心","切莫急躁"],linesYield:["好说好说！","再让一分！"],linesFeint:["老夫再低三寸！"],linesWin:["确实稳重！","好一个后生！"],linesLoseHigh:["放肆！高过五品？","好不晓事！"],linesLoseLow:["太低反显谄媚了","够不到啦！"]},{id:10,grade:"正五品",title:"郎中",fullTitle:"正五品·郎中",sleeveMain:"#a62d36",sleeveDark:"#61161b",sleeveTrim:"#e3b286",sleeveAccent:"#f5d06a",vessel:"jade",reactionDelay:.32,pressSpeed:37,feintChance:.3,fakeHumbleChance:.22,wobbleAmp:.65,tempo:"slow",linesIdle:["急什么…慢慢喝…","看你沉得住气否"],linesYield:["岂敢受你此礼","老夫还撑得住"],linesFeint:["且慢，还没到底！"],linesWin:["心性极佳！","配得上这杯羊脂玉"],linesLoseHigh:["哼，到底还是嫩了","高半分也是失礼"],linesLoseLow:["一惊一乍，扑空了","白瞎这壶女儿红"]},{id:11,grade:"从四品",title:"知府",fullTitle:"从四品·知府",sleeveMain:"#b82d26",sleeveDark:"#6b1612",sleeveTrim:"#d8dce3",sleeveAccent:"#f5cc64",vessel:"bronze",reactionDelay:.29,pressSpeed:39,feintChance:.34,fakeHumbleChance:.26,wobbleAmp:.72,tempo:"fast",linesIdle:["一府之长，雷厉风行","手速可得跟上！"],linesYield:["哇，这小子厉害","本府绝不输面子"],linesFeint:["看好了，再降！"],linesWin:["不愧是栋梁之才！","好酒！"],linesLoseHigh:["目无尊长！","本府记下你了！"],linesLoseLow:["吓得杯子掉了？","差得远呢！"]},{id:12,grade:"正四品",title:"少卿",fullTitle:"正四品·少卿",sleeveMain:"#bf2620",sleeveDark:"#6e120e",sleeveTrim:"#f2c864",sleeveAccent:"#ffe294",vessel:"bronze",reactionDelay:.27,pressSpeed:41,feintChance:.36,fakeHumbleChance:.28,wobbleAmp:.8,tempo:"normal",linesIdle:["朝堂酒席，如履薄冰","屏息凝神吧"],linesYield:["绝妙的压杯！","老夫也拼了"],linesFeint:["嘿嘿，没猜到吧！"],linesWin:["妙哉妙哉！","好一手分寸！"],linesLoseHigh:["公堂之上见分晓","敢压少卿一头？"],linesLoseLow:["过低则失体统","扑了个大空！"]},{id:13,grade:"从三品",title:"盐运使",fullTitle:"从三品·盐运使",sleeveMain:"#633380",sleeveDark:"#361947",sleeveTrim:"#d8dbe6",sleeveAccent:"#f2cd6d",vessel:"enamel",reactionDelay:.24,pressSpeed:43,feintChance:.4,fakeHumbleChance:.3,wobbleAmp:.88,tempo:"slow",linesIdle:["银子多，规矩更多","喝这杯得看准时机"],linesYield:["哎呦好险好险","看我再压三分"],linesFeint:["盐商都不敢这么押！"],linesWin:["这手艺值万两银子","痛快痛快！"],linesLoseHigh:["你这是砸场子呢？","礼数不到位啊"],linesLoseLow:["想捞盐引去了？","挥空咯！"]},{id:14,grade:"正三品",title:"侍郎",fullTitle:"正三品·侍郎",sleeveMain:"#5a247a",sleeveDark:"#2f1042",sleeveTrim:"#f2c864",sleeveAccent:"#ffe28f",vessel:"enamel",reactionDelay:.22,pressSpeed:45,feintChance:.42,fakeHumbleChance:.32,wobbleAmp:.92,tempo:"fast",linesIdle:["紫袍玉带，不容差池","跟紧本侍郎！"],linesYield:["真能熬啊你","岂能教你占先！"],linesFeint:["还差最后一下！"],linesWin:["不错，荐你入阁！","好定力！"],linesLoseHigh:["侍郎面前岂容僭越","明日递折子吧"],linesLoseLow:["手抖过头了！","失仪失仪！"]},{id:15,grade:"从二品",title:"巡抚",fullTitle:"从二品·巡抚",sleeveMain:"#8f1d32",sleeveDark:"#4f0c18",sleeveTrim:"#f5cc64",sleeveAccent:"#ffe399",vessel:"jade",reactionDelay:.2,pressSpeed:47,feintChance:.44,fakeHumbleChance:.34,wobbleAmp:.96,tempo:"fast",linesIdle:["封疆大吏，杀伐果断","快跟上！"],linesYield:["好胆色！","看谁压得更低！"],linesFeint:["军中突袭，看杯！"],linesWin:["虎父无犬子！","佩服佩服！"],linesLoseHigh:["敢在我辖区撒野？","拖出去醒酒！"],linesLoseLow:["杯子挖地道去了？","空了！"]},{id:16,grade:"正二品",title:"尚书",fullTitle:"正二品·尚书",sleeveMain:"#7d1424",sleeveDark:"#420811",sleeveTrim:"#ffcf5c",sleeveAccent:"#fff0ad",vessel:"enamel",reactionDelay:.18,pressSpeed:49,feintChance:.46,fakeHumbleChance:.36,wobbleAmp:1,tempo:"slow",linesIdle:["老夫阅人无数…","别以为稳了…"],linesYield:["小狐狸挺难缠！","绝妙！我也压！"],linesFeint:["岂敢岂敢，再低！"],linesWin:["堪当大任！","老夫服气！"],linesLoseHigh:["还嫩了三十年！","无礼至极！"],linesLoseLow:["太急躁了年轻人","扑空丢人现眼！"]},{id:17,grade:"从一品",title:"少师",fullTitle:"从一品·少师",sleeveMain:"#2e2b3d",sleeveDark:"#161421",sleeveTrim:"#f5c85b",sleeveAccent:"#ffe8a3",vessel:"dragon",reactionDelay:.17,pressSpeed:51,feintChance:.48,fakeHumbleChance:.38,wobbleAmp:1.05,tempo:"normal",linesIdle:["两朝元老，微醺而已","试你几分深浅"],linesYield:["居然逼退老夫","再来再来！"],linesFeint:["老夫还能再弯腰！"],linesWin:["国之柱石也！","精妙绝伦！"],linesLoseHigh:["荒唐！欺师灭祖？","罚俸三年！"],linesLoseLow:["礼过则谄啊！","够不到咯！"]},{id:18,grade:"正一品",title:"宰相",fullTitle:"正一品·宰相",sleeveMain:"#1e2130",sleeveDark:"#0d0f18",sleeveTrim:"#ffd159",sleeveAccent:"#fff2b3",vessel:"dragon",reactionDelay:.16,pressSpeed:53,feintChance:.5,fakeHumbleChance:.4,wobbleAmp:1.1,tempo:"slow",linesIdle:["一人之下，万人之上","这一杯关乎前程"],linesYield:["果然是个老狐狸","好！陪你到底！"],linesFeint:["且慢，相府再让！"],linesWin:["后生可畏，荐于圣上","绝世酒才！"],linesLoseHigh:["你这乌纱不想要了？","好个大胆狂徒！"],linesLoseLow:["相爷都够不着你！","钻桌底算怎么回事"]},{id:19,grade:"至尊",title:"圣上",fullTitle:"至尊·圣上",sleeveMain:"#d9a416",sleeveDark:"#8a6006",sleeveTrim:"#fff2a6",sleeveAccent:"#c4241f",vessel:"dragon",reactionDelay:.15,pressSpeed:56,feintChance:.52,fakeHumbleChance:.42,wobbleAmp:1.1,tempo:"fast",linesIdle:["伴君如伴虎，敬朕吧","莫让朕失望！"],linesYield:["爱卿好胆识！","朕竟被逼低了？"],linesFeint:["朕赐你个惊喜！"],linesWin:["平身！封赏！","天下第一酒臣！"],linesLoseHigh:["大胆！推出午门！","竟敢高过天子！"],linesLoseLow:["护驾！爱卿钻地了？","滑稽！退下吧！"]}],ys=[{grade:"太上",title:"太上皇",fullTitle:"太上·太上皇",sleeveMain:"#c98818",sleeveDark:"#754906",sleeveTrim:"#fff0ad",sleeveAccent:"#a81f24",vessel:"dragon",reactionDelay:.145,pressSpeed:58,feintChance:.54,fakeHumbleChance:.42,wobbleAmp:1.12,tempo:"slow",linesIdle:["朕退位了，酒可没退","陪老头子喝到地老"],linesYield:["好小子真能压","不服老！再低！"],linesFeint:["哎哟闪着腰还要压！"],linesWin:["比当今那小子强！","痛快！"],linesLoseHigh:["连太上皇都敢欺？","打入冷宫喝白水！"],linesLoseLow:["都挖进龙脉了！","挥空啦！"]},{grade:"仙界",title:"凌霄玉帝",fullTitle:"仙界·凌霄玉帝",sleeveMain:"#e0b83a",sleeveDark:"#876912",sleeveTrim:"#ffffff",sleeveAccent:"#69b8ff",vessel:"dragon",reactionDelay:.14,pressSpeed:60,feintChance:.56,fakeHumbleChance:.44,wobbleAmp:1.15,tempo:"fast",linesIdle:["喝穿九幽，惊动凌霄","接朕一杯琼浆"],linesYield:["天庭都得敬你三分","再降三丈！"],linesFeint:["瑶池法术，再低！"],linesWin:["封你为敬酒真君！","仙酿管够！"],linesLoseHigh:["天条不容僭越！","罚你下凡醒酒！"],linesLoseLow:["掉回人间去了！","空也！"]},{grade:"酒仙",title:"混沌酒仙",fullTitle:"无尽·混沌酒仙",sleeveMain:"#6952ad",sleeveDark:"#362666",sleeveTrim:"#ffe078",sleeveAccent:"#7ce5ff",vessel:"dragon",reactionDelay:.14,pressSpeed:62,feintChance:.58,fakeHumbleChance:.45,wobbleAmp:1.18,tempo:"normal",linesIdle:["古来圣贤皆寂寞","惟有低杯留其名！"],linesYield:["逢敌手矣！哈哈！","乾坤都跟着压低！"],linesFeint:["醉里乾坤，突降！"],linesWin:["千杯不醉万丈深！","绝代酒神！"],linesLoseHigh:["道心未稳啊","杯高一寸差千里"],linesLoseLow:["压穿混沌了！","哈哈哈扑空啦！"]}],xa=Qn[18];function on(s){if(s<=Qn.length)return Qn[Math.max(0,s-1)];const e=(s-Qn.length-1)%ys.length,t=ys[e],n=Math.floor((s-Qn.length-1)/ys.length)+1;return{...t,id:s,fullTitle:n>1?`${t.grade}·${t.title}${n}重`:t.fullTitle}}const Ma=[{minWins:0,grade:"白身",title:"秀才",sleeveMain:"#62857a",sleeveDark:"#3b544c",sleeveTrim:"#cbd6d0",vessel:"clay"},{minWins:2,grade:"九品",title:"巡检",sleeveMain:"#3d825f",sleeveDark:"#204d36",sleeveTrim:"#9fd4b6",vessel:"celadon"},{minWins:5,grade:"七品",title:"知县",sleeveMain:"#306d8f",sleeveDark:"#193f54",sleeveTrim:"#98cceb",vessel:"porcelain"},{minWins:9,grade:"五品",title:"郎中",sleeveMain:"#a6333c",sleeveDark:"#5e181e",sleeveTrim:"#f0b6ba",vessel:"jade"},{minWins:13,grade:"三品",title:"侍郎",sleeveMain:"#6b3291",sleeveDark:"#391752",sleeveTrim:"#f5ce6b",vessel:"enamel"},{minWins:17,grade:"一品",title:"重臣",sleeveMain:"#24293d",sleeveDark:"#111420",sleeveTrim:"#ffd866",vessel:"dragon"}];function Sa(s){let e=Ma[0];for(const t of Ma)s>=t.minWins&&(e=t);return e}class bs{constructor(e){N(this,"state");e?this.state=Tl(e):this.state=(Date.now()^Math.floor(Math.random()*4294967295))>>>0}next(){this.state=this.state+1831565813>>>0;let e=Math.imul(this.state^this.state>>>15,1|this.state);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}pick(e){return e[Math.floor(this.next()*e.length)%e.length]}}function Tl(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Co(){const s=new Date,e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),n=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${n}`}function ya(){try{const e=new URLSearchParams(window.location.search).get("seed");if(e&&e.trim().length>0&&e.length<=32)return e.trim()}catch{}return Co()}const ba="guan_kanpai_best_career_v1",Ta="guan_kanpai_best_daily_v1_",Ea=["先压一压气势…","莫拘束，来，试试","这杯我先低半分","急什么，喝着聊","且看你沉得住否"],El=["来了！准备敬杯！","满饮此杯，请！","好！接稳了！"];class wl{constructor(e,t){N(this,"sound");N(this,"cb");N(this,"mode","career");N(this,"theme","ink");N(this,"phase","title");N(this,"time",0);N(this,"phaseTimer",0);N(this,"round",1);N(this,"wins",0);N(this,"maxRank",on(1));N(this,"dailySeed",ya());N(this,"rng",new bs);N(this,"cachedCareerBest",0);N(this,"cachedDailyBest",0);N(this,"cameraDepthCm",1);N(this,"cameraVel",0);N(this,"playerDepthCm",1);N(this,"playerVisualBounceCm",0);N(this,"playerBounceVel",0);N(this,"bossDepthCm",1);N(this,"bossVel",0);N(this,"bossWobbleCm",0);N(this,"toleranceCm",10.5);N(this,"bossEnterProgress",1);N(this,"bossExitProgress",0);N(this,"pressSpeedNorm",0);N(this,"pressX",.5);N(this,"pressY",.72);N(this,"pressRipple",0);N(this,"clinkRing",0);N(this,"prevInZone",!1);N(this,"prevInPerfect",!1);N(this,"hasEverMoved",!1);N(this,"lastZoneId","table");N(this,"isHoldingP1",!1);N(this,"isHoldingP2",!1);N(this,"holdTimeP1",0);N(this,"holdTimeP2",0);N(this,"dragActiveTimer",0);N(this,"movedThisRoundP1",!1);N(this,"playerTilt",0);N(this,"bossTilt",0);N(this,"liquidSloshPlayer",0);N(this,"liquidSloshBoss",0);N(this,"shakeIntensity",0);N(this,"flashAlpha",0);N(this,"flashColor","#ffe680");N(this,"particles",[]);N(this,"bossRank",on(1));N(this,"visualBossRank",on(1));N(this,"eventKind","none");N(this,"eventRevealed",!1);N(this,"bossSpeech","同僚客气，先请！");N(this,"chantText","");N(this,"chantPulse",0);N(this,"bossBelowTimer",0);N(this,"bossTargetDepth",1);N(this,"bossYieldCooldown",0);N(this,"chant1PushDone",!1);N(this,"chant2PushDone",!1);N(this,"bossFakeHumbleActive",!1);N(this,"bossFeintPlanned",!1);N(this,"bossFeintDone",!1);N(this,"bossFeintTimer",0);N(this,"teasePullTimer",0);N(this,"teasePullsLeft",0);N(this,"chantDuration1",.85);N(this,"chantDuration2",.85);N(this,"chantDuration3",.62);N(this,"bossWobblePhase",0);N(this,"judgeGrade",null);N(this,"lastDiffCm",0);N(this,"pardonCharge",0);N(this,"hasPardon",!1);N(this,"pardonFlash",0);N(this,"duelP1Wins",0);N(this,"duelP2Wins",0);N(this,"duelBestOf",3);N(this,"duelToleranceCm",12);N(this,"duelMessage","");N(this,"unlocked",yl());N(this,"sessionNewUnlocked",[]);this.sound=e,this.cb=t,this.reloadBestCaches()}reloadBestCaches(){try{const e=Number(localStorage.getItem(ba)||"0");this.cachedCareerBest=Number.isFinite(e)?e:0;const t=Number(localStorage.getItem(`${Ta}${this.dailySeed}`)||"0");this.cachedDailyBest=Number.isFinite(t)?t:0}catch{this.cachedCareerBest=0,this.cachedDailyBest=0}}setTheme(e){this.theme=e,this.cb.onStateChange(this.getRenderState())}getTheme(){return this.theme}getMode(){return this.mode}getPhase(){return this.phase}getDailySeed(){return this.dailySeed}getBestDepth(e="career"){return e==="daily"?this.cachedDailyBest:this.cachedCareerBest}getLobbyBestRank(){const e=Math.min(18,Math.floor(this.cachedCareerBest/18));return Sa(e)}saveBestDepth(e,t){const n=this.getBestDepth(e),i=Math.round(t*10)/10;if(i>n){e==="daily"?this.cachedDailyBest=i:this.cachedCareerBest=i;try{const r=e==="daily"?`${Ta}${this.dailySeed}`:ba;localStorage.setItem(r,String(i))}catch{}return!0}return!1}getUnlockedIds(){return new Set(this.unlocked)}unlock(e){if(this.unlocked.has(e))return;const t=es.find(n=>n.id===e);t&&(this.unlocked.add(e),this.sessionNewUnlocked.push(t),bl(this.unlocked))}startGame(e){this.sound.unlock(),this.sound.playClick(),this.mode=e,e==="daily"?(this.dailySeed=ya()||Co(),this.reloadBestCaches(),this.rng=new bs(`daily:${this.dailySeed}`)):this.rng=new bs,this.round=1,this.wins=0,this.cameraDepthCm=1,this.cameraVel=0,this.playerDepthCm=1,this.playerVisualBounceCm=0,this.playerBounceVel=0,this.bossDepthCm=1,this.bossVel=0,this.bossWobbleCm=0,this.toleranceCm=10.5,this.pardonCharge=0,this.hasPardon=!1,this.pardonFlash=0,this.duelP1Wins=0,this.duelP2Wins=0,this.duelToleranceCm=12,this.duelMessage="",this.sessionNewUnlocked=[],this.particles=[],this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.pressSpeedNorm=0,this.pressRipple=0,this.clinkRing=0,this.hasEverMoved=!1,this.maxRank=on(1),this.bossExitProgress=0,this.setupRound(!0),this.cb.onStateChange(this.getRenderState())}returnToTitle(){this.phase="title",this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.pressSpeedNorm=0,this.chantText="",this.playerDepthCm=1,this.bossDepthCm=1,this.cameraDepthCm=1,this.bossVel=0,this.cameraVel=0,this.bossWobbleCm=0,this.bossEnterProgress=1,this.bossExitProgress=0,this.bossRank=on(6),this.visualBossRank=this.bossRank,this.eventKind="none",this.eventRevealed=!1,this.bossSpeech="使不得，贤弟过谦了",this.judgeGrade=null,this.toleranceCm=9.3,this.lastZoneId="table",this.sound.setSceneZone("table"),this.cb.onStateChange(this.getRenderState())}setPointerPos(e,t){this.pressX=Math.max(.05,Math.min(.95,e)),this.pressY=Math.max(.05,Math.min(.95,t))}setHoldingP1(e){if(this.phase==="title"||this.phase==="gameover"||this.phase==="duel_over"){this.isHoldingP1=!1,this.holdTimeP1=0;return}e?(this.sound.unlock(),this.isHoldingP1||(this.isHoldingP1=!0,this.holdTimeP1=0,this.pressRipple=.01,this.sound.playPressDown())):(this.isHoldingP1&&(this.liquidSloshPlayer+=.65,this.playerBounceVel=-12,this.sound.playRelease()),this.isHoldingP1=!1,this.holdTimeP1=0)}applyDragDelta(e,t){if(e<=0||t<=1||this.phase!=="ready"&&this.phase!=="tease"&&this.phase!=="cue"&&this.phase!=="chant1"&&this.phase!=="chant2"&&this.phase!=="chant3")return;const n=Math.min(1.6,e/t*20);this.playerDepthCm+=n,this.dragActiveTimer=.095,this.pressSpeedNorm=Math.min(1,n/1.1),this.movedThisRoundP1=!0,this.hasEverMoved=!0,this.liquidSloshPlayer=Math.min(1.3,this.liquidSloshPlayer+n*.22)}setHoldingP2(e){this.mode==="duel"&&(e?(this.sound.unlock(),this.isHoldingP2||(this.isHoldingP2=!0,this.holdTimeP2=0,this.sound.playPressDown())):(this.isHoldingP2&&(this.liquidSloshBoss+=.65,this.sound.playRelease()),this.isHoldingP2=!1,this.holdTimeP2=0))}setupRound(e=!1){if(this.phase="ready",this.phaseTimer=this.mode==="duel"?.65:e?.78:.54,this.chantText="",this.chantPulse=0,this.judgeGrade=null,this.movedThisRoundP1=!1,this.bossBelowTimer=0,this.bossYieldCooldown=0,this.chant1PushDone=!1,this.chant2PushDone=!1,this.bossFeintDone=!1,this.bossFeintTimer=0,this.eventKind="none",this.eventRevealed=!1,this.pardonFlash=0,this.prevInZone=!1,this.prevInPerfect=!1,this.bossVel=0,this.bossEnterProgress=0,this.bossExitProgress=0,this.mode==="duel"){const o=Math.max(this.playerDepthCm,this.bossDepthCm);this.playerDepthCm=o,this.bossDepthCm=o,this.bossTargetDepth=o,this.bossWobbleCm=0,this.duelToleranceCm=Math.max(6,12-(this.round-1)*1.4),this.toleranceCm=this.duelToleranceCm,this.bossRank=on(6),this.visualBossRank=this.bossRank,this.bossSpeech="双方就位，待起杯！",this.chantDuration1=this.rng.range(.76,.92),this.chantDuration2=this.rng.range(.78,.98),this.chantDuration3=.62;return}const t=Math.max(1,this.playerDepthCm);this.bossDepthCm=Math.max(1,t-(e?0:.9)),this.bossTargetDepth=Math.max(1,t-.1),this.bossWobbleCm=0,this.bossRank=on(this.round),this.visualBossRank=this.bossRank,this.bossRank.id>this.maxRank.id&&(this.maxRank=this.bossRank);let n=Math.max(5.2,10.5-this.wins*.3);if(this.round>=3&&this.round<=15){const o=this.rng.next();this.round<=12&&o<.085?(this.eventKind="emperor_disguise",this.visualBossRank=on(1),this.bossRank=xa,this.bossSpeech="卑职只是个小巡检…请！"):o<.19&&(this.eventKind="inspector",n=Math.max(4.6,n*.82),this.bossSpeech="钦差巡宴！接稳连升两级！")}this.toleranceCm=Math.round(n*10)/10,this.eventKind==="none"&&(this.bossSpeech=this.rng.pick(this.bossRank.linesIdle)),this.teasePullsLeft=e?1:this.rng.next()<.65?2:1,this.teasePullTimer=this.rng.range(.55,.95);const i=this.bossRank.tempo,r=this.rng.range(.88,1.15),a=this.rng.range(.88,1.16);i==="fast"?(this.chantDuration1=.68*r,this.chantDuration2=.72*a,this.chantDuration3=.56):i==="slow"?(this.chantDuration1=.88*r,this.chantDuration2=1.24*a,this.chantDuration3=.62):(this.chantDuration1=.82*r,this.chantDuration2=.88*a,this.chantDuration3=.6),this.bossFakeHumbleActive=this.rng.next()<this.bossRank.fakeHumbleChance,this.bossFeintPlanned=this.rng.next()<this.bossRank.feintChance,this.bossFeintTimer=this.rng.range(.28,.62)}update(e){const t=Math.min(.05,Math.max(.001,e));this.time+=t,this.dragActiveTimer>0&&(this.dragActiveTimer=Math.max(0,this.dragActiveTimer-t)),this.shakeIntensity=Math.max(0,this.shakeIntensity-t*26),this.flashAlpha=Math.max(0,this.flashAlpha-t*3.4),this.liquidSloshPlayer*=Math.pow(.06,t),this.liquidSloshBoss*=Math.pow(.06,t),this.chantPulse=Math.max(0,this.chantPulse-t*3.6),this.pardonFlash>0&&(this.pardonFlash=Math.max(0,this.pardonFlash-t*.7)),this.clinkRing>0&&(this.clinkRing=Math.max(0,this.clinkRing-t*1.35)),this.isHoldingP1?this.pressRipple=(this.pressRipple+t*1.55)%1:this.pressRipple=Math.max(0,this.pressRipple-t*3.5);const n=-this.playerVisualBounceCm*140-this.playerBounceVel*18;this.playerBounceVel+=n*t,this.playerVisualBounceCm+=this.playerBounceVel*t,this.phase!=="success"&&(this.playerTilt*=Math.pow(.02,t),this.bossTilt*=Math.pow(.02,t)),this.bossEnterProgress<1&&(this.bossEnterProgress=Math.min(1,this.bossEnterProgress+t/.48));for(let r=this.particles.length-1;r>=0;r--){const a=this.particles[r];if(a.life-=t,a.life<=0){this.particles.splice(r,1);continue}a.x+=a.vx*t,a.y+=a.vy*t,(a.kind==="drop"||a.kind==="spark"||a.kind==="gold")&&(a.vy+=1.45*t)}const i=Li(this.playerDepthCm);if(i.id!==this.lastZoneId&&(this.lastZoneId=i.id,this.sound.setSceneZone(i.id)),this.phase==="title"){this.bossWobbleCm=Math.sin(this.time*1.2)*.35,this.playerDepthCm=5.2+Math.sin(this.time*.95)*.9,this.bossDepthCm=1.2+Math.sin(this.time*1.15+.8)*.3,this.cameraDepthCm=2,this.pressSpeedNorm=0,this.cb.onStateChange(this.getRenderState());return}if(this.phase==="success"){this.phaseTimer-=t,this.pressSpeedNorm*=Math.pow(.02,t);const r=Math.max(0,1-this.phaseTimer/1.15),a=Math.sin(Math.min(1,r*2.2)*Math.PI);this.playerTilt=a*.25,this.bossTilt=-a*.22,this.phaseTimer<.28&&(this.bossExitProgress=1-this.phaseTimer/.28),this.phaseTimer<=0&&(this.mode==="duel"?this.duelP1Wins>=2||this.duelP2Wins>=2?this.finishDuel():(this.round++,this.setupRound()):this.setupRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState());return}if(this.phase==="pardon"){this.phaseTimer-=t,this.pressSpeedNorm*=Math.pow(.02,t),this.phaseTimer<=0&&(this.playerDepthCm=this.bossDepthCm+this.toleranceCm*.5,this.round++,this.setupRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState());return}if(this.phase==="gameover"||this.phase==="duel_over"){this.pressSpeedNorm=0,this.cb.onStateChange(this.getRenderState());return}if(this.isHoldingP1&&this.dragActiveTimer<=0){this.holdTimeP1+=t;const r=4.6+Math.min(22,16*Math.pow(this.holdTimeP1,1.25));this.playerDepthCm+=r*t,this.pressSpeedNorm=Math.min(1,r/26),this.movedThisRoundP1=!0,this.hasEverMoved=!0,this.liquidSloshPlayer=Math.min(1.35,this.liquidSloshPlayer+t*2.8),this.sound.playHoldTick(r),this.rng.next()<.24&&this.spawnDrop(.3,.54)}else!this.isHoldingP1&&this.dragActiveTimer<=0&&(this.pressSpeedNorm*=Math.pow(.015,t));if(this.mode==="duel"&&this.isHoldingP2){this.holdTimeP2+=t;const r=4.6+Math.min(22,16*Math.pow(this.holdTimeP2,1.25));this.bossDepthCm+=r*t,this.liquidSloshBoss=Math.min(1.35,this.liquidSloshBoss+t*2.8),this.sound.playHoldTick(r),this.rng.next()<.24&&this.spawnDrop(.7,.54)}if(this.mode!=="duel"){this.updateBossAI(t);const r=this.bossDepthCm+this.bossWobbleCm,a=this.playerDepthCm-r,o=a>.1&&a<=this.toleranceCm,l=o&&a<=Math.min(2.3,this.toleranceCm*.28);o&&!this.prevInZone?this.sound.playEnterZone(l):l&&!this.prevInPerfect&&this.sound.playEnterZone(!0),this.prevInZone=o,this.prevInPerfect=l}this.phaseTimer-=t,this.phaseTimer<=0&&(this.phase==="ready"?(this.phase="tease",this.phaseTimer=this.mode==="duel"?this.rng.range(1.2,2.2):this.round===1?this.rng.range(1.8,2.6):this.rng.range(1.9,3.6),this.chantText="",this.mode!=="duel"&&this.eventKind==="none"&&(this.bossSpeech=this.rng.pick(Ea))):this.phase==="tease"?(this.phase="cue",this.phaseTimer=.36,this.chantText="起杯!",this.chantPulse=.7,this.sound.playCue(),this.mode!=="duel"&&(this.bossSpeech=this.rng.pick(El))):this.phase==="cue"?(this.phase="chant1",this.phaseTimer=this.chantDuration1,this.chantText="敬",this.chantPulse=1,this.sound.playDrum(1)):this.phase==="chant1"?(this.phase="chant2",this.phaseTimer=this.chantDuration2,this.chantText=this.bossRank.tempo==="slow"?"大——":"大",this.chantPulse=1,this.sound.playDrum(2),this.eventKind==="emperor_disguise"&&!this.eventRevealed&&(this.eventRevealed=!0,this.visualBossRank=xa,this.bossSpeech="朕微服私访，岂敢敷衍！",this.flashAlpha=.22,this.flashColor="#ffd84d",this.shakeIntensity=7,this.sound.playFeint(),this.spawnBurst(.66,.52,"#ffd84d",18,"gold")),this.bossFakeHumbleActive&&this.mode!=="duel"&&(this.bossFakeHumbleActive=!1,this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2.2,3.8)),this.bossSpeech="岂敢岂敢，还是老夫低些！",this.sound.playFeint())):this.phase==="chant2"?(this.phase="chant3",this.phaseTimer=this.chantDuration3,this.chantText="人！",this.chantPulse=1.25,this.sound.playDrum(3)):this.phase==="chant3"&&this.evaluateRound()),this.smoothCamera(t),this.cb.onStateChange(this.getRenderState())}updateBossAI(e){const t=this.playerDepthCm>120?Math.max(this.bossRank.wobbleAmp,.55):this.bossRank.wobbleAmp;if(t>0?(this.bossWobblePhase+=e*(2.2+Math.min(1.4,this.round*.08)),this.bossWobbleCm=Math.sin(this.bossWobblePhase)*t):this.bossWobbleCm=0,this.phase==="chant3"&&this.phaseTimer<.34){this.bossVel*=Math.pow(.004,e);return}if(this.bossYieldCooldown>0&&(this.bossYieldCooldown=Math.max(0,this.bossYieldCooldown-e)),this.phase==="tease"&&this.teasePullsLeft>0&&(this.teasePullTimer-=e,this.teasePullTimer<=0)){this.teasePullsLeft--,this.teasePullTimer=this.rng.range(.75,1.35);const a=this.rng.range(2.4,5.8);this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm-1.5))+a,this.bossSpeech=this.rng.pick(Ea)}if(!(this.bossFakeHumbleActive&&(this.phase==="ready"||this.phase==="tease"||this.phase==="cue"||this.phase==="chant1"))){if(this.playerDepthCm-this.bossDepthCm>.55?(this.bossBelowTimer+=e,this.bossYieldCooldown<=0&&this.bossBelowTimer>=this.bossRank.reactionDelay&&(this.bossTargetDepth=Math.max(this.bossTargetDepth,this.playerDepthCm+this.rng.range(1.8,3.5)),this.bossYieldCooldown=Math.max(.22,this.bossRank.reactionDelay*.85),this.bossBelowTimer=0,this.bossSpeech=this.rng.pick(this.bossRank.linesYield))):this.bossBelowTimer=Math.max(0,this.bossBelowTimer-e*.5),this.phase==="chant1"&&!this.chant1PushDone&&this.phaseTimer<this.chantDuration1*.85&&(this.chant1PushDone=!0,this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2.2,4.2)),this.bossSpeech=this.rng.pick(this.bossRank.linesYield)),this.phase==="chant2"&&!this.chant2PushDone&&this.phaseTimer<this.chantDuration2*.65){this.chant2PushDone=!0;const o=this.playerDepthCm-(this.bossDepthCm+this.bossWobbleCm),l=o>-1.2&&o<=this.toleranceCm,c=Math.max(.6,.55+this.bossRank.id*.025);(l||this.rng.next()<c)&&(this.bossTargetDepth=Math.max(this.bossTargetDepth,Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(2,4.4)),this.bossSpeech=this.rng.pick(this.bossRank.linesYield))}this.bossFeintPlanned&&!this.bossFeintDone&&this.phase==="chant2"&&(this.bossFeintTimer-=e,this.bossFeintTimer<=0&&(this.bossFeintDone=!0,this.bossTargetDepth=Math.max(this.bossDepthCm,this.playerDepthCm)+this.rng.range(3.8,6),this.bossSpeech=this.rng.pick(this.bossRank.linesFeint),this.sound.playFeint(),this.shakeIntensity=3.2))}const r=this.bossTargetDepth-this.bossDepthCm;if(Math.abs(r)>.02||Math.abs(this.bossVel)>.04){const a=this.phase==="tease",o=this.bossFeintDone?52:a?16:34,l=this.bossFeintDone?10:a?7.2:8.8,c=r*o-this.bossVel*l;this.bossVel+=c*e;const h=a?13:Math.min(34,this.bossRank.pressSpeed*(this.bossFeintDone?1.05:.82));this.bossVel=Math.max(-h*.35,Math.min(h,this.bossVel)),this.bossDepthCm+=this.bossVel*e,Math.abs(this.bossVel)>1.5&&(this.liquidSloshBoss=Math.min(1.25,this.liquidSloshBoss+e*1.9))}}evaluateRound(){if(this.isHoldingP1=!1,this.isHoldingP2=!1,this.holdTimeP1=0,this.holdTimeP2=0,this.dragActiveTimer=0,this.mode==="duel"){this.evaluateDuelRound();return}const e=this.bossDepthCm+this.bossWobbleCm,t=this.playerDepthCm-e;if(this.lastDiffCm=Math.round(t*10)/10,t>.1&&t<=this.toleranceCm){const h=t<=Math.min(2.3,this.toleranceCm*.28),p=t>=this.toleranceCm*.8;this.judgeGrade=h?"perfect":p?"close":"good",this.wins++,this.sound.playClink(h),this.shakeIntensity=h?7:4,this.flashAlpha=h?.15:.08,this.flashColor="#ffd859",this.clinkRing=1,this.spawnBurst(.5,.52,h?"#ffd84d":"#fff0a6",h?26:16,"gold"),this.unlock("first_toast"),this.playerDepthCm>=40&&this.unlock("under_table"),this.playerDepthCm>=120&&this.unlock("cellar_reach"),this.playerDepthCm>=650&&this.unlock("underworld_reach"),this.bossRank.id===19&&this.eventKind!=="emperor_disguise"&&this.unlock("beat_emperor"),this.eventKind==="emperor_disguise"?(this.unlock("emperor_disguise"),this.playerDepthCm+=25,this.bossSpeech="好胆识！赏深二十五寸！",this.round++):this.eventKind==="inspector"?(this.unlock("inspector_win"),this.round+=2,this.bossSpeech="钦差大悦，破格连升两级！"):(this.round++,this.bossSpeech=this.rng.pick(this.bossRank.linesWin)),h&&!this.hasPardon?(this.pardonCharge++,this.pardonCharge>=3?(this.pardonCharge=0,this.hasPardon=!0,this.unlock("perfect_3"),this.sound.playPromote(),this.chantText="赐免罪金牌!"):this.chantText="绝妙！"):(this.chantText=h?"绝妙！":p?"好险！":"锵！",this.wins%2===0&&this.sound.playPromote()),this.chantPulse=1.35,this.phase="success",this.phaseTimer=1.15;return}const n=t<=.1;if(this.hasPardon){this.hasPardon=!1,this.pardonFlash=1,this.unlock("pardon_used"),this.sound.playPardon(),this.shakeIntensity=7,this.flashAlpha=.2,this.flashColor="#ffd24d",this.clinkRing=1,this.chantText="免罪金牌!",this.chantPulse=1.4,this.bossSpeech="罚酒三杯，下不为例！",this.spawnBurst(.5,.45,"#ffd859",28,"gold"),this.phase="pardon",this.phaseTimer=1.6;return}this.judgeGrade=n?"high":"low",this.chantText=n?"大不敬！":"落空！",this.chantPulse=1.45,this.shakeIntensity=12,this.flashAlpha=.24,this.flashColor=n?"#e0392d":"#5889a8",n?(this.sound.playFailHigh(),this.unlock("high_miss"),this.round===1&&!this.movedThisRoundP1&&this.unlock("rookie_freeze")):(this.sound.playFailLow(),this.unlock("low_miss"));const i=this.rng.pick(n?this.bossRank.linesLoseHigh:this.bossRank.linesLoseLow);this.bossSpeech=i,this.phase="gameover",this.cb.onStateChange(this.getRenderState());const r=this.cb.captureSnapshot(),a=Li(this.playerDepthCm),o=this.saveBestDepth(this.mode,this.playerDepthCm),l=this.getSpecialEndTitle(a.endTitle,n),c={mode:this.mode,depthCm:Math.round(this.playerDepthCm*10)/10,wins:this.wins,maxRank:this.maxRank,zone:a,endTitle:l,reason:n?"high":"low",diffCm:Math.round(Math.abs(t)*10)/10,bossLine:i,isNewBest:o,bestDepthCm:this.getBestDepth(this.mode),dailySeed:this.dailySeed,newlyUnlocked:[...this.sessionNewUnlocked],snapshotUrl:r};window.setTimeout(()=>{this.phase==="gameover"&&this.cb.onEnd(c)},520)}getSpecialEndTitle(e,t){return this.bossRank.id===19&&t?"【推出午门者】":this.round===1&&!this.movedThisRoundP1&&t?"【初席愣头青】":this.playerDepthCm>=40&&this.playerDepthCm<120&&!t?"【桌底寻鞋客】":e}evaluateDuelRound(){const e=this.playerDepthCm-this.bossDepthCm,t=Math.abs(e);this.lastDiffCm=Math.round(t*10)/10,t<.35?(this.judgeGrade="draw",this.chantText="平手!",this.duelMessage="分毫不差，再来一回合！",this.sound.playClink(!1)):t<=this.duelToleranceCm?(e>0?(this.duelP1Wins++,this.judgeGrade="p1win",this.chantText="下席胜!",this.duelMessage=`下席低 ${this.lastDiffCm}cm，礼数绝佳！`):(this.duelP2Wins++,this.judgeGrade="p2win",this.chantText="上席胜!",this.duelMessage=`上席低 ${this.lastDiffCm}cm，压制成功！`),this.clinkRing=1,this.sound.playClink(!0),this.spawnBurst(.5,.5,"#ffd84d",22,"gold")):(e>0?(this.duelP2Wins++,this.judgeGrade="p2win",this.chantText="下席落空!",this.duelMessage=`下席钻桌底 ${this.lastDiffCm}cm，上席赢！`):(this.duelP1Wins++,this.judgeGrade="p1win",this.chantText="上席落空!",this.duelMessage=`上席钻桌底 ${this.lastDiffCm}cm，下席赢！`),this.sound.playFailLow()),this.chantPulse=1.3,this.shakeIntensity=6,this.phase="success",this.phaseTimer=1.45}finishDuel(){this.phase="duel_over";const e=this.duelP1Wins>this.duelP2Wins;this.chantText=e?"下席称尊!":"上席称尊!",this.sound.playPromote(),this.cb.onStateChange(this.getRenderState());const t=this.cb.captureSnapshot(),n=Li(Math.max(this.playerDepthCm,this.bossDepthCm)),i={mode:"duel",depthCm:Math.round(Math.max(this.playerDepthCm,this.bossDepthCm)*10)/10,wins:Math.max(this.duelP1Wins,this.duelP2Wins),maxRank:this.bossRank,zone:n,endTitle:e?"【下席酒桌霸主】":"【上席酒桌霸主】",reason:"high",diffCm:this.lastDiffCm,bossLine:`${e?"下席":"上席"}以 ${this.duelP1Wins} : ${this.duelP2Wins} 赢得本局！`,isNewBest:!1,bestDepthCm:this.cachedCareerBest,dailySeed:this.dailySeed,newlyUnlocked:[],snapshotUrl:t,duelWinner:e?"p1":"p2",duelScore:`${this.duelP1Wins} : ${this.duelP2Wins}`};this.cb.onEnd(i)}smoothCamera(e){const t=Math.max(1,(this.playerDepthCm+this.bossDepthCm)*.5-1.5),n=5.4,i=n*e,r=1/(1+i+.48*i*i+.235*i*i*i),a=this.cameraDepthCm-t,o=(this.cameraVel+n*a)*e;this.cameraVel=(this.cameraVel-n*o)*r,this.cameraDepthCm=t+(a+o)*r}spawnDrop(e,t){this.particles.length>52||this.particles.push({x:e+(Math.random()-.5)*.08,y:t,vx:(Math.random()-.5)*.14,vy:-.22-Math.random()*.16,life:.45,maxLife:.45,size:2.5+Math.random()*2.5,color:"#ffdf75",kind:"drop"})}spawnBurst(e,t,n,i,r){for(let a=0;a<i;a++){const o=Math.PI*2*a/i+(Math.random()-.5)*.4,l=.22+Math.random()*.5;this.particles.push({x:e,y:t,vx:Math.cos(o)*l,vy:Math.sin(o)*l-.16,life:.55+Math.random()*.35,maxLife:.9,size:3+Math.random()*4.5,color:n,kind:r})}}getRenderState(){const e=this.bossDepthCm+this.bossWobbleCm,t=this.playerDepthCm-e,n=t>.1&&t<=this.toleranceCm,i=n&&t<=Math.min(2.3,this.toleranceCm*.28),r=t>this.toleranceCm,a=this.phase==="tease"||this.phase==="cue",o=this.mode!=="duel"&&this.round===1&&!this.hasEverMoved&&(this.phase==="ready"||this.phase==="tease"||this.phase==="cue"||this.phase==="chant1");return{mode:this.mode,phase:this.phase,theme:this.theme,time:this.time,round:this.round,wins:this.wins,cameraDepthCm:this.cameraDepthCm,playerDepthCm:this.playerDepthCm,playerVisualBounceCm:this.playerVisualBounceCm,bossDepthCm:this.bossDepthCm,bossWobbleCm:this.bossWobbleCm,toleranceCm:this.toleranceCm,bossEnterProgress:this.bossEnterProgress,bossExitProgress:this.bossExitProgress,pressSpeedNorm:this.pressSpeedNorm,pressX:this.pressX,pressY:this.pressY,pressRipple:this.pressRipple,clinkRing:this.clinkRing,isHoldingP1:this.isHoldingP1,isHoldingP2:this.isHoldingP2,inZone:n,inPerfectZone:i,tooLow:r,isTeasing:a,showFirstHint:o,playerTilt:this.playerTilt,bossTilt:this.bossTilt,liquidSloshPlayer:this.liquidSloshPlayer,liquidSloshBoss:this.liquidSloshBoss,shakeIntensity:this.shakeIntensity,flashAlpha:this.flashAlpha,flashColor:this.flashColor,playerRank:Sa(this.wins),lobbyBestRank:this.getLobbyBestRank(),bossRank:this.bossRank,visualBossRank:this.visualBossRank,eventKind:this.eventKind,eventRevealed:this.eventRevealed,bossSpeech:this.bossSpeech,chantText:this.chantText,chantPulse:this.chantPulse,zone:Li(this.playerDepthCm),judgeGrade:this.judgeGrade,lastDiffCm:this.lastDiffCm,pardonCharge:this.pardonCharge,hasPardon:this.hasPardon,pardonFlash:this.pardonFlash,duelP1Wins:this.duelP1Wins,duelP2Wins:this.duelP2Wins,duelBestOf:this.duelBestOf,duelToleranceCm:this.duelToleranceCm,duelMessage:this.duelMessage,particles:this.particles}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yr="169",Al=0,wa=1,Cl=2,Ro=1,Rl=2,en=3,_n=0,St=1,Lt=2,gn=0,ti=1,Aa=2,Ca=3,Ra=4,Pl=5,Pn=100,Ll=101,Dl=102,Il=103,Ul=104,Nl=200,Fl=201,Ol=202,Bl=203,ar=204,or=205,kl=206,zl=207,Hl=208,Vl=209,Gl=210,Wl=211,Xl=212,ql=213,Yl=214,lr=0,cr=1,hr=2,si=3,dr=4,ur=5,fr=6,pr=7,Po=0,$l=1,Kl=2,vn=0,Zl=1,Jl=2,jl=3,Lo=4,Ql=5,ec=6,tc=7,Do=300,ri=301,ai=302,mr=303,gr=304,fs=306,vr=1e3,Dn=1001,_r=1002,Dt=1003,nc=1004,Di=1005,Bt=1006,Ts=1007,In=1008,rn=1009,Io=1010,Uo=1011,yi=1012,$r=1013,Nn=1014,nn=1015,bi=1016,Kr=1017,Zr=1018,oi=1020,No=35902,Fo=1021,Oo=1022,zt=1023,Bo=1024,ko=1025,ni=1026,li=1027,zo=1028,Jr=1029,Ho=1030,jr=1031,Qr=1033,ts=33776,ns=33777,is=33778,ss=33779,xr=35840,Mr=35841,Sr=35842,yr=35843,br=36196,Tr=37492,Er=37496,wr=37808,Ar=37809,Cr=37810,Rr=37811,Pr=37812,Lr=37813,Dr=37814,Ir=37815,Ur=37816,Nr=37817,Fr=37818,Or=37819,Br=37820,kr=37821,rs=36492,zr=36494,Hr=36495,Vo=36283,Vr=36284,Gr=36285,Wr=36286,ic=3200,sc=3201,Go=0,rc=1,mn="",Ht="srgb",Mn="srgb-linear",ea="display-p3",ps="display-p3-linear",ls="linear",et="srgb",cs="rec709",hs="p3",Bn=7680,Pa=519,ac=512,oc=513,lc=514,Wo=515,cc=516,hc=517,dc=518,uc=519,La=35044,Da="300 es",sn=2e3,ds=2001;class hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Es=Math.PI/180,Xr=180/Math.PI;function Ti(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[s&255]+pt[s>>8&255]+pt[s>>16&255]+pt[s>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[t&63|128]+pt[t>>8&255]+"-"+pt[t>>16&255]+pt[t>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function fc(s,e){return(s%e+e)%e}function ws(s,e,t){return(1-t)*s+t*e}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ie{constructor(e,t,n,i,r,a,o,l,c){Ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],m=n[2],f=n[5],g=n[8],_=i[0],u=i[3],d=i[6],E=i[1],S=i[4],M=i[7],L=i[2],w=i[5],y=i[8];return r[0]=a*_+o*E+l*L,r[3]=a*u+o*S+l*w,r[6]=a*d+o*M+l*y,r[1]=c*_+h*E+p*L,r[4]=c*u+h*S+p*w,r[7]=c*d+h*M+p*y,r[2]=m*_+f*E+g*L,r[5]=m*u+f*S+g*w,r[8]=m*d+f*M+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,m=o*l-h*r,f=c*r-a*l,g=t*p+n*m+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=p*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=m*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(As.makeScale(e,t)),this}rotate(e){return this.premultiply(As.makeRotation(-e)),this}translate(e,t){return this.premultiply(As.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const As=new Ie;function Xo(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pc(){const s=us("canvas");return s.style.display="block",s}const Ia={};function as(s){s in Ia||(Ia[s]=!0,console.warn(s))}function mc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function gc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ua=new Ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Na=new Ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fi={[Mn]:{transfer:ls,primaries:cs,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ht]:{transfer:et,primaries:cs,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ps]:{transfer:ls,primaries:hs,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Na),fromReference:s=>s.applyMatrix3(Ua)},[ea]:{transfer:et,primaries:hs,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Na),fromReference:s=>s.applyMatrix3(Ua).convertLinearToSRGB()}},_c=new Set([Mn,ps]),qe={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!_c.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=fi[e].toReference,i=fi[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return fi[s].primaries},getTransfer:function(s){return s===mn?ls:fi[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(fi[e].luminanceCoefficients)}};function ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let kn;class xc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kn===void 0&&(kn=us("canvas")),kn.width=e.width,kn.height=e.height;const n=kn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mc=0;class qo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rs(i[a].image)):r.push(Rs(i[a]))}else r=Rs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Rs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sc=0;class yt extends hi{constructor(e=yt.DEFAULT_IMAGE,t=yt.DEFAULT_MAPPING,n=Dn,i=Dn,r=Bt,a=In,o=zt,l=rn,c=yt.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=Ti(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Do)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=Do;yt.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],p=l[8],m=l[1],f=l[5],g=l[9],_=l[2],u=l[6],d=l[10];if(Math.abs(h-m)<.01&&Math.abs(p-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,L=(d+1)/2,w=(h+m)/4,y=(p+_)/4,C=(g+u)/4;return S>M&&S>L?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=y/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=C/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=y/r,i=C/r),this.set(n,i,r,t),this}let E=Math.sqrt((u-g)*(u-g)+(p-_)*(p-_)+(m-h)*(m-h));return Math.abs(E)<.001&&(E=1),this.x=(u-g)/E,this.y=(p-_)/E,this.z=(m-h)/E,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yc extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new qo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yo extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bc extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],p=n[i+3];const m=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=m,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(p!==_||l!==m||c!==f||h!==g){let u=1-o;const d=l*m+c*f+h*g+p*_,E=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const L=Math.sqrt(S),w=Math.atan2(L,d*E);u=Math.sin(u*w)/L,o=Math.sin(o*w)/L}const M=o*E;if(l=l*u+m*M,c=c*u+f*M,h=h*u+g*M,p=p*u+_*M,u===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=L,c*=L,h*=L,p*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],p=r[a],m=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*f-c*m,e[t+1]=l*g+h*m+c*p-o*f,e[t+2]=c*g+h*f+o*m-l*p,e[t+3]=h*g-o*p-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),p=o(r/2),m=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=m*h*p+c*f*g,this._y=c*f*p-m*h*g,this._z=c*h*g+m*f*p,this._w=c*h*p-m*f*g;break;case"YXZ":this._x=m*h*p+c*f*g,this._y=c*f*p-m*h*g,this._z=c*h*g-m*f*p,this._w=c*h*p+m*f*g;break;case"ZXY":this._x=m*h*p-c*f*g,this._y=c*f*p+m*h*g,this._z=c*h*g+m*f*p,this._w=c*h*p-m*f*g;break;case"ZYX":this._x=m*h*p-c*f*g,this._y=c*f*p+m*h*g,this._z=c*h*g-m*f*p,this._w=c*h*p+m*f*g;break;case"YZX":this._x=m*h*p+c*f*g,this._y=c*f*p+m*h*g,this._z=c*h*g-m*f*p,this._w=c*h*p-m*f*g;break;case"XZY":this._x=m*h*p-c*f*g,this._y=c*f*p-m*h*g,this._z=c*h*g+m*f*p,this._w=c*h*p+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],m=n+o+p;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>p){const f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>p){const f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+p-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=a*p+this._w*m,this._x=n*p+this._x*m,this._y=i*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=i+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ps.copy(this).projectOnVector(e),this.sub(Ps)}reflect(e){return this.sub(Ps.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ps=new P,Fa=new Ei;class wi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nt):Nt.fromBufferAttribute(r,a),Nt.applyMatrix4(e.matrixWorld),this.expandByPoint(Nt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ii.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ii.copy(n.boundingBox)),Ii.applyMatrix4(e.matrixWorld),this.union(Ii)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nt),Nt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pi),Ui.subVectors(this.max,pi),zn.subVectors(e.a,pi),Hn.subVectors(e.b,pi),Vn.subVectors(e.c,pi),ln.subVectors(Hn,zn),cn.subVectors(Vn,Hn),yn.subVectors(zn,Vn);let t=[0,-ln.z,ln.y,0,-cn.z,cn.y,0,-yn.z,yn.y,ln.z,0,-ln.x,cn.z,0,-cn.x,yn.z,0,-yn.x,-ln.y,ln.x,0,-cn.y,cn.x,0,-yn.y,yn.x,0];return!Ls(t,zn,Hn,Vn,Ui)||(t=[1,0,0,0,1,0,0,0,1],!Ls(t,zn,Hn,Vn,Ui))?!1:(Ni.crossVectors(ln,cn),t=[Ni.x,Ni.y,Ni.z],Ls(t,zn,Hn,Vn,Ui))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Kt=[new P,new P,new P,new P,new P,new P,new P,new P],Nt=new P,Ii=new wi,zn=new P,Hn=new P,Vn=new P,ln=new P,cn=new P,yn=new P,pi=new P,Ui=new P,Ni=new P,bn=new P;function Ls(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){bn.fromArray(s,r);const o=i.x*Math.abs(bn.x)+i.y*Math.abs(bn.y)+i.z*Math.abs(bn.z),l=e.dot(bn),c=t.dot(bn),h=n.dot(bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tc=new wi,mi=new P,Ds=new P;class ta{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Tc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mi.subVectors(e,this.center);const t=mi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mi.copy(e.center).add(Ds)),this.expandByPoint(mi.copy(e.center).sub(Ds))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zt=new P,Is=new P,Fi=new P,hn=new P,Us=new P,Oi=new P,Ns=new P;class Ec{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zt.copy(this.origin).addScaledVector(this.direction,t),Zt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Is.copy(e).add(t).multiplyScalar(.5),Fi.copy(t).sub(e).normalize(),hn.copy(this.origin).sub(Is);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Fi),o=hn.dot(this.direction),l=-hn.dot(Fi),c=hn.lengthSq(),h=Math.abs(1-a*a);let p,m,f,g;if(h>0)if(p=a*l-o,m=a*o-l,g=r*h,p>=0)if(m>=-g)if(m<=g){const _=1/h;p*=_,m*=_,f=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=r,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*l)+c;else m=-r,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*l)+c;else m<=-g?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+m*(m+2*l)+c):m<=g?(p=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+m*(m+2*l)+c);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Is).addScaledVector(Fi,m),f}intersectSphere(e,t){Zt.subVectors(e.center,this.origin);const n=Zt.dot(this.direction),i=Zt.dot(Zt)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,i=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,i=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zt)!==null}intersectTriangle(e,t,n,i,r){Us.subVectors(t,e),Oi.subVectors(n,e),Ns.crossVectors(Us,Oi);let a=this.direction.dot(Ns),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hn.subVectors(this.origin,e);const l=o*this.direction.dot(Oi.crossVectors(hn,Oi));if(l<0)return null;const c=o*this.direction.dot(Us.cross(hn));if(c<0||l+c>a)return null;const h=-o*hn.dot(Ns);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,i,r,a,o,l,c,h,p,m,f,g,_,u){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,p,m,f,g,_,u)}set(e,t,n,i,r,a,o,l,c,h,p,m,f,g,_,u){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=m,d[3]=f,d[7]=g,d[11]=_,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Gn.setFromMatrixColumn(e,0).length(),r=1/Gn.setFromMatrixColumn(e,1).length(),a=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const m=a*h,f=a*p,g=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=m-_*c,t[9]=-o*l,t[2]=_-m*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*h,f=l*p,g=c*h,_=c*p;t[0]=m+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*h,f=l*p,g=c*h,_=c*p;t[0]=m-_*o,t[4]=-a*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*h,f=a*p,g=o*h,_=o*p;t[0]=l*h,t[4]=g*c-f,t[8]=m*c+_,t[1]=l*p,t[5]=_*c+m,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-m*p,t[8]=g*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+g,t[10]=m-_*p}else if(e.order==="XZY"){const m=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=m*p+_,t[5]=a*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*h,t[10]=_*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wc,e,Ac)}lookAt(e,t,n){const i=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),dn.crossVectors(n,wt),dn.lengthSq()===0&&(Math.abs(n.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),dn.crossVectors(n,wt)),dn.normalize(),Bi.crossVectors(wt,dn),i[0]=dn.x,i[4]=Bi.x,i[8]=wt.x,i[1]=dn.y,i[5]=Bi.y,i[9]=wt.y,i[2]=dn.z,i[6]=Bi.z,i[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],m=n[9],f=n[13],g=n[2],_=n[6],u=n[10],d=n[14],E=n[3],S=n[7],M=n[11],L=n[15],w=i[0],y=i[4],C=i[8],W=i[12],v=i[1],T=i[5],k=i[9],z=i[13],X=i[2],K=i[6],H=i[10],J=i[14],G=i[3],ce=i[7],he=i[11],_e=i[15];return r[0]=a*w+o*v+l*X+c*G,r[4]=a*y+o*T+l*K+c*ce,r[8]=a*C+o*k+l*H+c*he,r[12]=a*W+o*z+l*J+c*_e,r[1]=h*w+p*v+m*X+f*G,r[5]=h*y+p*T+m*K+f*ce,r[9]=h*C+p*k+m*H+f*he,r[13]=h*W+p*z+m*J+f*_e,r[2]=g*w+_*v+u*X+d*G,r[6]=g*y+_*T+u*K+d*ce,r[10]=g*C+_*k+u*H+d*he,r[14]=g*W+_*z+u*J+d*_e,r[3]=E*w+S*v+M*X+L*G,r[7]=E*y+S*T+M*K+L*ce,r[11]=E*C+S*k+M*H+L*he,r[15]=E*W+S*z+M*J+L*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],m=e[10],f=e[14],g=e[3],_=e[7],u=e[11],d=e[15];return g*(+r*l*p-i*c*p-r*o*m+n*c*m+i*o*f-n*l*f)+_*(+t*l*f-t*c*m+r*a*m-i*a*f+i*c*h-r*l*h)+u*(+t*c*p-t*o*f-r*a*p+n*a*f+r*o*h-n*c*h)+d*(-i*o*h-t*l*p+t*o*m+i*a*p-n*a*m+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],m=e[10],f=e[11],g=e[12],_=e[13],u=e[14],d=e[15],E=p*u*c-_*m*c+_*l*f-o*u*f-p*l*d+o*m*d,S=g*m*c-h*u*c-g*l*f+a*u*f+h*l*d-a*m*d,M=h*_*c-g*p*c+g*o*f-a*_*f-h*o*d+a*p*d,L=g*p*l-h*_*l-g*o*m+a*_*m+h*o*u-a*p*u,w=t*E+n*S+i*M+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/w;return e[0]=E*y,e[1]=(_*m*r-p*u*r-_*i*f+n*u*f+p*i*d-n*m*d)*y,e[2]=(o*u*r-_*l*r+_*i*c-n*u*c-o*i*d+n*l*d)*y,e[3]=(p*l*r-o*m*r-p*i*c+n*m*c+o*i*f-n*l*f)*y,e[4]=S*y,e[5]=(h*u*r-g*m*r+g*i*f-t*u*f-h*i*d+t*m*d)*y,e[6]=(g*l*r-a*u*r-g*i*c+t*u*c+a*i*d-t*l*d)*y,e[7]=(a*m*r-h*l*r+h*i*c-t*m*c-a*i*f+t*l*f)*y,e[8]=M*y,e[9]=(g*p*r-h*_*r-g*n*f+t*_*f+h*n*d-t*p*d)*y,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*y,e[11]=(h*o*r-a*p*r-h*n*c+t*p*c+a*n*f-t*o*f)*y,e[12]=L*y,e[13]=(h*_*i-g*p*i+g*n*m-t*_*m-h*n*u+t*p*u)*y,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*u-t*o*u)*y,e[15]=(a*p*i-h*o*i+h*n*l-t*p*l-a*n*m+t*o*m)*y,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,m=r*c,f=r*h,g=r*p,_=a*h,u=a*p,d=o*p,E=l*c,S=l*h,M=l*p,L=n.x,w=n.y,y=n.z;return i[0]=(1-(_+d))*L,i[1]=(f+M)*L,i[2]=(g-S)*L,i[3]=0,i[4]=(f-M)*w,i[5]=(1-(m+d))*w,i[6]=(u+E)*w,i[7]=0,i[8]=(g+S)*y,i[9]=(u-E)*y,i[10]=(1-(m+_))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Gn.set(i[0],i[1],i[2]).length();const a=Gn.set(i[4],i[5],i[6]).length(),o=Gn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ft.copy(this);const c=1/r,h=1/a,p=1/o;return Ft.elements[0]*=c,Ft.elements[1]*=c,Ft.elements[2]*=c,Ft.elements[4]*=h,Ft.elements[5]*=h,Ft.elements[6]*=h,Ft.elements[8]*=p,Ft.elements[9]*=p,Ft.elements[10]*=p,t.setFromRotationMatrix(Ft),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=sn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),p=(t+e)/(t-e),m=(n+i)/(n-i);let f,g;if(o===sn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ds)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=sn){const l=this.elements,c=1/(t-e),h=1/(n-i),p=1/(a-r),m=(t+e)*c,f=(n+i)*h;let g,_;if(o===sn)g=(a+r)*p,_=-2*p;else if(o===ds)g=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gn=new P,Ft=new tt,wc=new P(0,0,0),Ac=new P(1,1,1),dn=new P,Bi=new P,wt=new P,Oa=new tt,Ba=new Ei;class qt{constructor(e=0,t=0,n=0,i=qt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],p=i[2],m=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qt.DEFAULT_ORDER="XYZ";class $o{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cc=0;const ka=new P,Wn=new Ei,Jt=new tt,ki=new P,gi=new P,Rc=new P,Pc=new Ei,za=new P(1,0,0),Ha=new P(0,1,0),Va=new P(0,0,1),Ga={type:"added"},Lc={type:"removed"},Xn={type:"childadded",child:null},Fs={type:"childremoved",child:null};class ft extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new P,t=new qt,n=new Ei,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ie}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.premultiply(Wn),this}rotateX(e){return this.rotateOnAxis(za,e)}rotateY(e){return this.rotateOnAxis(Ha,e)}rotateZ(e){return this.rotateOnAxis(Va,e)}translateOnAxis(e,t){return ka.copy(e).applyQuaternion(this.quaternion),this.position.add(ka.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(za,e)}translateY(e){return this.translateOnAxis(Ha,e)}translateZ(e){return this.translateOnAxis(Va,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ki.copy(e):ki.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jt.lookAt(gi,ki,this.up):Jt.lookAt(ki,gi,this.up),this.quaternion.setFromRotationMatrix(Jt),i&&(Jt.extractRotation(i.matrixWorld),Wn.setFromRotationMatrix(Jt),this.quaternion.premultiply(Wn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ga),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lc),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ga),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,e,Rc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,Pc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),m=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ot=new P,jt=new P,Os=new P,Qt=new P,qn=new P,Yn=new P,Wa=new P,Bs=new P,ks=new P,zs=new P,Hs=new Ze,Vs=new Ze,Gs=new Ze;class kt{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ot.subVectors(e,t),i.cross(Ot);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ot.subVectors(i,t),jt.subVectors(n,t),Os.subVectors(e,t);const a=Ot.dot(Ot),o=Ot.dot(jt),l=Ot.dot(Os),c=jt.dot(jt),h=jt.dot(Os),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;const m=1/p,f=(c*l-o*h)*m,g=(a*h-o*l)*m;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Qt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qt.x),l.addScaledVector(a,Qt.y),l.addScaledVector(o,Qt.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Hs.setScalar(0),Vs.setScalar(0),Gs.setScalar(0),Hs.fromBufferAttribute(e,t),Vs.fromBufferAttribute(e,n),Gs.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Hs,r.x),a.addScaledVector(Vs,r.y),a.addScaledVector(Gs,r.z),a}static isFrontFacing(e,t,n,i){return Ot.subVectors(n,t),jt.subVectors(e,t),Ot.cross(jt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ot.subVectors(this.c,this.b),jt.subVectors(this.a,this.b),Ot.cross(jt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return kt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;qn.subVectors(i,n),Yn.subVectors(r,n),Bs.subVectors(e,n);const l=qn.dot(Bs),c=Yn.dot(Bs);if(l<=0&&c<=0)return t.copy(n);ks.subVectors(e,i);const h=qn.dot(ks),p=Yn.dot(ks);if(h>=0&&p<=h)return t.copy(i);const m=l*p-h*c;if(m<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qn,a);zs.subVectors(e,r);const f=qn.dot(zs),g=Yn.dot(zs);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Yn,o);const u=h*g-f*p;if(u<=0&&p-h>=0&&f-g>=0)return Wa.subVectors(r,i),o=(p-h)/(p-h+(f-g)),t.copy(i).addScaledVector(Wa,o);const d=1/(u+_+m);return a=_*d,o=m*d,t.copy(n).addScaledVector(qn,a).addScaledVector(Yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Ws(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=fc(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ws(a,r,e+1/3),this.g=Ws(a,r,e),this.b=Ws(a,r,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=Ko[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return qe.fromWorkingColorSpace(mt.copy(this),e),Math.round(ut(mt.r*255,0,255))*65536+Math.round(ut(mt.g*255,0,255))*256+Math.round(ut(mt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(mt.copy(this),t);const n=mt.r,i=mt.g,r=mt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(mt.copy(this),t),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=Ht){qe.fromWorkingColorSpace(mt.copy(this),e);const t=mt.r,n=mt.g,i=mt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(un),this.setHSL(un.h+e,un.s+t,un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(un),e.getHSL(zi);const n=ws(un.h,zi.h,t),i=ws(un.s,zi.s,t),r=ws(un.l,zi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mt=new Ue;Ue.NAMES=Ko;let Dc=0;class Ai extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ti,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ar,this.blendDst=or,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bn,this.stencilZFail=Bn,this.stencilZPass=Bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ar&&(n.blendSrc=this.blendSrc),this.blendDst!==or&&(n.blendDst=this.blendDst),this.blendEquation!==Pn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const at=new P,Hi=new ae;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hi.fromBufferAttribute(this,t),Hi.applyMatrix3(e),this.setXY(t,Hi.x,Hi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==La&&(e.usage=this.usage),e}}class Zo extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jo extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ic=0;const Pt=new tt,Xs=new ft,$n=new P,At=new wi,vi=new wi,ht=new P;class It extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xo(e)?Jo:Zo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pt.makeRotationFromQuaternion(e),this.applyMatrix4(Pt),this}rotateX(e){return Pt.makeRotationX(e),this.applyMatrix4(Pt),this}rotateY(e){return Pt.makeRotationY(e),this.applyMatrix4(Pt),this}rotateZ(e){return Pt.makeRotationZ(e),this.applyMatrix4(Pt),this}translate(e,t,n){return Pt.makeTranslation(e,t,n),this.applyMatrix4(Pt),this}scale(e,t,n){return Pt.makeScale(e,t,n),this.applyMatrix4(Pt),this}lookAt(e){return Xs.lookAt(e),Xs.updateMatrix(),this.applyMatrix4(Xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];At.setFromBufferAttribute(r),this.morphTargetsRelative?(ht.addVectors(this.boundingBox.min,At.min),this.boundingBox.expandByPoint(ht),ht.addVectors(this.boundingBox.max,At.max),this.boundingBox.expandByPoint(ht)):(this.boundingBox.expandByPoint(At.min),this.boundingBox.expandByPoint(At.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(At.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vi.setFromBufferAttribute(o),this.morphTargetsRelative?(ht.addVectors(At.min,vi.min),At.expandByPoint(ht),ht.addVectors(At.max,vi.max),At.expandByPoint(ht)):(At.expandByPoint(vi.min),At.expandByPoint(vi.max))}At.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ht.fromBufferAttribute(o,c),l&&($n.fromBufferAttribute(e,c),ht.add($n)),i=Math.max(i,n.distanceToSquared(ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;const c=new P,h=new P,p=new P,m=new ae,f=new ae,g=new ae,_=new P,u=new P;function d(C,W,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,W),p.fromBufferAttribute(n,v),m.fromBufferAttribute(r,C),f.fromBufferAttribute(r,W),g.fromBufferAttribute(r,v),h.sub(c),p.sub(c),f.sub(m),g.sub(m);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(p,-f.y).multiplyScalar(T),u.copy(p).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),o[C].add(_),o[W].add(_),o[v].add(_),l[C].add(u),l[W].add(u),l[v].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,W=E.length;C<W;++C){const v=E[C],T=v.start,k=v.count;for(let z=T,X=T+k;z<X;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new P,M=new P,L=new P,w=new P;function y(C){L.fromBufferAttribute(i,C),w.copy(L);const W=o[C];S.copy(W),S.sub(L.multiplyScalar(L.dot(W))).normalize(),M.crossVectors(w,W);const T=M.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,T)}for(let C=0,W=E.length;C<W;++C){const v=E[C],T=v.start,k=v.count;for(let z=T,X=T+k;z<X;z+=3)y(e.getX(z+0)),y(e.getX(z+1)),y(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,p=new P;if(e)for(let m=0,f=e.count;m<f;m+=3){const g=e.getX(m+0),_=e.getX(m+1),u=e.getX(m+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,r),p.subVectors(i,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)i.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),p.subVectors(i,r),h.cross(p),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ht.fromBufferAttribute(e,t),ht.normalize(),e.setXYZ(t,ht.x,ht.y,ht.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,p=o.normalized,m=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let d=0;d<h;d++)m[g++]=c[f++]}return new Xt(m,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){const m=c[h],f=e(m,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,m=c.length;p<m;p++){const f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],p=r[c];for(let m=0,f=p.length;m<f;m++)h.push(p[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xa=new tt,Tn=new Ec,Vi=new ta,qa=new P,Gi=new P,Wi=new P,Xi=new P,qs=new P,qi=new P,Ya=new P,Yi=new P;class Le extends ft{constructor(e=new It,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){qi.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],p=r[l];h!==0&&(qs.fromBufferAttribute(p,e),a?qi.addScaledVector(qs,h):qi.addScaledVector(qs.sub(t),h))}t.add(qi)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere),Vi.applyMatrix4(r),Tn.copy(e.ray).recast(e.near),!(Vi.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(Vi,qa)===null||Tn.origin.distanceToSquared(qa)>(e.far-e.near)**2))&&(Xa.copy(r).invert(),Tn.copy(e.ray).applyMatrix4(Xa),!(n.boundingBox!==null&&Tn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,m=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){const u=m[g],d=a[u.materialIndex],E=Math.max(u.start,f.start),S=Math.min(o.count,Math.min(u.start+u.count,f.start+f.count));for(let M=E,L=S;M<L;M+=3){const w=o.getX(M),y=o.getX(M+1),C=o.getX(M+2);i=$i(this,d,e,n,c,h,p,w,y,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=u.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let u=g,d=_;u<d;u+=3){const E=o.getX(u),S=o.getX(u+1),M=o.getX(u+2);i=$i(this,a,e,n,c,h,p,E,S,M),i&&(i.faceIndex=Math.floor(u/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){const u=m[g],d=a[u.materialIndex],E=Math.max(u.start,f.start),S=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let M=E,L=S;M<L;M+=3){const w=M,y=M+1,C=M+2;i=$i(this,d,e,n,c,h,p,w,y,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=u.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let u=g,d=_;u<d;u+=3){const E=u,S=u+1,M=u+2;i=$i(this,a,e,n,c,h,p,E,S,M),i&&(i.faceIndex=Math.floor(u/3),t.push(i))}}}}function Uc(s,e,t,n,i,r,a,o){let l;if(e.side===St?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===_n,o),l===null)return null;Yi.copy(o),Yi.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yi);return c<t.near||c>t.far?null:{distance:c,point:Yi.clone(),object:s}}function $i(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Gi),s.getVertexPosition(l,Wi),s.getVertexPosition(c,Xi);const h=Uc(s,e,t,n,Gi,Wi,Xi,Ya);if(h){const p=new P;kt.getBarycoord(Ya,Gi,Wi,Xi,p),i&&(h.uv=kt.getInterpolatedAttribute(i,o,l,c,p,new ae)),r&&(h.uv1=kt.getInterpolatedAttribute(r,o,l,c,p,new ae)),a&&(h.normal=kt.getInterpolatedAttribute(a,o,l,c,p,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new P,materialIndex:0};kt.getNormal(Gi,Wi,Xi,m.normal),h.face=m,h.barycoord=p}return h}class Wt extends It{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],p=[];let m=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function g(_,u,d,E,S,M,L,w,y,C,W){const v=M/y,T=L/C,k=M/2,z=L/2,X=w/2,K=y+1,H=C+1;let J=0,G=0;const ce=new P;for(let he=0;he<H;he++){const _e=he*T-z;for(let Ve=0;Ve<K;Ve++){const Ye=Ve*v-k;ce[_]=Ye*E,ce[u]=_e*S,ce[d]=X,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[u]=0,ce[d]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),p.push(Ve/y),p.push(1-he/C),J+=1}}for(let he=0;he<C;he++)for(let _e=0;_e<y;_e++){const Ve=m+_e+K*he,Ye=m+_e+K*(he+1),q=m+(_e+1)+K*(he+1),Q=m+(_e+1)+K*he;l.push(Ve,Ye,Q),l.push(Ye,q,Q),G+=6}o.addGroup(f,G,W),f+=G,m+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ci(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gt(s){const e={};for(let t=0;t<s.length;t++){const n=ci(s[t]);for(const i in n)e[i]=n[i]}return e}function Nc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jo(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Fc={clone:ci,merge:gt};var Oc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oc,this.fragmentShader=Bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=Nc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qo extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fn=new P,$a=new ae,Ka=new ae;class Ct extends Qo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fn.x,fn.y).multiplyScalar(-e/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fn.x,fn.y).multiplyScalar(-e/fn.z)}getViewSize(e,t){return this.getViewBounds(e,$a,Ka),t.subVectors(Ka,$a)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Kn=-90,Zn=1;class kc extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ct(Kn,Zn,e,t);i.layers=this.layers,this.add(i);const r=new Ct(Kn,Zn,e,t);r.layers=this.layers,this.add(r);const a=new Ct(Kn,Zn,e,t);a.layers=this.layers,this.add(a);const o=new Ct(Kn,Zn,e,t);o.layers=this.layers,this.add(o);const l=new Ct(Kn,Zn,e,t);l.layers=this.layers,this.add(l);const c=new Ct(Kn,Zn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(p,m,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class el extends yt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ri,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zc extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:gn});r.uniforms.tEquirect.value=t;const a=new Le(i,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Bt),new kc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Ys=new P,Hc=new P,Vc=new Ie;class Cn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ys.subVectors(n,t).cross(Hc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ys),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vc.getNormalMatrix(e),i=this.coplanarPoint(Ys).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const En=new ta,Ki=new P;class na{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],p=i[6],m=i[7],f=i[8],g=i[9],_=i[10],u=i[11],d=i[12],E=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-r,m-c,u-f,M-d).normalize(),n[1].setComponents(l+r,m+c,u+f,M+d).normalize(),n[2].setComponents(l+a,m+h,u+g,M+E).normalize(),n[3].setComponents(l-a,m-h,u-g,M-E).normalize(),n[4].setComponents(l-o,m-p,u-_,M-S).normalize(),t===sn)n[5].setComponents(l+o,m+p,u+_,M+S).normalize();else if(t===ds)n[5].setComponents(o,p,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),En.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),En.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(En)}intersectsSprite(e){return En.center.set(0,0,0),En.radius=.7071067811865476,En.applyMatrix4(e.matrixWorld),this.intersectsSphere(En)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ki.x=i.normal.x>0?e.max.x:e.min.x,Ki.y=i.normal.y>0?e.max.y:e.min.y,Ki.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ki)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tl(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gc(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,p=c.byteLength,m=s.createBuffer();s.bindBuffer(l,m),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){const h=l.array,p=l.updateRanges;if(s.bindBuffer(c,o),p.length===0)s.bufferSubData(c,0,h);else{p.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<p.length;f++){const g=p[m],_=p[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,p[m]=_)}p.length=m+1;for(let f=0,g=p.length;f<g;f++){const _=p[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Vt extends It{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,p=e/o,m=t/l,f=[],g=[],_=[],u=[];for(let d=0;d<h;d++){const E=d*m-a;for(let S=0;S<c;S++){const M=S*p-r;g.push(M,-E,0),_.push(0,0,1),u.push(S/o),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){const S=E+c*d,M=E+c*(d+1),L=E+1+c*(d+1),w=E+1+c*d;f.push(S,M,w),f.push(M,L,w)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Wc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xc=`#ifdef USE_ALPHAHASH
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
#endif`,qc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$c=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zc=`#ifdef USE_AOMAP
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
#endif`,Jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jc=`#ifdef USE_BATCHING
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
#endif`,Qc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ih=`#ifdef USE_IRIDESCENCE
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
#endif`,sh=`#ifdef USE_BUMPMAP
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fh=`#define PI 3.141592653589793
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
} // validated`,ph=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mh=`vec3 transformedNormal = objectNormal;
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
#endif`,gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_h=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sh=`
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
}`,yh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ph=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lh=`#ifdef USE_GRADIENTMAP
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
}`,Dh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nh=`uniform bool receiveShadow;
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
#endif`,Fh=`#ifdef USE_ENVMAP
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
#endif`,Oh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hh=`PhysicalMaterial material;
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
#endif`,Vh=`struct PhysicalMaterial {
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
}`,Gh=`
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
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qh=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`#ifdef USE_MORPHTARGETS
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ud=`#ifdef USE_NORMALMAP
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
#endif`,fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cd=`float getShadowMask() {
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
}`,Rd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wd=`uniform sampler2D t2D;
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,Zd=`#if DEPTH_PACKING == 3200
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
}`,Jd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tu=`uniform float scale;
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
}`,nu=`uniform vec3 diffuse;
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
}`,iu=`#include <common>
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
}`,su=`uniform vec3 diffuse;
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
}`,ru=`#define LAMBERT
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
}`,au=`#define LAMBERT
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
}`,ou=`#define MATCAP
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
}`,lu=`#define MATCAP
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
}`,cu=`#define NORMAL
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
}`,hu=`#define NORMAL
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
}`,du=`#define PHONG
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
}`,uu=`#define PHONG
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
}`,fu=`#define STANDARD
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
}`,pu=`#define STANDARD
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
}`,mu=`#define TOON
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
}`,gu=`#define TOON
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
}`,vu=`uniform float size;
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
}`,_u=`uniform vec3 diffuse;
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
}`,xu=`#include <common>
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
}`,Mu=`uniform vec3 color;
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
}`,Su=`uniform float rotation;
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
}`,yu=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Wc,alphahash_pars_fragment:Xc,alphamap_fragment:qc,alphamap_pars_fragment:Yc,alphatest_fragment:$c,alphatest_pars_fragment:Kc,aomap_fragment:Zc,aomap_pars_fragment:Jc,batching_pars_vertex:jc,batching_vertex:Qc,begin_vertex:eh,beginnormal_vertex:th,bsdfs:nh,iridescence_fragment:ih,bumpmap_pars_fragment:sh,clipping_planes_fragment:rh,clipping_planes_pars_fragment:ah,clipping_planes_pars_vertex:oh,clipping_planes_vertex:lh,color_fragment:ch,color_pars_fragment:hh,color_pars_vertex:dh,color_vertex:uh,common:fh,cube_uv_reflection_fragment:ph,defaultnormal_vertex:mh,displacementmap_pars_vertex:gh,displacementmap_vertex:vh,emissivemap_fragment:_h,emissivemap_pars_fragment:xh,colorspace_fragment:Mh,colorspace_pars_fragment:Sh,envmap_fragment:yh,envmap_common_pars_fragment:bh,envmap_pars_fragment:Th,envmap_pars_vertex:Eh,envmap_physical_pars_fragment:Fh,envmap_vertex:wh,fog_vertex:Ah,fog_pars_vertex:Ch,fog_fragment:Rh,fog_pars_fragment:Ph,gradientmap_pars_fragment:Lh,lightmap_pars_fragment:Dh,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Uh,lights_pars_begin:Nh,lights_toon_fragment:Oh,lights_toon_pars_fragment:Bh,lights_phong_fragment:kh,lights_phong_pars_fragment:zh,lights_physical_fragment:Hh,lights_physical_pars_fragment:Vh,lights_fragment_begin:Gh,lights_fragment_maps:Wh,lights_fragment_end:Xh,logdepthbuf_fragment:qh,logdepthbuf_pars_fragment:Yh,logdepthbuf_pars_vertex:$h,logdepthbuf_vertex:Kh,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:jh,map_particle_pars_fragment:Qh,metalnessmap_fragment:ed,metalnessmap_pars_fragment:td,morphinstance_vertex:nd,morphcolor_vertex:id,morphnormal_vertex:sd,morphtarget_pars_vertex:rd,morphtarget_vertex:ad,normal_fragment_begin:od,normal_fragment_maps:ld,normal_pars_fragment:cd,normal_pars_vertex:hd,normal_vertex:dd,normalmap_pars_fragment:ud,clearcoat_normal_fragment_begin:fd,clearcoat_normal_fragment_maps:pd,clearcoat_pars_fragment:md,iridescence_pars_fragment:gd,opaque_fragment:vd,packing:_d,premultiplied_alpha_fragment:xd,project_vertex:Md,dithering_fragment:Sd,dithering_pars_fragment:yd,roughnessmap_fragment:bd,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:Ed,shadowmap_pars_vertex:wd,shadowmap_vertex:Ad,shadowmask_pars_fragment:Cd,skinbase_vertex:Rd,skinning_pars_vertex:Pd,skinning_vertex:Ld,skinnormal_vertex:Dd,specularmap_fragment:Id,specularmap_pars_fragment:Ud,tonemapping_fragment:Nd,tonemapping_pars_fragment:Fd,transmission_fragment:Od,transmission_pars_fragment:Bd,uv_pars_fragment:kd,uv_pars_vertex:zd,uv_vertex:Hd,worldpos_vertex:Vd,background_vert:Gd,background_frag:Wd,backgroundCube_vert:Xd,backgroundCube_frag:qd,cube_vert:Yd,cube_frag:$d,depth_vert:Kd,depth_frag:Zd,distanceRGBA_vert:Jd,distanceRGBA_frag:jd,equirect_vert:Qd,equirect_frag:eu,linedashed_vert:tu,linedashed_frag:nu,meshbasic_vert:iu,meshbasic_frag:su,meshlambert_vert:ru,meshlambert_frag:au,meshmatcap_vert:ou,meshmatcap_frag:lu,meshnormal_vert:cu,meshnormal_frag:hu,meshphong_vert:du,meshphong_frag:uu,meshphysical_vert:fu,meshphysical_frag:pu,meshtoon_vert:mu,meshtoon_frag:gu,points_vert:vu,points_frag:_u,shadow_vert:xu,shadow_frag:Mu,sprite_vert:Su,sprite_frag:yu},ne={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Gt={basic:{uniforms:gt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:gt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:gt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:gt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:gt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:gt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:gt([ne.points,ne.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:gt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:gt([ne.common,ne.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:gt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:gt([ne.sprite,ne.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:gt([ne.common,ne.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:gt([ne.lights,ne.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Gt.physical={uniforms:gt([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const Zi={r:0,b:0,g:0},wn=new qt,bu=new tt;function Tu(s,e,t,n,i,r,a){const o=new Ue(0);let l=r===!0?0:1,c,h,p=null,m=0,f=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1;const M=g(E);M===null?d(o,l):M&&M.isColor&&(d(M,1),S=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function u(E,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===fs)?(h===void 0&&(h=new Le(new Wt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ci(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wn.copy(S.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bu.makeRotationFromEuler(wn)),h.material.toneMapped=qe.getTransfer(M.colorSpace)!==et,(p!==M||m!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,p=M,m=M.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Le(new Vt(2,2),new xn({name:"BackgroundMaterial",uniforms:ci(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=qe.getTransfer(M.colorSpace)!==et,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||m!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,p=M,m=M.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,S){E.getRGB(Zi,jo(s)),n.buffers.color.setClear(Zi.r,Zi.g,Zi.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:_,addToRenderList:u}}function Eu(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null);let r=i,a=!1;function o(v,T,k,z,X){let K=!1;const H=p(z,k,T);r!==H&&(r=H,c(r.object)),K=f(v,z,k,X),K&&g(v,z,k,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(v,T,k,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function p(v,T,k){const z=k.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let K=X[T.id];K===void 0&&(K={},X[T.id]=K);let H=K[z];return H===void 0&&(H=m(l()),K[z]=H),H}function m(v){const T=[],k=[],z=[];for(let X=0;X<t;X++)T[X]=0,k[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,T,k,z){const X=r.attributes,K=T.attributes;let H=0;const J=k.getAttributes();for(const G in J)if(J[G].location>=0){const he=X[G];let _e=K[G];if(_e===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(v,T,k,z){const X={},K=T.attributes;let H=0;const J=k.getAttributes();for(const G in J)if(J[G].location>=0){let he=K[G];he===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));const _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),X[G]=_e,H++}r.attributes=X,r.attributesNum=H,r.index=z}function _(){const v=r.newAttributes;for(let T=0,k=v.length;T<k;T++)v[T]=0}function u(v){d(v,0)}function d(v,T){const k=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,z[v]===0&&(s.enableVertexAttribArray(v),z[v]=1),X[v]!==T&&(s.vertexAttribDivisor(v,T),X[v]=T)}function E(){const v=r.newAttributes,T=r.enabledAttributes;for(let k=0,z=T.length;k<z;k++)T[k]!==v[k]&&(s.disableVertexAttribArray(k),T[k]=0)}function S(v,T,k,z,X,K,H){H===!0?s.vertexAttribIPointer(v,T,k,X,K):s.vertexAttribPointer(v,T,k,z,X,K)}function M(v,T,k,z){_();const X=z.attributes,K=k.getAttributes(),H=T.defaultAttributeValues;for(const J in K){const G=K[J];if(G.location>=0){let ce=X[J];if(ce===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){const he=ce.normalized,_e=ce.itemSize,Ve=e.get(ce);if(Ve===void 0)continue;const Ye=Ve.buffer,q=Ve.type,Q=Ve.bytesPerElement,ge=q===s.INT||q===s.UNSIGNED_INT||ce.gpuType===$r;if(ce.isInterleavedBufferAttribute){const de=ce.data,Re=de.stride,be=ce.offset;if(de.isInstancedInterleavedBuffer){for(let Oe=0;Oe<G.locationSize;Oe++)d(G.location+Oe,de.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)u(G.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let Oe=0;Oe<G.locationSize;Oe++)S(G.location+Oe,_e/G.locationSize,q,he,Re*Q,(be+_e/G.locationSize*Oe)*Q,ge)}else{if(ce.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)d(G.location+de,ce.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let de=0;de<G.locationSize;de++)u(G.location+de);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let de=0;de<G.locationSize;de++)S(G.location+de,_e/G.locationSize,q,he,_e*Q,_e/G.locationSize*de*Q,ge)}}else if(H!==void 0){const he=H[J];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(G.location,he);break;case 3:s.vertexAttrib3fv(G.location,he);break;case 4:s.vertexAttrib4fv(G.location,he);break;default:s.vertexAttrib1fv(G.location,he)}}}}E()}function L(){C();for(const v in n){const T=n[v];for(const k in T){const z=T[k];for(const X in z)h(z[X].object),delete z[X];delete T[k]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const T=n[v.id];for(const k in T){const z=T[k];for(const X in z)h(z[X].object),delete z[X];delete T[k]}delete n[v.id]}function y(v){for(const T in n){const k=n[T];if(k[v.id]===void 0)continue;const z=k[v.id];for(const X in z)h(z[X].object),delete z[X];delete k[v.id]}}function C(){W(),a=!0,r!==i&&(r=i,c(r.object))}function W(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:W,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:u,disableUnusedAttributes:E}}function wu(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,p){p!==0&&(s.drawArraysInstanced(n,c,h,p),t.update(h,n,p))}function o(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let f=0;for(let g=0;g<p;g++)f+=h[g];t.update(f,n,1)}function l(c,h,p,m){if(p===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,m,0,p);let g=0;for(let _=0;_<p;_++)g+=h[_];for(let _=0;_<m.length;_++)t.update(g,n,m[_])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Au(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==zt&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const C=y===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==rn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==nn&&!C)}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(m===!0){const y=e.get("EXT_clip_control");y.clipControlEXT(y.LOWER_LEFT_EXT,y.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:L,maxSamples:w}}function Cu(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Cn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const f=p.length!==0||m||n!==0||i;return i=m,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=h(p,m,0)},this.setState=function(p,m,f){const g=p.clippingPlanes,_=p.clipIntersection,u=p.clipShadows,d=s.get(p);if(!i||g===null||g.length===0||r&&!u)r?h(null):c();else{const E=r?0:n,S=E*4;let M=d.clippingState||null;l.value=M,M=h(g,m,S,f);for(let L=0;L!==S;++L)M[L]=t[L];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,m,f,g){const _=p!==null?p.length:0;let u=null;if(_!==0){if(u=l.value,g!==!0||u===null){const d=f+_*4,E=m.matrixWorldInverse;o.getNormalMatrix(E),(u===null||u.length<d)&&(u=new Float32Array(d));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(p[S]).applyMatrix4(E,o),a.normal.toArray(u,M),u[M+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}function Ru(s){let e=new WeakMap;function t(a,o){return o===mr?a.mapping=ri:o===gr&&(a.mapping=ai),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mr||o===gr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zc(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class nl extends Qo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ei=4,Za=[.125,.215,.35,.446,.526,.582],Ln=20,$s=new nl,Ja=new Ue;let Ks=null,Zs=0,Js=0,js=!1;const Rn=(1+Math.sqrt(5))/2,Jn=1/Rn,ja=[new P(-Rn,Jn,0),new P(Rn,Jn,0),new P(-Jn,0,Rn),new P(Jn,0,Rn),new P(0,Rn,-Jn),new P(0,Rn,Jn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ks=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Js=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=no(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=to(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ks,Zs,Js),this._renderer.xr.enabled=js,e.scissorTest=!1,Ji(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ri||e.mapping===ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ks=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Js=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:bi,format:zt,colorSpace:Mn,depthBuffer:!1},i=eo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pu(r)),this._blurMaterial=Lu(r,e,t)}return i}_compileMaterial(e){const t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,$s)}_sceneToCubeUV(e,t,n,i){const o=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(Ja),h.toneMapping=vn,h.autoClear=!1;const f=new tn({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),g=new Le(new Wt,f);let _=!1;const u=e.background;u?u.isColor&&(f.color.copy(u),e.background=null,_=!0):(f.color.copy(Ja),_=!0);for(let d=0;d<6;d++){const E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const S=this._cubeSize;Ji(i,E*S,d>2?S:0,S,S),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=u}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ri||e.mapping===ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=no()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=to());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ji(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,$s)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ja[(i-r-1)%ja.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new Le(this._lodPlanes[i],c),m=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ln-1),_=r/g,u=isFinite(r)?1+Math.floor(h*_):Ln;u>Ln&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Ln}`);const d=[];let E=0;for(let y=0;y<Ln;++y){const C=y/_,W=Math.exp(-C*C/2);d.push(W),y===0?E+=W:y<u&&(E+=2*W)}for(let y=0;y<d.length;y++)d[y]=d[y]/E;m.envMap.value=e.texture,m.samples.value=u,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:S}=this;m.dTheta.value=g,m.mipInt.value=S-n;const M=this._sizeLods[i],L=3*M*(i>S-ei?i-S+ei:0),w=4*(this._cubeSize-M);Ji(t,L,w,3*M,2*M),l.setRenderTarget(t),l.render(p,$s)}}function Pu(s){const e=[],t=[],n=[];let i=s;const r=s-ei+1+Za.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ei?l=Za[a-s+ei-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,p=1+c,m=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,g=6,_=3,u=2,d=1,E=new Float32Array(_*g*f),S=new Float32Array(u*g*f),M=new Float32Array(d*g*f);for(let w=0;w<f;w++){const y=w%3*2/3-1,C=w>2?0:-1,W=[y,C,0,y+2/3,C,0,y+2/3,C+1,0,y,C,0,y+2/3,C+1,0,y,C+1,0];E.set(W,_*g*w),S.set(m,u*g*w);const v=[w,w,w,w,w,w];M.set(v,d*g*w)}const L=new It;L.setAttribute("position",new Xt(E,_)),L.setAttribute("uv",new Xt(S,u)),L.setAttribute("faceIndex",new Xt(M,d)),e.push(L),i>ei&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eo(s,e,t){const n=new Fn(s,e,t);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ji(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Lu(s,e,t){const n=new Float32Array(Ln),i=new P(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ia(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function to(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ia(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function no(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function ia(){return`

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
	`}function Du(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mr||l===gr,h=l===ri||l===ai;if(c||h){let p=e.get(o);const m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new Qa(s)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Qa(s)),p=c?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Iu(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uu(s,e,t,n){const i={},r=new WeakMap;function a(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);for(const g in m.morphAttributes){const _=m.morphAttributes[g];for(let u=0,d=_.length;u<d;u++)e.remove(_[u])}m.removeEventListener("dispose",a),delete i[m.id];const f=r.get(m);f&&(e.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(p,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function l(p){const m=p.attributes;for(const g in m)e.update(m[g],s.ARRAY_BUFFER);const f=p.morphAttributes;for(const g in f){const _=f[g];for(let u=0,d=_.length;u<d;u++)e.update(_[u],s.ARRAY_BUFFER)}}function c(p){const m=[],f=p.index,g=p.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let S=0,M=E.length;S<M;S+=3){const L=E[S+0],w=E[S+1],y=E[S+2];m.push(L,w,w,y,y,L)}}else if(g!==void 0){const E=g.array;_=g.version;for(let S=0,M=E.length/3-1;S<M;S+=3){const L=S+0,w=S+1,y=S+2;m.push(L,w,w,y,y,L)}}else return;const u=new(Xo(m)?Jo:Zo)(m,1);u.version=_;const d=r.get(p);d&&e.remove(d),r.set(p,u)}function h(p){const m=r.get(p);if(m){const f=p.index;f!==null&&m.version<f.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function Nu(s,e,t){let n;function i(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){s.drawElements(n,f,r,m*a),t.update(f,n,1)}function c(m,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,m*a,g),t.update(f,n,g))}function h(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,g);let u=0;for(let d=0;d<g;d++)u+=f[d];t.update(u,n,1)}function p(m,f,g,_){if(g===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<m.length;d++)c(m[d]/a,f[d],_[d]);else{u.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,_,0,g);let d=0;for(let E=0;E<g;E++)d+=f[E];for(let E=0;E<_.length;E++)t.update(d,n,_[E])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Fu(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ou(s,e,t){const n=new WeakMap,i=new Ze;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let m=n.get(o);if(m===void 0||m.count!==p){let v=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;m!==void 0&&m.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),u===!0&&(M=3);let L=o.attributes.position.count*M,w=1;L>e.maxTextureSize&&(w=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const y=new Float32Array(L*w*4*p),C=new Yo(y,L,w,p);C.type=nn,C.needsUpdate=!0;const W=M*4;for(let T=0;T<p;T++){const k=d[T],z=E[T],X=S[T],K=L*w*4*T;for(let H=0;H<k.count;H++){const J=H*W;g===!0&&(i.fromBufferAttribute(k,H),y[K+J+0]=i.x,y[K+J+1]=i.y,y[K+J+2]=i.z,y[K+J+3]=0),_===!0&&(i.fromBufferAttribute(z,H),y[K+J+4]=i.x,y[K+J+5]=i.y,y[K+J+6]=i.z,y[K+J+7]=0),u===!0&&(i.fromBufferAttribute(X,H),y[K+J+8]=i.x,y[K+J+9]=i.y,y[K+J+10]=i.z,y[K+J+11]=X.itemSize===4?i.w:1)}}m={count:p,texture:C,size:new ae(L,w)},n.set(o,m),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let u=0;u<c.length;u++)g+=c[u];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function Bu(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,p=e.get(l,h);if(i.get(p)!==c&&(e.update(p),i.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;i.get(m)!==c&&(m.update(),i.set(m,c))}return p}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class il extends yt{constructor(e,t,n,i,r,a,o,l,c,h=ni){if(h!==ni&&h!==li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ni&&(n=Nn),n===void 0&&h===li&&(n=oi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dt,this.minFilter=l!==void 0?l:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const sl=new yt,io=new il(1,1),rl=new Yo,al=new bc,ol=new el,so=[],ro=[],ao=new Float32Array(16),oo=new Float32Array(9),lo=new Float32Array(4);function di(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=so[i];if(r===void 0&&(r=new Float32Array(i),so[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ct(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ms(s,e){let t=ro[e];t===void 0&&(t=new Int32Array(e),ro[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ku(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;s.uniform2fv(this.addr,e),ct(t,e)}}function Hu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(lt(t,e))return;s.uniform3fv(this.addr,e),ct(t,e)}}function Vu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;s.uniform4fv(this.addr,e),ct(t,e)}}function Gu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;lo.set(n),s.uniformMatrix2fv(this.addr,!1,lo),ct(t,n)}}function Wu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;oo.set(n),s.uniformMatrix3fv(this.addr,!1,oo),ct(t,n)}}function Xu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;ao.set(n),s.uniformMatrix4fv(this.addr,!1,ao),ct(t,n)}}function qu(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;s.uniform2iv(this.addr,e),ct(t,e)}}function $u(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;s.uniform3iv(this.addr,e),ct(t,e)}}function Ku(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;s.uniform4iv(this.addr,e),ct(t,e)}}function Zu(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ju(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;s.uniform2uiv(this.addr,e),ct(t,e)}}function ju(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;s.uniform3uiv(this.addr,e),ct(t,e)}}function Qu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;s.uniform4uiv(this.addr,e),ct(t,e)}}function ef(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(io.compareFunction=Wo,r=io):r=sl,t.setTexture2D(e||r,i)}function tf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||al,i)}function nf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ol,i)}function sf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rl,i)}function rf(s){switch(s){case 5126:return ku;case 35664:return zu;case 35665:return Hu;case 35666:return Vu;case 35674:return Gu;case 35675:return Wu;case 35676:return Xu;case 5124:case 35670:return qu;case 35667:case 35671:return Yu;case 35668:case 35672:return $u;case 35669:case 35673:return Ku;case 5125:return Zu;case 36294:return Ju;case 36295:return ju;case 36296:return Qu;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return sf}}function af(s,e){s.uniform1fv(this.addr,e)}function of(s,e){const t=di(e,this.size,2);s.uniform2fv(this.addr,t)}function lf(s,e){const t=di(e,this.size,3);s.uniform3fv(this.addr,t)}function cf(s,e){const t=di(e,this.size,4);s.uniform4fv(this.addr,t)}function hf(s,e){const t=di(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function df(s,e){const t=di(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uf(s,e){const t=di(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ff(s,e){s.uniform1iv(this.addr,e)}function pf(s,e){s.uniform2iv(this.addr,e)}function mf(s,e){s.uniform3iv(this.addr,e)}function gf(s,e){s.uniform4iv(this.addr,e)}function vf(s,e){s.uniform1uiv(this.addr,e)}function _f(s,e){s.uniform2uiv(this.addr,e)}function xf(s,e){s.uniform3uiv(this.addr,e)}function Mf(s,e){s.uniform4uiv(this.addr,e)}function Sf(s,e,t){const n=this.cache,i=e.length,r=ms(t,i);lt(n,r)||(s.uniform1iv(this.addr,r),ct(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||sl,r[a])}function yf(s,e,t){const n=this.cache,i=e.length,r=ms(t,i);lt(n,r)||(s.uniform1iv(this.addr,r),ct(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||al,r[a])}function bf(s,e,t){const n=this.cache,i=e.length,r=ms(t,i);lt(n,r)||(s.uniform1iv(this.addr,r),ct(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||ol,r[a])}function Tf(s,e,t){const n=this.cache,i=e.length,r=ms(t,i);lt(n,r)||(s.uniform1iv(this.addr,r),ct(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||rl,r[a])}function Ef(s){switch(s){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return df;case 35676:return uf;case 5124:case 35670:return ff;case 35667:case 35671:return pf;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return _f;case 36295:return xf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Tf}}class wf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rf(t.type)}}class Af{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ef(t.type)}}class Cf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Qs=/(\w+)(\])?(\[|\.)?/g;function co(s,e){s.seq.push(e),s.map[e.id]=e}function Rf(s,e,t){const n=s.name,i=n.length;for(Qs.lastIndex=0;;){const r=Qs.exec(n),a=Qs.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){co(t,c===void 0?new wf(o,s,e):new Af(o,s,e));break}else{let p=t.map[o];p===void 0&&(p=new Cf(o),co(t,p)),t=p}}}class os{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Rf(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function ho(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Pf=37297;let Lf=0;function Df(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function If(s){const e=qe.getPrimaries(qe.workingColorSpace),t=qe.getPrimaries(s);let n;switch(e===t?n="":e===hs&&t===cs?n="LinearDisplayP3ToLinearSRGB":e===cs&&t===hs&&(n="LinearSRGBToLinearDisplayP3"),s){case Mn:case ps:return[n,"LinearTransferOETF"];case Ht:case ea:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function uo(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Df(s.getShaderSource(e),a)}else return i}function Uf(s,e){const t=If(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Nf(s,e){let t;switch(e){case Zl:t="Linear";break;case Jl:t="Reinhard";break;case jl:t="Cineon";break;case Lo:t="ACESFilmic";break;case ec:t="AgX";break;case tc:t="Neutral";break;case Ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ji=new P;function Ff(){qe.getLuminanceCoefficients(ji);const s=ji.x.toFixed(4),e=ji.y.toFixed(4),t=ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Of(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xi).join(`
`)}function Bf(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kf(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function xi(s){return s!==""}function fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function po(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zf=/^[ \t]*#include +<([\w\d./]+)>/gm;function qr(s){return s.replace(zf,Vf)}const Hf=new Map;function Vf(s,e){let t=De[e];if(t===void 0){const n=Hf.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qr(t)}const Gf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mo(s){return s.replace(Gf,Wf)}function Wf(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function go(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Xf(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===en&&(e="SHADOWMAP_TYPE_VSM"),e}function qf(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ri:case ai:e="ENVMAP_TYPE_CUBE";break;case fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yf(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ai:e="ENVMAP_MODE_REFRACTION";break}return e}function $f(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Po:e="ENVMAP_BLENDING_MULTIPLY";break;case $l:e="ENVMAP_BLENDING_MIX";break;case Kl:e="ENVMAP_BLENDING_ADD";break}return e}function Kf(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Zf(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Xf(t),c=qf(t),h=Yf(t),p=$f(t),m=Kf(t),f=Of(t),g=Bf(r),_=i.createProgram();let u,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xi).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xi).join(`
`),d.length>0&&(d+=`
`)):(u=[go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xi).join(`
`),d=[go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?De.tonemapping_pars_fragment:"",t.toneMapping!==vn?Nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Uf("linearToOutputTexel",t.outputColorSpace),Ff(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xi).join(`
`)),a=qr(a),a=fo(a,t),a=po(a,t),o=qr(o),o=fo(o,t),o=po(o,t),a=mo(a),o=mo(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,u=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",t.glslVersion===Da?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=E+u+a,M=E+d+o,L=ho(i,i.VERTEX_SHADER,S),w=ho(i,i.FRAGMENT_SHADER,M);i.attachShader(_,L),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function y(T){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(L).trim(),X=i.getShaderInfoLog(w).trim();let K=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,w);else{const J=uo(i,L,"vertex"),G=uo(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+J+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||X==="")&&(H=!1);H&&(T.diagnostics={runnable:K,programLog:k,vertexShader:{log:z,prefix:u},fragmentShader:{log:X,prefix:d}})}i.deleteShader(L),i.deleteShader(w),C=new os(i,_),W=kf(i,_)}let C;this.getUniforms=function(){return C===void 0&&y(this),C};let W;this.getAttributes=function(){return W===void 0&&y(this),W};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Pf)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lf++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}let Jf=0;class jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Qf(e),t.set(e,n)),n}}class Qf{constructor(e){this.id=Jf++,this.code=e,this.usedTimes=0}}function ep(s,e,t,n,i,r,a){const o=new $o,l=new jf,c=new Set,h=[],p=i.logarithmicDepthBuffer,m=i.reverseDepthBuffer,f=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,T,k,z,X){const K=z.fog,H=X.geometry,J=v.isMeshStandardMaterial?z.environment:null,G=(v.isMeshStandardMaterial?t:e).get(v.envMap||J),ce=G&&G.mapping===fs?G.image.height:null,he=_[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const _e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ve=_e!==void 0?_e.length:0;let Ye=0;H.morphAttributes.position!==void 0&&(Ye=1),H.morphAttributes.normal!==void 0&&(Ye=2),H.morphAttributes.color!==void 0&&(Ye=3);let q,Q,ge,de;if(he){const _t=Gt[he];q=_t.vertexShader,Q=_t.fragmentShader}else q=v.vertexShader,Q=v.fragmentShader,l.update(v),ge=l.getVertexShaderID(v),de=l.getFragmentShaderID(v);const Re=s.getRenderTarget(),be=X.isInstancedMesh===!0,Oe=X.isBatchedMesh===!0,Ke=!!v.map,Be=!!v.matcap,R=!!G,bt=!!v.aoMap,Ne=!!v.lightMap,ze=!!v.bumpMap,Ee=!!v.normalMap,je=!!v.displacementMap,Ce=!!v.emissiveMap,A=!!v.metalnessMap,x=!!v.roughnessMap,F=v.anisotropy>0,$=v.clearcoat>0,j=v.dispersion>0,Y=v.iridescence>0,xe=v.sheen>0,ie=v.transmission>0,ue=F&&!!v.anisotropyMap,He=$&&!!v.clearcoatMap,ee=$&&!!v.clearcoatNormalMap,fe=$&&!!v.clearcoatRoughnessMap,we=Y&&!!v.iridescenceMap,Ae=Y&&!!v.iridescenceThicknessMap,pe=xe&&!!v.sheenColorMap,Fe=xe&&!!v.sheenRoughnessMap,Pe=!!v.specularMap,Je=!!v.specularColorMap,D=!!v.specularIntensityMap,oe=ie&&!!v.transmissionMap,V=ie&&!!v.thicknessMap,Z=!!v.gradientMap,se=!!v.alphaMap,le=v.alphaTest>0,ke=!!v.alphaHash,rt=!!v.extensions;let vt=vn;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(vt=s.toneMapping);const Ge={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:Q,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Oe,batchingColor:Oe&&X._colorsTexture!==null,instancing:be,instancingColor:be&&X.instanceColor!==null,instancingMorph:be&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Mn,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:Be,envMap:R,envMapMode:R&&G.mapping,envMapCubeUVHeight:ce,aoMap:bt,lightMap:Ne,bumpMap:ze,normalMap:Ee,displacementMap:f&&je,emissiveMap:Ce,normalMapObjectSpace:Ee&&v.normalMapType===rc,normalMapTangentSpace:Ee&&v.normalMapType===Go,metalnessMap:A,roughnessMap:x,anisotropy:F,anisotropyMap:ue,clearcoat:$,clearcoatMap:He,clearcoatNormalMap:ee,clearcoatRoughnessMap:fe,dispersion:j,iridescence:Y,iridescenceMap:we,iridescenceThicknessMap:Ae,sheen:xe,sheenColorMap:pe,sheenRoughnessMap:Fe,specularMap:Pe,specularColorMap:Je,specularIntensityMap:D,transmission:ie,transmissionMap:oe,thicknessMap:V,gradientMap:Z,opaque:v.transparent===!1&&v.blending===ti&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:le,alphaHash:ke,combine:v.combine,mapUv:Ke&&u(v.map.channel),aoMapUv:bt&&u(v.aoMap.channel),lightMapUv:Ne&&u(v.lightMap.channel),bumpMapUv:ze&&u(v.bumpMap.channel),normalMapUv:Ee&&u(v.normalMap.channel),displacementMapUv:je&&u(v.displacementMap.channel),emissiveMapUv:Ce&&u(v.emissiveMap.channel),metalnessMapUv:A&&u(v.metalnessMap.channel),roughnessMapUv:x&&u(v.roughnessMap.channel),anisotropyMapUv:ue&&u(v.anisotropyMap.channel),clearcoatMapUv:He&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:ee&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&u(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&u(v.sheenRoughnessMap.channel),specularMapUv:Pe&&u(v.specularMap.channel),specularColorMapUv:Je&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:oe&&u(v.transmissionMap.channel),thicknessMapUv:V&&u(v.thicknessMap.channel),alphaMapUv:se&&u(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ee||F),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!H.attributes.uv&&(Ke||se),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:m,skinning:X.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Ye,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Lt,flipSided:v.side===St,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:rt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&v.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function E(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)T.push(k),T.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(S(T,v),M(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function S(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function M(v,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.alphaToCoverage&&o.enable(20),v.push(o.mask)}function L(v){const T=_[v.type];let k;if(T){const z=Gt[T];k=Fc.clone(z.uniforms)}else k=v.uniforms;return k}function w(v,T){let k;for(let z=0,X=h.length;z<X;z++){const K=h[z];if(K.cacheKey===T){k=K,++k.usedTimes;break}}return k===void 0&&(k=new Zf(s,T,v,r),h.push(k)),k}function y(v){if(--v.usedTimes===0){const T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function W(){l.dispose()}return{getParameters:d,getProgramCacheKey:E,getUniforms:L,acquireProgram:w,releaseProgram:y,releaseShaderCache:C,programs:h,dispose:W}}function tp(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function np(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function vo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _o(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(p,m,f,g,_,u){let d=s[e];return d===void 0?(d={id:p.id,object:p,geometry:m,material:f,groupOrder:g,renderOrder:p.renderOrder,z:_,group:u},s[e]=d):(d.id=p.id,d.object=p,d.geometry=m,d.material=f,d.groupOrder=g,d.renderOrder=p.renderOrder,d.z=_,d.group=u),e++,d}function o(p,m,f,g,_,u){const d=a(p,m,f,g,_,u);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function l(p,m,f,g,_,u){const d=a(p,m,f,g,_,u);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function c(p,m){t.length>1&&t.sort(p||np),n.length>1&&n.sort(m||vo),i.length>1&&i.sort(m||vo)}function h(){for(let p=e,m=s.length;p<m;p++){const f=s[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function ip(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new _o,s.set(n,[a])):i>=r.length?(a=new _o,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function sp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ue};break;case"SpotLight":t={position:new P,direction:new P,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function rp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ap=0;function op(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lp(s){const e=new sp,t=rp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new tt,a=new tt;function o(c){let h=0,p=0,m=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,_=0,u=0,d=0,E=0,S=0,M=0,L=0,w=0,y=0;c.sort(op);for(let W=0,v=c.length;W<v;W++){const T=c[W],k=T.color,z=T.intensity,X=T.distance,K=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=k.r*z,p+=k.g*z,m+=k.b*z;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],z);y++}else if(T.isDirectionalLight){const H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,G=t.get(T);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=T.shadow.matrix,E++}n.directional[f]=H,f++}else if(T.isSpotLight){const H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(k).multiplyScalar(z),H.distance=X,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[_]=H;const J=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,J.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,T.castShadow){const G=t.get(T);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,M++}_++}else if(T.isRectAreaLight){const H=e.get(T);H.color.copy(k).multiplyScalar(z),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[u]=H,u++}else if(T.isPointLight){const H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){const J=T.shadow,G=t.get(T);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=H,g++}else if(T.isHemisphereLight){const H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(z),H.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[d]=H,d++}}u>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=m;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==u||C.hemiLength!==d||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==M||C.numSpotMaps!==L||C.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=u,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=y,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=u,C.hemiLength=d,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=M,C.numSpotMaps=L,C.numLightProbes=y,n.version=ap++)}function l(c,h){let p=0,m=0,f=0,g=0,_=0;const u=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){const S=c[d];if(S.isDirectionalLight){const M=n.directional[p];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(u),p++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(u),f++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const M=n.point[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),m++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(u),_++}}}return{setup:o,setupView:l,state:n}}function xo(s){const e=new lp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cp(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new xo(s),e.set(i,[o])):r>=a.length?(o=new xo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class hp extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dp extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fp=`uniform sampler2D shadow_pass;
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
}`;function pp(s,e,t){let n=new na;const i=new ae,r=new ae,a=new Ze,o=new hp({depthPacking:sc}),l=new dp,c={},h=t.maxTextureSize,p={[_n]:St,[St]:_n,[Lt]:Lt},m=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:up,fragmentShader:fp}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Le(g,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let d=this.type;this.render=function(w,y,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;const W=s.getRenderTarget(),v=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),k=s.state;k.setBlending(gn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=d!==en&&this.type===en,X=d===en&&this.type!==en;for(let K=0,H=w.length;K<H;K++){const J=w[K],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ce=G.getFrameExtents();if(i.multiply(ce),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,G.mapSize.y=r.y)),G.map===null||z===!0||X===!0){const _e=this.type!==en?{minFilter:Dt,magFilter:Dt}:{};G.map!==null&&G.map.dispose(),G.map=new Fn(i.x,i.y,_e),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const he=G.getViewportCount();for(let _e=0;_e<he;_e++){const Ve=G.getViewport(_e);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),k.viewport(a),G.updateMatrices(J,_e),n=G.getFrustum(),M(y,C,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===en&&E(G,C),G.needsUpdate=!1}d=this.type,u.needsUpdate=!1,s.setRenderTarget(W,v,T)};function E(w,y){const C=e.update(_);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(i.x,i.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,C,m,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,C,f,_,null)}function S(w,y,C,W){let v=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)v=T;else if(v=C.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const k=v.uuid,z=y.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let K=X[z];K===void 0&&(K=v.clone(),X[z]=K,y.addEventListener("dispose",L)),v=K}if(v.visible=y.visible,v.wireframe=y.wireframe,W===en?v.side=y.shadowSide!==null?y.shadowSide:y.side:v.side=y.shadowSide!==null?y.shadowSide:p[y.side],v.alphaMap=y.alphaMap,v.alphaTest=y.alphaTest,v.map=y.map,v.clipShadows=y.clipShadows,v.clippingPlanes=y.clippingPlanes,v.clipIntersection=y.clipIntersection,v.displacementMap=y.displacementMap,v.displacementScale=y.displacementScale,v.displacementBias=y.displacementBias,v.wireframeLinewidth=y.wireframeLinewidth,v.linewidth=y.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=s.properties.get(v);k.light=C}return v}function M(w,y,C,W,v){if(w.visible===!1)return;if(w.layers.test(y.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===en)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const z=e.update(w),X=w.material;if(Array.isArray(X)){const K=z.groups;for(let H=0,J=K.length;H<J;H++){const G=K[H],ce=X[G.materialIndex];if(ce&&ce.visible){const he=S(w,ce,W,v);w.onBeforeShadow(s,w,y,C,z,he,G),s.renderBufferDirect(C,null,z,he,w,G),w.onAfterShadow(s,w,y,C,z,he,G)}}}else if(X.visible){const K=S(w,X,W,v);w.onBeforeShadow(s,w,y,C,z,K,null),s.renderBufferDirect(C,null,z,K,w,null),w.onAfterShadow(s,w,y,C,z,K,null)}}const k=w.children;for(let z=0,X=k.length;z<X;z++)M(k[z],y,C,W,v)}function L(w){w.target.removeEventListener("dispose",L);for(const C in c){const W=c[C],v=w.target.uuid;v in W&&(W[v].dispose(),delete W[v])}}}const mp={[lr]:cr,[hr]:fr,[dr]:pr,[si]:ur,[cr]:lr,[fr]:hr,[pr]:dr,[ur]:si};function gp(s){function e(){let D=!1;const oe=new Ze;let V=null;const Z=new Ze(0,0,0,0);return{setMask:function(se){V!==se&&!D&&(s.colorMask(se,se,se,se),V=se)},setLocked:function(se){D=se},setClear:function(se,le,ke,rt,vt){vt===!0&&(se*=rt,le*=rt,ke*=rt),oe.set(se,le,ke,rt),Z.equals(oe)===!1&&(s.clearColor(se,le,ke,rt),Z.copy(oe))},reset:function(){D=!1,V=null,Z.set(-1,0,0,0)}}}function t(){let D=!1,oe=!1,V=null,Z=null,se=null;return{setReversed:function(le){oe=le},setTest:function(le){le?ge(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(le){V!==le&&!D&&(s.depthMask(le),V=le)},setFunc:function(le){if(oe&&(le=mp[le]),Z!==le){switch(le){case lr:s.depthFunc(s.NEVER);break;case cr:s.depthFunc(s.ALWAYS);break;case hr:s.depthFunc(s.LESS);break;case si:s.depthFunc(s.LEQUAL);break;case dr:s.depthFunc(s.EQUAL);break;case ur:s.depthFunc(s.GEQUAL);break;case fr:s.depthFunc(s.GREATER);break;case pr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=le}},setLocked:function(le){D=le},setClear:function(le){se!==le&&(s.clearDepth(le),se=le)},reset:function(){D=!1,V=null,Z=null,se=null}}}function n(){let D=!1,oe=null,V=null,Z=null,se=null,le=null,ke=null,rt=null,vt=null;return{setTest:function(Ge){D||(Ge?ge(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(Ge){oe!==Ge&&!D&&(s.stencilMask(Ge),oe=Ge)},setFunc:function(Ge,_t,$t){(V!==Ge||Z!==_t||se!==$t)&&(s.stencilFunc(Ge,_t,$t),V=Ge,Z=_t,se=$t)},setOp:function(Ge,_t,$t){(le!==Ge||ke!==_t||rt!==$t)&&(s.stencilOp(Ge,_t,$t),le=Ge,ke=_t,rt=$t)},setLocked:function(Ge){D=Ge},setClear:function(Ge){vt!==Ge&&(s.clearStencil(Ge),vt=Ge)},reset:function(){D=!1,oe=null,V=null,Z=null,se=null,le=null,ke=null,rt=null,vt=null}}}const i=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},p=new WeakMap,m=[],f=null,g=!1,_=null,u=null,d=null,E=null,S=null,M=null,L=null,w=new Ue(0,0,0),y=0,C=!1,W=null,v=null,T=null,k=null,z=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=H>=1):J.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=H>=2);let G=null,ce={};const he=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Ve=new Ze().fromArray(he),Ye=new Ze().fromArray(_e);function q(D,oe,V,Z){const se=new Uint8Array(4),le=s.createTexture();s.bindTexture(D,le),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<V;ke++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,se):s.texImage2D(oe+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,se);return le}const Q={};Q[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),r.setFunc(si),Ne(!1),ze(wa),ge(s.CULL_FACE),R(gn);function ge(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function de(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Re(D,oe){return h[D]!==oe?(s.bindFramebuffer(D,oe),h[D]=oe,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function be(D,oe){let V=m,Z=!1;if(D){V=p.get(oe),V===void 0&&(V=[],p.set(oe,V));const se=D.textures;if(V.length!==se.length||V[0]!==s.COLOR_ATTACHMENT0){for(let le=0,ke=se.length;le<ke;le++)V[le]=s.COLOR_ATTACHMENT0+le;V.length=se.length,Z=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,Z=!0);Z&&s.drawBuffers(V)}function Oe(D){return f!==D?(s.useProgram(D),f=D,!0):!1}const Ke={[Pn]:s.FUNC_ADD,[Ll]:s.FUNC_SUBTRACT,[Dl]:s.FUNC_REVERSE_SUBTRACT};Ke[Il]=s.MIN,Ke[Ul]=s.MAX;const Be={[Nl]:s.ZERO,[Fl]:s.ONE,[Ol]:s.SRC_COLOR,[ar]:s.SRC_ALPHA,[Gl]:s.SRC_ALPHA_SATURATE,[Hl]:s.DST_COLOR,[kl]:s.DST_ALPHA,[Bl]:s.ONE_MINUS_SRC_COLOR,[or]:s.ONE_MINUS_SRC_ALPHA,[Vl]:s.ONE_MINUS_DST_COLOR,[zl]:s.ONE_MINUS_DST_ALPHA,[Wl]:s.CONSTANT_COLOR,[Xl]:s.ONE_MINUS_CONSTANT_COLOR,[ql]:s.CONSTANT_ALPHA,[Yl]:s.ONE_MINUS_CONSTANT_ALPHA};function R(D,oe,V,Z,se,le,ke,rt,vt,Ge){if(D===gn){g===!0&&(de(s.BLEND),g=!1);return}if(g===!1&&(ge(s.BLEND),g=!0),D!==Pl){if(D!==_||Ge!==C){if((u!==Pn||S!==Pn)&&(s.blendEquation(s.FUNC_ADD),u=Pn,S=Pn),Ge)switch(D){case ti:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Aa:s.blendFunc(s.ONE,s.ONE);break;case Ca:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ra:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Aa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ca:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ra:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}d=null,E=null,M=null,L=null,w.set(0,0,0),y=0,_=D,C=Ge}return}se=se||oe,le=le||V,ke=ke||Z,(oe!==u||se!==S)&&(s.blendEquationSeparate(Ke[oe],Ke[se]),u=oe,S=se),(V!==d||Z!==E||le!==M||ke!==L)&&(s.blendFuncSeparate(Be[V],Be[Z],Be[le],Be[ke]),d=V,E=Z,M=le,L=ke),(rt.equals(w)===!1||vt!==y)&&(s.blendColor(rt.r,rt.g,rt.b,vt),w.copy(rt),y=vt),_=D,C=!1}function bt(D,oe){D.side===Lt?de(s.CULL_FACE):ge(s.CULL_FACE);let V=D.side===St;oe&&(V=!V),Ne(V),D.blending===ti&&D.transparent===!1?R(gn):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),i.setMask(D.colorWrite);const Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){W!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),W=D)}function ze(D){D!==Al?(ge(s.CULL_FACE),D!==v&&(D===wa?s.cullFace(s.BACK):D===Cl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),v=D}function Ee(D){D!==T&&(K&&s.lineWidth(D),T=D)}function je(D,oe,V){D?(ge(s.POLYGON_OFFSET_FILL),(k!==oe||z!==V)&&(s.polygonOffset(oe,V),k=oe,z=V)):de(s.POLYGON_OFFSET_FILL)}function Ce(D){D?ge(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+X-1),G!==D&&(s.activeTexture(D),G=D)}function x(D,oe,V){V===void 0&&(G===null?V=s.TEXTURE0+X-1:V=G);let Z=ce[V];Z===void 0&&(Z={type:void 0,texture:void 0},ce[V]=Z),(Z.type!==D||Z.texture!==oe)&&(G!==V&&(s.activeTexture(V),G=V),s.bindTexture(D,oe||Q[D]),Z.type=D,Z.texture=oe)}function F(){const D=ce[G];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(D){Ve.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ve.copy(D))}function pe(D){Ye.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ye.copy(D))}function Fe(D,oe){let V=l.get(oe);V===void 0&&(V=new WeakMap,l.set(oe,V));let Z=V.get(D);Z===void 0&&(Z=s.getUniformBlockIndex(oe,D.name),V.set(D,Z))}function Pe(D,oe){const Z=l.get(oe).get(D);o.get(oe)!==Z&&(s.uniformBlockBinding(oe,Z,D.__bindingPointIndex),o.set(oe,Z))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},G=null,ce={},h={},p=new WeakMap,m=[],f=null,g=!1,_=null,u=null,d=null,E=null,S=null,M=null,L=null,w=new Ue(0,0,0),y=0,C=!1,W=null,v=null,T=null,k=null,z=null,Ve.set(0,0,s.canvas.width,s.canvas.height),Ye.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:ge,disable:de,bindFramebuffer:Re,drawBuffers:be,useProgram:Oe,setBlending:R,setMaterial:bt,setFlipSided:Ne,setCullFace:ze,setLineWidth:Ee,setPolygonOffset:je,setScissorTest:Ce,activeTexture:A,bindTexture:x,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:fe,texImage3D:we,updateUBOMapping:Fe,uniformBlockBinding:Pe,texStorage2D:He,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:ie,compressedTexSubImage3D:ue,scissor:Ae,viewport:pe,reset:Je}}function Mo(s,e,t,n){const i=vp(n);switch(t){case Fo:return s*e;case Bo:return s*e;case ko:return s*e*2;case zo:return s*e/i.components*i.byteLength;case Jr:return s*e/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case jr:return s*e*2/i.components*i.byteLength;case Oo:return s*e*3/i.components*i.byteLength;case zt:return s*e*4/i.components*i.byteLength;case Qr:return s*e*4/i.components*i.byteLength;case ts:case ns:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case is:case ss:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mr:case yr:return Math.max(s,16)*Math.max(e,8)/4;case xr:case Sr:return Math.max(s,8)*Math.max(e,8)/2;case br:case Tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ar:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Rr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ir:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ur:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nr:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Or:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Br:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case rs:case zr:case Hr:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vo:case Vr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Gr:case Wr:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vp(s){switch(s){case rn:case Io:return{byteLength:1,components:1};case yi:case Uo:case bi:return{byteLength:2,components:1};case Kr:case Zr:return{byteLength:2,components:4};case Nn:case $r:case nn:return{byteLength:4,components:1};case No:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function _p(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap;let p;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):us("canvas")}function _(A,x,F){let $=1;const j=Ce(A);if((j.width>F||j.height>F)&&($=F/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor($*j.width),xe=Math.floor($*j.height);p===void 0&&(p=g(Y,xe));const ie=x?g(Y,xe):p;return ie.width=Y,ie.height=xe,ie.getContext("2d").drawImage(A,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+xe+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function u(A){return A.generateMipmaps&&A.minFilter!==Dt&&A.minFilter!==Bt}function d(A){s.generateMipmap(A)}function E(A,x,F,$,j=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),x===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),x===s.RGBA){const xe=j?ls:qe.getTransfer($);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=xe===et?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(A,x){let F;return A?x===null||x===Nn||x===oi?F=s.DEPTH24_STENCIL8:x===nn?F=s.DEPTH32F_STENCIL8:x===yi&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===oi?F=s.DEPTH_COMPONENT24:x===nn?F=s.DEPTH_COMPONENT32F:x===yi&&(F=s.DEPTH_COMPONENT16),F}function M(A,x){return u(A)===!0||A.isFramebufferTexture&&A.minFilter!==Dt&&A.minFilter!==Bt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function L(A){const x=A.target;x.removeEventListener("dispose",L),y(x),x.isVideoTexture&&h.delete(x)}function w(A){const x=A.target;x.removeEventListener("dispose",w),W(x)}function y(A){const x=n.get(A);if(x.__webglInit===void 0)return;const F=A.source,$=m.get(F);if($){const j=$[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(A),Object.keys($).length===0&&m.delete(F)}n.remove(A)}function C(A){const x=n.get(A);s.deleteTexture(x.__webglTexture);const F=A.source,$=m.get(F);delete $[x.__cacheKey],a.memory.textures--}function W(A){const x=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let j=0;j<x.__webglFramebuffer[$].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[$][j]);else s.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)s.deleteFramebuffer(x.__webglFramebuffer[$]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=A.textures;for(let $=0,j=F.length;$<j;$++){const Y=n.get(F[$]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(A)}let v=0;function T(){v=0}function k(){const A=v;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),v+=1,A}function z(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function X(A,x){const F=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(F,A,x);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function K(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Ye(F,A,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function H(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Ye(F,A,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function J(A,x){const F=n.get(A);if(A.version>0&&F.__version!==A.version){q(F,A,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}const G={[vr]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[_r]:s.MIRRORED_REPEAT},ce={[Dt]:s.NEAREST,[nc]:s.NEAREST_MIPMAP_NEAREST,[Di]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[Ts]:s.LINEAR_MIPMAP_NEAREST,[In]:s.LINEAR_MIPMAP_LINEAR},he={[ac]:s.NEVER,[uc]:s.ALWAYS,[oc]:s.LESS,[Wo]:s.LEQUAL,[lc]:s.EQUAL,[dc]:s.GEQUAL,[cc]:s.GREATER,[hc]:s.NOTEQUAL};function _e(A,x){if(x.type===nn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Bt||x.magFilter===Ts||x.magFilter===Di||x.magFilter===In||x.minFilter===Bt||x.minFilter===Ts||x.minFilter===Di||x.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,G[x.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,G[x.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,G[x.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ce[x.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Dt||x.minFilter!==Di&&x.minFilter!==In||x.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",L));const $=x.source;let j=m.get($);j===void 0&&(j={},m.set($,j));const Y=z(x);if(Y!==A.__cacheKey){j[Y]===void 0&&(j[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[Y].usedTimes++;const xe=j[A.__cacheKey];xe!==void 0&&(j[A.__cacheKey].usedTimes--,xe.usedTimes===0&&C(x)),A.__cacheKey=Y,A.__webglTexture=j[Y].texture}return F}function Ye(A,x,F){let $=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=s.TEXTURE_3D);const j=Ve(A,x),Y=x.source;t.bindTexture($,A.__webglTexture,s.TEXTURE0+F);const xe=n.get(Y);if(Y.version!==xe.__version||j===!0){t.activeTexture(s.TEXTURE0+F);const ie=qe.getPrimaries(qe.workingColorSpace),ue=x.colorSpace===mn?null:qe.getPrimaries(x.colorSpace),He=x.colorSpace===mn||ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ee=_(x.image,!1,i.maxTextureSize);ee=je(x,ee);const fe=r.convert(x.format,x.colorSpace),we=r.convert(x.type);let Ae=E(x.internalFormat,fe,we,x.colorSpace,x.isVideoTexture);_e($,x);let pe;const Fe=x.mipmaps,Pe=x.isVideoTexture!==!0,Je=xe.__version===void 0||j===!0,D=Y.dataReady,oe=M(x,ee);if(x.isDepthTexture)Ae=S(x.format===li,x.type),Je&&(Pe?t.texStorage2D(s.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,we,null));else if(x.isDataTexture)if(Fe.length>0){Pe&&Je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Fe[0].width,Fe[0].height);for(let V=0,Z=Fe.length;V<Z;V++)pe=Fe[V],Pe?D&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,we,pe.data):t.texImage2D(s.TEXTURE_2D,V,Ae,pe.width,pe.height,0,fe,we,pe.data);x.generateMipmaps=!1}else Pe?(Je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,fe,we,ee.data)):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,fe,we,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pe&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,Fe[0].width,Fe[0].height,ee.depth);for(let V=0,Z=Fe.length;V<Z;V++)if(pe=Fe[V],x.format!==zt)if(fe!==null)if(Pe){if(D)if(x.layerUpdates.size>0){const se=Mo(pe.width,pe.height,x.format,x.type);for(const le of x.layerUpdates){const ke=pe.data.subarray(le*se/pe.data.BYTES_PER_ELEMENT,(le+1)*se/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,le,pe.width,pe.height,1,fe,ke,0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pe.width,pe.height,ee.depth,fe,pe.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Ae,pe.width,pe.height,ee.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,pe.width,pe.height,ee.depth,fe,we,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,V,Ae,pe.width,pe.height,ee.depth,0,fe,we,pe.data)}else{Pe&&Je&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Fe[0].width,Fe[0].height);for(let V=0,Z=Fe.length;V<Z;V++)pe=Fe[V],x.format!==zt?fe!==null?Pe?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,V,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?D&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,we,pe.data):t.texImage2D(s.TEXTURE_2D,V,Ae,pe.width,pe.height,0,fe,we,pe.data)}else if(x.isDataArrayTexture)if(Pe){if(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,ee.width,ee.height,ee.depth),D)if(x.layerUpdates.size>0){const V=Mo(ee.width,ee.height,x.format,x.type);for(const Z of x.layerUpdates){const se=ee.data.subarray(Z*V/ee.data.BYTES_PER_ELEMENT,(Z+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,fe,we,se)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,we,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,fe,we,ee.data);else if(x.isData3DTexture)Pe?(Je&&t.texStorage3D(s.TEXTURE_3D,oe,Ae,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,we,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,fe,we,ee.data);else if(x.isFramebufferTexture){if(Je)if(Pe)t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height);else{let V=ee.width,Z=ee.height;for(let se=0;se<oe;se++)t.texImage2D(s.TEXTURE_2D,se,Ae,V,Z,0,fe,we,null),V>>=1,Z>>=1}}else if(Fe.length>0){if(Pe&&Je){const V=Ce(Fe[0]);t.texStorage2D(s.TEXTURE_2D,oe,Ae,V.width,V.height)}for(let V=0,Z=Fe.length;V<Z;V++)pe=Fe[V],Pe?D&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,fe,we,pe):t.texImage2D(s.TEXTURE_2D,V,Ae,fe,we,pe);x.generateMipmaps=!1}else if(Pe){if(Je){const V=Ce(ee);t.texStorage2D(s.TEXTURE_2D,oe,Ae,V.width,V.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,we,ee)}else t.texImage2D(s.TEXTURE_2D,0,Ae,fe,we,ee);u(x)&&d($),xe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function q(A,x,F){if(x.image.length!==6)return;const $=Ve(A,x),j=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);const Y=n.get(j);if(j.version!==Y.__version||$===!0){t.activeTexture(s.TEXTURE0+F);const xe=qe.getPrimaries(qe.workingColorSpace),ie=x.colorSpace===mn?null:qe.getPrimaries(x.colorSpace),ue=x.colorSpace===mn||xe===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const He=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!He&&!ee?fe[Z]=_(x.image[Z],!0,i.maxCubemapSize):fe[Z]=ee?x.image[Z].image:x.image[Z],fe[Z]=je(x,fe[Z]);const we=fe[0],Ae=r.convert(x.format,x.colorSpace),pe=r.convert(x.type),Fe=E(x.internalFormat,Ae,pe,x.colorSpace),Pe=x.isVideoTexture!==!0,Je=Y.__version===void 0||$===!0,D=j.dataReady;let oe=M(x,we);_e(s.TEXTURE_CUBE_MAP,x);let V;if(He){Pe&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Fe,we.width,we.height);for(let Z=0;Z<6;Z++){V=fe[Z].mipmaps;for(let se=0;se<V.length;se++){const le=V[se];x.format!==zt?Ae!==null?Pe?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,le.width,le.height,Ae,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Fe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,le.width,le.height,Ae,pe,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Fe,le.width,le.height,0,Ae,pe,le.data)}}}else{if(V=x.mipmaps,Pe&&Je){V.length>0&&oe++;const Z=Ce(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Fe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){Pe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,Ae,pe,fe[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Fe,fe[Z].width,fe[Z].height,0,Ae,pe,fe[Z].data);for(let se=0;se<V.length;se++){const ke=V[se].image[Z].image;Pe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,ke.width,ke.height,Ae,pe,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Fe,ke.width,ke.height,0,Ae,pe,ke.data)}}else{Pe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,pe,fe[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Fe,Ae,pe,fe[Z]);for(let se=0;se<V.length;se++){const le=V[se];Pe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,Ae,pe,le.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Fe,Ae,pe,le.image[Z])}}}u(x)&&d(s.TEXTURE_CUBE_MAP),Y.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Q(A,x,F,$,j,Y){const xe=r.convert(F.format,F.colorSpace),ie=r.convert(F.type),ue=E(F.internalFormat,xe,ie,F.colorSpace);if(!n.get(x).__hasExternalTextures){const ee=Math.max(1,x.width>>Y),fe=Math.max(1,x.height>>Y);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,ue,ee,fe,x.depth,0,xe,ie,null):t.texImage2D(j,Y,ue,ee,fe,0,xe,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ze(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,n.get(F).__webglTexture,0,Ne(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,j,n.get(F).__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(A,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),x.depthBuffer){const $=x.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=S(x.stencilBuffer,j),xe=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=Ne(x);ze(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Y,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,A)}else{const $=x.textures;for(let j=0;j<$.length;j++){const Y=$[j],xe=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),ue=E(Y.internalFormat,xe,ie,Y.colorSpace),He=Ne(x);F&&ze(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ue,x.width,x.height):ze(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ue,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ue,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const $=n.get(x.depthTexture).__webglTexture,j=Ne(x);if(x.depthTexture.format===ni)ze(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(x.depthTexture.format===li)ze(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Re(A){const x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=$}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");de(x.__webglFramebuffer,A)}else if(F){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=s.createRenderbuffer(),ge(x.__webglDepthbuffer[$],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ge(x.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(A,x,F){const $=n.get(A);x!==void 0&&Q($.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Re(A)}function Oe(A){const x=A.texture,F=n.get(A),$=n.get(x);A.addEventListener("dispose",w);const j=A.textures,Y=A.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=x.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let ue=0;ue<x.mipmaps.length;ue++)F.__webglFramebuffer[ie][ue]=s.createFramebuffer()}else F.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)F.__webglFramebuffer[ie]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ie=0,ue=j.length;ie<ue;ie++){const He=n.get(j[ie]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ze(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){const ue=j[ie];F.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);const He=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),fe=E(ue.internalFormat,He,ee,ue.colorSpace,A.isXRRenderTarget===!0),we=Ne(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,we,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),_e(s.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)Q(F.__webglFramebuffer[ie][ue],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ue);else Q(F.__webglFramebuffer[ie],A,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);u(x)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ie=0,ue=j.length;ie<ue;ie++){const He=j[ie],ee=n.get(He);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),_e(s.TEXTURE_2D,He),Q(F.__webglFramebuffer,A,He,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,0),u(He)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),_e(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let ue=0;ue<x.mipmaps.length;ue++)Q(F.__webglFramebuffer[ue],A,x,s.COLOR_ATTACHMENT0,ie,ue);else Q(F.__webglFramebuffer,A,x,s.COLOR_ATTACHMENT0,ie,0);u(x)&&d(ie),t.unbindTexture()}A.depthBuffer&&Re(A)}function Ke(A){const x=A.textures;for(let F=0,$=x.length;F<$;F++){const j=x[F];if(u(j)){const Y=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,xe=n.get(j).__webglTexture;t.bindTexture(Y,xe),d(Y),t.unbindTexture()}}}const Be=[],R=[];function bt(A){if(A.samples>0){if(ze(A)===!1){const x=A.textures,F=A.width,$=A.height;let j=s.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(A),ie=x.length>1;if(ie)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const He=n.get(x[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,He,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,j,s.NEAREST),l===!0&&(Be.length=0,R.length=0,Be.push(s.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(Y),R.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const He=n.get(x[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,He,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ne(A){return Math.min(i.maxSamples,A.samples)}function ze(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ee(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function je(A,x){const F=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Mn&&F!==mn&&(qe.getTransfer(F)===et?($!==zt||j!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=T,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=J,this.rebindTextures=be,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ze}function xp(s,e){function t(n,i=mn){let r;const a=qe.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===Kr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===No)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Io)return s.BYTE;if(n===Uo)return s.SHORT;if(n===yi)return s.UNSIGNED_SHORT;if(n===$r)return s.INT;if(n===Nn)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===bi)return s.HALF_FLOAT;if(n===Fo)return s.ALPHA;if(n===Oo)return s.RGB;if(n===zt)return s.RGBA;if(n===Bo)return s.LUMINANCE;if(n===ko)return s.LUMINANCE_ALPHA;if(n===ni)return s.DEPTH_COMPONENT;if(n===li)return s.DEPTH_STENCIL;if(n===zo)return s.RED;if(n===Jr)return s.RED_INTEGER;if(n===Ho)return s.RG;if(n===jr)return s.RG_INTEGER;if(n===Qr)return s.RGBA_INTEGER;if(n===ts||n===ns||n===is||n===ss)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xr||n===Mr||n===Sr||n===yr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===br||n===Tr||n===Er)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===br||n===Tr)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Er)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wr||n===Ar||n===Cr||n===Rr||n===Pr||n===Lr||n===Dr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===Br||n===kr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ar)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ir)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ur)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Or)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Br)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rs||n===zr||n===Hr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rs)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Vr||n===Gr||n===Wr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Mp extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Un extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sp={type:"move"};class er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const u=t.getJointPose(_,n),d=this._getHandJoint(c,_);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bp=`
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

}`;class Tp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new yt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xn({vertexShader:yp,fragmentShader:bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ep extends hi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,m=null,f=null,g=null;const _=new Tp,u=t.getContextAttributes();let d=null,E=null;const S=[],M=[],L=new ae;let w=null;const y=new Ct;y.layers.enable(1),y.viewport=new Ze;const C=new Ct;C.layers.enable(2),C.viewport=new Ze;const W=[y,C],v=new Mp;v.layers.enable(1),v.layers.enable(2);let T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=S[q];return Q===void 0&&(Q=new er,S[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=S[q];return Q===void 0&&(Q=new er,S[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=S[q];return Q===void 0&&(Q=new er,S[q]=Q),Q.getHandSpace()};function z(q){const Q=M.indexOf(q.inputSource);if(Q===-1)return;const ge=S[Q];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",K);for(let q=0;q<S.length;q++){const Q=M[q];Q!==null&&(M[q]=null,S[q].disconnect(Q))}T=null,k=null,_.reset(),e.setRenderTarget(d),f=null,m=null,p=null,i=null,E=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",K),u.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){const Q={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Fn(f.framebufferWidth,f.framebufferHeight,{format:zt,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil})}else{let Q=null,ge=null,de=null;u.depth&&(de=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=u.stencil?li:ni,ge=u.stencil?oi:Nn);const Re={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};p=new XRWebGLBinding(i,t),m=p.createProjectionLayer(Re),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Fn(m.textureWidth,m.textureHeight,{format:zt,type:rn,depthTexture:new il(m.textureWidth,m.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(q){for(let Q=0;Q<q.removed.length;Q++){const ge=q.removed[Q],de=M.indexOf(ge);de>=0&&(M[de]=null,S[de].disconnect(ge))}for(let Q=0;Q<q.added.length;Q++){const ge=q.added[Q];let de=M.indexOf(ge);if(de===-1){for(let be=0;be<S.length;be++)if(be>=M.length){M.push(ge),de=be;break}else if(M[be]===null){M[be]=ge,de=be;break}if(de===-1)break}const Re=S[de];Re&&Re.connect(ge)}}const H=new P,J=new P;function G(q,Q,ge){H.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(ge.matrixWorld);const de=H.distanceTo(J),Re=Q.projectionMatrix.elements,be=ge.projectionMatrix.elements,Oe=Re[14]/(Re[10]-1),Ke=Re[14]/(Re[10]+1),Be=(Re[9]+1)/Re[5],R=(Re[9]-1)/Re[5],bt=(Re[8]-1)/Re[0],Ne=(be[8]+1)/be[0],ze=Oe*bt,Ee=Oe*Ne,je=de/(-bt+Ne),Ce=je*-bt;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ce),q.translateZ(je),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const A=Oe+je,x=Ke+je,F=ze-Ce,$=Ee+(de-Ce),j=Be*Ke/x*A,Y=R*Ke/x*A;q.projectionMatrix.makePerspective(F,$,j,Y,A,x),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ce(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Q=q.near,ge=q.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),v.near=C.near=y.near=Q,v.far=C.far=y.far=ge,(T!==v.near||k!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,k=v.far);const de=q.parent,Re=v.cameras;ce(v,de);for(let be=0;be<Re.length;be++)ce(Re[be],de);Re.length===2?G(v,y,C):v.projectionMatrix.copy(y.projectionMatrix),he(q,v,de)};function he(q,Q,ge){ge===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(q){l=q,m!==null&&(m.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let _e=null;function Ve(q,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let de=!1;ge.length!==v.cameras.length&&(v.cameras.length=0,de=!0);for(let be=0;be<ge.length;be++){const Oe=ge[be];let Ke=null;if(f!==null)Ke=f.getViewport(Oe);else{const R=p.getViewSubImage(m,Oe);Ke=R.viewport,be===0&&(e.setRenderTargetTextures(E,R.colorTexture,m.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(E))}let Be=W[be];Be===void 0&&(Be=new Ct,Be.layers.enable(be),Be.viewport=new Ze,W[be]=Be),Be.matrix.fromArray(Oe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Oe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),be===0&&(v.matrix.copy(Be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),de===!0&&v.cameras.push(Be)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const be=p.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&_.init(e,be,i.renderState)}}for(let ge=0;ge<S.length;ge++){const de=M[ge],Re=S[ge];de!==null&&Re!==void 0&&Re.update(de,Q,c||a)}_e&&_e(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ye=new tl;Ye.setAnimationLoop(Ve),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}}const An=new qt,wp=new tt;function Ap(s,e){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,jo(s)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function i(u,d,E,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),p(u,d)):d.isMeshPhongMaterial?(r(u,d),h(u,d)):d.isMeshStandardMaterial?(r(u,d),m(u,d),d.isMeshPhysicalMaterial&&f(u,d,M)):d.isMeshMatcapMaterial?(r(u,d),g(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),_(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(a(u,d),d.isLineDashedMaterial&&o(u,d)):d.isPointsMaterial?l(u,d,E,S):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===St&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===St&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);const E=e.get(d),S=E.envMap,M=E.envMapRotation;S&&(u.envMap.value=S,An.copy(M),An.x*=-1,An.y*=-1,An.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),u.envMapRotation.value.setFromMatrix4(wp.makeRotationFromEuler(An)),u.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function a(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function o(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,E,S){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*E,u.scale.value=S*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function h(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function p(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function m(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function f(u,d,E){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===St&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,d){d.matcap&&(u.matcap.value=d.matcap)}function _(u,d){const E=e.get(d).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cp(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const M=S.program;n.uniformBlockBinding(E,M)}function c(E,S){let M=i[E.id];M===void 0&&(g(E),M=h(E),i[E.id]=M,E.addEventListener("dispose",u));const L=S.program;n.updateUBOMapping(E,L);const w=e.render.frame;r[E.id]!==w&&(m(E),r[E.id]=w)}function h(E){const S=p();E.__bindingPointIndex=S;const M=s.createBuffer(),L=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function p(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){const S=i[E.id],M=E.uniforms,L=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,y=M.length;w<y;w++){const C=Array.isArray(M[w])?M[w]:[M[w]];for(let W=0,v=C.length;W<v;W++){const T=C[W];if(f(T,w,W,L)===!0){const k=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let X=0;for(let K=0;K<z.length;K++){const H=z[K],J=_(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,k+X,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,S,M,L){const w=E.value,y=S+"_"+M;if(L[y]===void 0)return typeof w=="number"||typeof w=="boolean"?L[y]=w:L[y]=w.clone(),!0;{const C=L[y];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return L[y]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(E){const S=E.uniforms;let M=0;const L=16;for(let y=0,C=S.length;y<C;y++){const W=Array.isArray(S[y])?S[y]:[S[y]];for(let v=0,T=W.length;v<T;v++){const k=W[v],z=Array.isArray(k.value)?k.value:[k.value];for(let X=0,K=z.length;X<K;X++){const H=z[X],J=_(H),G=M%L,ce=G%J.boundary,he=G+ce;M+=ce,he!==0&&L-he<J.storage&&(M+=L-he),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=J.storage}}}const w=M%L;return w>0&&(M+=L-w),E.__size=M,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function u(E){const S=E.target;S.removeEventListener("dispose",u);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function d(){for(const E in i)s.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}class Rp{constructor(e={}){const{canvas:t=pc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,u=null;const d=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=vn,this.toneMappingExposure=1;const S=this;let M=!1,L=0,w=0,y=null,C=-1,W=null;const v=new Ze,T=new Ze;let k=null;const z=new Ue(0);let X=0,K=t.width,H=t.height,J=1,G=null,ce=null;const he=new Ze(0,0,K,H),_e=new Ze(0,0,K,H);let Ve=!1;const Ye=new na;let q=!1,Q=!1;const ge=new tt,de=new tt,Re=new P,be=new Ze,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Be(){return y===null?J:1}let R=n;function bt(b,I){return t.getContext(b,I)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yr}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",le,!1),R===null){const I="webgl2";if(R=bt(I,b),R===null)throw bt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ne,ze,Ee,je,Ce,A,x,F,$,j,Y,xe,ie,ue,He,ee,fe,we,Ae,pe,Fe,Pe,Je,D;function oe(){Ne=new Iu(R),Ne.init(),Pe=new xp(R,Ne),ze=new Au(R,Ne,e,Pe),Ee=new gp(R),ze.reverseDepthBuffer&&Ee.buffers.depth.setReversed(!0),je=new Fu(R),Ce=new tp,A=new _p(R,Ne,Ee,Ce,ze,Pe,je),x=new Ru(S),F=new Du(S),$=new Gc(R),Je=new Eu(R,$),j=new Uu(R,$,je,Je),Y=new Bu(R,j,$,je),Ae=new Ou(R,ze,A),ee=new Cu(Ce),xe=new ep(S,x,F,Ne,ze,Je,ee),ie=new Ap(S,Ce),ue=new ip,He=new cp(Ne),we=new Tu(S,x,F,Ee,Y,m,l),fe=new pp(S,Y,ze),D=new Cp(R,je,ze,Ee),pe=new wu(R,Ne,je),Fe=new Nu(R,Ne,je),je.programs=xe.programs,S.capabilities=ze,S.extensions=Ne,S.properties=Ce,S.renderLists=ue,S.shadowMap=fe,S.state=Ee,S.info=je}oe();const V=new Ep(S,R);this.xr=V,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(K,H,!1))},this.getSize=function(b){return b.set(K,H)},this.setSize=function(b,I,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,H=I,t.width=Math.floor(b*J),t.height=Math.floor(I*J),O===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(K*J,H*J).floor()},this.setDrawingBufferSize=function(b,I,O){K=b,H=I,J=O,t.width=Math.floor(b*O),t.height=Math.floor(I*O),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(he)},this.setViewport=function(b,I,O,B){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,I,O,B),Ee.viewport(v.copy(he).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(_e)},this.setScissor=function(b,I,O,B){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,I,O,B),Ee.scissor(T.copy(_e).multiplyScalar(J).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){Ee.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(b=!0,I=!0,O=!0){let B=0;if(b){let U=!1;if(y!==null){const te=y.texture.format;U=te===Qr||te===jr||te===Jr}if(U){const te=y.texture.type,re=te===rn||te===Nn||te===yi||te===oi||te===Kr||te===Zr,me=we.getClearColor(),ve=we.getClearAlpha(),ye=me.r,Te=me.g,Me=me.b;re?(f[0]=ye,f[1]=Te,f[2]=Me,f[3]=ve,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=ye,g[1]=Te,g[2]=Me,g[3]=ve,R.clearBufferiv(R.COLOR,0,g))}else B|=R.COLOR_BUFFER_BIT}I&&(B|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),O&&(B|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ue.dispose(),He.dispose(),Ce.dispose(),x.dispose(),F.dispose(),Y.dispose(),Je.dispose(),D.dispose(),xe.dispose(),V.dispose(),V.removeEventListener("sessionstart",da),V.removeEventListener("sessionend",ua),Sn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const b=je.autoReset,I=fe.enabled,O=fe.autoUpdate,B=fe.needsUpdate,U=fe.type;oe(),je.autoReset=b,fe.enabled=I,fe.autoUpdate=O,fe.needsUpdate=B,fe.type=U}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ke(b){const I=b.target;I.removeEventListener("dispose",ke),rt(I)}function rt(b){vt(b),Ce.remove(b)}function vt(b){const I=Ce.get(b).programs;I!==void 0&&(I.forEach(function(O){xe.releaseProgram(O)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,O,B,U,te){I===null&&(I=Oe);const re=U.isMesh&&U.matrixWorld.determinant()<0,me=ml(b,I,O,B,U);Ee.setMaterial(B,re);let ve=O.index,ye=1;if(B.wireframe===!0){if(ve=j.getWireframeAttribute(O),ve===void 0)return;ye=2}const Te=O.drawRange,Me=O.attributes.position;let $e=Te.start*ye,Qe=(Te.start+Te.count)*ye;te!==null&&($e=Math.max($e,te.start*ye),Qe=Math.min(Qe,(te.start+te.count)*ye)),ve!==null?($e=Math.max($e,0),Qe=Math.min(Qe,ve.count)):Me!=null&&($e=Math.max($e,0),Qe=Math.min(Qe,Me.count));const nt=Qe-$e;if(nt<0||nt===1/0)return;Je.setup(U,B,me,O,ve);let Tt,We=pe;if(ve!==null&&(Tt=$.get(ve),We=Fe,We.setIndex(Tt)),U.isMesh)B.wireframe===!0?(Ee.setLineWidth(B.wireframeLinewidth*Be()),We.setMode(R.LINES)):We.setMode(R.TRIANGLES);else if(U.isLine){let Se=B.linewidth;Se===void 0&&(Se=1),Ee.setLineWidth(Se*Be()),U.isLineSegments?We.setMode(R.LINES):U.isLineLoop?We.setMode(R.LINE_LOOP):We.setMode(R.LINE_STRIP)}else U.isPoints?We.setMode(R.POINTS):U.isSprite&&We.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)We.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))We.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Se=U._multiDrawStarts,dt=U._multiDrawCounts,Xe=U._multiDrawCount,Ut=ve?$.get(ve).bytesPerElement:1,On=Ce.get(B).currentProgram.getUniforms();for(let Et=0;Et<Xe;Et++)On.setValue(R,"_gl_DrawID",Et),We.render(Se[Et]/Ut,dt[Et])}else if(U.isInstancedMesh)We.renderInstances($e,nt,U.count);else if(O.isInstancedBufferGeometry){const Se=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,dt=Math.min(O.instanceCount,Se);We.renderInstances($e,nt,dt)}else We.render($e,nt)};function Ge(b,I,O){b.transparent===!0&&b.side===Lt&&b.forceSinglePass===!1?(b.side=St,b.needsUpdate=!0,Ri(b,I,O),b.side=_n,b.needsUpdate=!0,Ri(b,I,O),b.side=Lt):Ri(b,I,O)}this.compile=function(b,I,O=null){O===null&&(O=b),u=He.get(O),u.init(I),E.push(u),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),b!==O&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const B=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let re=0;re<te.length;re++){const me=te[re];Ge(me,O,U),B.add(me)}else Ge(te,O,U),B.add(te)}),E.pop(),u=null,B},this.compileAsync=function(b,I,O=null){const B=this.compile(b,I,O);return new Promise(U=>{function te(){if(B.forEach(function(re){Ce.get(re).currentProgram.isReady()&&B.delete(re)}),B.size===0){U(b);return}setTimeout(te,10)}Ne.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let _t=null;function $t(b){_t&&_t(b)}function da(){Sn.stop()}function ua(){Sn.start()}const Sn=new tl;Sn.setAnimationLoop($t),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(b){_t=b,V.setAnimationLoop(b),b===null?Sn.stop():Sn.start()},V.addEventListener("sessionstart",da),V.addEventListener("sessionend",ua),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,I,y),u=He.get(b,E.length),u.init(I),E.push(u),de.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ye.setFromProjectionMatrix(de),Q=this.localClippingEnabled,q=ee.init(this.clippingPlanes,Q),_=ue.get(b,d.length),_.init(),d.push(_),V.enabled===!0&&V.isPresenting===!0){const te=S.xr.getDepthSensingMesh();te!==null&&_s(te,I,-1/0,S.sortObjects)}_s(b,I,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(G,ce),Ke=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ke&&we.addToRenderList(_,b),this.info.render.frame++,q===!0&&ee.beginShadows();const O=u.state.shadowsArray;fe.render(O,b,I),q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=_.opaque,U=_.transmissive;if(u.setupLights(),I.isArrayCamera){const te=I.cameras;if(U.length>0)for(let re=0,me=te.length;re<me;re++){const ve=te[re];pa(B,U,b,ve)}Ke&&we.render(b);for(let re=0,me=te.length;re<me;re++){const ve=te[re];fa(_,b,ve,ve.viewport)}}else U.length>0&&pa(B,U,b,I),Ke&&we.render(b),fa(_,b,I);y!==null&&(A.updateMultisampleRenderTarget(y),A.updateRenderTargetMipmap(y)),b.isScene===!0&&b.onAfterRender(S,b,I),Je.resetDefaultState(),C=-1,W=null,E.pop(),E.length>0?(u=E[E.length-1],q===!0&&ee.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function _s(b,I,O,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ye.intersectsSprite(b)){B&&be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(de);const re=Y.update(b),me=b.material;me.visible&&_.push(b,re,me,O,be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ye.intersectsObject(b))){const re=Y.update(b),me=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),be.copy(b.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),be.copy(re.boundingSphere.center)),be.applyMatrix4(b.matrixWorld).applyMatrix4(de)),Array.isArray(me)){const ve=re.groups;for(let ye=0,Te=ve.length;ye<Te;ye++){const Me=ve[ye],$e=me[Me.materialIndex];$e&&$e.visible&&_.push(b,re,$e,O,be.z,Me)}}else me.visible&&_.push(b,re,me,O,be.z,null)}}const te=b.children;for(let re=0,me=te.length;re<me;re++)_s(te[re],I,O,B)}function fa(b,I,O,B){const U=b.opaque,te=b.transmissive,re=b.transparent;u.setupLightsView(O),q===!0&&ee.setGlobalState(S.clippingPlanes,O),B&&Ee.viewport(v.copy(B)),U.length>0&&Ci(U,I,O),te.length>0&&Ci(te,I,O),re.length>0&&Ci(re,I,O),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function pa(b,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[B.id]===void 0&&(u.state.transmissionRenderTarget[B.id]=new Fn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?bi:rn,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const te=u.state.transmissionRenderTarget[B.id],re=B.viewport||v;te.setSize(re.z,re.w);const me=S.getRenderTarget();S.setRenderTarget(te),S.getClearColor(z),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),Ke&&we.render(O);const ve=S.toneMapping;S.toneMapping=vn;const ye=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),u.setupLightsView(B),q===!0&&ee.setGlobalState(S.clippingPlanes,B),Ci(b,O,B),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Me=0,$e=I.length;Me<$e;Me++){const Qe=I[Me],nt=Qe.object,Tt=Qe.geometry,We=Qe.material,Se=Qe.group;if(We.side===Lt&&nt.layers.test(B.layers)){const dt=We.side;We.side=St,We.needsUpdate=!0,ma(nt,O,B,Tt,We,Se),We.side=dt,We.needsUpdate=!0,Te=!0}}Te===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}S.setRenderTarget(me),S.setClearColor(z,X),ye!==void 0&&(B.viewport=ye),S.toneMapping=ve}function Ci(b,I,O){const B=I.isScene===!0?I.overrideMaterial:null;for(let U=0,te=b.length;U<te;U++){const re=b[U],me=re.object,ve=re.geometry,ye=B===null?re.material:B,Te=re.group;me.layers.test(O.layers)&&ma(me,I,O,ve,ye,Te)}}function ma(b,I,O,B,U,te){b.onBeforeRender(S,I,O,B,U,te),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(S,I,O,B,b,te),U.transparent===!0&&U.side===Lt&&U.forceSinglePass===!1?(U.side=St,U.needsUpdate=!0,S.renderBufferDirect(O,I,B,U,b,te),U.side=_n,U.needsUpdate=!0,S.renderBufferDirect(O,I,B,U,b,te),U.side=Lt):S.renderBufferDirect(O,I,B,U,b,te),b.onAfterRender(S,I,O,B,U,te)}function Ri(b,I,O){I.isScene!==!0&&(I=Oe);const B=Ce.get(b),U=u.state.lights,te=u.state.shadowsArray,re=U.state.version,me=xe.getParameters(b,U.state,te,I,O),ve=xe.getProgramCacheKey(me);let ye=B.programs;B.environment=b.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(b.isMeshStandardMaterial?F:x).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,ye===void 0&&(b.addEventListener("dispose",ke),ye=new Map,B.programs=ye);let Te=ye.get(ve);if(Te!==void 0){if(B.currentProgram===Te&&B.lightsStateVersion===re)return va(b,me),Te}else me.uniforms=xe.getUniforms(b),b.onBeforeCompile(me,S),Te=xe.acquireProgram(me,ve),ye.set(ve,Te),B.uniforms=me.uniforms;const Me=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Me.clippingPlanes=ee.uniform),va(b,me),B.needsLights=vl(b),B.lightsStateVersion=re,B.needsLights&&(Me.ambientLightColor.value=U.state.ambient,Me.lightProbe.value=U.state.probe,Me.directionalLights.value=U.state.directional,Me.directionalLightShadows.value=U.state.directionalShadow,Me.spotLights.value=U.state.spot,Me.spotLightShadows.value=U.state.spotShadow,Me.rectAreaLights.value=U.state.rectArea,Me.ltc_1.value=U.state.rectAreaLTC1,Me.ltc_2.value=U.state.rectAreaLTC2,Me.pointLights.value=U.state.point,Me.pointLightShadows.value=U.state.pointShadow,Me.hemisphereLights.value=U.state.hemi,Me.directionalShadowMap.value=U.state.directionalShadowMap,Me.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Me.spotShadowMap.value=U.state.spotShadowMap,Me.spotLightMatrix.value=U.state.spotLightMatrix,Me.spotLightMap.value=U.state.spotLightMap,Me.pointShadowMap.value=U.state.pointShadowMap,Me.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Te,B.uniformsList=null,Te}function ga(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=os.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function va(b,I){const O=Ce.get(b);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function ml(b,I,O,B,U){I.isScene!==!0&&(I=Oe),A.resetTextureUnits();const te=I.fog,re=B.isMeshStandardMaterial?I.environment:null,me=y===null?S.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Mn,ve=(B.isMeshStandardMaterial?F:x).get(B.envMap||re),ye=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Te=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!O.morphAttributes.position,$e=!!O.morphAttributes.normal,Qe=!!O.morphAttributes.color;let nt=vn;B.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(nt=S.toneMapping);const Tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,We=Tt!==void 0?Tt.length:0,Se=Ce.get(B),dt=u.state.lights;if(q===!0&&(Q===!0||b!==W)){const Rt=b===W&&B.id===C;ee.setState(B,b,Rt)}let Xe=!1;B.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==dt.state.version||Se.outputColorSpace!==me||U.isBatchedMesh&&Se.batching===!1||!U.isBatchedMesh&&Se.batching===!0||U.isBatchedMesh&&Se.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Se.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Se.instancing===!1||!U.isInstancedMesh&&Se.instancing===!0||U.isSkinnedMesh&&Se.skinning===!1||!U.isSkinnedMesh&&Se.skinning===!0||U.isInstancedMesh&&Se.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Se.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Se.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Se.instancingMorph===!1&&U.morphTexture!==null||Se.envMap!==ve||B.fog===!0&&Se.fog!==te||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ee.numPlanes||Se.numIntersection!==ee.numIntersection)||Se.vertexAlphas!==ye||Se.vertexTangents!==Te||Se.morphTargets!==Me||Se.morphNormals!==$e||Se.morphColors!==Qe||Se.toneMapping!==nt||Se.morphTargetsCount!==We)&&(Xe=!0):(Xe=!0,Se.__version=B.version);let Ut=Se.currentProgram;Xe===!0&&(Ut=Ri(B,I,U));let On=!1,Et=!1,xs=!1;const st=Ut.getUniforms(),an=Se.uniforms;if(Ee.useProgram(Ut.program)&&(On=!0,Et=!0,xs=!0),B.id!==C&&(C=B.id,Et=!0),On||W!==b){ze.reverseDepthBuffer?(ge.copy(b.projectionMatrix),gc(ge),vc(ge),st.setValue(R,"projectionMatrix",ge)):st.setValue(R,"projectionMatrix",b.projectionMatrix),st.setValue(R,"viewMatrix",b.matrixWorldInverse);const Rt=st.map.cameraPosition;Rt!==void 0&&Rt.setValue(R,Re.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&st.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&st.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Et=!0,xs=!0)}if(U.isSkinnedMesh){st.setOptional(R,U,"bindMatrix"),st.setOptional(R,U,"bindMatrixInverse");const Rt=U.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),st.setValue(R,"boneTexture",Rt.boneTexture,A))}U.isBatchedMesh&&(st.setOptional(R,U,"batchingTexture"),st.setValue(R,"batchingTexture",U._matricesTexture,A),st.setOptional(R,U,"batchingIdTexture"),st.setValue(R,"batchingIdTexture",U._indirectTexture,A),st.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&st.setValue(R,"batchingColorTexture",U._colorsTexture,A));const Ms=O.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Ae.update(U,O,Ut),(Et||Se.receiveShadow!==U.receiveShadow)&&(Se.receiveShadow=U.receiveShadow,st.setValue(R,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(an.envMap.value=ve,an.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(an.envMapIntensity.value=I.environmentIntensity),Et&&(st.setValue(R,"toneMappingExposure",S.toneMappingExposure),Se.needsLights&&gl(an,xs),te&&B.fog===!0&&ie.refreshFogUniforms(an,te),ie.refreshMaterialUniforms(an,B,J,H,u.state.transmissionRenderTarget[b.id]),os.upload(R,ga(Se),an,A)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(os.upload(R,ga(Se),an,A),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&st.setValue(R,"center",U.center),st.setValue(R,"modelViewMatrix",U.modelViewMatrix),st.setValue(R,"normalMatrix",U.normalMatrix),st.setValue(R,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Rt=B.uniformsGroups;for(let Ss=0,_l=Rt.length;Ss<_l;Ss++){const _a=Rt[Ss];D.update(_a,Ut),D.bind(_a,Ut)}}return Ut}function gl(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function vl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(b,I,O){Ce.get(b.texture).__webglTexture=I,Ce.get(b.depthTexture).__webglTexture=O;const B=Ce.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const O=Ce.get(b);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,O=0){y=b,L=I,w=O;let B=!0,U=null,te=!1,re=!1;if(b){const ve=Ce.get(b);if(ve.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(R.FRAMEBUFFER,null),B=!1;else if(ve.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(ve.__hasExternalTextures)A.rebindTextures(b,Ce.get(b.texture).__webglTexture,Ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Me=b.depthTexture;if(ve.__boundDepthTexture!==Me){if(Me!==null&&Ce.has(Me)&&(b.width!==Me.image.width||b.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const ye=b.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(re=!0);const Te=Ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Te[I])?U=Te[I][O]:U=Te[I],te=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?U=Ce.get(b).__webglMultisampledFramebuffer:Array.isArray(Te)?U=Te[O]:U=Te,v.copy(b.viewport),T.copy(b.scissor),k=b.scissorTest}else v.copy(he).multiplyScalar(J).floor(),T.copy(_e).multiplyScalar(J).floor(),k=Ve;if(Ee.bindFramebuffer(R.FRAMEBUFFER,U)&&B&&Ee.drawBuffers(b,U),Ee.viewport(v),Ee.scissor(T),Ee.setScissorTest(k),te){const ve=Ce.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,O)}else if(re){const ve=Ce.get(b.texture),ye=I||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,ye)}C=-1},this.readRenderTargetPixels=function(b,I,O,B,U,te,re){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){Ee.bindFramebuffer(R.FRAMEBUFFER,me);try{const ve=b.texture,ye=ve.format,Te=ve.type;if(!ze.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&O>=0&&O<=b.height-U&&R.readPixels(I,O,B,U,Pe.convert(ye),Pe.convert(Te),te)}finally{const ve=y!==null?Ce.get(y).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(b,I,O,B,U,te,re){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){const ve=b.texture,ye=ve.format,Te=ve.type;if(!ze.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-B&&O>=0&&O<=b.height-U){Ee.bindFramebuffer(R.FRAMEBUFFER,me);const Me=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),R.readPixels(I,O,B,U,Pe.convert(ye),Pe.convert(Te),0);const $e=y!==null?Ce.get(y).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,$e);const Qe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mc(R,Qe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Me),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(Me),R.deleteSync(Qe),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,O=0){b.isTexture!==!0&&(as("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-O),U=Math.floor(b.image.width*B),te=Math.floor(b.image.height*B),re=I!==null?I.x:0,me=I!==null?I.y:0;A.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,re,me,U,te),Ee.unbindTexture()},this.copyTextureToTexture=function(b,I,O=null,B=null,U=0){b.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],I=arguments[2],U=arguments[3]||0,O=null);let te,re,me,ve,ye,Te;O!==null?(te=O.max.x-O.min.x,re=O.max.y-O.min.y,me=O.min.x,ve=O.min.y):(te=b.image.width,re=b.image.height,me=0,ve=0),B!==null?(ye=B.x,Te=B.y):(ye=0,Te=0);const Me=Pe.convert(I.format),$e=Pe.convert(I.type);A.setTexture2D(I,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const Qe=R.getParameter(R.UNPACK_ROW_LENGTH),nt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Tt=R.getParameter(R.UNPACK_SKIP_PIXELS),We=R.getParameter(R.UNPACK_SKIP_ROWS),Se=R.getParameter(R.UNPACK_SKIP_IMAGES),dt=b.isCompressedTexture?b.mipmaps[U]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,dt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,me),R.pixelStorei(R.UNPACK_SKIP_ROWS,ve),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,U,ye,Te,te,re,Me,$e,dt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,U,ye,Te,dt.width,dt.height,Me,dt.data):R.texSubImage2D(R.TEXTURE_2D,U,ye,Te,te,re,Me,$e,dt),R.pixelStorei(R.UNPACK_ROW_LENGTH,Qe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Tt),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Se),U===0&&I.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(b,I,O=null,B=null,U=0){b.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,b=arguments[2],I=arguments[3],U=arguments[4]||0);let te,re,me,ve,ye,Te,Me,$e,Qe;const nt=b.isCompressedTexture?b.mipmaps[U]:b.image;O!==null?(te=O.max.x-O.min.x,re=O.max.y-O.min.y,me=O.max.z-O.min.z,ve=O.min.x,ye=O.min.y,Te=O.min.z):(te=nt.width,re=nt.height,me=nt.depth,ve=0,ye=0,Te=0),B!==null?(Me=B.x,$e=B.y,Qe=B.z):(Me=0,$e=0,Qe=0);const Tt=Pe.convert(I.format),We=Pe.convert(I.type);let Se;if(I.isData3DTexture)A.setTexture3D(I,0),Se=R.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)A.setTexture2DArray(I,0),Se=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const dt=R.getParameter(R.UNPACK_ROW_LENGTH),Xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ut=R.getParameter(R.UNPACK_SKIP_PIXELS),On=R.getParameter(R.UNPACK_SKIP_ROWS),Et=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,ye),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Te),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Se,U,Me,$e,Qe,te,re,me,Tt,We,nt.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D(Se,U,Me,$e,Qe,te,re,me,Tt,nt.data):R.texSubImage3D(Se,U,Me,$e,Qe,te,re,me,Tt,We,nt),R.pixelStorei(R.UNPACK_ROW_LENGTH,dt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ut),R.pixelStorei(R.UNPACK_SKIP_ROWS,On),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Et),U===0&&I.generateMipmaps&&R.generateMipmap(Se),Ee.unbindTexture()},this.initRenderTarget=function(b){Ce.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){L=0,w=0,y=null,Ee.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ea?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===ps?"display-p3":"srgb"}}class sa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pp extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],m=n[i+1]-h,f=(a-h)/m;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,i=[],r=[],a=[],o=new P,l=new tt;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),p=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ut(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ra extends Yt{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*h-f*p+this.aX,c=m*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lp extends ra{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function aa(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;m*=h,f*=h,i(a,o,m,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Qi=new P,tr=new aa,nr=new aa,ir=new aa;class Dp extends Yt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Qi.subVectors(i[0],i[1]).add(i[0]),c=Qi);const p=i[o%r],m=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Qi.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qi),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(m),f),u=Math.pow(m.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),u<1e-4&&(u=_),tr.initNonuniformCatmullRom(c.x,p.x,m.x,h.x,g,_,u),nr.initNonuniformCatmullRom(c.y,p.y,m.y,h.y,g,_,u),ir.initNonuniformCatmullRom(c.z,p.z,m.z,h.z,g,_,u)}else this.curveType==="catmullrom"&&(tr.initCatmullRom(c.x,p.x,m.x,h.x,this.tension),nr.initCatmullRom(c.y,p.y,m.y,h.y,this.tension),ir.initCatmullRom(c.z,p.z,m.z,h.z,this.tension));return n.set(tr.calc(l),nr.calc(l),ir.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function So(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Ip(s,e){const t=1-s;return t*t*e}function Up(s,e){return 2*(1-s)*s*e}function Np(s,e){return s*s*e}function Mi(s,e,t,n){return Ip(s,e)+Up(s,t)+Np(s,n)}function Fp(s,e){const t=1-s;return t*t*t*e}function Op(s,e){const t=1-s;return 3*t*t*s*e}function Bp(s,e){return 3*(1-s)*s*s*e}function kp(s,e){return s*s*s*e}function Si(s,e,t,n,i){return Fp(s,e)+Op(s,t)+Bp(s,n)+kp(s,i)}class ll extends Yt{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Si(e,i.x,r.x,a.x,o.x),Si(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zp extends Yt{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Si(e,i.x,r.x,a.x,o.x),Si(e,i.y,r.y,a.y,o.y),Si(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cl extends Yt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends Yt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hl extends Yt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Mi(e,i.x,r.x,a.x),Mi(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vp extends Yt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Mi(e,i.x,r.x,a.x),Mi(e,i.y,r.y,a.y),Mi(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dl extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(So(o,l.x,c.x,h.x,p.x),So(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var yo=Object.freeze({__proto__:null,ArcCurve:Lp,CatmullRomCurve3:Dp,CubicBezierCurve:ll,CubicBezierCurve3:zp,EllipseCurve:ra,LineCurve:cl,LineCurve3:Hp,QuadraticBezierCurve:hl,QuadraticBezierCurve3:Vp,SplineCurve:dl});class Gp extends Yt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new yo[i.type]().fromJSON(i))}return this}}class Wp extends Gp{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new hl(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new ll(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new dl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new ra(e,t,n,i,r,a,o,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gs extends It{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,p=new P,m=new ae,f=new P,g=new P,_=new P;let u=0,d=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:u=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-u,f.z=d*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:u=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-u,f.z=d*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let E=0;E<=t;E++){const S=n+E*h*i,M=Math.sin(S),L=Math.cos(S);for(let w=0;w<=e.length-1;w++){p.x=e[w].x*M,p.y=e[w].y,p.z=e[w].x*L,a.push(p.x,p.y,p.z),m.x=E/t,m.y=w/(e.length-1),o.push(m.x,m.y);const y=l[3*w+0]*M,C=l[3*w+1],W=l[3*w+0]*L;c.push(y,C,W)}}for(let E=0;E<t;E++)for(let S=0;S<e.length-1;S++){const M=S+E*e.length,L=M,w=M+e.length,y=M+e.length+1,C=M+1;r.push(L,w,C),r.push(y,C,w)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.points,e.segments,e.phiStart,e.phiLength)}}class oa extends gs{constructor(e=1,t=1,n=4,i=8){const r=new Wp;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new oa(e.radius,e.length,e.capSegments,e.radialSegments)}}class Mt extends It{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],p=[],m=[],f=[];let g=0;const _=[],u=n/2;let d=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(m,3)),this.setAttribute("uv",new it(f,2));function E(){const M=new P,L=new P;let w=0;const y=(t-e)/n;for(let C=0;C<=r;C++){const W=[],v=C/r,T=v*(t-e)+e;for(let k=0;k<=i;k++){const z=k/i,X=z*l+o,K=Math.sin(X),H=Math.cos(X);L.x=T*K,L.y=-v*n+u,L.z=T*H,p.push(L.x,L.y,L.z),M.set(K,y,H).normalize(),m.push(M.x,M.y,M.z),f.push(z,1-v),W.push(g++)}_.push(W)}for(let C=0;C<i;C++)for(let W=0;W<r;W++){const v=_[W][C],T=_[W+1][C],k=_[W+1][C+1],z=_[W][C+1];e>0&&(h.push(v,T,z),w+=3),t>0&&(h.push(T,k,z),w+=3)}c.addGroup(d,w,0),d+=w}function S(M){const L=g,w=new ae,y=new P;let C=0;const W=M===!0?e:t,v=M===!0?1:-1;for(let k=1;k<=i;k++)p.push(0,u*v,0),m.push(0,v,0),f.push(.5,.5),g++;const T=g;for(let k=0;k<=i;k++){const X=k/i*l+o,K=Math.cos(X),H=Math.sin(X);y.x=W*H,y.y=u*v,y.z=W*K,p.push(y.x,y.y,y.z),m.push(0,v,0),w.x=K*.5+.5,w.y=H*.5*v+.5,f.push(w.x,w.y),g++}for(let k=0;k<i;k++){const z=L+k,X=T+k;M===!0?h.push(X,X+1,z):h.push(X+1,X,z),C+=3}c.addGroup(d,C,M===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class la extends It{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let p=e;const m=(t-e)/i,f=new P,g=new ae;for(let _=0;_<=i;_++){for(let u=0;u<=n;u++){const d=r+u/n*a;f.x=p*Math.cos(d),f.y=p*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}p+=m}for(let _=0;_<i;_++){const u=_*(n+1);for(let d=0;d<n;d++){const E=d+u,S=E,M=E+n+1,L=E+n+2,w=E+1;o.push(S,M,w),o.push(M,L,w)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pn extends It{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],p=new P,m=new P,f=[],g=[],_=[],u=[];for(let d=0;d<=n;d++){const E=[],S=d/n;let M=0;d===0&&a===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let L=0;L<=t;L++){const w=L/t;p.x=-e*Math.cos(i+w*r)*Math.sin(a+S*o),p.y=e*Math.cos(a+S*o),p.z=e*Math.sin(i+w*r)*Math.sin(a+S*o),g.push(p.x,p.y,p.z),m.copy(p).normalize(),_.push(m.x,m.y,m.z),u.push(w+M,1-S),E.push(c++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){const S=h[d][E+1],M=h[d][E],L=h[d+1][E],w=h[d+1][E+1];(d!==0||a>0)&&f.push(S,M,w),(d!==n-1||l<Math.PI)&&f.push(M,L,w)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ca extends It{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new P,p=new P,m=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,u=f/n*Math.PI*2;p.x=(e+t*Math.cos(u))*Math.cos(_),p.y=(e+t*Math.cos(u))*Math.sin(_),p.z=t*Math.sin(u),o.push(p.x,p.y,p.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),m.subVectors(p,h).normalize(),l.push(m.x,m.y,m.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,u=(i+1)*(f-1)+g-1,d=(i+1)*(f-1)+g,E=(i+1)*f+g;a.push(_,u,E),a.push(u,d,E)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ot extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ha extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xp extends ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const sr=new tt,bo=new P,To=new P;class ul{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(bo),To.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(To),t.updateMatrixWorld(),sr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Eo=new tt,_i=new P,rr=new P;class qp extends ul{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_i.setFromMatrixPosition(e.matrixWorld),n.position.copy(_i),rr.copy(n.position),rr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rr),n.updateMatrixWorld(),i.makeTranslation(-_i.x,-_i.y,-_i.z),Eo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo)}}class Yp extends ha{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class $p extends ul{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wo extends ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new $p}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yr);function vs(s){const e=Math.max(0,Math.min(1,s));return 1-Math.pow(1-e,3)}function fl(s,e,t,n,i,r,a,o){if(e.clinkRing>.01){const c=18+(1-e.clinkRing)*Math.min(t,n)*.36;s.save(),s.globalAlpha=e.clinkRing*.85,s.strokeStyle=a,s.lineWidth=Math.max(1.5,e.clinkRing*7),s.beginPath(),s.arc(t*.5,(r+n*.5)*.5,c,0,Math.PI*2),s.stroke(),s.restore()}if(e.pressSpeedNorm>.08&&e.phase!=="title"){s.save(),s.strokeStyle=a,s.lineWidth=2.2,s.lineCap="round",s.globalAlpha=Math.min(.7,e.pressSpeedNorm*.75);for(let c=0;c<4;c++){const h=i-28+c*18+Math.sin(e.time*12+c)*2,p=(e.time*160+c*17)%34,m=r-46+p;s.beginPath(),s.moveTo(h,m),s.lineTo(h,m-10-e.pressSpeedNorm*14),s.stroke()}s.restore()}if(e.pressRipple>.02&&e.phase!=="title"){const l=e.pressX*t,c=e.pressY*n,h=16+e.pressRipple*54;s.save(),s.globalAlpha=(1-e.pressRipple)*.65,s.strokeStyle=a,s.lineWidth=3,s.beginPath(),s.arc(l,c,h,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(l,c,Math.max(6,h*.52),0,Math.PI*2),s.fillStyle=a,s.globalAlpha=(1-e.pressRipple)*.22,s.fill(),s.restore()}if(e.showFirstHint){const l=Math.sin(e.time*5.2)*8,c=i,h=r+56+l;s.save(),s.strokeStyle=o||a,s.fillStyle=a,s.lineWidth=2.6,s.setLineDash([4,3]),s.beginPath(),s.moveTo(c,r+34),s.lineTo(c,h+12),s.stroke(),s.setLineDash([]),s.beginPath(),s.moveTo(c-9,h+8),s.lineTo(c+9,h+8),s.lineTo(c,h+20),s.closePath(),s.fill(),o&&s.stroke();const p="按住 / 下拉压杯";s.font='900 12px "PingFang SC", sans-serif';const m=s.measureText(p).width+18;s.fillStyle="rgba(20, 12, 8, 0.82)",s.beginPath(),s.roundRect(c-m/2,h+26,m,24,12),s.fill(),s.strokeStyle=a,s.lineWidth=1.6,s.stroke(),s.fillStyle="#fff5d4",s.textAlign="center",s.textBaseline="middle",s.fillText(p,c,h+38),s.restore()}}function Kp(s,e,t,n,i,r=20){s.save(),s.fillStyle=i;for(let a=0;a<r;a++){const o=((a*73.1+Math.sin(n*.4+a)*26)%e+e)%e,l=((a*97.7-n*(9+a%4*3))%t+t)%t,c=.16+.25*(.5+.5*Math.sin(n*1.9+a*1.3)),h=1.2+a%3*.9;s.globalAlpha=c,s.beginPath(),s.arc(o,l,h,0,Math.PI*2),s.fill()}s.restore()}const jn=.088;class Zp{constructor(e){N(this,"theme","banquet3d");N(this,"renderer",null);N(this,"fallbackCanvas",null);N(this,"scene");N(this,"camera");N(this,"playerGroup");N(this,"bossGroup");N(this,"playerSleeveMat");N(this,"playerTrimMat");N(this,"playerCupMat");N(this,"bossSleeveMat");N(this,"bossTrimMat");N(this,"bossCupMat");N(this,"bossJueExtras");N(this,"tmpColor",new Ue);N(this,"targetBandMesh");N(this,"targetBandEdgeTop");N(this,"targetBandEdgeBot");N(this,"targetBandPerf");N(this,"targetBandMat");N(this,"clinkRingMesh");N(this,"lanterns",[]);N(this,"lanternGlowLight");N(this,"sparkMeshes",[]);N(this,"lastBossVessel","jade");N(this,"width",390);N(this,"height",844);this.scene=new Pp,this.scene.background=new Ue("#2c170f"),this.scene.fog=new sa("#2c170f",9,26),this.camera=new Ct(44,9/16,.1,120),this.camera.position.set(0,.55,8.2);try{const a=new Rp({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),a.toneMapping=Lo,a.toneMappingExposure=1.22,a.domElement.className="stage-canvas",e.appendChild(a.domElement),this.renderer=a}catch{const a=document.createElement("canvas");a.className="stage-canvas",e.appendChild(a),this.fallbackCanvas=a}this.scene.add(new Xp("#ffebd0","#4f2814",1.25));const t=new wo("#fff2d4",1.65);t.position.set(3,7,6),this.scene.add(t);const n=new wo("#ff9a52",.85);n.position.set(-5,2,-4),this.scene.add(n),this.lanternGlowLight=new Yp("#ffaa4a",18,18),this.lanternGlowLight.position.set(0,2.2,-1.6),this.scene.add(this.lanternGlowLight),this.playerSleeveMat=new ot({color:"#3d825f",roughness:.72}),this.playerTrimMat=new ot({color:"#b5dcc2",roughness:.35,metalness:.28}),this.playerCupMat=new ot({color:"#a3d4c7",roughness:.18,metalness:.15,transparent:!0,opacity:.94}),this.bossSleeveMat=new ot({color:"#a82a2a",roughness:.68}),this.bossTrimMat=new ot({color:"#f5c754",roughness:.26,metalness:.72}),this.bossCupMat=new ot({color:"#f7f2e3",roughness:.2,metalness:.22}),this.playerGroup=this.buildHandAndCup(!1),this.playerGroup.position.set(-1.12,0,.45),this.scene.add(this.playerGroup),this.bossJueExtras=new Un,this.bossGroup=this.buildHandAndCup(!0),this.bossGroup.position.set(1.12,0,.45),this.scene.add(this.bossGroup),this.targetBandMat=new tn({color:"#ffd966",transparent:!0,opacity:.34,side:Lt,depthWrite:!1}),this.targetBandMesh=new Le(new Vt(3.2,1),this.targetBandMat),this.targetBandMesh.position.set(-.62,0,.35),this.scene.add(this.targetBandMesh),this.targetBandPerf=new Le(new Vt(3.2,.16),new tn({color:"#ffe86e",transparent:!0,opacity:.42,side:Lt,depthWrite:!1})),this.targetBandPerf.position.z=.37,this.scene.add(this.targetBandPerf);const i=new tn({color:"#ffe985"});this.targetBandEdgeTop=new Le(new Vt(3.2,.045),i),this.targetBandEdgeBot=new Le(new Vt(3.2,.045),i),this.targetBandEdgeTop.position.z=.38,this.targetBandEdgeBot.position.z=.38,this.scene.add(this.targetBandEdgeTop,this.targetBandEdgeBot),this.clinkRingMesh=new Le(new la(.45,.58,32),new tn({color:"#ffe266",transparent:!0,opacity:0,side:Lt})),this.scene.add(this.clinkRingMesh),this.buildWorld();const r=new Wt(.11,.11,.11);for(let a=0;a<36;a++){const o=new Le(r,new tn({color:"#ffe066",transparent:!0}));o.visible=!1,this.scene.add(o),this.sparkMeshes.push(o)}}buildHandAndCup(e){const t=new Un,n=e?1:-1,i=e?this.bossSleeveMat:this.playerSleeveMat,r=e?this.bossTrimMat:this.playerTrimMat,a=e?this.bossCupMat:this.playerCupMat,o=new ot({color:"#f2c7a4",roughness:.62}),l=new ot({color:"#f7f2e6",roughness:.8}),c=new Mt(.58,.44,3.2,22);c.rotateZ(Math.PI/2);const h=new Le(c,i);h.position.set(n*2.45,-.18,0),t.add(h);const p=new Le(new Wt(1.9,.96,.72),i);p.position.set(n*2.25,-.78,-.02),t.add(p);const m=new Mt(.47,.47,.24,22);m.rotateZ(Math.PI/2);const f=new Le(m,r);f.position.set(n*.96,-.14,0),t.add(f);const g=new Mt(.4,.4,.16,18);g.rotateZ(Math.PI/2);const _=new Le(g,l);_.position.set(n*.82,-.14,0),t.add(_);const u=new Le(new pn(.3,16,14),o);u.scale.set(1.25,.85,.9),u.position.set(n*.56,-.16,.08),t.add(u);const d=new Le(new oa(.09,.24,6,10),o);d.rotation.z=n*.55,d.position.set(n*.34,.04,.28),t.add(d);const E=[new ae(.01,-.42),new ae(.28,-.42),new ae(.24,-.28),new ae(.46,.08),new ae(.54,.48),new ae(.48,.48),new ae(.42,.1),new ae(.01,-.24)];t.add(new Le(new gs(E,32),a));const S=new Le(new Mt(.44,.36,.24,24),new ot({color:"#f0a92e",roughness:.12,emissive:"#b56d0f",emissiveIntensity:.28}));if(S.position.y=.24,t.add(S),e){const M=new ot({color:"#f7cc54",roughness:.22,metalness:.82}),L=new Le(new ca(.46,.055,10,28),M);L.rotation.x=Math.PI/2,L.position.y=.06,this.bossJueExtras.add(L);for(const[w,y]of[[-.26,.16],[.26,.16],[0,-.28]]){const C=new Le(new Mt(.045,.025,.62,10),M);C.position.set(w,-.66,y),C.rotation.z=-w*.42,this.bossJueExtras.add(C)}for(const w of[-.15,.15]){const y=new Le(new Mt(.032,.032,.38,10),M);y.position.set(w,.62,.02);const C=new Le(new pn(.072,12,10),M);C.position.set(w,.82,.02),this.bossJueExtras.add(y,C)}t.add(this.bossJueExtras)}return t}buildWorld(){const e=new Le(new Vt(18,92),new ot({color:"#3b1e13",roughness:.9}));e.position.set(0,-34,-4.6),this.scene.add(e);const t=new tn({color:"#d4954a",transparent:!0,opacity:.28});for(const u of[-2.4,2.4]){const d=new Le(new Vt(1.8,3.6),t);d.position.set(u,1,-4.45),this.scene.add(d)}const n=new ot({color:"#5c2618",roughness:.65});for(const u of[-3.3,3.3]){const d=new Le(new Mt(.28,.3,88,14),n);d.position.set(u,-33,-3.2),this.scene.add(d)}const i=new ot({color:"#783b21",roughness:.48}),r=new ot({color:"#452010",roughness:.62}),a=new Le(new Wt(7.2,.34,2.6),i);a.position.set(0,-3.62,-2.1),this.scene.add(a);const o=new Le(new Wt(2.2,.04,2.64),new ot({color:"#9e261f",roughness:.72}));o.position.set(0,-3.43,-2.1),this.scene.add(o);for(const u of[-2.9,2.9]){const d=new Le(new Wt(.32,4.4,.32),r);d.position.set(u,-5.9,-2.4),this.scene.add(d)}const l=new ot({color:"#f2f5f7",roughness:.22,metalness:.12}),c=new Le(new pn(.32,16,14),l);c.position.set(1.55,-3.15,-2.2);const h=new Le(new Mt(.11,.14,.36,12),l);h.position.set(1.55,-2.78,-2.2),this.scene.add(c,h);const p=new Le(new Mt(.38,.28,.08,18),l);p.position.set(-.25,-3.4,-2);const m=new ot({color:"#cf8238",roughness:.68});for(let u=0;u<5;u++){const d=new Le(new pn(.08,8,8),m);d.position.set(-.39+u*.08,-3.31,-2+u%2*.1),this.scene.add(d)}this.scene.add(p);const f=[[-1.55,2.35,-3.2,"#ff6830"],[1.55,2.35,-3.2,"#ff6830"],[-.78,1.85,-3.9,"#ff8e38"],[.78,1.85,-3.9,"#ff8e38"],[-2.2,-12,-2.8,"#e89535"],[2.2,-16,-2.8,"#e89535"],[-2.3,-26,-2.8,"#5eb8d4"],[2.3,-31,-2.8,"#5eb8d4"],[-2.2,-41,-2.8,"#54c99b"],[2.2,-47,-2.8,"#54c99b"],[-2.1,-60,-2.6,"#ff3f63"],[2.1,-66,-2.6,"#ff3f63"]];for(const[u,d,E,S]of f){const M=new Un,L=new Le(new pn(.45,16,12),new tn({color:S}));L.scale.set(1,1.25,1);const w=new ot({color:"#d49d35",metalness:.7}),y=new Le(new Mt(.22,.25,.1,12),w);y.position.y=.56;const C=new Le(new Mt(.22,.22,.1,12),w);C.position.y=-.56,M.add(L,y,C),M.position.set(u,d,E),this.scene.add(M),this.lanterns.push(M)}const g=new ot({color:"#5c3b27",roughness:.75}),_=new ot({color:"#bf2e24",roughness:.6});for(let u=0;u<6;u++){const d=u%2===0?-2.2:2.2,E=-7.5-u*2.4,S=new Le(new pn(.55,14,12),g);S.scale.set(1,1.2,1),S.position.set(d,E,-2.2);const M=new Le(new Mt(.28,.3,.16,12),_);M.position.set(d,E+.64,-2.2),this.scene.add(S,M)}}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer?(this.renderer.setSize(this.width,this.height,!1),this.renderer.domElement.style.width=`${this.width}px`,this.renderer.domElement.style.height=`${this.height}px`):this.fallbackCanvas&&(this.fallbackCanvas.width=this.width,this.fallbackCanvas.height=this.height)}render(e){if(!this.renderer){if(this.fallbackCanvas){const u=this.fallbackCanvas.getContext("2d");u&&(u.fillStyle="#2d160e",u.fillRect(0,0,this.width,this.height),u.fillStyle="#ffd866",u.font="bold 16px sans-serif",u.textAlign="center",u.fillText("当前设备不支持 WebGL 3D，请切换水墨/像素/TOY风格",this.width/2,this.height/2))}return}const t=e.phase==="title";this.tmpColor.set(e.zone.bgMid),this.scene.background.lerp(this.tmpColor,.08),this.scene.fog.color.lerp(this.tmpColor,.08);const n=t?e.lobbyBestRank:e.playerRank;this.playerSleeveMat.color.set(n.sleeveMain),this.playerTrimMat.color.set(n.sleeveTrim);const i=e.visualBossRank;if(this.bossSleeveMat.color.set(i.sleeveMain),this.bossTrimMat.color.set(i.sleeveTrim),i.vessel!==this.lastBossVessel){this.lastBossVessel=i.vessel;const u={clay:"#b88d65",celadon:"#96cfc1",porcelain:"#f2f4f0",jade:"#f7f2e3",bronze:"#947e54",enamel:"#3a7c99",dragon:"#f5c63d"};this.bossCupMat.color.set(u[i.vessel])}this.bossJueExtras.visible=i.vessel==="jade"||i.vessel==="bronze"||i.vessel==="enamel"||i.vessel==="dragon";const r=-(e.playerDepthCm+e.playerVisualBounceCm)*jn,a=-(e.bossDepthCm+e.bossWobbleCm)*jn,o=-e.cameraDepthCm*jn,l=this.camera.aspect<.6?1.06:1.24;this.playerGroup.position.set(t?-l*.96:-l,r,.45),this.playerGroup.rotation.z=-e.playerTilt;const c=vs(e.bossEnterProgress),h=e.bossExitProgress,p=(1-c)*3+h*2.4;this.bossGroup.position.set((t?l*.96:l)+p,a,.45),this.bossGroup.rotation.z=-e.bossTilt;const m=Math.max(8.2,4.9/Math.max(.42,this.camera.aspect)),f=e.shakeIntensity>.2?(Math.random()-.5)*e.shakeIntensity*.012:0,g=e.shakeIntensity>.2?(Math.random()-.5)*e.shakeIntensity*.012:0,_=t?Math.sin(e.time*.55)*.48:0;if(this.camera.position.set(_+f,o+(t?.85:.35)+g,t?m+.5:m),this.camera.lookAt(0,o-(t?.42:.12),0),this.lanternGlowLight.position.set(0,o+2.2,-1.6),this.lanternGlowLight.color.set(e.zone.lanternColor),this.targetBandMesh.visible=!t,this.targetBandEdgeTop.visible=!t,this.targetBandEdgeBot.visible=!t,this.targetBandPerf.visible=!t&&e.mode!=="duel",!t)if(e.mode==="duel"){const u=Math.max(r,a),d=Math.min(r,a),E=Math.max(.08,u-d),S=E<=e.duelToleranceCm*jn;this.targetBandMesh.scale.set(1.2,E,1),this.targetBandMesh.position.set(0,(u+d)*.5,.35),this.targetBandMat.color.set(S?"#ffd859":"#ff5e4d"),this.targetBandEdgeTop.position.set(0,u,.38),this.targetBandEdgeBot.position.set(0,d,.38)}else{const u=Math.max(.28,e.toleranceCm*jn),d=a-.02,E=d-u,S=Math.min(u*.35,Math.min(2.3,e.toleranceCm*.28)*jn);this.targetBandMesh.scale.set(1,u,1),this.targetBandMesh.position.set(-.62,(d+E)*.5,.35),this.targetBandPerf.scale.set(1,Math.max(.08,S)/.16,1),this.targetBandPerf.position.set(-.62,d-S*.5,.37),this.targetBandPerf.material.opacity=e.inPerfectZone?.78:.26,e.inZone?(this.targetBandMat.color.set("#ffe04d"),this.targetBandMat.opacity=.5):e.tooLow?(this.targetBandMat.color.set("#e85c4a"),this.targetBandMat.opacity=.28):(this.targetBandMat.color.set("#fff3c4"),this.targetBandMat.opacity=.28),this.targetBandEdgeTop.position.set(-.62,d,.38),this.targetBandEdgeBot.position.set(-.62,E,.38)}if(e.clinkRing>.02){const u=.6+(1-e.clinkRing)*3.8;this.clinkRingMesh.visible=!0,this.clinkRingMesh.position.set(0,(r+a)*.5,.3),this.clinkRingMesh.scale.setScalar(u),this.clinkRingMesh.material.opacity=e.clinkRing*.8}else this.clinkRingMesh.visible=!1;this.lanterns.forEach((u,d)=>{u.rotation.z=Math.sin(e.time*1.4+d)*.055});for(let u=0;u<this.sparkMeshes.length;u++){const d=this.sparkMeshes[u],E=e.particles[u];if(!E){d.visible=!1;continue}d.visible=!0,d.position.set((E.x-.5)*4.5,o+(.5-E.y)*7.2,.5),d.rotation.x=E.life*7,d.rotation.y=E.life*5,d.scale.setScalar(E.life/E.maxLife*1.2+.3),d.material.color.set(E.color),d.material.opacity=Math.max(0,E.life/E.maxLife)}this.renderer.render(this.scene,this.camera)}captureSnapshot(){try{if(this.renderer)return this.renderer.domElement.toDataURL("image/png");if(this.fallbackCanvas)return this.fallbackCanvas.toDataURL("image/png")}catch{}return""}dispose(){this.renderer&&(this.renderer.dispose(),this.renderer.domElement.remove()),this.fallbackCanvas&&this.fallbackCanvas.remove()}}class Jp{constructor(e){N(this,"theme","ink");N(this,"canvas");N(this,"ctx");N(this,"width",390);N(this,"height",844);N(this,"paperPattern",null);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas",e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t,this.paperPattern=this.ctx.createPattern(this.createPaperTexture(),"repeat")}createPaperTexture(){const e=document.createElement("canvas");e.width=180,e.height=180;const t=e.getContext("2d");t.fillStyle="#f3e9d2",t.fillRect(0,0,180,180);for(let n=0;n<820;n++){const i=Math.random()*180,r=Math.random()*180,a=.02+Math.random()*.045;t.fillStyle=Math.random()>.45?`rgba(138, 108, 72, ${a})`:`rgba(255, 250, 236, ${a*1.4})`,t.fillRect(i,r,1+Math.random()*3,1)}for(let n=0;n<28;n++){t.strokeStyle=`rgba(122, 92, 58, ${.03+Math.random()*.035})`,t.lineWidth=.8,t.beginPath();const i=Math.random()*180,r=Math.random()*180;t.moveTo(i,r),t.quadraticCurveTo(i+8,r+(Math.random()-.5)*8,i+22,r+(Math.random()-.5)*10),t.stroke()}return e}resize(e,t){const n=Math.min(window.devicePixelRatio||1,2);this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.round(this.width*n),this.canvas.height=Math.round(this.height*n),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(n,0,0,n,0,0)}render(e){const t=this.ctx,n=this.width,i=this.height;if(t.save(),e.shakeIntensity>.2){const E=e.shakeIntensity*.55;t.translate((Math.random()-.5)*E,(Math.random()-.5)*E)}this.drawBackground(e,n,i),this.drawDepthWorld(e,n,i),Kp(t,n,i,e.time,e.cameraDepthCm<40?"#b88530":"#f5d273",22);const r=Math.max(7.2,Math.min(11.5,i/76)),a=e.phase==="title",o=a?i*.59:i*.53,l=e.bossDepthCm+e.bossWobbleCm,c=o+(l-e.cameraDepthCm)*r,h=o+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*r;if(!a)e.mode==="duel"?this.drawDuelBand(e,n,h,c,r):this.drawTargetBand(e,n,c,r);else{const E=t.createRadialGradient(n*.5,o-6,12,n*.5,o-6,n*.48);E.addColorStop(0,"rgba(242, 202, 108, 0.36)"),E.addColorStop(1,"rgba(242, 202, 108, 0)"),t.fillStyle=E,t.beginPath(),t.arc(n*.5,o-6,n*.48,0,Math.PI*2),t.fill()}const p=a?e.lobbyBestRank:e.playerRank,m=a?n*.33:n*.3;this.drawPlayerSide(t,m,h,p.sleeveMain,p.sleeveDark,p.sleeveTrim,p.vessel,e.playerTilt,e.liquidSloshPlayer,e.time,n);const f=vs(e.bossEnterProgress),g=e.bossExitProgress,_=(1-f)*n*.38+g*n*.25,u=(a?n*.67:n*.7)+_,d=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.05,Math.min(1,f*(1-g*.85))),this.drawBossSide(t,u,c,d.sleeveMain,d.sleeveDark,d.sleeveTrim,d.sleeveAccent,d.vessel,e.bossTilt,e.liquidSloshBoss,e.time,n),t.restore(),this.drawParticles(e,n,i),fl(t,e,n,i,m,h,"#e6b84c","#4a2e16"),e.flashAlpha>.01&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.25,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawBackground(e,t,n){const i=this.ctx,r=e.cameraDepthCm;this.paperPattern?(i.fillStyle=this.paperPattern,i.fillRect(0,0,t,n)):(i.fillStyle="#f2e8d1",i.fillRect(0,0,t,n));const a=Math.min(1,Math.max(0,(r-32)/520)),o=i.createLinearGradient(0,0,0,n);if(r<40?(o.addColorStop(0,"rgba(222, 200, 162, 0.34)"),o.addColorStop(.52,"rgba(204, 178, 134, 0.14)"),o.addColorStop(1,"rgba(96, 66, 42, 0.34)")):r<240?(o.addColorStop(0,`rgba(42, 30, 22, ${.42+a*.22})`),o.addColorStop(.6,`rgba(74, 56, 40, ${.38+a*.18})`),o.addColorStop(1,`rgba(34, 24, 18, ${.52+a*.2})`)):r<650?(o.addColorStop(0,"rgba(24, 34, 38, 0.72)"),o.addColorStop(.55,"rgba(38, 46, 42, 0.62)"),o.addColorStop(1,"rgba(18, 22, 22, 0.78)")):(o.addColorStop(0,"rgba(42, 16, 22, 0.80)"),o.addColorStop(.55,"rgba(66, 24, 34, 0.68)"),o.addColorStop(1,"rgba(20, 8, 12, 0.84)")),i.fillStyle=o,i.fillRect(0,0,t,n),r<65){i.save(),i.globalAlpha=Math.max(0,1-(r-15)/50),i.fillStyle="rgba(72, 62, 52, 0.11)",i.beginPath(),i.moveTo(0,n*.62),i.quadraticCurveTo(t*.22,n*.44,t*.48,n*.54),i.quadraticCurveTo(t*.78,n*.4,t,n*.56),i.lineTo(t,n),i.lineTo(0,n),i.closePath(),i.fill(),i.fillStyle="rgba(92, 72, 54, 0.08)",i.beginPath(),i.moveTo(0,n*.68),i.quadraticCurveTo(t*.3,n*.54,t*.62,n*.62),i.quadraticCurveTo(t*.85,n*.5,t,n*.66),i.lineTo(t,n),i.lineTo(0,n),i.closePath(),i.fill();for(let l=0;l<3;l++){const c=t*(.2+l*.32)+Math.sin(e.time*.22+l)*14,h=n*.16+l*20;i.fillStyle="rgba(66, 54, 42, 0.09)",i.beginPath(),i.ellipse(c,h,t*.28,42,0,0,Math.PI*2),i.fill()}i.restore()}}drawDepthWorld(e,t,n){const i=this.ctx,r=e.cameraDepthCm,a=Math.max(7.2,Math.min(11.5,n/76)),o=(1-r)*a;if(r<80){i.save(),i.globalAlpha=Math.max(0,1-(r-12)/52),i.strokeStyle="rgba(92, 62, 38, 0.24)",i.lineWidth=2;const h=n*.22+o*.25;for(const m of[14,t-94]){i.fillStyle="rgba(255, 224, 152, 0.22)",i.fillRect(m,h,80,185),i.strokeRect(m,h,80,185);for(let f=1;f<4;f++)i.beginPath(),i.moveTo(m+f*20,h),i.lineTo(m+f*20,h+185),i.stroke();for(let f=1;f<7;f++)i.beginPath(),i.moveTo(m,h+f*26),i.lineTo(m+80,h+f*26),i.stroke()}const p=n*.14+o*.4;this.drawInkLantern(t*.13,p,21,e.time,"#d1432d"),this.drawInkLantern(t*.87,p+4,21,e.time+1.2,"#d1432d"),this.drawInkLantern(t*.28,p+34,13,e.time+.6,"#dc5b34"),this.drawInkLantern(t*.72,p+30,13,e.time+2,"#dc5b34"),i.restore()}const l=e.phase==="title"?n*.59:n*.53,c=e.phase==="title"?n*.77:l+(40-r)*a+28;if(c>-120&&c<n+80){i.save(),i.fillStyle="#3b2416",i.fillRect(t*.08,c+26,16,260),i.fillRect(t*.92-16,c+26,16,260);const h=i.createLinearGradient(0,c,0,c+44);h.addColorStop(0,"#855333"),h.addColorStop(.55,"#593420"),h.addColorStop(1,"#3d2214"),i.fillStyle=h,i.fillRect(0,c,t,38),i.strokeStyle="#2a160c",i.lineWidth=2.5,i.strokeRect(-2,c,t+4,38),i.fillStyle="#472818",i.fillRect(0,c+38,t,24),i.strokeStyle="#b4874b",i.lineWidth=1.2;for(let p=22;p<t-24;p+=48)i.strokeRect(p,c+44,30,12);this.drawInkWinePot(t*.74,c-6),this.drawInkDish(t*.27,c+12,"#823b26"),this.drawInkDish(t*.5,c+16,"#c27e35"),i.restore()}if(r>55&&r<320){const h=Math.min(.85,(r-55)/50)*Math.min(1,(320-r)/50);i.save(),i.globalAlpha=h;const p=-(r-120)*a*.38%140;for(let m=-1;m<4;m++){const f=n*.25+m*145+p;this.drawInkJar(t*.12,f),this.drawInkJar(t*.88,f+40)}i.restore()}if(r>210&&r<460){i.save(),i.strokeStyle="rgba(130, 182, 194, 0.18)",i.lineWidth=1.5;const h=-(r*a*.35)%44;for(let p=h;p<n;p+=44){i.beginPath(),i.moveTo(0,p),i.lineTo(t,p),i.stroke();const m=Math.round(p/44)%2*32;for(let f=m;f<t;f+=64)i.beginPath(),i.moveTo(f,p),i.lineTo(f,p+44),i.stroke()}i.restore()}if(r>380){i.save();const h=r>=650?"#e63c5a":"#4ec494",p=-(r*a*.28)%220;for(let m=0;m<4;m++){const f=m*220+p+80;this.drawInkLantern(t*.1,f,15,e.time+m,h),this.drawInkLantern(t*.9,f+70,15,e.time+m+1,h)}i.restore()}i.save(),i.strokeStyle=r<40?"rgba(90, 62, 36, 0.28)":"rgba(218, 185, 118, 0.24)",i.lineWidth=1.5,i.strokeRect(8,8,t-16,n-16),i.restore()}drawInkLantern(e,t,n,i,r){const a=this.ctx,o=Math.sin(i*1.4)*2.5;a.save(),a.translate(e+o,t);const l=a.createRadialGradient(0,0,n*.2,0,0,n*2.8);l.addColorStop(0,"rgba(255, 198, 92, 0.42)"),l.addColorStop(1,"rgba(255, 140, 60, 0)"),a.fillStyle=l,a.beginPath(),a.arc(0,0,n*2.8,0,Math.PI*2),a.fill(),a.strokeStyle="#5c3c22",a.lineWidth=1.5,a.beginPath(),a.moveTo(0,-n-42),a.lineTo(0,-n),a.stroke(),a.fillStyle=r,a.beginPath(),a.ellipse(0,0,n*.85,n*1.02,0,0,Math.PI*2),a.fill(),a.strokeStyle="#4f2014",a.lineWidth=1.4,a.stroke(),a.fillStyle="rgba(255, 232, 160, 0.58)",a.beginPath(),a.ellipse(0,0,n*.36,n*.62,0,0,Math.PI*2),a.fill(),a.fillStyle="#c89b3c",a.fillRect(-n*.42,-n*1.08,n*.84,4),a.fillRect(-n*.42,n*.96,n*.84,4),a.strokeStyle=r,a.lineWidth=2,a.beginPath(),a.moveTo(0,n*1.02),a.lineTo(0,n*1.72),a.stroke(),a.restore()}drawInkWinePot(e,t){const n=this.ctx;n.save(),n.translate(e,t),n.fillStyle="#f2f0e6",n.strokeStyle="#3b4a5e",n.lineWidth=1.6,n.beginPath(),n.ellipse(0,0,16,18,0,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle="#3c63a6",n.beginPath(),n.arc(0,2,8,.2,Math.PI-.2),n.stroke(),n.fillStyle="#f2f0e6",n.fillRect(-5,-27,10,12),n.strokeStyle="#3b4a5e",n.strokeRect(-5,-27,10,12),n.fillStyle="#3c63a6",n.fillRect(-7,-31,14,4),n.beginPath(),n.moveTo(-14,-4),n.quadraticCurveTo(-28,-10,-24,-22),n.stroke(),n.restore()}drawInkDish(e,t,n){const i=this.ctx;i.save(),i.translate(e,t),i.fillStyle="#f2efe6",i.strokeStyle="#475461",i.lineWidth=1.3,i.beginPath(),i.ellipse(0,0,24,7,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=n;for(let r=-2;r<=2;r++)i.beginPath(),i.ellipse(r*6,-3+Math.abs(r),5,3,0,0,Math.PI*2),i.fill();i.restore()}drawInkJar(e,t){const n=this.ctx;n.save(),n.translate(e,t),n.fillStyle="#5c3c28",n.strokeStyle="#26170e",n.lineWidth=1.6,n.beginPath(),n.ellipse(0,0,22,26,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#b32f24",n.beginPath(),n.ellipse(0,-24,11,5,0,0,Math.PI*2),n.fill(),n.fillStyle="#e8d7ae",n.beginPath(),n.moveTo(0,-10),n.lineTo(10,0),n.lineTo(0,10),n.lineTo(-10,0),n.closePath(),n.fill(),n.restore()}drawTargetBand(e,t,n,i){const r=this.ctx,a=n+1,o=Math.max(26,e.toleranceCm*i),l=t*.63,c=Math.min(o*.36,Math.min(2.3,e.toleranceCm*.28)*i);r.save();const h=r.createLinearGradient(0,a,l,a);e.inZone?(h.addColorStop(0,"rgba(246, 200, 74, 0.32)"),h.addColorStop(.55,"rgba(255, 214, 92, 0.60)"),h.addColorStop(1,"rgba(255, 232, 140, 0.78)")):e.tooLow?(h.addColorStop(0,"rgba(180, 72, 62, 0.14)"),h.addColorStop(1,"rgba(214, 88, 74, 0.36)")):(h.addColorStop(0,"rgba(235, 205, 132, 0.15)"),h.addColorStop(1,"rgba(252, 224, 148, 0.44)")),r.fillStyle=h,r.fillRect(0,a,l,o),r.fillStyle=e.inPerfectZone?"rgba(255, 238, 120, 0.78)":"rgba(255, 218, 92, 0.28)",r.fillRect(0,a,l,c),r.strokeStyle=e.inZone?"rgba(255, 248, 200, 0.78)":"rgba(194, 150, 74, 0.45)",r.lineWidth=1.4;const p=e.time*16%60;for(let m=-40+p;m<l-20;m+=68){const f=a+o*.56;r.beginPath(),r.arc(m,f,7,Math.PI,Math.PI*2),r.arc(m+12,f-2,9,Math.PI,Math.PI*2),r.stroke()}r.setLineDash([8,6]),r.strokeStyle=e.inZone?"#fff0a8":"#d6a444",r.lineWidth=e.inZone?2.4:1.7,r.beginPath(),r.moveTo(0,a),r.lineTo(l,a),r.moveTo(0,a+o),r.lineTo(l,a+o),r.stroke(),r.setLineDash([]),r.strokeStyle="#ffd666",r.lineWidth=2,r.beginPath(),r.moveTo(l,a),r.lineTo(l,a+o),r.stroke(),r.restore()}drawDuelBand(e,t,n,i,r){const a=this.ctx,o=Math.min(n,i),l=Math.max(n,i),c=l-o<=e.duelToleranceCm*r;a.save(),a.fillStyle=c?"rgba(245, 200, 74, 0.28)":"rgba(214, 72, 62, 0.25)",a.fillRect(t*.14,o,t*.72,Math.max(4,l-o)),a.strokeStyle=c?"#ffe072":"#ff6b5c",a.setLineDash([6,5]),a.lineWidth=2,a.beginPath(),a.moveTo(t*.14,o),a.lineTo(t*.86,o),a.moveTo(t*.14,l),a.lineTo(t*.86,l),a.stroke(),a.restore()}drawPlayerSide(e,t,n,i,r,a,o,l,c,h,p){e.save(),e.translate(t,n),e.rotate(l);const m=-t-18,f=e.createLinearGradient(0,-14,0,96);f.addColorStop(0,i),f.addColorStop(1,r),e.fillStyle=f,e.beginPath(),e.moveTo(m,8),e.lineTo(-42,4),e.quadraticCurveTo(-36,44,-44,78),e.quadraticCurveTo(-95,122,m,116),e.closePath(),e.fill(),e.strokeStyle="#332419",e.lineWidth=2.2,e.stroke(),e.strokeStyle="rgba(255, 250, 236, 0.22)",e.lineWidth=1.4,e.beginPath(),e.moveTo(-66,22),e.quadraticCurveTo(-110,28,m+10,20),e.stroke(),e.beginPath(),e.moveTo(-64,52),e.quadraticCurveTo(-115,62,m+10,58),e.stroke(),e.fillStyle=a,e.strokeStyle="#332419",e.lineWidth=2,e.fillRect(-52,4,12,68),e.strokeRect(-52,4,12,68),e.fillStyle="#f5f0e3",e.fillRect(-40,8,9,58),e.strokeRect(-40,8,9,58),e.fillStyle="#f2caa8",e.strokeStyle="#5c3c28",e.lineWidth=1.8,e.beginPath(),e.roundRect(-34,14,34,24,9),e.fill(),e.stroke(),e.beginPath(),e.ellipse(-10,12,11,6,-.25,0,Math.PI*2),e.fill(),e.stroke(),this.drawVessel(e,0,0,o,!1,c,h,p>340?1:.92),e.restore()}drawBossSide(e,t,n,i,r,a,o,l,c,h,p,m){e.save(),e.translate(t,n),e.rotate(c);const f=m-t+180,g=e.createLinearGradient(0,-14,0,96);g.addColorStop(0,i),g.addColorStop(1,r),e.fillStyle=g,e.beginPath(),e.moveTo(f,6),e.lineTo(44,4),e.quadraticCurveTo(38,46,46,86),e.quadraticCurveTo(96,130,f,122),e.closePath(),e.fill(),e.strokeStyle="#332018",e.lineWidth=2.2,e.stroke(),e.strokeStyle="rgba(255, 224, 140, 0.25)",e.lineWidth=1.4,e.beginPath(),e.moveTo(72,24),e.quadraticCurveTo(120,30,190,22),e.stroke(),e.fillStyle=a,e.strokeStyle="#332018",e.lineWidth=2,e.fillRect(42,4,14,72),e.strokeRect(42,4,14,72),e.fillStyle=o;for(let _=0;_<3;_++)e.beginPath(),e.arc(49,20+_*20,3.2,0,Math.PI*2),e.fill();e.fillStyle="#f5f0e3",e.fillRect(33,8,9,60),e.strokeRect(33,8,9,60),e.fillStyle="#f2caa8",e.strokeStyle="#5c3c28",e.lineWidth=1.8,e.beginPath(),e.roundRect(2,12,34,24,9),e.fill(),e.stroke(),this.drawVessel(e,0,0,l,!0,h,p,m>340?1:.92),e.restore()}drawVessel(e,t,n,i,r,a,o,l){e.save(),e.translate(t,n),e.scale(l,l);const c=Math.sin(o*9)*a*3.2;if(r&&(i==="jade"||i==="bronze"||i==="enamel"||i==="dragon")){const p=i==="dragon"?"#f0be38":i==="bronze"?"#8b7958":i==="enamel"?"#36758f":"#f5f1e4",m=i==="dragon"?"#fff0a3":"#d8a63c";e.fillStyle=p,e.strokeStyle="#332318",e.lineWidth=2,e.beginPath(),e.moveTo(-14,16),e.lineTo(-22,52),e.lineTo(-12,52),e.lineTo(-6,16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-3,18),e.lineTo(-4,46),e.lineTo(4,46),e.lineTo(3,18),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(8,16),e.lineTo(14,52),e.lineTo(24,52),e.lineTo(16,16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-24,-18),e.lineTo(24,-18),e.quadraticCurveTo(22,18,0,22),e.quadraticCurveTo(-22,18,-24,-18),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-22,-16),e.quadraticCurveTo(-40,-24,-46,-32),e.quadraticCurveTo(-30,-18,-20,-6),e.fill(),e.stroke(),e.beginPath(),e.moveTo(22,-15),e.quadraticCurveTo(38,-22,42,-26),e.lineTo(38,-14),e.lineTo(20,-6),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.42)",e.fillRect(-16,-15,7,26),e.fillStyle=m;for(const f of[-10,4])e.fillRect(f,-44,5,26),e.strokeRect(f,-44,5,26),e.beginPath(),e.arc(f+2.5,-45,5,0,Math.PI*2),e.fill(),e.stroke();e.fillRect(-22,-4,44,12),e.strokeRect(-22,-4,44,12),e.fillStyle="#e5a432",e.beginPath(),e.ellipse(0,-18+c*.4,21,5.5,0,0,Math.PI*2),e.fill(),e.strokeStyle="#332318",e.lineWidth=1.6,e.stroke()}else{const p={clay:["#b38963","#805b3c","#2b1c12"],celadon:["#a4d4c8","#73a89a","#26423a"],porcelain:["#f2f4f0","#cfd7d4","#2e4a73"],jade:["#f5f2e6","#d8d2bc","#4f4632"],bronze:["#a38d62","#6b593a","#261e12"],enamel:["#4c91ad","#285a6e","#d6a43c"],dragon:["#f2c23c","#b88318","#5c1812"]},[m,f,g]=p[i];e.fillStyle=f,e.strokeStyle=g,e.lineWidth=2,e.fillRect(-13,22,26,7),e.strokeRect(-13,22,26,7);const _=e.createLinearGradient(-24,0,24,0);_.addColorStop(0,m),_.addColorStop(.7,m),_.addColorStop(1,f),e.fillStyle=_,e.beginPath(),e.moveTo(-26,-12),e.lineTo(26,-12),e.lineTo(18,18),e.quadraticCurveTo(0,26,-18,18),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath(),e.moveTo(-18,-8),e.lineTo(-10,-8),e.lineTo(-7,16),e.lineTo(-13,15),e.closePath(),e.fill(),e.fillStyle="#f5f2ea",e.beginPath(),e.ellipse(0,-12,26,7.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#e5a432",e.beginPath(),e.ellipse(0,-11.5+c*.45,21,5,0,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 248, 198, 0.7)",e.beginPath(),e.ellipse(-6,-12.5+c*.35,8,1.8,0,0,Math.PI*2),e.fill()}e.restore()}drawParticles(e,t,n){const i=this.ctx;for(const r of e.particles){const a=Math.max(0,r.life/r.maxLife);i.save(),i.globalAlpha=a,i.fillStyle=r.color;const o=r.x*t,l=r.y*n;r.kind==="gold"?(i.translate(o,l),i.rotate(r.life*6),i.fillRect(-r.size*.5,-r.size*.5,r.size,r.size)):(i.beginPath(),i.arc(o,l,r.size*.65,0,Math.PI*2),i.fill()),i.restore()}}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}dispose(){this.canvas.remove()}}class jp{constructor(e){N(this,"theme","pixel");N(this,"canvas");N(this,"ctx");N(this,"W",180);N(this,"H",320);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas stage-canvas--pixel",this.canvas.width=this.W,this.canvas.height=this.H,e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t,this.ctx.imageSmoothingEnabled=!1}resize(e,t){this.canvas.style.width=`${Math.max(1,e)}px`,this.canvas.style.height=`${Math.max(1,t)}px`}p(e,t,n,i,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.floor(e),Math.floor(t),Math.floor(n),Math.floor(i))}render(e){const t=this.ctx,n=this.W,i=this.H,r=e.phase==="title";t.imageSmoothingEnabled=!1;const a=e.shakeIntensity>.2?Math.round((Math.random()-.5)*e.shakeIntensity*.4):0,o=e.shakeIntensity>.2?Math.round((Math.random()-.5)*e.shakeIntensity*.4):0;t.save(),t.translate(a,o);const l=e.cameraDepthCm,c=e.zone;if(this.p(0,0,n,i,c.bgTop),this.p(0,56,n,170,c.bgMid),this.p(0,226,n,94,c.bgBot),l<220)for(let y=12;y<n;y+=15)this.p(y,32,1,204,"rgba(0,0,0,0.22)"),this.p(y+1,32,1,204,"rgba(255,205,130,0.06)");else{const y=Math.floor(-l*3.1%16);for(let C=y;C<i;C+=16){this.p(0,C,n,1,"rgba(0,0,0,0.3)");const W=Math.floor(C/16)%2*14;for(let v=W;v<n;v+=28)this.p(v,C,1,16,"rgba(0,0,0,0.3)")}}this.p(0,0,n,16,"#1a0c07"),this.p(0,16,n,9,"#3e1e11"),this.p(0,25,n,2,"#6d381c");for(let y=8;y<n;y+=24)this.p(y,18,12,5,"#592c16"),this.p(y+3,19,6,3,"#8d4c23");this.p(0,26,12,i,"#461a11"),this.p(2,26,3,i,"#6e2818"),this.p(n-12,26,12,i,"#461a11"),this.p(n-5,26,3,i,"#6e2818");const h=(1-l)*3.6;if(l<90){const y=84+h*.35;this.drawLatticeWindow(16,y,38,88),this.drawLatticeWindow(126,y,38,88),this.drawLantern(26,48+h*.4,!0,e.time,c.lanternColor),this.drawLantern(154,48+h*.4,!0,e.time+1,c.lanternColor),this.drawLantern(54,66+h*.4,!1,e.time+.5,c.lanternColor),this.drawLantern(126,66+h*.4,!1,e.time+1.5,c.lanternColor),this.drawCandle(68,162+h*.35,e.time),this.drawCandle(112,162+h*.35,e.time+1.6)}else{const y=Math.floor(-l*2.1%110);for(let C=0;C<4;C++)this.drawLantern(22,y+C*110+20,!1,e.time+C,c.lanternColor),this.drawLantern(158,y+C*110+60,!1,e.time+C+.8,c.lanternColor)}if(l>75&&l<280){const y=Math.floor((120-l)*1.4)%90;for(let C=0;C<3;C++)this.drawJar(18,90+C*86+y),this.drawJar(142,118+C*86+y)}const f=Math.floor(r?238:(r?186:178)+(40-l)*4.1+24);if(f>-65&&f<i+30){this.p(0,f,n,28,"#683017"),this.p(0,f,n,3,"#8b4724"),this.p(0,f+28,n,4,"#3a170c"),this.p(0,f+32,n,48,"#471e10"),this.p(12,f+38,156,18,"#38150b");for(let y=22;y<152;y+=26)this.p(y,f+42,16,10,"#5a2815");this.drawPot(122,f-12),this.p(46,f+13,22,4,"#e5ecef"),this.p(47,f+14,20,1,"#3b6db8"),this.p(48,f+9,14,4,"#8c371e"),this.p(88,f+15,18,4,"#e5ecef"),this.p(90,f+12,14,3,"#d48434")}for(let y=0;y<12;y++){const C=Math.floor((y*23+Math.sin(e.time*.6+y)*12)%n),W=Math.floor(((y*41-e.time*10)%i+i)%i);this.p(C,W,1,1,"#ffe896")}const g=4.1,_=r?186:178,u=_+(e.bossDepthCm+e.bossWobbleCm-e.cameraDepthCm)*g,d=_+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*g;if(!r)if(e.mode==="duel"){const y=Math.min(d,u),C=Math.max(4,Math.abs(d-u)),W=C<=e.duelToleranceCm*g;this.p(18,y,n-36,C,W?"rgba(255, 215, 65, 0.30)":"rgba(255, 90, 75, 0.28)");for(let v=18;v<n-18;v+=5)this.p(v,y,3,1,W?"#fff08a":"#ff8a7a"),this.p(v,y+C,3,1,W?"#fff08a":"#ff8a7a")}else{const y=Math.floor(u+1),C=Math.max(18,Math.floor(e.toleranceCm*g)),W=109,v=Math.max(4,Math.min(C*.35,Math.floor(Math.min(2.3,e.toleranceCm*.28)*g)));t.fillStyle=e.inZone?"rgba(255, 218, 66, 0.44)":e.tooLow?"rgba(220, 76, 60, 0.24)":"rgba(255, 215, 80, 0.24)",t.fillRect(4,y,W-4,C),this.p(4,y,W-4,v,e.inPerfectZone?"rgba(255, 245, 130, 0.65)":"rgba(255, 224, 96, 0.25)");for(let k=4;k<W;k+=5)this.p(k,y,3,1,e.inZone?"#ffffff":"#ffe47a"),this.p(k,y+C-1,3,1,e.inZone?"#ffffff":"#ffe47a");this.p(W,y,1,C,"#fff08a");const T=10+Math.floor(e.time*28%88);this.p(T,y+Math.floor(C*.5),2,2,"#fff8c2")}const E=r?e.lobbyBestRank:e.playerRank,S=r?60:56;this.drawLeftHand(S,d,E.sleeveMain,E.sleeveDark,E.sleeveTrim,E.vessel);const M=vs(e.bossEnterProgress),L=Math.round((1-M)*56+e.bossExitProgress*44),w=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.08,Math.min(1,M*(1-e.bossExitProgress*.85))),this.drawRightHand((r?120:122)+L,u,w.sleeveMain,w.sleeveDark,w.sleeveTrim,w.sleeveAccent,w.vessel),t.restore();for(const y of e.particles)this.p(y.x*n-1,y.y*i-1,2,2,y.color);if(e.clinkRing>.04){const y=8+(1-e.clinkRing)*48;t.save(),t.globalAlpha=e.clinkRing*.75,t.strokeStyle="#ffe055",t.lineWidth=2,t.beginPath(),t.arc(n*.5,(d+u)*.5,y,0,Math.PI*2),t.stroke(),t.restore()}if(e.pressRipple>.02&&!r){const y=e.pressX*n,C=e.pressY*i,W=6+e.pressRipple*22;t.save(),t.globalAlpha=(1-e.pressRipple)*.65,t.strokeStyle="#ffd558",t.lineWidth=1.5,t.beginPath(),t.arc(y,C,W,0,Math.PI*2),t.stroke(),t.restore()}if(e.pressSpeedNorm>.08&&!r)for(let y=0;y<3;y++){const C=d-20+Math.floor((e.time*70+y*7)%16);this.p(S-10+y*10,C,1,4,"#ffe88a")}e.flashAlpha>.02&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.25,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawCandle(e,t,n){const i=Math.sin(n*9+e)>0?1:0;this.ctx.fillStyle="rgba(255, 196, 80, 0.2)",this.ctx.beginPath(),this.ctx.arc(e,t-2,10+i,0,Math.PI*2),this.ctx.fill(),this.p(e-1,t,3,5,"#f2e0bd"),this.p(e,t-3-i,1,2+i,"#ffae2a"),this.p(e,t-2,1,1,"#fff6b8")}drawLatticeWindow(e,t,n,i){this.p(e-2,t-2,n+4,i+4,"#210e09"),this.p(e,t,n,i,"#b87a36"),this.p(e+2,t+2,n-4,i-4,"#d99c4e");for(let r=e+9;r<e+n-2;r+=9)this.p(r,t,2,i,"#421e10");for(let r=t+10;r<t+i-2;r+=11)this.p(e,r,n,2,"#421e10")}drawLantern(e,t,n,i,r){const a=Math.round(Math.sin(i*1.4)*1.2),o=e+a,l=n?18:12;this.ctx.fillStyle="rgba(255, 165, 65, 0.16)",this.ctx.beginPath(),this.ctx.arc(o,t+l,l,0,Math.PI*2),this.ctx.fill(),this.p(o,16,1,Math.max(0,t-16),"#5c2c12"),n?(this.p(o-5,t,11,2,"#d49a2a"),this.p(o-8,t+2,17,16,r),this.p(o-4,t+4,9,12,"#ffbe4a"),this.p(o-2,t+6,5,8,"#fff29c"),this.p(o-5,t+18,11,2,"#d49a2a"),this.p(o,t+20,1,9,r)):(this.p(o-4,t,9,2,"#d49a2a"),this.p(o-6,t+2,13,12,r),this.p(o-3,t+4,7,8,"#ffd259"),this.p(o-3,t+14,7,2,"#d49a2a"),this.p(o,t+16,1,5,r))}drawJar(e,t){this.p(e,t,20,22,"#5c3c28"),this.p(e+2,t-3,16,4,"#b82d24"),this.p(e+7,t+7,6,6,"#e8d7ae")}drawPot(e,t){this.p(e+2,t+9,12,10,"#eef4f7"),this.p(e+4,t+12,3,2,"#2d5ca8"),this.p(e+9,t+13,3,2,"#2d5ca8"),this.p(e+5,t+3,6,6,"#f6fbff"),this.p(e+4,t+1,8,2,"#2d5ca8"),this.p(e-2,t+7,4,2,"#edf4f7")}drawLeftHand(e,t,n,i,r,a){const o=Math.floor(t);this.p(0,o+1,29,28,i),this.p(0,o+3,26,23,n),this.p(0,o+20,20,18,i),this.p(23,o+2,4,24,r),this.p(27,o+4,4,20,"#f0eee4"),this.p(30,o+6,18,9,"#2b150e"),this.p(31,o+7,16,7,"#f2ba94"),this.p(40,o+5,8,4,"#f7cba8");const l={clay:["#b38963","#7a5437"],celadon:["#8bc7ba","#538c80"],porcelain:["#eef2ee","#b8c4c0"],jade:["#f2eee0","#c4bca2"],bronze:["#9e875b","#635334"],enamel:["#4a8da8","#29576b"],dragon:["#f0bf3a","#b08016"]},[c,h]=l[a];this.p(e-10,o-9,20,19,"#192b24"),this.p(e-9,o-8,18,10,c),this.p(e-7,o+2,14,6,h),this.p(e-5,o+8,10,2,h),this.p(e-7,o-8,14,2,"#f0b83a"),this.p(e-7,o-6,2,9,"rgba(255,255,255,0.45)")}drawRightHand(e,t,n,i,r,a,o){const l=Math.floor(t);this.p(e+28,l-4,48,34,i),this.p(e+30,l-2,46,28,n),this.p(e+34,l+22,42,18,i),this.p(e+26,l-3,5,30,r),this.p(e+28,l+4,2,3,a),this.p(e+28,l+14,2,3,a),this.p(e+21,l-1,5,25,"#f2efe4"),this.p(e+8,l+3,14,10,"#2b150e"),this.p(e+9,l+4,12,8,"#f2ba94");const c=o==="jade"||o==="bronze"||o==="enamel"||o==="dragon",h=o==="dragon"?"#f2c43a":o==="bronze"?"#9e875b":o==="enamel"?"#3d7e99":"#f2eee0";c?(this.p(e-8,l+10,3,14,"#2b1a10"),this.p(e-7,l+10,1,13,h),this.p(e-1,l+10,3,12,"#2b1a10"),this.p(e,l+10,1,11,h),this.p(e+6,l+10,3,14,"#2b1a10"),this.p(e+7,l+10,1,13,h),this.p(e-11,l-10,22,20,"#2b1a10"),this.p(e-10,l-9,20,18,h),this.p(e-17,l-12,8,5,h),this.p(e+9,l-12,8,5,h),this.p(e-10,l-2,20,6,"#d99e28"),this.p(e-10,l-2,20,1,"#ffe88a"),this.p(e-5,l-20,2,10,"#ffd24d"),this.p(e+3,l-18,2,8,"#ffd24d"),this.p(e-6,l-21,4,2,"#ffe88a"),this.p(e+2,l-19,4,2,"#ffe88a")):(this.p(e-10,l-9,20,19,"#1f1610"),this.p(e-9,l-8,18,16,h),this.p(e-7,l-8,14,2,"#f0b83a"))}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}dispose(){this.canvas.remove()}}class Qp{constructor(e){N(this,"theme","toy");N(this,"canvas");N(this,"ctx");N(this,"width",390);N(this,"height",460);this.canvas=document.createElement("canvas"),this.canvas.className="stage-canvas",e.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Canvas 2D 不可用");this.ctx=t}resize(e,t){const n=Math.min(window.devicePixelRatio||1,2);this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.round(this.width*n),this.canvas.height=Math.round(this.height*n),this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.ctx.setTransform(n,0,0,n,0,0)}render(e){const t=this.ctx,n=this.width,i=this.height,r=e.cameraDepthCm,a=e.phase==="title";t.save(),e.shakeIntensity>.2&&t.translate((Math.random()-.5)*e.shakeIntensity*.6,(Math.random()-.5)*e.shakeIntensity*.6);const o=[["#fffaf0","#fff0bf","#e6f6fe"],["#f7efe2","#ffe0ea","#fff3c4"],["#edf4f7","#d8f2fd","#e8e2ff"],["#f3e8f7","#ffe0ea","#d6f5dc"]],[l,c,h]=r<40?o[0]:r<120?o[1]:r<400?o[2]:o[3];t.fillStyle=l,t.fillRect(0,0,n,i),t.save(),t.rotate(-.46);for(let w=-i;w<n+i;w+=42)t.fillStyle=c,t.fillRect(w,-i,16,i*3),t.fillStyle=h,t.fillRect(w+24,-i,7,i*3);t.restore(),[[.1,.22,"#9463f7","sq"],[.88,.28,"#5bc5f2","dot"],[.5,.16,"#fce055","star"],[.82,.66,"#5dd36d","dot"]].forEach(([w,y,C,W],v)=>{const T=w*n,k=y*i+Math.sin(e.time*1.4+v)*5;if(t.save(),t.translate(T,k),t.rotate(e.time*.25*(v%2===0?1:-1)),t.fillStyle=C,t.strokeStyle="#141824",t.lineWidth=2.4,W==="sq")t.fillRect(-7,-7,14,14),t.strokeRect(-7,-7,14,14);else if(W==="dot")t.beginPath(),t.arc(0,0,7,0,Math.PI*2),t.fill(),t.stroke();else{t.beginPath();for(let z=0;z<5;z++){const X=Math.PI*2*z/5-Math.PI/2,K=X+Math.PI/5;t.lineTo(Math.cos(X)*11,Math.sin(X)*11),t.lineTo(Math.cos(K)*5,Math.sin(K)*5)}t.closePath(),t.fill(),t.stroke()}t.restore()});const m=(1-r)*6.5;r<85&&(this.drawPopLantern(n*.17,54+m*.25,22,e.time,"#f46b92"),this.drawPopLantern(n*.83,50+m*.25,20,e.time+1.1,"#f46b92"),!e.chantText&&!a&&(t.save(),t.translate(n*.5,62+m*.2),t.rotate(-.04),t.fillStyle="#141824",t.fillRect(-52,-13,108,30),t.fillStyle="#ffffff",t.strokeStyle="#141824",t.lineWidth=3,t.fillRect(-55,-16,108,30),t.strokeRect(-55,-16,108,30),t.fillStyle="#141824",t.font='900 15px "PingFang SC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("醉仙酒楼",-1,-1),t.restore()));const f=Math.max(6.2,Math.min(9.5,i/52)),g=a?i*.56:i*.5,_=a?i*.83:g+(40-r)*f+30;if(_>-60&&_<i+40){t.fillStyle="#8d4d2c",t.strokeStyle="#141824",t.lineWidth=3.5,t.fillRect(-2,_,n+4,80),t.strokeRect(-2,_,n+4,80),t.fillStyle="#b86b3f",t.fillRect(-2,_,n+4,22),t.strokeRect(-2,_,n+4,22);const w=["#fce055","#5bc5f2","#f46b92","#5dd36d","#9463f7"],y=(n-44)/5;w.forEach((C,W)=>{t.fillStyle=C,t.fillRect(22+W*y+4,_+34,y-8,16),t.strokeRect(22+W*y+4,_+34,y-8,16)}),t.fillStyle="#ffffff",t.beginPath(),t.ellipse(n*.44,_-2,26,7,0,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#fce055";for(const C of[-10,0,10])t.beginPath(),t.ellipse(n*.44+C,_-6,5,3.5,0,0,Math.PI*2),t.fill(),t.stroke()}const u=g+(e.bossDepthCm+e.bossWobbleCm-e.cameraDepthCm)*f,d=g+(e.playerDepthCm+e.playerVisualBounceCm-e.cameraDepthCm)*f;if(!a)if(e.mode==="duel"){const w=Math.min(d,u),y=Math.max(6,Math.abs(d-u)),C=y<=e.duelToleranceCm*f;t.fillStyle=C?"rgba(252, 224, 85, 0.65)":"rgba(244, 107, 146, 0.55)",t.fillRect(24,w,n-48,y),t.strokeStyle="#141824",t.lineWidth=3,t.setLineDash([12,7]),t.strokeRect(24,w,n-48,y),t.setLineDash([])}else{const w=u+1,y=Math.max(24,e.toleranceCm*f),C=n*.62,W=Math.min(y*.36,Math.min(2.3,e.toleranceCm*.28)*f);t.fillStyle=e.inZone?"rgba(252, 224, 85, 0.85)":e.tooLow?"rgba(244, 107, 146, 0.50)":"rgba(252, 224, 85, 0.45)",t.fillRect(0,w,C,y),t.fillStyle=e.inPerfectZone?"#5dd36d":"rgba(93, 211, 109, 0.32)",t.fillRect(0,w,C,W),t.strokeStyle="#141824",t.lineWidth=3,t.setLineDash([12,7]),t.beginPath(),t.moveTo(0,w),t.lineTo(C,w),t.moveTo(0,w+y),t.lineTo(C,w+y),t.stroke(),t.setLineDash([]),t.beginPath(),t.moveTo(C,w),t.lineTo(C,w+y),t.stroke(),e.inZone&&(t.save(),t.translate(42,w-16),t.rotate(-.12),t.fillStyle="#141824",t.fillRect(-26,-10,56,22),t.fillStyle=e.inPerfectZone?"#f46b92":"#5dd36d",t.strokeStyle="#141824",t.lineWidth=2.5,t.fillRect(-29,-13,56,22),t.strokeRect(-29,-13,56,22),t.fillStyle=e.inPerfectZone?"#ffffff":"#141824",t.font='900 12px "PingFang SC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e.inPerfectZone?"绝妙!":"刚好!",-1,-2),t.restore())}const E=a?n*.32:n*.3;this.drawPopLeft(E,d,e.playerTilt,e.playerRank.vessel);const S=vs(e.bossEnterProgress),M=(1-S)*n*.36+e.bossExitProgress*n*.24,L=e.visualBossRank;t.save(),t.globalAlpha=Math.max(.08,Math.min(1,S*(1-e.bossExitProgress*.85))),this.drawPopRight((a?n*.68:n*.7)+M,u,e.bossTilt,L.vessel,L.id>=19),t.restore();for(const w of e.particles){t.save(),t.translate(w.x*n,w.y*i),t.rotate(w.life*6),t.fillStyle=w.color,t.strokeStyle="#141824",t.lineWidth=1.6;const y=w.size*1.3;t.fillRect(-y/2,-y/2,y,y),t.strokeRect(-y/2,-y/2,y,y),t.restore()}fl(t,e,n,i,E,d,"#5bc5f2","#141824"),e.flashAlpha>.02&&(t.fillStyle=e.flashColor,t.globalAlpha=e.flashAlpha*.22,t.fillRect(0,0,n,i),t.globalAlpha=1),t.restore()}drawPopLantern(e,t,n,i,r){const a=this.ctx;a.save(),a.translate(e+Math.sin(i*1.5)*2,t),a.strokeStyle="#141824",a.lineWidth=3.2,a.beginPath(),a.moveTo(0,-t),a.lineTo(0,-n),a.stroke(),a.fillStyle="#fce055",a.fillRect(-n*.52,-n-4,n*1.04,8),a.strokeRect(-n*.52,-n-4,n*1.04,8),a.fillStyle=r,a.beginPath(),a.roundRect(-n*1.1,-n+4,n*2.2,n*1.85,n*.72),a.fill(),a.stroke(),a.fillStyle="#ffd9e5",a.fillRect(-n*.65,-n*.45,7,16),a.fillStyle="#fce055",a.fillRect(-n*.45,n*.9,n*.9,7),a.strokeRect(-n*.45,n*.9,n*.9,7),a.restore()}drawPopLeft(e,t,n,i){const r=this.ctx;r.save(),r.translate(e,t),r.rotate(n),r.strokeStyle="#141824",r.lineWidth=3.2,r.fillStyle="#141824",r.fillRect(-e-4,24,e-44,52),r.fillStyle="#5bc5f2",r.fillRect(-e-4,18,e-48,52),r.strokeRect(-e-4,18,e-48,52),r.fillStyle="#5dd36d",r.fillRect(-e-4,-12,e-46,46),r.strokeRect(-e-4,-12,e-46,46),r.fillStyle="#fce055",r.fillRect(-58,-12,13,46),r.strokeRect(-58,-12,13,46),r.fillStyle="#ffffff",r.fillRect(-45,-10,11,42),r.strokeRect(-45,-10,11,42),r.fillStyle="#ffd9bf",r.fillRect(-34,4,34,20),r.strokeRect(-34,4,34,20),r.fillStyle="#77bfba",r.fillRect(-15,22,30,8),r.strokeRect(-15,22,30,8),r.fillStyle="#90dcd5",r.beginPath(),r.moveTo(-27,-14),r.lineTo(27,-14),r.lineTo(19,22),r.lineTo(-19,22),r.closePath(),r.fill(),r.stroke(),r.fillStyle="#ffffff",r.beginPath(),r.ellipse(0,-14,27,7.5,0,0,Math.PI*2),r.fill(),r.stroke(),r.fillStyle="#fce055",r.beginPath(),r.ellipse(0,-13,21,4.5,0,0,Math.PI*2),r.fill(),r.stroke(),r.restore()}drawPopRight(e,t,n,i,r){const a=this.ctx,o=this.width;a.save(),a.translate(e,t),a.rotate(n),a.strokeStyle="#141824",a.lineWidth=3.2,a.fillStyle="#141824",a.fillRect(48,22,o-e+160,54),a.fillStyle="#9463f7",a.fillRect(44,16,o-e+160,54),a.strokeRect(44,16,o-e+160,54),a.fillStyle=r?"#fce055":"#f46b92",a.fillRect(44,-18,o-e+160,52),a.strokeRect(44,-18,o-e+160,52),a.fillStyle=r?"#f46b92":"#fce055",a.fillRect(42,-18,16,52),a.strokeRect(42,-18,16,52),["#f46b92","#5bc5f2","#5dd36d"].forEach((l,c)=>{a.fillStyle=l,a.fillRect(46,-10+c*15,8,8),a.strokeRect(46,-10+c*15,8,8)}),a.fillStyle="#ffffff",a.fillRect(31,-15,11,46),a.strokeRect(31,-15,11,46),a.fillStyle="#ffd9bf",a.fillRect(0,0,31,22),a.strokeRect(0,0,31,22),a.fillStyle="#faf7ed",a.fillRect(-16,18,8,24),a.strokeRect(-16,18,8,24),a.fillRect(-4,18,8,20),a.strokeRect(-4,18,8,20),a.fillRect(8,18,8,24),a.strokeRect(8,18,8,24),a.fillStyle=r?"#fce055":"#fffdf5",a.beginPath(),a.moveTo(-24,-18),a.lineTo(24,-18),a.lineTo(21,20),a.quadraticCurveTo(0,26,-21,20),a.closePath(),a.fill(),a.stroke(),a.beginPath(),a.moveTo(-22,-16),a.quadraticCurveTo(-40,-18,-44,-24),a.lineTo(-20,-6),a.closePath(),a.fill(),a.stroke(),a.beginPath(),a.moveTo(22,-15),a.quadraticCurveTo(36,-18,40,-22),a.lineTo(20,-6),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#fce055",a.fillRect(-23,-4,46,14),a.strokeRect(-23,-4,46,14),["#f46b92","#5bc5f2","#5dd36d"].forEach((l,c)=>{a.fillStyle=l,a.beginPath(),a.arc(-12+c*12,3,3.5,0,Math.PI*2),a.fill(),a.stroke()});for(const l of[-10,4])a.fillStyle="#fce055",a.fillRect(l,-38,6,20),a.strokeRect(l,-38,6,20),a.beginPath(),a.arc(l+3,-40,5.5,0,Math.PI*2),a.fill(),a.stroke();a.restore()}captureSnapshot(){try{return this.canvas.toDataURL("image/png")}catch{return""}}dispose(){this.canvas.remove()}}const em=[{id:"ink",label:"工笔水墨",shortLabel:"水墨",desc:"宣纸印章 · 祥云金箔"},{id:"banquet3d",label:"3D夜宴",shortLabel:"3D夜宴",desc:"暖调潮玩 · 纵深穿桌"},{id:"pixel",label:"国潮像素",shortLabel:"像素",desc:"32位街机 · 霓虹金带"},{id:"toy",label:"TOY拼贴",shortLabel:"TOY风",desc:"新粗野主义 · 复古窗口"}];async function tm(s,e){const i=document.createElement("canvas");i.width=720,i.height=1280;const r=i.getContext("2d"),o={ink:{bg:"#efe2c6",card:"#fbf4e2",stroke:"#8c6638",accent:"#9e241d",titleCol:"#8e1e18",text:"#2f1f14",sub:"#69472c",badgeBg:"#e8cf9c"},banquet3d:{bg:"#2b160e",card:"#fff8ea",stroke:"#d49d2e",accent:"#b32d22",titleCol:"#2e190e",text:"#2e190e",sub:"#7a5436",badgeBg:"#f7d87c"},pixel:{bg:"#1b0f0a",card:"#2c170f",stroke:"#f4c14e",accent:"#ffe156",titleCol:"#ffe156",text:"#fff3c7",sub:"#f0c473",badgeBg:"#9e241d"},toy:{bg:"#fbfbf7",card:"#ffffff",stroke:"#141824",accent:"#5bc5f2",titleCol:"#141824",text:"#141824",sub:"#4f566b",badgeBg:"#fce055"}}[e];if(r.fillStyle=o.bg,r.fillRect(0,0,720,1280),e==="toy"){r.strokeStyle="#e5e5dc",r.lineWidth=1.5;for(let S=0;S<720;S+=32)r.beginPath(),r.moveTo(S,0),r.lineTo(S,1280),r.stroke();for(let S=0;S<1280;S+=32)r.beginPath(),r.moveTo(0,S),r.lineTo(720,S),r.stroke()}const l=42,c=48,h=636,p=1184;(e==="toy"||e==="pixel")&&(r.fillStyle=e==="toy"?"#141824":"#0f0604",r.fillRect(l+12,c+12,h,p)),r.fillStyle=o.card,r.fillRect(l,c,h,p),r.strokeStyle=o.stroke,r.lineWidth=e==="toy"?6:4,r.strokeRect(l,c,h,p),e==="toy"&&(r.fillStyle="#e6f6fe",r.fillRect(l,c,h,58),r.strokeRect(l,c,h,58),["#f46b92","#fce055","#5dd36d"].forEach((S,M)=>{r.fillStyle=S,r.fillRect(l+22+M*30,c+19,20,20),r.strokeRect(l+22+M*30,c+19,20,20)})),r.textAlign="center",r.fillStyle=o.sub,r.font='800 24px "PingFang SC", sans-serif',r.fillText(s.mode==="daily"?`每日御宴 · ${s.dailySeed}`:s.mode==="duel"?"酒桌双人同屏战报":"官场敬酒战报",720/2,c+106),r.fillStyle=o.titleCol,r.font='900 58px "PingFang SC", sans-serif',r.fillText("《敬大人》",720/2,c+178);const m=l+44,f=c+218,g=h-88,_=440;if(r.fillStyle="#1b110c",r.fillRect(m,f,g,_),s.snapshotUrl)try{const S=await nm(s.snapshotUrl),M=Math.max(g/S.width,_/S.height),L=g/M,w=_/M,y=(S.width-L)*.5,C=(S.height-w)*.5;r.drawImage(S,y,C,L,w,m,f,g,_)}catch{}r.strokeStyle=o.stroke,r.lineWidth=e==="toy"?5:3,r.strokeRect(m,f,g,_),r.fillStyle=o.accent,r.font='900 94px "PingFang SC", sans-serif',r.fillText(`${s.depthCm}cm`,720/2,f+_+108),r.fillStyle=o.text,r.font='900 34px "PingFang SC", sans-serif',r.fillText(s.endTitle,720/2,f+_+162);const u=[{lbl:"到达场景",val:s.zone.name},{lbl:"最高上官",val:s.maxRank.title},{lbl:"成功敬酒",val:`${s.wins} 次`}],d=(h-88-24)/3;u.forEach((S,M)=>{const L=l+44+M*(d+12),w=f+_+196;r.fillStyle=o.badgeBg,r.fillRect(L,w,d,92),r.strokeStyle=o.stroke,r.lineWidth=2.5,r.strokeRect(L,w,d,92),r.fillStyle=e==="pixel"?"#fff3c7":"#241810",r.font='900 28px "PingFang SC", sans-serif',r.fillText(S.val,L+d/2,w+44),r.font='700 18px "PingFang SC", sans-serif',r.fillText(S.lbl,L+d/2,w+74)}),r.fillStyle=o.sub,r.font='800 24px "PingFang SC", sans-serif';const E=s.mode==="duel"?s.bossLine:`${s.reason==="high"?"大不敬":"落空"}：「${s.bossLine}」`;return r.fillText(E.slice(0,24),720/2,f+_+340),r.font='700 20px "PingFang SC", sans-serif',r.fillStyle=o.sub,r.fillText("长按压杯 · 松手即停 · 不可抬高",720/2,c+p-46),e==="toy"&&["#5bc5f2","#f46b92","#fce055","#5dd36d","#9463f7"].forEach((M,L)=>{r.fillStyle=M,r.fillRect(720/5*L,1262,720/5,18)}),i.toDataURL("image/png")}function nm(s){return new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=s})}class im{constructor(e,t){N(this,"root");N(this,"actions");N(this,"stageLayer");N(this,"touchZone");N(this,"pressPadBtn");N(this,"pressFillEl");N(this,"pressLabelEl");N(this,"lobbyLayer");N(this,"profileRankEl");N(this,"profileBestEl");N(this,"profileSealEl");N(this,"hudLayer");N(this,"hudMainRow");N(this,"depthNumEl");N(this,"locEl");N(this,"tolEl");N(this,"pardonRowEl");N(this,"rankEl");N(this,"bubbleEl");N(this,"eventBannerEl");N(this,"chantLayerEl");N(this,"chantBigEl");N(this,"chantSubEl");N(this,"playerRankEl");N(this,"toyChromeTitleEl");N(this,"duelTopHudEl");N(this,"duelDividerEl");N(this,"soundBtns",[]);N(this,"voiceBtns",[]);N(this,"resultOverlay");N(this,"achOverlay");N(this,"rankOverlay");N(this,"helpOverlay");N(this,"posterOverlay");N(this,"lastSummary",null);N(this,"currentTheme","ink");N(this,"cache",{});this.actions=t,e.innerHTML=`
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
          </div>

          <div class="lobby-bottom">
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
        <div class="overlay-backdrop hidden" data-el="helpOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="posterOverlay"></div>

        <div class="toy-five-bar">
          <div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="c4"></div><div class="c5"></div>
        </div>
      </div>
    `,this.root=e,this.stageLayer=e.querySelector('[data-el="stage"]'),this.touchZone=e.querySelector('[data-el="touch"]'),this.pressPadBtn=e.querySelector('[data-el="pressPad"]'),this.pressFillEl=e.querySelector('[data-el="pressFill"]'),this.pressLabelEl=e.querySelector('[data-el="pressLabel"]'),this.lobbyLayer=e.querySelector('[data-el="lobbyLayer"]'),this.profileRankEl=e.querySelector('[data-el="profileRank"]'),this.profileBestEl=e.querySelector('[data-el="profileBest"]'),this.profileSealEl=e.querySelector('[data-el="profileSeal"]'),this.hudLayer=e.querySelector('[data-el="hud"]'),this.hudMainRow=e.querySelector('[data-el="hudMainRow"]'),this.depthNumEl=e.querySelector('[data-el="depthNum"]'),this.locEl=e.querySelector('[data-el="loc"]'),this.tolEl=e.querySelector('[data-el="tol"]'),this.pardonRowEl=e.querySelector('[data-el="pardonRow"]'),this.rankEl=e.querySelector('[data-el="rank"]'),this.bubbleEl=e.querySelector('[data-el="bubble"]'),this.eventBannerEl=e.querySelector('[data-el="eventBanner"]'),this.chantLayerEl=e.querySelector('[data-el="chantLayer"]'),this.chantBigEl=e.querySelector('[data-el="chantBig"]'),this.chantSubEl=e.querySelector('[data-el="chantSub"]'),this.playerRankEl=e.querySelector('[data-el="playerRank"]'),this.toyChromeTitleEl=e.querySelector('[data-el="toyTitle"]'),this.duelTopHudEl=e.querySelector('[data-el="duelTopHud"]'),this.duelDividerEl=e.querySelector('[data-el="duelDivider"]'),this.resultOverlay=e.querySelector('[data-el="resultOverlay"]'),this.achOverlay=e.querySelector('[data-el="achOverlay"]'),this.rankOverlay=e.querySelector('[data-el="rankOverlay"]'),this.helpOverlay=e.querySelector('[data-el="helpOverlay"]'),this.posterOverlay=e.querySelector('[data-el="posterOverlay"]');const n=e.querySelector('[data-el="dailyDate"]');n&&(n.textContent=t.getDailySeed().slice(5)),this.buildThemeSwitchers(),this.bindStaticEvents(),this.syncSoundLabels(),this.refreshLobbyMeta()}getStageContainer(){return this.stageLayer}getTouchZone(){return this.touchZone}getPressPadButton(){return this.pressPadBtn}buildThemeSwitchers(){this.root.querySelectorAll(".theme-switcher").forEach(e=>{e.innerHTML=em.map(t=>`<button class="theme-pill" data-theme-btn="${t.id}">${t.shortLabel}</button>`).join("")})}bindStaticEvents(){this.root.addEventListener("click",e=>{const t=e.target,n=t.closest("[data-theme-btn]");if(n){this.actions.onSelectTheme(n.dataset.themeBtn);return}const i=t.closest("[data-start]");if(i){this.hideOverlays(),this.actions.onStartMode(i.dataset.start);return}const r=t.closest("[data-action]");if(r){const a=r.dataset.action;a==="sound"?(this.actions.onToggleSound(),this.syncSoundLabels()):a==="voice"?(this.actions.onToggleVoice(),this.syncSoundLabels()):a==="home"?(this.hideOverlays(),this.actions.onReturnTitle(),this.refreshLobbyMeta()):a==="openAch"?this.openAchievements():a==="closeAch"?this.achOverlay.classList.add("hidden"):a==="openRanks"?this.openRanks():a==="closeRanks"?this.rankOverlay.classList.add("hidden"):a==="openHelp"?this.openHelp():a==="closeHelp"?this.helpOverlay.classList.add("hidden"):a==="openPoster"&&this.lastSummary?this.openPoster(this.lastSummary):a==="closePoster"?this.posterOverlay.classList.add("hidden"):a==="copyDaily"&&(this.actions.onCopyDailyLink(),r.textContent="已复制挑战链接!",window.setTimeout(()=>{r.textContent="复制今日挑战链接"},1800))}}),this.soundBtns=Array.from(this.root.querySelectorAll('[data-action="sound"]')),this.voiceBtns=Array.from(this.root.querySelectorAll('[data-action="voice"]'))}syncSoundLabels(){const e=this.actions.isSoundOn(),t=this.actions.isVoiceOn();this.soundBtns.forEach(n=>{n.textContent=e?"音ON":"静音"}),this.voiceBtns.forEach(n=>{n.textContent=t?"声ON":"声OFF"})}setTheme(e){this.currentTheme=e,this.root.setAttribute("data-theme",e),this.root.querySelectorAll("[data-theme-btn]").forEach(t=>{const n=t;n.classList.toggle("active",n.dataset.themeBtn===e)})}refreshLobbyMeta(){const e=this.actions.getBestDepth("career");this.profileBestEl.textContent=`最高纪录 ${e.toFixed(1)}cm`;const t=this.root.querySelector('[data-el="dockAchLabel"]');t&&(t.textContent=`图鉴 ${this.actions.getUnlockedIds().size}/${es.length}`)}hideOverlays(){this.resultOverlay.classList.add("hidden"),this.achOverlay.classList.add("hidden"),this.rankOverlay.classList.add("hidden"),this.helpOverlay.classList.add("hidden"),this.posterOverlay.classList.add("hidden")}setText(e,t,n){this.cache[t]!==n&&(this.cache[t]=n,e.textContent=n)}toggleClass(e,t,n,i){this.cache[n]!==i&&(this.cache[n]=i,e.classList.toggle(t,i))}update(e){const t=e.phase==="title",n=e.phase==="gameover"||e.phase==="duel_over";if(this.toggleClass(this.lobbyLayer,"hidden","lobbyHidden",!t),this.toggleClass(this.hudLayer,"hidden","hudHidden",t||n),this.toggleClass(this.chantLayerEl,"hidden","chantHidden",t||n||!e.chantText),t){this.toggleClass(this.duelTopHudEl,"hidden","duelTopHidden",!0),this.toggleClass(this.duelDividerEl,"hidden","duelDivHidden",!0),this.setText(this.toyChromeTitleEl,"toyTitle","敬大人 · 酒楼大厅");const l=e.lobbyBestRank;this.setText(this.profileRankEl,"profRank",`${l.grade} · ${l.title}`),this.setText(this.profileSealEl,"profSeal",l.grade.slice(0,1));return}this.setText(this.toyChromeTitleEl,"toyTitle",`敬大人 · ${e.zone.name} · 第${e.round}轮`);const i=e.mode==="duel";this.toggleClass(this.hudMainRow,"hidden","mainRowHidden",i),this.toggleClass(this.duelTopHudEl,"hidden","duelTopHidden",!i||n),this.toggleClass(this.duelDividerEl,"hidden","duelDivHidden",!i||n),this.toggleClass(this.pressPadBtn,"is-pressing","padPress",e.isHoldingP1),this.toggleClass(this.pressPadBtn,"is-inzone","padZone",!i&&e.inZone);const r=Math.round(e.pressSpeedNorm*100)/100;if(this.cache.pressSX!==r&&(this.cache.pressSX=r,this.pressFillEl.style.transform=`scaleX(${r})`),i){const l=this.duelTopHudEl.querySelector('[data-el="duelP2Tag"]');l&&this.setText(l,"p2Tag",`上席 ${e.duelP2Wins}胜 · 容差${e.duelToleranceCm.toFixed(0)}cm`),this.toggleClass(this.eventBannerEl,"hidden","evHidden",!0);const c=e.isHoldingP1?"⬇ 下席压杯中… 松手即停！":e.phase==="tease"?"推杯试探中… 先比比手劲！":e.phase==="cue"?"起杯！准备开喊！":e.duelMessage||`下席 ${e.duelP1Wins} : ${e.duelP2Wins} 上席 · 按住下半屏压杯`;this.setText(this.pressLabelEl,"pressLbl",c),this.setText(this.playerRankEl,"playerRank","三局两胜 · 勿压过头挥空")}else{this.setText(this.depthNumEl,"depthNum",Math.max(1,e.playerDepthCm).toFixed(1)),this.setText(this.locEl,"loc",e.zone.name),this.setText(this.tolEl,"tol",`容差 ${e.toleranceCm.toFixed(1)}cm`),this.setText(this.rankEl,"rank",e.visualBossRank.fullTitle),this.setText(this.bubbleEl,"bubble",e.bossSpeech),this.setText(this.playerRankEl,"playerRank",`己方：${e.playerRank.grade}·${e.playerRank.title}（已胜 ${e.wins} 轮）`);const l=e.hasPardon?"pardon:on":`pardon:${e.pardonCharge}`;if(this.cache.pardonKey!==l)if(this.cache.pardonKey=l,e.hasPardon)this.pardonRowEl.innerHTML='<span class="pardon-badge">免罪金牌就绪</span>';else{const h=[0,1,2].map(p=>`<span class="pardon-pip ${p<e.pardonCharge?"filled":""}"></span>`).join("");this.pardonRowEl.innerHTML=`${h}<span style="font-size:11px;font-weight:800;margin-left:3px;">绝妙${e.pardonCharge}/3</span>`}e.eventKind==="inspector"?(this.toggleClass(this.eventBannerEl,"hidden","evHidden",!1),this.setText(this.eventBannerEl,"evText","钦差巡宴 · 成功连升两级！")):e.eventKind==="emperor_disguise"&&e.eventRevealed?(this.toggleClass(this.eventBannerEl,"hidden","evHidden",!1),this.setText(this.eventBannerEl,"evText","圣上微服私访！接稳赏 25cm！")):this.toggleClass(this.eventBannerEl,"hidden","evHidden",!0);let c;e.phase==="success"?c=`承让！比上官低 ${e.lastDiffCm.toFixed(1)}cm`:e.phase==="pardon"?c="丹书铁券生效！罚酒三杯继续！":e.phase==="cue"?c="要喊「敬大人」了！稳住！":e.inPerfectZone?c="绝妙位置！快松手稳住！":e.inZone?c="好位置！稳住别松错！":e.tooLow?c="压太低了！赌大人跟下来！":e.isHoldingP1?c="正在压杯… 松手即停！":e.phase==="tease"?c="推杯试探中… 按住或下拉可先压杯":c="按住 或 下拉 压低酒杯",this.setText(this.pressLabelEl,"pressLbl",c)}this.setText(this.chantBigEl,"chantBig",e.chantText);const a=`${e.theme}:${(1+e.chantPulse*.22).toFixed(2)}`;if(this.cache.chantScale!==a){this.cache.chantScale=a;const l=1+e.chantPulse*.22;this.chantBigEl.style.transform=e.theme==="toy"?`rotate(-3deg) scale(${l})`:`scale(${l})`}const o=e.phase==="success"&&e.judgeGrade==="perfect"?`紧贴杯底 · 差 ${e.lastDiffCm.toFixed(1)}cm`:e.phase==="success"&&e.judgeGrade==="close"?`惊险压线 · 差 ${e.lastDiffCm.toFixed(1)}cm`:"";this.setText(this.chantSubEl,"chantSub",o)}showResult(e){this.lastSummary=e;const t=e.mode==="duel",n=e.newlyUnlocked.length>0?`<div class="new-badge-strip">${e.newlyUnlocked.map(i=>`<span class="ach-toast">新印章：${i.name}</span>`).join("")}</div>`:"";this.resultOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div class="theme-switcher" data-el="resultThemes"></div>
          <button class="icon-btn" data-action="home">大厅</button>
        </div>

        <div class="result-header">
          <div>
            <div style="font-size:12px;font-weight:800;opacity:0.8;">${t?"双人同屏对决结束":e.mode==="daily"?`每日御宴 · ${e.dailySeed}`:"散席结算"}${e.isNewBest?" · 刷新纪录!":""}</div>
            <div class="result-depth">${t?e.duelScore||"":`${e.depthCm}cm`}</div>
            <div class="result-title-tag">${e.endTitle}</div>
          </div>
          ${e.snapshotUrl?`<img class="result-thumb" src="${e.snapshotUrl}" alt="定格画面" />`:""}
        </div>

        <div class="result-quote">
          ${t?e.bossLine:`${e.reason==="high"?"大不敬":"落空"}（差 ${e.diffCm}cm）：「${e.bossLine}」`}
        </div>

        <div class="result-stats">
          <div class="stat-cell"><div class="stat-val">${e.zone.name}</div><div class="stat-lbl">到达深度</div></div>
          <div class="stat-cell"><div class="stat-val">${t?e.duelWinner==="p1"?"下席":"上席":e.maxRank.title}</div><div class="stat-lbl">${t?"获胜方":"最高上官"}</div></div>
          <div class="stat-cell"><div class="stat-val">${e.wins}</div><div class="stat-lbl">成功敬酒</div></div>
        </div>

        ${n}

        <div class="mode-btn-group">
          <button class="primary-btn" data-start="${e.mode}">再来一局</button>
          <div class="secondary-row">
            <button class="secondary-btn" data-action="openPoster">生成战绩海报</button>
            <button class="secondary-btn" data-action="openAch">仕途图鉴</button>
          </div>
          ${e.mode==="daily"?'<button class="text-link-btn" data-action="copyDaily">复制今日挑战链接</button>':""}
        </div>
      </div>
    `,this.buildThemeSwitchers(),this.setTheme(this.currentTheme),this.resultOverlay.classList.remove("hidden")}openAchievements(){const e=this.actions.getUnlockedIds();this.achOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">仕途图鉴（${e.size}/${es.length}）</h2>
          <button class="icon-btn" data-action="closeAch">关闭</button>
        </div>
        <div class="ach-grid">
          ${es.map(t=>{const n=e.has(t.id);return`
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
          ${Qn.map(e=>`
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
    `,this.posterOverlay.classList.remove("hidden");const t=await tm(e,this.currentTheme);this.posterOverlay.innerHTML=`
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <img class="poster-preview-img" src="${t}" alt="战绩海报" />
        <a class="primary-btn" style="text-decoration:none;" href="${t}" download="jing-daren-${e.depthCm}cm.png">保存高清海报 PNG</a>
        <div style="text-align:center;font-size:12px;opacity:0.75;">手机端也可长按图片直接保存</div>
      </div>
    `}}const pl="jing_daren_theme_v1";function sm(){try{const s=localStorage.getItem(pl);if(s==="ink"||s==="banquet3d"||s==="pixel"||s==="toy")return s}catch{}return"ink"}function rm(s,e){switch(s){case"banquet3d":return new Zp(e);case"pixel":return new jp(e);case"toy":return new Qp(e);case"ink":default:return new Jp(e)}}function am(){const s=document.getElementById("app");if(!s)return;const e=new Sl;let t=null,n=null;const i=new wl(e,{onStateChange:M=>{n=M,r.update(M),t?.render(M)},onEnd:M=>{r.showResult(M)},captureSnapshot:()=>t&&n?(t.render(n),t.captureSnapshot()):""}),r=new im(s,{onStartMode:M=>i.startGame(M),onSelectTheme:M=>p(M),onToggleSound:()=>e.toggle(),onToggleVoice:()=>e.toggleVoice(),onReturnTitle:()=>i.returnToTitle(),onCopyDailyLink:()=>{const M=new URL(window.location.href);M.searchParams.set("seed",i.getDailySeed()),navigator.clipboard?.writeText(M.toString()).catch(()=>{})},getBestDepth:M=>i.getBestDepth(M),getUnlockedIds:()=>i.getUnlockedIds(),getDailySeed:()=>i.getDailySeed(),isSoundOn:()=>e.isEnabled(),isVoiceOn:()=>e.isVoiceEnabled()}),a=r.getStageContainer(),o=r.getTouchZone(),l=r.getPressPadButton();let c=a.getBoundingClientRect();function h(){const M=a.getBoundingClientRect();c=M,M.width>0&&M.height>0&&(t?.resize(M.width,M.height),n&&t?.render(n))}function p(M){try{localStorage.setItem(pl,M)}catch{}r.setTheme(M),i.setTheme(M),t&&(t.dispose(),t=null),t=rm(M,a),requestAnimationFrame(()=>{h(),n&&t?.render(n)})}p(sm()),i.returnToTitle(),window.addEventListener("resize",h),new ResizeObserver(()=>h()).observe(a);const f=new Set,g=new Set,_=new Map,u=M=>{const L=c;L.width>0&&L.height>0&&i.setPointerPos((M.clientX-L.left)/L.width,(M.clientY-L.top)/L.height)};document.addEventListener("contextmenu",M=>M.preventDefault()),document.addEventListener("selectstart",M=>M.preventDefault()),document.addEventListener("dragstart",M=>M.preventDefault()),document.addEventListener("gesturestart",M=>M.preventDefault());const d=(M,L)=>{const w=C=>{i.getPhase()!=="title"&&i.getPhase()!=="gameover"&&i.getPhase()!=="duel_over"&&(C.preventDefault(),window.getSelection?.()?.removeAllRanges())};M.addEventListener("touchstart",w,{passive:!1}),M.addEventListener("touchmove",w,{passive:!1}),M.addEventListener("pointerdown",C=>{if(i.getPhase()==="title"){e.unlock();return}if(C.preventDefault(),window.getSelection?.()?.removeAllRanges(),M.setPointerCapture?.(C.pointerId),u(C),_.set(C.pointerId,C.clientY),!L&&i.getMode()==="duel"&&C.clientY-c.top<c.height*.5){g.add(C.pointerId),i.setHoldingP2(!0);return}f.add(C.pointerId),i.setHoldingP1(!0)}),M.addEventListener("pointermove",C=>{if(!f.has(C.pointerId))return;u(C);const W=_.get(C.pointerId);if(W!==void 0){const v=C.clientY-W;_.set(C.pointerId,C.clientY),v>1.2&&i.getMode()!=="duel"&&i.applyDragDelta(v,c.height||600)}});const y=C=>{_.delete(C.pointerId),f.delete(C.pointerId)&&f.size===0&&i.setHoldingP1(!1),g.delete(C.pointerId)&&g.size===0&&i.setHoldingP2(!1)};M.addEventListener("pointerup",y),M.addEventListener("pointercancel",y),M.addEventListener("lostpointercapture",y)};d(o,!1),d(l,!0),window.addEventListener("keydown",M=>{(M.code==="Space"||M.code==="ArrowDown")&&!M.repeat&&i.getPhase()!=="title"&&i.getPhase()!=="gameover"&&i.getPhase()!=="duel_over"&&(M.preventDefault(),i.setHoldingP1(!0)),i.getMode()==="duel"&&M.code==="KeyW"&&!M.repeat&&i.setHoldingP2(!0)}),window.addEventListener("keyup",M=>{(M.code==="Space"||M.code==="ArrowDown")&&i.setHoldingP1(!1),M.code==="KeyW"&&i.setHoldingP2(!1)});let E=performance.now();const S=M=>{const L=(M-E)/1e3;E=M,i.update(L),requestAnimationFrame(S)};requestAnimationFrame(S)}am();
