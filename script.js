// // toggling active tab
// document.getElementById("job-tab-all").classList.add("active");

// document
//   .getElementById("jobs-tab-buttons")
//   .addEventListener("click", function (event) {
//     const button = event.target.closest(".jobs-tab-button");
//     if (button) {
//       document
//         .querySelectorAll(".jobs-tab-button")
//         .forEach((tab) => tab.classList.remove("active"));

//       button.classList.add("active");
//     }
//   });
// // toggling active tab

// job number counting
let jobAll = document
  .getElementById("job-cards-all")
  .querySelectorAll(".job-card").length;

let jobInt = document
  .getElementById("job-cards-int")
  .querySelectorAll(".job-card").length;

let jobRej = document
  .getElementById("job-cards-rej")
  .querySelectorAll(".job-card").length;
// job number counting

// job number display
function updateJobNumber() {
  let jobDisplayAll = document.getElementById("job-display-all");
  let jobDisplayInt = document.getElementById("job-display-int");
  let jobDisplayRej = document.getElementById("job-display-rej");
  let jobNumberCount = document.getElementById("job-number-count");

  jobDisplayAll.textContent = jobAll;
  jobDisplayInt.textContent = jobInt;
  jobDisplayRej.textContent = jobRej;
  jobNumberCount.textContent = `${jobAll + jobInt + jobRej} jobs`;
}

updateJobNumber();
// job number display

// delete button funciton
document
  .getElementById("job-cards-all")
  .querySelectorAll(".job-card")
  .forEach((del) => {
    let deletebtn = del.querySelector(".fa-trash-can");
    deletebtn.addEventListener("click", function () {
      del.remove();
      jobAll--;
      updateJobNumber();
    });
  });
// delete button funciton

// job display per tab
document
  .getElementById("jobs-tab-buttons")
  .addEventListener("click", function (event) {
    let jobDisplayTabButton = event.target.closest(".jobs-tab-button");
    if (!jobDisplayTabButton) return;

    document
      .querySelectorAll(".jobs-tab-button")
      .forEach((btn) => btn.classList.remove("active"));
    jobDisplayTabButton.classList.add("active");

    document.querySelectorAll(".job-cards").forEach((job) => {
      job.classList.add("hidden");

      let targetID = jobDisplayTabButton.dataset.target;
      document.getElementById(targetID).classList.remove("hidden");
    });
  });
//job display per tab
