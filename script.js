const form =window.document.querySelector("form");
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const boy = document.getElementById("boy");
    const girl = document.getElementById("girl");

    let l1 = boy.value.length;
    let l2 = girl.value.length;

    console.log(l1,l2)

    let result = Math.pow(l1 + l2,3)%101;

    console.log(result)

    document.querySelector("h2").textContent = `Result : ${result} %`;
    form.reset();
});