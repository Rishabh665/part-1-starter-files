// document.getElementById("work-btn").addEventListener("click", function () {
//   window.scrollTo({
//     top: 1000,
//     behavior: "smooth",
//   });
// });

function smoothScrollTo(target, duration = 1200) {
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY;
  const distance = end - start;
  const startTime = performance.now();

  function animate(time) {
    let progress = Math.min((time - startTime) / duration, 1);
    window.scrollTo(0, start + distance * progress);

    if (progress < 1) requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

document.getElementById("work-btn").onclick = () => {
  const section = document.getElementById("latestWorks");
  smoothScrollTo(section, 1500); // 1500ms = 1.5 seconds
};
