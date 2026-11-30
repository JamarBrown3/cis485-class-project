// Products page slider: starts the Red Leaves nivo slider (wide screens),
// runs the small fading slider (narrow screens), and wires up the controls
// under it: Pause/Play, and one button per slide.
// Picking a slide shows it and pauses there, so it stays on what you chose.
// Press Play to start sliding again.
(function () {
  var PAUSE_TIME = 4000; // ms each slide stays up

  var toggle = document.getElementById("slider-toggle");
  var picks = document.querySelectorAll(".slide-pick");
  var smallSlides = document.querySelectorAll(".slider-static img");
  var current = 0;
  var paused = false;

  // Highlight the button for the slide on screen.
  function highlight(index) {
    current = index;
    for (var i = 0; i < picks.length; i++) {
      picks[i].classList.toggle("active", i === index);
    }
  }

  // Small slider: show one slide.
  function showSmall(index) {
    for (var i = 0; i < smallSlides.length; i++) {
      smallSlides[i].classList.toggle("active", i === index);
    }
  }

  // Big slider: the nivo object, once it has loaded.
  function nivo() {
    return $("#slider").data("nivoslider");
  }

  // Big slider: jump to a slide by clicking its own (hidden) dot.
  // If it's in the middle of a fade, try again a moment later.
  function showBig(index) {
    var vars = $("#slider").data("nivo:vars");
    if (!vars) return;
    if (vars.running) {
      setTimeout(function () { showBig(index); }, 150);
      return;
    }
    var dot = $("#slider .nivo-controlNav a").eq(index);
    if (!dot.hasClass("active")) dot.click();
  }

  function setPaused(value) {
    paused = value;
    toggle.textContent = paused ? "▶ Play" : "❚❚ Pause";
    toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    if (nivo()) {
      if (paused) nivo().stop();
      else nivo().start();
    }
  }

  function choose(index) {
    setPaused(true);
    highlight(index);
    showSmall(index);
    showBig(index);
  }

  toggle.addEventListener("click", function () {
    setPaused(!paused);
  });

  for (var i = 0; i < picks.length; i++) {
    picks[i].addEventListener("click", function () {
      choose(Number(this.getAttribute("data-slide")));
    });
  }

  // Small slider moves by itself unless paused.
  setInterval(function () {
    if (paused) return;
    var next = (current + 1) % smallSlides.length;
    showSmall(next);
    // On wide screens nivo moves the highlight itself (afterChange below).
    if ($("#slider-wrapper").css("display") === "none") highlight(next);
  }, PAUSE_TIME);

  // Big slider starts once the images have loaded (Red Leaves setup).
  $(window).load(function () {
    $("#slider").nivoSlider({
      effect: "fade",
      pauseTime: PAUSE_TIME,
      afterChange: function () {
        var index = $("#slider").data("nivo:vars").currentSlide;
        highlight(index);
        showSmall(index);
      },
    });
    if (paused) {
      // Paused or picked before the images finished loading.
      nivo().stop();
      showBig(current);
    }
  });
})();
