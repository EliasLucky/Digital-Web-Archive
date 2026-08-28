from django.db import models

class Article(models.Model):
	article_title = models.CharField(max_length=100)
	article_image = models.ImageField(upload_to='photos/%Y/%m/%d')
	article_rows = models.IntegerField(default=1)

	pub_date = models.DateTimeField(auto_now_add=True)
	pub_update = models.DateTimeField(auto_now=True)

class Block(models.Model):
	article = models.ForeignKey(Article, on_delete=models.CASCADE)

	order = models.IntegerField()

class StartBlock(models.Model):
	block = models.ForeignKey(Block, on_delete=models.CASCADE)

	title = models.CharField(max_length=100)
	introduction = models.TextField(max_length=500)

	image = models.ImageField(upload_to='photos/%Y/%m/%d')

class TextBlock(models.Model):
	block = models.ForeignKey(Block, on_delete=models.CASCADE)

	text = models.TextField(max_length=1500)

class TextWithImageBlock(models.Model):
	block = models.ForeignKey(Block, on_delete=models.CASCADE)

	text = models.TextField(max_length=800)
	image = models.ImageField(upload_to='photos/%Y/%m/%d')
	image_description = models.CharField(max_length=200)

class ThreeImagesBlock(models.Model):
	block = models.ForeignKey(Block, on_delete=models.CASCADE)

	image1 = models.ImageField(upload_to='photos/%Y/%m/%d')
	image1_description = models.CharField(max_length=200)

	image2 = models.ImageField(upload_to='photos/%Y/%m/%d')
	image2_description = models.CharField(max_length=200)

	image3 = models.ImageField(upload_to='photos/%Y/%m/%d')
	image3_description = models.CharField(max_length=200)

class OneImageBlock(models.Model):
	block = models.ForeignKey(Block, on_delete=models.CASCADE)

	image = models.ImageField(upload_to='photos/%Y/%m/%d')
	image_description = models.CharField(max_length=200)
