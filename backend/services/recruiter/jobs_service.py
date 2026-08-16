from flask import jsonify
from repositories.recruiter.jobs_repository import (
    create_job,
    fetch_my_jobs,
    update_job,
    delete_job,
    close_job,
    feature_job,
    unfeature_job,
    get_job_owner,
    fetch_closed_jobs
)


# ➕ ADD JOB
def add_job_service(user, data):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    create_job(user["user_id"], data)
    return jsonify({"message": "Job added successfully"})


# 📋 MY JOBS
def get_my_jobs_service(user):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    jobs = fetch_my_jobs(user["user_id"])

    return jsonify(jobs)


# ✏️ EDIT JOB
def edit_job_service(user, job_id, data):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    if not get_job_owner(job_id, user["user_id"]):
        return jsonify({"message": "Unauthorized"}), 403

    update_job(job_id, data)
    return jsonify({"message": "Job updated successfully"})


# ❌ DELETE JOB
def delete_job_service(user, job_id):

    if not get_job_owner(job_id, user["user_id"]):
        return jsonify({"message": "Unauthorized"}), 403

    delete_job(job_id)
    return jsonify({"message": "Job deleted successfully"})


# 🔒 CLOSE JOB
def close_job_service(user, job_id):

    if not get_job_owner(job_id, user["user_id"]):
        return jsonify({"message": "Unauthorized"}), 403

    close_job(job_id)
    return jsonify({"message": "Job closed successfully"})


# ⭐ FEATURE JOB
def feature_job_service(user, job_id):

    if not get_job_owner(job_id, user["user_id"]):
        return jsonify({"message": "Unauthorized"}), 403

    feature_job(job_id)
    return jsonify({"message": "Job featured"})


# ❌ UNFEATURE JOB
def unfeature_job_service(user, job_id):

    if not get_job_owner(job_id, user["user_id"]):
        return jsonify({"message": "Unauthorized"}), 403

    unfeature_job(job_id)
    return jsonify({"message": "Job unfeatured"})




# 🔹 GET CLOSED JOBS SERVICE
def get_closed_jobs_service(user):

    # 🔐 Role check
    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    recruiter_id = user["user_id"]

    jobs = fetch_closed_jobs(recruiter_id)

    result = []

    for j in jobs:
        result.append({
            "id": j.id,
            "title": j.title,
            "description": j.description,
            "location": j.location,
            "status": j.status,
            "experience_level": j.experience_level
        })

    return jsonify(result)