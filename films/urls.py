from django.urls import path
from .views import FilmListApi, FilmDetailApi

urlpatterns = [
    path("films/", FilmListApi.as_view(), name="film-list"),
    path("films/<int:pk>/", FilmDetailApi.as_view(), name="film-detail"),
]
