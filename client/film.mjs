const API_URL = "http://127.0.0.1:8000/api/films/";

function getFilmIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function loadFilm() {
    const id = getFilmIdFromUrl();
    const message = document.getElementById("message");

    if (!id || !/^\d+$/.test(id)) {
        message.textContent = "Identifiant de film invalide.";
        return;
    }

    try {
        const response = await fetch(`${API_URL}${id}/`);

        if (response.status === 404) {
            message.textContent = "Ce film n'existe pas.";
            return;
        }
        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }

        const film = await response.json();

        document.getElementById("film-title").textContent = film.title;
        document.getElementById("film-info").textContent =
            film.director + " · " + film.year;

        const poster = document.getElementById("film-poster");
        poster.src = film.poster_url;
        poster.alt = film.title;

        const genres = document.getElementById("film-genres");
        film.genres.forEach(genre => {
            const item = document.createElement("li");
            item.textContent = genre;
            genres.append(item);
        });
    } catch (error) {
        message.textContent = "Impossible de récupérer les détails du film.";
        console.error(error);
    }
}

loadFilm();