let check = true ;
while(check){
let a = +prompt(`Hãy nhập số bất kỳ từ 0 đến 9`);
switch (a){
     case 0 :
     alert(`Số không`);
     check = false ;
     break ;
     case 1 :
     alert(`Số một`);
     check = false ;
     break;
     case 2 :
     alert(`Số hai`);
     check = false ;
     break;
     case 3 :
     alert(`Số ba`);
     check = false ;
     break;
     case 4 :
     alert(`Số bốn`);
     check = false ;
     break;
     case 5 :
     alert(`Số năm`);
     check = false ;
     break;
     case 6 :
     alert(`Số sáu`);
     check = false ;
     break;
     case 7 :
     alert(`Số bảy`);
     check = false ;
     break;
     case 8 :
     alert(`Số tám`);
     check = false ;
     break;
     case 9 :
     alert(`Số chín`);
     check = false ;
     break;
     
     default:
        alert("Hãy nhập lại");
        break;
}
}