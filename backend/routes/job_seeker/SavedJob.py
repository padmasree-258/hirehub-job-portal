from flask import Blueprint, request
from utils.auth import token_required
from services.job_seeker.SavedJob_service import (
    save_job_service,
    unsave_job_service,
    get_saved_jobs_service
)

saved_jobs = Blueprint("saved_jobs", __name__)


# ➕ SAVE JOB
@saved_jobs.route('/<int:job_id>', methods=['POST'])
@token_required
def save(job_id):
    return save_job_service(request.user, job_id)


# ❌ UNSAVE JOB
@saved_jobs.route('/<int:job_id>', methods=['DELETE'])
@token_required
def unsave(job_id):
    return unsave_job_service(request.user, job_id)


# 📌 GET SAVED JOBS
@saved_jobs.route('/', methods=['GET'])
@token_required
def get_saved():
    return get_saved_jobs_service(request.user)