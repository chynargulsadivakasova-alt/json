const student = {
  name: "Чынаргул",
  age: 20,
  group: "43-1",
  favSubject: "Программирование",
};

const studentJSON = JSON.stringify(student);
console.log(studentJSON);

const studentObj = JSON.parse(studentJSON);
console.log(studentObj);

const inp = document.getElementById("studentInp");
const btn = document.getElementById("addBtn");
const name = document.getElementById("studentName");

const saveName = localStorage.getItem("studentName");
if (saveName) {
  name.textContent = saveName;
}

btn.addEventListener("click", () => {
  const studentName = inp.value;
  localStorage.setItem("studentName", studentName);
  name.textContent = studentName;

  inp.value = "";
});