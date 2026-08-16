from flask import Blueprint, request
from utils.auth import token_required
from services.job_seeker.ai_recommendation_service import get_ai_recommendation
from flask import jsonify
from services.job_seeker.jobs_service import (
    get_all_jobs_service,
    get_job_details_service,
    search_jobs_service,
    filter_jobs_service,
    featured_jobs_service,
    get_skill_gap_analysis
)

job_seeker_jobs = Blueprint('job_seeker_jobs', __name__)


@job_seeker_jobs.route('/', methods=['GET'])
@token_required
def get_jobs():
    filter_type = request.args.get("filter")
    return get_all_jobs_service(request.user, filter_type)


@job_seeker_jobs.route('/<int:job_id>', methods=['GET'])
@token_required
def get_job_details(job_id):
    return get_job_details_service(job_id)


# 🔹 SEARCH JOBS
@job_seeker_jobs.route('/search', methods=['GET'])
def search_jobs():
    keyword = request.args.get("keyword")
    return search_jobs_service(keyword)


# 🔹 FILTER JOBS
@job_seeker_jobs.route('/filter', methods=['GET'])
def filter_jobs():
    location = request.args.get("location")
    return filter_jobs_service(location)


# 🔹 FEATURED JOBS
@job_seeker_jobs.route('/featured', methods=['GET'])
def featured_jobs():
    return featured_jobs_service()

@job_seeker_jobs.route("/skill-gap/<int:job_id>", methods=["GET"])
@token_required
def skill_gap(user, job_id):

    return get_skill_gap_analysis(user, job_id)


@job_seeker_jobs.route('/ai-recommend', methods=['POST'])
@token_required
def ai_recommend():

    data = request.get_json()

    user_skills = data.get("user_skills", [])
    job_skills = data.get("job_skills", [])
    job_title = data.get("job_title", "")

    
    print("===== DEBUG =====")
    print("User skills:", user_skills)
    print("Job skills:", job_skills)
    print("Job title:", job_title)
    

    result = get_ai_recommendation(
        user_skills=user_skills,
        job_skills=job_skills,
        job_title=job_title
    )

    return jsonify({
        "success": True,
        "result": result
    })