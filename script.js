let jobs = [
    {
        companyName: "Google",
        position: "Frontend Developer",
        location: "Mountain View, CA",
        type: "Full-time",
        salary: "$120k",
        description: "Work on user interfaces using JS frameworks",
        status: "all"
    },
    {
        companyName: "Microsoft",
        position: "Backend Developer",
        location: "Redmond, WA",
        type: "Full-time",
        salary: "$110k",
        description: "Build scalable APIs and services",
        status: "all"
    },
    {
        companyName: "Tesla",
        position: "QA Engineer",
        location: "Palo Alto, CA",
        type: "Contract",
        salary: "$90k",
        description: "Test and maintain software quality",
        status: "all"
    },
    {
        companyName: "Amazon",
        position: "DevOps Engineer",
        location: "Seattle, WA",
        type: "Full-time",
        salary: "$115k",
        description: "Maintain cloud infrastructure",
        status: "all"
    },
    {
        companyName: "Netflix",
        position: "UI Designer",
        location: "Los Gatos, CA",
        type: "Part-time",
        salary: "$80k",
        description: "Design beautiful user interfaces",
        status: "all"
    },
    {
        companyName: "Facebook",
        position: "Data Scientist",
        location: "Menlo Park, CA",
        type: "Full-time",
        salary: "$130k",
        description: "Analyze user data for insights",
        status: "all"
    },
    {
        companyName: "Apple",
        position: "iOS Developer",
        location: "Cupertino, CA",
        type: "Full-time",
        salary: "$125k",
        description: "Build iOS applications",
        status: "all"
    },
    {
        companyName: "Adobe",
        position: "Graphic Designer",
        location: "San Jose, CA",
        type: "Part-time",
        salary: "$70k",
        description: "Create visual assets for web",
        status: "all"
    },
];

let currentTab = "all";

function renderJobs(tab) {
    const container = document.getElementById("jobs-container");
    container.innerHTML = "";

    let filteredJobs = jobs.filter(job => {
        if(tab === "all") return true;
        return job.status === tab;
    });

    if(filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center p-10 bg-white rounded shadow">
                <i class="fas fa-briefcase fa-3x mb-4"></i>
                <h2 class="text-xl font-bold">No jobs Available</h2>
                <p class="text-gray-500">Check back later for new opportunities!</p>
            </div>
        `;
        return;
    }

    filteredJobs.forEach((job, index) => {
        container.innerHTML += `
            <div class="bg-white p-4 rounded shadow relative">
                <h3 class="font-bold text-lg">${job.companyName}</h3>
                <p><strong>Position:</strong> ${job.position}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Type:</strong> ${job.type}</p>
                <p><strong>Salary:</strong> ${job.salary}</p>
                <p class="text-gray-600">${job.description}</p>
                <div class="flex gap-2 mt-2">
                    <button class="interview-btn px-3 py-1 bg-green-500 text-white rounded" data-index="${index}">Interview</button>
                    <button class="rejected-btn px-3 py-1 bg-red-500 text-white rounded" data-index="${index}">Rejected</button>
                    <button class="delete-btn px-2 py-1 bg-gray-300 text-black rounded ml-auto" data-index="${index}">Delete</button>
                </div>
            </div>
        `;
    });

    updateCounts();
}

function updateCounts() {
    document.getElementById("all-count").innerText = jobs.length;
    document.getElementById("interview-count").innerText = jobs.filter(j => j.status === "Interview").length;
    document.getElementById("rejected-count").innerText = jobs.filter(j => j.status === "Rejected").length;
}

document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.replace("bg-blue-500","bg-gray-200"));
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.replace("text-white","text-gray-800"));
        btn.classList.add("bg-blue-500");
        btn.classList.add("text-white");
        renderJobs(currentTab);
    });
});

document.getElementById("jobs-container").addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if(e.target.classList.contains("interview-btn")) {
        jobs[index].status = "Interview";
    } else if(e.target.classList.contains("rejected-btn")) {
        jobs[index].status = "Rejected";
    } else if(e.target.classList.contains("delete-btn")) {
        jobs.splice(index, 1);
    }
    renderJobs(currentTab);
});

renderJobs("all");