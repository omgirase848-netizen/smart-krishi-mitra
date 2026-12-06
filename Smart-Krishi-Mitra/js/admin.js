
// Smart Krishi Mitra - Admin Module
// Demo version: data is stored only in this browser.

const AdminModule = {
  getReports() {
    return JSON.parse(
      localStorage.getItem("skm_reports") || "[]"
    );
  },

  addReport(report) {
    const reports = this.getReports();

    reports.push({
      id: Date.now(),
      title: report.title || "Untitled report",
      message: report.message || "",
      status: "Pending",
      createdAt: new Date().toISOString()
    });

    localStorage.setItem(
      "skm_reports",
      JSON.stringify(reports)
    );

    return true;
  },

  updateReportStatus(id, status) {
    const allowed = ["Pending", "Reviewed", "Resolved"];

    if (!allowed.includes(status)) {
      return false;
    }

    const reports = this.getReports();
    const report = reports.find(item => item.id === id);

    if (!report) return false;

    report.status = status;

    localStorage.setItem(
      "skm_reports",
      JSON.stringify(reports)
    );

    return true;
  },

  getDashboardSummary() {
    const reports = this.getReports();

    return {
      totalReports: reports.length,
      pending: reports.filter(r => r.status === "Pending").length,
      reviewed: reports.filter(r => r.status === "Reviewed").length,
      resolved: reports.filter(r => r.status === "Resolved").length
    };
  }
};

window.AdminModule = AdminModule;
