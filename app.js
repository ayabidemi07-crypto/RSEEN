/* RSEEN integrated behavior */
(function () {
  "use strict";

  const SUPABASE_URL = "https://mwqqvkrbbwedavmajgyx.supabase.co";
  const SUPABASE_KEY = "sb_publishable_MzvT25ngpj7oU-MybUO1bw_fGskjaR-";
  const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const PORTALS = {
    student: {
      label: "Student Portal",
      panels: [
        { id: "overview", label: "Student Overview Dashboard", title: "Student Overview Dashboard", content: "Summary of the current learning session, upcoming assignments, and examination activity. This panel will connect to Supabase for real-time data." },
        { id: "profile", label: "My Profile & Student ID", title: "My Profile & Student ID", content: "loading..." },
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

  const homeScreen = document.getElementById("home-screen");
  const studentAuthScreen = document.getElementById("student-auth-screen");
  const adminAuthScreen = document.getElementById("admin-auth-screen");
  const accessDeniedScreen = document.getElementById("access-denied-screen");
  const dashboardShell = document.getElementById("dashboard-shell");
  const sidebarNav = document.getElementById("sidebar-nav");
  const sidebarPortal = document.getElementById("sidebar-portal");
  const panelTitle = document.getElementById("panel-title");
  const panelContent = document.getElementById("panel-content");
  const userEmail = document.getElementById("user-email");
  const signoutBtn = document.getElementById("signout-btn");
  const footerYear = document.getElementById("footer-year");

  let currentPortal = null;
  let userData = null;

  async function callEdgeFunction(fnName, action, payload = {}) {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session?.access_token || SUPABASE_KEY}`
      },
      body: JSON.stringify({ action, ...payload })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }

  function showScreen(screen) {
    [homeScreen, studentAuthScreen, adminAuthScreen, accessDeniedScreen, dashboardShell].forEach(s => {
      if (s) s.hidden = (s !== screen);
    });
  }

  async function handleStudentAuth(formId, type) {
    const form = document.getElementById(formId);
    const btn = form.querySelector('button[type="submit"]');
    const errorMsg = form.querySelector('.form-error');
    btn.disabled = true;
    errorMsg.hidden = true;

    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const fullName = formData.get('full_name');

    try {
      let result;
      if (type === 'signup') {
        result = await supabaseClient.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
      } else {
        result = await supabaseClient.auth.signInWithPassword({ email, password });
      }

      if (result.error) throw result.error;

      if (!result.data.session) {
        if (type === 'signup') {
          document.getElementById('auth-status').textContent = "Account created. Please check your email for verification.";
          document.getElementById('auth-status').hidden = false;
        } else {
          throw new Error("Login failed: No session returned.");
        }
      } else {
        await verifyAndEnterDashboard('student');
      }
    } catch (err) {
      errorMsg.textContent = err.message;
      errorMsg.hidden = false;
    } finally {
      btn.disabled = false;
    }
  }

  async function verifyAndEnterDashboard(portalKey) {
    try {
      if (portalKey === 'student') {
        userData = await callEdgeFunction('rseen-student-core', 'me');
        openPortal('student');
      } else if (portalKey === 'admin') {
        const adminData = await callEdgeFunction('rseen-admin-auth', 'me');
        if (adminData.approved) {
          userData = adminData;
          openPortal('admin');
        } else {
          await supabaseClient.auth.signOut();
          document.getElementById('access-denied-message').textContent = adminData.reason || "Unauthorized administrator account.";
          showScreen(accessDeniedScreen);
        }
      }
    } catch (err) {
      console.error(err);
      if (portalKey === 'admin') {
        await supabaseClient.auth.signOut();
        showScreen(accessDeniedScreen);
      }
    }
  }

  function openPortal(portalKey) {
    currentPortal = PORTALS[portalKey];
    if (sidebarPortal) sidebarPortal.textContent = currentPortal.label;
    if (userEmail) {
      supabaseClient.auth.getSession().then(({data}) => {
        userEmail.textContent = data.session?.user?.email || "";
      });
    }
    buildNav();
    showScreen(dashboardShell);
    selectPanel(currentPortal.panels[0]);
  }

  function buildNav() {
    if (!sidebarNav) return;
    sidebarNav.innerHTML = "";
    currentPortal.panels.forEach(panel => {
      const btn = document.createElement('button');
      btn.className = "nav-item";
      btn.textContent = panel.label;
      btn.onclick = () => {
        selectPanel(panel);
        document.getElementById('sidebar').classList.remove('is-open');
        document.getElementById('sidebar-backdrop').hidden = true;
      };
      sidebarNav.appendChild(btn);
    });
  }

  async function selectPanel(panel) {
    if (panelTitle) panelTitle.textContent = panel.title;
    if (!panelContent) return;
    panelContent.innerHTML = "";
    
    if (panel.id === 'profile' && currentPortal === PORTALS.student) {
      renderProfilePanel();
    } else {
      const p = document.createElement('p');
      p.textContent = panel.content;
      panelContent.appendChild(p);
      const notice = document.createElement('p');
      notice.className = "backend-notice";
      notice.textContent = "Note: Backend integration is pending for this panel.";
      panelContent.appendChild(notice);
    }

    if (sidebarNav) {
      Array.from(sidebarNav.children).forEach(btn => {
        btn.classList.toggle('is-active', btn.textContent === panel.label);
      });
    }
  }

  async function renderProfilePanel() {
    panelContent.innerHTML = `<p>Loading profile...</p>`;
    try {
      userData = await callEdgeFunction('rseen-student-core', 'me');
      panelContent.innerHTML = `
        <form id="profile-form" class="auth-form">
          <div class="form-field">
            <label for="p-fullname">Full Name</label>
            <input id="p-fullname" name="full_name" value="${userData.full_name || ''}" required>
          </div>
          <div class="form-field">
            <label for="p-phone">Phone Number</label>
            <input id="p-phone" name="phone" value="${userData.phone || ''}">
          </div>
          <div class="form-field">
            <label for="p-class">Class Level</label>
            <select id="p-class" name="class_level">
              ${['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'].map(c => `<option value="${c}" ${userData.class_level === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="p-dept">Department</label>
            <select id="p-dept" name="department">
              ${['Arts', 'Commercial', 'Science', 'Not applicable'].map(d => `<option value="${d}" ${userData.department === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="p-school">School Name</label>
            <input id="p-school" name="school_name" value="${userData.school_name || ''}">
          </div>
          <button type="submit" class="btn btn-primary">Save Profile</button>
          <p id="profile-status" class="form-error" hidden></p>
        </form>
      `;
      document.getElementById('profile-form').onsubmit = async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const status = document.getElementById('profile-status');
        btn.disabled = true;
        status.hidden = true;
        try {
          const fd = new FormData(e.target);
          const updates = Object.fromEntries(fd.entries());
          await callEdgeFunction('rseen-student-core', 'update-profile', updates);
          status.textContent = "Profile updated successfully!";
          status.style.color = "green";
          status.hidden = false;
        } catch (err) {
          status.textContent = err.message;
          status.style.color = "red";
          status.hidden = false;
        } finally {
          btn.disabled = false;
        }
      };
    } catch (err) {
      panelContent.textContent = "Error loading profile: " + err.message;
    }
  }

  function init() {
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    document.getElementById('student-portal-btn').onclick = () => showScreen(studentAuthScreen);
    document.getElementById('admin-portal-btn').onclick = () => showScreen(adminAuthScreen);
    document.getElementById('student-auth-back-btn').onclick = () => showScreen(homeScreen);
    document.getElementById('admin-auth-back-btn').onclick = () => showScreen(homeScreen);
    document.getElementById('access-denied-back-btn').onclick = () => showScreen(homeScreen);
    
    const backBtns = document.querySelectorAll('#back-home-btn');
    backBtns.forEach(btn => btn.onclick = () => showScreen(homeScreen));

    document.getElementById('auth-tab-signin').onclick = () => {
      document.getElementById('student-signin-form').hidden = false;
      document.getElementById('student-signup-form').hidden = true;
      document.getElementById('auth-tab-signin').classList.add('is-active');
      document.getElementById('auth-tab-signup').classList.remove('is-active');
    };
    document.getElementById('auth-tab-signup').onclick = () => {
      document.getElementById('student-signin-form').hidden = true;
      document.getElementById('student-signup-form').hidden = false;
      document.getElementById('auth-tab-signin').classList.remove('is-active');
      document.getElementById('auth-tab-signup').classList.add('is-active');
    };

    document.getElementById('student-signin-form').onsubmit = (e) => { e.preventDefault(); handleStudentAuth('student-signin-form', 'signin'); };
    document.getElementById('student-signup-form').onsubmit = (e) => { e.preventDefault(); handleStudentAuth('student-signup-form', 'signup'); };

    document.getElementById('admin-google-btn').onclick = async () => {
      await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin }
      });
    };

    if (signoutBtn) {
      signoutBtn.onclick = async () => {
        await supabaseClient.auth.signOut();
        showScreen(homeScreen);
      };
    }

    supabaseClient.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        if (!dashboardShell.hidden) return; 
        if (!adminAuthScreen.hidden) {
          await verifyAndEnterDashboard('admin');
        } else if (!studentAuthScreen.hidden) {
          await verifyAndEnterDashboard('student');
        } else {
          try {
            await verifyAndEnterDashboard('student');
          } catch {
            await verifyAndEnterDashboard('admin');
          }
        }
      }
    });

    const panelsBtn = document.getElementById('panels-btn');
    if (panelsBtn) {
      panelsBtn.onclick = () => {
        document.getElementById('sidebar').classList.toggle('is-open');
        document.getElementById('sidebar-backdrop').hidden = !document.getElementById('sidebar-backdrop').hidden;
      };
    }
    const closeSidebarBtn = document.getElementById('sidebar-close-btn');
    if (closeSidebarBtn) {
      closeSidebarBtn.onclick = () => {
        document.getElementById('sidebar').classList.remove('is-open');
        document.getElementById('sidebar-backdrop').hidden = true;
      };
    }
    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.onclick = () => {
        document.getElementById('sidebar').classList.remove('is-open');
        backdrop.hidden = true;
      };
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
