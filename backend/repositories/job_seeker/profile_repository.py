from models.user_model import User
from models.db import db




def update_user_profile(user_id, data):

    user = User.query.filter_by(id=user_id).first()

    if not user:
        return None

    # 👤 Basic details
    user.phone = data.get("phone", user.phone)
    user.location = data.get("location", user.location)
    user.skills = data.get("skills", user.skills)
    user.experience = data.get("experience", user.experience)
    user.current_role = data.get("current_role", user.current_role)
    user.preferred_role = data.get("preferred_role", user.preferred_role)
    user.degree = data.get("degree", user.degree)
    user.college = data.get("college", user.college)
    user.graduation_year = data.get("graduation_year", user.graduation_year)
    user.resume = data.get("resume", user.resume)
    user.bio = data.get("bio", user.bio)
    user.name=data.get("name",user.name)

    # 📧 Email update
    user.email = data.get("email", user.email)

    # 🔐 Password update (already hashed in service)
    if data.get("password"):
        user.password = data["password"]

    db.session.commit()

    return user


def fetch_profile_completion_fields(user_id):
    user = User.query.filter_by(id=user_id).first()

    if not user:
        return None

    return [
        user.phone,
        user.location,
        user.skills,
        user.experience,
        user.resume
    ]



def get_user_profile(user_id):

    user = User.query.filter_by(id=user_id).first()
    return user