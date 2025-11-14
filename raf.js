function doIt(){
    const body=document.body;
    body.style.background = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
setTimeout(()=>{
    requestAnimationFrame(doIt);
},1000);

}
requestAnimationFrame(doIt);  // wow i just loved it


/*
let x = 0;

function run() {
  x += 2; // speed
  document.getElementById("runner").style.left = x + "px";
  console.log(x);
    if (x > window.innerWidth){
          let mahika=x;
          while(mahika>0){
              document.getElementById("runner").style.left = mahika + "px";
              mahika-=2;
          }
     

    }
  requestAnimationFrame(run);
} */

  let x = 0;
let direction = 1; // 1 = right, -1 = left

function run() {
  x += 4 * direction;  // speed

  const runner = document.getElementById("runner");
  runner.style.left = x + "px";

  // If runner touches right edge → reverse direction
  if (x > window.innerWidth - runner.offsetWidth) {
    direction = -1;
  }

  // If runner touches left edge → reverse direction
  if (x <= 0) {
    direction = 1;
  }

  requestAnimationFrame(run);
}



requestAnimationFrame(run);
