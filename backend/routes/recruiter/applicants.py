from flask import Blueprint, request
from utils.auth import token_required
from services.recruiter.applicants_service import (
    get_applicants_service,
    view_profile_service,
    update_status_service
)

applicants = Blueprint("applicants", __name__)


# 🔹 Get applicants for a job
@applicants.route('/<int:job_id>', methods=['GET'])
@token_required
def get_applicants(job_id):
    return get_applicants_service(request.user, job_id)


# 🔹 View applicant profile
@applicants.route('/profile/<int:user_id>', methods=['GET'])
@token_required
def view_profile(user_id):
    return view_profile_service(request.user, user_id)


# 🔹 Update applicant status
@applicants.route('/status/<int:application_id>', methods=['PUT'])
@token_required
def update_status(application_id):
    return update_status_service(
        request.user,
        application_id,
        request.json
    )