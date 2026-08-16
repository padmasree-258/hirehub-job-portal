from flask import Blueprint, request
from utils.auth import token_required
import os
from werkzeug.utils import secure_filename
from flask import request
from services.job_seeker.profile_service import (
    get_profile_service,
    update_profile_service,
    check_profile_service,
    profile_completion_service
)

profile = Blueprint('profile', __name__)


# 🔹 1. GET MY PROFILE
@profile.route('/me', methods=['GET'])
@token_required
def get_profile():
    return get_profile_service(request.user)


# 🔹 2. UPDATE PROFILE
@profile.route("/update", methods=["PUT"])
@token_required
def update_profile():
    current_user = request.user

    data = request.form.to_dict()
    resume = request.files.get("resume")

    if resume and resume.filename != "":
        upload_folder = "uploads/resumes"
        os.makedirs(upload_folder, exist_ok=True)

        filename = f"{secure_filename(resume.filename)}"
        file_path = os.path.join(upload_folder, filename)

        resume.save(file_path)
        data["resume"] = file_path

    return update_profile_service(current_user, data)


# 🔹 3. CHECK PROFILE COMPLETION
@profile.route('/check', methods=['GET'])
@token_required
def check_profile():
    return check_profile_service(request.user)









# 🔹 PROFILE COMPLETION API
@profile.route("/completion", methods=["GET"])
@token_required
def profile_completion():
    return profile_completion_service(request.user)


