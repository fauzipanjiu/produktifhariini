        // --- TRANSLATIONS (I18N) ---
        const dict = {
            en: {
                title_checkin: "Good Morning!",
                subtitle_checkin: "Set up your headspace for a productive day.",
                lbl_vibe: "How's your vibe today?",
                vibe_1: "Energetic",
                vibe_2: "Needs Coffee",
                vibe_3: "Zen Mode",
                vibe_4: "Tired",
                lbl_notes: "What's on your mind? (Optional)",
                ph_notes: "Drop any early morning thoughts here...",
                btn_enter: "Enter Workspace",
                title_workspace: "Mode Kerja On",
                subtitle_workspace: "Organize, execute, and conquer the day.",
                lbl_goals: "Your Goals Today",
                ph_task: "What needs to be done? Press Enter...",
                tab_all: "All Targets",
                empty_tasks: "No targets set yet. Start adding some!",
                lbl_progress: "Daily Progress",
                lbl_done_circle: "Done",
                lbl_completed: "Completed",
                lbl_pending: "Pending",
                btn_pulang: "End Work / Check Out",
                title_checkout: "Day Wrapped! 🎬",
                subtitle_checkout: "Here's your work recap for today.",
                lbl_highlights: "Recap: Completed Tasks",
                empty_done: "No tasks completed today. Tomorrow is a new day!",
                lbl_suggestions: "Tomorrow's Agenda",
                lbl_comp_rate: "Completion Rate",
                lbl_reflection: "Closing Thoughts / Reflection",
                ph_reflection: "What went well? What could be better?",
                btn_end: "Save & Start Resting",
                title_done: "Great Job Today.",
                subtitle_done: "Your journal is saved. Now it's time to disconnect, recharge, and enjoy the rest of your day.",
                btn_restart: "Start New Session",
                tip_title: "Daily Tip",
                tip_text: "Start tomorrow by tackling the hardest task first. Eat that frog!",
                slate_title: "Clear slate!",
                slate_desc: "You cleared all tasks today. Great progress!",
                carry_title: "Carried over from today's list.",
                snooze_meta: "Snoozed for tomorrow",
                alert_mood: "Please select your mood first!",
                lbl_afterwork: "After-Work Suggestion",
                besok_intro: "Based on tasks you couldn't finish today, here is your focus for tomorrow:",
                apre_100_title: "Outstanding! 🎉",
                apre_100_text: "You crushed all your targets today with a perfect 100%. Amazing work!",
                apre_50_title: "Great Job! 👍",
                apre_50_text: "You made solid progress today. Keep up the good momentum for tomorrow!",
                apre_low_title: "Thanks for Showing Up ✨",
                apre_low_text: "Today might have been tough, and that's okay. Rest up, we will try again tomorrow.",
                afterwork_tips: [
                    "👟 Take a 30-minute walk or light exercise. Give your body some movement after sitting all day.",
                    "🎬 Watch an episode of your favorite show and relax.",
                    "📖 Step away from screens, read a few chapters of a physical book or just close your eyes and breathe.",
                    "🍽️ Cook or order some good food. You deserve a tasty reward today!",
                    "🎧 Play your favorite music playlist out loud and vibe.",
                    "🛀 Take a warm shower. It's the best way to signal your brain that work mode is officially over."
                ]
            },
            id: {
                title_checkin: "Selamat Pagi!",
                subtitle_checkin: "Siapkan pikiranmu untuk hari yang produktif.",
                lbl_vibe: "Gimana perasaanmu hari ini?",
                vibe_1: "Bersemangat",
                vibe_2: "Butuh Kopi",
                vibe_3: "Mode Zen",
                vibe_4: "Agak Capek",
                lbl_notes: "Ada apa di pikiranmu? (Opsional)",
                ph_notes: "Tuliskan apa saja di sini...",
                btn_enter: "Masuk Workspace",
                title_workspace: "Mode Kerja Aktif",
                subtitle_workspace: "Atur, eksekusi, dan selesaikan targetmu hari ini.",
                lbl_goals: "Target Hari Ini",
                ph_task: "Apa yang harus dikerjakan? Tekan Enter...",
                tab_all: "Semua Target",
                empty_tasks: "Belum ada target nih. Coba tambahkan sesuatu!",
                lbl_progress: "Progres Harian",
                lbl_done_circle: "Selesai",
                lbl_completed: "Selesai",
                lbl_pending: "Tertunda",
                btn_pulang: "Akhiri Kerjaan / Pulang",
                title_checkout: "Selesai Juga! 🎬",
                subtitle_checkout: "Ini dia ringkasan kerjamu hari ini.",
                lbl_highlights: "Rekapan: Berhasil Diselesaikan",
                empty_done: "Belum ada target yang selesai. Besok pasti bisa!",
                lbl_suggestions: "Agenda & Fokus Besok",
                lbl_comp_rate: "Persentase Selesai",
                lbl_reflection: "Refleksi Akhir / Jurnal",
                ph_reflection: "Apa yang berjalan baik? Apa yang bisa lebih baik lagi?",
                btn_end: "Simpan & Mulai Istirahat",
                title_done: "Kerja Bagus Hari Ini.",
                subtitle_done: "Jurnalmu tersimpan. Sekarang waktunya istirahat dan melepaskan penat dari pekerjaan.",
                btn_restart: "Mulai Sesi Baru",
                tip_title: "Tips Harian",
                tip_text: "Awali besok dengan tugas yang paling berat dulu ya!",
                slate_title: "Bersih Maksimal!",
                slate_desc: "Semua target hari ini selesai. Kerjaan cemerlang!",
                carry_title: "Dibawa dari daftar hari ini.",
                snooze_meta: "Ditunda buat besok",
                alert_mood: "Tolong pilih mood kamu hari ini dulu ya!",
                lbl_afterwork: "Saran Lepas Penat",
                besok_intro: "Berdasarkan kerjaan yang belum beres hari ini, ini daftar pekerjaan (A, B, C) yang akan kamu kerjakan besok:",
                apre_100_title: "Luar Biasa! 🎉",
                apre_100_text: "Kamu berhasil menyelesaikan SEMUA target dengan sempurna (100%). Hari yang sangat produkif!",
                apre_50_title: "Kerja Bagus! 👍",
                apre_50_text: "Kamu sudah memberikan progres yang mantap hari ini. Lanjutkan momentum ini besok!",
                apre_low_title: "Terima Kasih Atas Usahamu ✨",
                apre_low_text: "Hari ini mungkin terasa berat atau terlalu sibuk, tak apa. Istirahatlah sejenak, kita mulai lagi besok.",
                afterwork_tips: [
                    "👟 Jalan santai atau olahraga ringan 30 menit. Berikan tubuhmu pergerakan setelah duduk seharian.",
                    "🎬 Tonton satu episode serial favoritmu rileks sambil merebahkan badan.",
                    "📖 Jauhkan layar HP/Laptop sejenak, baca buku fisik beberapa halaman atau meditasi ringan.",
                    "🍽️ Masak atau pesan makanan kesukaanmu. Kamu pantas dapat reward lezat hari ini!",
                    "🎧 Putar playlist musik favoritmu dengan volume kencang dan biarkan beban kerjamu luntur.",
                    "🛀 Mandi air hangat. Ini cara terbaik memberi sinyal ke otak bahwa waktu kerja sudah benar-benar libur."
                ]
            }
        };

        let currentLang = 'id';

        function setLang(lang) {
            currentLang = lang;
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            document.querySelector(`.lang-btn[onclick="setLang('${lang}')"]`).classList.add('active');

            // Translate Text elements
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if(dict[lang][key]) el.textContent = dict[lang][key];
            });

            // Translate Placeholders
            document.querySelectorAll('[data-i18n-ph]').forEach(el => {
                const key = el.getAttribute('data-i18n-ph');
                if(dict[lang][key]) el.placeholder = dict[lang][key];
            });

            // Re-render Dynamic Content
            renderTasks();
            if(views.checkout.classList.contains('active')) {
                renderRecap();
            }
        }

        // --- STATE & SETUP ---
        const state = {
            moodKey: '',
            notes: '',
            tasks: [] 
        };

        const container = document.getElementById('app-container');
        const views = {
            checkin: document.getElementById('view-checkin'),
            workspace: document.getElementById('view-workspace'),
            checkout: document.getElementById('view-checkout'),
            done: document.getElementById('view-done')
        };
        const taskInput = document.getElementById('task-input');
        const taskListContainer = document.getElementById('task-list-container');
        const emptyState = document.getElementById('empty-state');

        // Set Date
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
        document.getElementById('current-date').innerText = new Date().toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', dateOptions);

        // Language Listener Update Date
        const originalSetLang = setLang;
        setLang = function(lang) {
            originalSetLang(lang);
            document.getElementById('current-date').innerText = new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', dateOptions);
        }

        // --- CORE FUNCTIONS ---
        function switchView(fromView, toView, modeClass = '') {
            fromView.style.opacity = '0';
            fromView.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                fromView.classList.remove('active');
                
                if (modeClass === 'workspace-mode') {
                    document.body.classList.add('workspace-mode');
                    container.classList.add('workspace-mode');
                } else if(modeClass === 'clear') {
                    document.body.classList.remove('workspace-mode');
                    container.classList.remove('workspace-mode');
                }

                setTimeout(() => {
                    toView.classList.add('active');
                    toView.style.opacity = '0';
                    toView.style.transform = 'translateY(20px)';
                    
                    void toView.offsetWidth; 
                    
                    toView.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
                    toView.style.opacity = '1';
                    toView.style.transform = 'translateY(0)';
                }, 300);
            }, 300); 
        }

        function selectMood(el, moodStr) {
            document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));
            el.classList.add('selected');
            state.moodKey = moodStr; 
        }

        function getMoodText() {
            const m = state.moodKey;
            const lg = currentLang;
            if(m==='energetic') return dict[lg].vibe_1;
            if(m==='coffee') return dict[lg].vibe_2;
            if(m==='zen') return dict[lg].vibe_3;
            if(m==='tired') return dict[lg].vibe_4;
            return m;
        }

        function enterWorkspace() {
            if (!state.moodKey) {
                alert(dict[currentLang].alert_mood);
                return;
            }
            state.notes = document.getElementById('morning-notes').value;
            switchView(views.checkin, views.workspace, 'workspace-mode');
            
            emptyState.style.display = 'block'; 
            setTimeout(() => taskInput.focus(), 600);
        }

        function addTask(e) {
            e.preventDefault();
            const text = taskInput.value.trim();
            if (!text) return;

            state.tasks.push({
                id: Date.now(),
                text: text,
                status: 'todo'
            });

            taskInput.value = '';
            renderTasks();
            updateStats();
        }

        function updateTaskStatus(id, newStatus) {
            const task = state.tasks.find(t => t.id === id);
            if (task) {
                if (task.status === newStatus) {
                    task.status = 'todo'; // toggle off
                } else {
                    task.status = newStatus;
                }
                renderTasks();
                updateStats();
            }
        }

        function deleteTask(id) {
            state.tasks = state.tasks.filter(t => t.id !== id);
            renderTasks();
            updateStats();
        }

        function renderTasks() {
            taskListContainer.innerHTML = '';
            
            if (state.tasks.length === 0) {
                emptyState.style.display = 'block';
                return;
            }
            
            emptyState.style.display = 'none';

            state.tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item status-${task.status}`;
                
                const metaText = dict[currentLang].snooze_meta;

                li.innerHTML = `
                    <div class="task-content">
                        <div class="task-text">${task.text}</div>
                        ${task.status === 'delayed' ? `<div class="task-meta"><i class="ri-history-line"></i> ${metaText}</div>` : ''}
                    </div>
                    <div class="task-actions">
                        <button class="icon-btn done" onclick="updateTaskStatus(${task.id}, 'done')" title="Mark Done">
                            <i class="ri-check-line"></i>
                        </button>
                        <button class="icon-btn delay" onclick="updateTaskStatus(${task.id}, 'delayed')" title="Delay to Tomorrow">
                            <i class="ri-history-fill"></i>
                        </button>
                        <button class="icon-btn delete" onclick="deleteTask(${task.id})" title="Delete">
                            <i class="ri-close-line"></i>
                        </button>
                    </div>
                `;
                taskListContainer.appendChild(li);
            });
        }

        function updateStats() {
            const total = state.tasks.length;
            const doneCount = state.tasks.filter(t => t.status === 'done').length;
            const delayedCount = state.tasks.filter(t => t.status === 'delayed').length;
            
            const pendingCount = total - doneCount; 

            document.getElementById('stat-done').innerText = doneCount;
            document.getElementById('stat-pending').innerText = pendingCount;

            let percentArr = 0;
            if (total > 0) {
                percentArr = Math.round((doneCount / total) * 100);
            }

            document.getElementById('workspace-progress-text').innerText = `${percentArr}%`;
            document.getElementById('workspace-progress-circle').style.background = `conic-gradient(var(--accent-primary) ${percentArr}%, var(--bg-element) ${percentArr}%)`;
        }

        function prepareCheckout() {
            switchView(views.workspace, views.checkout, 'workspace-mode'); 
            renderRecap();
        }

        function renderRecap() {
            const doneTasks = state.tasks.filter(t => t.status === 'done');
            const total = state.tasks.length;
            const doneCount = doneTasks.length;
            const finalPercent = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            
            document.getElementById('final-score').innerText = `${finalPercent}%`;

            // Appreciation Logic
            const apreBox = document.getElementById('apre-box');
            const apreTitle = document.getElementById('apre-title');
            const apreText = document.getElementById('apre-text');
            const apreIcon = document.getElementById('apre-icon');

            if (finalPercent === 100 && total > 0) {
                apreTitle.innerText = dict[currentLang].apre_100_title;
                apreText.innerText = dict[currentLang].apre_100_text;
                apreBox.style.borderColor = "rgba(16, 185, 129, 0.4)";
                apreBox.style.background = "rgba(16, 185, 129, 0.08)";
                apreTitle.style.color = "var(--accent-success)";
                apreIcon.innerText = "🏆";
            } else if (finalPercent >= 50) {
                apreTitle.innerText = dict[currentLang].apre_50_title;
                apreText.innerText = dict[currentLang].apre_50_text;
                apreBox.style.borderColor = "rgba(79, 70, 229, 0.3)";
                apreBox.style.background = "rgba(79, 70, 229, 0.05)";
                apreTitle.style.color = "var(--accent-primary)";
                apreIcon.innerText = "🔥";
            } else {
                apreTitle.innerText = dict[currentLang].apre_low_title;
                apreText.innerText = dict[currentLang].apre_low_text;
                apreBox.style.borderColor = "rgba(245, 158, 11, 0.3)";
                apreBox.style.background = "rgba(245, 158, 11, 0.05)";
                apreTitle.style.color = "var(--accent-warning)";
                apreIcon.innerText = "🌱";
            }

            // Random Afterwork Tip
            const tips = dict[currentLang].afterwork_tips;
            const randomTip = tips[Math.floor(Math.random() * tips.length)];
            document.getElementById('afterwork-suggestion').innerText = randomTip;

            // Done List Render
            const doneList = document.getElementById('recap-done-list');
            doneList.innerHTML = '';
            
            if (doneTasks.length === 0) {
                doneList.innerHTML = `<li style="color: var(--text-muted); font-size: 0.95rem; font-style: italic;">${dict[currentLang].empty_done}</li>`;
            } else {
                doneTasks.forEach(t => {
                    doneList.innerHTML += `
                        <li class="task-item" style="padding: 16px; background: rgba(16, 185, 129, 0.05); border-color: rgba(16, 185, 129, 0.2); margin-bottom: 8px;">
                            <div class="task-content">
                                <div class="task-text" style="color: var(--text-muted); text-decoration: line-through;">${t.text}</div>
                            </div>
                            <i class="ri-checkbox-circle-fill" style="color: var(--accent-success); font-size: 1.5rem;"></i>
                        </li>
                    `;
                });
            }

            // Suggestions Besok
            const delayedOrTodo = state.tasks.filter(t => t.status !== 'done');
            const suggestionsList = document.getElementById('suggestions-list');
            suggestionsList.innerHTML = '';

            if (delayedOrTodo.length === 0) {
                suggestionsList.innerHTML = `
                    <div class="suggestion-item">
                        <i class="ri-sparkling-fill" style="color: var(--accent-primary);"></i>
                        <div>
                            <div style="font-weight: 600; color: var(--text-main); font-size: 1.05rem;">${dict[currentLang].slate_title}</div>
                            <div style="font-size: 0.95rem; color: var(--text-muted); margin-top:2px;">${dict[currentLang].slate_desc}</div>
                        </div>
                    </div>
                `;
            } else {
                let introHtml = `<div style="color: var(--text-muted); font-size: 1rem; margin-bottom: 16px; line-height: 1.5;">${dict[currentLang].besok_intro}</div>`;
                suggestionsList.innerHTML = introHtml;
                
                delayedOrTodo.forEach((t, i) => {
                    // Convert index to A, B, C...
                    const letter = String.fromCharCode(65 + i); 
                    suggestionsList.innerHTML += `
                        <div class="suggestion-item" style="padding: 12px 16px; background: var(--bg-element); border-radius: var(--radius-sm); border-left: 4px solid var(--accent-primary); margin-bottom: 10px;">
                            <div style="font-weight: 600; color: var(--text-main); font-size: 1.05rem;">
                                <span style="display:inline-block; width:24px; color:var(--accent-primary);">${letter}.</span> ${t.text}
                            </div>
                        </div>
                    `;
                });
            }
        }

        function finishDay() {
            switchView(views.checkout, views.done, 'clear'); 
        }

        // Init Translations
        setLang('id');

