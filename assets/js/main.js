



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

//  ------------------- Single Tour Details Img Tab --------------------
function openImgTabContent(evt, itemList) {
    // Declare all variables
    var i, tabcontent, tablinks;
  
    // Get all elements with class="tabcontent" and hide them
    tabcontent = document.getElementsByClassName("tf-tour-details-tab-content");
    for (i = 0; i < tabcontent.length; i++) {
      tabcontent[i].style.display = "none";
    }
  
    // Get all elements with class="tablinks" and remove the class "active"
    tablinks = document.getElementsByClassName("tf-tour-details-tab-links");
    for (i = 0; i < tablinks.length; i++) {
      tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
  
    // Show the current tab, and add an "active" class to the button that opened the tab
    document.getElementById(itemList).style.display = "block";
    evt.currentTarget.className += " active";
  }

