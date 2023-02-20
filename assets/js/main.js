



function listView() {
    var element1 = document.querySelector(".grid-view");
    element1.classList.remove("active");

    var element2 = document.querySelector(".list-view"); 
    element2.classList.add("active");

    
    var element3 = document.querySelector(".archive_ajax_result");
    element3.classList.remove("tours-grid");
}

function gridView() {
    var element1 = document.querySelector(".list-view");
    element1.classList.remove("active");

    var element2 = document.querySelector(".grid-view");
    element2.classList.add("active");

    var element3 = document.querySelector(".archive_ajax_result");
    element3.classList.add("tours-grid");
}

