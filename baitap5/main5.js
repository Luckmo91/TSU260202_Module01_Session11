let canNang = +prompt("Hãy nhập cân nặng");
let chieuCao = +prompt("Hãy nhập chiều cao");
let chieuCaoquydoi = chieuCao / 100 ;
let a = chieuCaoquydoi * chieuCaoquydoi ;
let BMI = canNang /a ;

if(BMI < 18.5){
    alert("Cân nặng thấp");
}else if (BMI >= 18.5 && BMI <= 24.9) {
    alert("Bình thường");
}else if (BMI === 25 ){
    alert("Thừa cân");
}else if (BMI > 25 && BMI <= 29.9){
    alert("Tiền béo phì");
}else if (BMI >30 && BMI <= 34.9){
    alert("Béo phì độ I");
}else if (BMI >35 && BMI <= 39.9){
    alert("Béo phì độ II");
}else if (BMI >= 40){
    alert("Béo phì độ III");
}


   

