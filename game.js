const inv=[];let parts={ww1:false,turkey:false,baby:false},order=[];
const $=s=>document.querySelector(s);
function renderInv(){ $("#inventory").innerHTML=inv.map(i=>`<span class="item">${i}</span>`).join("")}
function add(x){if(!inv.includes(x)){inv.push(x);renderInv()}}
function inspect(t,h,b=""){ $("#inspect").innerHTML=`<h2>${t}</h2><div>${h}</div><div class="row">${b}<button class="close" onclick="closeI()">Close</button></div>`;$("#inspect").classList.add("show")}
window.closeI=()=>$("#inspect").classList.remove("show");
function checkOrder(){return order.join(",")==="ww1,turkey,baby"}
function showOrder(){$("#slot").innerHTML=checkOrder()?`1914&nbsp;&nbsp;→&nbsp;&nbsp;1923&nbsp;&nbsp;→&nbsp;&nbsp;HER BIRTHDAY<br><br><em>The past is in order.</em>`:`The timeline is scrambled.<br><br><em>Put the moments in chronological order.</em>`}
function pick(key,item,title,html){
 if(parts[key]){inspect(title,"You already placed this memory.");return}
 const expected=["ww1","turkey","baby"][order.length];
 if(key!==expected){inspect(title,`This memory doesn't belong here yet.<br><br><em>"Begin with the oldest memory."</em>`);return}
 parts[key]=true;order.push(key);add(item);inspect(title,html);showOrder();
}
document.querySelectorAll(".hotspot").forEach(b=>b.onclick=()=>{
 const o=b.dataset.o;
 if(o==="ww1")pick("ww1","1914 • World War I","The Newspaper",`A world at war.<br><br><strong>1914</strong>`);
 if(o==="turkey")pick("turkey","1923 • Turkey","The Document",`A country begins again.<br><br><strong>1923</strong>`);
 if(o==="baby")pick("baby","Her Birthday","The Photograph",`A baby photograph.<br><br><em>"Someone's story begins here."</em><br><br><em>"Before memories, there was only a beginning."</em>`);
 if(o==="frame"){if(checkOrder()){add("Empty frame");inspect("The Empty Frame",`The past is in the correct order.<br><br>Now the empty frame can complete the story.`,`<button class="primary" onclick="finalize()">Place frame</button>`)}else inspect("The Empty Frame",`It doesn't belong here yet.<br><br><em>"Put the past in order first."</em>`)}
 if(o==="stamps"){add("📮 Old stamps");inspect("The Stamps",`Letters travel farther than people.<br><br><em>"They carry pieces of the places we have been."</em>`)}
});
window.finalize=()=>{
 if(!checkOrder())return;

 // Show the exact final-memory content directly inside the game.
 // No separate video.html page is used.
 const scene=document.querySelector(".scene");
 const sceneArt=document.querySelector(".scene-art");
 const sceneProps=document.querySelector(".scene-props");
 const ui=document.querySelector(".ui");
 const inventory=document.querySelector("#inventory");
 const message=document.querySelector("#message");
 const inspect=document.querySelector("#inspect");
 const ending=document.querySelector("#ending");

 if(sceneArt)sceneArt.style.display="none";
 if(sceneProps)sceneProps.style.display="none";
 if(ui)ui.style.display="none";
 if(inventory)inventory.style.display="none";
 if(message)message.style.display="none";
 if(inspect)inspect.classList.remove("show");

 ending.innerHTML=`
   <div class="cloud" id="cloud"><div class="cloud-base"></div></div>
   <div class="inner">
     <p>You created memories.</p>
     <p>You kept them.</p>
     <p>You gave them somewhere to grow.</p>
     <p>You carried them through time.</p>
     <p><strong>But our history isn't finished.</strong></p>
     <p>There are still places we haven't been.<br>Stories we haven't lived.<br>And memories we haven't made.</p>
     <p><strong>So let's make some.</strong></p>
     <a class="link" href="https://www.youtube.com/watch?v=6L19Pk3Ytyk" target="_blank" rel="noopener">OPEN THE LAST MEMORY</a>
   </div>`;
 ending.classList.add("show");
};