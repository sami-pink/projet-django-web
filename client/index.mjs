const API_URL = "http://127.0.0.1:8000/api/films/";
const list = document.getElementById("film-list");

async function loadFilms() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }

        const films = await response.json();

        if (films.length === 0) {
            list.textContent = "Aucun film pour le moment.";
            return;
        }

        films.forEach(film => {
            const column = document.createElement("div");
            column.className = "col-md-4";

            const card = document.createElement("div");
            card.className = "card h-100";

            const image = document.createElement("img");
            image.src = film.poster_url;
            image.alt = film.title;
            image.className = "card-img-top";
            image.style.height = "400px";
            image.style.objectFit = "cover";

            const body = document.createElement("div");
            body.className = "card-body";

            const title = document.createElement("h2");
            title.className = "card-title h5";
            title.textContent = film.title;

            const info = document.createElement("p");
            info.className = "card-text text-muted";
            info.textContent = film.director + " · " + film.year;

            const link = document.createElement("a");
            link.href = `film.html?id=${film.id}`;
            link.className = "btn btn-primary";
            link.textContent = "View Details →";

            body.append(title, info, link);
            card.append(image, body);
            column.append(card);
            list.append(column);
        });
    } catch (error) {
        list.textContent = "Impossible de charger les films.";
        console.error(error);
    }
}

loadFilms();