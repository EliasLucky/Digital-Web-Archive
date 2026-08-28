var header = null;
var headerBottom = 0;

var previousScrollPos = window.scrollY;

var content = null;

window.onload = function() {
	header = document.getElementById("header");
	headerBottom = header.offsetTop + header.offsetHeight;
	console.log(header);

	content = document.querySelector(".content")
	console.log(content)

	var canScroll = true;

	var scrollController = null;

	var current = 0;

	var mouseWheel = (/Firefox/i.test(navigator.userAgent)) ? "DOMMouseScroll" : "mousewheel";
	$(content).bind(mouseWheel, function(event) {
		var event_ = window.event || event;
		event_ = event_.originalEvent ? event_.originalEvent : event_;

		event_.preventDefault();

		var delta = event_.delta ? event_.detail*(-40) : event_.wheelDelta;

		if (delta > 50 && canScroll) {
			if (current == 1) {
				header.classList.add("fixed-on-top");
				header.style.top = "0px";
			}

			canScroll = false;
			clearTimeout(scrollController)
			scrollController = setTimeout(function(){
				canScroll = true;
			}, 800);
			to(-1)
		}
		else if (delta < -50 && canScroll) {
			header.classList.remove("fixed-on-top");
			header.style.top = "-80px";

			canScroll = false;
			clearTimeout(scrollController)
			scrollController = setTimeout(function(){
				canScroll = true;
			}, 800);
			to(1)
		}

		/*
		var add = 0;

		var content = document.getElementsByClassName("content");
		var contentChildren = content.children;

		for (var i = 0; i < contentChildren.length; i++) {
			var shortImages = null;

			if (contentChildren[i].classList.contains("three-images-block")) {
				shortImages = 
			}

			shortImagesChildren.viewportChecker({
				classToAdd: 'slide-in-from-top',
				offset: 100+add,
				repeat: false,
				callbackFunction: function(element, action){}
			});

			add = add + 1;
		}*/
	})

	var contentChildren = content.children;

	function to(count) {
		current = current + count;
	
		var currentDiv = contentChildren[current]
		if (currentDiv) {
			const y = currentDiv.getBoundingClientRect().top + window.scrollY;
			window.scroll({
				top: y,
				behavior: 'smooth'
			})
		}
	}

	const startAnimation = (entries, observer) => {
		entries.forEach(entry => {
			entry.target.classList.toggle("slide-in-from-top", entry.isIntersecting);
		});
	};

	const startAnimation2 = (entries, observer) => {
		entries.forEach(entry => {
			entry.target.classList.toggle("slide-in-from-right", entry.isIntersecting);
		});
	};

	const startAnimation3 = (entries, observer) => {
		entries.forEach(entry => {
			entry.target.classList.toggle("slide-in-from-left-slow", entry.isIntersecting);
		});
	};

	const observer = new IntersectionObserver(startAnimation2);
	const options = { root: null, rootMargin: '0px', threshold: 1 };

	const elements = document.querySelectorAll('.short-image');
	elements.forEach(element => {
		observer.observe(element, options);
	});

	const observer2 = new IntersectionObserver(startAnimation);
	
	const elements2 = document.querySelectorAll('.start-block-title');
	elements2.forEach(element => {
		observer2.observe(element, options);
	});

	const elements3 = document.querySelectorAll('.start-block-introduction');
	elements3.forEach(element => {
		observer2.observe(element, options);
	});

	const observer3 = new IntersectionObserver(startAnimation3);

	const elements4 = document.querySelectorAll('.text-with-image-block-text');
	elements4.forEach(element => {
		observer3.observe(element, options);
	});
}

var opened = false;

var showImage = function(event, image) {
	console.log("heyyy")
	var content = document.querySelector(".content");
	var imageShow = content.querySelector(".show-image");
	var imageShowImage = content.querySelector(".show-image-image")
	imageShowImage.setAttribute("src", image)

	if (!opened) {
		opened = true

		imageShow.classList.add("fixed");
		imageShow.style.top = "0px";
	}
}

/*
window.onscroll = function() {
	var currentScrollPos = window.scrollY;

	if (previousScrollPos <= currentScrollPos) {
		header.classList.remove("fixed-on-top");
		header.style.top = "-80px";
	}
	else {
		header.classList.add("fixed-on-top");
		header.style.top = "0px";
	}

	previousScrollPos = currentScrollPos;
}*/