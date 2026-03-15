let c = "Đây là năm nhuận";

while (true) {
    let year = +prompt("Hãy nhập vào một năm bất kỳ");
    let sotron = year % 4;
    let sodu1 = year % 100;
    let sodu2 = year % 400;

    if ((sotron === 0 && sodu1 !== 0) || (sodu1 === 0 && sodu2 === 0)) {
        alert(c);
        break; 
    } else {
        alert("Đây không phải là năm nhuận. Vui lòng nhập lại!");      
    }
}