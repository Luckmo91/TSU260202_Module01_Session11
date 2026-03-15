let a = +prompt("Mời bạn nhập số a");
let b = +prompt("Mời bạn nhập số b");
let c = prompt(`Mời bạn nhập các phép tính (+,-,*,/)`);

if (c === `+`){
  let d = a + b ;
   alert("Kết quả của phép tính trên:a+b="+ d);
}

if (c === `-`){
  let d = a - b ;
   alert("Kết quả của phép tính trên:a-b="+ d);
}
if (c === `*`){
  let d = a * b ;
   alert("Kết quả của phép tính trên:a*b="+ d);
}
if (c === `/`){
  let d = a / b ;
   alert("Kết quả của phép tính trên:a/b="+ d);
}