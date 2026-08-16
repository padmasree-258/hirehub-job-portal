from models.jobs_model import Job
from models.applications_model import Application
from models.db import db


# ➕ CREATE JOB
def create_job(recruiter_id, data):

    job = Job(
        title=data.get("title"),
        description=data.get("description"),
        skills=data.get("skills"),
        location=data.get("location"),
        experience_level=data.get("experience_level"),
        job_type=data.get("job_type"),
        salary=data.get("salary"),
        recruiter_id=recruiter_id,
        status="active",
        is_featured=0
    )

    db.session.add(job)
    db.session.commit()


# 📋 MY JOBS
# 📋 MY JOBS (FULL JOB OBJECT + APPLICANT COUNT)
def fetch_my_jobs(recruiter_id):

    jobs = Job.query.filter_by(recruiter_id=recruiter_id).all()

    result = []

    for job in jobs:
        applicant_count = Application.query.filter_by(job_id=job.id).count()

        result.append({
            "id": job.id,
            "title": job.title,
            "description": job.description,
            "skills": job.skills,
            "location": job.location,
            "experience_level": job.experience_level,
            "job_type": job.job_type,
            "salary": job.salary,
            "status": job.status,
            "is_featured": bool(job.is_featured),
            "applicants": applicant_count
        })

    return result


# 🔐 OWNERSHIP CHECK
def get_job_owner(job_id, recruiter_id):

    job = Job.query.filter_by(id=job_id).first()

    if job and job.recruiter_id == recruiter_id:
        return True

    return False


# ✏️ UPDATE JOB
def update_job(job_id, data):

    job = Job.query.filter_by(id=job_id).first()

    if job:
        job.title = data.get("title")
        job.description = data.get("description")
        job.skills = data.get("skills")
        job.location = data.get("location")
        job.experience_level = data.get("experience_level")
        job.job_type = data.get("job_type")
        job.salary = data.get("salary")

        db.session.commit()


# ❌ DELETE JOB
def delete_job(job_id):

    job = Job.query.filter_by(id=job_id).first()

    if job:
        db.session.delete(job)
        db.session.commit()


# 🔒 CLOSE JOB
def close_job(job_id):

    job = Job.query.filter_by(id=job_id).first()

    if job:
        job.status = "closed"
        db.session.commit()


# ⭐ FEATURE JOB
def feature_job(job_id):

    job = Job.query.filter_by(id=job_id).first()

    if job:
        job.is_featured = 1
        db.session.commit()


# ❌ UNFEATURE JOB
def unfeature_job(job_id):

    job = Job.query.filter_by(id=job_id).first()

    if job:
        job.is_featured = 0
        db.session.commit()
def fetch_closed_jobs(recruiter_id):

    return Job.query.filter_by(
        recruiter_id=recruiter_id,
        status="closed"
    ).all()