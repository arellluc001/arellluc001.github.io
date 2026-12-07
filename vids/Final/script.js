// JavaScript Document

const videoPart1 =
[
{src:"vids/video_01.mp4",	caption:"You do not have to be good"},
{src:"vids/video_04.mp4",	caption:"You do not have to walk on your knees for a hundred miles through the desert repenting"},
{src:"vids/video_08.mp4",	caption:"You only have to let the soft animal of your body love what it loves"}
];

const videoPart2 = 
[
{src:"vids/video_02.mp4",	caption:"tell me about despair, yours, and I will tell you mine"},
{src:"vids/video_05.mp4",	caption:"meanwhile, the world goes on"},
{src:"vids/video_09.mp4",	caption:"meanwhile, the sun and the clear pebbles of the rain are moving across the landscapes"}
];

const videoPart3 = 
[
{src:"vids/video_03.mp4",	caption:"over the prairies and the deep trees, the mountains and the rivers"},
{src:"vids/video_06.mp4",	caption:"meanwhile the wild geese, high in the clean blue air, are heading home again"},
{src:"vids/video_10.mp4",	caption:"whoever you are, no matter how lonely"}
]; 

const videoPart4 =
[
	{src:"vids/video_07.mp4",	caption:"the world offers itself to your imagination"},
	{src:"vids/video_11.mp4",	caption:"calls to you like the wild geese, harsh and exciting"},
	{src:"vids/video_12.mp4",	caption:"over and over announcing your place in the family of things"}
];
const musicTracks = [
"sounds/forest.mp3",
"sounds/geese.mp3",
"sounds/Lakewaves.mp3",
"sounds/storm.wav"
];

const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText"); // NEW
const replayBtn = document.getElementById("replayBtn");

function picker(array) {
	const randomIndex = Math.floor(Math.random() * array.length);
	console.log("Random word:", array[randomIndex]);
	return array[randomIndex];
}

titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);

let playlist = []; // creates an empty array
let currentIndex = 0;

function buildVideo() {
	
	titleOverlay.classList.add("playing"); //NEW
	player.classList.add("fullscreen");
	replayBtn.style.display = "none";
	
//START MUSIC	
if (bgMusic) {
	bgMusic.src = picker(musicTracks); // random music pick
	bgMusic.currentTime = 0;
	bgMusic.volume = 1;
	bgMusic.play().catch(err => {
		console.warn("Music play interrupted:", err);
	});
}
	
playlist = [
	picker(videoPart1),
	picker(videoPart2),
	picker(videoPart3),
	picker(videoPart4)
];
	
	currentIndex = 0;	
	playCurrent();
}

function playCurrent() {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
	titleText.textContent = current.caption;
	
	player.src = current.src;
	player.load();
	player.play().catch(err => {
		console.warn("Play interrupted (autoplay policy?):", err);
	});
}

function fadeOutMusic() {
	if (!bgMusic) return;
	
	const fadeDuration = 3000;	// total fade time in ms
	const steps = 30;	// number of volume steps
	const stepTime = fadeDuration / steps;
	const volumeStep = bgMusic.volume / steps;
	
	const fadeInterval = setInterval(() => {
	// Reduce volume but never go below 0
bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
		
if (bgMusic.volume <= 0.01) {
	bgMusic.volume = 0;
	bgMusic.pause();
	clearInterval(fadeInterval);
	}
}, stepTime);
}

// Advance when a video ends
player.addEventListener("ended", () => {
	currentIndex++;
	if (currentIndex < playlist.length) {
		playCurrent();
	} else {
		console.log("All three parts finished.");
		fadeOutMusic();
		replayBtn.style.display = "block";
	}
});
