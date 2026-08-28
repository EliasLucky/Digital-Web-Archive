

window.onload = function() {
	var content = document.getElementsByClassName("content")[0];
	var contentChildren = content.children;

	for (var i = 0; i < contentChildren.length; i++) {
		var title = contentChildren[i].querySelector(".article-title")
		contentChildren[i].addEventListener('mouseover', () => {
			console.log("mouse over");
		});

		contentChildren[i].addEventListener('mouseout', () => {
			console.log('mouse left');
		});
	}
}