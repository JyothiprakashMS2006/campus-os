import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateAcademicReport = (studentData) => {
    const doc = new jsPDF();
    const { profile, semesters, currentGrades, attendance, certificates } = studentData;

    // --- Header ---
    doc.setFillColor(17, 24, 39); // Dark blue/gray
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('Academic Report', 20, 20);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${profile.institution}`, 20, 30);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 150, 30);

    // --- Student Profile ---
    doc.setTextColor(0, 0, 0); // Reset text color
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Student Profile', 20, 55);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${profile.name}`, 20, 65);
    doc.text(`Roll No: ${profile.rollNo}`, 20, 71);
    doc.text(`Department: ${profile.dept}`, 20, 77);
    doc.text(`Year/Section: ${profile.year} - ${profile.section}`, 120, 65);
    doc.text(`Email: ${profile.email}`, 120, 71);
    doc.text(`Mobile: ${profile.mobile}`, 120, 77);

    // --- Academic Performance (Semesters) ---
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Semester Performance', 20, 95);

    const semTableData = semesters.map(sem => [
        sem.id,
        sem.credits,
        sem.gpa,
        sem.status
    ]);

    doc.autoTable({
        startY: 100,
        head: [['Semester', 'Credits', 'SGPA', 'Status']],
        body: semTableData,
        theme: 'grid',
        headStyles: { fillColor: [14, 165, 233] }, // Sky blue
        styles: { fontSize: 10 }
    });

    // --- Current Grades ---
    let finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.text('Current Semester Grades', 20, finalY);

    const gradeTableData = currentGrades.map(grade => [
        grade.subject,
        grade.credits,
        grade.score,
        grade.grade
    ]);

    doc.autoTable({
        startY: finalY + 5,
        head: [['Subject', 'Credits', 'Score', 'Grade']],
        body: gradeTableData,
        theme: 'striped',
        headStyles: { fillColor: [234, 88, 12] }, // Orange
        styles: { fontSize: 10 }
    });

    // --- Attendance Summary ---
    finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.text('Attendance Summary', 20, finalY);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Overall Percentage: ${attendance.overall}%`, 20, finalY + 10);
    doc.text(`Days Present: ${attendance.present}`, 20, finalY + 16);
    doc.text(`Days Absent: ${attendance.absent}`, 80, finalY + 16);

    // --- Certificates ---
    finalY += 30;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Certificates & Achievements', 20, finalY);

    const certTableData = certificates.map(cert => [
        cert.title,
        cert.issuer,
        cert.date
    ]);

    doc.autoTable({
        startY: finalY + 5,
        head: [['Title', 'Issuer', 'Date']],
        body: certTableData,
        theme: 'plain',
        headStyles: { fillColor: [16, 185, 129] }, // Green
        styles: { fontSize: 9 }
    });

    // --- Footer ---
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text('This is a computer-generated document. No signature is required.', 105, 290, { align: 'center' });
    }

    // Save File
    doc.save(`${profile.name.replace(' ', '_')}_Academic_Report_2026.pdf`);
};
