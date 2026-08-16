from flask import jsonify
from repositories.recruiter.dashboard_repository import (
    fetch_dashboard_summary
)


def recruiter_dashboard_service(user):

    if user.get("role") != "recruiter":
        return jsonify({"message": "Access denied"}), 403

    data = fetch_dashboard_summary(user["user_id"])

    return jsonify(data)