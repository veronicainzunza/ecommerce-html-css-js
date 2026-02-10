// $(document).ready(function () {

//     $("#btn-mujer").click(function (e) {
//         e.preventDefault();

//         // Oculta hombre
//         $("#seccion-hombre").addClass("d-none");

//         // Toggle mujer
//         $("#seccion-mujer").toggleClass("d-none");
//     });

//     $("#btn-hombre").click(function (e) {
//         e.preventDefault();

//         // Oculta mujer
//         $("#seccion-mujer").addClass("d-none");

//         // Toggle hombre
//         $("#seccion-hombre").toggleClass("d-none");
//     });

// });
$(document).ready(function () {

    function mostrarPortadaSiCorresponde() {
        if (
            $("#seccion-mujer").hasClass("d-none") &&
            $("#seccion-hombre").hasClass("d-none")
        ) {
            $("#portada").removeClass("d-none");
        }
    }

    $("#btn-mujer").click(function (e) {
        e.preventDefault();

        $("#portada").addClass("d-none");

        $("#seccion-hombre").addClass("d-none");
        $("#seccion-mujer").toggleClass("d-none");

        mostrarPortadaSiCorresponde();
    });

    $("#btn-hombre").click(function (e) {
        e.preventDefault();

        $("#portada").addClass("d-none");

        $("#seccion-mujer").addClass("d-none");
        $("#seccion-hombre").toggleClass("d-none");

        mostrarPortadaSiCorresponde();
    });

});
