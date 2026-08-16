from models.jobs_model import Job

def fetch_all_jobs():
    return Job.query.all()


def fetch_job_by_id(job_id):
    return Job.query.filter_by(id=job_id).first()


def search_jobs_by_keyword(keyword):
    return Job.query.filter(
        (Job.title.like(f"%{keyword}%")) |
        (Job.skills.like(f"%{keyword}%")) |
        (Job.location.like(f"%{keyword}%"))
    ).all()


def filter_jobs_by_location(location):
    return Job.query.filter_by(location=location).all()


def fetch_featured_jobs():
    return Job.query.filter_by(is_featured=1).all()