from django.shortcuts import render
from django.urls import reverse

from django.http import HttpResponseRedirect, Http404

from .models import *

def index(request):
	all_articles = Article.objects.all()

	articles = []

	for i in all_articles:
		articles.append(i)

	context = {
		"all_articles": articles
	}
	print(context)
	return render(request, 'articles/index.html', context)

def detail(request, article_id):
	try:
		articleObject = Article.objects.get(id=article_id)
	except:
		raise Http404("Выставка не найдена!")
	
	blocks = Block.objects.filter(article_id=articleObject)

	context = {
		"article": {}
	}
	
	for block_ in blocks:
		startBlocks = StartBlock.objects.filter(block=block_)

		count = 0
		for startBlock in startBlocks:
			count = count + 1
			name = "start-block"+str(block_.order)

			try:
				context["article"][name]["title"] = startBlock.title
				context["article"][name]["introduction"] = startBlock.introduction
				context["article"][name]["image"] = startBlock.image
			except KeyError:
				context["article"][name] = dict()

				context["article"][name]["title"] = startBlock.title
				context["article"][name]["introduction"] = startBlock.introduction
				context["article"][name]["image"] = startBlock.image

		textBlocks = TextBlock.objects.filter(block=block_)

		count = 0
		for textBlock in textBlocks:
			count = count + 1
			name = "text-block"+str(block_.order)

			try:
				context["article"][name]["text"] = textBlock.text
			except KeyError:
				context["article"][name] = dict()
			
				context["article"][name]["text"] = textBlock.text

		textWithImageBlocks = TextWithImageBlock.objects.filter(block=block_)

		count = 0
		for textWithImageBlock in textWithImageBlocks:
			count = count + 1
			name = "text-with-image-block"+str(block_.order)
			
			try:
				context["article"][name]["text"] = textWithImageBlock.text
			except KeyError:
				context["article"][name] = dict()

				context["article"][name]["text"] = textWithImageBlock.text
				context["article"][name]["image"] = textWithImageBlock.image
				context["article"][name]["image_description"] = textWithImageBlock.image_description

		threeImagesBlocks = ThreeImagesBlock.objects.filter(block=block_)

		count = 0
		for threeImagesBlock in threeImagesBlocks:
			print(f"for: {count}")
			count = count + 1
			name = "three-images-block"+str(block_.order)

			try:
				context["article"][name]["image1"] = threeImagesBlock.image1
			except KeyError:
				context["article"][name] = dict()

				context["article"][name]["image1"] = threeImagesBlock.image1
				context["article"][name]["image1_description"] = threeImagesBlock.image1_description
				
				context["article"][name]["image2"] = threeImagesBlock.image2
				context["article"][name]["image2_description"] = threeImagesBlock.image2_description

				context["article"][name]["image3"] = threeImagesBlock.image3
				context["article"][name]["image3_description"] = threeImagesBlock.image3_description

		oneImageBlocks = OneImageBlock.objects.filter(block=block_)

		count = 0
		for oneImageBlock in oneImageBlocks:
			count = count + 1
			name = "one-image-block"+str(block_.order)
			
			try:
				context["article"][name]["image"] = oneImageBlock.image
			except KeyError:
				context["article"][name] = dict()

				context["article"][name]["image"] = oneImageBlock.image
				context["article"][name]["image_description"] = oneImageBlock.image_description

	print(context)

	return render(request, 'articles/detail.html', context)

def create(request):
	rows_number = request.POST.get("rows_number", 1)

	context = {
		"rows_number": rows_number
	}

	return render(request, 'articles/create.html', context)

