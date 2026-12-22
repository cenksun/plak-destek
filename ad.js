// Uygulamanın adı yalnızca burada durur. project.yml içindeki adla aynı olmalı.
const AD = "45lik";
document.querySelectorAll(".ad").forEach((x) => { x.textContent = AD; });
document.title += " | " + AD;
