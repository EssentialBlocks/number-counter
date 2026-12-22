"use strict";
// converted to es5 for browser support reasons

window.addEventListener("DOMContentLoaded", function () {
	var counters = document.querySelectorAll(".eb-counter-wrapper  .eb-counter");
	if (!counters) return;

	// function 'textInsideFrontEnd' is for setting the innertext depending on whether separator should be shown and which separator should be shown
	function textInsideFrontEnd(value, isShowSeparator, separator) {
		return isShowSeparator === "true"
			? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
			: value.toString();
	}

	counters.forEach(function (counter) {
		var target = +counter.getAttribute("data-target");
		var duration = +counter.getAttribute("data-duration");
		var startValue = +counter.getAttribute("data-startValue");
		var isShowSeparator = counter.getAttribute("data-isShowSeparator");
		var separator = counter.getAttribute("data-separator");

		var x = startValue < target ? startValue : 0;
		var increaseBy = ((target - x) / duration) * 53;

		function updateCount() {
			x += increaseBy;
			counter.innerText = textInsideFrontEnd(
				Math.floor(x),
				isShowSeparator,
				separator
			);

			if (x < target) {
				setTimeout(function () {
					updateCount();
				}, 53);
			} else {
				counter.innerText = textInsideFrontEnd(
					target,
					isShowSeparator,
					separator
				);
			}
		}

		if (!("IntersectionObserver" in window)) {
			updateCount();
			return;
		}

		// The large top margin also counts elements already scrolled past, such as
		// when the page opens at an anchor or a restored scroll position.
		var observer = new IntersectionObserver(
			function (entries) {
				var isReached = entries.some(function (entry) {
					return entry.isIntersecting;
				});

				if (isReached) {
					observer.disconnect();
					updateCount();
				}
			},
			{ rootMargin: "1000000px 0px 0px 0px" }
		);

		observer.observe(counter);
	});
});
