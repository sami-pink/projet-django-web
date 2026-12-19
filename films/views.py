from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Film
from .serializers import FilmSerializer


class FilmListApi(ListAPIView):
    queryset = Film.objects.all()
    serializer_class = FilmSerializer


class FilmDetailApi(RetrieveAPIView):
    queryset = Film.objects.all()
    serializer_class = FilmSerializer