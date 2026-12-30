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
        { id: "profile", label: "Admin Profile", title: "Admin Profile", content: "Manage your administrator profile picture and contact details." },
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
levels:["Maintain the academic structure","Keep JSS1–JSS3 and SSS1–SSS3 consistent. Confirm level settings before publishing offerings."],
subjects:["Configure subjects and class offerings","Check class, SSS department and session for each offering. Confirm the correct subject choices before publishing."],
assignments:["Plan and review assignments","Set clear instructions, marks and due dates. Check class and subject targeting before publishing."],
assessments:["Control assessment schedules","Set assessment type, duration, availability and grading rules. Test the student experience before release."],
"question-bank":["Maintain a reliable question bank","Tag questions by class, subject, topic, difficulty and session. Review accuracy and answer keys before approval."],
courses:["Organise learning materials","Use clear titles, objectives and class/subject tags. Check links and files before publishing."],
results:["Review results before release","Check missing submissions, marking consistency and the approved 15/20/60/5 weighting."],
rankings:["Recognise achievement fairly","Use verified results and published eligibility rules. Review ties and anomalies before confirming champions."],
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
logs:["Maintain accountability","Use audit records to investigate important actions. Keep private student information out of shared reports."],
security:["Protect assessment integrity","Investigate suspicious events consistently before taking action. Restrict evidence to authorised staff."],
reports:["Turn platform data into useful decisions","Choose a clear date range and class scope. Check totals and privacy before exporting."],
content:["Keep public information accurate","Review wording, dates, links and images before publishing."],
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
        panelContent.innerHTML = "";
        const stats = [
          ["Registered students",data.students_total],
          ["Pending payments",data.payments_pending],
          ["Confirmed payments",data.payments_confirmed],
          ["Rejected payments",data.payments_rejected],
          ["Active sessions",data.active_sessions],
          ["Active subjects",data.subjects_active],
          ["Subject offerings",data.subject_offerings],
          ["Subject selections",data.subject_selections]
        ];
        stats.forEach(([label,value]) => {
          const card=document.createElement("section");card.className="admin-stat-card";
          const number=document.createElement("strong");number.textContent=String(value ?? 0);
          const caption=document.createElement("span");caption.textContent=label;
          card.append(number,caption);panelContent.append(card);
        });
        const note=document.createElement("p");note.textContent="Live counts from the protected RSEEN administrator database.";panelContent.append(note);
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
      } else if (panel.id === "students") {
        const response=await supabaseClient.from("student_profiles").select("student_code,class_level,department,school_name,user_id,created_at").order("created_at",{ascending:false}).limit(200);
        if(response.error){renderMessage("Unable to load student records: "+response.error.message);}
        else{
          panelContent.innerHTML="";
          const intro=document.createElement("p");intro.textContent=response.data.length+" student record(s).";panelContent.append(intro);
          if(!response.data.length){panelContent.append(document.createTextNode("No students have registered yet."));}
          response.data.forEach(student=>{
            const card=document.createElement("section");card.className="admin-record-card";
            const name=document.createElement("strong");name.textContent=student.student_code||"Student";card.append(name);
            const level=document.createElement("p");level.textContent=student.class_level+(student.department?" — "+student.department:"");card.append(level);
            const school=document.createElement("p");school.textContent=student.school_name||"School not supplied";card.append(school);
            panelContent.append(card);
          });
        }
      } else if (panel.id === "subjects") {
        const response=await supabaseClient.from("subject_offerings").select("id,class_level,department,is_active,subjects(name),monthly_sessions(title)").order("class_level");
        if(response.error){renderMessage("Unable to load subject offerings: "+response.error.message);}
        else{
          panelContent.innerHTML="";
          const intro=document.createElement("p");intro.textContent=response.data.length+" subject offering(s) configured.";panelContent.append(intro);
          if(!response.data.length)panelContent.append(document.createTextNode("No subject offerings configured yet."));
          response.data.forEach(item=>{
            const line=document.createElement("p");
            line.textContent=(item.subjects?.name||"Subject")+" — "+item.class_level+(item.department?" / "+item.department:"")+" — "+(item.is_active?"Active":"Inactive")+" — "+(item.monthly_sessions?.title||"Session");
            panelContent.append(line);
          });
        }
      } else {
        renderMessage("This administrator panel is not connected yet. The temporary access code remains preview-only and cannot access student records or make changes.");
      }
    } else if (portalKey === "student" && session?.user) {
      if (panel.id === "overview") {
        panelContent.textContent = "Loading your student dashboard…";
        const result = await supabaseClient.rpc("get_rseen_student_dashboard");
        if (result.error) renderMessage("Your dashboard could not load: "+result.error.message);
        else {
          const data=result.data||{};
          panelContent.innerHTML="";
          const summary=[["Student code",data.student_code||"Pending"],["Academic level",data.class_level||"Not assigned"],["Department",data.department||"—"],["Monthly session",data.session_title||"No active session"],["Payment",data.payment_status||"Not paid"],["Selected subjects",data.selected_subject_count??0]];
          summary.forEach(([label,value])=>{const card=document.createElement("section");card.className="admin-stat-card";const strong=document.createElement("strong");strong.textContent=String(value);const caption=document.createElement("span");caption.textContent=label;card.append(strong,caption);panelContent.append(card);});
          const note=document.createElement("p");note.textContent="Your personal dashboard summary is loaded from your secure student account.";panelContent.append(note);
        }
      } else if (panel.id === "profile") await renderProfilePanel(false);
      else if (panel.id === "subject-selection") await renderSubjectSelectionPanel();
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
        isAdmin ? Promise.resolve({ data: null, error: null }) : supabaseClient.from("student_profiles").select("student_code,class_level,department,school_name").eq("user_id", user.id).maybeSingle()
      ]);
      if (profileResult.error) throw profileResult.error;
      if (studentResult.error) throw studentResult.error;
      const profile = profileResult.data || {};
      const student = studentResult.data || {};
      const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
      panelContent.innerHTML = `
        <div class="profile-summary">
          <p><strong>Student code:</strong> ${safe(student.student_code || "Not assigned yet")}</p>
          <p><strong>Account:</strong> ${safe(user.email || "Signed in")}</p>
        </div>
        <form id="profile-form" class="auth-form">
          <div class="form-field"><label for="p-fullname">Full Name</label><input id="p-fullname" name="full_name" value="${safe(profile.full_name || user.user_metadata?.full_name || "")}" required maxlength="120"></div>
          <div class="form-field"><label for="p-phone">Phone Number</label><input id="p-phone" name="phone" type="tel" value="${safe(profile.phone || "")}" maxlength="30"></div>
          <div class="form-field"><label>Class Level</label><input value="${safe(student.class_level || "Not assigned")}" readonly></div>
          <div class="form-field"><label>Department</label><input value="${safe(student.department || "Not applicable")}" readonly></div>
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
          const { error: studentError } = await supabaseClient.from("student_profiles").update({
            school_name: values.school_name.trim() || null
          }).eq("user_id", user.id);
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
    document.getElementById('admin-portal-btn').onclick = () => openPortal('admin');
    const backBtns = document.querySelectorAll('#back-home-btn');
    backBtns.forEach(btn => btn.onclick = () => {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
      showScreen(homeScreen);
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
    const requestedPortal = new URLSearchParams(window.location.search).get("portal");
    if (requestedPortal === "admin" || requestedPortal === "student") openPortal(requestedPortal);

  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
