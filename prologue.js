const message = "Last year, I built something small to make you smile... but a lot has changed since then. As you've become more important in my life, I felt this year's surprise needed to grow, too.";

const textContainer = document.getElementById("text-container");
const nextBtn = document.getElementById("next-btn");

let index = 0;

function typeWriter() {
    if (index < message.length) {
        textContainer.innerHTML += message.charAt(index);
        index++;
        // Random speed between 40ms and 80ms for a "human" feel
        setTimeout(typeWriter, Math.random() * 40 + 40);
    } else {
        // Show the button once the text is finished
        nextBtn.classList.add("show");
    }
}

function nextFrame() {
    document.body.classList.add("fade-out-page");// This moves to your next file
    setTimeout(() => {
        window.location.href = "frame1.html";
}, 1200);
}

// Start the effect on load
window.onload = typeWriter;