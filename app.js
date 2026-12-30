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

  async function startGoogleSignIn(portalKey) {
    const status = document.getElementById(portalKey === 'student' ? 'student-google-error' : 'admin-auth-error');
    const button = document.getElementById(portalKey === 'student' ? 'student-google-btn' : 'admin-google-btn');
    if (status) { status.hidden = true; status.textContent = ''; }
    if (button) button.disabled = true;
    try {
      window.localStorage.setItem('rseen_login_portal', portalKey);
      const callbackUrl = new URL(window.location.href);
      callbackUrl.searchParams.set('rseen_portal', portalKey);
      const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: callbackUrl.toString() }
      });
      if (error) throw error;
    } catch (err) {
      if (status) { status.textContent = err.message || 'Google sign-in could not start.'; status.hidden = false; }
      if (button) button.disabled = false;
    }
  }

  async function verifyAndEnterDashboard(portalKey, sessionUser = null) {
    const user = sessionUser || (await supabaseClient.auth.getUser()).data.user;
    if (!user) throw new Error('Google sign-in completed, but no active session was found. Please try again.');
    if (portalKey === 'admin') {
      const { data: membership, error } = await supabaseClient
        .from('admin_memberships')
        .select('role,is_active')
        .eq('user_id', user.id)
        .maybeSingle();
      if (error) throw error;
      if (!membership || membership.is_active !== true) {
        await supabaseClient.auth.signOut();
        window.localStorage.removeItem('rseen_login_portal');
        document.getElementById('access-denied-message').textContent =
          'This Google account is not yet approved as a RSEEN administrator. Ask the platform owner to activate its administrator membership.';
        showScreen(accessDeniedScreen);
        return;
      }
      userData = { user, role: membership.role };
      openPortal('admin');
      return;
    }

    userData = { user };
    openPortal('student');
  }

  function openPortal(portalKey) {
    currentPortal = PORTALS[portalKey];
    if (sidebarPortal) sidebarPortal.textContent = currentPortal.label;
    const sidebarNotice = document.querySelector(".sidebar-notice");
    if (sidebarNotice) {
      sidebarNotice.textContent = portalKey === "admin"
        ? "Public administrator preview. All management panels are view-only placeholders; no student records or administrative actions are available."
        : "Public student preview. Personal profile access requires student sign-in.";
    }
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
    panelContent.innerHTML = "";
    const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError) {
      panelContent.textContent = "We could not check your sign-in status. Please refresh and try again.";
      return;
    }
    if (!session?.user) {
      const message = document.createElement("div");
      message.className = "profile-preview-notice";
      message.innerHTML = "<h3>Profile access is not available in preview mode</h3><p>The Student Portal is currently open as a public preview. Your personal profile and Student ID will become available after secure student sign-in is enabled.</p><p>You can continue exploring the dashboard panels that are currently available.</p>";
      panelContent.appendChild(message);
      return;
    }

    const user = session.user;
    panelContent.innerHTML = "<p>Loading your profile...</p>";
    try {
      const [profileResult, studentResult] = await Promise.all([
        supabaseClient.from("profiles").select("full_name,phone,avatar_url").eq("id", user.id).maybeSingle(),
        supabaseClient.from("student_profiles").select("student_code,class_level,department,school_name").eq("user_id", user.id).maybeSingle()
      ]);
      if (profileResult.error) throw profileResult.error;
      if (studentResult.error) throw studentResult.error;
      const profile = profileResult.data || {};
      const student = studentResult.data || {};
      const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
      panelContent.innerHTML = `
        <div class="profile-summary">
          <p><strong>Student code:</strong> ${safe(student.student_code || "Not assigned yet")}</p>
          <p><strong>Google account:</strong> ${safe(user.email || "Signed in")}</p>
        </div>
        <form id="profile-form" class="auth-form">
          <div class="form-field"><label for="p-fullname">Full Name</label><input id="p-fullname" name="full_name" value="${safe(profile.full_name || user.user_metadata?.full_name || "")}" required maxlength="120"></div>
          <div class="form-field"><label for="p-phone">Phone Number</label><input id="p-phone" name="phone" type="tel" value="${safe(profile.phone || "")}" maxlength="30"></div>
          <div class="form-field"><label for="p-class">Class Level</label><select id="p-class" name="class_level" required>
            ${["JSS1","JSS2","JSS3","SSS1","SSS2","SSS3"].map(c => `<option value="${c}" ${student.class_level === c ? "selected" : ""}>${c}</option>`).join("")}
          </select></div>
          <div class="form-field"><label for="p-dept">Department</label><select id="p-dept" name="department">
            ${["Not applicable","Arts","Commercial","Science"].map(d => `<option value="${d}" ${(student.department || "Not applicable") === d ? "selected" : ""}>${d}</option>`).join("")}
          </select></div>
          <div class="form-field"><label for="p-school">School Name</label><input id="p-school" name="school_name" value="${safe(student.school_name || "")}" maxlength="160"></div>
          <button type="submit" class="btn btn-primary">Save Profile</button>
          <p id="profile-status" role="status" aria-live="polite" hidden></p>
        </form>`;
      document.getElementById("profile-form").onsubmit = async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const button = form.querySelector("button[type=submit]");
        const status = document.getElementById("profile-status");
        const values = Object.fromEntries(new FormData(form).entries());
        button.disabled = true;
        status.hidden = true;
        try {
          const { error: profileError } = await supabaseClient.from("profiles").update({
            full_name: values.full_name.trim(),
            phone: values.phone.trim() || null
          }).eq("id", user.id);
          if (profileError) throw profileError;
          const { error: studentError } = await supabaseClient.from("student_profiles").upsert({
            user_id: user.id,
            class_level: values.class_level,
            department: values.department === "Not applicable" ? null : values.department,
            school_name: values.school_name.trim() || null
          }, { onConflict: "user_id" });
          if (studentError) throw studentError;
          status.textContent = "Your profile has been saved.";
          status.style.color = "green";
          status.hidden = false;
        } catch (error) {
          status.textContent = "We could not save your profile. Please try again or contact support.";
          status.style.color = "#b42318";
          status.hidden = false;
          console.error("RSEEN profile save failed:", error);
        } finally {
          button.disabled = false;
        }
      };
    } catch (error) {
      console.error("RSEEN profile load failed:", error);
      panelContent.textContent = "We could not load your profile right now. Please refresh and try again.";
    }
  }

  function init() {
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    // Temporary public student preview: bypass Google login and open the student dashboard.
    document.getElementById('student-portal-btn').onclick = () => {
      window.localStorage.removeItem('rseen_login_portal');
      userData = null;
      openPortal('student');
    };
    // Temporary public administrator preview. This opens only the placeholder dashboard;
    // it does not grant database access or enable administrative actions.
    document.getElementById('admin-portal-btn').onclick = () => {
      window.localStorage.removeItem('rseen_login_portal');
      userData = null;
      openPortal('admin');
    };
    document.getElementById('student-auth-back-btn').onclick = () => showScreen(homeScreen);
    document.getElementById('admin-auth-back-btn').onclick = () => showScreen(homeScreen);
    document.getElementById('access-denied-back-btn').onclick = () => showScreen(homeScreen);
    
    const backBtns = document.querySelectorAll('#back-home-btn');
    backBtns.forEach(btn => btn.onclick = () => showScreen(homeScreen));

    document.getElementById('student-google-btn').onclick = () => startGoogleSignIn('student');
    document.getElementById('admin-google-btn').onclick = () => startGoogleSignIn('admin');

    if (signoutBtn) {
      signoutBtn.onclick = async () => {
        await supabaseClient.auth.signOut();
        showScreen(homeScreen);
      };
    }

    // Recover the selected portal from the OAuth return URL as well as localStorage.
    const returnUrl = new URL(window.location.href);
    const returnedPortal = returnUrl.searchParams.get('rseen_portal');
    if (returnedPortal === 'student' || returnedPortal === 'admin') {
      window.localStorage.setItem('rseen_login_portal', returnedPortal);
      returnUrl.searchParams.delete('rseen_portal');
      window.history.replaceState({}, document.title, returnUrl.pathname + returnUrl.search + returnUrl.hash);
    }

    let dashboardOpening = false;
    async function finishPortalLogin(session) {
      const portalKey = window.localStorage.getItem('rseen_login_portal');
      if (!session || !portalKey || dashboardOpening) return;
      dashboardOpening = true;
      try {
        await verifyAndEnterDashboard(portalKey, session.user);
      } catch (err) {
        console.error('RSEEN login error:', err);
        const target = document.getElementById(portalKey === 'student' ? 'student-google-error' : 'admin-auth-error');
        if (target) {
          target.textContent = err.message || 'Unable to open your dashboard. Please try again.';
          target.hidden = false;
        }
        dashboardOpening = false;
      }
    }

    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        window.localStorage.removeItem('rseen_login_portal');
        dashboardOpening = false;
        if (signoutBtn) showScreen(homeScreen);
        return;
      }
      if (event === 'SIGNED_IN' && session) {
        // Defer database work until the auth callback has returned.
        setTimeout(() => finishPortalLogin(session), 0);
      }
    });

    (async () => {
      const { data: { session }, error } = await supabaseClient.auth.getSession();
      if (error) console.error('RSEEN session restore failed:', error);
      if (session) await finishPortalLogin(session);
    })();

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
