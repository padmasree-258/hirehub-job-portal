from flask import Blueprint, request
from utils.auth import token_required
from services.recruiter.dashboard_service import (
    recruiter_dashboard_service
)

dashboard = Blueprint("dashboard", __name__)


@dashboard.route('/', methods=['GET'])
@token_required
def recruiter_dashboard():
    return recruiter_dashboard_service(request.user)