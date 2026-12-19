SAMI HINDA BEDDERI
20252119
GRP 1

    Q1 Pourquoi transmettre l'identifiant de la pizza/film dans l'URL plutôt que son nom ?

l'id est unique et ne change pas

    Q2 Quel est le rôle de response.json() après l'appel à fetch() ?

cela nous donne un objet en JS pour que l'on puisse l'utiliser

    Q3 Donnez la valeur que renvoie getPizzaIdFromUrl()/getFilmIdFromUrl() lorsque l'URL est pizza.html?id=3 / film.html?id=3

"3"

    Question 4. Pourquoi cette fonction renvoie-t-elle une chaîne de caractères plutôt qu'un nombre ?

car l'URL est un texte

    Q5 Pourquoi la page de détail effectue-t-elle une nouvelle requête à l'API au lieu de réutiliser directement les données de la page de liste ?

car on perd les données quand on change de page, c'est pour que la page detail recupere ses données

    Q6 Pourquoi est-il utile de tester response.ok après un appel à

car fetch ne voit pas les erreur404, response.ok verifie si la réponse est bonne

    Q7 Que se passe-t-il si l'identifiant est absent et que le programme construit malgré tout une URL d'API ?

on obtient:/api/films/null/ et l'API donne erreur404 rien s'affiche

Questions de synthèse

    Q1. Quel est le rôle de Django REST Framework dans cette application ?

il cree l'API, il transforme les films en JSON et donne une adresse

    Q2. Quel est le rôle de fetch() ?

il recupere les donnees de l'API sur la page

    Q3. Quelle est la différence entre index.html et pizza.html/film.html ?

index.html affiche tous les filmse et film.html en affiche un

    Q4. Pourquoi utiliser deux routes d'API distinctes pour la liste et le détail ?

une route pour tous les films et une pour un seul, la page recupere les donnes dont elle a besoin

    Q5. Quel est le rôle des paramètres d'URL dans la navigation entre les pages ?

c'est pour avoir les info dans les 2 pages

    Q6. Quelle est la différence entre les données JSON renvoyées par l'API et le HTML affiché dans le navigateur ?

celui de l'API c'est pour les donnes et celui du HTML c'est pour afficher la page

    Q7. Pourquoi faut-il distinguer la récupération des données de leur affichage ?

c'est plus simple de separer les deux si on a a manipuler ou pour les bug
