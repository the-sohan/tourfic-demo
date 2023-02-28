


//  ====================== Tour Grid/List View ======================
function listView() {
    var element1 = document.querySelector(".grid-view");
    element1.classList.remove("active");

    var element2 = document.querySelector(".list-view"); 
    element2.classList.add("active");

    
    var element3 = document.querySelector(".tf-archive-ajax-result");
    element3.classList.remove("tours-grid");
}

function gridView() {
    var element1 = document.querySelector(".list-view");
    element1.classList.remove("active");

    var element2 = document.querySelector(".grid-view");
    element2.classList.add("active");

    var element3 = document.querySelector(".tf-archive-ajax-result");
    element3.classList.add("tours-grid");
}




//  ====================== Tour Tour Price Tab ======================
function showTourPrice(evt, itemList) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tf-price");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tf-tour-price-tab-li");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(itemList).style.display = "block";
  evt.currentTarget.className += " active";

}

//  ====================== Tour Details Img Tab ======================
function openImgTabContent(evt, itemList) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tf-tour-details-tab-content");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tf-tour-details-img-tab-links");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(itemList).style.display = "block";
  evt.currentTarget.className += " active";
}


//  ====================== Tour Details Travel Itinerary Accordion ======================
  var acc = document.getElementsByClassName("tf-accordion");
  var i;
  
  for (i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
      this.classList.toggle("active");
      var panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      } 
    });
  }

//  ====================== Tour Details FAQ Accordion ======================
var acc = document.getElementsByClassName("tf-faq-accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}
