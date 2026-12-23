/**
 * Internal dependencies
 */
import { runCounter } from "./counter-helpers";

window.addEventListener("DOMContentLoaded", function () {
	var counters = document.querySelectorAll(".eb-counter-wrapper  .eb-counter");
	if (!counters) return;

	counters.forEach(function (counter) {
		function updateCount() {
			runCounter({
				startValue: counter.getAttribute("data-startValue"),
				target: counter.getAttribute("data-target"),
				duration: +counter.getAttribute("data-duration"),
				isShowSeparator:
					counter.getAttribute("data-isShowSeparator") === "true",
				separator: counter.getAttribute("data-separator"),
				onUpdate: function (text) {
					counter.innerText = text;
				},
			});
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
