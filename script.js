let paisSeleccionado = "";

const playlists = {

    argentina:{

        "2000s":"https://open.spotify.com/playlist/24kUlYdMdZTtauKM9a2NUe?si=b8c3e431a91d4069&pt=673f6765f525aac0722df21d56d64cd6",

        "2010s":"https://open.spotify.com/playlist/61NZoL1vKA0S7D40HF4gWY?si=e960041711744da7&pt=10d6b6e13a91998710e46af84683021e",

        "2020s":"https://open.spotify.com/playlist/2J9qtBlJBqS8GoBfKucWQc?si=f5da0e26e7274840&pt=3c9602f93dd6b142119f2ff1c0d35844"

    },

    espana:{

        "2000s":"https://open.spotify.com/playlist/6zEFC6QDPShzBzFsRp4Oam?si=c18330c25eaf43fb&pt=80628000f46431098daa832ca49a0e0a",

        "2010s":"https://open.spotify.com/playlist/3jcnCpTpvqReJG9zEh0rQI?si=884bf1f7c9b84760&pt=e54afb0dc60e3357b309fc4113826120",

        "2020s":"https://open.spotify.com/playlist/1jIEatKF5NIZqkwDpzTq6o?si=3a1cb11e72b9477d&pt=c81c55d1b7f98bf68e657a727a193514"

    }

};

function elegirPais(pais){

    paisSeleccionado = pais;

    document.getElementById("decadas").style.display = "block";

}

function abrirPlaylist(decada){

    window.open(playlists[paisSeleccionado][decada], "_blank");

}