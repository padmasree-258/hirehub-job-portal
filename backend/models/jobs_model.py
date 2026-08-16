from models.db import db


class Job(db.Model):
    __tablename__ = "jobs"

    id = db.Column(db.Integer, primary_key=True)

    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    skills = db.Column(db.Text, nullable=False)

    location = db.Column(db.String(255), nullable=False)

    experience_level = db.Column(db.String(100))
    job_type = db.Column(db.String(100))

    salary = db.Column(db.String(100))

    recruiter_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    status = db.Column(db.String(50), default="active")

    is_featured = db.Column(db.Boolean, default=False)