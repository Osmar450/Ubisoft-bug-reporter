import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface BugReportData {
    title: string;
    description: string;
    severity: string;
    project: string;
    steps: string;
    expected: string;
    actual: string;
    environment: string;
    attachments?: string[];
    reporter: string;
    date: string;
}

export const generateBugReportPDF = (data: BugReportData): void => {
    const doc = new jsPDF();

    // Header with Ubisoft branding
    doc.setFillColor(0, 145, 242); // Ubisoft blue
    doc.rect(0, 0, 210, 35, 'F');

    // Logo text
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('UBISOFT', 15, 15);

    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('QA Bug Report', 15, 25);

    // Report ID and Date
    doc.setFontSize(9);
    doc.text(`Report Date: ${data.date}`, 150, 15, { align: 'right' });
    doc.text(`Reporter: ${data.reporter}`, 150, 20, { align: 'right' });

    // Reset text color
    doc.setTextColor(0, 0, 0);

    let yPos = 45;

    // Title Section
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Bug Title', 15, yPos);
    yPos += 7;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    const titleLines = doc.splitTextToSize(data.title, 180);
    doc.text(titleLines, 15, yPos);
    yPos += titleLines.length * 6 + 8;

    // Details Table
    autoTable(doc, {
        startY: yPos,
        head: [['Field', 'Value']],
        body: [
            ['Project', data.project],
            ['Severity', data.severity],
            ['Environment', data.environment],
        ],
        theme: 'grid',
        headStyles: {
            fillColor: [0, 145, 242],
            textColor: [255, 255, 255],
            fontStyle: 'bold',
        },
        styles: {
            fontSize: 10,
            cellPadding: 5,
        },
        columnStyles: {
            0: { cellWidth: 40, fontStyle: 'bold' },
            1: { cellWidth: 'auto' },
        },
    });

    yPos = (doc as any).lastAutoTable.finalY + 10;

    // Description Section
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Description', 15, yPos);
    yPos += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const descLines = doc.splitTextToSize(data.description, 180);
    doc.text(descLines, 15, yPos);
    yPos += descLines.length * 5 + 8;

    // Check if we need a new page
    if (yPos > 250) {
        doc.addPage();
        yPos = 20;
    }

    // Steps to Reproduce
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Steps to Reproduce', 15, yPos);
    yPos += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const stepsLines = doc.splitTextToSize(data.steps, 180);
    doc.text(stepsLines, 15, yPos);
    yPos += stepsLines.length * 5 + 8;

    // Check if we need a new page
    if (yPos > 250) {
        doc.addPage();
        yPos = 20;
    }

    // Expected vs Actual
    autoTable(doc, {
        startY: yPos,
        head: [['Expected Result', 'Actual Result']],
        body: [[data.expected, data.actual]],
        theme: 'grid',
        headStyles: {
            fillColor: [0, 145, 242],
            textColor: [255, 255, 255],
            fontStyle: 'bold',
        },
        styles: {
            fontSize: 10,
            cellPadding: 5,
        },
    });

    yPos = (doc as any).lastAutoTable.finalY + 10;

    // Attachments
    if (data.attachments && data.attachments.length > 0) {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Attachments', 15, yPos);
        yPos += 7;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        data.attachments.forEach((attachment, index) => {
            doc.text(`${index + 1}. ${attachment}`, 20, yPos);
            yPos += 6;
        });
    }

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
            `Page ${i} of ${pageCount}`,
            doc.internal.pageSize.width / 2,
            doc.internal.pageSize.height - 10,
            { align: 'center' }
        );
        doc.text(
            '© 2025 Ubisoft Entertainment. Confidential and Proprietary.',
            doc.internal.pageSize.width / 2,
            doc.internal.pageSize.height - 5,
            { align: 'center' }
        );
    }

    // Generate filename
    const filename = `Bug_Report_${data.title.replace(/[^a-z0-9]/gi, '_').substring(0, 30)}_${new Date().getTime()}.pdf`;

    // Save the PDF
    doc.save(filename);
};

export const generateDashboardPDF = (data: any): void => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(0, 145, 242);
    doc.rect(0, 0, 210, 30, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('UBISOFT QA Dashboard', 15, 15);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated: ${new Date().toLocaleString()}`, 15, 23);

    doc.setTextColor(0, 0, 0);

    let yPos = 40;

    // Summary Stats
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Summary Statistics', 15, yPos);
    yPos += 10;

    autoTable(doc, {
        startY: yPos,
        head: [['Metric', 'Value']],
        body: [
            ['Total Bugs', data.totalBugs || '0'],
            ['Active Bugs', data.activeBugs || '0'],
            ['Resolved Today', data.resolvedToday || '0'],
            ['Critical Bugs', data.criticalBugs || '0'],
            ['Average Resolution Time', data.avgResolutionTime || 'N/A'],
        ],
        theme: 'striped',
        headStyles: {
            fillColor: [0, 145, 242],
            textColor: [255, 255, 255],
        },
    });

    yPos = (doc as any).lastAutoTable.finalY + 15;

    // Bugs by Project
    if (data.bugsByProject && data.bugsByProject.length > 0) {
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Bugs by Project', 15, yPos);
        yPos += 10;

        autoTable(doc, {
            startY: yPos,
            head: [['Project', 'Bug Count']],
            body: data.bugsByProject.map((item: any) => [item.name, item.bugs.toString()]),
            theme: 'grid',
            headStyles: {
                fillColor: [0, 145, 242],
                textColor: [255, 255, 255],
            },
        });

        yPos = (doc as any).lastAutoTable.finalY + 15;
    }

    // Severity Distribution
    if (data.severityData && data.severityData.length > 0) {
        if (yPos > 230) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Severity Distribution', 15, yPos);
        yPos += 10;

        autoTable(doc, {
            startY: yPos,
            head: [['Severity', 'Count', 'Percentage']],
            body: data.severityData.map((item: any) => {
                const total = data.severityData.reduce((sum: number, s: any) => sum + s.value, 0);
                const percentage = ((item.value / total) * 100).toFixed(1);
                return [item.name, item.value.toString(), `${percentage}%`];
            }),
            theme: 'striped',
            headStyles: {
                fillColor: [0, 145, 242],
                textColor: [255, 255, 255],
            },
        });
    }

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
            `Page ${i} of ${pageCount}`,
            doc.internal.pageSize.width / 2,
            doc.internal.pageSize.height - 10,
            { align: 'center' }
        );
        doc.text(
            '© 2025 Ubisoft Entertainment. Confidential and Proprietary.',
            doc.internal.pageSize.width / 2,
            doc.internal.pageSize.height - 5,
            { align: 'center' }
        );
    }

    const filename = `QA_Dashboard_${new Date().getTime()}.pdf`;
    doc.save(filename);
};
