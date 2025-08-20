// Mock AI screening logic for demonstration
const screeningCriteria = {
    skills: ["javascript", "html", "css", "react", "node", "python", "ai", "ml", "data"],
    minExperience: 1 // years
};

function mockScreenResume(text) {
    let score = 0;
    let foundSkills = [];
    const lowerText = text.toLowerCase();
    screeningCriteria.skills.forEach(skill => {
        if (lowerText.includes(skill)) {
            score += 10;
            foundSkills.push(skill);
        }
    });
    // Simulate experience extraction
    const expMatch = lowerText.match(/(\d+)\s*(years|yrs|year)/);
    let experience = expMatch ? parseInt(expMatch[1]) : 0;
    if (experience >= screeningCriteria.minExperience) {
        score += 20;
    }
    return {
        score,
        foundSkills,
        experience,
        verdict: score >= 30 ? "Shortlisted" : "Not Shortlisted"
    };
}

document.getElementById('resumeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const fileInput = document.getElementById('resumeInput');
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        let text = event.target.result;
        // If PDF, show a placeholder message (real PDF parsing would need a library)
        if (file.type === "application/pdf") {
            text = "[PDF parsing not implemented in demo. Please upload a .txt file for full screening.]";
        }
        const result = mockScreenResume(text);
        showResult(result);
    };
    if (file.type === "application/pdf") {
        reader.readAsArrayBuffer(file); // Just to trigger the placeholder
    } else {
        reader.readAsText(file);
    }
});

function showResult(result) {
    const resultSection = document.getElementById('resultSection');
    const resultDiv = document.getElementById('result');
    resultSection.classList.remove('hidden');
    resultDiv.innerHTML = `
        <strong>Verdict:</strong> ${result.verdict}<br>
        <strong>Score:</strong> ${result.score}<br>
        <strong>Skills Found:</strong> ${result.foundSkills.join(", ") || "None"}<br>
        <strong>Experience:</strong> ${result.experience} year(s)
    `;
}
