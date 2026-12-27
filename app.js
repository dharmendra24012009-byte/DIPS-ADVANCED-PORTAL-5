
// DIPS ADVANCED SCHOOL PORTAL

const options = document.querySelectorAll(".login-option");
const studentForm = document.getElementById("studentLogin");
const staffForm = document.getElementById("staffLogin");
const loginMessage = document.getElementById("loginMessage");

// Switch login forms
options.forEach(option => {
  option.addEventListener("click", () => {
    options.forEach(item => item.classList.remove("active"));
    option.classList.add("active");

    const isStaff = option.dataset.login === "staff";
    studentForm.hidden = isStaff;
    staffForm.hidden = !isStaff;
  });
});

// Admin / Teacher login
staffForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  loginMessage.textContent = "Signing in...";

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    loginMessage.textContent = error.message;
    return;
  }

  const { data: profile, error: profileError } =
    await supabaseClient
      .from("user_profiles")
      .select("full_name, role")
      .eq("id", data.user.id)
      .single();

  if (profileError || !profile) {
    await supabaseClient.auth.signOut();
    loginMessage.textContent = "Account profile not found.";
    return;
  }

  const role = profile.role;

  if (["super_admin", "office_admin", "attendance_admin"].includes(role)) {
    window.location.href = "pages/admin/dashboard.html";
  }
  else if (role === "teacher") {
    window.location.href = "pages/teacher/dashboard.html";
  }
  else {
    await supabaseClient.auth.signOut();
    loginMessage.textContent = "Unauthorised account.";
  }
});

// Student / Parent OTP placeholder
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  loginMessage.textContent =
    "Student / Parent OTP authentication will be configured separately.";
});
