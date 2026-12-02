(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/context/AppContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProvider",
    ()=>AppProvider,
    "formatTutorDisplayName",
    ()=>formatTutorDisplayName,
    "isValidYouTubeUrl",
    ()=>isValidYouTubeUrl,
    "useApp",
    ()=>useApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
// ==========================================
// HELPER KEAMANAN: HASHING PASSWORD (SHA-256)
// ==========================================
const HASH_PREFIX = '$sha256$';
async function hashPassword(plainText, salt = 'gumi_salt_2026') {
    const enc = new TextEncoder();
    const data = enc.encode(`${salt}:${plainText}`);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hex = hashArray.map((b)=>b.toString(16).padStart(2, '0')).join('');
    return `${HASH_PREFIX}${hex}`;
}
async function verifyPassword(plainInput, storedPassword) {
    if (!storedPassword) return false;
    if (!storedPassword.startsWith(HASH_PREFIX)) {
        return plainInput === storedPassword;
    }
    const inputHash = await hashPassword(plainInput);
    return inputHash === storedPassword;
}
const formatTutorDisplayName = (name, gender)=>{
    const cleanName = (name || '').trim();
    if (!cleanName) return '';
    // Bersihkan awalan Mr. / Ms. lama jika sudah pernah tertulis manual agar tidak ganda
    const baseName = cleanName.replace(/^(mr\.|ms\.|mrs\.|miss)\s+/i, '').trim();
    if (gender === 'male') return `Mr. ${baseName}`;
    if (gender === 'female') return `Ms. ${baseName}`;
    return cleanName;
};
const isValidYouTubeUrl = (url)=>{
    if (!url || !url.trim()) return false;
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/i;
    return pattern.test(url.trim());
};
// Konfigurasi Standar SOP Gumi (Mendukung Program Assist)
const defaultRates = {
    contract: {
        baseFees: {
            'Kids-A': 35000,
            'Kids-B': 30000,
            'SPL-A': 36000,
            'SPL-B': 32000,
            Group: 35000,
            'Test Prep-A': 55000,
            'Test Prep-B': 40000,
            'Social Banjar/Panti': 50000,
            'Free Trial': 25000,
            Assist: 25000
        },
        ldrBonus: {
            ldr_10: 10000,
            ldr_15: 15000,
            ldr_20: 20000,
            panti_klungkung: 50000
        }
    },
    intern: {
        baseFees: {
            'Kids-A': 25000,
            'Kids-B': 20000,
            'SPL-A': 25000,
            'SPL-B': 22000,
            Group: 25000,
            'Test Prep-A': 40000,
            'Test Prep-B': 30000,
            'Social Banjar/Panti': 35000,
            'Free Trial': 20000,
            Assist: 20000
        },
        ldrBonus: {
            ldr_10: 7500,
            ldr_15: 10000,
            ldr_20: 15000,
            panti_klungkung: 35000
        }
    },
    standardBonus: {
        videoPerItem: 2000,
        reportPerStudent: 25000,
        fnmPerClosing: 50000
    },
    standardDeductions: {
        sukaDuka: 10000,
        lateAttendance: 20000,
        violationOJL_GC: 25000,
        lateVideo: 10000,
        suddenLeave: 50000
    }
};
const defaultUsers = [
    {
        id: 'usr-admin',
        username: 'admin',
        name: 'Admin Gumi',
        fullName: 'Administrator Gumi Schooling',
        role: 'admin',
        employmentType: 'contract',
        password: 'admin',
        phone: '081234567890',
        address: 'Denpasar, Bali',
        status: 'active'
    },
    {
        id: 'usr-dewi',
        username: 'dewi',
        name: 'Dewi',
        fullName: 'Ni Putu Dewi Ayu',
        gender: 'female',
        role: 'tutor',
        employmentType: 'contract',
        password: 'tutor',
        phone: '081987654321',
        address: 'Gianyar, Bali',
        institution: 'Universitas Udayana',
        status: 'active'
    }
];
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const AppProvider = ({ children })=>{
    _s();
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultUsers);
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isAuthReady, setIsAuthReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDataReady, setIsDataReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activityLogs, setActivityLogs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('dashboard');
    const currentYearMonth = new Date().toISOString().substring(0, 7);
    const [selectedMonth, setSelectedMonth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(currentYearMonth);
    // Helper untuk mengambil nama tutor berawalan Mr. / Ms. berdasarkan tutorId
    const getFormattedTutorName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[getFormattedTutorName]": (tutorId, fallbackName)=>{
            if (tutorId) {
                const found = users.find({
                    "AppProvider.useCallback[getFormattedTutorName].found": (u)=>u.id === tutorId
                }["AppProvider.useCallback[getFormattedTutorName].found"]);
                if (found) {
                    return formatTutorDisplayName(found.name, found.gender);
                }
            }
            return fallbackName || '-';
        }
    }["AppProvider.useCallback[getFormattedTutorName]"], [
        users
    ]);
    // Status Kunci Jurnal Global
    const [isJournalLocked, setIsJournalLocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "AppProvider.useState": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                return localStorage.getItem('gumi_journal_submission_locked') === 'true';
            }
            //TURBOPACK unreachable
            ;
        }
    }["AppProvider.useState"]);
    const toggleJournalLock = ()=>{
        setIsJournalLocked((prev)=>{
            const next = !prev;
            if ("TURBOPACK compile-time truthy", 1) {
                localStorage.setItem('gumi_journal_submission_locked', String(next));
            }
            return next;
        });
    };
    // Saklar Penguncian Bulan Manual
    const [lockedMonths, setLockedMonths] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "AppProvider.useState": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const saved = localStorage.getItem('gumi_manual_locked_months');
                return saved ? JSON.parse(saved) : [
                    '2026-10'
                ];
            }
            //TURBOPACK unreachable
            ;
        }
    }["AppProvider.useState"]);
    const toggleLockMonth = (month)=>{
        setLockedMonths((prev)=>{
            const isLocked = prev.includes(month);
            const updated = isLocked ? prev.filter((m)=>m !== month) : [
                ...prev,
                month
            ];
            if ("TURBOPACK compile-time truthy", 1) {
                localStorage.setItem('gumi_manual_locked_months', JSON.stringify(updated));
            }
            return updated;
        });
    };
    const isMonthLocked = (month)=>{
        return lockedMonths.includes(month);
    };
    const [rates, setRates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultRates);
    const [classrooms, setClassrooms] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [meetings, setMeetings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [freeTrials, setFreeTrials] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [adjustments, setAdjustments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // 1. Cek sesi login di localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppProvider.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const savedUser = localStorage.getItem('gumi_current_user');
                if (savedUser) {
                    try {
                        setCurrentUser(JSON.parse(savedUser));
                    } catch (e) {
                        console.error('Error parsing stored user session:', e);
                    }
                }
                setIsAuthReady(true);
            }
        }
    }["AppProvider.useEffect"], []);
    // 2. Simpan sesi login ke localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppProvider.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                if (currentUser) {
                    localStorage.setItem('gumi_current_user', JSON.stringify(currentUser));
                } else {
                    localStorage.removeItem('gumi_current_user');
                }
            }
        }
    }["AppProvider.useEffect"], [
        currentUser
    ]);
    // 3. Tarik data dari Supabase
    const fetchAllData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[fetchAllData]": async ()=>{
            try {
                const { data: usersData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('users').select('*');
                if (usersData && usersData.length > 0) {
                    setUsers(usersData.map({
                        "AppProvider.useCallback[fetchAllData]": (u)=>({
                                id: u.id,
                                username: u.username,
                                name: u.name,
                                fullName: u.full_name || '',
                                gender: u.gender || undefined,
                                role: u.role,
                                employmentType: u.employment_type || 'contract',
                                password: u.password,
                                phone: u.phone,
                                address: u.address,
                                birthDate: u.birth_date,
                                institution: u.institution,
                                status: u.status
                            })
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
                const { data: ratesData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('rate_configs').select('*').eq('id', 'default_rates').single();
                if (ratesData) {
                    const contractBase = ratesData.contract?.baseFees || ratesData.base_fees || defaultRates.contract.baseFees;
                    const contractLdr = ratesData.contract?.ldrBonus || ratesData.ldr_bonus || defaultRates.contract.ldrBonus;
                    const internBase = ratesData.intern?.baseFees || defaultRates.intern.baseFees;
                    const internLdr = ratesData.intern?.ldrBonus || defaultRates.intern.ldrBonus;
                    setRates({
                        contract: {
                            baseFees: {
                                ...defaultRates.contract.baseFees,
                                ...contractBase
                            },
                            ldrBonus: {
                                ...defaultRates.contract.ldrBonus,
                                ...contractLdr
                            }
                        },
                        intern: {
                            baseFees: {
                                ...defaultRates.intern.baseFees,
                                ...internBase
                            },
                            ldrBonus: {
                                ...defaultRates.intern.ldrBonus,
                                ...internLdr
                            }
                        },
                        standardBonus: ratesData.standard_bonus || defaultRates.standardBonus,
                        standardDeductions: ratesData.standard_deductions || defaultRates.standardDeductions
                    });
                }
                const { data: classData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('classrooms').select('*');
                if (classData) {
                    setClassrooms(classData.map({
                        "AppProvider.useCallback[fetchAllData]": (c)=>({
                                id: c.id,
                                name: c.name,
                                type: c.type,
                                students: c.students,
                                totalMeetings: c.total_meetings,
                                ldrZone: c.ldr_zone || 'none',
                                status: c.status
                            })
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
                // Mengambil data pertemuan yang langsung diurutkan dari tanggal terbaru (descending)
                const { data: meetingData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').select('*').order('date', {
                    ascending: false
                });
                if (meetingData) {
                    setMeetings(meetingData.map({
                        "AppProvider.useCallback[fetchAllData]": (m)=>{
                            const hasValidLink = isValidYouTubeUrl(m.video_url);
                            return {
                                id: m.id,
                                classroomId: m.classroom_id,
                                meetingNumber: m.meeting_number,
                                tutorId: m.tutor_id,
                                tutorName: m.tutor_name,
                                date: m.date,
                                lesson: m.lesson,
                                notes: m.notes,
                                isLocked: m.is_locked,
                                ldrZoneSnapshot: m.ldr_zone_snapshot || 'none',
                                hasVideoClaim: hasValidLink || m.has_video_claim || false,
                                videoUrl: m.video_url || '',
                                isSentToParent: m.is_sent_to_parent || false
                            };
                        }
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
                const { data: trialsData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').select('*').order('date', {
                    ascending: false
                });
                if (trialsData) {
                    setFreeTrials(trialsData.map({
                        "AppProvider.useCallback[fetchAllData]": (ft)=>({
                                id: ft.id,
                                studentName: ft.student_name,
                                tutorId: ft.tutor_id,
                                tutorName: ft.tutor_name,
                                date: ft.date,
                                lesson: ft.lesson,
                                notes: ft.notes || '',
                                videoUrl: ft.video_url || '',
                                status: ft.status,
                                isSentToParent: ft.is_sent_to_parent || false
                            })
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
                const { data: adjData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('monthly_adjustments').select('*');
                if (adjData) {
                    setAdjustments(adjData.map({
                        "AppProvider.useCallback[fetchAllData]": (a)=>({
                                id: a.id,
                                tutorId: a.tutor_id,
                                month: a.month,
                                videoCount: a.video_count || 0,
                                reportCount: a.report_count || 0,
                                fnmCount: a.fnm_count || 0,
                                customBonusNominal: Number(a.custom_bonus_nominal || 0),
                                customBonusNote: a.custom_bonus_note || '',
                                applySukaDuka: a.apply_suka_duka ?? true,
                                lateAttendanceCount: a.late_attendance_count || 0,
                                violationCount: a.violation_count || 0,
                                lateVideoCount: a.late_video_count || 0,
                                suddenLeaveCount: a.sudden_leave_count || 0,
                                customDeductionNominal: Number(a.custom_deduction_nominal || 0),
                                customDeductionNote: a.custom_deduction_note || ''
                            })
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
                const { data: logsData } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('activity_logs').select('*').order('created_at', {
                    ascending: false
                }).limit(20);
                if (logsData) {
                    setActivityLogs(logsData.map({
                        "AppProvider.useCallback[fetchAllData]": (l)=>({
                                id: l.id,
                                userId: l.user_id,
                                userName: l.user_name,
                                role: l.role,
                                action: l.action,
                                details: l.details,
                                timestamp: l.timestamp
                            })
                    }["AppProvider.useCallback[fetchAllData]"]));
                }
            } catch (err) {
                console.error('Gagal mengambil data dari Supabase:', err);
            } finally{
                setIsDataReady(true);
            }
        }
    }["AppProvider.useCallback[fetchAllData]"], []);
    // 4. Supabase Realtime Listener
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppProvider.useEffect": ()=>{
            fetchAllData();
            const channel = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].channel('gumi-realtime-channel').on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'meetings'
            }, {
                "AppProvider.useEffect.channel": ()=>{
                    fetchAllData();
                }
            }["AppProvider.useEffect.channel"]).on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'free_trials'
            }, {
                "AppProvider.useEffect.channel": ()=>{
                    fetchAllData();
                }
            }["AppProvider.useEffect.channel"]).on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'classrooms'
            }, {
                "AppProvider.useEffect.channel": ()=>{
                    fetchAllData();
                }
            }["AppProvider.useEffect.channel"]).on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'monthly_adjustments'
            }, {
                "AppProvider.useEffect.channel": ()=>{
                    fetchAllData();
                }
            }["AppProvider.useEffect.channel"]).on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'users'
            }, {
                "AppProvider.useEffect.channel": ()=>{
                    fetchAllData();
                }
            }["AppProvider.useEffect.channel"]).subscribe();
            return ({
                "AppProvider.useEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].removeChannel(channel);
                }
            })["AppProvider.useEffect"];
        }
    }["AppProvider.useEffect"], [
        fetchAllData
    ]);
    const logActivity = async (action, details)=>{
        if (!currentUser) return;
        const newLog = {
            id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
            userId: currentUser.id,
            userName: currentUser.name,
            role: currentUser.role,
            action,
            details,
            timestamp: new Date().toLocaleString('id-ID')
        };
        setActivityLogs((prev)=>[
                newLog,
                ...prev
            ]);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('activity_logs').insert([
            {
                id: newLog.id,
                user_id: newLog.userId,
                user_name: newLog.userName,
                role: newLog.role,
                action,
                details,
                timestamp: newLog.timestamp
            }
        ]);
    };
    // LOGIN DENGAN VERIFIKASI HASH
    const login = async (username, plainPass)=>{
        const foundUser = users.find((u)=>u.username.toLowerCase() === username.trim().toLowerCase());
        if (!foundUser) return false;
        const isValid = await verifyPassword(plainPass, foundUser.password || '');
        if (!isValid) return false;
        if (foundUser.password && !foundUser.password.startsWith(HASH_PREFIX)) {
            const hashed = await hashPassword(plainPass);
            foundUser.password = hashed;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('users').update({
                password: hashed
            }).eq('id', foundUser.id);
        }
        setCurrentUser(foundUser);
        logActivity('LOGIN', `Berhasil masuk ke dalam sistem sebagai ${foundUser.role}`);
        return true;
    };
    const logout = ()=>{
        setCurrentUser(null);
        localStorage.removeItem('gumi_current_user');
        setActiveTab('dashboard');
    };
    // MANAJEMEN AKUN
    const addUser = async (userData)=>{
        const rawPass = userData.password || 'gumi123';
        const securedPassword = rawPass.startsWith(HASH_PREFIX) ? rawPass : await hashPassword(rawPass);
        // Bersihkan nama panggilan dari awalan Mr./Ms. manual agar tidak dobel saat diformat
        const cleanNickname = userData.name.trim().replace(/^(mr\.|ms\.|mrs\.|miss)\s+/i, '');
        const newUser = {
            ...userData,
            id: `usr-${Date.now()}`,
            name: cleanNickname,
            fullName: (userData.fullName || '').trim(),
            gender: userData.gender,
            employmentType: userData.employmentType || 'contract',
            password: securedPassword,
            status: 'active'
        };
        setUsers((prev)=>[
                ...prev,
                newUser
            ]);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('users').insert([
            {
                id: newUser.id,
                username: newUser.username,
                name: newUser.name,
                full_name: newUser.fullName || null,
                gender: newUser.gender || null,
                role: newUser.role,
                employment_type: newUser.employmentType,
                password: newUser.password,
                phone: newUser.phone,
                address: newUser.address,
                institution: newUser.institution,
                status: newUser.status
            }
        ]);
        logActivity('UPDATE_PAYROLL', `Menambahkan akun baru: ${newUser.name} (${newUser.role} - ${newUser.employmentType})`);
        await fetchAllData();
    };
    const updateUser = async (id, updatedData)=>{
        const payload = {
            ...updatedData
        };
        if (payload.name !== undefined) {
            payload.name = payload.name.trim().replace(/^(mr\.|ms\.|mrs\.|miss)\s+/i, '');
        }
        if (payload.fullName !== undefined) {
            payload.fullName = payload.fullName.trim();
        }
        if (payload.password && !payload.password.startsWith(HASH_PREFIX)) {
            payload.password = await hashPassword(payload.password);
        }
        setUsers((prev)=>prev.map((u)=>u.id === id ? {
                    ...u,
                    ...payload
                } : u));
        if (currentUser?.id === id) {
            setCurrentUser((prev)=>prev ? {
                    ...prev,
                    ...payload
                } : prev);
        }
        const supabasePayload = {
            ...payload
        };
        if (payload.employmentType !== undefined) {
            supabasePayload.employment_type = payload.employmentType;
            delete supabasePayload.employmentType;
        }
        if (payload.fullName !== undefined) {
            supabasePayload.full_name = payload.fullName || null;
            delete supabasePayload.fullName;
        }
        if (payload.gender !== undefined) {
            supabasePayload.gender = payload.gender || null;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('users').update(supabasePayload).eq('id', id);
        logActivity('UPDATE_PAYROLL', `Memperbarui data profil/kredensial akun: ID ${id}`);
        await fetchAllData();
    };
    const deleteUser = async (id)=>{
        if (currentUser?.id === id) {
            alert('Tidak dapat menghapus akun yang sedang aktif digunakan saat ini!');
            return false;
        }
        const target = users.find((u)=>u.id === id);
        setUsers((prev)=>prev.filter((u)=>u.id !== id));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('users').delete().eq('id', id);
        logActivity('UPDATE_PAYROLL', `Menghapus akun pengguna: ${target?.name || id}`);
        await fetchAllData();
        return true;
    };
    // RATE CONFIG
    const updateRates = async (newRates)=>{
        setRates(newRates);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('rate_configs').upsert({
            id: 'default_rates',
            contract: newRates.contract,
            intern: newRates.intern,
            base_fees: newRates.contract.baseFees,
            ldr_bonus: newRates.contract.ldrBonus,
            standard_bonus: newRates.standardBonus,
            standard_deductions: newRates.standardDeductions,
            updated_at: new Date().toISOString()
        });
        logActivity('UPDATE_RATES', 'Admin memperbarui konfigurasi ketentuan gaji (Kontrak & Magang)');
        await fetchAllData();
    };
    const resetRatesToDefault = async ()=>{
        setRates(defaultRates);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('rate_configs').upsert({
            id: 'default_rates',
            contract: defaultRates.contract,
            intern: defaultRates.intern,
            base_fees: defaultRates.contract.baseFees,
            ldr_bonus: defaultRates.contract.ldrBonus,
            standard_bonus: defaultRates.standardBonus,
            standard_deductions: defaultRates.standardDeductions,
            updated_at: new Date().toISOString()
        });
        logActivity('UPDATE_RATES', 'Admin mengembalikan ketentuan gaji ke nilai default SOP');
        await fetchAllData();
    };
    // KELAS & SISWA
    const addClassroom = async (classroomData)=>{
        const newClassroom = {
            ...classroomData,
            id: `cls-${Date.now()}`
        };
        setClassrooms((prev)=>[
                ...prev,
                newClassroom
            ]);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('classrooms').insert([
            {
                id: newClassroom.id,
                name: newClassroom.name,
                type: newClassroom.type,
                students: newClassroom.students,
                total_meetings: newClassroom.totalMeetings,
                ldr_zone: newClassroom.ldrZone,
                status: newClassroom.status
            }
        ]);
        await fetchAllData();
    };
    const updateClassroom = async (id, updatedData)=>{
        setClassrooms((prev)=>prev.map((c)=>c.id === id ? {
                    ...c,
                    ...updatedData
                } : c));
        const supabasePayload = {};
        if (updatedData.name !== undefined) supabasePayload.name = updatedData.name;
        if (updatedData.type !== undefined) supabasePayload.type = updatedData.type;
        if (updatedData.students !== undefined) supabasePayload.students = updatedData.students;
        if (updatedData.totalMeetings !== undefined) supabasePayload.total_meetings = updatedData.totalMeetings;
        if (updatedData.ldrZone !== undefined) supabasePayload.ldr_zone = updatedData.ldrZone;
        if (updatedData.status !== undefined) supabasePayload.status = updatedData.status;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('classrooms').update(supabasePayload).eq('id', id);
        const newLdrZone = updatedData.ldrZone || updatedData.ldr_zone;
        if (newLdrZone !== undefined) {
            setMeetings((prev)=>prev.map((m)=>m.classroomId === id ? {
                        ...m,
                        ldrZoneSnapshot: newLdrZone
                    } : m));
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').update({
                ldr_zone_snapshot: newLdrZone
            }).eq('classroom_id', id);
        }
        logActivity('UPDATE_PAYROLL', `Admin mengedit data kelas: ID ${id}`);
        await fetchAllData();
    };
    const deleteClassroom = async (id)=>{
        setClassrooms((prev)=>prev.filter((c)=>c.id !== id));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('classrooms').delete().eq('id', id);
        await fetchAllData();
    };
    // JURNAL MENGAJAR (MEETINGS)
    const addMeeting = async (meetingData)=>{
        if (!currentUser) return;
        const targetClass = classrooms.find((c)=>c.id === meetingData.classroomId);
        const existingIndex = meetings.findIndex((m)=>m.classroomId === meetingData.classroomId && m.meetingNumber === meetingData.meetingNumber);
        const determinedLdrZone = meetingData.ldrZoneSnapshot || meetingData.ldrZone || (targetClass ? targetClass.ldrZone : 'none');
        const cleanVideoUrl = (meetingData.videoUrl || '').trim();
        const hasValidVideo = isValidYouTubeUrl(cleanVideoUrl);
        const formattedTutorName = formatTutorDisplayName(currentUser.name, currentUser.gender);
        const meetingId = existingIndex >= 0 ? meetings[existingIndex].id : `mtg-${Date.now()}`;
        const newMeeting = {
            id: meetingId,
            classroomId: meetingData.classroomId,
            meetingNumber: meetingData.meetingNumber,
            tutorId: currentUser.id,
            tutorName: formattedTutorName,
            date: meetingData.date,
            lesson: meetingData.lesson,
            notes: meetingData.notes || '',
            isLocked: false,
            ldrZoneSnapshot: determinedLdrZone,
            hasVideoClaim: hasValidVideo,
            videoUrl: cleanVideoUrl,
            isSentToParent: false
        };
        if (existingIndex >= 0) {
            setMeetings((prev)=>{
                const copy = [
                    ...prev
                ];
                copy[existingIndex] = newMeeting;
                return copy;
            });
        } else {
            setMeetings((prev)=>[
                    newMeeting,
                    ...prev
                ]);
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').upsert({
            id: newMeeting.id,
            classroom_id: newMeeting.classroomId,
            meeting_number: newMeeting.meetingNumber,
            tutor_id: newMeeting.tutorId,
            tutor_name: newMeeting.tutorName,
            date: newMeeting.date,
            lesson: newMeeting.lesson,
            notes: newMeeting.notes,
            is_locked: newMeeting.isLocked,
            ldr_zone_snapshot: newMeeting.ldrZoneSnapshot,
            has_video_claim: newMeeting.hasVideoClaim,
            video_url: newMeeting.videoUrl,
            is_sent_to_parent: newMeeting.isSentToParent
        });
        logActivity('CREATE_MEETING', `Mengisi jurnal pertemuan #${meetingData.meetingNumber} di kelas ${targetClass?.name || ''}`);
        await fetchAllData();
    };
    const updateMeeting = async (meetingId, updatedData)=>{
        const determinedLdr = updatedData.ldrZoneSnapshot || updatedData.ldrZone;
        const cleanVideoUrl = (updatedData.videoUrl || '').trim();
        const hasValidVideo = isValidYouTubeUrl(cleanVideoUrl);
        const assignedUser = updatedData.tutorId ? users.find((u)=>u.id === updatedData.tutorId) : undefined;
        const formattedTutorName = assignedUser ? formatTutorDisplayName(assignedUser.name, assignedUser.gender) : updatedData.tutorName;
        setMeetings((prev)=>prev.map((m)=>{
                if (m.id !== meetingId) return m;
                return {
                    ...m,
                    date: updatedData.date,
                    lesson: updatedData.lesson,
                    notes: updatedData.notes,
                    videoUrl: cleanVideoUrl,
                    hasVideoClaim: hasValidVideo,
                    tutorId: updatedData.tutorId || m.tutorId,
                    tutorName: formattedTutorName || m.tutorName,
                    ldrZoneSnapshot: determinedLdr || m.ldrZoneSnapshot || 'none'
                };
            }));
        const supabaseUpdatePayload = {
            date: updatedData.date,
            lesson: updatedData.lesson,
            notes: updatedData.notes,
            video_url: cleanVideoUrl,
            has_video_claim: hasValidVideo,
            tutor_id: updatedData.tutorId,
            tutor_name: formattedTutorName
        };
        if (determinedLdr) {
            supabaseUpdatePayload.ldr_zone_snapshot = determinedLdr;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').update(supabaseUpdatePayload).eq('id', meetingId);
        logActivity('UPDATE_PAYROLL', `Admin mengoreksi data sesi jurnal (ID: ${meetingId})`);
        await fetchAllData();
    };
    const clearMeetingSlot = async (classroomId, meetingNumber)=>{
        setMeetings((prev)=>prev.filter((m)=>!(m.classroomId === classroomId && m.meetingNumber === meetingNumber)));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').delete().eq('classroom_id', classroomId).eq('meeting_number', meetingNumber);
        logActivity('UPDATE_PAYROLL', `Admin mengosongkan / mereset slot jurnal pertemuan #${meetingNumber}`);
        await fetchAllData();
    };
    const toggleLockMeeting = async (meetingId)=>{
        const target = meetings.find((m)=>m.id === meetingId);
        if (!target) return;
        const newLock = !target.isLocked;
        setMeetings((prev)=>prev.map((m)=>m.id === meetingId ? {
                    ...m,
                    isLocked: newLock
                } : m));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').update({
            is_locked: newLock
        }).eq('id', meetingId);
        await fetchAllData();
    };
    const toggleSentToParent = async (meetingId)=>{
        const target = meetings.find((m)=>m.id === meetingId);
        if (!target) return;
        const newStatus = !target.isSentToParent;
        setMeetings((prev)=>prev.map((m)=>m.id === meetingId ? {
                    ...m,
                    isSentToParent: newStatus
                } : m));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').update({
            is_sent_to_parent: newStatus
        }).eq('id', meetingId);
        await fetchAllData();
    };
    const lockEmptySlot = async (classroomId, meetingNumber)=>{
        if (currentUser?.role !== 'admin') return;
        const existing = meetings.find((m)=>m.classroomId === classroomId && m.meetingNumber === meetingNumber);
        if (existing) {
            toggleLockMeeting(existing.id);
        } else {
            const targetClass = classrooms.find((c)=>c.id === classroomId);
            const lockedPlaceholder = {
                id: `mtg-locked-${Date.now()}`,
                classroomId,
                meetingNumber,
                tutorId: '-',
                tutorName: 'Admin (Audit Lock)',
                date: new Date().toISOString().split('T')[0],
                lesson: 'Sesi Dikosongkan / Hangus oleh Admin',
                isLocked: true,
                ldrZoneSnapshot: targetClass ? targetClass.ldrZone : 'none',
                hasVideoClaim: false,
                videoUrl: '',
                isSentToParent: false
            };
            setMeetings((prev)=>[
                    lockedPlaceholder,
                    ...prev
                ]);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('meetings').insert([
                {
                    id: lockedPlaceholder.id,
                    classroom_id: lockedPlaceholder.classroomId,
                    meeting_number: lockedPlaceholder.meetingNumber,
                    tutor_id: lockedPlaceholder.tutorId,
                    tutor_name: lockedPlaceholder.tutorName,
                    date: lockedPlaceholder.date,
                    lesson: lockedPlaceholder.lesson,
                    is_locked: true,
                    ldr_zone_snapshot: lockedPlaceholder.ldrZoneSnapshot,
                    has_video_claim: false,
                    video_url: '',
                    is_sent_to_parent: false
                }
            ]);
            logActivity('CREATE_MEETING', `Admin mengunci slot pertemuan #${meetingNumber} (Hangus) di kelas ${targetClass?.name || ''}`);
            await fetchAllData();
        }
    };
    // FREE TRIALS
    const addFreeTrial = async (trialData)=>{
        if (!currentUser) return;
        const cleanVideoUrl = (trialData.videoUrl || '').trim();
        const formattedTutorName = formatTutorDisplayName(currentUser.name, currentUser.gender);
        const newTrial = {
            id: `ft-${Date.now()}`,
            studentName: trialData.studentName,
            tutorId: currentUser.id,
            tutorName: formattedTutorName,
            date: trialData.date,
            lesson: trialData.lesson,
            notes: trialData.notes || '',
            videoUrl: cleanVideoUrl,
            status: 'completed',
            isSentToParent: false
        };
        setFreeTrials((prev)=>[
                newTrial,
                ...prev
            ]);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').insert([
            {
                id: newTrial.id,
                student_name: newTrial.studentName,
                tutor_id: newTrial.tutorId,
                tutor_name: newTrial.tutorName,
                date: newTrial.date,
                lesson: newTrial.lesson,
                notes: newTrial.notes,
                video_url: newTrial.videoUrl,
                status: newTrial.status,
                is_sent_to_parent: false
            }
        ]);
        logActivity('CREATE_MEETING', `Mencatat sesi Free Trial untuk siswa: ${trialData.studentName}`);
        await fetchAllData();
    };
    const updateFreeTrial = async (trialId, updatedData)=>{
        const cleanVideoUrl = (updatedData.videoUrl || '').trim();
        const assignedUser = updatedData.tutorId ? users.find((u)=>u.id === updatedData.tutorId) : undefined;
        const formattedTutorName = assignedUser ? formatTutorDisplayName(assignedUser.name, assignedUser.gender) : updatedData.tutorName;
        setFreeTrials((prev)=>prev.map((ft)=>ft.id === trialId ? {
                    ...ft,
                    ...updatedData,
                    tutorName: formattedTutorName || ft.tutorName,
                    videoUrl: cleanVideoUrl
                } : ft));
        const payload = {
            student_name: updatedData.studentName,
            lesson: updatedData.lesson,
            date: updatedData.date,
            tutor_id: updatedData.tutorId,
            tutor_name: formattedTutorName,
            notes: updatedData.notes || '',
            video_url: cleanVideoUrl
        };
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').update(payload).eq('id', trialId);
        logActivity('UPDATE_PAYROLL', `Memperbarui data Free Trial ID: ${trialId}`);
        await fetchAllData();
    };
    const deleteFreeTrial = async (trialId)=>{
        setFreeTrials((prev)=>prev.filter((ft)=>ft.id !== trialId));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').delete().eq('id', trialId);
        logActivity('UPDATE_PAYROLL', `Menghapus sesi Free Trial ID: ${trialId}`);
        await fetchAllData();
    };
    const toggleFreeTrialStatus = async (trialId)=>{
        const target = freeTrials.find((ft)=>ft.id === trialId);
        if (!target) return;
        const newStatus = target.status === 'completed' ? 'pending' : 'completed';
        setFreeTrials((prev)=>prev.map((ft)=>ft.id === trialId ? {
                    ...ft,
                    status: newStatus
                } : ft));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').update({
            status: newStatus
        }).eq('id', trialId);
        await fetchAllData();
    };
    const toggleSentToParentTrial = async (trialId)=>{
        const target = freeTrials.find((ft)=>ft.id === trialId);
        if (!target) return;
        const newStatus = !target.isSentToParent;
        setFreeTrials((prev)=>prev.map((ft)=>ft.id === trialId ? {
                    ...ft,
                    isSentToParent: newStatus
                } : ft));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('free_trials').update({
            is_sent_to_parent: newStatus
        }).eq('id', trialId);
        await fetchAllData();
    };
    // MONTHLY ADJUSTMENTS
    const getAdjustmentForTutor = (tutorId, month)=>{
        const existing = adjustments.find((a)=>a.tutorId === tutorId && a.month === month);
        if (existing) return existing;
        return {
            id: `adj-${tutorId}-${month}`,
            tutorId,
            month,
            videoCount: 0,
            reportCount: 0,
            fnmCount: 0,
            customBonusNominal: 0,
            customBonusNote: '',
            applySukaDuka: true,
            lateAttendanceCount: 0,
            violationCount: 0,
            lateVideoCount: 0,
            suddenLeaveCount: 0,
            customDeductionNominal: 0,
            customDeductionNote: ''
        };
    };
    const saveAdjustment = async (adj)=>{
        const recordId = adj.id || `adj-${adj.tutorId}-${adj.month}`;
        const updatedAdj = {
            ...adj,
            id: recordId,
            videoCount: Number(adj.videoCount) || 0,
            reportCount: Number(adj.reportCount) || 0,
            fnmCount: Number(adj.fnmCount) || 0,
            customBonusNominal: Number(adj.customBonusNominal) || 0,
            customBonusNote: adj.customBonusNote || '',
            applySukaDuka: adj.applySukaDuka ?? true,
            lateAttendanceCount: Number(adj.lateAttendanceCount) || 0,
            violationCount: Number(adj.violationCount) || 0,
            lateVideoCount: Number(adj.lateVideoCount) || 0,
            suddenLeaveCount: Number(adj.suddenLeaveCount) || 0,
            customDeductionNominal: Number(adj.customDeductionNominal) || 0,
            customDeductionNote: adj.customDeductionNote || ''
        };
        setAdjustments((prev)=>{
            const idx = prev.findIndex((a)=>a.tutorId === adj.tutorId && a.month === adj.month);
            if (idx >= 0) {
                const copy = [
                    ...prev
                ];
                copy[idx] = updatedAdj;
                return copy;
            }
            return [
                ...prev,
                updatedAdj
            ];
        });
        const payload = {
            id: recordId,
            tutor_id: updatedAdj.tutorId,
            month: updatedAdj.month,
            video_count: updatedAdj.videoCount,
            report_count: updatedAdj.reportCount,
            fnm_count: updatedAdj.fnmCount,
            custom_bonus_nominal: updatedAdj.customBonusNominal,
            custom_bonus_note: updatedAdj.customBonusNote,
            apply_suka_duka: updatedAdj.applySukaDuka,
            late_attendance_count: updatedAdj.lateAttendanceCount,
            violation_count: updatedAdj.violationCount,
            late_video_count: updatedAdj.lateVideoCount,
            sudden_leave_count: updatedAdj.suddenLeaveCount,
            custom_deduction_nominal: updatedAdj.customDeductionNominal,
            custom_deduction_note: updatedAdj.customDeductionNote
        };
        const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('monthly_adjustments').upsert(payload);
        if (error) {
            console.error('Detail Error Supabase:', error);
            alert(`Gagal menyimpan: ${error.message}`);
        } else {
            logActivity('UPDATE_PAYROLL', `Memperbarui rincian bonus & potongan tutor ID: ${adj.tutorId} (${adj.month})`);
            await fetchAllData();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
        value: {
            isAuthReady,
            isDataReady,
            currentUser,
            users,
            activityLogs,
            login,
            logout,
            addUser,
            updateUser,
            deleteUser,
            getFormattedTutorName,
            activeTab,
            setActiveTab,
            selectedMonth,
            setSelectedMonth,
            isJournalLocked,
            toggleJournalLock,
            lockedMonths,
            toggleLockMonth,
            isMonthLocked,
            rates,
            updateRates,
            resetRatesToDefault,
            classrooms,
            addClassroom,
            updateClassroom,
            deleteClassroom,
            meetings,
            addMeeting,
            updateMeeting,
            clearMeetingSlot,
            toggleLockMeeting,
            lockEmptySlot,
            toggleSentToParent,
            freeTrials,
            addFreeTrial,
            updateFreeTrial,
            deleteFreeTrial,
            toggleFreeTrialStatus,
            toggleSentToParentTrial,
            adjustments,
            getAdjustmentForTutor,
            saveAdjustment,
            refreshData: fetchAllData
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AppContext.tsx",
        lineNumber: 1221,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AppProvider, "RUMDITnNeh5L/RGdf7amwk1Bo6s=");
_c = AppProvider;
const useApp = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
_s1(useApp, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AppProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/supabase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-client] (ecmascript) <locals>");
;
const supabaseUrl = ("TURBOPACK compile-time value", "https://roghpdkljupfotpmkonv.supabase.co") || '';
const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvZ2hwZGtsanVwZm90cG1rb252Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAyNzMwNTQsImV4cCI6MjEwNTg0OTA1NH0.z8hUsZNU2KgRgLTnIrHODJedpdci7BQFTDadUlk-IlY") || '';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_00cfbni._.js.map