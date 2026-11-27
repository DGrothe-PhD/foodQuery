const webcamBox = document.getElementById("webcamBox");
const webcamLightbox = document.getElementById("webcamLightbox");
const webcamClose = document.getElementById("webcam-close");

const stopCam = () => {
    const video = document.getElementById('webcamBox');
    const stream = video.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach(track => track.stop());
    video.srcObject = null;
    hideWebcamLightbox();
};

const startCam = () => {
    showWebcamLightbox();
    const video = document.getElementById('webcamBox');
    if (navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                video.srcObject = stream;
            })
            .catch(error => {
                console.error("Something went wrong!", error);
            });
    } else {
        console.log("getUserMedia not supported on your browser!");
    }
};

$(document).ready(() => {
    startCam();
});

webcamLightbox.onkeydown = function(e){
  switch(e.key){
    case "Escape":
      stopCam();
      break;
    default:
      return;
  }
}

function showWebcamLightbox(){
  webcamLightbox.style.display = 'block';
  webcamLightbox.focus();
}

function hideWebcamLightbox(){
  webcamLightbox.style.display = 'none';
  webcamLightbox.pause(); 
}