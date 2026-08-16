from models.SavedJob import SavedJob
from models.db import db
from models.jobs_model import Job


# ➕ Save job
def save_job(user_id, job_id):

    existing = SavedJob.query.filter_by(
        user_id=user_id,
        job_id=job_id
    ).first()

    if existing:
        return False

    saved = SavedJob(user_id=user_id, job_id=job_id)
    db.session.add(saved)
    db.session.commit()
    return True


# ❌ Remove saved job
def remove_saved_job(user_id, job_id):

    saved = SavedJob.query.filter_by(
        user_id=user_id,
        job_id=job_id
    ).first()

    if saved:
        db.session.delete(saved)
        db.session.commit()


# 📌 Get saved jobs
def get_saved_jobs(user_id):

    return db.session.query(Job).join(
        SavedJob, SavedJob.job_id == Job.id
    ).filter(SavedJob.user_id == user_id).all()