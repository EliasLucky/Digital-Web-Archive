window.onload = function() {
	var settings = document.getElementsByClassName("settings")[0];
	var rowInput = settings.querySelector(".row-settings").querySelector(".row-settings-input")

	var blocks = document.getElementsByClassName("blocks");
	var blocksContent = blocks[0].children;

	rowInput.setAttribute("value", blocksContent.length);
	rowInput.value = blocksContent.length;
	for (var i = 0; i < blocksContent.length; i++) {
		var orderInput = blocksContent[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		orderInput.setAttribute("value", (i+1));

		orderInput.name = orderInput.name + (i+1);

		if (blocksContent[i].className.includes("start-block")) {
			var title = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-title");
			var introduction = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-introduction");

			var image = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-background-image-input");
			
			title.name = title.name + (i+1);
			introduction.name = introduction.name + (i+1);

			image.name = image.name + (i+1);
		}
		else if (blocksContent[i].className.includes("text-block")) {
			var text = blocksContent[i].querySelector(".text-block-content").querySelector(".text-block-text");
			text.name = "text-block-text" + (i+1);
		}
		else if (blocksContent[i].className.includes("text-with-image-block")) {
			var text = blocksContent[i].querySelector(".text-with-image-block-content").querySelector(".text-with-image-block-text");
			text.name = "text-with-image-block-text" + (i+1);

			var image = blocksContent[i].querySelector(".text-with-image-block-content").querySelector(".image");
			var imageInput = image.querySelector(".text-with-image-image-input");
			var imageDescription = image.querySelector(".text-with-image-image-description");

			imageInput.name = imageInput.name + (i+1);
			imageDescription.name = imageDescription.name + (i+1);
		}
		else if (blocksContent[i].className.includes("three-images-block")) {
			var image1 = blocksContent[i].querySelector(".three-images-block-content").querySelector(".short-image1");
			var image2 = blocksContent[i].querySelector(".three-images-block-content").querySelector(".short-image2");
			var image3 = blocksContent[i].querySelector(".three-images-block-content").querySelector(".short-image3");

			var imageInput1 = image1.querySelector(".three-images-block-image1-input");
			var imageInput2 = image2.querySelector(".three-images-block-image2-input");
			var imageInput3 = image3.querySelector(".three-images-block-image3-input");

			var imageDescription1 = image1.querySelector(".three-images-block-image1-description");
			var imageDescription2 = image2.querySelector(".three-images-block-image2-description");
			var imageDescription3 = image3.querySelector(".three-images-block-image3-description");

			imageInput1.name = imageInput1.name + "-" + (i+1);
			imageInput2.name = imageInput2.name + "-" + (i+1);
			imageInput3.name = imageInput3.name + "-" + (i+1);

			var imageInput1ID = "threeImagesBlockImageInput" + "1" + "-" + (i+1)
			imageInput1.setAttribute("id", imageInput1ID)
			
			var imageInput2ID = "threeImagesBlockImageInput" + "2" + "-" + (i+1)
			imageInput2.setAttribute("id", imageInput2ID)

			var imageInput3ID = "threeImagesBlockImageInput" + "3" + "-" + (i+1)
			imageInput3.setAttribute("id", imageInput3ID)

			imageDescription1.name = imageDescription1.name + (i+1);
			imageDescription2.name = imageDescription2.name + (i+1);
			imageDescription3.name = imageDescription3.name + (i+1);

			var imageInputLabel1 = image1.querySelector(".three-images-block-image-input-label")
			var imageInputLabel1Name = "threeImagesBlockImageInput" + "1" + "-" + (i+1)
			imageInputLabel1.setAttribute("for", imageInputLabel1Name)

			var imageInputLabel2 = image2.querySelector(".three-images-block-image-input-label")
			var imageInputLabel2Name = "threeImagesBlockImageInput" + "2" + "-" + (i+1)
			imageInputLabel2.setAttribute("for", imageInputLabel2Name)

			var imageInputLabel3 = image3.querySelector(".three-images-block-image-input-label")
			var imageInputLabel3Name = "threeImagesBlockImageInput" + "3" + "-" + (i+1)
			imageInputLabel3.setAttribute("for", imageInputLabel3Name)
		}
		else if (blocksContent[i].className.includes("one-image-block")) {
			var image = blocksContent[i].querySelector(".one-image-block-content").querySelector(".large-image");
			var imageInput = image.querySelector(".one-image-block-image-input");
			var imageDescription = image.querySelector(".one-image-block-image-description");

			imageInput.name = imageInput.name + (i+1);
			imageDescription.name = imageDescription.name + (i+1);
		}
	}
}

var loadFile = function(event, name) {
	var output = this.parentNode.querySelector(('.'+name));
	var blob = new Blob([event.target.files[0]], { type: "application/pdf" });
	var url = window.URL.createObjectURL(blob);
	output.src = url;
	output.onload = function() {
		URL.revokeObjectURL(output.src)
	}
}

var preivousValue = 1;

var usedFirst = false;

var checkRow = function(event, max) {
	if (event.target.value > max) {
		event.target.value = preivousValue;
	}

	preivousValue = event.target.value;
	
	var blocks = document.getElementsByClassName("blocks");
	var count = blocks[0].childElementCount;

	if (count < event.target.value || count > event.target.value) {
		blocks[0].innerHTML = "";

		for (var i = 0; i < event.target.value; i++) {
			if (usedFirst == false) {
				usedFirst = true;

				blocks[0].innerHTML = blocks[0].innerHTML + '<div class="start-block"><div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="start-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="start-block-content"><img class="start-block-background-image" id="startBlockBackgroundImage" src="#"><input class="start-block-background-image-input" id="startBlockBackgroundImageInput" name="start-block-image" type="file" onchange="loadFile.call(this, event, \'start-block-background-image\')" required><label class="start-block-background-image-input-label" for="startBlockBackgroundImageInput">Загрузить изображение</label><input class="start-block-title" name="start-block-title" type="text" required maxlength="220" placeholder="Заголовок"><textarea class="start-block-introduction" name="start-block-introduction" required maxlength="200" placeholder="Краткое предисловие"></textarea></div></div>';
			}
			else {
				blocks[0].innerHTML = blocks[0].innerHTML + '<div class="text-block"><div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="text-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="text-block-content"><textarea class="text-block-text" name="text-block-text" required maxlength="2500" placeholder="..."></textarea></div></div>';
			}
		}

		usedFirst = false;
	}

	var blocksContent = blocks[0].children;

	for (var i = 0; i < blocksContent.length; i++) {
		var order = blocksContent[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order")
		
		var orderName = order.name;
		var orderName2 = orderName;
		var orderName3 = orderName;

		orderName2 = orderName2.slice(-1);
		orderName3 = orderName3.slice(-2);

		if (!isNaN(orderName2)) {
			orderName = orderName.slice(0,-1);
		}
		else if (!isNaN(titleName3)) {
			orderName = orderName.slice(0,-2);
		}

		orderName = orderName + (i+1);
		
		order.setAttribute("value", (i+1));
		order.name = orderName;

		if (blocksContent[i].className.includes("start-block")) {
			var title = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-title");
			var introduction = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-introduction");

			var image = blocksContent[i].querySelector(".start-block-content").querySelector(".start-block-background-image-input");
			
			var titleName = title.name;
			var titleName2 = titleName;
			var titleName3 = titleName;

			titleName2 = titleName2.slice(-1);
			titleName3 = titleName3.slice(-2);

			if (!isNaN(titleName2)) {
				titleName = titleName.slice(0,-1);
			}
			else if (!isNaN(titleName3)) {
				titleName = titleName.slice(0,-2);
			}

			titleName = titleName + (i+1);
			title.name = titleName;

			var introductionName = introduction.name;
			var introductionName2 = introductionName;
			var introductionName3 = introductionName;

			introductionName2 = introductionName2.slice(-1);
			introductionName3 = introductionName3.slice(-2);

			if (!isNaN(introductionName2)) {
				introductionName = introductionName.slice(0,-1);
			}
			else if (!isNaN(introductionName3)) {
				introductionName = introductionName.slice(0,-2);
			}

			introductionName = introductionName + (i+1);
			introduction.name = introductionName;

			var imageName = image.name;
			var imageName2 = imageName;
			var imageName3 = imageName;

			imageName2 = imageName2.slice(-1);
			imageName3 = imageName3.slice(-2);

			if (!isNaN(imageName2)) {
				imageName = imageName.slice(0,-1);
			}
			else if (!isNaN(imageName3)) {
				imageName = imageName.slice(0,-2);
			}

			imageName = imageName + (i+1);
			image.name = imageName;
		}
		else if (blocksContent[i].className.includes("text-block")) {
			var text = blocksContent[i].querySelector(".text-block-content").querySelector(".text-block-text");

			var textName = text.name;
			var textName2 = textName;
			var textName3 = textName;

			textName2 = textName2.slice(-1);
			textName3 = textName3.slice(-2);

			if (!isNaN(textName2)) {
				textName = textName.slice(0,-1);
			}
			else if (!isNaN(textName3)) {
				textName = textName.slice(0,-2);
			}

			textName = textName + (i+1);
			text.name = textName;
		}
		else if (blocksContent[i].className.includes("text-with-image-block")) {
			var text = blocksInside[i].querySelector(".text-with-image-block-content").querySelector(".text-with-image-block-text");
		
			var textName = text.name;
			var textName2 = textName;
			var textName3 = textName;
	
			textName2 = textName2.slice(-1);
			textName3 = textName3.slice(-2);
	
			if (!isNaN(textName2)) {
				textName = textName.slice(0,-1);
			}
			else if (!isNaN(textName3)) {
				textName = textName.slice(0,-2);
			}
	
			textName = textName + perform;
			text.name = textName;
	
			var image = blocksInside[i].querySelector(".text-with-image-block-content").querySelector(".image");
			var imageInput = image.querySelector(".text-with-image-image-input");
			var imageDescription = image.querySelector(".text-with-image-image-description");
	
			var imageInputName = imageInput.name;
			var imageInputName2 = imageInputName;
			var imageInputName3 = imageInputName;
	
			imageInputName2 = imageInputName2.slice(-1);
			imageInputName3 = imageInputName3.slice(-2);
	
			if (!isNaN(imageInputName2)) {
				imageInputName = imageInputName.slice(0,-1);
			}
			else if (!isNaN(imageInputName3)) {
				imageInputName = imageInputName.slice(0,-2);
			}
	
			imageInputName = imageInputName + perform;
			imageInput.name = imageInputName;
	
			var imageDescriptionName = imageDescription.name;
			var imageDescriptionName2 = imageDescriptionName;
			var imageDescriptionName3 = imageDescriptionName;
	
			imageDescriptionName2 = imageDescriptionName2.slice(-1);
			imageDescriptionName3 = imageDescriptionName3.slice(-2);
	
			if (!isNaN(imageDescriptionName2)) {
				imageDescriptionName = imageDescriptionName.slice(0,-1);
			}
			else if (!isNaN(imageDescriptionName3)) {
				imageDescriptionName = imageDescriptionName.slice(0,-2);
			}
	
			imageDescriptionName = imageDescriptionName + perform;
			imageDescription.name = imageDescriptionName;
		}
		else if (blocksContent[i].className.includes("three-images-block")) {
			var image1 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image1");
			var image2 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image2");
			var image3 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image3");
	
			var imageInput1 = image1.querySelector(".three-images-block-image1-input");
			var imageInput2 = image2.querySelector(".three-images-block-image2-input");
			var imageInput3 = image3.querySelector(".three-images-block-image3-input");
	
			var imageDescription1 = image1.querySelector(".three-images-block-image1-description");
			var imageDescription2 = image2.querySelector(".three-images-block-image2-description");
			var imageDescription3 = image3.querySelector(".three-images-block-image3-description");
	
			var imageInput1Name = imageInput1.name;
			var imageInput1Name2 = imageInput1Name;
			var imageInput1Name3 = imageInput1Name;
	
			imageInput1Name2 = imageInput1Name2.slice(-1);
			imageInput1Name3 = imageInput1Name3.slice(-2);
	
			if (!isNaN(imageInput1Name2)) {
				imageInput1Name = imageInput1Name.slice(0,-1);
			}
			else if (!isNaN(imageInput1Name3)) {
				imageInput1Name = imageInput1Name.slice(0,-2);
			}
	
			var imageInput2Name = imageInput2.name;
			var imageInput2Name2 = imageInput2Name;
			var imageInput2Name3 = imageInput2Name;
	
			imageInput2Name2 = imageInput2Name2.slice(-1);
			imageInput2Name3 = imageInput2Name3.slice(-2);
	
			if (!isNaN(imageInput2Name2)) {
				imageInput2Name = imageInput2Name.slice(0,-1);
			}
			else if (!isNaN(imageInput2Name3)) {
				imageInput2Name = imageInput2Name.slice(0,-2);
			}
	
			var imageInput3Name = imageInput3.name;
			var imageInput3Name2 = imageInput3Name;
			var imageInput3Name3 = imageInput3Name;
	
			imageInput3Name2 = imageInput3Name2.slice(-1);
			imageInput3Name3 = imageInput3Name3.slice(-2);
	
			if (!isNaN(imageInput3Name2)) {
				imageInput3Name = imageInput3Name.slice(0,-1);
			}
			else if (!isNaN(imageInput3Name3)) {
				imageInput3Name = imageInput3Name.slice(0,-2);
			}
	
			imageInput1Name = imageInput1Name + perform;
			imageInput1.name = imageInput1Name;
	
			imageInput2Name = imageInput2Name + perform;
			imageInput2.name = imageInput2Name;
	
			imageInput3Name = imageInput3Name + perform;
			imageInput3.name = imageInput3Name;
	
			var imageDescription1Name = imageDescription1.name;
			var imageDescription1Name2 = imageDescription1Name;
			var imageDescription1Name3 = imageDescription1Name;
	
			imageDescription1Name2 = imageDescription1Name2.slice(-1);
			imageDescription1Name3 = imageDescription1Name3.slice(-2);
	
			if (!isNaN(imageDescription1Name2)) {
				imageDescription1Name = imageDescription1Name.slice(0,-1);
			}
			else if (!isNaN(imageDescription1Name3)) {
				imageDescription1Name = imageDescription1Name.slice(0,-2);
			}
	
			var imageDescription2Name = imageDescription2.name;
			var imageDescription2Name2 = imageDescription2Name;
			var imageDescription2Name3 = imageDescription2Name;
	
			imageDescription2Name2 = imageDescription2Name2.slice(-1);
			imageDescription2Name3 = imageDescription2Name3.slice(-2);
	
			if (!isNaN(imageDescription2Name2)) {
				imageDescription2Name = imageDescription2Name.slice(0,-1);
			}
			else if (!isNaN(imageDescription2Name3)) {
				imageDescription2Name = imageDescription2Name.slice(0,-2);
			}
	
			var imageDescription3Name = imageDescription3.name;
			var imageDescription3Name2 = imageDescription3Name;
			var imageDescription3Name3 = imageDescription3Name;
	
			imageDescription3Name2 = imageDescription3Name2.slice(-1);
			imageDescription3Name3 = imageDescription3Name3.slice(-2);
	
			if (!isNaN(imageDescription3Name2)) {
				imageDescription3Name = imageDescription3Name.slice(0,-1);
			}
			else if (!isNaN(imageDescription3Name3)) {
				imageDescription3Name = imageDescription3Name.slice(0,-2);
			}
	
			imageDescription1Name = imageDescription1Name + perform;
			imageDescription1.name = imageDescription1Name;
	
			imageDescription2Name = imageDescription2Name + perform;
			imageDescription2.name = imageDescription2Name
	
			imageDescription3Name = imageDescription3Name + perform;
			imageDescription3.name = imageDescription3Name

			var imageInput1ID = "threeImagesBlockImageInput" + "1" + "-" + perform
			imageInput1.setAttribute("id", imageInput1ID)
			
			var imageInput2ID = "threeImagesBlockImageInput" + "2" + "-" + perform
			imageInput2.setAttribute("id", imageInput2ID)

			var imageInput3ID = "threeImagesBlockImageInput" + "3" + "-" + perform
			imageInput3.setAttribute("id", imageInput3ID)

			var imageInputLabel1 = image1.querySelector(".three-images-block-image-input-label")
			var imageInputLabel1Name = "threeImagesBlockImageInput" + "1" + "-" + perform
			imageInputLabel1.setAttribute("for", imageInputLabel1Name)

			var imageInputLabel2 = image2.querySelector(".three-images-block-image-input-label")
			var imageInputLabel2Name = "threeImagesBlockImageInput" + "2" + "-" + perform
			imageInputLabel2.setAttribute("for", imageInputLabel2Name)

			var imageInputLabel3 = image3.querySelector(".three-images-block-image-input-label")
			var imageInputLabel3Name = "threeImagesBlockImageInput" + "3" + "-" + perform
			imageInputLabel3.setAttribute("for", imageInputLabel3Name)
		}
		else if (blocksContent[i].className.includes("one-image-block")) {
			var image = blocksInside[i].querySelector(".one-image-block-content").querySelector(".large-image");
			var imageInput = image.querySelector(".one-image-block-image");
			var imageDescription = image.querySelector(".one-image-block-image-description");
	
			var imageInputName = imageInput.name;
			var imageInputName2 = imageInputName;
			var imageInputName3 = imageInputName;
	
			imageInputName2 = imageInputName2.slice(-1);
			imageInputName3 = imageInputName3.slice(-2);
	
			if (!isNaN(imageInputName2)) {
				imageInputName = imageInputName.slice(0,-1);
			}
			else if (!isNaN(imageInputName3)) {
				imageInputName = imageInputName.slice(0,-2);
			}
	
			imageInputName = imageInputName + perform;
			imageInput.name = imageInputName;
	
			var imageDescriptionName = imageDescription.name;
			var imageDescriptionName2 = imageDescriptionName;
			var imageDescriptionName3 = imageDescriptionName;
	
			imageDescriptionName2 = imageDescriptionName2.slice(-1);
			imageDescriptionName3 = imageDescriptionName3.slice(-2);
	
			if (!isNaN(imageDescriptionName2)) {
				imageDescriptionName = imageDescriptionName.slice(0,-1);
			}
			else if (!isNaN(imageDescriptionName3)) {
				imageDescriptionName = imageDescriptionName.slice(0,-2);
			}
	
			imageDescriptionName = imageDescriptionName + perform;
			imageDescription.name = imageDescriptionName;
		}
	}
}

function change(blocksInside, perform, i)
{
	if (blocksInside[i].className.includes("start-block")) {
		var title = blocksInside[i].querySelector(".start-block-content").querySelector(".start-block-title");
		var introduction = blocksInside[i].querySelector(".start-block-content").querySelector(".start-block-introduction");

		var image = blocksInside[i].querySelector(".start-block-content").querySelector(".start-block-background-image-input");
	
		var titleName = title.name;
		var titleName2 = titleName;
		var titleName3 = titleName;

		titleName2 = titleName2.slice(-1);
		titleName3 = titleName3.slice(-2);

		if (!isNaN(textName2)) {
			titleName = titleName.slice(0,-1);
		}
		else if (!isNaN(textName3)) {
			titleName = titleName.slice(0,-2);
		}

		titleName = titleName + perform;
		title.name = titleName;
	
		var introductionName = introduction.name;
		var introductionName2 = introductionName;
		var introductionName3 = introductionName;

		introductionName2 = introductionName2.slice(-1);
		introductionName3 = introductionName3.slice(-2);

		if (!isNaN(introductionName2)) {
			introductionName = introductionName.slice(0,-1);
		}
		else if (!isNaN(introductionName3)) {
			introductionName = introductionName.slice(0,-2);
		}

		introductionName = introductionName + perform;
		introduction.name = introductionName;

		var imageName = image.name;
		var imageName2 = imageName;
		var imageName3 = imageName;

		imageName2 = imageName2.slice(-1);
		imageName3 = imageName3.slice(-2);

		if (!isNaN(imageName2)) {
			imageName = imageName.slice(0,-1);
		}
		else if (!isNaN(imageName3)) {
			imageName = imageName.slice(0,-2);
		}

		imageName = imageName + perform;
		image.name = imageName;
	}
	else if (blocksInside[i].className.includes("text-block")) {
		var text = blocksInside[i].querySelector(".text-block-content").querySelector(".text-block-text");

		var textName = text.name;
		var textName2 = textName;
		var textName3 = textName;

		textName2 = textName2.slice(-1);
		textName3 = textName3.slice(-2);

		if (!isNaN(textName2)) {
			textName = textName.slice(0,-1);
		}
		else if (!isNaN(textName3)) {
			textName = textName.slice(0,-2);
		}

		textName = textName + perform;
		text.name = textName;
	}
	else if (blocksInside[i].className.includes("text-with-image-block")) {
		var text = blocksInside[i].querySelector(".text-with-image-block-content").querySelector(".text-with-image-block-text");
		
		var textName = text.name;
		var textName2 = textName;
		var textName3 = textName;

		textName2 = textName2.slice(-1);
		textName3 = textName3.slice(-2);

		if (!isNaN(textName2)) {
			textName = textName.slice(0,-1);
		}
		else if (!isNaN(textName3)) {
			textName = textName.slice(0,-2);
		}

		textName = textName + perform;
		text.name = textName;

		var image = blocksInside[i].querySelector(".text-with-image-block-content").querySelector(".image");
		var imageInput = image.querySelector(".text-with-image-image-input");
		var imageDescription = image.querySelector(".text-with-image-image-description");

		var imageInputName = imageInput.name;
		var imageInputName2 = imageInputName;
		var imageInputName3 = imageInputName;

		imageInputName2 = imageInputName2.slice(-1);
		imageInputName3 = imageInputName3.slice(-2);

		if (!isNaN(imageInputName2)) {
			imageInputName = imageInputName.slice(0,-1);
		}
		else if (!isNaN(imageInputName3)) {
			imageInputName = imageInputName.slice(0,-2);
		}

		imageInputName = imageInputName + perform;
		imageInput.name = imageInputName;

		var imageDescriptionName = imageDescription.name;
		var imageDescriptionName2 = imageDescriptionName;
		var imageDescriptionName3 = imageDescriptionName;

		imageDescriptionName2 = imageDescriptionName2.slice(-1);
		imageDescriptionName3 = imageDescriptionName3.slice(-2);

		if (!isNaN(imageDescriptionName2)) {
			imageDescriptionName = imageDescriptionName.slice(0,-1);
		}
		else if (!isNaN(imageDescriptionName3)) {
			imageDescriptionName = imageDescriptionName.slice(0,-2);
		}

		imageDescriptionName = imageDescriptionName + perform;
		imageDescription.name = imageDescriptionName;
	}
	else if (blocksInside[i].className.includes("three-images-block")) {
		var image1 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image1");
		var image2 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image2");
		var image3 = blocksInside[i].querySelector(".three-images-block-content").querySelector(".short-image3");

		var imageInput1 = image1.querySelector(".three-images-block-image1-input");
		var imageInput2 = image2.querySelector(".three-images-block-image2-input");
		var imageInput3 = image3.querySelector(".three-images-block-image3-input");

		var imageDescription1 = image1.querySelector(".three-images-block-image1-description");
		var imageDescription2 = image2.querySelector(".three-images-block-image2-description");
		var imageDescription3 = image3.querySelector(".three-images-block-image3-description");

		var imageInput1Name = imageInput1.name;
		var imageInput1Name2 = imageInput1Name;
		var imageInput1Name3 = imageInput1Name;

		imageInput1Name2 = imageInput1Name2.slice(-1);
		imageInput1Name3 = imageInput1Name3.slice(-2);

		if (!isNaN(imageInput1Name2)) {
			imageInput1Name = imageInput1Name.slice(0,-1);
		}
		else if (!isNaN(imageInput1Name3)) {
			imageInput1Name = imageInput1Name.slice(0,-2);
		}

		var imageInput2Name = imageInput2.name;
		var imageInput2Name2 = imageInput2Name;
		var imageInput2Name3 = imageInput2Name;

		imageInput2Name2 = imageInput2Name2.slice(-1);
		imageInput2Name3 = imageInput2Name3.slice(-2);

		if (!isNaN(imageInput2Name2)) {
			imageInput2Name = imageInput2Name.slice(0,-1);
		}
		else if (!isNaN(imageInput2Name3)) {
			imageInput2Name = imageInput2Name.slice(0,-2);
		}

		var imageInput3Name = imageInput3.name;
		var imageInput3Name2 = imageInput3Name;
		var imageInput3Name3 = imageInput3Name;

		imageInput3Name2 = imageInput3Name2.slice(-1);
		imageInput3Name3 = imageInput3Name3.slice(-2);

		if (!isNaN(imageInput3Name2)) {
			imageInput3Name = imageInput3Name.slice(0,-1);
		}
		else if (!isNaN(imageInput3Name3)) {
			imageInput3Name = imageInput3Name.slice(0,-2);
		}

		imageInput1Name = imageInput1Name + perform;
		imageInput1.name = imageInput1Name;

		imageInput2Name = imageInput2Name + perform;
		imageInput2.name = imageInput2Name;

		imageInput3Name = imageInput3Name + perform;
		imageInput3.name = imageInput3Name;

		var imageDescription1Name = imageDescription1.name;
		var imageDescription1Name2 = imageDescription1Name;
		var imageDescription1Name3 = imageDescription1Name;

		imageDescription1Name2 = imageDescription1Name2.slice(-1);
		imageDescription1Name3 = imageDescription1Name3.slice(-2);

		if (!isNaN(imageDescription1Name2)) {
			imageDescription1Name = imageDescription1Name.slice(0,-1);
		}
		else if (!isNaN(imageDescription1Name3)) {
			imageDescription1Name = imageDescription1Name.slice(0,-2);
		}

		var imageDescription2Name = imageDescription2.name;
		var imageDescription2Name2 = imageDescription2Name;
		var imageDescription2Name3 = imageDescription2Name;

		imageDescription2Name2 = imageDescription2Name2.slice(-1);
		imageDescription2Name3 = imageDescription2Name3.slice(-2);

		if (!isNaN(imageDescription2Name2)) {
			imageDescription2Name = imageDescription2Name.slice(0,-1);
		}
		else if (!isNaN(imageDescription2Name3)) {
			imageDescription2Name = imageDescription2Name.slice(0,-2);
		}

		var imageDescription3Name = imageDescription3.name;
		var imageDescription3Name2 = imageDescription3Name;
		var imageDescription3Name3 = imageDescription3Name;

		imageDescription3Name2 = imageDescription3Name2.slice(-1);
		imageDescription3Name3 = imageDescription3Name3.slice(-2);

		if (!isNaN(imageDescription3Name2)) {
			imageDescription3Name = imageDescription3Name.slice(0,-1);
		}
		else if (!isNaN(imageDescription3Name3)) {
			imageDescription3Name = imageDescription3Name.slice(0,-2);
		}

		imageDescription1Name = imageDescription1Name + perform;
		imageDescription1.name = imageDescription1Name;

		imageDescription2Name = imageDescription2Name + perform;
		imageDescription2.name = imageDescription2Name

		imageDescription3Name = imageDescription3Name + perform;
		imageDescription3.name = imageDescription3Name

		var imageInput1ID = "threeImagesBlockImageInput" + "1" + "-" + perform
		imageInput1.setAttribute("id", imageInput1ID)
			
		var imageInput2ID = "threeImagesBlockImageInput" + "2" + "-" + perform
		imageInput2.setAttribute("id", imageInput2ID)

		var imageInput3ID = "threeImagesBlockImageInput" + "3" + "-" + perform
		imageInput3.setAttribute("id", imageInput3ID)

		var imageInputLabel1 = image1.querySelector(".three-images-block-image-input-label")
		var imageInputLabel1Name = "threeImagesBlockImageInput" + "1" + "-" + perform
		imageInputLabel1.setAttribute("for", imageInputLabel1Name)

		var imageInputLabel2 = image2.querySelector(".three-images-block-image-input-label")
		var imageInputLabel2Name = "threeImagesBlockImageInput" + "2" + "-" + perform
		imageInputLabel2.setAttribute("for", imageInputLabel2Name)

		var imageInputLabel3 = image3.querySelector(".three-images-block-image-input-label")
		var imageInputLabel3Name = "threeImagesBlockImageInput" + "3" + "-" + perform
		imageInputLabel3.setAttribute("for", imageInputLabel3Name)
	}
	else if (blocksInside[i].className.includes("one-image-block")) {
		var image = blocksInside[i].querySelector(".one-image-block-content").querySelector(".large-image");
		var imageInput = image.querySelector(".one-image-block-image");
		var imageDescription = image.querySelector(".one-image-block-image-description");

		var imageInputName = imageInput.name;
		var imageInputName2 = imageInputName;
		var imageInputName3 = imageInputName;

		imageInputName2 = imageInputName2.slice(-1);
		imageInputName3 = imageInputName3.slice(-2);

		if (!isNaN(imageInputName2)) {
			imageInputName = imageInputName.slice(0,-1);
		}
		else if (!isNaN(imageInputName3)) {
			imageInputName = imageInputName.slice(0,-2);
		}

		imageInputName = imageInputName + perform;
		imageInput.name = imageInputName;

		var imageDescriptionName = imageDescription.name;
		var imageDescriptionName2 = imageDescriptionName;
		var imageDescriptionName3 = imageDescriptionName;

		imageDescriptionName2 = imageDescriptionName2.slice(-1);
		imageDescriptionName3 = imageDescriptionName3.slice(-2);

		if (!isNaN(imageDescriptionName2)) {
			imageDescriptionName = imageDescriptionName.slice(0,-1);
		}
		else if (!isNaN(imageDescriptionName3)) {
			imageDescriptionName = imageDescriptionName.slice(0,-2);
		}

		imageDescriptionName = imageDescriptionName + perform;
		imageDescription.name = imageDescriptionName;
	}
}

var checkOrder = function(event) {
	var blocks = document.getElementsByClassName("blocks");
	var blocksInside = blocks[0].children;
	var maxRows = blocksInside.length;

	var blocksInfo = Object.create(null);

	for (var i = 0; i < maxRows; i++) {
		var inputOrder = blocksInside[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		
		var inputOrder2 = null;
		var inputOrder3 = null;

		if (i > 0) {
			inputOrder2 = blocksInside[i-1].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		}
		else if (i < maxRows) {
			inputOrder3 = blocksInside[i+1].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		}

		if (inputOrder2 != null && parseInt(inputOrder.value) == parseInt(inputOrder2.value)) {
			var perform = parseInt(inputOrder2.value) + 1;
			inputOrder2.value = perform;
			inputOrder2.setAttribute("value", perform);

			var name = inputOrder2.name;
			var name2 = name;
			var name3 = name;

			name2 = name2.slice(-1);
			name3 = name3.slice(-2);

			if (!isNaN(name2)) {
				name = name.slice(0,-1);
			}
			else if (!isNaN(name3)) {
				name = name.slice(0,-2);
			}

			name = name + perform;
			inputOrder2.name = name;

			change(blocksInside, perform, (i-1));
		}
		else if (inputOrder3 != null && parseInt(inputOrder.value) == parseInt(inputOrder3.value)) {
			var perform = parseInt(inputOrder3.value) - 1;
			inputOrder3.value = perform;
			inputOrder3.setAttribute("value", perform);
			
			console.log(perform);

			var name = inputOrder3.name;
			var name2 = name;
			var name3 = name;

			name2 = name2.slice(-1);
			name3 = name3.slice(-2);

			if (!isNaN(name2)) {
				name = name.slice(0,-1);
			}
			else if (!isNaN(name3)) {
				name = name.slice(0,-2);
			}

			name = name + perform;
			inputOrder3.name = name;

			change(blocksInside, perform, (i+1));
		}

		inputOrder.setAttribute("value", inputOrder.value);

		change(blocksInside, inputOrder.value, i);
	}

	for (var i = 0; i < maxRows; i++) {
		var inputOrder = blocksInside[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");

		blocksInfo[parseInt(inputOrder.getAttribute("value"))] = blocksInside[i].outerHTML;
	}

	var keys = Object.keys(blocksInfo);

	blocks[0].innerHTML = "";

	for (var i = 0; i < keys.length; i++) {
		var key = keys[i];
		var value = blocksInfo[key];

		blocks[0].innerHTML = blocks[0].innerHTML + value;
	}

	/*
	for (var i = 0; i < maxRows; i++) {
		var inputOrder = blocksInside[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		
		console.log(inputOrder.getAttribute("value"));
		blocksInfo[parseInt(inputOrder.getAttribute("value"))] = blocksInside[i].outerHTML;
	}
	
	var keys = Object.keys(blocksInfo);
	
	
	blocks[0].innerHTML = "";

	for (var i = 0; i < keys.length; i++) {
		var key = keys[i];
		var value = blocksInfo[key];

		blocks[0].innerHTML = blocks[0].innerHTML + value;
	}*/

	/*
	for (var i = 0; i < keys.length; i++) {
		var inputOrder = blocksInside[i].querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");

		inputOrder.value = (i+1);
	}*/
}

var dropdown = function(event) {
	this.parentNode.querySelector(".block-type-dropdown").classList.toggle("show");
}

var check = function(event, max) {
	if (event.target.value > max) {
		event.target.value = max;
	}
}

var chooseType = function(event, type) {
	if (type == 1) {
		var blocks = this.parentNode.parentNode.parentNode.parentNode;

		var blocks = document.getElementById("blocks");
		var startBlock = document.getElementsByClassName("start-block")
		if (startBlock.length == 0) {
			var order = this.parentNode.parentNode.parentNode.parentNode.querySelector(".block-order").querySelector(".input-order")
			var block = this.parentNode.parentNode.parentNode.parentNode.parentNode;

			var orderValue = order.value;
			var orderName = "start-block-order"+orderValue;

			block.classList.remove(block.className)
			block.classList.add("start-block");

			block.innerHTML = "";
			block.innerHTML = '<div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="start-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="start-block-content"><img class="start-block-background-image" id="startBlockBackgroundImage" src="#"><input class="start-block-background-image-input" id="startBlockBackgroundImageInput" name="start-block-image" type="file" onchange="loadFile.call(this, event, \'start-block-background-image\')" required><label class="start-block-background-image-input-label" for="startBlockBackgroundImageInput">Загрузить изображение</label><input class="start-block-title" name="start-block-title" type="text" required maxlength="220" placeholder="Заголовок"><textarea class="start-block-introduction" name="start-block-introduction" required maxlength="200" placeholder="Краткое предисловие"></textarea></div>';

			var orderInput = block.querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
			orderInput.setAttribute("value", orderValue)
			orderInput.value = orderValue;
			orderInput.name = orderName;

			var title = block.querySelector(".start-block-content").querySelector(".start-block-title");
			var introduction = block.querySelector(".start-block-content").querySelector(".start-block-introduction");

			var image = block.querySelector(".start-block-content").querySelector(".start-block-background-image-input");
			
			title.name = title.name + orderValue;
			introduction.name = introduction.name + orderValue;

			image.name = image.name + orderValue;
		}
		else {
			
		}
	}
	if (type == 2) {

		var order = this.parentNode.parentNode.parentNode.parentNode.querySelector(".block-order").querySelector(".input-order")
		var block = this.parentNode.parentNode.parentNode.parentNode.parentNode;

		var orderValue = order.value;
		var orderName = "text-block-order"+orderValue;
		
		block.classList.remove(block.className)
		block.classList.add("text-block");

		block.innerHTML = "";
		block.innerHTML = '<div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="text-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="text-block-content"><textarea class="text-block-text" name="text-block-text" required maxlength="2500" placeholder="..."></textarea></div>';

		var orderInput = block.querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		orderInput.setAttribute("value", orderValue)
		orderInput.value = orderValue;
		orderInput.name = orderName;
		
		var text = block.querySelector(".text-block-content").querySelector(".text-block-text");
		text.name = "text-block-text" + orderValue;
	}
	if (type == 3) {
		var order = this.parentNode.parentNode.parentNode.parentNode.querySelector(".block-order").querySelector(".input-order")
		var block = this.parentNode.parentNode.parentNode.parentNode.parentNode;

		var orderValue = order.value;
		var orderName = "text-with-image-block-order"+orderValue;
		
		block.classList.remove(block.className)
		block.classList.add("text-with-image-block");

		block.innerHTML = "";
		block.innerHTML = '<div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="text-with-image-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="text-with-image-block-content"><textarea class="text-with-image-block-text" name="text-with-image-block-text" required maxlength="2000" placeholder="..."></textarea><div class="image"><img class="text-with-image-block-image" src="#"><input class="text-with-image-image-input" id="textWithImageBlockImageInput" name="text-with-image-block-image" type="file" required accept="image/png, image/jpeg" onchange="loadFile.call(this, event, \'text-with-image-block-image\')"><label class="text-with-image-image-input-label" for="textWithImageBlockImageInput">Загрузить</label><input class="text-with-image-image-description" name="text-with-image-block-image-description" type="text" required placeholder="Описание"></div></div>';

		var orderInput = block.querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		orderInput.setAttribute("value", orderValue)
		orderInput.value = orderValue;
		orderInput.name = orderName;

		var text = block.querySelector(".text-with-image-block-content").querySelector(".text-with-image-block-text");
		text.name = "text-with-image-block-text" + orderValue;

		var image = block.querySelector(".text-with-image-block-content").querySelector(".image");
		var imageInput = image.querySelector(".text-with-image-image-input");
		var imageDescription = image.querySelector(".text-with-image-image-description");

		imageInput.name = imageInput.name + orderValue;
		imageDescription.name = imageDescription.name + orderValue;

		var image = block.querySelector(".text-with-image-block-content").querySelector(".image");

		var imageInput1 = image1.querySelector(".three-images-block-image1-input");
		var imageInput2 = image2.querySelector(".three-images-block-image2-input");
		var imageInput3 = image3.querySelector(".three-images-block-image3-input");

		var imageDescription1 = image1.querySelector(".three-images-block-image1-description");
		var imageDescription2 = image2.querySelector(".three-images-block-image2-description");
		var imageDescription3 = image3.querySelector(".three-images-block-image3-description");

		imageInput1.name = imageInput1.name + "-" + orderValue;
		imageInput2.name = imageInput2.name + "-" + orderValue;
		imageInput3.name = imageInput3.name + "-" + orderValue;

		var imageInput1ID = "threeImagesBlockImageInput" + "1" + "-" + orderValue
		imageInput1.setAttribute("id", imageInput1ID)
			
		var imageInput2ID = "threeImagesBlockImageInput" + "2" + "-" + orderValue
		imageInput2.setAttribute("id", imageInput2ID)

		var imageInput3ID = "threeImagesBlockImageInput" + "3" + "-" + orderValue
		imageInput3.setAttribute("id", imageInput3ID)

		imageDescription1.name = imageDescription1.name + orderValue;
		imageDescription2.name = imageDescription2.name + orderValue;
		imageDescription3.name = imageDescription3.name + orderValue;

		var imageInputLabel1 = image1.querySelector(".three-images-block-image-input-label")
		var imageInputLabel1Name = "threeImagesBlockImageInput" + "1" + "-" + orderValue
		imageInputLabel1.setAttribute("for", imageInputLabel1Name)

		var imageInputLabel2 = image2.querySelector(".three-images-block-image-input-label")
		var imageInputLabel2Name = "threeImagesBlockImageInput" + "2" + "-" + orderValue
		imageInputLabel2.setAttribute("for", imageInputLabel2Name)

		var imageInputLabel3 = image3.querySelector(".three-images-block-image-input-label")
		var imageInputLabel3Name = "threeImagesBlockImageInput" + "3" + "-" + orderValue
		imageInputLabel3.setAttribute("for", imageInputLabel3Name)
	}
	if (type == 4) {
		var order = this.parentNode.parentNode.parentNode.parentNode.querySelector(".block-order").querySelector(".input-order")
		var block = this.parentNode.parentNode.parentNode.parentNode.parentNode;

		var orderValue = order.value;
		var orderName = "three-images-block-order"+orderValue;
		
		block.classList.remove(block.className)
		block.classList.add("three-images-block");

		block.innerHTML = "";
		block.innerHTML = '<div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="three-images-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="three-images-block-content"><div class="short-image1"><img class="three-images-block-image1" src="#"><input class="three-images-block-image1-input" id="threeImagesBlockImageInput1" name="three-images-block-image1" type="file" required accept="image/png, image/jpeg" onchange="loadFile.call(this, event, \'three-images-block-image1\')"><label class="three-images-block-image-input-label" for="threeImagesBlockImageInput1">Загрузить</label><input class="three-images-block-image1-description" name="three-images-block-image1-description" type="text" required placeholder="Описание"></div><div class="short-image2"><img class="three-images-block-image2" src="#"><input class="three-images-block-image2-input" id="threeImagesBlockImageInput2" name="three-images-block-image2" type="file" required accept="image/png, image/jpeg" onchange="loadFile.call(this, event, \'three-images-block-image2\')"><label class="three-images-block-image-input-label" for="threeImagesBlockImageInput2">Загрузить</label><input class="three-images-block-image2-description" name="three-images-block-image2-description" type="text" required placeholder="Описание"></div><div class="short-image3"><img class="three-images-block-image3" src="#"><input class="three-images-block-image3-input" id="threeImagesBlockImageInput3" name="three-images-block-image3" type="file" required accept="image/png, image/jpeg" onchange="loadFile.call(this, event, \'three-images-block-image3\')"><label class="three-images-block-image-input-label" for="threeImagesBlockImageInput3">Загрузить</label><input class="three-images-block-image3-description" name="three-images-block-image3-description" type="text" required placeholder="Описание"></div></div>';

		var orderInput = block.querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		orderInput.setAttribute("value", orderValue)
		orderInput.value = orderValue;
		orderInput.name = orderName;

		var image1 = block.querySelector(".three-images-block-content").querySelector(".short-image1");
		var image2 = block.querySelector(".three-images-block-content").querySelector(".short-image2");
		var image3 = block.querySelector(".three-images-block-content").querySelector(".short-image3");

		var imageInput1 = image1.querySelector(".three-images-block-image1-input");
		var imageInput2 = image2.querySelector(".three-images-block-image2-input");
		var imageInput3 = image3.querySelector(".three-images-block-image3-input");

		var imageDescription1 = image1.querySelector(".three-images-block-image1-description");
		var imageDescription2 = image2.querySelector(".three-images-block-image2-description");
		var imageDescription3 = image3.querySelector(".three-images-block-image3-description");

		imageInput1.name = imageInput1.name + "-" + orderValue;
		imageInput2.name = imageInput2.name + "-" + orderValue;
		imageInput3.name = imageInput3.name + "-" + orderValue;

		var imageInput1ID = "threeImagesBlockImageInput" + "1" + "-" + orderValue
		imageInput1.setAttribute("id", imageInput1ID)
			
		var imageInput2ID = "threeImagesBlockImageInput" + "2" + "-" + orderValue
		imageInput2.setAttribute("id", imageInput2ID)

		var imageInput3ID = "threeImagesBlockImageInput" + "3" + "-" + orderValue
		imageInput3.setAttribute("id", imageInput3ID)

		imageDescription1.name = imageDescription1.name + orderValue;
		imageDescription2.name = imageDescription2.name + orderValue;
		imageDescription3.name = imageDescription3.name + orderValue;

		var imageInputLabel1 = image1.querySelector(".three-images-block-image-input-label")
		var imageInputLabel1Name = "threeImagesBlockImageInput" + "1" + "-" + orderValue
		imageInputLabel1.setAttribute("for", imageInputLabel1Name)

		var imageInputLabel2 = image2.querySelector(".three-images-block-image-input-label")
		var imageInputLabel2Name = "threeImagesBlockImageInput" + "2" + "-" + orderValue
		imageInputLabel2.setAttribute("for", imageInputLabel2Name)

		var imageInputLabel3 = image3.querySelector(".three-images-block-image-input-label")
		var imageInputLabel3Name = "threeImagesBlockImageInput" + "3" + "-" + orderValue
		imageInputLabel3.setAttribute("for", imageInputLabel3Name)
	}if (type == 5) {
		var order = this.parentNode.parentNode.parentNode.parentNode.querySelector(".block-order").querySelector(".input-order")
		var block = this.parentNode.parentNode.parentNode.parentNode.parentNode;

		var orderValue = order.value;
		var orderName = "one-image-block"+orderValue;
		
		block.classList.remove(block.className)
		block.classList.add("one-image-block");

		block.innerHTML = "";
		block.innerHTML = '<div class="block-upper"><div class="block-type"><p>Тип:</p><div class="dropdown"><button type="button" class="block-type-dropdown-button" onclick="dropdown.call(this, event)">Выбрать</button><div class="block-type-dropdown" id="BlockTypeDropdown"><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 1)">1</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 2)">2</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 3)">3</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 4)">4</button><button type="button" class="block-type-dropdown-element" onclick="chooseType.call(this, event, 5)">5</button></div></div></div><div class="block-order"><p>Порядок:</p><input class="input-order" name="one-image-block-order" type="number" onchange="checkOrder.call(this, event)" required max="5"></div></div><div class="one-image-block-content"><div class="large-image"><img class="one-image-block-image" src="#"><input class="one-image-block-image-input" id="oneImageBlockImageInput" name="one-image-block-image" type="file" required onchange="loadFile.call(this, event, \'one-image-block-image\')"><label class="one-image-block-image-input-label" for="oneImageBlockImageInput">Загрузить</label><input class="one-image-block-image-description" name="one-image-block-image-description" type="text" required max_length="320" placeholder="Описание"></div></div></div>';

		var orderInput = block.querySelector(".block-upper").querySelector(".block-order").querySelector(".input-order");
		orderInput.setAttribute("value", orderValue)
		orderInput.value = orderValue;
		orderInput.name = orderName;

		var image = block.querySelector(".one-image-block-content").querySelector(".large-image");
		var imageInput = image.querySelector(".one-image-block-image-input");
		var imageDescription = image.querySelector(".one-image-block-image-description");

		imageInput.name = imageInput.name + orderValue;
		imageDescription.name = imageDescription.name + orderValue;
	}
}

var cancel = function(event, url) {
	var result = confirm("Вы уверены что хотите выйти?")
	if (result) {
		window.location.replace(url)
	}
}