let timer;
function start(){
  let year = document.getElementById("year").value;
  document.getElementById("msg").innerHTML = "";
  let count = 10;
  document.getElementById("countdown").innerHTML = count;
  timer = setInterval(()=>{
    count--;
    document.getElementById("countdown").innerHTML = count;
    if(count === 0){
      clearInterval(timer);
      document.getElementById("countdown").innerHTML = "";
      document.getElementById("msg").innerHTML = ` ${year} 年祝大家新年快樂！`;
    }
  },1000);
}