from django.db import models

class Film(models.Model):
    title = models.CharField(max_length=100, unique=True)
    director = models.CharField(max_length=100)
    year = models.IntegerField()
    genres = models.JSONField()
    poster_url = models.URLField()

    def __str__(self):
        return self.title