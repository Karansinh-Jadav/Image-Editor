let filters = {
    brightness: { value: 100, min: 0, max: 200, unit: "%" },
    contrast: { value: 100, min: 0, max: 200, unit: "%" },
    saturation: { value: 100, min: 0, max: 200, unit: "%" },
    hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
    blur: { value: 0, min: 0, max: 20, unit: "px" },
    grayscale: { value: 0, min: 0, max: 100, unit: "%" },
    sepia: { value: 0, min: 0, max: 100, unit: "%" },
    opacity: { value: 100, min: 0, max: 100, unit: "%" },
    invert: { value: 0, min: 0, max: 100, unit: "%" },
}
const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    dramatic: {
        brightness: 90,
        contrast: 160,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    vintage: {
        brightness: 105,
        contrast: 85,
        saturation: 75,
        hueRotation: 350,
        blur: 0,
        grayscale: 15,
        sepia: 45,
        opacity: 100,
        invert: 0,
    },

    oldSchool: {
        brightness: 95,
        contrast: 120,
        saturation: 60,
        hueRotation: 0,
        blur: 0,
        grayscale: 35,
        sepia: 60,
        opacity: 100,
        invert: 0,
    },

    noir: {
        brightness: 90,
        contrast: 180,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 10,
        opacity: 100,
        invert: 0,
    },

    cyberpunk: {
        brightness: 110,
        contrast: 140,
        saturation: 180,
        hueRotation: 300,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    dreamy: {
        brightness: 115,
        contrast: 90,
        saturation: 120,
        hueRotation: 20,
        blur: 2,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0,
    },

    cold: {
        brightness: 100,
        contrast: 110,
        saturation: 90,
        hueRotation: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    warm: {
        brightness: 105,
        contrast: 105,
        saturation: 130,
        hueRotation: 330,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0,
    },

    faded: {
        brightness: 110,
        contrast: 70,
        saturation: 70,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 15,
        opacity: 90,
        invert: 0,
    },

    horror: {
        brightness: 70,
        contrast: 170,
        saturation: 40,
        hueRotation: 120,
        blur: 1,
        grayscale: 20,
        sepia: 0,
        opacity: 100,
        invert: 10,
    },

    neon: {
        brightness: 120,
        contrast: 150,
        saturation: 200,
        hueRotation: 270,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    softBlackWhite: {
        brightness: 105,
        contrast: 110,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 20,
        opacity: 100,
        invert: 0,
    },

    sunset: {
        brightness: 110,
        contrast: 115,
        saturation: 140,
        hueRotation: 340,
        blur: 0,
        grayscale: 0,
        sepia: 25,
        opacity: 100,
        invert: 0,
    },

    frozen: {
        brightness: 95,
        contrast: 130,
        saturation: 80,
        hueRotation: 180,
        blur: 0,
        grayscale: 10,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
};

const filtersContainer = document.querySelector(".filters");
const presetsContainer = document.querySelector(".presets");
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");
const canvasCtx = imageCanvas.getContext("2d");

let file = null;
let image = null;

function createfilterElement(name, unit, value, min, max) {

    const div = document.createElement("div");
    div.className = "filter";

    const p = document.createElement("p");
    p.textContent = name;

    const input = document.createElement("input");
    input.type = "range";
    input.value = value;
    input.min = min;
    input.max = max;
    input.id = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        applyFilters();
    })

    return div;
}


function createfilters(){
    const fragment = document.createDocumentFragment();

    Object.keys(filters).forEach(filter => {
        const filterElement = createfilterElement(filter, filters[filter].unit, filters[filter].value, filters[filter].min, filters[filter].max);

        fragment.appendChild(filterElement)
    })
    filtersContainer.appendChild(fragment);
}
createfilters();
function createPresets() {

    Object.keys(presets).forEach(presetName => {

        const presetButton = document.createElement("button");
        presetButton.classList.add("btn")
        presetButton.innerText = presetName;
        presetsContainer.appendChild(presetButton);

        presetButton.addEventListener("click",()=>{
            const preset = presets[presetName];
            Object.keys(preset).forEach(filterName =>{
                filters[filterName].value = preset[filterName];
            })
            applyFilters();
            filtersContainer.innerHTML =""
            createfilters();
        })

    });
}
createPresets();






imgInput.addEventListener("change", (event) => {
    imageCanvas.style.display = "flex";
    file = event.target.files[0];
    const imagePlaceholder = document.querySelector(".placeholder");
    imagePlaceholder.style.display = "none";

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
    }
})


function applyFilters() {

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `.trim();

    canvasCtx.drawImage(image, 0, 0);
}

resetButton.addEventListener("click", () => {
    filters = {
        brightness: { value: 100, min: 0, max: 200, unit: "%" },
        contrast: { value: 100, min: 0, max: 200, unit: "%" },
        saturation: { value: 100, min: 0, max: 200, unit: "%" },
        hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
        blur: { value: 0, min: 0, max: 20, unit: "px" },
        grayscale: { value: 0, min: 0, max: 100, unit: "%" },
        sepia: { value: 0, min: 0, max: 100, unit: "%" },
        opacity: { value: 100, min: 0, max: 100, unit: "%" },
        invert: { value: 0, min: 0, max: 100, unit: "%" },
    }
    applyFilters();
    filtersContainer.innerHTML = ""
    createfilters();
})

downloadButton.addEventListener("click", () => {

    if (!image) {
        alert("Please upload an image first");
        return;
    }

    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL("image/png");

    link.click();
});
