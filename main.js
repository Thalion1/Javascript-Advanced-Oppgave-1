console.log("script has loaded");
const container = document.getElementById('container');
const box = document.createElement('div');
box.classList.add('test');
container.append(box)

let x = 0;
let y = 0;
const step = 20;
const [maxX, maxY] = getBounds();

document.addEventListener('keydown', (e) => {
    if (e.keyCode === 37 || e.keyCode === 39) {
        x = clamp((e.keyCode === 37 ? x-step : x+step), 0, maxX);
    } else if (e.keyCode === 38 || e.keyCode === 40) {
        y = clamp((e.keyCode === 38 ? y-step : y+step), 0, maxY);
    }
    move(x, y);
})

document.addEventListener('mousedown', function(event) {
    x = clamp((event.clientX - (box.getBoundingClientRect().width / 2)), 0, maxX);
    y = clamp((event.clientY - (box.getBoundingClientRect().height / 2)), 0, maxY);
    move(x, y);
    // console.log('Mouse X:', event.clientX, 'Mouse Y:', event.clientY);
})

function move(X, Y) {
    box.style.left = X+'px';
    box.style.top = Y+'px';
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function getBounds() {
    const containerRect = container.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    const maxX = containerRect.width - boxRect.width;
    const maxY = containerRect.height - boxRect.height;
    return [maxX, maxY];
}

// function applyPosition(px) {
//   box.style.transform = `translateX(${px}px)`;
// }

// if (e.which == '38') { //up arrow key
//     $(".box").finish().animate({
//         top: "-=50"
//     });
// }