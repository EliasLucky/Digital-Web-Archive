
from django.contrib import admin
from django.urls import path

from . import views

app_name="articles"
urlpatterns = [
    path('', views.index, name='index'),
	path('create/', views.create, name='create'),
	path('create/publish', views.publish, name='publish'),
	path('<int:article_id>/', views.detail, name='detail')
]
