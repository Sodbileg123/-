function startBreathing() {
    const circle = document.getElementById("circle");
    const instruction = document.getElementById("instruction");

    instruction.innerText = "Амьсгалаа аваарай...";
    circle.style.transform = "scale(1.5)";

    setTimeout(() => {
        instruction.innerText = "Амьсгалаа гаргаарай...";
        circle.style.transform = "scale(1)";
    }, 4000);
}

function relaxMessage() {
    alert("Чи хүчтэй шүү 💙 Тайван байгаарай.");
}