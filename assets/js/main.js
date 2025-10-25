(function ($) {
	"use strict";

    jQuery(document).ready(function($){

		//===== Sticky Menu-Bar Start
		$(window).on('scroll',function(event) {    
			var scroll = $(window).scrollTop();
				if (scroll < 100) {
					$(".header-bar-area").removeClass("sticky");
				}else{
					$(".header-bar-area").addClass("sticky");
				}
			});
		//===== Sticky Menu-Bar End

		$(".menu_bars").click(function(){
			$(".mainemnu").addClass("active");
		});
		$(".menu_x, .mainemnu li a").click(function(){
			$(".mainemnu").removeClass("active");
		});





		$('.hero-slider').slick({
			slidesToShow: 2,
			slidesToScroll: 1,
			autoplay: false,
			autoplaySpeed: 2000,
			arrows: false,
			dots: true,
			responsive: [
				{
				  breakpoint: 991,
				  settings: {
					slidesToShow: 2,
					slidesToScroll: 1
				  }
				},
				{
				  breakpoint: 480,
				  settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					centerMode: true,
  					centerPadding: '100px',
				  }
				}
			  ]
		  });
					  

		$('.project-slider').slick({
			slidesToShow: 4,
			slidesToScroll: 1,
			autoplay: false,
			autoplaySpeed: 2000,
			arrows: false,
			dots: true,
			responsive: [
				{
				  breakpoint: 991,
				  settings: {
					slidesToShow: 2,
					slidesToScroll: 1
				  }
				},
				{
				  breakpoint: 480,
				  settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				  }
				}
			  ]
		  });
					  


		  // for Skills bar 
		  var skills = {
			figma: 95,
			photoshop: 80,
			illustrator: 65,
			jitter: 90
		  };
		  
		  $.each(skills, function(key, value) {
			var skillbar = $("." + key);
		  
			skillbar.animate(
			  {
				width: value + "%"
			  },
			  3000,
			  function() {
				$(".speech-bubble").fadeIn();
			  }
			);
		  }); 
		// for Skills bar 

		$(".accordion-item").click(function(event){  
			$(this).toggleClass('active').siblings().removeClass('active'); 
		});  

		AOS.init();


	});



    jQuery(window).load(function(){


    });


}(jQuery));	


// ANIMATION

const aboutStep = document.querySelectorAll('.about-step-wrapper')
aboutStep.forEach(wrap => {
	let stepLines = document.querySelectorAll('.step-line')
	let wrapHeight = wrap.clientHeight;
	let partHeight = wrapHeight / stepLines.length 
	let start = partHeight;
	
	
	stepLines.forEach(line => {
	
		let tl = gsap.timeline({
			scrollTrigger: {
				trigger : wrap,
				scrub: .5,
				start: start + " bottom",
				end: "+=" + partHeight,
			}
		})	
	
		if (line.classList.contains('step-line-X')) {
			tl.fromTo(line, {width: "0%"}, {width: "100%"})
		}else{
			tl.fromTo(line, {height: "0%"}, {height: "100%"})
		}
		
	
		start += partHeight * 1.5;
	
	});
});
