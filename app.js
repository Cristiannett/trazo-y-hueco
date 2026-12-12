const form=document.querySelector('form'), mode=+document.body.dataset.mode, vertical=mode===1
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2})
function render(){
 const [length,size,n]=Array.from(form.querySelectorAll('input'),e=>Math.round(e.valueAsNumber*100))
 const count=n/100, flush=form.querySelector('select').selectedIndex
 const free=length-size*count
 drawing.innerHTML=marks.innerHTML=''
 const out=document.querySelector('output')
 if(!form.checkValidity()||free<0||flush&&count===1){
 out.textContent=!form.checkValidity()?'Usa medidas de 0,01 a 10.000 cm y entre 1 y 100 piezas enteras.':free<0?'No caben. Faltan '+fmt(-free/100)+' cm.':'Para ajustar ambos extremos usa al menos dos piezas.'
 return
 }
 const gap=free/(count+(flush?-1:1))
 let rows='',shapes=''
 for(let k=0;k<count;k++){
 const start=k*(size+gap)+(flush?0:gap), end=start+size
 rows+='<tr><td>'+(k+1)+'</td>'+[start,start+size/2,end].map(v=>'<td>'+fmt(v/100)+'</td>').join('')+'</tr>'
 const pos=100*start/length+'%',width=100*size/length+'%'
 shapes+='<div class="piece p'+mode+'" style="'+(vertical?'bottom:'+pos+';height:':'left:'+pos+';width:')+width+'"></div>'
 }
 drawing.innerHTML='<div class="track '+(vertical?'up':'')+'">'+shapes+'</div>'
 out.innerHTML='<b>'+fmt(gap/100)+' cm</b> de hueco libre'+(free===0?' · Sin separación':'')
 marks.innerHTML='<table><thead><tr><th>N.º</th><th>Inicio</th><th>Centro</th><th>Fin</th></tr></thead><tbody>'+rows+'</tbody></table><p>En centímetros, de '+(vertical?'abajo arriba':'izquierda a derecha')+'.</p>'
}
form.oninput=render
form.onreset=()=>setTimeout(render)
form.onsubmit=e=>e.preventDefault()
render()
