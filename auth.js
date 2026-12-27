
/* =================================
   DIPS - AUTHENTICATION
================================= */

const DIPSAuth = {

  // Demo login credentials
  credentials: {
    student: {
      className: "8",
      roll: "21",
      mobile: "9876543210",
      name: "Aarav Mehta"
    },

    teacher: {
      loginId: "TCH1001",
      password: "Teacher@123",
      name: "Demo Teacher"
    },

    admin: {
      loginId: "ADM1001",
      password: "Admin@123",
      name: "School Administrator"
    }
  },

  // Save login session
  createSession(role, name, extra = {}) {
    const session = {
      role,
      name,
      loginTime: new Date().toISOString(),
      ...extra
    };

    localStorage.setItem(
      "dips_demo_session",
      JSON.stringify(session)
    );

    return session;
  },

  // Get current session
  getSession() {
    try {
      return JSON.parse(
        localStorage.getItem("dips_demo_session")
      );
    } catch {
      return null;
    }
  },

  // Check login status
  isLoggedIn() {
    return !!this.getSession();
  },

  // Check user role
  hasRole(role) {
    const session = this.getSession();
    return session && session.role === role;
  },

  // Logout
  logout() {
    localStorage.removeItem("dips_demo_session");
    window.location.href = "../../index.html";
  }

};
