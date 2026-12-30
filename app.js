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
        { id: "overview", label: "Admin Overview", title: "Admin Overview", content: "Your main view of student activity, payments, sessions and platform status." },
        { id: "profile", label: "Admin Profile", title: "Admin Profile", content: "Manage your administrator details and profile picture." },
        { id: "students", label: "Student Management", title: "Student Management", content: "Manage student accounts, profiles, class placement and account status." },
        { id: "levels", label: "Academic Setup (Levels & Subjects)", title: "Academic Setup (Levels & Subjects)", content: "Configure JSS and SSS levels, departments, subjects and subject offerings in one place." },
        { id: "assignments", label: "Assignments", title: "Assignments", content: "Generate, review and publish assignments for students." },
        { id: "tests", label: "Tests", title: "Tests", content: "Generate, review and publish class tests for students." },
        { id: "examinations", label: "Examinations", title: "Examinations", content: "Generate, review and publish examinations for students." },
        { id: "question-bank", label: "Manual Question Bank", title: "Manual Question Bank", content: "Write and manage administrator-created questions separately from ChatGPT-generated content." },
        { id: "ai-settings", label: "ChatGPT Settings", title: "ChatGPT Settings", content: "Control ChatGPT-powered question generation and approved student assessments." },

        { id: "courses", label: "Courses & Learning Resources", title: "Courses & Learning Resources", content: "Manage course content, study materials and learning resources." },
        { id: "results", label: "Results & Rankings", title: "Results & Rankings", content: "Review scores, approve results, calculate rankings and recognise champions." },
        { id: "rewards", label: "Rewards & Payouts", title: "Rewards & Payouts", content: "Manage student awards, reward eligibility and payout records." },
        { id: "scholarships", label: "Scholarships", title: "Scholarships", content: "Manage scholarship opportunities, applications and award decisions." },
        { id: "certificates", label: "Certificates", title: "Certificates", content: "Review eligibility, issue certificates and manage verification." },
        { id: "subscription", label: "Payments & Subscriptions", title: "Payments & Subscriptions", content: "Review monthly fees, payment evidence and payment decisions." },
        { id: "sessions", label: "Monthly Sessions", title: "Monthly Sessions", content: "Create and manage the monthly academic cycle and deadlines." },
        { id: "external-exam-preparation", label: "External Exam Preparation", title: "External Exam Preparation", content: "Manage preparation resources for WAEC, NECO, JAMB, BECE and other examinations." },
        { id: "announcements", label: "Announcements", title: "Announcements", content: "Create and distribute important student and staff announcements." },
        { id: "complaints", label: "Complaints & Support", title: "Complaints & Support", content: "Review and resolve student support requests and complaints." },
        { id: "schools", label: "Schools & CBT Centres", title: "Schools & CBT Centres", content: "Manage verified schools, CBT centres and examination venues." },
        { id: "staff", label: "Staff & Permissions", title: "Staff & Permissions", content: "Manage authorised staff accounts and role-based access." },
        { id: "security", label: "Security & Audit", title: "Security & Audit", content: "Review security events and important administrator activity records." },
        { id: "settings", label: "System Settings", title: "System Settings", content: "Manage platform-wide configuration and operational settings." }
      ]
    }
  };

  const homeScreen = document.getElementById("home-screen");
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
  let deferredInstallPrompt = null;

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
    [homeScreen, dashboardShell].forEach(s => {
      if (s) s.hidden = (s !== screen);
    });
  }

  const TEMP_ACCESS_CODE = "12345678";
  const DEMO_SESSION_KEY = "rseen_temporary_demo_portal";

  async function openPortal(portalKey) {
    currentPortal = PORTALS[portalKey];
    if (!currentPortal) return;
    if (sidebarPortal) sidebarPortal.textContent = currentPortal.label;
    buildNav();
    showScreen(dashboardShell);
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (error) return renderMessage("Unable to check your secure sign-in. Please refresh and try again.");

    if (session?.user) {
      try {
        if (portalKey === "admin") {
          const access = await supabaseClient.rpc("get_rseen_admin_overview");
          if (access.error) throw new Error("This account is not an authorised RSEEN administrator.");
        } else {
          const profile = await supabaseClient
            .from("student_profiles")
            .select("user_id")
            .eq("user_id", session.user.id)
            .maybeSingle();
          if (profile.error) throw profile.error;
          if (!profile.data) throw new Error("This account does not have a RSEEN student profile.");
          const accountState=await supabaseClient.from("profiles").select("account_status").eq("id",session.user.id).maybeSingle();
          if(accountState.error)throw accountState.error;
          if(accountState.data?.account_status==="suspended")throw new Error("This student account is suspended. Please contact RSEEN support.");
        }
        sessionStorage.removeItem(DEMO_SESSION_KEY);
        const notice = document.querySelector(".sidebar-notice");
        if (notice) notice.textContent = "Secure account access";
        await selectPanel(currentPortal.panels[0]);
        return;
      } catch (accessError) {
        await supabaseClient.auth.signOut();
        renderAuthPanel(portalKey);
        const status = panelContent.querySelector('[role="status"]');
        if (status) {
          status.textContent = accessError.message || "This account is not authorised for this portal.";
          status.style.color = "#b42318";
        }
        return;
      }
    }
    if (sessionStorage.getItem(DEMO_SESSION_KEY) === portalKey) {
      const notice = document.querySelector(".sidebar-notice");
      if (notice) notice.textContent = "Temporary demo preview — no private records or write access";
      await selectPanel(currentPortal.panels[0]);
      return;
    }
    renderAuthPanel(portalKey);
  }

  function renderAuthPanel(portalKey) {
    const isAdmin = portalKey === "admin";
    panelContent.innerHTML = "";
    const wrap = document.createElement("section");
    wrap.className = "auth-form";
    const heading = document.createElement("h3");
    heading.textContent = isAdmin ? "Administrator Sign In" : "Student Account Access";
    const intro = document.createElement("p");
    intro.textContent = isAdmin
      ? "Sign in with the approved administrator email and password. Administrator access is granted only by the protected database after email confirmation."
       : "Sign in using only the Gmail address and login code you created during registration. New students can create an account first; your class and department will be saved to your profile.";
    const form = document.createElement("form");
    form.className = "auth-form";
    const levelOptions = ["JSS 1","JSS 2","JSS 3","SSS 1","SSS 2","SSS 3"];
    form.innerHTML = `
      <div class="form-field"><label for="rseen-email">Gmail address</label><input id="rseen-email" name="email" type="email" autocomplete="email" required></div>
      <div class="form-field"><label for="rseen-password">${isAdmin ? "Password" : "Login code"}</label><input id="rseen-password" name="password" type="password" minlength="8" autocomplete="current-password" required placeholder="${isAdmin ? "Enter administrator password" : "Enter the code you created during registration"}"></div>
      ${!isAdmin ? '<div id="rseen-register-fields" hidden><div class="form-field"><label for="rseen-fullname">Full name</label><input id="rseen-fullname" name="full_name" maxlength="120" autocomplete="name" placeholder="Enter your full name"></div><div class="form-field"><label for="rseen-level">Academic level</label><select id="rseen-level" name="class_level"><option value="">Select your class</option>'+levelOptions.map(x=>'<option value="'+x+'">'+x+'</option>').join("")+'</select></div><div class="form-field" id="rseen-dept-wrap" hidden><label for="rseen-dept">SSS department</label><select id="rseen-dept" name="department"><option value="">Select department</option><option>Science</option><option>Arts</option><option>Commercial</option></select></div></div>' : ""}
      <button class="btn btn-primary" type="submit">Sign In</button>
      ${!isAdmin ? '<button class="btn btn-secondary" id="rseen-register" type="button">New student? Create an account</button>' : ""}
      <button class="btn btn-secondary" id="rseen-demo" type="button">Continue with temporary demo code</button>
      <button class="btn btn-secondary" id="rseen-reset" type="button">Forgot password?</button>`;
    const status = document.createElement("p");
    status.setAttribute("role","status");
    status.setAttribute("aria-live","polite");
    const level=form.querySelector("#rseen-level");
    const deptWrap=form.querySelector("#rseen-dept-wrap");
    if(level) level.addEventListener("change",()=>{deptWrap.hidden=!level.value.startsWith("SSS");});
    const email=form.querySelector("#rseen-email");
    const password=form.querySelector("#rseen-password");
    const setBusy=(busy)=>form.querySelectorAll("button").forEach(b=>b.disabled=busy);
    form.onsubmit = async event => {
      event.preventDefault();
      setBusy(true); status.textContent="Signing in…";
      try {
        const {data,error}=await supabaseClient.auth.signInWithPassword({email:email.value.trim(),password:password.value});
        if(error) throw error;
        if(isAdmin) {
          const check=await supabaseClient.rpc("get_rseen_admin_overview");
          if(check.error) { await supabaseClient.auth.signOut(); throw new Error("This account is not an authorised RSEEN administrator."); }
        } else {
          const profile=await supabaseClient.from("student_profiles").select("user_id").eq("user_id",data.user.id).maybeSingle();
          if(profile.error) throw profile.error;
          if(!profile.data) { await supabaseClient.auth.signOut(); throw new Error("This account does not have a RSEEN student profile. Please register as a student."); }
        }
        sessionStorage.removeItem(DEMO_SESSION_KEY);
        await openPortal(portalKey);
      } catch(error) { status.textContent=error.message||"Sign-in failed. Please check your details."; status.style.color="#b42318"; setBusy(false); }
    };
    const register=form.querySelector("#rseen-register");
    const registerFields=form.querySelector("#rseen-register-fields");
    let registrationMode=false;
    if(register) register.onclick=async()=>{
      if(!registrationMode){
        registrationMode=true;registerFields.hidden=false;register.textContent="Complete Student Registration";
        form.querySelector('button[type="submit"]').hidden=true;
        password.autocomplete="new-password";password.placeholder="Create a login code (at least 8 characters)";
        form.querySelector("#rseen-fullname").required=true;level.required=true;
        status.textContent="Enter your full name, Gmail, login code and class to register.";
        return;
      }
      const fullName=form.querySelector("#rseen-fullname").value.trim();
      const classLevel=level.value;
      const department=form.querySelector("#rseen-dept")?.value||"";
      if(!fullName||!email.value.trim()||password.value.length<8||!classLevel||(classLevel.startsWith("SSS")&&!department)) {
        status.textContent="Enter your full name, Gmail, login code (at least 8 characters), class and SSS department where applicable.";
        status.style.color="#b42318"; return;
      }
      setBusy(true);status.textContent="Creating your student account…";
      try {
        const {data,error}=await supabaseClient.auth.signUp({
          email:email.value.trim(),password:password.value,
          options:{emailRedirectTo:window.location.origin,data:{full_name:fullName,class_level:classLevel,department:classLevel.startsWith("SSS")?department:null}}
        });
        if(error) throw error;
        status.style.color="green";
        status.textContent=data.session
          ?"Student account created. You can now sign in with your Gmail and login code."
          :"Registration received. Confirm your Gmail using the message sent to you, then sign in with your Gmail and login code.";
      } catch(error){status.textContent=error.message||"Registration failed.";status.style.color="#b42318";}
      finally{setBusy(false);}
    };
    form.querySelector("#rseen-reset").onclick=async()=>{
      if(!email.value.trim()){status.textContent="Enter your email address first.";return;}
      setBusy(true);
      try{const {error}=await supabaseClient.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:window.location.origin});if(error)throw error;status.textContent="If the account exists, a password-reset email has been sent.";status.style.color="green";}
      catch(error){status.textContent=error.message||"Password reset could not be requested.";status.style.color="#b42318";}
      finally{setBusy(false);}
    };
    form.querySelector("#rseen-demo").onclick=()=>{
      const code=document.createElement("input");
      code.type="password";code.inputMode="numeric";code.maxLength=8;code.placeholder="Enter temporary 8-digit code";code.required=true;
      const submit=document.createElement("button");submit.type="button";submit.className="btn btn-primary";submit.textContent="Verify demo code";
      const demoBox=document.createElement("div");demoBox.className="form-field";demoBox.append(code,submit);form.append(demoBox);
      submit.onclick=()=>{if(code.value.trim()!==TEMP_ACCESS_CODE){status.textContent="Incorrect temporary code.";status.style.color="#b42318";return;}sessionStorage.setItem(DEMO_SESSION_KEY,portalKey);openPortal(portalKey);};
    };
    wrap.append(heading,intro,form,status);
    panelContent.append(wrap);
  }

  function renderMessage(message) {
    panelContent.innerHTML = "";
    const p=document.createElement("p"); p.textContent=message; panelContent.appendChild(p);
  }

  // Secure student credentials and Google administrator sign-in are enabled.

  const PANEL_DATA = {
    overview:["monthly_sessions","session_id"], profile:["profiles","id"], "subject-selection":["subject_offerings","session_id"],
    "my-subjects":["subject_selections","student_id"], assignments:["academic_activities","activity_type"],
    tests:["academic_activities","activity_type"], examinations:["academic_activities","activity_type"],
    "learning-centre":["learning_resources","resource_type"], "external-exam-preparation":["learning_resources","exam_name"],
    results:["student_results","student_id"], rewards:["rewards","student_id"], scholarships:["scholarships","is_active"],
    certificates:["certificates","student_id"], announcements:["notifications","recipient_id"], subscription:["payments","student_id"],
    help:["support_tickets","student_id"], settings:["profiles","id"],
    students:["student_profiles","user_id"], levels:["academic_levels","id"], subjects:["subjects","id"],
    assessments:["academic_activities","id"], "question-bank":["question_bank_items","id"], courses:["learning_resources","id"],
    rankings:["student_results","id"], sessions:["monthly_sessions","id"], complaints:["support_tickets","id"],
    schools:["schools","id"], staff:["admin_memberships","user_id"], logs:["audit_logs","id"],
    security:["security_events","id"], reports:["student_results","id"], content:["website_content","id"]
  };

  async function renderSubjectSelectionPanel() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const user = session && session.user;
    if (!user) return renderMessage("Subject selection is available after student registration and payment confirmation. You can explore this dashboard in public preview mode.");
    panelContent.textContent = "Loading available subjects…";
    try {
      const [studentRes, sessionRes] = await Promise.all([
        supabaseClient.from("student_profiles").select("class_level,department").eq("user_id",user.id).maybeSingle(),
        supabaseClient.from("monthly_sessions").select("id,title,monthly_fee_ngn").eq("status","active").order("starts_on",{ascending:false}).limit(1).maybeSingle()
      ]);
      if (studentRes.error) throw studentRes.error;
      if (sessionRes.error) throw sessionRes.error;
      if (!studentRes.data) throw new Error("Complete your student profile first.");
      if (!sessionRes.data) throw new Error("There is no active monthly session.");
      const student = studentRes.data, active = sessionRes.data;
      const [offers, saved, paid] = await Promise.all([
        supabaseClient.from("subject_offerings").select("id,department,subjects(name,code)").eq("session_id",active.id).eq("class_level",student.class_level).eq("is_active",true),
        supabaseClient.from("subject_selections").select("subject_offering_id").eq("student_id",user.id).eq("session_id",active.id),
        supabaseClient.from("payments").select("id").eq("student_id",user.id).eq("session_id",active.id).eq("status","confirmed").limit(1)
      ]);
      if (offers.error) throw offers.error;
      if (saved.error) throw saved.error;
      if (paid.error) throw paid.error;
      const available = (offers.data || []).filter(x => !x.department || !student.department || x.department === student.department);
      const selected = new Set((saved.data || []).map(x => x.subject_offering_id));
      panelContent.innerHTML = "";
      const h = document.createElement("h3"); h.textContent = active.title + " — " + student.class_level;
      const p = document.createElement("p"); p.textContent = "Monthly fee: ₦" + Number(active.monthly_fee_ngn).toLocaleString("en-NG") + ". Confirmed payment is required."; 
      const form = document.createElement("form"); form.className = "auth-form";
      const count = document.createElement("p");
      const status = document.createElement("p"); status.setAttribute("role","status");
      const list = document.createElement("div"); list.style.display = "grid"; list.style.gap = "10px";
      available.forEach(item => {
        const label = document.createElement("label"); label.style.display = "flex"; label.style.gap = "10px";
        const input = document.createElement("input"); input.type = "checkbox"; input.name = "subject"; input.value = item.id; input.checked = selected.has(item.id);
        const name = item.subjects && item.subjects.name ? item.subjects.name : "Subject";
        const code = item.subjects && item.subjects.code ? " (" + item.subjects.code + ")" : "";
        label.append(input,document.createTextNode(name + code)); list.appendChild(label);
      });
      const button = document.createElement("button"); button.type = "submit"; button.className = "btn btn-primary"; button.textContent = "Save exactly 9 subjects";
      const refreshCount = () => { const n = form.querySelectorAll("input[name=subject]:checked").length; count.textContent = n + " of 9 subjects selected."; form.querySelectorAll("input[name=subject]").forEach(x => { x.disabled = n >= 9 && !x.checked; }); };
      list.addEventListener("change",refreshCount);
      form.append(count,list,button,status); panelContent.append(h,p,form); refreshCount();
      if (!paid.data || !paid.data.length) { status.textContent = "Your monthly payment must be confirmed by an administrator before saving subjects."; button.disabled = true; }
      if (!available.length) { status.textContent = "No subjects have been configured for your class in this session."; button.disabled = true; }
      form.onsubmit = async event => {
        event.preventDefault();
        const ids = Array.from(form.querySelectorAll("input[name=subject]:checked")).map(x => x.value);
        if (ids.length !== 9) { status.textContent = "Select exactly 9 subjects."; return; }
        if (!paid.data || !paid.data.length) { status.textContent = "Payment confirmation is required."; return; }
        button.disabled = true; status.textContent = "Saving…";
        try {
          const savedResult = await supabaseClient.rpc("save_rseen_subject_selections", {
            p_session_id: active.id,
            p_subject_offering_ids: ids
          });
          if (savedResult.error) throw savedResult.error;
          if (!savedResult.data?.success || savedResult.data?.selected_count !== 9) {
            throw new Error(savedResult.data?.error || "The server did not confirm all nine subject selections.");
          }
          status.textContent = "Your 9 subjects have been saved.";
          await renderSubjectSelectionPanel();
        } catch (err) { status.textContent = err.message || "Unable to save subjects."; button.disabled = false; }
      };
    } catch (err) { renderMessage(err.message || "Unable to load subject selection."); }
  }
  async function renderMySubjectsPanel() {
    const auth = await supabaseClient.auth.getSession();
    const user = auth.data.session?.user;
    if (!user) return renderAuthPanel("student");
    panelContent.textContent = "Loading your selected subjects…";
    try {
      const sessionResult = await supabaseClient.from("monthly_sessions")
        .select("id,title,starts_on,ends_on").eq("status","active")
        .order("starts_on",{ascending:false}).limit(1).maybeSingle();
      if (sessionResult.error) throw sessionResult.error;
      if (!sessionResult.data) {
        panelContent.innerHTML = "";
        const empty = document.createElement("section"); empty.className = "admin-record-card";
        const title = document.createElement("h3"); title.textContent = "No active monthly session";
        const copy = document.createElement("p"); copy.textContent = "Your selected subjects will appear here when RSEEN opens the next monthly session.";
        empty.append(title,copy); panelContent.append(empty); return;
      }
      const active = sessionResult.data;
      const result = await supabaseClient.from("subject_selections")
        .select("id,selected_at,subject_offerings!inner(class_level,department,subjects(name,code))")
        .eq("student_id",user.id).eq("session_id",active.id).order("selected_at",{ascending:true});
      if (result.error) throw result.error;
      const records = result.data || [];
      panelContent.innerHTML = "";
      const header = document.createElement("section"); header.className = "admin-record-card";
      const heading = document.createElement("h3"); heading.textContent = active.title;
      const count = document.createElement("p"); count.textContent = records.length + " of 9 selected subjects";
      const dates = document.createElement("p"); dates.textContent = "Monthly period: " + active.starts_on + " to " + active.ends_on;
      header.append(heading,count,dates); panelContent.append(header);
      const progress = document.createElement("div"); progress.style.background = "#e8edf3";
      progress.style.borderRadius = "999px"; progress.style.overflow = "hidden";
      const fill = document.createElement("span"); fill.style.display = "block"; fill.style.height = "8px";
      fill.style.width = Math.min(100,records.length / 9 * 100) + "%";
      fill.style.background = "#b88a35"; progress.append(fill); panelContent.append(progress);
      if (!records.length) {
        const empty = document.createElement("p");
        empty.textContent = "You have not selected subjects for this session yet. Open Subject Selection to choose exactly nine subjects after your payment is confirmed.";
        panelContent.append(empty);
      } else {
        const list = document.createElement("div"); list.className = "student-subject-grid";
        records.forEach((record,index) => {
          const offering = record.subject_offerings || {}; const subject = offering.subjects || {};
          const card = document.createElement("article"); card.className = "admin-record-card";
          const number = document.createElement("span"); number.className = "overview-eyebrow"; number.textContent = "SUBJECT " + String(index+1).padStart(2,"0");
          const name = document.createElement("h3"); name.textContent = subject.name || "Subject";
          const code = document.createElement("p"); code.textContent = (subject.code || "No subject code") + " · " + (offering.class_level || "Class not set") + (offering.department ? " · " + offering.department : "");
          card.append(number,name,code); list.append(card);
        });
        panelContent.append(list);
      }
      const action = document.createElement("button"); action.type = "button"; action.className = "btn btn-secondary";
      action.textContent = "Refresh selected subjects"; action.onclick = () => renderMySubjectsPanel();
      panelContent.append(action);
    } catch (error) {
      console.error("RSEEN My Subjects load failed:",error);
      renderMessage("Your selected subjects could not be loaded. " + (error.message || "Please refresh and try again."));
    }
  }

  async function renderDataPanel(panel) {
    const sessionResult=await supabaseClient.auth.getSession();
    const user=sessionResult.data.session?.user;
    if(!user) return renderAuthPanel(currentPortal===PORTALS.admin ? "admin" : "student");
    const config=PANEL_DATA[panel.id];
    if(!config) return renderMessage("This panel is being prepared for its database connection.");
    const table=config[0];
    const admin=currentPortal===PORTALS.admin;
    panelContent.innerHTML='<p>Loading live RSEEN records…</p>';
    let query=supabaseClient.from(table).select("*").limit(100);
    const studentScoped=["activity_submissions","student_results","rewards","certificates","payments","support_tickets","subject_selections","student_profiles","student_bank_details","scholarship_applications"];
    if(!admin && studentScoped.includes(table)) {
      const key=table==="student_profiles"?"user_id":table==="profiles"?"id":"student_id";
      query=query.eq(key,user.id);
    }
    if(!admin && table==="profiles") query=query.eq("id",user.id);
    if(!admin && table==="notifications") query=query.or("recipient_id.is.null,recipient_id.eq."+user.id);
    if(table==="academic_activities") {
      const activityType = panel.id==="assignments" ? "assignment" :
        panel.id==="tests" ? "test" :
        panel.id==="examinations" ? "examination" : null;
      if(activityType) query=query.eq("activity_type",activityType);
      if(!admin) query=query.eq("is_published",true);
    }
    if(table==="learning_resources" && !admin) query=query.eq("is_published",true);
    if(!admin && table==="question_bank_items") return renderMessage("Question-bank answer keys are protected. Use the published assessment panels to attempt questions.");
    const {data,error}=await query;
    if(error) return renderMessage("Could not load this panel: "+error.message);
    const records=data||[];
    panelContent.innerHTML="";
    const intro=document.createElement("p");
    intro.textContent=records.length+" record(s) loaded from "+table+".";
    panelContent.appendChild(intro);
    // Admin write actions are intentionally implemented per panel with validated fields.
    // Do not expose a generic JSON insert editor across unrelated database tables.
    if(!records.length) { const empty=document.createElement("p");empty.textContent="No records are available yet.";panelContent.appendChild(empty);return; }
    const tableEl=document.createElement("div");tableEl.style.overflowX="auto";
    const htmlTable=document.createElement("table");htmlTable.style.width="100%";htmlTable.style.borderCollapse="collapse";
    const keys=Object.keys(records[0]).filter(k=>!["answer_key","verification_code","account_number"].includes(k)).slice(0,7);
    const head=document.createElement("tr");keys.forEach(k=>{const th=document.createElement("th");th.textContent=k.replaceAll("_"," ");th.style.textAlign="left";th.style.padding="8px";head.appendChild(th);});htmlTable.appendChild(head);
    records.forEach(row=>{const tr=document.createElement("tr");keys.forEach(k=>{const td=document.createElement("td");const v=row[k];td.textContent=v===null?"—":typeof v==="object"?JSON.stringify(v):String(v);td.style.padding="8px";td.style.borderTop="1px solid #ddd";tr.appendChild(td);});htmlTable.appendChild(tr);});
    tableEl.appendChild(htmlTable);panelContent.appendChild(tableEl);
  }
  const ADMIN_MANAGER_CONFIG = {
    levels: [{title:"Academic Levels",table:"academic_levels",fields:[["code","Level code","text",true],["name","Level name","text",true],["stage","Stage","select",true,["junior_secondary","senior_secondary"]],["sort_order","Display order","number",true],["is_active","Active","boolean",false]]},
      {title:"Subjects",table:"subjects",fields:[["name","Subject name","text",true],["code","Subject code","text",true],["department","Department (optional)","select",false,["","Science","Arts","Commercial","General"]],["is_active","Active","boolean",false]]},
      {title:"Subject Offerings",table:"subject_offerings",fields:[["session_id","Monthly session ID","text",true],["subject_id","Subject ID","text",true],["class_level","Class level","select",true,["JSS1","JSS2","JSS3","SSS1","SSS2","SSS3"]],["department","Department (JSS leave blank)","select",false,["","Science","Arts","Commercial","General"]],["is_active","Active","boolean",false]]}],
    assignments:[{title:"Assignments, Tests & Examinations",table:"academic_activities",fields:[["session_id","Monthly session ID","text",true],["subject_offering_id","Subject offering ID","text",true],["activity_type","Activity type","select",true,["assignment","test","examination"]],["title","Title","text",true],["instructions","Instructions","textarea",false],["duration_minutes","Duration (minutes)","number",false],["available_from","Available from","datetime-local",false],["due_at","Deadline","datetime-local",false],["max_score","Maximum score","number",true],["is_published","Published to students","boolean",false]]}],
    "question-bank":[{title:"Question Bank",table:"question_bank_items",fields:[["session_id","Monthly session ID","text",true],["subject_offering_id","Subject offering ID","text",true],["activity_type","Assessment type","select",true,["assignment","test","examination"]],["question_text","Question","textarea",true],["question_type","Question type","select",true,["multiple_choice","short_answer","essay"]],["options","Options (JSON)","textarea",false],["answer_key","Answer key (JSON)","textarea",true],["explanation","Explanation","textarea",false],["difficulty","Difficulty","select",true,["easy","medium","hard"]],["marks","Marks","number",true],["is_approved","Approved","boolean",false],["is_active","Active","boolean",false]]}],
    courses:[{title:"Courses & Learning Resources",table:"learning_resources",fields:[["resource_type","Resource type","select",true,["course","lesson","video","document","link"]],["exam_name","Exam (optional)","text",false],["class_level","Class level","select",false,["JSS1","JSS2","JSS3","SSS1","SSS2","SSS3"]],["department","Department (optional)","select",false,["","Science","Arts","Commercial","General"]],["subject_id","Subject ID (optional)","text",false],["title","Title","text",true],["description","Description","textarea",false],["content","Learning content","textarea",false],["resource_url","Resource URL","url",false],["is_published","Published","boolean",false]]}],
    "external-exam-preparation":[{title:"External Examination Resources",table:"learning_resources",fields:[["resource_type","Resource type","select",true,["course","lesson","video","document","link"]],["exam_name","Examination name","select",true,["WAEC","NECO","JAMB","BECE","Other"]],["class_level","Class level","select",false,["JSS1","JSS2","JSS3","SSS1","SSS2","SSS3"]],["department","Department","select",false,["","Science","Arts","Commercial","General"]],["subject_id","Subject ID","text",false],["title","Title","text",true],["description","Description","textarea",false],["content","Content","textarea",false],["resource_url","Resource URL","url",false],["is_published","Published","boolean",false]]}],
    results:[{title:"Student Results & Rankings",table:"student_results",fields:[["student_id","Student user ID","text",true],["session_id","Monthly session ID","text",true],["assignment_percent","Assignment %","number",false],["test_percent","Test %","number",false],["examination_percent","Examination %","number",false],["course_percent","Course %","number",false],["overall_percent","Overall % (admin-reviewed)","number",false],["position","Position","number",false],["finalized","Finalized","boolean",false]]}],
    rewards:[{title:"Rewards & Payouts",table:"rewards",fields:[["student_id","Student user ID","text",true],["session_id","Monthly session ID","text",true],["reward_type","Reward type","select",true,["cash","scholarship","gift","champion"]],["position","Position","number",false],["amount_ngn","Amount (₦)","number",false],["description","Description","textarea",false],["payout_status","Payout status","select",true,["pending","approved","paid","rejected"]]]}],
    scholarships:[{title:"Scholarship Opportunities",table:"scholarships",fields:[["title","Scholarship title","text",true],["description","Description","textarea",false],["eligibility","Eligibility rules (JSON)","textarea",false],["award_description","Award description","textarea",false],["application_opens","Application opens","date",false],["application_closes","Application closes","date",false],["is_active","Active","boolean",false]]},
      {title:"Scholarship Applications",table:"scholarship_applications",readOnly:true}],
    certificates:[{title:"Certificates",table:"certificates",updateOnly:true,fields:[["revoked_at","Revoked at (leave blank to retain)","datetime-local",false]]}],
    sessions:[{title:"Monthly Sessions",table:"monthly_sessions",fields:[["session_code","Session code","text",true],["title","Session title","text",true],["starts_on","Start date","date",true],["ends_on","End date","date",true],["monthly_fee_ngn","Monthly fee (₦)","number",true],["status","Status","select",true,["draft","published","active","closed","archived"]]]}],
    announcements:[{title:"Student Announcements",table:"notifications",fields:[["recipient_id","Recipient user ID (blank = all students)","text",false],["title","Announcement title","text",true],["message","Message","textarea",true],["category","Category","select",true,["general","academic","payment","results","rewards","urgent"]]]}],
    complaints:[{title:"Student Support Tickets",table:"support_tickets",updateOnly:true,fields:[["status","Ticket status","select",true,["open","in_progress","resolved","closed"]]]}],
    schools:[{title:"Schools",table:"schools",fields:[["name","School name","text",true],["address","Address","textarea",false],["state","State","text",false],["contact_name","Contact name","text",false],["contact_email","Contact email","email",false],["contact_phone","Contact phone","tel",false],["is_active","Active","boolean",false]]},
      {title:"CBT Centres",table:"cbt_centres",fields:[["school_id","Linked school ID (optional)","text",false],["name","Centre name","text",true],["address","Address","textarea",true],["state","State","text",true],["contact_phone","Contact phone","tel",false],["capacity","Capacity","number",false],["is_active","Active","boolean",false]]}],
    staff:[{title:"Administrator Memberships",table:"admin_memberships",readOnly:true}],
    security:[{title:"Audit Logs",table:"audit_logs",readOnly:true},{title:"Security Events",table:"security_events",readOnly:true}],
    settings:[{title:"System Settings",table:"system_settings",keyField:"setting_key",fields:[["setting_key","Setting key","text",true],["setting_value","Setting value (JSON)","textarea",true],["description","Description","textarea",false]]},
      {title:"Website Content",table:"website_content",fields:[["content_key","Content key","text",true],["title","Title","text",true],["body","Content","textarea",false],["media_url","Media URL","url",false],["is_published","Published","boolean",false]]}]
  };

  function adminFieldControl(field, value) {
    const [name,label,type,required,options=[]]=field;
    let control;
    if(type==="select"){
      control=document.createElement("select");
      options.forEach(option=>{const o=document.createElement("option");o.value=option;o.textContent=option||"None";control.append(o);});
      control.value=value==null?"":String(value);
    } else if(type==="textarea"){
      control=document.createElement("textarea");control.rows=3;control.value=value==null?"":(typeof value==="object"?JSON.stringify(value):String(value));
    } else {
      control=document.createElement("input");control.type=type==="boolean"?"checkbox":type;
      if(type==="boolean")control.checked=value==null?false:Boolean(value);
      else control.value=value==null?"":String(value);
    }
    control.name=name;control.required=Boolean(required);control.style.width="100%";
    return {control,label};
  }

  async function renderAdminTableSection(config) {
    const section=document.createElement("section");section.className="admin-record-card";
    const heading=document.createElement("h3");heading.textContent=config.title;section.append(heading);
    const status=document.createElement("p");status.setAttribute("role","status");
    let editingId=null;
    const form=document.createElement("form");form.className="auth-form";
    const fields=config.fields||[];
    const renderForm=(record=null)=>{
      form.innerHTML="";
      editingId=record?.[config.keyField||"id"]||null;
      if(config.readOnly || (config.updateOnly && !record)){form.hidden=true;return;}
      form.hidden=false;
      fields.forEach(field=>{
        const {control,label}=adminFieldControl(field,record?.[field[0]]);
        const wrap=document.createElement("div");wrap.className="form-field";
        const lab=document.createElement("label");lab.textContent=label;wrap.append(lab,control);form.append(wrap);
      });
      const save=document.createElement("button");save.type="submit";save.className="btn btn-primary";save.textContent=editingId?"Save changes":"Add new record";
      const cancel=document.createElement("button");cancel.type="button";cancel.className="btn btn-secondary";cancel.textContent="Clear form";cancel.onclick=()=>renderForm();
      form.append(save,cancel);
    };
    renderForm();
    form.onsubmit=async event=>{
      event.preventDefault();
      const save=form.querySelector('button[type="submit"]');save.disabled=true;status.textContent="Saving…";
      try{
        const payload={};
        for(const field of fields){
          const [name,,type]=field;const el=form.elements.namedItem(name);
          let value=type==="boolean"?el.checked:el.value.trim();
          if(type==="number")value=value===""?null:Number(value);
          else if(type==="boolean")value=Boolean(value);
          else if(type==="datetime-local" && value)value=new Date(value).toISOString();
          else if(value==="")value=null;
          else if(type==="textarea" && ["options","answer_key","eligibility","setting_value"].includes(name)){if(value===null && name==="options")value=[];else if(value===null && name==="eligibility")value={};else if(value!==null){try{value=JSON.parse(value);}catch{throw new Error(name+" must contain valid JSON.");}}}
          if(field[3] && (value===null||value===""))throw new Error(field[1]+" is required.");
          payload[name]=value;
        }
        const user=(await supabaseClient.auth.getSession()).data.session.user;
        if(!editingId && ["academic_activities","question_bank_items","learning_resources","scholarships"].includes(config.table))payload.created_by=user.id;
        if(config.table==="system_settings" || config.table==="website_content")payload.updated_by=user.id;
        if(config.table==="support_tickets")payload.updated_at=new Date().toISOString();
        if(config.table==="student_results" && ["assignment_percent","test_percent","examination_percent","course_percent"].every(k=>Number.isFinite(Number(payload[k])))){
          payload.overall_percent=Number((Number(payload.assignment_percent)*0.15+Number(payload.test_percent)*0.20+Number(payload.examination_percent)*0.60+Number(payload.course_percent)*0.05).toFixed(2));
        }
        let result;
        if(config.table==="monthly_sessions"){
          result=await supabaseClient.rpc("admin_set_rseen_monthly_session",{p_session_id:editingId,p_session_code:payload.session_code,p_title:payload.title,p_starts_on:payload.starts_on,p_ends_on:payload.ends_on,p_monthly_fee_ngn:payload.monthly_fee_ngn,p_status:payload.status});
        } else if(config.table==="subject_offerings"){
          result=await supabaseClient.rpc("admin_set_rseen_subject_offering",{p_session_id:payload.session_id,p_subject_id:payload.subject_id,p_class_level:payload.class_level,p_department:payload.department,p_is_active:payload.is_active??true});
        } else {
          result=editingId?await supabaseClient.from(config.table).update(payload).eq(config.keyField||"id",editingId):await supabaseClient.from(config.table).insert(payload);
        }
        if(result.error)throw result.error;
        status.textContent=editingId?"Record updated.":"Record added.";
        await renderAdminTableSectionRefresh();
      }catch(error){status.textContent="Could not save: "+(error.message||"Please check the fields.");}
      finally{save.disabled=false;}
    };
    section.append(form,status);
    async function renderAdminTableSectionRefresh(){
      list.innerHTML="Loading "+config.table+"…";
      const response=await supabaseClient.from(config.table).select("*").limit(100);
      if(response.error){list.textContent="Could not load records: "+response.error.message;return;}
      const rows=response.data||[];list.innerHTML="";
      const count=document.createElement("p");count.textContent=rows.length+" record(s)";list.append(count);
      if(!rows.length){const empty=document.createElement("p");empty.textContent="No records yet. Use the form above to add one.";list.append(empty);return;}
      rows.forEach(row=>{
        const card=document.createElement("article");card.className="admin-record-card";
        const keys=Object.keys(row).filter(k=>!["answer_key","account_number","verification_code"].includes(k)).slice(0,6);
        keys.forEach(key=>{const p=document.createElement("p");let value=row[key];p.textContent=key.replaceAll("_"," ")+": "+(value==null?"—":typeof value==="object"?JSON.stringify(value):String(value));card.append(p);});
        const rowKey=row[config.keyField||"id"];
        if(!config.readOnly && rowKey){
          const actions=document.createElement("div");actions.className="admin-action-row";
          const edit=document.createElement("button");edit.type="button";edit.className="btn btn-secondary";edit.textContent="Edit";
          edit.onclick=()=>{renderForm(row);form.scrollIntoView({behavior:"smooth",block:"start"});};
          actions.append(edit);
          if(fields.some(f=>f[0]==="is_active")){
            const toggle=document.createElement("button");toggle.type="button";toggle.className="btn btn-secondary";toggle.textContent=row.is_active?"Deactivate":"Activate";
            toggle.onclick=async()=>{toggle.disabled=true;const update=await supabaseClient.from(config.table).update({is_active:!row.is_active}).eq("id",row.id);if(update.error){status.textContent="Update failed: "+update.error.message;toggle.disabled=false;}else await renderAdminTableSectionRefresh();};
            actions.append(toggle);
          }
          card.append(actions);
        }
        list.append(card);
      });
    }
    const list=document.createElement("div");section.append(list);
    await renderAdminTableSectionRefresh();
    return section;
  }

  async function renderAdminManager(panel) {
    panelContent.innerHTML="";
    const configs=ADMIN_MANAGER_CONFIG[panel.id];
    if(!configs){renderMessage("This panel does not yet have a safe management workflow.");return;}
    const intro=document.createElement("p");intro.textContent="Changes here are saved to the secure RSEEN database. Only authorised administrators can manage these records.";panelContent.append(intro);
    for(const config of configs){
      const section=await renderAdminTableSection(config);
      panelContent.append(section);
    }
  }

  async function renderAdminStudents() {
    panelContent.innerHTML="<p>Loading student accounts…</p>";
    const result=await supabaseClient.from("student_profiles").select("user_id,student_code,class_level,department,school_name,created_at").order("created_at",{ascending:false}).limit(200);
    if(result.error){renderMessage("Unable to load students: "+result.error.message);return;}
    const profileResult=result.data.length?await supabaseClient.from("profiles").select("id,full_name,phone,avatar_url,account_status").in("id",result.data.map(x=>x.user_id)):{data:[],error:null};
    if(profileResult.error){renderMessage("Unable to load student account details: "+profileResult.error.message);return;}
    const profileMap=new Map((profileResult.data||[]).map(p=>[p.id,p]));
    panelContent.innerHTML="";
    const intro=document.createElement("p");intro.textContent=result.data.length+" student(s). Account suspension changes are applied to the student profile status; authentication account deletion is not exposed in this browser.";panelContent.append(intro);
    result.data.forEach(student=>{
      const profile=profileMap.get(student.user_id)||{};
      const card=document.createElement("article");card.className="admin-record-card";
      const name=document.createElement("strong");name.textContent=profile.full_name||student.student_code;card.append(name);
      const details=document.createElement("p");details.textContent=(student.student_code||"No code")+" · "+student.class_level+(student.department?" / "+student.department:"")+" · "+(student.school_name||"School not supplied");card.append(details);
      const contact=document.createElement("p");contact.textContent=profile.phone||"No phone supplied";card.append(contact);
      const state=document.createElement("p");state.textContent="Account status: "+(profile.account_status||"active");card.append(state);
      const button=document.createElement("button");button.type="button";button.className="btn btn-secondary";button.textContent=profile.account_status==="suspended"?"Reactivate student":"Suspend student";
      button.onclick=async()=>{button.disabled=true;const next=profile.account_status==="suspended"?"active":"suspended";const update=await supabaseClient.from("profiles").update({account_status:next}).eq("id",student.user_id);if(update.error){state.textContent="Could not update status: "+update.error.message;button.disabled=false;}else{state.textContent="Account status: "+next;button.textContent=next==="suspended"?"Reactivate student":"Suspend student";button.disabled=false;profile.account_status=next;}};
      card.append(button);panelContent.append(card);
    });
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

  const PANEL_GUIDANCE = {
student:{
overview:["Your academic command centre","Check monthly progress, subjects, payment status and deadlines. Start with any task marked pending."],
profile:["Your student identity","Keep your name and school details accurate. Your class, department and student code are protected identity details."],
"subject-selection":["Choose your nine monthly subjects","Select exactly nine subjects for your class and department. An active session and confirmed payment are required to save."],
"my-subjects":["Your personal subject library","Use each subject as your learning home. Review objectives, materials, activities and progress."],
assignments:["Practice and demonstrate understanding","Read instructions and deadlines before submitting. Save your work and confirm its submission status."],
tests:["Check what you have learned","Attempt tests in a quiet place with a stable connection. Use released feedback to improve."],
examinations:["Your formal monthly assessment","Read the instructions and time limit before starting. Submit your own work and avoid refreshing during an exam."],
"learning-centre":["Learn at your own pace","Search resources by class and subject. Study the materials before attempting assessments."],
"external-exam-preparation":["Prepare for external examinations","Choose an examination, practise by subject and topic, then target areas where your scores are weakest."],
results:["Understand your academic performance","Track assignments 15%, tests 20%, examinations 60% and courses 5%. Use feedback to plan your next study session."],
rewards:["Celebrate your academic progress","Check ranking and eligibility. Share bank details only through the secure platform when requested."],
scholarships:["Explore scholarship opportunities","Read eligibility rules and deadlines before applying. Submit accurate information and keep your application reference."],
certificates:["Your verified achievements","Check your name, class and session. Use the certificate verification details when sharing an issued certificate."],
announcements:["Important RSEEN updates","Check notices for deadlines, payment updates, results, rewards and messages."],
subscription:["Your monthly access and payment","Review the active session and ₦500 fee. Submit proof through the official process and wait for confirmation."],
help:["Get assistance from RSEEN","Describe the issue clearly, choose the correct category and include relevant evidence. Keep your ticket reference."],
settings:["Protect your account","Use a strong private login code. Never share it and always sign out on shared devices."]
},
admin:{
overview:["Your platform command centre","Review student activity, payment queues, active sessions and subject configuration. Resolve urgent setup issues first."],
students:["Manage student records responsibly","Verify identity and class placement before action. Keep private student information confidential."],
levels:["Configure levels and subjects","Maintain JSS1–JSS3, SSS1–SSS3, SSS departments and subject offerings. Check class and session before publishing."],
assignments:["Manage assignments and assessments","Set instructions, marks, schedules, durations and grading rules. Test the student experience before release."],
"question-bank":["Maintain a reliable question bank","Tag questions by class, subject, topic, difficulty and session. Review accuracy and answer keys before approval."],
courses:["Organise learning materials","Use clear titles, objectives and class/subject tags. Check links and files before publishing."],
results:["Review results before release","Check missing submissions, marking consistency and the approved 15/20/60/5 weighting."],
rewards:["Manage awards and payouts transparently","Confirm eligibility and payout details securely. Record each approval and payment outcome."],
scholarships:["Oversee scholarship applications","Publish transparent criteria and deadlines. Review applications consistently and document decisions."],
certificates:["Issue trustworthy certificates","Verify student identity, approved results and eligibility before issuing a unique certificate."],
subscription:["Review monthly payments","Match proof and reference details before confirming or rejecting a payment. Do not rely on screenshots alone."],
sessions:["Control the monthly academic cycle","Set the 1st–20th dates and ₦500 fee. Activate only after subjects and activities are ready."],
"external-exam-preparation":["Manage external exam preparation","Organise lawful resources by exam, class, subject and topic. Check quality and permissions before publishing."],
announcements:["Communicate clearly with students","Use a specific title, audience and deadline. Preview messages before sending."],
complaints:["Resolve student support cases","Prioritise urgent access, payment and exam issues. Keep responses respectful and documented."],
schools:["Coordinate schools and CBT centres","Verify centre contacts, location, capacity and availability before listing a venue."],
staff:["Control staff permissions","Give each staff member only the access needed for their role. Review access regularly."],
security:["Protect the platform and maintain accountability","Review security events and audit records when investigating important actions. Restrict evidence to authorised staff."],
settings:["Configure platform-wide rules carefully","Change one setting at a time, document why and test its effect before wider use."]
}
};
function addPanelGuidance(panel) {
  const portal = currentPortal === PORTALS.admin ? "admin" : "student";
  const guidance = PANEL_GUIDANCE[portal]?.[panel.id];
  if (!guidance || !panelContent) return;
  const hero = document.createElement("section");
  hero.className = "panel-guidance";
  const kicker = document.createElement("span");
  kicker.className = "panel-guidance-kicker";
  kicker.textContent = portal === "admin" ? "RSEEN ADMINISTRATION" : "YOUR LEARNING SPACE";
  const title = document.createElement("h3");
  title.textContent = guidance[0];
  const copy = document.createElement("p");
  copy.textContent = guidance[1];
  const tip = document.createElement("div");
  tip.className = "panel-guidance-tip";
  const label = document.createElement("strong");
  label.textContent = "RECOMMENDED NEXT STEP";
  const text = document.createElement("span");
  text.textContent = portal === "student"
    ? "Complete the task on this page, then check your progress and notifications."
    : "Verify records and settings on this page before publishing or approving changes.";
  tip.append(label,text);
  hero.append(kicker,title,copy,tip);
  panelContent.insertBefore(hero,panelContent.firstChild);
}

  function renderDashboardOverview(portal, data) {
    const isAdmin = portal === "admin";
    panelContent.innerHTML = "";
    const root = document.createElement("div");
    root.className = "dashboard-overview";
    const hero = document.createElement("section");
    hero.className = "overview-hero " + (isAdmin ? "overview-hero-admin" : "overview-hero-student");
    const copy = document.createElement("div");
    copy.className = "overview-hero-copy";
    const eyebrow = document.createElement("span");
    eyebrow.className = "overview-eyebrow";
    eyebrow.textContent = isAdmin ? "RSEEN CONTROL CENTRE" : "YOUR LEARNING SPACE";
    const heading = document.createElement("h2");
    heading.textContent = isAdmin ? "Good to see you, Administrator." : "Welcome to your learning journey.";
    const description = document.createElement("p");
    description.textContent = isAdmin
      ? "Your platform at a glance. Monitor students, payments, academic sessions and the work that needs attention."
      : "Your learning progress, monthly activity and academic information in one clear place. Take your next step with confidence.";
    const status = document.createElement("span");
    status.className = "overview-live-status";
    status.textContent = "● Secure account connected";
    copy.append(eyebrow, heading, description, status);
    const mark = document.createElement("div");
    mark.className = "overview-hero-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = isAdmin ? "✦" : "✧";
    hero.append(copy, mark);
    root.appendChild(hero);

    const stats = isAdmin ? [
      ["Registered students", data.students_total, "♙", "All student accounts"],
      ["Pending payments", data.payments_pending, "₦", "Awaiting review"],
      ["Confirmed payments", data.payments_confirmed, "✓", "Verified payments"],
      ["Rejected payments", data.payments_rejected, "!", "Payment decisions"],
      ["Active sessions", data.active_sessions, "◷", "Open academic cycles"],
      ["Active subjects", data.subjects_active, "▤", "Available subjects"],
      ["Subject offerings", data.subject_offerings, "⌘", "Configured class options"],
      ["Subject selections", data.subject_selections, "✓", "Student selections"]
    ] : [
      ["Student code", data.student_code || "Pending", "♙", "Your RSEEN identity"],
      ["Academic level", data.class_level || "Not assigned", "▤", data.department || "Department not set"],
      ["Monthly session", data.session_title || "No active session", "◷", "Current learning cycle"],
      ["Payment status", data.payment_status || "Not paid", "₦", "Monthly subscription"],
      ["Selected subjects", data.selected_subject_count ?? 0, "✓", "Your monthly subjects"],
      ["Learning access", data.payment_status === "confirmed" ? "Active" : "Pending", "✦", "Based on payment confirmation"]
    ];
    const statGrid = document.createElement("div");
    statGrid.className = "overview-stat-grid";
    stats.forEach(([label, value, symbol, detail], index) => {
      const card = document.createElement("article");
      card.className = "overview-stat-card" + (index === 1 && isAdmin ? " overview-stat-highlight" : "");
      const top = document.createElement("div");
      top.className = "overview-stat-top";
      const icon = document.createElement("span");
      icon.className = "overview-stat-icon";
      icon.textContent = symbol;
      const caption = document.createElement("span");
      caption.className = "overview-stat-label";
      caption.textContent = label;
      top.append(icon, caption);
      const number = document.createElement("strong");
      number.className = "overview-stat-value";
      number.textContent = value === null || value === undefined || value === "" ? "—" : String(value);
      const foot = document.createElement("span");
      foot.className = "overview-stat-detail";
      foot.textContent = detail;
      card.append(top, number, foot);
      statGrid.appendChild(card);
    });
    root.appendChild(statGrid);

    const lower = document.createElement("div");
    lower.className = "overview-lower-grid";
    const focus = document.createElement("section");
    focus.className = "overview-feature-card";
    const focusKicker = document.createElement("span");
    focusKicker.className = "overview-section-kicker";
    focusKicker.textContent = isAdmin ? "ADMINISTRATOR PRIORITIES" : "YOUR NEXT STEPS";
    const focusTitle = document.createElement("h3");
    focusTitle.textContent = isAdmin ? "Keep the platform moving" : "Make progress this month";
    const focusText = document.createElement("p");
    focusText.textContent = isAdmin
      ? "Review pending payments, keep the monthly session configured, and make sure the correct subjects and learning activities are published."
      : "Confirm your monthly payment, select your nine subjects when enrolment opens, and complete your assignments, tests and examinations before the monthly deadline.";
    const actionRow = document.createElement("div");
    actionRow.className = "overview-action-row";
    const actions = isAdmin
      ? [["students","Student records"],["subscription","Review payments"],["sessions","Monthly sessions"],["levels","Academic setup"]]
      : [["subject-selection","Choose subjects"],["assignments","Assignments"],["tests","Tests"],["results","My results"]];
    actions.forEach(([id, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "overview-action-button";
      button.textContent = label + " →";
      button.addEventListener("click", () => {
        const target = currentPortal && currentPortal.panels.find(item => item.id === id);
        if (target) selectPanel(target);
      });
      actionRow.appendChild(button);
    });
    focus.append(focusKicker, focusTitle, focusText, actionRow);

    const side = document.createElement("section");
    side.className = "overview-side-card";
    const sideKicker = document.createElement("span");
    sideKicker.className = "overview-section-kicker";
    sideKicker.textContent = isAdmin ? "PLATFORM SNAPSHOT" : "MONTHLY CHECK-IN";
    const sideTitle = document.createElement("h3");
    sideTitle.textContent = isAdmin ? "Your operating checklist" : "Stay on track";
    const checklist = document.createElement("ul");
    checklist.className = "overview-checklist";
    const items = isAdmin
      ? [
          ["Payment queue", Number(data.payments_pending || 0) ? "Needs review" : "No pending payments", Number(data.payments_pending || 0) > 0],
          ["Academic sessions", Number(data.active_sessions || 0) ? "Session available" : "Set up a session", !Number(data.active_sessions || 0)],
          ["Subject catalogue", Number(data.subjects_active || 0) ? "Subjects configured" : "Add active subjects", !Number(data.subjects_active || 0)]
        ]
      : [
          ["Monthly payment", data.payment_status || "Not paid", data.payment_status !== "confirmed"],
          ["Subject selection", String(data.selected_subject_count ?? 0) + " of 9 selected", Number(data.selected_subject_count || 0) !== 9],
          ["Academic level", data.class_level || "Not assigned", !data.class_level]
        ];
    items.forEach(([label, value, needsAttention]) => {
      const li = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "overview-check-dot " + (needsAttention ? "is-pending" : "is-complete");
      dot.setAttribute("aria-hidden", "true");
      const words = document.createElement("span");
      words.className = "overview-check-copy";
      const strong = document.createElement("strong");
      strong.textContent = label;
      const small = document.createElement("small");
      small.textContent = value;
      words.append(strong, small);
      li.append(dot, words);
      checklist.appendChild(li);
    });
    side.append(sideKicker, sideTitle, checklist);
    lower.append(focus, side);
    root.appendChild(lower);
    const note = document.createElement("p");
    note.className = "overview-data-note";
    note.textContent = isAdmin
      ? "Figures are supplied by the protected RSEEN administrator summary."
      : "Your summary is loaded from your secure student account. Information updates when the dashboard is refreshed.";
    root.appendChild(note);
    panelContent.appendChild(root);
  }


  async function renderManualQuestionBankPanel(preselectedType = null) {
    panelContent.innerHTML="";
    const intro=document.createElement("p");
    intro.textContent="Create questions manually without ChatGPT. Manual questions are stored separately from ChatGPT-generated assignments, tests and examinations. New questions remain unapproved until an administrator reviews them.";
    const form=document.createElement("form");form.className="auth-form admin-record-card";
    const status=document.createElement("p");status.setAttribute("role","status");
    const field=(labelText,type="text",required=true)=>{
      const wrap=document.createElement("div");wrap.className="form-field";
      const label=document.createElement("label");label.textContent=labelText;
      const input=document.createElement(type==="textarea"?"textarea":"input");
      if(type!=="textarea")input.type=type;
      input.required=required;input.style.width="100%";wrap.append(label,input);form.append(wrap);return input;
    };
    const selectField=(labelText,options)=>{
      const wrap=document.createElement("div");wrap.className="form-field";
      const label=document.createElement("label");label.textContent=labelText;
      const select=document.createElement("select");select.required=true;select.style.width="100%";
      options.forEach(([value,labelText])=>{const option=document.createElement("option");option.value=value;option.textContent=labelText;select.append(option);});
      wrap.append(label,select);form.append(wrap);return select;
    };
    const sessionSelect=selectField("Monthly session",[]);
    const offeringSelect=selectField("Class and subject",[]);
    const activity=selectField("Assessment category",[["assignment","Assignment"],["test","Test"],["examination","Examination"]]);
    if(preselectedType) activity.value=preselectedType;
    const questionType=selectField("Question format",[["multiple_choice","Multiple choice"],["short_answer","Short answer"],["essay","Essay"]]);
    const question=field("Question text","textarea");
    const optionFields=["Option A","Option B","Option C","Option D"].map(label=>field(label,"text",false));
    const answer=field("Correct answer / marking guide","textarea");
    const explanation=field("Explanation (optional)","textarea",false);
    const difficulty=selectField("Difficulty",[["easy","Easy"],["medium","Medium"],["hard","Hard"]]);
    const marks=field("Marks","number");marks.min="1";marks.value="1";
    const submit=document.createElement("button");submit.type="submit";submit.className="btn btn-primary";submit.textContent="Save Manual Question";
    form.append(submit,status);
    const optionWraps=optionFields.map(x=>x.parentElement);
    const updateOptions=()=>{optionWraps.forEach(w=>w.hidden=questionType.value!=="multiple_choice");};
    questionType.addEventListener("change",updateOptions);updateOptions();
    panelContent.append(intro,form);
    const [sessions,offerings]=await Promise.all([
      supabaseClient.from("monthly_sessions").select("id,title,status").order("starts_on",{ascending:false}).limit(30),
      supabaseClient.from("subject_offerings").select("id,class_level,department,session_id,subjects(name)").eq("is_active",true).limit(500)
    ]);
    if(sessions.error||offerings.error){status.textContent="Could not load sessions or subjects: "+(sessions.error||offerings.error).message;return;}
    (sessions.data||[]).forEach(row=>{const o=document.createElement("option");o.value=row.id;o.textContent=row.title+(row.status==="active"?" (Active)":"");sessionSelect.append(o);});
    const refreshOfferings=()=>{
      offeringSelect.innerHTML="";
      const rows=(offerings.data||[]).filter(row=>row.session_id===sessionSelect.value);
      rows.forEach(row=>{const o=document.createElement("option");o.value=row.id;o.textContent=row.class_level+(row.department?" • "+row.department:"")+" • "+(row.subjects?.name||"Subject");offeringSelect.append(o);});
      if(!rows.length){const o=document.createElement("option");o.value="";o.textContent="No active subject offerings in this session";offeringSelect.append(o);}
    };
    sessionSelect.addEventListener("change",refreshOfferings);refreshOfferings();
    submit.disabled=!sessionSelect.value||!offeringSelect.value;
    sessionSelect.addEventListener("change",()=>{submit.disabled=!sessionSelect.value||!offeringSelect.value;});
    offeringSelect.addEventListener("change",()=>{submit.disabled=!sessionSelect.value||!offeringSelect.value;});
    form.addEventListener("submit",async event=>{
      event.preventDefault();submit.disabled=true;status.textContent="Saving manual question…";
      const choices=questionType.value==="multiple_choice"?optionFields.map(x=>x.value.trim()):[];
      if(questionType.value==="multiple_choice"&&choices.some(x=>!x)){status.textContent="Enter all four multiple-choice options.";submit.disabled=false;return;}
      const {data:{session}}=await supabaseClient.auth.getSession();
      const saved=await supabaseClient.from("question_bank_items").insert({
        session_id:sessionSelect.value,subject_offering_id:offeringSelect.value,activity_type:activity.value,
        question_text:question.value.trim(),question_type:questionType.value,options:choices,
        answer_key:{answer:answer.value.trim()},explanation:explanation.value.trim()||null,
        difficulty:difficulty.value,marks:Number(marks.value),is_approved:false,is_active:true,
        created_by:session?.user?.id||null
      });
      if(saved.error){status.textContent="Question not saved: "+saved.error.message;submit.disabled=false;return;}
      status.textContent="Manual question saved as Pending Approval. It remains separate from ChatGPT-generated content.";
      question.value="";optionFields.forEach(x=>x.value="");answer.value="";explanation.value="";
      submit.disabled=false;await loadManualQuestionQueue();
    });
    const queueTitle=document.createElement("h3");queueTitle.textContent="Manual questions — review and approval";panelContent.append(queueTitle);
    await loadManualQuestionQueue();
  }

  async function loadManualQuestionQueue(){
    const old=panelContent.querySelector("#manual-question-queue");if(old)old.remove();
    const queue=document.createElement("div");queue.id="manual-question-queue";
    const result=await supabaseClient.from("question_bank_items")
      .select("id,question_text,activity_type,question_type,difficulty,marks,is_approved,is_active,created_at")
      .order("created_at",{ascending:false}).limit(100);
    if(result.error){const p=document.createElement("p");p.textContent="Could not load manual questions: "+result.error.message;queue.append(p);panelContent.append(queue);return;}
    if(!result.data?.length){const p=document.createElement("p");p.textContent="No manually added questions yet.";queue.append(p);}
    (result.data||[]).forEach(item=>{
      const card=document.createElement("section");card.className="admin-record-card";
      const q=document.createElement("p");q.textContent=item.question_text;card.append(q);
      const meta=document.createElement("p");meta.textContent=item.activity_type.toUpperCase()+" • "+item.question_type.replace("_"," ")+" • "+item.difficulty+" • "+item.marks+" mark(s) • "+(item.is_approved?"Approved":"Pending approval");card.append(meta);
      const actions=document.createElement("div");actions.className="admin-action-row";
      const approve=document.createElement("button");approve.type="button";approve.className="btn btn-secondary";approve.textContent=item.is_approved?"Revoke approval":"Approve";
      approve.onclick=async()=>{approve.disabled=true;const {data:{session}}=await supabaseClient.auth.getSession();const update=await supabaseClient.from("question_bank_items").update({is_approved:!item.is_approved,reviewed_by:session?.user?.id||null,reviewed_at:new Date().toISOString()}).eq("id",item.id);if(update.error){meta.textContent="Approval update failed: "+update.error.message;approve.disabled=false;}else await loadManualQuestionQueue();};
      const active=document.createElement("button");active.type="button";active.className="btn btn-secondary";active.textContent=item.is_active?"Deactivate":"Reactivate";
      active.onclick=async()=>{active.disabled=true;const update=await supabaseClient.from("question_bank_items").update({is_active:!item.is_active}).eq("id",item.id);if(update.error){meta.textContent="Status update failed: "+update.error.message;active.disabled=false;}else await loadManualQuestionQueue();};
      actions.append(approve,active);card.append(actions);queue.append(card);
    });
    panelContent.append(queue);
  }

  async function renderAiSettingsPanel() {
    panelContent.innerHTML="";
    const intro=document.createElement("p");
    intro.textContent="Control the ChatGPT question-generation service for the entire RSEEN platform. This switch affects ChatGPT generation and student access to ChatGPT-generated assessments only. It does not disable or change the separate Manual Question Bank.";
    const card=document.createElement("section");card.className="admin-record-card";
    const title=document.createElement("h3");title.textContent="ChatGPT Question Generation";
    const state=document.createElement("p");state.setAttribute("role","status");state.textContent="Loading ChatGPT settings…";
    const toggle=document.createElement("button");toggle.type="button";toggle.className="btn btn-primary";toggle.disabled=true;
    const help=document.createElement("p");help.textContent="ON: authorised admins can use ChatGPT to generate assignments, tests and examinations, and students can access approved content. OFF: generation is blocked securely and ChatGPT-generated assessments are hidden from students.";
    card.append(title,state,toggle,help);panelContent.append(intro,card);
    const {data:{session}}=await supabaseClient.auth.getSession();
    if(!session?.user){state.textContent="Sign in with the authorised administrator account.";return;}
    const read=await supabaseClient.from("system_settings").select("setting_value").eq("setting_key","ai_assessments_enabled").maybeSingle();
    if(read.error){state.textContent="Could not load ChatGPT settings: "+read.error.message;return;}
    let enabled=read.data ? read.data.setting_value===true || read.data.setting_value==="true" : false;
    const paint=()=>{state.textContent="ChatGPT question generation is currently "+(enabled?"ON":"OFF")+".";
      state.style.color=enabled?"#16794b":"#b42318";toggle.textContent=enabled?"Turn ChatGPT OFF":"Turn ChatGPT ON";
      toggle.className=enabled?"btn btn-secondary":"btn btn-primary";};
    paint();toggle.disabled=false;
    toggle.addEventListener("click",async()=>{
      toggle.disabled=true;state.textContent="Saving ChatGPT setting…";
      const next=!enabled;
      const saved=await supabaseClient.from("system_settings").upsert({
        setting_key:"ai_assessments_enabled",setting_value:next,
        description:"Controls whether ChatGPT-powered RSEEN assignment, test and examination generation and student access are enabled.",
        updated_by:session.user.id,updated_at:new Date().toISOString()
      },{onConflict:"setting_key"});
      if(saved.error){state.textContent="Setting was not changed: "+saved.error.message;toggle.disabled=false;return;}
      enabled=next;paint();toggle.disabled=false;
    });
  }

  async function renderChatGptQuestionGenerator(activeType = "assignment") {
    panelContent.innerHTML = "";
    const aiState=await supabaseClient.from("system_settings").select("setting_value").eq("setting_key","ai_assessments_enabled").maybeSingle();
    const aiEnabled=!aiState.error && aiState.data && (aiState.data.setting_value===true || aiState.data.setting_value==="true");
    if(!aiEnabled){
      const notice=document.createElement("section");notice.className="admin-record-card";
      notice.textContent=aiState.error?"ChatGPT availability could not be checked. You can still add and publish questions manually.":"ChatGPT is currently OFF. You can still add and publish questions manually; manual questions do not use API credits.";
      panelContent.append(notice);
    }
    const intro = document.createElement("p");
    intro.textContent = "ChatGPT is the sole automatic question-generation service for RSEEN assignments, tests and examinations. Choose this panel's assessment type, enter the details, generate the content, then review and approve it before students can access it.";
    panelContent.append(intro);
    const form = document.createElement("form");
    form.className = "auth-form admin-record-card";
    const status = document.createElement("p");
    status.setAttribute("role","status");
    const addField = (labelText, name, type, options = [], required = true) => {
      const wrap = document.createElement("div"); wrap.className = "form-field";
      const label = document.createElement("label"); label.textContent = labelText;
      let input;
      if (type === "select") {
        input = document.createElement("select");
        options.forEach(value => { const option=document.createElement("option"); option.value=value; option.textContent=value; input.append(option); });
      } else {
        input = document.createElement("input"); input.type=type;
      }
      input.name=name; input.required=required; input.style.width="100%";
      wrap.append(label,input); form.append(wrap); return input;
    };
    const type = { value: activeType };
    const level = addField("Academic level", "class_level", "select", ["JSS 1","JSS 2","JSS 3","SSS 1","SSS 2","SSS 3"]);
    const dept = addField("SSS department (leave All SSS departments to include everyone)", "department", "select", ["","Science","Arts","Commercial","General"], false);
    const subject = addField("Subject", "subject_name", "text");
    const topic = addField("Topic (optional)", "topic", "text", [], false);
    const difficulty = addField("Difficulty", "difficulty", "select", ["standard","easy","challenging"]);
    const count = addField("Number of questions/tasks", "question_count", "number");
    count.min="1"; count.max="100"; count.value=activeType==="exam"?"40":activeType==="test"?"20":"9";
    const duration = addField("Time limit in minutes (0 for assignment)", "duration_minutes", "number");
    duration.min="0"; duration.max="240"; duration.value=activeType==="exam"?"60":activeType==="test"?"20":"0";
    const updateDefaults = () => {
      dept.disabled = level.value.startsWith("JSS");
      if (dept.disabled) dept.value = "General";
    };
    level.addEventListener("change",updateDefaults);
    updateDefaults();
    const submit = document.createElement("button"); submit.type="submit"; submit.className="btn btn-primary"; submit.textContent="Generate with ChatGPT";
    submit.disabled=!aiEnabled;
    const manualButton=document.createElement("button");manualButton.type="button";manualButton.className="btn btn-secondary";manualButton.textContent="Add questions manually";
    manualButton.addEventListener("click",()=>renderManualQuestionBankPanel(activeType==="exam"?"examination":activeType));
    form.append(submit,status);
    form.addEventListener("submit", async event => {
      event.preventDefault(); submit.disabled=true; status.textContent="ChatGPT is preparing the questions and saving them for review…";
      try {
        const activeSession = await supabaseClient.from("monthly_sessions")
          .select("id").eq("status","active").maybeSingle();
        if(activeSession.error) throw activeSession.error;
        if(!activeSession.data?.id) throw new Error("Create or activate the current monthly session before generating this assessment.");
        const payload = {
          generation_type:activeType, class_level:level.value,
          department:level.value.startsWith("SSS") && dept.value ? dept.value : null,
          subject_name:subject.value.trim(), topic:topic.value.trim(),
          difficulty:difficulty.value, question_count:Number(count.value),
          duration_minutes:Number(duration.value), session_id:activeSession.data.id
        };
        const { data, error } = await supabaseClient.functions.invoke("rseen-ai-generator",{body:payload});
        if (error) {
          let message = error.message || "ChatGPT generation failed.";
          try { const context=error.context; if(context?.json){const body=await context.json();message=body.error||message;} } catch {}
          throw new Error(message);
        }
        if (data?.error) throw new Error(data.error);
        status.textContent = "Generated successfully and saved as Pending Review. Students cannot see it yet.";
        status.style.color="green";
        await loadAiReviewQueue(activeType);
      } catch(error) {
        const rawMessage=error.message || "ChatGPT generation failed. Please try again.";
        status.textContent=/credit|billing|spend.?limit|usage.?limit|insufficient_quota/i.test(rawMessage)
          ?"ChatGPT is temporarily unavailable because API credits or usage limits are exhausted. You can still add questions manually using the button below; manual questions do not require AI credits."
          :rawMessage;
        status.style.color="#b42318";
      } finally { submit.disabled=false; }
    });
    panelContent.append(form,manualButton);
    const queueTitle=document.createElement("h3"); queueTitle.textContent="ChatGPT content review queue"; panelContent.append(queueTitle);
    await loadAiReviewQueue(activeType);
  }

  async function loadAiReviewQueue(activeType) {
    const oldQueue=panelContent.querySelector("#ai-review-queue"); if(oldQueue) oldQueue.remove();
    const queue=document.createElement("div"); queue.id="ai-review-queue";
    const response=await supabaseClient.from("ai_generated_content")
      .select("id,generation_type,title,class_level,department,subject_name,topic,content,status,created_at")
      .eq("generation_type",activeType).order("created_at",{ascending:false}).limit(50);
    if(response.error){const error=document.createElement("p");error.textContent="Could not load review queue: "+response.error.message;queue.append(error);panelContent.append(queue);return;}
    if(!response.data.length){const empty=document.createElement("p");empty.textContent="No ChatGPT-generated content yet.";queue.append(empty);}
    for(const item of response.data){
      const card=document.createElement("section");card.className="admin-record-card";
      const title=document.createElement("h3");title.textContent=item.title;card.append(title);
      const meta=document.createElement("p");meta.textContent=item.generation_type.toUpperCase()+" • "+item.class_level+(item.department?" • "+item.department:"")+" • "+item.subject_name+" • "+item.status.replace("_"," ");card.append(meta);
      const preview=document.createElement("pre");preview.style.whiteSpace="pre-wrap";preview.style.overflowWrap="anywhere";
      preview.textContent=JSON.stringify(item.content,null,2);card.append(preview);
      const keyResult=await supabaseClient.from("ai_generated_answer_keys").select("answer_key").eq("content_id",item.id).maybeSingle();
      if(!keyResult.error && keyResult.data){
        const details=document.createElement("details");
        const summary=document.createElement("summary");summary.textContent="View confidential answer key / marking guide";
        const key=document.createElement("pre");key.style.whiteSpace="pre-wrap";key.style.overflowWrap="anywhere";key.textContent=JSON.stringify(keyResult.data.answer_key,null,2);
        details.append(summary,key);card.append(details);
      }
      if(item.status==="pending_review"){
        const actions=document.createElement("div");actions.className="admin-action-row";
        [["approved","Approve & publish to students"],["rejected","Reject"]].forEach(([decision,label])=>{
          const button=document.createElement("button");button.type="button";button.className="btn "+(decision==="approved"?"btn-primary":"btn-secondary");button.textContent=label;
          button.addEventListener("click",async()=>{
            actions.querySelectorAll("button").forEach(b=>b.disabled=true);
            const {data:{session}}=await supabaseClient.auth.getSession();
            const update=await supabaseClient.from("ai_generated_content").update({
              status:decision, reviewed_by:session.user.id, reviewed_at:new Date().toISOString(), updated_at:new Date().toISOString()
            }).eq("id",item.id);
            if(update.error){meta.textContent="Could not save review: "+update.error.message;actions.querySelectorAll("button").forEach(b=>b.disabled=false);}
            else{meta.textContent=item.generation_type.toUpperCase()+" • "+item.class_level+" • "+item.subject_name+" • "+decision;actions.remove();}
          });
          actions.append(button);
        });
        card.append(actions);
      }
      queue.append(card);
    }
    panelContent.append(queue);
  }

  async function renderStudentAiContentPanel(panelId) {
    panelContent.innerHTML="";
    const {data:{session}}=await supabaseClient.auth.getSession();
    if(!session?.user){renderMessage("Please sign in to view your learning materials.");return;}
    const profile=await supabaseClient.from("student_profiles").select("class_level,department").eq("user_id",session.user.id).maybeSingle();
    if(profile.error || !profile.data){renderMessage("Your student class information could not be loaded.");return;}
    const typeMap={assignments:"assignment",tests:"test",examinations:"examination"};
    const kind=typeMap[panelId];
    const activeSession=await supabaseClient.from("monthly_sessions").select("id,title").eq("status","active").maybeSingle();
    if(activeSession.error || !activeSession.data){renderMessage("There is no active monthly session yet.");return;}
    const selections=await supabaseClient.from("subject_selections")
      .select("subject_offering_id,subject_offerings!inner(subjects!inner(name))")
      .eq("student_id",session.user.id).eq("session_id",activeSession.data.id);
    if(selections.error){renderMessage("Your selected subjects could not be loaded.");return;}
    const selectedRows=selections.data||[];
    const selectedOfferingIds=selectedRows.map(row=>row.subject_offering_id).filter(Boolean);
    const allowedSubjects=[...new Set(selectedRows.map(row=>row.subject_offerings?.subjects?.name).filter(Boolean))];
    const heading=document.createElement("p");
    heading.textContent=(kind==="examination"?"Examinations":kind==="test"?"Tests":"Assignments")+" for "+profile.data.class_level+" • "+activeSession.data.title+". These may be published manually by an administrator or generated with ChatGPT.";
    panelContent.append(heading);
    if(!allowedSubjects.length){const empty=document.createElement("p");empty.textContent="Select your nine subjects for this monthly session to access your assessments.";panelContent.append(empty);return;}

    const manual=await supabaseClient.from("student_manual_assessment_questions")
      .select("id,subject_offering_id,activity_type,question_text,question_type,options,difficulty,marks,subject_name")
      .eq("session_id",activeSession.data.id).eq("activity_type",kind)
      .in("subject_offering_id",selectedOfferingIds).order("created_at",{ascending:false}).limit(200);
    if(manual.error){
      const note=document.createElement("p");note.textContent="Manually published questions could not be loaded. Please contact RSEEN support.";panelContent.append(note);
    } else if(manual.data?.length){
      const title=document.createElement("h3");title.textContent="Administrator-published questions";panelContent.append(title);
      const grouped=new Map();
      manual.data.forEach(q=>{if(!grouped.has(q.subject_name))grouped.set(q.subject_name,[]);grouped.get(q.subject_name).push(q);});
      grouped.forEach((questions,subjectName)=>{
        const card=document.createElement("section");card.className="admin-record-card";
        const sub=document.createElement("h3");sub.textContent=subjectName;card.append(sub);
        const list=document.createElement("ol");
        questions.forEach(q=>{
          const li=document.createElement("li");li.textContent=q.question_text+(q.marks?" ("+q.marks+" marks)":"");
          if(Array.isArray(q.options)&&q.options.length){const opts=document.createElement("ul");q.options.forEach(option=>{const opt=document.createElement("li");opt.textContent=option;opts.append(opt);});li.append(opts);}
          list.append(li);
        });
        card.append(list);panelContent.append(card);
      });
    }

    const aiSetting=await supabaseClient.rpc("get_rseen_ai_assessments_enabled");
    if(!aiSetting.error && aiSetting.data){
      let query=supabaseClient.from("ai_generated_content").select("id,title,subject_name,topic,content,created_at")
        .eq("generation_type",kind==="examination"?"exam":kind).eq("class_level",profile.data.class_level).eq("status","approved")
        .eq("session_id",activeSession.data.id).in("subject_name",allowedSubjects)
        .order("created_at",{ascending:false}).limit(50);
      if(profile.data.department) query=query.or("department.is.null,department.eq."+profile.data.department);
      const result=await query;
      if(result.error){const note=document.createElement("p");note.textContent="ChatGPT-generated content could not be loaded right now. Manually published questions remain available.";panelContent.append(note);}
      else if(result.data?.length){
        const title=document.createElement("h3");title.textContent="ChatGPT-generated assessments";panelContent.append(title);
        result.data.forEach(item=>{
          const card=document.createElement("section");card.className="admin-record-card";
          const heading=document.createElement("h3");heading.textContent=item.title;card.append(heading);
          const meta=document.createElement("p");meta.textContent=item.subject_name+(item.topic?" • "+item.topic:"");card.append(meta);
          const instructions=document.createElement("p");instructions.textContent=item.content.instructions||"";card.append(instructions);
          const list=document.createElement("ol");
          (item.content.questions||item.content.tasks||[]).forEach(question=>{
            const li=document.createElement("li");li.textContent=(question.question||question.task||"")+(question.marks?" ("+question.marks+" marks)":"");
            if(Array.isArray(question.options)&&question.options.length){const opts=document.createElement("ul");question.options.forEach(option=>{const opt=document.createElement("li");opt.textContent=option;opts.append(opt);});li.append(opts);}
            list.append(li);
          });
          card.append(list);panelContent.append(card);
        });
      }
    }
    if(!manual.data?.length && (aiSetting.error || !aiSetting.data)){
      const empty=document.createElement("p");empty.textContent="No questions have been published for this assessment yet. Your administrator can add questions manually; ChatGPT is optional.";panelContent.append(empty);
    } else if(!manual.data?.length && aiSetting.data){
      const empty=document.createElement("p");empty.textContent="No approved questions have been published for this assessment yet.";panelContent.append(empty);
    }
  }

  async function selectPanel(panel) {
    if (panelTitle) panelTitle.textContent = panel.title;
    if (!panelContent) return;
    panelContent.innerHTML = "";
    const portalKey = currentPortal === PORTALS.admin ? "admin" : "student";
    const auth = await supabaseClient.auth.getSession();
    const session = auth.data && auth.data.session;
    if (portalKey === "admin" && session?.user) {
      panelContent.textContent = "Checking administrator access…";
      const result = await supabaseClient.rpc("get_rseen_admin_overview");
      if (result.error) {
        renderMessage("Administrator access is not enabled for this signed-in account. The approved administrator account is required.");
      } else if (panel.id === "profile") {
        await renderProfilePanel(true);
      } else if (panel.id === "overview") {
        const data = result.data || {};
        renderDashboardOverview("admin", data);
      } else if (panel.id === "subscription") {
        panelContent.innerHTML = "";
        const heading=document.createElement("p");
        heading.textContent="Pending student payments. Verify each payment before confirming it.";
        panelContent.append(heading);
        const response=await supabaseClient.from("payments").select("id,student_id,session_id,amount_ngn,provider_reference,proof_url,created_at").eq("status","pending").order("created_at",{ascending:false}).limit(100);
        if(response.error){renderMessage("Unable to load pending payments: "+response.error.message);}
        else if(!response.data.length){panelContent.append(document.createTextNode("No pending payments to review."));}
        else response.data.forEach(payment=>{
          const card=document.createElement("section");card.className="admin-record-card";
          const amount=document.createElement("strong");amount.textContent="₦"+Number(payment.amount_ngn).toLocaleString("en-NG");card.append(amount);
          const detail=document.createElement("p");detail.textContent="Student ID: "+payment.student_id+" | Session: "+payment.session_id;card.append(detail);
          const ref=document.createElement("p");ref.textContent="Reference: "+(payment.provider_reference||"Not supplied");card.append(ref);
          if(payment.proof_url){const link=document.createElement("a");link.href=payment.proof_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open payment proof";card.append(link);}
          const status=document.createElement("p");status.setAttribute("role","status");
          const actions=document.createElement("div");actions.className="admin-action-row";
          ["confirmed","rejected"].forEach(decision=>{
            const button=document.createElement("button");button.type="button";button.className="btn btn-primary";button.textContent=decision==="confirmed"?"Confirm":"Reject";
            button.addEventListener("click",async()=>{
              actions.querySelectorAll("button").forEach(item=>item.disabled=true);
              status.textContent="Saving decision…";
              const result=await supabaseClient.rpc("admin_review_rseen_payment",{p_payment_id:payment.id,p_decision:decision});
              if(result.error){status.textContent="Not saved: "+result.error.message;actions.querySelectorAll("button").forEach(item=>item.disabled=false);}
              else{status.textContent="Payment "+decision+".";card.dataset.reviewed="true";}
            });
            actions.append(button);
          });
          card.append(actions,status);panelContent.append(card);
        });
      } else if (panel.id === "ai-settings") {
        await renderAiSettingsPanel();
      } else if (panel.id === "question-bank") {
        await renderManualQuestionBankPanel();
      } else if (["assignments","tests","examinations"].includes(panel.id)) {
        const typeByPanel={assignments:"assignment",tests:"test",examinations:"exam"};
        await renderChatGptQuestionGenerator(typeByPanel[panel.id]);
      } else if (panel.id === "students") {
        await renderAdminStudents();
      } else {
        await renderAdminManager(panel);
      }
    } else if (portalKey === "student" && session?.user) {
      if (panel.id === "overview") {
        panelContent.textContent = "Loading your student dashboard…";
        const result = await supabaseClient.rpc("get_rseen_student_dashboard");
        if (result.error) renderMessage("Your dashboard could not load: "+result.error.message);
        else {
          const data=result.data||{};
          renderDashboardOverview("student", data);
        }
      } else if (panel.id === "profile") await renderProfilePanel(false);
      else if (panel.id === "subject-selection") await renderSubjectSelectionPanel();
      else if (panel.id === "my-subjects") await renderMySubjectsPanel();
      else if (["assignments","tests","examinations"].includes(panel.id)) await renderStudentAiContentPanel(panel.id);
      else await renderDataPanel(panel);
    } else if (sessionStorage.getItem(DEMO_SESSION_KEY) === portalKey) {
      const section = document.createElement("section");
      section.className = "demo-panel-notice";
      const description = document.createElement("p");
      description.textContent = panel.content || "This panel is included in the RSEEN dashboard.";
      const note = document.createElement("p");
      note.textContent = "Temporary demo preview only. Live records and management actions require secure account sign-in; the shared demo code does not grant database permissions.";
      section.append(description,note);
      panelContent.append(section);
    } else {
      renderAuthPanel(portalKey);
    }
    addPanelGuidance(panel);
    if (sidebarNav) {
      Array.from(sidebarNav.children).forEach(btn => {
        btn.classList.toggle('is-active', btn.textContent === panel.label);
      });
    }
  }

  async function renderProfilePanel(isAdmin = false) {
    panelContent.innerHTML = "";
    const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError || !session?.user) {
      panelContent.textContent = "Please sign in with your secure account to manage your profile.";
      return;
    }

    const user = session.user;
    panelContent.textContent = "Loading your profile…";
    try {
      const [profileResult, studentResult] = await Promise.all([
        supabaseClient.from("profiles").select("full_name,phone,avatar_url").eq("id", user.id).maybeSingle(),
        isAdmin ? Promise.resolve({ data: null, error: null }) : supabaseClient.from("student_profiles").select("student_code,class_level,department,school_name").eq("user_id", user.id).maybeSingle()
      ]);
      if (profileResult.error) throw profileResult.error;
      if (studentResult.error) throw studentResult.error;
      const profile = profileResult.data || {};
      const student = studentResult.data || {};
      const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
      const avatarUrl = profile.avatar_url || "";
      const title = isAdmin ? "Administrator Profile" : "Student Profile";
      panelContent.innerHTML = `
        <section class="profile-photo-card">
          <h3>${title} Picture</h3>
          <div class="profile-photo-preview">
            ${avatarUrl
              ? '<img id="profile-avatar-preview" class="profile-avatar" src="' + safe(avatarUrl) + '" alt="Your profile picture">'
              : '<div id="profile-avatar-placeholder" class="profile-avatar-placeholder" aria-label="No profile picture">Add Photo</div>'}
          </div>
          <div class="profile-photo-actions">
            <label class="btn btn-primary" for="profile-photo-input">${avatarUrl ? "Change Profile Picture" : "Add Profile Picture"}</label>
            <input id="profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" hidden>
            ${avatarUrl ? '<button id="profile-photo-view" class="btn btn-secondary" type="button">View Picture</button><button id="profile-photo-download" class="btn btn-secondary" type="button">Download Picture</button>' : ""}
          </div>
          <p class="profile-photo-help">Choose a JPG, PNG or WEBP image up to 3 MB. Your picture is saved to your RSEEN account and can be replaced anytime.</p>
          <p id="profile-photo-status" role="status" aria-live="polite" hidden></p>
        </section>
        <div class="profile-summary">
          ${isAdmin ? '<p><strong>Account:</strong> ' + safe(user.email || "Signed in") + '</p>' : '<p><strong>Student code:</strong> ' + safe(student.student_code || "Not assigned yet") + '</p><p><strong>Account:</strong> ' + safe(user.email || "Signed in") + '</p>'}
        </div>
        <form id="profile-form" class="auth-form">
          <div class="form-field"><label for="p-fullname">Full Name</label><input id="p-fullname" name="full_name" value="${safe(profile.full_name || user.user_metadata?.full_name || "")}" required maxlength="120"></div>
          <div class="form-field"><label for="p-phone">Phone Number</label><input id="p-phone" name="phone" type="tel" value="${safe(profile.phone || "")}" maxlength="30"></div>
          ${isAdmin ? "" : '<div class="form-field"><label>Class Level (protected)</label><input value="' + safe(student.class_level || "Not assigned") + '" readonly></div><div class="form-field"><label>Department (protected)</label><input value="' + safe(student.department || "Not applicable") + '" readonly></div><div class="form-field"><label for="p-school">School Name</label><input id="p-school" name="school_name" value="' + safe(student.school_name || "") + '" maxlength="160"></div>'}
          <button type="submit" class="btn btn-primary">Save Profile Details</button>
          <p id="profile-status" role="status" aria-live="polite" hidden></p>
        </form>`;

      const photoInput = document.getElementById("profile-photo-input");
      const photoStatus = document.getElementById("profile-photo-status");
      if (photoInput) photoInput.addEventListener("change", async () => {
        const file = photoInput.files?.[0];
        if (!file) return;
        if (!["image/jpeg","image/png","image/webp"].includes(file.type)) {
          photoStatus.textContent = "Please choose a JPG, PNG or WEBP image.";
          photoStatus.style.color = "#b42318"; photoStatus.hidden = false; photoInput.value = ""; return;
        }
        if (file.size > 3 * 1024 * 1024) {
          photoStatus.textContent = "The image is too large. Maximum size is 3 MB.";
          photoStatus.style.color = "#b42318"; photoStatus.hidden = false; photoInput.value = ""; return;
        }
        photoInput.disabled = true;
        photoStatus.textContent = "Uploading your picture…"; photoStatus.style.color = ""; photoStatus.hidden = false;
        try {
          const extension = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
          const objectPath = user.id + "/avatar." + extension;
          const upload = await supabaseClient.storage.from("profile-photos").upload(objectPath, file, {
            cacheControl: "3600", upsert: true, contentType: file.type
          });
          if (upload.error) throw upload.error;
          const publicResult = supabaseClient.storage.from("profile-photos").getPublicUrl(objectPath);
          const publicUrl = publicResult.data.publicUrl + "?v=" + Date.now();
          const update = await supabaseClient.from("profiles").update({ avatar_url: publicUrl }).eq("id", user.id);
          if (update.error) throw update.error;
          photoStatus.textContent = "Profile picture saved successfully.";
          photoStatus.style.color = "green";
          await renderProfilePanel(isAdmin);
        } catch (error) {
          console.error("RSEEN profile picture upload failed:", error);
          photoStatus.textContent = "Picture upload failed: " + (error.message || "Please try again.");
          photoStatus.style.color = "#b42318"; photoStatus.hidden = false;
          photoInput.disabled = false;
        }
      });

      const viewButton = document.getElementById("profile-photo-view");
      if (viewButton && avatarUrl) viewButton.onclick = () => window.open(avatarUrl, "_blank", "noopener,noreferrer");
      const downloadButton = document.getElementById("profile-photo-download");
      if (downloadButton && avatarUrl) downloadButton.onclick = async () => {
        downloadButton.disabled = true;
        try {
          const response = await fetch(avatarUrl);
          if (!response.ok) throw new Error("Could not retrieve the image.");
          const blob = await response.blob();
          const objectUrl = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = objectUrl; link.download = (isAdmin ? "rseen-admin" : "rseen-student") + "-profile-picture";
          document.body.appendChild(link); link.click(); link.remove();
          URL.revokeObjectURL(objectUrl);
        } catch (error) {
          photoStatus.textContent = "Download could not start. Use View Picture, then save the image from your browser.";
          photoStatus.style.color = "#b42318"; photoStatus.hidden = false;
        } finally { downloadButton.disabled = false; }
      };

      document.getElementById("profile-form").onsubmit = async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const button = form.querySelector("button[type=submit]");
        const status = document.getElementById("profile-status");
        const values = Object.fromEntries(new FormData(form).entries());
        button.disabled = true; status.hidden = true;
        try {
          const { error: profileError } = await supabaseClient.from("profiles").update({
            full_name: values.full_name.trim(), phone: values.phone.trim() || null
          }).eq("id", user.id);
          if (profileError) throw profileError;
          if (!isAdmin) {
            const { error: studentError } = await supabaseClient.from("student_profiles").update({
              school_name: values.school_name.trim() || null
            }).eq("user_id", user.id);
            if (studentError) throw studentError;
          }
          status.textContent = "Your profile details have been saved.";
          status.style.color = "green"; status.hidden = false;
        } catch (error) {
          console.error("RSEEN profile save failed:", error);
          status.textContent = "We could not save your profile details. Please try again.";
          status.style.color = "#b42318"; status.hidden = false;
        } finally { button.disabled = false; }
      };
    } catch (error) {
      console.error("RSEEN profile load failed:", error);
      panelContent.textContent = "We could not load your profile. Please refresh and try again. " + (error.message || "");
    }
  }

  function init() {
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    // Register the offline-capable install service worker.
    if ("serviceWorker" in navigator && window.location.protocol === "https:") {
      window.addEventListener("load", () => navigator.serviceWorker.register("/service-worker.js").catch(err => console.warn("RSEEN offline support could not be enabled:", err)));
    }
    const installButton = document.getElementById("install-app-btn");
    const installHelp = document.getElementById("install-help");
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (installButton) installButton.hidden = false;
      if (installHelp) installHelp.hidden = true;
    });
    if (installButton) installButton.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        if (installHelp) installHelp.hidden = false;
        return;
      }
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installButton.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (installButton) installButton.hidden = true;
      if (installHelp) installHelp.hidden = true;
    });

    // Temporary code-only demo access until backend implementation is complete.
    document.getElementById('student-portal-btn').onclick = () => openPortal('student');
    const openStudentLogin = async (registerMode = false) => {
      await openPortal('student');
      if (registerMode) {
        const registerAction = document.getElementById('rseen-register');
        if (registerAction) registerAction.click();
      }
    };
    document.getElementById('welcome-login-btn')?.addEventListener('click', () => openStudentLogin(false));
    document.getElementById('welcome-register-btn')?.addEventListener('click', () => openStudentLogin(true));
    document.querySelectorAll('[data-open-student]').forEach(button => button.addEventListener('click', () => openStudentLogin(false)));
    const welcomeYear = document.getElementById('welcome-year');
    if (welcomeYear) welcomeYear.textContent = new Date().getFullYear();
    document.getElementById('admin-portal-btn').onclick = () => openPortal('admin');
    const backBtns = document.querySelectorAll('#back-home-btn');
    backBtns.forEach(btn => btn.onclick = () => {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
      showScreen(homeScreen);
    });
    const logoutButton = document.getElementById('logout-btn');
    if (logoutButton) logoutButton.onclick = async () => {
      logoutButton.disabled = true;
      logoutButton.textContent = 'Signing out…';
      try {
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;
        sessionStorage.removeItem(DEMO_SESSION_KEY);
        currentPortal = null;
        userData = null;
        const sidebar = document.getElementById('sidebar');
        const backdrop = document.getElementById('sidebar-backdrop');
        if (sidebar) sidebar.classList.remove('is-open');
        if (backdrop) backdrop.hidden = true;
        showScreen(homeScreen);
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch (error) {
        renderMessage(error.message || 'Unable to sign out. Please try again.');
      } finally {
        logoutButton.disabled = false;
        logoutButton.textContent = '↪ Logout';
      }
    };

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
    const requestedPortal = new URLSearchParams(window.location.search).get("portal");
    if (requestedPortal === "admin" || requestedPortal === "student") openPortal(requestedPortal);

  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
