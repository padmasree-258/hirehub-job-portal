from flask import jsonify
from repositories.job_seeker.SavedJob_repository import (
    save_job,
    remove_saved_job,
    get_saved_jobs
)


# ➕ Save job
def save_job_service(user, job_id):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    success = save_job(user["user_id"], job_id)

    if not success:
        return jsonify({"message": "Job already saved"}), 400

    return jsonify({"message": "Job saved successfully"})


# ❌ Unsave job
def unsave_job_service(user, job_id):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    remove_saved_job(user["user_id"], job_id)

    return jsonify({"message": "Job removed from saved list"})


# 📌 Get saved jobs
def get_saved_jobs_service(user):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    jobs = get_saved_jobs(user["user_id"])

    result = []

    for job in jobs:
        result.append({
            "id": job.id,
            "title": job.title,
            "skills": job.skills,
            "location": job.location,
            "description": job.description
        })

    return jsonify(result)