

window.onload = function() {
	var content = document.getElementsByClassName("content")[0];
	var contentChildren = content.children;

	content.querySelectorAll(".article").forEach(element => {
		element.addEventListener('mouseover', event => {
			element.classList.toggle("select");
		})

		element.addEventListener('mouseout', event => {
			element.classList.toggle("select");
		})
	})
}