var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	// elements
	video = document.querySelector("#player1");
	var volumeSpan = document.querySelector("#volume");
	var slider = document.querySelector("#slider");
	var muteBtn = document.querySelector("#mute");

	function updateVolumeInfo() {
		volumeSpan.textContent = Math.round(video.volume * 100) + "%";
	}

	
	video.autoplay = false;
	video.loop = false;
	video.load();
	slider.value = video.volume * 100;
	updateVolumeInfo();

	// play
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		updateVolumeInfo();
	});

	// pause
	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// slowed down 
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate = video.playbackRate * 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// spped up 
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate = video.playbackRate / 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// skip 10 seconds
	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 > video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location: " + video.currentTime);
	});

	// mute/unmute
	muteBtn.addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			muteBtn.textContent = "Mute";
		} else {
			video.muted = true;
			muteBtn.textContent = "Unmute";
		}
	});

	// volume bar 
	slider.addEventListener("input", function() {
		video.volume = slider.value / 100;
		updateVolumeInfo();
	});

	// old school vs original 
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});