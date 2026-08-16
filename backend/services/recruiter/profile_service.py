from flask import jsonify
from repositories.recruiter.profile_repository import (
    fetch_recruiter_profile,
    update_recruiter_profile
)


# 👤 GET RECRUITER PROFILE
def get_recruiter_profile_service(user):

    # 🔐 Recruiter only
    if user.get("role") != "recruiter":
        return jsonify({
            "message": "Access denied"
        }), 403

    profile = fetch_recruiter_profile(
        user["user_id"]
    )

    # ❌ Not found
    if not profile:
        return jsonify({
            "message": "Recruiter not found"
        }), 404

    # ✅ Response
    return jsonify({
        "name": profile.name,
        "email": profile.email,
        "phone": profile.phone,
        "designation": profile.designation,
        "company_name": profile.company_name,
        "company_location": profile.company_location,
        "company_website": profile.company_website
    })


# ✏️ UPDATE RECRUITER PROFILE
def update_recruiter_profile_service(user, data):

    if user.get("role") != "recruiter":
        return {"message": "Access denied"}, 403

    if data.get("password"):
        import bcrypt
        hashed_password = bcrypt.hashpw(
            data["password"].encode("utf-8"),
            bcrypt.gensalt()
        )
        data["password"] = hashed_password.decode("utf-8")

    updated_user = update_recruiter_profile(user["user_id"], data)

    if not updated_user:
        return {"message": "User not found"}, 404

    return {"message": "Recruiter profile updated successfully"}, 200