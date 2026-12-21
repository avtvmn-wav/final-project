let images = [
    "../images/invasion1-800.jpg",
    "../images/invasion2-800.jpg",
    "../images/invasion3-800.jpg",
    "../images/invasion4-800.jpg",
    "../images/invasion5-800.jpg"
];

let mobileImages = [
    "../images/invasion1-300.jpg",
    "../images/invasion2-300.jpg",
    "../images/invasion3-300.jpg",
    "../images/invasion4-300.jpg",
    "../images/invasion5-300.jpg"
];

let i = 0;
let carousel = document.getElementById("carousel");


function showImage() {
    let currentSet;

    if (window.innerWidth <= 1000) {
        currentSet = mobileImages;
    } else {
        currentSet = images;
    }

    carousel.innerHTML = '<img src="' + currentSet[i] + '" alt="MTECH INVASION PHOTOS ' + (i + 1) + '">';
}

        function nextImage() {
            i++;
            if (i === images.length) {
                i = 0;
            }
            showImage();
        }

        function previousImage() {
            i--;
            if (i < 0) {
                i = images.length - 1;
            }
            showImage();
        }

        showImage();

        document.getElementById("next").addEventListener("click", nextImage);
        document.getElementById("previous").addEventListener("click", previousImage);
        window.addEventListener("resize", showImage);

//Claude used to help me understand javascript filepath and responsive design for image carousel as well as troubleshooting




