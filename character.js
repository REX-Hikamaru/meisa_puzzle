const prompt=document.getElementById('audio-start');
const AudioContextType=window.AudioContext||window.webkitAudioContext;
const melody=[76,0,79,81,83,0,81,79,76,0,72,74,76,0,0,0,74,0,77,79,81,0,79,77,76,74,72,71,72,0,0,0];
const bass=[48,45,50,43];
let context,next=0,step=0,promptTimer;

function tone(frequency,duration,volume,type,time){
  if(!context||volume<=0)return;
  const oscillator=context.createOscillator(),gain=context.createGain();
  oscillator.type=type;
  oscillator.frequency.value=frequency;
  gain.gain.setValueAtTime(volume,time);
  gain.gain.exponentialRampToValueAtTime(.001,time+duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(time);
  oscillator.stop(time+duration);
}

function scheduleMusic(){
  if(context.state!=='running'||document.hidden){next=context.currentTime;return}
  while(next<context.currentTime+.2){
    const index=step%32,note=melody[index],volume=35/600;
    if(note){
      tone(440*2**((note-69)/12),.5,volume,'sine',next);
      tone(440*2**((note+12-69)/12),.3,volume/4,'sine',next);
    }
    if(index%2===0)tone(440*2**((bass[index/8|0]+(index%4?7:0)-69)/12),.4,volume*.8,'triangle',next);
    step++;
    next+=.23;
  }
}

function startBgm(){
  if(!AudioContextType){prompt.hidden=false;return}
  if(!context){
    try{
      context=new AudioContextType();
      next=context.currentTime;
      setInterval(scheduleMusic,60);
    }catch(error){
      prompt.hidden=false;
      console.error('BGMを開始できませんでした。',error);
      return;
    }
  }
  const resume=context.resume();
  clearTimeout(promptTimer);
  promptTimer=setTimeout(()=>{if(context.state!=='running')prompt.hidden=false},500);
  resume.then(()=>{
    if(context.state==='running'){
      prompt.hidden=true;
      clearTimeout(promptTimer);
    }
  }).catch(error=>{
    prompt.hidden=false;
    if(error.name!=='NotAllowedError')console.error('BGMを開始できませんでした。',error);
  });
}

document.addEventListener('visibilitychange',()=>{
  if(!context)return;
  if(document.hidden)context.suspend();
  else startBgm();
});
addEventListener('pointerdown',startBgm);
addEventListener('keydown',startBgm);
startBgm();
