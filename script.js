let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
displayJobs(jobs);

function addJob() {
    let company = document.getElementById("company").value;
    let role = document.getElementById("role").value;
    let status = document.getElementById("status").value;

    if(company === "" || role === "") {
        alert("Please enter all fields");
        return;
    }

    jobs.push({company, role, status});
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs(jobs);

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
}

function displayJobs(data) {
    let list = document.getElementById("jobList");
    list.innerHTML = "";

    data.forEach((j, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
        ${j.company} - ${j.role} [${j.status}]
        <button onclick="deleteJob(${index})">❌</button>
        `;
        list.appendChild(li);
    });
}

function deleteJob(index) {
    jobs.splice(index,1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs(jobs);
}

function searchJobs() {
    let keyword = document.getElementById("search").value;

    if(keyword === "") {
        displayJobs(jobs);
        return;
    }

    let fuse = new Fuse(jobs, {
        keys: ['company','role','status'],
        threshold: 0.3
    });

    let result = fuse.search(keyword);
    let filtered = result.map(r => r.item);
    displayJobs(filtered);
}
