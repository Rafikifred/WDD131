document.addEventListener("DOMContentLoaded", () => {
  const topics = [
    { id:"feedback", name:"General Feedback" },
    { id:"feature", name:"Feature Request" },
    { id:"bug", name:"Bug Report" }
  ];
  const select = document.getElementById("topic");
  if (select){
    topics.forEach(t=>{
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.name;
      select.appendChild(opt);
    });
  }

  const y = document.getElementById("year");
  const lm = document.getElementById("lastModified");
  if (y) y.textContent = new Date().getFullYear();
  if (lm) lm.textContent = "Last Modified: " + document.lastModified;
});
