let count = 0;
const messages = [
    "dont!",
    "Dissappointed",
    "Questioning your intelligence",
    "Regretting your existence",
    "Stawwwp💅",
    "SIR!!",
    "Stawwwp💅",
    "Contacting management",
    "Stawwwp💅",
    "blaaaast💥"
];
function sayHello() {
    if (count >= 10) return;

    count = count + 1;
    document.getElementById("message").textContent = messages[count - 1];

    document.getElementById("counter").textContent = count;

    let danger = count * 10;

    let bar = document.getElementById("dangerFill");

    bar.style.width = danger + "%";
    if (count === 10) {
    document.querySelector(".danger")
        .classList.add("exploding");
}

    if (danger >= 70) {
        bar.style.backgroundColor = "red";
    } else if (danger >= 40) {
        bar.style.backgroundColor = "orange";
    } else {
        bar.style.backgroundColor = "limegreen";
    }
}
function resetCount() {
    count = 0;
    document.getElementById("counter").textContent = 0;
    document.getElementById("dangerFill").style.width = "0%";
    document.getElementById("dangerFill").style.backgroundColor = "limegreen";
    document.getElementById("message").textContent = "";
    document.querySelector(".danger")
    .classList.remove("exploding");
    document.querySelector(".danger").style.visibility = "visible";
}
function explode() {
    const sound = document.getElementById("boom");

sound.volume = 0.5;
sound.currentTime = 0;
sound.play().catch(console.error);
    document.body.classList.add("screenShake");

setTimeout(function() {
    document.body.classList.remove("screenShake");
}, 400);
    const button = document.querySelector(".danger");
    const rect = button.getBoundingClientRect();

    const colors = ["red", "orange", "yellow", "white"];

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = rect.left + rect.width / 2 + "px";
        particle.style.top = rect.top + rect.height / 2 + "px";

        particle.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(particle);

        let x = (Math.random() - 0.5) * 700;
        let y = (Math.random() - 0.5) * 700;

        particle.animate([
            { transform: "translate(0, 0)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: "ease-out"
        }).onfinish = () => particle.remove();
    }

    button.style.visibility = "hidden";
    for (let i = 0; i < 15; i++) {
    const smoke = document.createElement("div");

    smoke.classList.add("smoke");

    smoke.style.left = rect.left + rect.width / 2 - 20 + "px";
    smoke.style.top = rect.top + rect.height / 2 - 20 + "px";

    document.body.appendChild(smoke);

    let x = (Math.random() - 0.5) * 800;
    let y = Math.random() * 300 + 150;

    smoke.animate([
        { transform: "scale(1)", opacity: 0.9 },
        {
            transform: `translate(${x}px, -${y}px) scale(3)`,
            opacity: 0
        }
    ], {
        duration: 4000 + Math.random() * 1000,
        easing: "ease-out"
    }).onfinish = () => smoke.remove();
}
}
document.querySelector(".danger")
    .addEventListener("animationend", function(event) {
        if (event.animationName === "shake") {
            explode();
        }
    });