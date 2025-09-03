// Live Preview
const fields = {
  name: ["nameInput", "previewName"],
  role: ["roleInput", "previewRole"],
  bio: ["bioInput", "previewBio"],
  skills: ["skillsInput", "previewSkills"],
  projects: ["projectsInput", "previewProjects"],
  email: ["emailInput", "previewEmail"]
};

Object.keys(fields).forEach(key => {
  const input = document.getElementById(fields[key][0]);
  const output = document.getElementById(fields[key][1]);
  input.addEventListener("input", () => {
    output.textContent = input.value || (key === "bio" ? "Your bio will appear here." : "---");
  });
});

document.getElementById("infoForm").addEventListener("submit", (e) => {
  alert("✅ Your data has been submitted!");
});