def publish(request):
	for key,value in request.POST.items():
		print(f"Key: {key}")
		print(f"Value: {value}")
		print("Next iteration ->")

	rows = 1
	title = "Заголовок"
	preview_image = None

	dict_ = {}

	for key,value in request.POST.items():
		if "article" in key:
			if "article-preview-title" in key:
				title = value
			if "article-rows" in key:
				rows = value

		if "start-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "start-block"+str(number)

			try:
				dict_[name][key] = value
			except KeyError:
				dict_[name] = dict()
				dict_[name][key] = value

		if "text-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "text-block"+str(number)

			try:
				dict_[name][key] = value
			except KeyError:
				dict_[name] = dict()
				dict_[name][key] = value

		if "text-with-image-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "text-with-image-block"+str(number)
			
			try:
				dict_[name][key] = value
			except KeyError:
				dict_[name] = dict()
				dict_[name][key] = value

		if "three-images-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "three-images-block"+str(number)

			try:
				dict_[name][key] = value
			except KeyError:
				dict_[name] = dict()
				dict_[name][key] = value

		if "one-image-block" in key:
			newKey1 = key[-1]
			newKey2 = key[-2]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "one-image-block"+str(number)

			try:
				dict_[name][key] = value
			except KeyError:
				dict_[name] = dict()
				dict_[name][key] = value

	print("in files")
	for key,value in request.FILES.items():
		print(f"Key: {key}")
		print(f"Value: {value}")
		print("Next iteration ->")

		if "article" in key:
			if "article-preview-image" in key:
				preview_image = value

		if "start-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "start-block"+str(number)

			dict_[name][key] = value

		if "text-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "text-block"+str(number)

			dict_[name][key] = value

		if "text-with-image-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "text-with-image-block"+str(number)
			
			dict_[name][key] = value

		if "three-images-block" in key:
			length = len(key)
			newKey1 = key[length-1:]
			newKey2 = key[length-2:]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "three-images-block"+str(number)

			dict_[name][key] = value

		if "one-image-block" in key:
			newKey1 = key[-1]
			newKey2 = key[-2]
			
			number = 0

			if newKey1.isdigit():
				number = newKey1
			elif newKey2.isdigit():
				number = newKey2

			name = "one-image-block"+str(number)

			dict_[name][key] = value

	print("saved")

	articleObject = Article.objects.create(article_title=title, article_image=preview_image, article_rows=rows)

	for key,value in dict_.items():
		length = len(key)
		newKey1 = key[length-1:]
		newKey2 = key[length-2:]
			
		number = 0

		if newKey1.isdigit():
			number = newKey1
		elif newKey2.isdigit():
			number = newKey2
		
		blockObject = Block.objects.create(article=articleObject, order=number)

		if "start-block" in key:
			startBlockTitle = ""
			startBlockIntroduction = ""
			startBlockImage = None

			for key2,value2 in value.items():
				if "order" in key2:
					continue

				if "title" in key2:
					startBlockTitle = value2

				if "introduction" in key2:
					startBlockIntroduction = value2

				if "image" in key2:
					startBlockImage = value2
			
			startBlock = StartBlock.objects.create(block=blockObject, title=startBlockTitle, introduction=startBlockIntroduction, image=startBlockImage)
		elif "text-block" in key:
			textBlockText = ""

			for key2,value2 in value.items():
				if "order" in key2:
					continue

				if "text" in key2:
					textBlockText = value2
			
			textBlock = TextBlock.objects.create(block=blockObject, text=textBlockText)
		elif "text-with-image" in key:
			textWithImageBlockText = ""
			textWithImageBlockImage = None
			textWithImageBlockImageDescription = ""

			for key2,value2 in value.items():
				if "order" in key2:
					continue

				if "text-with-image-block-text" in key2:
					textWithImageBlockText = value2

				if "text-with-image-block-image" in key2:
					textWithImageBlockImage = value2

				if "text-with-image-block-image-description" in key2:
					textWithImageBlockImageDescription = value2
			
			textWithImageBlock = TextWithImageBlock.objects.create(block=blockObject, text=textWithImageBlockText, image=textWithImageBlockImage, image_description=textWithImageBlockImageDescription)
		elif "three-images" in key:
			threeImagesBlockImage1 = None
			threeImagesBlockImage2 = None
			threeImagesBlockImage3 = None

			threeImagesBlockImageDescription1 = ""
			threeImagesBlockImageDescription2 = ""
			threeImagesBlockImageDescription3 = ""

			for key2,value2 in value.items():
				if "order" in key2:
					continue

				if "three-images-block-image1" in key2:
					threeImagesBlockImage1 = value2

				if "three-images-block-image2" in key2:
					threeImagesBlockImage2 = value2

				if "three-images-block-image3" in key2:
					threeImagesBlockImage3 = value2

				if "three-images-block-image1-description" in key2:
					threeImagesBlockImageDescription1 = value2

				if "three-images-block-image2-description" in key2:
					threeImagesBlockImageDescription2 = value2

				if "three-images-block-image3-description" in key2:
					threeImagesBlockImageDescription3 = value2

			threeImagesBlock = ThreeImagesBlock.objects.create(block=blockObject, image1=threeImagesBlockImage1, image2=threeImagesBlockImage2, image3=threeImagesBlockImage3, image1_description=threeImagesBlockImageDescription1, image2_description=threeImagesBlockImageDescription2, image3_description=threeImagesBlockImageDescription3)
		elif "one-image" in key:
			oneImageBlockImage = None

			oneImageBlockImageDescription = ""

			for key2,value2 in value.items():
				if "order" in key2:
					continue

				if "one-image-block-image" in key2:
					oneImageBlockImage = value2

				if "one-image-block-image-description" in key2:
					oneImageBlockImageDescription = value2
			
			oneImageBlock = OneImageBlock.objects.create(block=blockObject, image=oneImageBlockImage, image_description=oneImageBlockImageDescription)
			
	return HttpResponseRedirect(reverse('articles:index.html'))