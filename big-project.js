let x = window.prompt("ادخل الرقم السري");
let pass = 2107;
if (x === null || x === "") {
    alert("طريقتك في ادخال الكود خطا");
    location.reload();
} else if (x == pass) {
    
} else {
    alert("الرقم السري خطا");
    location.reload();
}