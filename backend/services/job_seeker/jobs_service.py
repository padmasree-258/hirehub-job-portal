from flask import jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from repositories.job_seeker.jobs_repository import (
    fetch_all_jobs,
    fetch_job_by_id,
    search_jobs_by_keyword,
    filter_jobs_by_location,
    fetch_featured_jobs,

    
)
from repositories.job_seeker.profile_repository import get_user_profile




def get_job_details_service(job_id):

    job = fetch_job_by_id(job_id)

    if not job:
        return jsonify({"message": "Job not found"}), 404

    return jsonify(job)

def search_jobs_service(keyword):

    if not keyword:
        return jsonify({"message": "Keyword required"}), 400

    jobs = search_jobs_by_keyword(keyword)

    result = []

    for job in jobs:
        result.append({
            "id": job.id,
            "title": job.title,
            "skills": job.skills,
            "location": job.location,
            "description": job.description,
            "is_featured": job.is_featured
        })

    return jsonify(result)


def filter_jobs_service(location):

    if not location:
        return jsonify({"message": "Location required"}), 400

    jobs = filter_jobs_by_location(location)

    return jsonify(jobs)


def featured_jobs_service():
    jobs = fetch_featured_jobs()
    return jsonify(jobs)




def get_all_jobs_service(user, filter_type):

    jobs = fetch_all_jobs()

    # 🟢 DEFAULT: all jobs
    if filter_type != "skills":
        return jsonify([serialize(job) for job in jobs])

    # 🔥 ML JOB RECOMMENDATION
    profile = get_user_profile(user["user_id"])

    # fallback if no profile skills
    if not profile or not profile.skills:
        return jsonify([serialize(job) for job in jobs])

    user_text = profile.skills

    job_texts = []

    # combine job data
    for job in jobs:

        combined_text = f"{job.title} {job.skills} {job.description}"

        job_texts.append(combined_text)

    # user + jobs
    all_texts = [user_text] + job_texts

    # TF-IDF
    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform(all_texts)

    # first vector = user
    user_vector = vectors[0]

    # remaining = jobs
    job_vectors = vectors[1:]

    # similarity calculation
    similarities = cosine_similarity(user_vector, job_vectors)

    matched_jobs = []

    for index, score in enumerate(similarities[0]):

        match_percent = round(score * 100)

        # ignore very low matches
        if match_percent > 10:

            matched_jobs.append({
                "id": jobs[index].id,
                "title": jobs[index].title,
                "description": jobs[index].description,
                "skills_required": jobs[index].skills,
                "location": jobs[index].location,
                "match_percent": match_percent,
                "company_name": "Company"
            })

    # highest match first
    matched_jobs.sort(
        key=lambda x: x["match_percent"],
        reverse=True
    )

    return jsonify(matched_jobs)

def get_skill_gap_analysis(user, job_id):

    job = fetch_job_by_id(job_id)

    if not job:
        return jsonify({"message": "Job not found"}), 404

    profile = get_user_profile(user["user_id"])

    user_skills = []
    job_skills = []

    # user skills
    if profile and profile.skills:
        user_skills = [
            skill.strip().lower()
            for skill in profile.skills.split(",")
        ]

    # job skills
    if job.skills:
        job_skills = [
            skill.strip().lower()
            for skill in job.skills.split(",")
        ]

    matched_skills = []
    missing_skills = []

    for skill in job_skills:

        if skill in user_skills:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    # percentage calculation
    match_percent = 0

    if len(job_skills) > 0:
        match_percent = round(
            (len(matched_skills) / len(job_skills)) * 100
        )

    return jsonify({
        "match_percent": match_percent,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    })


# helper
def serialize(job):
    return {
        "id": job.id,
        "title": job.title,
        "skills": job.skills,
        "location": job.location,
        "is_featured": job.is_featured
    }