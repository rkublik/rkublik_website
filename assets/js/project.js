$(document).ready(function () {
    var search = window.location.search;

    var search_dict = {};
    search.substring(1).split("&").forEach(function (key_val) {
        const parts = key_val.split("=");
        search_dict[parts[0]] = parts[1];
    });
    $("#contents").html("");

    ['project', 'projet'].forEach(function (proj) {
        if (proj in search_dict) {
            const url = "stories/" + search_dict[proj] + ".html";
            $("#contents").load(url);
        }
    })
    if ($("#contents").html() === "") {
        // window.location.replace("404")
    }
})