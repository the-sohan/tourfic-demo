(function ($) {
	"use strict";

    jQuery(document).ready(function($){

        $('[data-fancybox="tour-video"]').fancybox({
            
        });
        
        $('[data-fancybox="tour-gallery"]').fancybox({
            loop: true,
            buttons: [
                "zoom",
                "slideShow",
                "fullScreen",
                "close"
            ],
            hash: false,
        });

        $("a.grouped_elements").fancybox();

    }); 
    // End of jquery ready

}(jQuery));	

