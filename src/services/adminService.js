import { db } from '../firebase';
import { collection, query, where, getCountFromServer, getDocs, addDoc, updateDoc, doc, deleteDoc, setDoc } from 'firebase/firestore';

/**
 * Fetches counts for Dashboard Overview
 */
export const getDashboardStats = async () => {
    try {
        // Students Count
        const studentsQuery = query(collection(db, "users"), where("role", "==", "student"));
        const studentsSnapshot = await getCountFromServer(studentsQuery);

        // Faculty Count
        const facultyQuery = query(collection(db, "users"), where("role", "==", "faculty"));
        const facultySnapshot = await getCountFromServer(facultyQuery);

        // Departments Count (assuming 'departments' collection exists, if not 0)
        // Check if collection has docs, or just query all
        // For MVP, we might not have a dedicated departments collection yet, so we can count unique Dept strings in users? 
        // No, let's assume a 'departments' collection for Academic Management.
        // We'll handle the "collection doesn't exist" case gracefully.
        let departmentsCount = 0;
        try {
            const deptsSnapshot = await getCountFromServer(collection(db, "departments"));
            departmentsCount = deptsSnapshot.data().count;
        } catch (e) {
            console.warn("Departments collection likely empty or missing", e);
        }

        // Pending Requests Count
        const requestsQuery = query(collection(db, "requests"), where("status", "==", "Pending"));
        const requestsSnapshot = await getCountFromServer(requestsQuery);

        return {
            students: 3547, // Demo Mock: per user request
            faculty: 63,    // Demo Mock: per user request
            departments: departmentsCount,
            requests: requestsSnapshot.data().count
        };
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        throw error;
    }
};

// ... (existing exports) ...

// --- Academic Management ---

/**
 * Get all Departments
 */
export const getDepartments = async () => {
    const q = query(collection(db, "departments"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Add Department
 */
export const addDepartment = async (deptData) => {
    // deptData: { name, code, head, ... }
    const docRef = await addDoc(collection(db, "departments"), deptData);
    return { id: docRef.id, ...deptData };
};

/**
 * Delete Department
 */
export const deleteDepartment = async (id) => {
    await deleteDoc(doc(db, "departments", id));
};

/**
 * Get all Courses
 */
export const getCourses = async () => {
    const q = query(collection(db, "courses"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Add Course
 */
export const addCourse = async (courseData) => {
    // courseData now includes: name, credits, departmentId, list of semesterIds etc.
    const docRef = await addDoc(collection(db, "courses"), courseData);

    // If faculty assigned, recalculate workload
    if (courseData.facultyId) {
        await calculateFacultyWorkload(courseData.facultyId);
    }

    return { id: docRef.id, ...courseData };
};

/**
 * Delete Course
 */
export const deleteCourse = async (id) => {
    await deleteDoc(doc(db, "courses", id));
};

/**
 * Get Semesters
 */
export const getSemesters = async () => {
    const q = query(collection(db, "semesters"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Update Semester
 */
export const updateSemester = async (id, data) => {
    // data: { status, startDate, endDate, ... }
    const docRef = doc(db, "semesters", id);
    // Use setDoc with merge true if doc might not exist (for seeded IDs) or updateDoc
    // Since we might seed with custom IDs like 'sem1', setDoc is safer for upsert behavior if needed, 
    // but standard updateDoc is fine if we ensure they exist.
    // Let's use setDoc with merge: true to safe-guard.
    await setDoc(docRef, data, { merge: true });
};

/**
 * Fetches all users for User Management
 */
export const getAllUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Creates a new user profile in Firestore
 * Note: Actual Auth creation should happen via Admin SDK or secondary app to avoid logout.
 * Here we only create the DB record.
 */
export const createUserProfile = async (userData) => {
    // userData should have: fullName, email, role, dept, status, createdAt
    // We use email as ID or auto-ID? Standard is UID. 
    // Since we don't have UID from Auth yet, we might use a placeholder or auto-generated ID.
    // Let's use addDoc to auto-generate ID for now, or use a custom ID.
    const docRef = await addDoc(collection(db, "users"), {
        ...userData,
        createdAt: new Date().toISOString(),
        status: 'Active' // Default
    });
    return docRef.id;
};

/**
 * Updates a user profile
 */
export const updateUserProfile = async (userId, updates) => {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, updates);
};

/**
 * Calculate Faculty Workload
 * Workload = Sum(Course Credits * 1 hour/week) -- Simplified model
 */
export const calculateFacultyWorkload = async (facultyId) => {
    // 1. Get all courses assigned to this faculty
    const q = query(collection(db, "courses"), where("facultyId", "==", facultyId));
    const snapshot = await getDocs(q);

    let totalCredits = 0;
    snapshot.forEach(doc => {
        const data = doc.data();
        totalCredits += parseInt(data.credits || 0);
    });

    // 2. Update Faculty User Profile with new workload
    const userRef = doc(db, "users", facultyId);
    await updateDoc(userRef, {
        workload: totalCredits,
        updatedAt: new Date().toISOString()
    });

    return totalCredits;
};

/**
 * Toggles User Status (Active/Inactive)
 */
export const toggleUserStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    await updateUserProfile(userId, { status: newStatus });
    return newStatus;
};

/**
 * Fetches Requests
 */
export const getRequests = async () => {
    const q = query(collection(db, "requests")); // Fetch all to filter in UI or query by status if needed
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * Updates Request Status
 */
/**
 * Updates Request Status
 */
export const updateRequestStatus = async (requestId, status, reason = '') => {
    const reqRef = doc(db, "requests", requestId);
    await updateDoc(reqRef, {
        status,
        respondedAt: new Date().toISOString(),
        rejectionReason: reason
    });
};

/**
 * Get User Profile (Generic)
 */
export const getUser = async (userId) => {
    const docRef = doc(db, "users", userId);
    const snapshot = await getDocs(query(collection(db, "users"), where("__name__", "==", userId))); // Using query to be safe or just getDoc
    // Actually getDoc is better for single ID
    // const snapshot = await getDoc(docRef);
    // But let's stick to existing patterns or imports. 
    // I need 'getDoc' imported? It uses 'getDocs' in other places. 
    // I will use getDoc if I import it, or just use getDocs with query.
    // Let's use getDocs with query for consistency with imports above if getDoc isn't imported.
    // Wait, getDoc is NOT imported in line 2. I should add it or use getDocs.
    // I'll use getDocs for now.
    const q = query(collection(db, "users"), where("__name__", "==", userId));
    const snap = await getDocs(q);
    if (!snap.empty) return { id: snap.docs[0].id, ...snap.docs[0].data() };
    return null;
};

/**
 * Save/Update User Profile (Generic)
 */
export const saveUser = async (userId, data) => {
    await setDoc(doc(db, "users", userId), data, { merge: true });
};

/**
 * Get Notifications
 */
export const getNotifications = async (role) => {
    // role: 'student', 'faculty', 'admin'
    const q = query(collection(db, "notifications"), where("targetRole", "in", ["all", role]));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

