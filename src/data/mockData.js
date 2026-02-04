export const mockStudentData = {
    profile: {
        name: "Balu Mahi",
        rollNo: "CSE23A041",
        dept: "Computer Science & Engineering",
        year: "3rd Year",
        section: "A",
        email: "balu.mahi@campusos.edu",
        mobile: "+91 98765 43210",
        dob: "2004-08-12",
        gender: "Male",
        institution: "CampusOS Institute of Technology",
        cgpa: 8.7,
        attendance: 85,
        credits: 92,
        address: "123, Student Hostel Block B, CampusOS",
        skills: ["React", "Python", "Data Structures", "UI/UX"]
    },
    semesters: [
        { id: 'Sem 1', gpa: 7.4, credits: 24, status: 'Completed', month: 'Dec 2023' },
        { id: 'Sem 2', gpa: 8.1, credits: 24, status: 'Completed', month: 'May 2024' },
        { id: 'Sem 3', gpa: 8.7, credits: 26, status: 'Completed', month: 'Dec 2024' },
        { id: 'Sem 4', gpa: 9.0, credits: 26, status: 'Projected', month: 'May 2025' },
    ],
    currentGrades: [
        { subject: 'Data Structures', grade: 'A', score: 92, credits: 4 },
        { subject: 'Database Systems', grade: 'A+', score: 96, credits: 4 },
        { subject: 'Operating Systems', grade: 'B+', score: 88, credits: 3 },
        { subject: 'Computer Networks', grade: 'A-', score: 90, credits: 3 },
        { subject: 'Software Engineering', grade: 'B', score: 82, credits: 3 },
    ],
    attendance: {
        overall: 82, // Updated to match Attendance.jsx target
        present: 143,
        absent: 8,
        subjects: [
            { name: 'Operating Systems', attended: 41, total: 50, color: '#0EA5E9' },
            { name: 'Data Structures', attended: 45, total: 50, color: '#8B5CF6' },
            { name: 'Mathematics', attended: 35, total: 45, color: '#10B981' },
            { name: 'Software Engineering', attended: 25, total: 30, color: '#F59E0B' },
        ]
    },
    certificates: [
        { id: 1, title: 'Web Development Bootcamp', issuer: 'CampusOS Tech Club', date: 'Aug 2026' },
        { id: 2, title: 'Participation - Hackathon 2026', issuer: 'Tech Fest Committee', date: 'Jul 2026' },
        { id: 3, title: 'Academic Excellence Award', issuer: 'Dean\'s Office', date: 'May 2026' },
        { id: 4, title: 'Volunteer Appreciation', issuer: 'NSS Unit', date: 'Mar 2026' },
    ],
    timetable: {
        semester: 5,
        dept: 'Computer Science',
        section: 'A',
        timeSlots: [
            "09:30 - 10:20", "10:20 - 11:10", "11:10 - 12:00", "12:00 - 12:50",
            "12:50 - 01:50", // Lunch
            "01:50 - 02:40", "02:40 - 03:30", "03:30 - 04:20"
        ],
        schedule: [
            { day: "Monday", periods: ["Operating Systems", "DBMS", "Comp. Networks", "Software Engg", "LUNCH", "AI Lab", "AI Lab", "AI Lab"] },
            { day: "Tuesday", periods: ["Web Technologies", "Automata Theory", "Operating Systems", "DBMS", "LUNCH", "Library", "Sports", "Mentoring"] },
            { day: "Wednesday", periods: ["Comp. Networks", "Software Engg", "Web Technologies", "Automata Theory", "LUNCH", "IDS Lab", "IDS Lab", "IDS Lab"] },
            { day: "Thursday", periods: ["DBMS", "Operating Systems", "Comp. Networks", "Web Technologies", "LUNCH", "Mini Project", "Mini Project", "Seminar"] },
            { day: "Friday", periods: ["Software Engg", "Automata Theory", "Professional Ethics", "Aptitude", "LUNCH", "FSD Lab", "FSD Lab", "FSD Lab"] },
            { day: "Saturday", periods: ["Counseling", "Club Activities", "Club Activities", "Sports", "LUNCH", "Free", "Free", "Free"] }
        ]
    },
    feeDetails: {
        academicYear: '2025-2026',
        summary: {
            total: 98500,
            paid: 70000,
            due: 28500,
            lastDate: '2026-03-15',
            status: 'Partial' // Paid, Partial, Overdue
        },
        breakdown: [
            { id: 1, component: 'Tuition Fee', amount: 60000 },
            { id: 2, component: 'Hostel Fee', amount: 35000 },
            { id: 3, component: 'Exam Fee', amount: 2000 },
            { id: 4, component: 'Event / Activity Fee', amount: 1500 }
        ],
        history: [
            { id: 1, semester: 'Semester 4', amount: 95000, status: 'Fully Paid', date: 'Oct 2025' },
            { id: 2, semester: 'Semester 3', amount: 95000, status: 'Fully Paid', date: 'Mar 2025' },
            { id: 3, semester: 'Semester 2', amount: 92000, status: 'Fully Paid', date: 'Oct 2024' },
            { id: 4, semester: 'Semester 1', amount: 92000, status: 'Fully Paid', date: 'Mar 2024' }
        ]
    }
};
