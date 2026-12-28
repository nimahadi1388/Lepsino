import { songs } from "./song.js";
// const containerSong = document.getElementById('container-songs')
// songs.forEach(song => {
//     const boxSong = document.createElement('div')
//     const contentText = document.createElement('div')
//     const shadowGradient = document.createElement('div')
//     const textBox = document.createElement('div')
//     const imgCover = document.createElement('img')
//     const titleSong = document.createElement('h2')
//     const artistSong = document.createElement('h3')
//     const btnPlay = document.createElement('button')
//     const iconPlay = document.createElement('i')
//     const learnMore = document.createElement('a')
//     containerSong.appendChild(boxSong)
//     boxSong.className = "song-box"
//     contentText.className = "content-header"
//     shadowGradient.className = "shadow-gradient"
//     textBox.className = "text-box"
//     titleSong.textContent = song.title
//     artistSong.textContent = song.artist
//     imgCover.src = song.imageCover
//     boxSong.appendChild(contentText)
//     contentText.appendChild(imgCover)
//     contentText.appendChild(shadowGradient)
//     contentText.appendChild(textBox)
//     textBox.appendChild(titleSong)
//     textBox.appendChild(artistSong)
// })

// const songBox = document.getElementById("song")
// const playSong = document.getElementById('play-audio')
// const progressBar = document.getElementById("progress-bar");
// const currentTimeDisplay = document.getElementById("current-time");
// const totalTimeDisplay = document.getElementById("total-time");
// let isPlay = false
// function timeSong() {
//     const currentTime = songBox.currentTime;
//     const duration = songBox.duration;

//     const currentMinutes = Math.floor(currentTime / 60);
//     const currentSeconds = Math.floor(currentTime % 60);
//     const totalMinutes = Math.floor(duration / 60);
//     const totalSeconds = Math.floor(duration % 60);

//     currentTimeDisplay.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;
//     totalTimeDisplay.textContent = `${totalMinutes}:${totalSeconds < 10 ? '0' : ''}${totalSeconds}`;

//     const progress = (currentTime / duration) * 100;
//     progressBar.style.width = `${progress}%`;
// }
// function customSongAudio() {
//     if (isPlay) {
//         playSong.classList.toggle('ri-play-large-fill')
//         playSong.classList.toggle('ri-pause-large-line')
//         songBox.pause()
//     } else {
//         songBox.play()
//         playSong.classList.toggle('ri-play-large-fill')
//         playSong.classList.toggle('ri-pause-large-line')
//     }
//     isPlay = !isPlay
// }
// playSong.addEventListener('click', customSongAudio)
// songBox.addEventListener("timeupdate", timeSong);
// window.addEventListener("load", timeSong);

