/* RSEEN front-end foundation behaviour */
(function () {
  "use strict";

  var PORTALS = {
    student: {
      label: "Student Portal",
      panels: [
        { id: "overview", label: "Overview", title: "Student Overview", content: "Summary of current learning session, upcoming assignments and examinations. This panel will connect to Supabase for real-time data." },
        { id: "profile", label: "My Profile", title: "My Profile", content: "View and manage your personal information, contact details, and academic preferences. Profile management will be available after backend integration." },
        { id: "subjects", label: "My Subjects", title: "My Subjects", content: "Subjects selected for this term. Subject selection and enrolment are part of the upcoming Supabase integration." },
        { id: "timetable", label: "Timetable", title: "Class Timetable", content: "Weekly class schedule and examination timetable. Timetable data will be synchronized with the backend." },
        { id: "assignments", label: "Assignments", title: "Assignments", content: "Assigned practice tasks and their due dates. This panel is ready for Supabase-backed assignment data." },
        { id: "tests", label: "Tests", title: "Tests", content: "Upcoming and completed tests with scores. Test scheduling and results will be connected through Supabase." },
        { id: "examinations", label: "Examinations", title: "Examinations", content: "Scheduled and completed examinations. Examination scheduling will be connected through Supabase." },
        { id: "results", label: "Results", title: "Results", content: "Released examination results and performance trends. Results will be displayed once available from Supabase." },
        { id: "rankings", label: "Rankings", title: "Class Rankings", content: "Your position in class rankings and performance comparison. Ranking calculations will be processed by the backend." },
        { id: "courses", label: "Courses", title: "Course Materials", content: "Access to course materials, lectures, and study resources. Course content management will be available after integration." },
        { id: "learning-centre", label: "Learning Centre", title: "Learning Centre", content: "Course materials and examination preparation resources accessible after Supabase integration." },
        { id: "rewards", label: "Rewards", title: "Rewards & Achievements", content: "Track your earned rewards, badges, and academic achievements. Rewards system will be managed by the backend." },
        { id: "scholarships", label: "Scholarships", title: "Scholarships", content: "Information about available scholarships and your eligibility. Scholarship data will be provided through Supabase." },
        { id: "announcements", label: "Announcements", title: "Announcements", content: "School announcements, notices, and important updates. Announcement delivery will be connected to the backend." },
        { id: "attendance", label: "Attendance", title: "Attendance Record", content: "View your attendance history and statistics. Attendance tracking will be integrated with the backend system." },
        { id: "messages", label: "Messages", title: "Messages", content: "Communication with teachers and administration. Messaging functionality will be available after integration." },
        { id: "settings", label: "Settings", title: "Account Settings", content: "Manage your account preferences, password, and notification settings. Settings will be saved to the backend." }
      ]
    },
    admin: {
      label: "Administrator Portal",
      panels: [
        { id: "overview", label: "Overview", title: "Administrator Overview", content: "Platform activity, student participation and examination status. Summary will be available once Supabase integration is connected." },
        { id: "students", label: "Students", title: "Students", content: "Registered students and their class placements. Student records will be stored through Supabase." },
        { id: "teachers", label: "Teachers", title: "Teachers", content: "Teaching staff management, assignments, and profiles. Teacher data will be managed through the backend." },
        { id: "subjects", label: "Subjects", title: "Subjects", content: "The subject catalogue and subject offerings. Subject configuration will be available through Supabase." },
        { id: "classes", label: "Classes", title: "Classes", content: "Class management, student enrolment, and class assignments. Class structure will be maintained by the backend." },
        { id: "sessions", label: "Sessions", title: "Academic Sessions", content: "Configure academic sessions, terms, and examination periods. Session management will be backend-controlled." },
        { id: "assignments", label: "Assignments", title: "Assignments", content: "Assignments created for students are managed here. Assignment data will be connected through Supabase." },
        { id: "tests", label: "Tests", title: "Tests", content: "Test creation, scheduling, and grading management. Test administration will be handled by the backend." },
        { id: "examinations", label: "Examinations", title: "Examinations", content: "Examination timetables and results release control. Examination management will be connected through Supabase." },
        { id: "results", label: "Results", title: "Results", content: "Result processing, moderation, and release management. Results will be processed by the backend system." },
        { id: "reports", label: "Reports", title: "Reports", content: "Performance and participation reports. Report generation will be available after Supabase integration." },
        { id: "analytics", label: "Analytics", title: "Analytics", content: "Platform usage statistics and performance analytics. Analytics will be computed from backend data." },
        { id: "rankings", label: "Rankings", title: "Rankings", content: "Ranking calculations and management for students and classes. Rankings will be processed by the backend." },
        { id: "rewards", label: "Rewards", title: "Rewards Management", content: "Configure and distribute rewards to students. Rewards system will be managed through the backend." },
        { id: "scholarships", label: "Scholarships", title: "Scholarships", content: "Scholarship programs, eligibility criteria, and applications. Scholarship management will be backend-controlled." },
        { id: "courses", label: "Courses", title: "Course Management", content: "Create, edit, and manage course materials and content. Course management will be available through Supabase." },
        { id: "learning-centre", label: "Learning Centre", title: "Learning Centre", content: "Manage learning resources and examination preparation materials. Learning content will be managed by the backend." },
        { id: "timetable", label: "Timetable", title: "Timetable Management", content: "Create and manage class timetables and examination schedules. Timetable management will be backend-controlled." },
        { id: "attendance", label: "Attendance", title: "Attendance Management", content: "Monitor and manage student attendance records. Attendance tracking will be integrated with the backend." },
        { id: "announcements", label: "Announcements", title: "Announcements", content: "Create and distribute announcements to students and teachers. Announcement system will be connected to the backend." },
        { id: "notifications", label: "Notifications", title: "Notifications", content: "Manage platform notifications and alerts. Notification delivery will be handled by the backend." },
        { id: "messages", label: "Messages", title: "Messages", content: "Monitor and manage communications between users. Messaging system will be available after integration." },
        { id: "user-management", label: "User Management", title: "User Management", content: "Manage user accounts, roles, and access permissions. User management will be controlled by the backend." },
        { id: "settings", label: "Settings", title: "Platform Settings", content: "Configure platform-wide settings and preferences. Settings will be saved to the backend." },
        { id: "system-health", label: "System Health", title: "System Health", content: "Monitor system performance, status, and diagnostics. System monitoring will be provided by the backend." }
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
      notice.className = "backend-notice";
      notice.textContent = "Note: Backend integration is pending for this panel.";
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
