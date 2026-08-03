let button = document.getElementById("searchBtn");

button.addEventListener("click", function () {

    let input = document.getElementById("wordInput");
    let word = input.value;

    if (word === "") {

        document.getElementById("word").textContent = "";
        document.getElementById("partOfSpeech").textContent = "";
        document.getElementById("meaning").textContent = "Please enter a word.";
        document.getElementById("example").textContent = "";
        document.getElementById("synonyms").textContent = "";

        document.body.style.backgroundColor = "#2b6077";

        return;
    }

    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)

        .then(function (response) {

            if (!response.ok) {

                document.body.style.backgroundColor = "blue";

                document.getElementById("word").textContent = "";
                document.getElementById("partOfSpeech").textContent = "";
                document.getElementById("meaning").textContent = "Word not found.";
                document.getElementById("meaning").style.color = "red";
                document.getElementById("example").textContent = "";
                document.getElementById("synonyms").textContent = "";

                return;
            }

            return response.json();

        })

        .then(function (data) {

            if (!data) {
                return;
            }

            console.log(data);

            document.body.style.backgroundColor = "lightblue";

            document.getElementById("word").style.color = "royalblue";
            document.getElementById("meaning").style.color = "black";

            document.getElementById("word").textContent =
                data[0].word;

            document.getElementById("partOfSpeech").textContent =
                data[0].meanings[0].partOfSpeech;

            document.getElementById("meaning").textContent =
                data[0].meanings[0].definitions[0].definition;

            if (data[0].meanings[0].definitions[0].example) {

                document.getElementById("example").textContent =
                    data[0].meanings[0].definitions[0].example;

            } else {

                document.getElementById("example").textContent = "";

            }

            if (data[0].meanings[0].synonyms.length > 0) {

                document.getElementById("synonyms").textContent =
                    "Synonyms: " + data[0].meanings[0].synonyms.join(", ");

            } else {

                document.getElementById("synonyms").textContent = "";

            }

        })

        .catch(function (error) {

            console.log(error);

            document.body.style.backgroundColor = "lightblue";

            document.getElementById("word").textContent = "";
            document.getElementById("partOfSpeech").textContent = "";
            document.getElementById("meaning").textContent = "API request failed.";
            document.getElementById("meaning").style.color = "red";
            document.getElementById("example").textContent = "";
            document.getElementById("synonyms").textContent = "";

        });

});