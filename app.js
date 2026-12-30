/* RSEEN front-end foundation behaviour */
(function () {
  "use strict";


  var PORTALS = {
    student: {
      label: "Student Portal",
      panels: [
        { id: "overview", label: "Student Overview Dashboard", title: "Student Overview Dashboard", content: "Summary of the current learning session, upcoming assignments, and examination activity. This panel will connect to Supabase for real-time data." },
        { id: "profile", label: "My Profile & Student ID", title: "My Profile & Student ID", content: "View and manage your personal information, student ID, contact details, and academic preferences. Profile management will be available after backend integration." },
        { id: "subject-selection", label: "Subject Selection", title: "Subject Selection", content: "Select the subjects available for your academic level and term. Subject selection and enrolment are part of the upcoming Supabase integration." },
        { id: "my-subjects", label: "My Subjects", title: "My Subjects", content: "Subjects selected for this term. Subject details and enrolment will be synchronized with the backend." },
        { id: "assignments", label: "Assignments", title: "Assignments", content: "Assigned practice tasks and their due dates. This panel is ready for Supabase-backed assignment data." },
        { id: "tests", label: "Tests", title: "Tests", content: "Upcoming and completed tests with scores. Test scheduling and results will be connected through Supabase." },
        { id: "examinations", label: "Examinations", title: "Examinations", content: "Scheduled and completed examinations. Examination scheduling will be connected through Supabase." },
        { id: "learning-centre", label: "Learning Centre", title: "Learning Centre", content: "Course materials, lectures, and study resources accessible after Supabase integration." },
        { id: "external-exam-preparation", label: "External Examination Preparation", title: "External Examination Preparation", content: "Preparation resources and guidance for external examinations. Content will be provided through Supabase." },
        { id: "results", label: "Results & Performance", title: "Results & Performance", content: "Released examination results and performance trends. Results will be displayed once available from Supabase." },
        { id: "rewards", label: "Rewards & Achievements", title: "Rewards & Achievements", content: "Track your earned rewards, badges, and academic achievements. Rewards system will be managed by the backend." },
        { id: "scholarships", label: "Scholarship Centre", title: "Scholarship Centre", content: "Information about available scholarships and your eligibility. Scholarship data will be provided through Supabase." },
        { id: "certificates", label: "My Certificates", title: "My Certificates", content: "View and download your earned certificates and awards. Certificate issuance will be connected to the backend." },
        { id: "announcements", label: "Notifications & Announcements", title: "Notifications & Announcements", content: "School announcements, notices, notifications, and important updates. Delivery will be connected to the backend." },
        { id: "subscription", label: "Subscription & Payment", title: "Subscription & Payment", content: "Manage your subscription plan, invoices, and payment history. Payments will be processed through the backend." },
        { id: "help", label: "Help & Support", title: "Help & Support", content: "Access help articles, FAQs, and support contacts. Support tools will be available after integration." },
        { id: "settings", label: "Account Settings & Security", title: "Account Settings & Security", content: "Manage your account preferences, password, and security settings. Settings will be saved to the backend." }
      ]
    },
    admin: {
      label: "Administrator Portal",
      panels: [
        { id: "overview", label: "Admin Overview Dashboard", title: "Admin Overview Dashboard", content: "Platform activity, student participation, and examination status. Summary will be available once Supabase integration is connected." },
        { id: "students", label: "Student Management", title: "Student Management", content: "Registered students, their profiles, and class placements. Student records will be stored through Supabase." },
        { id: "levels", label: "Academic Level Management", title: "Academic Level Management", content: "Configure academic levels, classes, and grade structures. Level configuration will be backend-controlled." },
        { id: "subjects", label: "Subject & Selection Management", title: "Subject & Selection Management", content: "The subject catalogue, subject offerings, and student subject selection rules. Subject configuration will be available through Supabase." },
        { id: "assignments", label: "Assignment Management", title: "Assignment Management", content: "Assignments created for students are managed here. Assignment data will be connected through Supabase." },
        { id: "assessments", label: "Assessment Management", title: "Assessment Management", content: "Assessment planning, scheduling, and grading oversight. Assessment administration will be handled by the backend." },
        { id: "question-bank", label: "Question Bank Management", title: "Question Bank Management", content: "Create, organize, and maintain the repository of examination questions. The question bank will be managed through the backend." },
        { id: "courses", label: "Course Management", title: "Course Management", content: "Create, edit, and manage course materials and content. Course management will be available through Supabase." },
        { id: "results", label: "Results & Performance Management", title: "Results & Performance Management", content: "Result processing, moderation, and release management. Results will be processed by the backend system." },
        { id: "rankings", label: "Ranking & Champion Management", title: "Ranking & Champion Management", content: "Ranking calculations and champion recognition for students and classes. Rankings will be processed by the backend." },
        { id: "rewards", label: "Rewards & Payout Management", title: "Rewards & Payout Management", content: "Configure rewards, distribute them to students, and manage payouts. The rewards system will be managed through the backend." },
        { id: "scholarships", label: "Scholarship Management", title: "Scholarship Management", content: "Scholarship programs, eligibility criteria, and applications. Scholarship management will be backend-controlled." },
        { id: "certificates", label: "Certificate Management", title: "Certificate Management", content: "Create, issue, and verify certificates and awards. Certificate issuance will be connected to the backend." },
        { id: "subscription", label: "Subscription & Payment Management", title: "Subscription & Payment Management", content: "Manage subscription plans, invoices, and payment records. Payments will be processed through the backend." },
        { id: "sessions", label: "Monthly Academic Session Management", title: "Monthly Academic Session Management", content: "Configure monthly academic sessions, terms, and examination periods. Session management will be backend-controlled." },
        { id: "external-exam-preparation", label: "External Examination Preparation", title: "External Examination Preparation", content: "Manage preparation programs and resources for external examinations. Content will be provided through Supabase." },
        { id: "announcements", label: "Notifications & Announcements", title: "Notifications & Announcements", content: "Create and distribute notifications and announcements to students and staff. Delivery will be connected to the backend." },
        { id: "complaints", label: "Complaints & Support Management", title: "Complaints & Support Management", content: "Monitor, triage, and resolve complaints and support requests. Support tools will be available after integration." },
        { id: "schools", label: "School & CBT Centre Management", title: "School & CBT Centre Management", content: "Manage school locations, CBT centres, and examination venues. Centre configuration will be maintained by the backend." },
        { id: "staff", label: "Staff & Access Management", title: "Staff & Access Management", content: "Manage staff accounts, roles, and access permissions. Staff management will be controlled by the backend." },
        { id: "logs", label: "Activity Logs & Audit Trail", title: "Activity Logs & Audit Trail", content: "Review platform activity logs and audit trails. Logging will be provided by the backend system." },
        { id: "security", label: "Security & Examination Monitoring", title: "Security & Examination Monitoring", content: "Monitor examination integrity, security events, and platform health. Monitoring will be provided by the backend." },
        { id: "reports", label: "Reports & Data Export", title: "Reports & Data Export", content: "Performance and participation reports with data export options. Report generation will be available after Supabase integration." },
        { id: "content", label: "Website Content Management", title: "Website Content Management", content: "Manage website pages, media, and public content. Content management will be available through Supabase." },
        { id: "settings", label: "System Settings", title: "System Settings", content: "Configure platform-wide settings and preferences. Settings will be saved to the backend." }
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
