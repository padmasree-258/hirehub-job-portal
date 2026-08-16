from flask import Blueprint, request
from utils.auth import token_required
from services.recruiter.profile_service import (
    get_recruiter_profile_service,
    update_recruiter_profile_service
)

recruiter_profile = Blueprint(
    "recruiter_profile",
    __name__
)


# 👤 GET
@recruiter_profile.route('/', methods=['GET'])
@token_required
def get_profile():
    return get_recruiter_profile_service(request.user)


# ✏️ UPDATE
@recruiter_profile.route('/update', methods=['PUT'])
@token_required
def update_profile():
    return update_recruiter_profile_service(
        request.user,
        request.json
    )