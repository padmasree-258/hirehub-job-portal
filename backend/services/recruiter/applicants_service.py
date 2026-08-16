from flask import jsonify
from repositories.recruiter.applicants_repository import (
    get_job_and_applicants,
    get_user_profile,
    get_application_details,
    update_application_status,
    add_notification,
    mark_applications_as_viewed
)


# 🔹 GET APPLICANTS
# When recruiter opens applicants list:
# Applied → Delivered
def get_applicants_service(user, job_id):

    # 🔐 Recruiter only
    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    recruiter_id = user["user_id"]

    # ✅ Job ownership check + applicants
    job, applicants = get_job_and_applicants(job_id, recruiter_id)

    if not job:
        return jsonify({"message": "Unauthorized"}), 403

    # 🔥 MARK ALL UNVIEWED AS DELIVERED
    newly_viewed_user_ids = mark_applications_as_viewed(job_id)

    # 🔔 Notify only first-time viewed users
    for user_id in newly_viewed_user_ids:
        add_notification(
            user_id,
            f"Your application for {job.title} was viewed by recruiter"
        )

    # 📦 Response
    result = []

    for a in applicants:
        result.append({
            "application_id": a[0],
            "user_id": a[1],
            "name": a[2],
            "status": a[3],
            "delivered": a[4]
        })

    return jsonify({
        "job_title": job.title,
        "applicants": result
    })


# 🔹 VIEW PROFILE
def view_profile_service(user, user_id):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    profile = get_user_profile(user_id)

    if not profile:
        return jsonify({"message": "User not found"}), 404

    return jsonify({
        "name": profile.name,
        "email": profile.email,
        "phone": profile.phone,
        "location": profile.location,
        "skills": profile.skills,
        "experience": profile.experience,
        "current_role": profile.current_role,
        "preferred_role": profile.preferred_role,
        "degree": profile.degree,
        "college": profile.college,
        "graduation_year": profile.graduation_year,
        "resume": profile.resume,
        "bio": profile.bio
    })


# 🔹 UPDATE STATUS
# Delivered → Shortlisted / Rejected
def update_status_service(user, application_id, data):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    new_status = data.get("status")

    # ❌ Restrict valid states
    if new_status not in ["Applied", "Shortlisted", "Rejected"]:
        return jsonify({"message": "Invalid status"}), 400

    # ✅ Application exists
    app_data = get_application_details(application_id)

    if not app_data:
        return jsonify({"message": "Application not found"}), 404

    application = app_data[0]
    job = app_data[1]

    recruiter_id = user["user_id"]

    # 🔐 Ownership
    if job.recruiter_id != recruiter_id:
        return jsonify({"message": "Unauthorized"}), 403

    # ✅ Update
    update_application_status(application_id, new_status)

    # 🔔 User Notification
    if new_status == "Shortlisted":
        msg = f"You are shortlisted for {job.title}"

    elif new_status == "Rejected":
        msg = f"You were rejected for {job.title}"

    else:
        msg = f"Your application for {job.title} is under review"

    add_notification(application.user_id, msg)

    return jsonify({
        "message": f"Application {new_status} successfully"
    })