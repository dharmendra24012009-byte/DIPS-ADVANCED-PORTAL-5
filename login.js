
/* =================================
   DIPS - LOGIN SYSTEM
================================= */

document.addEventListener("DOMContentLoaded", () => {

  const studentForm = document.getElementById("studentLogin");
  const teacherForm = document.getElementById("teacherLogin");
  const adminForm = document.getElementById("adminLogin");

  const message = document.getElementById("loginMessage");

  function showMessage(text, type = "error") {
    if (!message) return;

    message.textContent = text;
    message.className = "login-message " + type;
  }

  function redirectUser(role) {
    const pages = {
      student: "pages/student/dashboard.html",
      teacher: "pages/teacher/dashboard.html",
      admin: "pages/admin/dashboard.html"
    };

    window.location.href = pages[role];
  }

  // Student Login
  if (studentForm) {
    studentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const className =
        document.getElementById("studentClass").value.trim();

      const roll =
        document.getElementById("studentRoll").value.trim();

      const mobile =
        document.getElementById("studentMobile").value.trim();

      const user = DIPSAuth.credentials.student;

      if (
        className === user.className &&
        roll === user.roll &&
        mobile === user.mobile
      ) {
        DIPSAuth.createSession("student", user.name, {
          className,
          roll
        });

        redirectUser("student");
      } else {
        showMessage("Invalid student demo credentials.");
      }
    });
  }

  // Teacher Login
  if (teacherForm) {
    teacherForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const id =
        document.getElementById("teacherId").value.trim();

      const password =
        document.getElementById("teacherPassword").value;

      const user = DIPSAuth.credentials.teacher;

      if (id === user.loginId && password === user.password) {
        DIPSAuth.createSession("teacher", user.name, {
          loginId: id
        });

        redirectUser("teacher");
      } else {
        showMessage("Invalid teacher demo credentials.");
      }
    });
  }

  // Admin Login
  if (adminForm) {
    adminForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const id =
        document.getElementById("adminId").value.trim();

      const password =
        document.getElementById("adminPassword").value;

      const user = DIPSAuth.credentials.admin;

      if (id === user.loginId && password === user.password) {
        DIPSAuth.createSession("admin", user.name, {
          loginId: id
        });

        redirectUser("admin");
      } else {
        showMessage("Invalid admin demo credentials.");
      }
    });
  }

});
