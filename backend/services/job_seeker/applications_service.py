from flask import jsonify
from repositories.job_seeker.applications_repository import (
    check_existing_application,
    check_job_exists,
    insert_application,
    get_user_applications,
    get_application_owner,
    delete_application
)


# ✅ Apply Job

def apply_for_job(user, job_id):

    # 🔐 Only job seekers can apply
    if user.get("role") != "user":
        return jsonify({"message": "Only users can apply"}), 403

    user_id = user["user_id"]

    # 🔁 Prevent duplicate applications
    if check_existing_application(user_id, job_id):
        return jsonify({"message": "Already applied"}), 400

    # 🔎 Check job exists
    job = check_job_exists(job_id)

    if not job:
        return jsonify({"message": "Job not found"}), 404

    # 🚫 Block closed jobs
    if job.status.lower() == "closed":
        return jsonify({
            "message": "This job is closed. You cannot apply."
        }), 400

    # ✅ Insert application
    insert_application(user_id, job_id)

    return jsonify({
        "message": "Applied successfully"
    })


# ✅ My Applications + Tracker
def fetch_my_applications(user):

    if user.get("role") != "user":
        return jsonify({"message": "Only users allowed"}), 403

    user_id = user["user_id"]

    rows = get_user_applications(user_id)

    result = []

    for r in rows:

        application_id = r[0]
        job_title = r[1]
        location = r[2]
        status = r[3]
        viewed = r[4]

        progress = 33
        current_stage = "Applied"

        if viewed:
            progress = 66
            current_stage = "Delivered"

        if status == "Shortlisted":
            progress = 100
            current_stage = "Shortlisted"

        elif status == "Rejected":
            progress = 100
            current_stage = "Rejected"

        result.append({
            "application_id": application_id,
            "job_title": job_title,
            "location": location,
            "status": status,
            "progress_percent": progress,
            "current_stage": current_stage,
            "tracker": {
                "applied": True,
                "delivered": viewed,
                "shortlisted": status == "Shortlisted",
                "rejected": status == "Rejected"
            }
        })

    return jsonify(result)


# ✅ Withdraw
def withdraw_user_application(user, application_id):

    if user.get("role") != "user":
        return jsonify({"message": "Only users allowed"}), 403

    app = get_application_owner(application_id)

    if not app or app.user_id != user["user_id"]:
        return jsonify({"message": "Unauthorized"}), 403

    delete_application(application_id)

    return jsonify({"message": "Application withdrawn"})