const {chromium}=require('playwright'); const {PNG}=require('pngjs'); const {GIFEncoder,quantize,applyPalette}=require('gifenc'); const fs=require('fs')
;(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:700}})
await p.goto('file://'+__dirname+'/scene.html')
const fps=8,dur=13.5,W=640,H=700,frames=[]
for(let i=0;i<fps*dur;i++){await p.evaluate(t=>setT(t),i/fps);frames.push(new Uint8Array(PNG.sync.read(await p.screenshot()).data))}
await b.close()
// one palette from samples across the run
const pick=[0,30,45,55,70,80,95,105].map(i=>frames[Math.min(i,frames.length-1)]); const all=new Uint8Array(pick.reduce((n,f)=>n+f.length,0)); let o=0; for(const f of pick){all.set(f,o);o+=f.length}
const pal=quantize(all,128), gif=GIFEncoder(); let prev=null, held=0
const flush=(idx,d)=>gif.writeFrame(idx,W,H,{palette:pal,delay:d})
let pend=null,pendDelay=0
for(let i=0;i<frames.length;i++){const idx=applyPalette(frames[i],pal)
 if(pend && Buffer.compare(Buffer.from(pend),Buffer.from(idx))===0){pendDelay+=1000/fps;continue}
 if(pend) flush(pend,pendDelay); pend=idx; pendDelay=1000/fps}
flush(pend,pendDelay+1500); gif.finish(); fs.writeFileSync('aurora.gif',gif.bytes())})()
