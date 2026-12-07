 // Create 9 subject name + marks inputs
    const subjectsDiv = document.getElementById("subjects");

    for (let i = 1; i <= 9; i++) {
      subjectsDiv.innerHTML += `
        <div class="subject-row">
          <input type="text" id="name${i}" placeholder="Subject ${i}">
          <input type="number" id="mark${i}" placeholder="Marks">
        </div>
      `;
    }

    function getGrade(avg) {
      if (avg >= 90) return "A";
      if (avg >= 80) return "B";
      if (avg >= 70) return "C";
      if (avg >= 60) return "D";
      return "F";
    }

    function getComment(avg) {
      if (avg >= 90) return "Outstanding! You are doing amazing 🌟";
      if (avg >= 80) return "Excellent work! Keep it up 👍";
      if (avg >= 70) return "Good job! Keep improving 💪";
      if (avg >= 60) return "Fair effort! Stay focused 🙂";
      return "Don't give up! You can do better 💡";
    }

    function calculate() {
      let studentName = document.getElementById("name").value;
      let studentId = document.getElementById("id").value;

      if (!studentName || !studentId) {
        alert("Enter student details");
        return;
      }

      let subjects = [];
      let marks = [];

      for (let i = 1; i <= 9; i++) {
        let subName = document.getElementById(`name${i}`).value;
        let mark = Number(document.getElementById(`mark${i}`).value);

        if (!subName || isNaN(mark)) {
          alert("Fill all subject names and marks");
          return;
        }

        subjects.push(subName);
        marks.push(mark);
      }

      let total = marks.reduce((a, b) => a + b, 0);
      let average = total / marks.length;

      let grade = getGrade(average);
      let comment = getComment(average);

      // Build subject list
      let subjectList = "";
      for (let i = 0; i < subjects.length; i++) {
        subjectList += `<p>${subjects[i]}: ${marks[i]}</p>`;
      }

      document.getElementById("result").innerHTML = `
        <h3>Report Card</h3>
        <p><strong>Name:</strong> ${studentName}</p>
        <p><strong>ID:</strong> ${studentId}</p>

        <h4>Subjects</h4>
        ${subjectList}

        <p><strong>Total:</strong> ${total}</p>
        <p><strong>Average:</strong> ${average.toFixed(2)}</p>
        <p><strong>Grade:</strong> ${grade}</p>
        <p><strong>Comment:</strong> ${comment}</p>
      `;
    }