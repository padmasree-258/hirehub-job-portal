from models.db import db
from models.jobs_model import Job
from models.applications_model import Application


# 📊 DASHBOARD SUMMARY
def fetch_dashboard_summary(recruiter_id):

    active_jobs = Job.query.filter_by(
        recruiter_id=recruiter_id,
        status="active"
    ).count()

    closed_jobs = Job.query.filter_by(
        recruiter_id=recruiter_id,
        status="closed"
    ).count()

    total_applicants = db.session.query(
        Application
    ).join(
        Job, Job.id == Application.job_id
    ).filter(
        Job.recruiter_id == recruiter_id
    ).count()

    shortlisted = db.session.query(
        Application
    ).join(
        Job, Job.id == Application.job_id
    ).filter(
        Job.recruiter_id == recruiter_id,
        Application.status == "Shortlisted"
    ).count()

    return {
        "active_jobs": active_jobs,
        "closed_jobs": closed_jobs,
        "total_applicants": total_applicants,
        "shortlisted": shortlisted
    }