from django.shortcuts import render
from django.urls import reverse

from django.http import HttpResponseRedirect, Http404, HttpResponse

from .models import *

def index(request):
	all_articles = Article.objects.all()

	articles = []

	for i in all_articles:
		articles.append(i)

	context = {
		"all_articles": articles
	}

	return render(request, "articles/index.html", context)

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
				context["article"][name]["imaage"] = startBlock.image
			except KeyError:
				context["article"][name] = dict()

				context["article"][name]["title"] = startBlock.title
				context["article"][name]["introduction"] = startBlock.introduction
				context["article"][name]["image"] = startBlock.image

		textBlocks = TextBlock.objects.filter(block=block_)