from models.applications_model import Application
from models.jobs_model import Job
from models.db import db


# ✅ Existing Apply Check
def check_existing_application(user_id, job_id):
    return Application.query.filter_by(
        user_id=user_id,
        job_id=job_id
    ).first()


# ✅ Job Exists
def check_job_exists(job_id):
    return Job.query.filter_by(id=job_id).first()


# ✅ Insert New Application
def insert_application(user_id, job_id):

    new_application = Application(
        user_id=user_id,
        job_id=job_id,
        status="Applied",
        is_viewed_by_recruiter=False
    )

    db.session.add(new_application)
    db.session.commit()


# ✅ My Applications with Tracker
def get_user_applications(user_id):

    return db.session.query(
        Application.id,
        Job.title,
        Job.location,
        Application.status,
        Application.is_viewed_by_recruiter
    ).join(
        Job, Application.job_id == Job.id
    ).filter(
        Application.user_id == user_id
    ).all()


# ✅ Get Owner
def get_application_owner(application_id):

    app = Application.query.filter_by(
        id=application_id
    ).first()

    return app


# ✅ Withdraw
def delete_application(application_id):

    app = Application.query.filter_by(
        id=application_id
    ).first()

    if app:
        db.session.delete(app)
        db.session.commit()