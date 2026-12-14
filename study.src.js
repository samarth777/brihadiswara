import * as T from 'three'
export async function mount(el){
 const buffer=await fetch('assets/crown.bin').then(r=>r.arrayBuffer())
 const v=new Int16Array(buffer),xyz=new Float32Array(v.length)
 for(let i=0;i<v.length;i+=3){xyz[i]=v[i]/4000;xyz[i+1]=v[i+2]/4000-4;xyz[i+2]=-v[i+1]/4000}
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(xyz,3));geo.computeVertexNormals()
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-7,7,6,-6,.1,100)
 cam.position.z=20
 const material=new T.MeshStandardMaterial({color:0xc69760,roughness:.88,side:T.DoubleSide})
 const obj=new T.Mesh(geo,material)
 scene.add(obj,new T.HemisphereLight(0xffedd8,0x735a44,1.12))
 function light(x,y,z,color,i){let l=new T.DirectionalLight(color,i);l.position.set(x,y,z);scene.add(l)}
 light(-5,6,3,0xffebd1,2.3);light(2,3,-4,0xffcd8b,3.5)
 const r=new T.WebGLRenderer({alpha:true,antialias:true})
 r.setPixelRatio(Math.min(1.65,devicePixelRatio))
 const c=r.domElement;c.tabIndex=0;c.setAttribute('aria-label','Carved crown. Drag or use arrow keys to rotate.')
 const draw=()=>r.render(scene,cam)
 el.querySelector('img').replaceWith(c)
 const hint=el.querySelector('#hint');hint.textContent='Drag to rotate'
 el.querySelector('#controls').hidden=false
 function reset(){obj.rotation.set(.24,-.27,0,'XYZ');draw()}
 new ResizeObserver(()=>{
  let w=el.clientWidth,h=el.clientHeight,a=w/h,k=Math.max(5.45,6.15/a)
  r.setSize(w,h,false);Object.assign(cam,{left:-k*a,right:k*a,top:k,bottom:-k});cam.updateProjectionMatrix();draw()
 }).observe(el)
 let drag
 c.onpointerdown=e=>{drag=e;c.setPointerCapture(e.pointerId)}
 function rotate(x,y){obj.rotation.y+=x;obj.rotation.x=Math.min(1.3,Math.max(-.5,obj.rotation.x+y));draw()}
 c.onpointermove=e=>{if(drag){rotate((e.clientX-drag.clientX)*.009,(e.clientY-drag.clientY)*.008);drag=e}}
 c.onlostpointercapture=()=>drag=null
 c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rotate(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0,e.key==='ArrowDown'?.1:e.key==='ArrowUp'?-.1:0)}}
 el.querySelector('#reset').onclick=reset
 el.querySelector('#wire').onclick=e=>{material.wireframe=!material.wireframe;e.target.setAttribute('aria-pressed',String(material.wireframe));draw()}
 reset()
}
