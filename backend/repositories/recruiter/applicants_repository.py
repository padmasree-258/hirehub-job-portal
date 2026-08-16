from models.db import db
from models.jobs_model import Job
from models.user_model import User
from models.applications_model import Application
from models.notifications_model import Notification


# 🔹 GET JOB + APPLICANTS
def get_job_and_applicants(job_id, recruiter_id):

    job = Job.query.filter_by(
        id=job_id,
        recruiter_id=recruiter_id
    ).first()

    if not job:
        return None, None

    applicants = db.session.query(
        Application.id,
        User.id,
        User.name,
        Application.status,
        Application.is_viewed_by_recruiter
    ).join(
        User, User.id == Application.user_id
    ).filter(
        Application.job_id == job_id
    ).all()

    return job, applicants


# 🔥 MARK AS VIEWED (Delivered Stage)
def mark_applications_as_viewed(job_id):

    applications = Application.query.filter_by(
        job_id=job_id,
        is_viewed_by_recruiter=False
    ).all()

    viewed_user_ids = []

    for app in applications:
        app.is_viewed_by_recruiter = True
        viewed_user_ids.append(app.user_id)

    db.session.commit()

    return viewed_user_ids


# 🔹 USER PROFILE
def get_user_profile(user_id):
    return User.query.filter_by(id=user_id).first()


# 🔹 APPLICATION DETAILS
def get_application_details(application_id):

    return db.session.query(
        Application,
        Job
    ).join(
        Job, Job.id == Application.job_id
    ).filter(
        Application.id == application_id
    ).first()


# 🔹 UPDATE STATUS
def update_application_status(application_id, status):

    app = Application.query.filter_by(
        id=application_id
    ).first()

    if app:
        app.status = status
        db.session.commit()


# 🔹 NOTIFICATION
def add_notification(user_id, message):

    notif = Notification(
        user_id=user_id,
        message=message,
        is_read=0
    )

    db.session.add(notif)
    db.session.commit()