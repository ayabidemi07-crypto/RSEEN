/* RSEEN front-end foundation behaviour */
(function () {
  "use strict";

  var PORTALS = {
    student: {
      label: "Student Portal",
      panels: [
        {
          id: "overview",
          label: "Overview",
          title: "Student Overview",
          content: "A summary of the current learning session, upcoming assignments and examinations appears here once Supabase integration is connected."
        },
        {
          id: "subjects",
          label: "My Subjects",
          title: "My Subjects",
          content: "The subjects selected for this term are listed here. Subject selection and enrolment are part of the upcoming Supabase integration."
        },
        {
          id: "assignments",
          label: "Assignments",
          title: "Assignments",
          content: "Assigned practice tasks and their due dates are shown here. This panel is ready for Supabase-backed assignment data."
        },
        {
          id: "examinations",
          label: "Examinations",
          title: "Examinations",
          content: "Scheduled and completed examinations are listed here. Examination scheduling will be connected through Supabase."
        },
        {
          id: "results",
          label: "Results",
          title: "Results",
          content: "Released examination results and performance trends are displayed here once results are available from Supabase."
        },
        {
          id: "learning-centre",
          label: "Learning Centre",
          title: "Learning Centre",
          content: "Course materials and examination preparation resources are accessible from this panel after Supabase integration."
        }
      ]
    },
    admin: {
      label: "Administrator Portal",
      panels: [
        {
          id: "overview",
          label: "Overview",
          title: "Administrator Overview",
          content: "Platform activity, student participation and examination status are summarised here once Supabase integration is connected."
        },
        {
          id: "students",
          label: "Students",
          title: "Students",
          content: "Registered students and their class placements are managed here. Student records will be stored through Supabase."
        },
        {
          id: "subjects",
          label: "Subjects",
          title: "Subjects",
          content: "The subject catalogue and subject offerings are configured here once Supabase integration is available."
        },
        {
          id: "assignments",
          label: "Assignments",
          title: "Assignments",
          content: "Assignments created for students are managed here. Assignment data will be connected through Supabase."
        },
        {
          id: "examinations",
          label: "Examinations",
          title: "Examinations",
          content: "Examination timetables and results release are controlled here once Supabase integration is connected."
        },
        {
          id: "reports",
          label: "Reports",
          title: "Reports",
          content: "Performance and participation reports are generated here after Supabase integration is available."
        }
      ]
    }
  };

  var homeScreen = document.getElementById("home-screen");
  var dashboardShell = document.getElementById("dashboard-shell");
  var sidebar = document.getElementById("sidebar");
  var sidebarBackdrop = document.getElementById("sidebar-backdrop");
  var sidebarPortal = document.getElementById("sidebar-portal");
  var sidebarNav = document.getElementById("sidebar-nav");
  var sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  var panelTitle = document.getElementById("panel-title");
  var panelContent = document.getElementById("panel-content");
  var backHomeBtn = document.getElementById("back-home-btn");
  var panelsBtn = document.getElementById("panels-btn");
  var footerYear = document.getElementById("footer-year");

  function setFooterYear() {
    if (footerYear) {
      footerYear.textContent = String(new Date().getFullYear());
    }
  }

  function buildNav(portal) {
    if (!sidebarNav) {
      return;
    }
    sidebarNav.textContent = "";
    portal.panels.forEach(function (panel) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "nav-item";
      item.textContent = panel.label;
      item.addEventListener("click", function () {
        selectPanel(panel);
        closeSidebar();
      });
      sidebarNav.appendChild(item);
    });
  }

  function selectPanel(panel) {
    if (panelTitle) {
      panelTitle.textContent = panel.title;
    }
    if (panelContent) {
      panelContent.textContent = "";
      var paragraph = document.createElement("p");
      paragraph.textContent = panel.content;
      panelContent.appendChild(paragraph);
      var notice = document.createElement("p");
      notice.textContent = "Supabase integration is pending for this panel.";
      panelContent.appendChild(notice);
    }
    if (sidebarNav) {
      var buttons = sidebarNav.querySelectorAll(".nav-item");
      buttons.forEach(function (button) {
        button.classList.toggle("is-active", button.textContent === panel.label);
      });
    }
  }

  function openPortal(portalKey) {
    var portal = PORTALS[portalKey];
    if (!portal) {
      return;
    }
    if (sidebarPortal) {
      sidebarPortal.textContent = portal.label;
    }
    buildNav(portal);
    if (homeScreen) {
      homeScreen.hidden = true;
    }
    if (dashboardShell) {
      dashboardShell.hidden = false;
    }
    closeSidebar();
    selectPanel(portal.panels[0]);
  }

  function goHome() {
    if (dashboardShell) {
      dashboardShell.hidden = true;
    }
    if (homeScreen) {
      homeScreen.hidden = false;
      homeScreen.focus();
    }
    closeSidebar();
  }

  function openSidebar() {
    if (sidebar) {
      sidebar.classList.add("is-open");
    }
    if (sidebarBackdrop) {
      sidebarBackdrop.hidden = false;
    }
    if (panelsBtn) {
      panelsBtn.setAttribute("aria-expanded", "true");
    }
  }

  function closeSidebar() {
    if (sidebar) {
      sidebar.classList.remove("is-open");
    }
    if (sidebarBackdrop) {
      sidebarBackdrop.hidden = true;
    }
    if (panelsBtn) {
      panelsBtn.setAttribute("aria-expanded", "false");
    }
  }

  function init() {
    setFooterYear();

    var studentBtn = document.getElementById("student-portal-btn");
    var adminBtn = document.getElementById("admin-portal-btn");
    if (studentBtn) {
      studentBtn.addEventListener("click", function () {
        openPortal("student");
      });
    }
    if (adminBtn) {
      adminBtn.addEventListener("click", function () {
        openPortal("admin");
      });
    }
    if (backHomeBtn) {
      backHomeBtn.addEventListener("click", goHome);
    }
    if (panelsBtn) {
      panelsBtn.addEventListener("click", function () {
        if (sidebar && sidebar.classList.contains("is-open")) {
          closeSidebar();
        } else {
          openSidebar();
        }
      });
    }
    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener("click", closeSidebar);
    }
    if (sidebarBackdrop) {
      sidebarBackdrop.addEventListener("click", closeSidebar);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
