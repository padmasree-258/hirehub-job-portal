from flask import Blueprint, request
from utils.auth import token_required
from services.job_seeker.applications_service import (
    apply_for_job,
    fetch_my_applications,
    withdraw_user_application
)

applications = Blueprint("applications", __name__)


# ✅ Apply
@applications.route('/apply/<int:job_id>', methods=['POST'])
@token_required
def apply(job_id):
    return apply_for_job(request.user, job_id)


# ✅ My Applications
@applications.route('/my-jobs', methods=['GET'])
@token_required
def my_jobs():
    return fetch_my_applications(request.user)


# ✅ Withdraw
@applications.route('/withdraw/<int:application_id>', methods=['DELETE'])
@token_required
def withdraw(application_id):
    return withdraw_user_application(request.user, application_id)