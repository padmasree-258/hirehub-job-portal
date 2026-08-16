from flask import jsonify

from repositories.job_seeker.profile_repository import (
    get_user_profile,
    update_user_profile,
    fetch_profile_completion_fields
)


# 🔹 GET PROFILE
def get_profile_service(user):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    user_id = user["user_id"]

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


# 🔹 UPDATE PROFILE
def update_profile_service(user, data):

    if user.get("role") != "user":
        return {"message": "Access denied"}, 403

    user_id = user["user_id"]

    # 🔐 Hash password if provided
    if data.get("password"):
        import bcrypt
        hashed_password = bcrypt.hashpw(
            data["password"].encode("utf-8"),
            bcrypt.gensalt()
        )
        data["password"] = hashed_password.decode("utf-8")

    updated_user = update_user_profile(user_id, data)

    if not updated_user:
        return {"message": "User not found"}, 404

    return {"message": "Profile updated successfully"}, 200


# 🔹 PROFILE COMPLETION %
def profile_completion_service(user):

    user_id = user["user_id"]

    # ✅ FIX: correct function name
    profile = get_user_profile(user_id)

    if not profile:
        return jsonify({"completion_percentage": 0})

    fields = {
        "phone": profile.phone,
        "location": profile.location,
        "skills": profile.skills,
        "experience": profile.experience,
        "resume": profile.resume,
        "bio": profile.bio,
        "degree": profile.degree,
        "college": profile.college,
        "graduation_year": profile.graduation_year,
        "current_role": profile.current_role,
        "preferred_role": profile.preferred_role
    }

    total = len(fields)
    filled = 0
    missing = []

    for k, v in fields.items():
        if v is None or str(v).strip() == "":
            missing.append(k)
        else:
            filled += 1

    percent = int((filled / total) * 100)

    return jsonify({
        "completion_percentage": percent,   # ✅ FIXED KEY
        "missing_fields": missing
    })

def check_profile_service(user):

    user_id = user["user_id"]

    profile = fetch_user_profile(user_id)

    if not profile:
        return jsonify({
            "complete": False,
            "missing_fields": [
                "phone", "location", "skills", "experience",
                "resume", "bio", "degree", "college",
                "graduation_year", "current_role", "preferred_role"
            ]
        })

    fields = {
        "phone": profile.phone,
        "location": profile.location,
        "skills": profile.skills,
        "experience": profile.experience,
        "resume": profile.resume,
        "bio": profile.bio,
        "degree": profile.degree,
        "college": profile.college,
        "graduation_year": profile.graduation_year,
        "current_role": profile.current_role,
        "preferred_role": profile.preferred_role
    }

    missing = []

    for key, value in fields.items():
        if value is None or str(value).strip() == "":
            missing.append(key)

    return jsonify({
        "complete": len(missing) == 0,
        "missing_fields": missing,
        "total_missing": len(missing)
    })