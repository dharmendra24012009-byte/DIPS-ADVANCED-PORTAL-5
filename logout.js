
/* =================================
   DIPS - LOGOUT SYSTEM
================================= */

document.addEventListener("DOMContentLoaded", () => {

  const logoutButtons =
    document.querySelectorAll("[data-logout]");

  logoutButtons.forEach(button => {

    button.addEventListener("click", () => {

      const confirmLogout = confirm(
        "Are you sure you want to logout?"
      );

      if (confirmLogout) {
        DIPSAuth.logout();
      }

    });

  });

});
