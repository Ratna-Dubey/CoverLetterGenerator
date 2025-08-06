document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("coverLetterForm"),
        output = document.getElementById("coverLetterText"),
        darkModeToggle = document.getElementById("toggleDarkMode"),
        body = document.body;

    const name = document.getElementById("name"),
        jobTitle = document.getElementById("jobTitle"),
        company = document.getElementById("company"),
        skills = document.getElementById("skills"),
        experience = document.getElementById("experience"),
        message = document.getElementById("message");

    darkModeToggle.onclick = () => {
        body.classList.toggle("dark-mode");
        body.classList.toggle("light-mode");
    };

    // Save data to localStorage (without HTML tags)
    document.getElementById("saveData").onclick = () => {
        const data = {
            name: name.value.trim(),
            jobTitle: jobTitle.value.trim(),
            company: company.value.trim(),
            skills: skills.value.trim(),
            experience: experience.value.trim(),
            message: message.value.trim()
        };
        localStorage.setItem("coverLetterData", JSON.stringify(data));
        alert("Data saved!");
        console.log("Saved Data:", data);
    };

    // Clear localStorage
    document.getElementById("clearData").onclick = () => {
        localStorage.removeItem("coverLetterData");
        alert("Data cleared!");
        form.reset();
        output.innerHTML = "";
    };

    // Generate cover letter (without tags in localStorage)
    form.onsubmit = e => {
        e.preventDefault();
        output.innerHTML = `
            <strong>Dear Hiring Manager at ${company.value || "[Company Name]"},</strong><br><br>
            I am excited to apply for the <strong>${jobTitle.value || "[Job Title]"}</strong> role at <strong>${company.value || "[Company Name]"}</strong>. 
            My expertise in <strong>${skills.value || "[Your Skills]"}</strong> aligns well with the job requirements.<br><br>
            ${experience.value ? `I have experience in <strong>${experience.value}</strong>.` : ""}  
            ${message.value ? `<br><br>${message.value}` : ""}
            <br><br>Best regards, <br><strong>${name.value || "[Your Name]"}</strong>
        `;
    };
});
