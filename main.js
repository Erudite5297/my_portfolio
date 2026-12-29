// Mobile menu
const menu=document.querySelector('button'),nav=document.querySelector('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}

// Project illustrations
const {sin,cos,PI}=Math
document.querySelectorAll('article').forEach((el,i)=>{
 let draw=''
 for(let j=0;j<38;j++){
 let d=''
 for(let x=0;x<=600;x+=3){
 let y=[100+sin(x/75+j*.07)*58+j*.95,155-j*.9-80*Math.exp(-(((x-365-j*2)/45)**2))-35*Math.exp(-(((x-130-j*3)/39)**2))+12*sin(.05*x+j*.1),90+cos(x*.018+j*.18)*Math.sin(x*.009)*72,90+sin(x*.08)*cos(x*.013)*j*2][i]
 d+=(x?'L':'M')+x+' '+y.toFixed(1)
 }
 draw+='<path opacity=".55" d="'+d+'"/>'
 }
 el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" class="art" style="color:'+['#bf99ff','#75d8ff','#ffac85','#97f7cf'][i]+'" viewBox="0 0 600 190">'+draw+'</svg>')
})

// Animated backdrop behind the profile picture
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let seed=45
function rand(){return (seed=seed*16807%2147483647)/2147483647}
ctx.globalCompositeOperation='lighter'
for(let i=0;i<4200;i++){
 let t=rand()*PI*2,r=rand()**.6*660
 ctx.fillStyle='rgba(173,141,255,'+rand()*.55+')'
 ctx.fillRect(700+r*cos(t),670+r*sin(t),rand()*3,rand()*3)
}
function pos(t,u){
 let a=2*t+.38,b=3*t,r=340+148*cos(b)+108*cos(u+4*t),z=165*sin(b)+110*sin(u+4*t)
 return [700+r*cos(a),680+r*sin(a)*.91+z*.36,z*.91-r*sin(a)*.36]
}
let strips=[]
for(let i=0;i<550;i++){
 let t=i*PI/275
 strips.push([pos(t,0)[2]+pos(t,PI)[2],t])
}
for(let [,t] of strips.sort((a,b)=>a[0]-b[0])){
 for(let i=0;i<130;i++){
 let u=i*PI/65,[x,y,z]=pos(t,u),[X,Y]=pos(t+PI/275,u)
 let l=(z+450)/900
 ctx.strokeStyle='hsla('+(244+26*cos(t*2)+12*sin(u))+',95%,'+(44+l*26)+'%,'+(.06+l*.32)+')'
 ctx.lineWidth=i%6?1.1:2
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
 if(rand()<.35){
 ctx.fillStyle='rgba(194,177,255,'+(.18+l*.68)+')'
 let s=rand()*3.7
 ctx.fillRect(x,y,s,s)
 }
 }
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)canvas.animate([{rotate:'-4deg'},{rotate:'5deg'}],{duration:9500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'})
