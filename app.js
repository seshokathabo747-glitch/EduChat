import { db } from "./firebase.js";
import { ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// POST JOB
window.postJob = function () {
  const title = document.getElementById("title").value;
  const location = document.getElementById("location").value;
  const desc = document.getElementById("desc").value;

  if (!title || !location || !desc) {
    alert("Fill all fields!");
    return;
  }

  const jobRef = push(ref(db, "jobs"));

  set(jobRef, {
    title,
    location,
    desc,
    createdAt: Date.now()
  });

  alert("Job posted!");
}

// LOAD FEED
const feed = document.getElementById("feed");

if (feed) {
  const jobsRef = ref(db, "jobs");

  onValue(jobsRef, (snapshot) => {
    feed.innerHTML = "";

    snapshot.forEach((child) => {
      const job = child.val();

      feed.innerHTML += `
        <div class="card">
          <h3>${job.title}</h3>
          <p>${job.location}</p>
          <p>${job.desc}</p>
          <button>Apply</button>
        </div>
      `;
    });
  });
}