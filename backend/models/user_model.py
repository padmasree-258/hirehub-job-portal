from models.db import db


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(50), nullable=False)

    phone = db.Column(db.String(20))
    location = db.Column(db.String(255))
    skills = db.Column(db.Text)
    experience = db.Column(db.String(100))

    current_role = db.Column(db.String(100))
    preferred_role = db.Column(db.String(100))

    degree = db.Column(db.String(100))
    college = db.Column(db.String(255))
    graduation_year = db.Column(db.String(10))

    resume = db.Column(db.Text)
    bio = db.Column(db.Text)
    designation = db.Column(db.String(100), nullable=True)

    company_name = db.Column(db.String(150), nullable=True)

    company_location = db.Column(db.String(150), nullable=True)

    company_website = db.Column(db.String(255), nullable=True)

    