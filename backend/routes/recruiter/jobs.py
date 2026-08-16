from flask import Blueprint, request
from utils.auth import token_required
from services.recruiter.jobs_service import (
    add_job_service,
    get_my_jobs_service,
    edit_job_service,
    delete_job_service,
    close_job_service,
    feature_job_service,
    unfeature_job_service,
    get_closed_jobs_service
)

recruiter_jobs = Blueprint('recruiter_jobs', __name__)


@recruiter_jobs.route('/add', methods=['POST'])
@token_required
def add_job():
    return add_job_service(request.user, request.json)


@recruiter_jobs.route('/my-jobs', methods=['GET'])
@token_required
def my_jobs():
    return get_my_jobs_service(request.user)


@recruiter_jobs.route('/edit/<int:job_id>', methods=['PUT'])
@token_required
def edit_job(job_id):
    return edit_job_service(request.user, job_id, request.json)


@recruiter_jobs.route('/delete/<int:job_id>', methods=['DELETE'])
@token_required
def delete_job(job_id):
    return delete_job_service(request.user, job_id)


@recruiter_jobs.route('/close/<int:job_id>', methods=['PUT'])
@token_required
def close_job(job_id):
    return close_job_service(request.user, job_id)


@recruiter_jobs.route('/feature/<int:job_id>', methods=['PUT'])
@token_required
def feature_job(job_id):
    return feature_job_service(request.user, job_id)


@recruiter_jobs.route('/unfeature/<int:job_id>', methods=['PUT'])
@token_required
def unfeature_job(job_id):
    return unfeature_job_service(request.user, job_id)










# 📁 CLOSED JOBS
@recruiter_jobs.route('/closed-jobs', methods=['GET'])
@token_required
def closed_jobs():
    return get_closed_jobs_service(request.user)