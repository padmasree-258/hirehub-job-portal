from models.user_model import User
from models.db import db


# 👤 GET RECRUITER PROFILE
def fetch_recruiter_profile(user_id):
    return User.query.filter_by(id=user_id).first()


# ✏️ UPDATE PROFILE + COMPANY
def update_recruiter_profile(user_id, data):

    user = User.query.filter_by(id=user_id).first()

    if not user:
        return None

    user.name = data.get("name", user.name)
    user.phone = data.get("phone", user.phone)
    user.designation = data.get("designation", user.designation)

    user.email = data.get("email", user.email)

    user.company_name = data.get("company_name", user.company_name)
    user.company_location = data.get("company_location", user.company_location)
    user.company_website = data.get("company_website", user.company_website)

    if data.get("password"):
        user.password = data["password"]

    db.session.commit()

    return user