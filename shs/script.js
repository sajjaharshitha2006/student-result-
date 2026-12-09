const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "English",
    "Computer Science",
    "Electronics"
];

// Grade calculation
function getGrade(marks) {

    if (marks >= 91) return "O";
    if (marks >= 81) return "A+";
    if (marks >= 71) return "A";
    if (marks >= 61) return "B";
    if (marks >= 51) return "C";
    if (marks >= 41) return "D";
    if (marks >= 31) return "E";

    return "FAIL";
}

// Calculate examination result
function calculateResult() {

    const studentName =
        document.getElementById("studentName").value.trim();

    // Student name validation: Only letters and spaces
    const namePattern = /^[A-Za-z ]+$/;

    if (!studentName) {
        alert("Please enter student name.");
        return;
    }

    if (!namePattern.test(studentName)) {
        alert("Student name must contain only letters. Numbers and special characters are not allowed.");
        return;
    }

    let totalMarks = 0;
    let hasFailed = false;
    let hasAbsent = false;

    const resultBody =
        document.getElementById("resultBody");

    // Validate all subjects before displaying results
    const results = [];

    const absentValues = [
        "AB",
        "ABSENT",
        "ABCENT",
        "ABSCENT"
    ];

    subjects.forEach((subject, index) => {

        const input = document.getElementById(
            `subject${index + 1}`
        );

        const rawValue = input.value.trim().toUpperCase();

        let marks;
        let grade;
        let status;
        let statusClass;

        if (absentValues.includes(rawValue)) {

            marks = "ABSENT";
            grade = "AB";
            status = "ABSENT";
            statusClass = "absent";

            hasAbsent = true;
            hasFailed = true;

        } else {

            marks = Number(rawValue);

            if (
                rawValue === "" ||
                !Number.isInteger(marks) ||
                marks < 0 ||
                marks > 100
            ) {
                alert(
                    `Enter valid marks or ABSENT for ${subject}.`
                );
                return;
            }

            totalMarks += marks;

            grade = getGrade(marks);

            if (marks < 31) {
                status = "FAIL";
                statusClass = "fail";
                hasFailed = true;
            } else {
                status = "PASS";
                statusClass = "pass";
            }
        }

        results.push({
            subject,
            marks,
            grade,
            status,
            statusClass
        });

    });

    // Display subject results
    resultBody.innerHTML = "";

    results.forEach(item => {

        const row = document.createElement("tr");

        [item.subject, item.marks, item.grade].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className = item.statusClass;

        statusBadge.textContent = item.status;

        statusCell.appendChild(statusBadge);

        row.appendChild(statusCell);

        resultBody.appendChild(row);

    });

    // Display student details
    document.getElementById("displayName").textContent =
        studentName;

    document.getElementById("totalMarks").textContent =
        totalMarks + " / 600";

    // Overall result elements
    const finalResult =
        document.getElementById("finalResult");

    const percentageRow =
        document.getElementById("percentageRow");

    const percentage =
        document.getElementById("percentage");

    const overallGrade =
        document.getElementById("overallGrade");

    const finalResultBox =
        document.getElementById("finalResultBox");

    const resultMessage =
        document.getElementById("resultMessage");

    // Overall PASS / FAIL calculation
    if (hasFailed) {

        finalResult.textContent = "FAIL";

        overallGrade.textContent = "FAIL";

        percentageRow.style.display = "none";

        percentage.textContent = "";

        resultMessage.textContent =
            "One or more subjects not passed. Overall result: FAIL.";

        finalResultBox.classList.remove("is-pass");

        finalResultBox.classList.add("is-fail");

    } else {

        const percentageValue =
            (totalMarks / 600) * 100;

        finalResult.textContent = "PASS";

        overallGrade.textContent =
            getGrade(Math.floor(percentageValue));

        percentage.textContent =
            percentageValue.toFixed(2) + "%";

        percentageRow.style.display = "block";

        resultMessage.textContent =
            "Congratulations! All six subjects passed successfully.";

        finalResultBox.classList.remove("is-fail");

        finalResultBox.classList.add("is-pass");

    }

    // Show examination result
    document.getElementById("resultSection").style.display =
        "block";

    document.getElementById("resultSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
