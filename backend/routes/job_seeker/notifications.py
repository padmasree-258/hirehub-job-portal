from flask import Blueprint, request
from utils.auth import token_required
from services.job_seeker.notifications_service import (
    get_notifications_service,
    get_unread_count_service,
    mark_one_notification_read_service,
    mark_all_notifications_read_service
)

notifications = Blueprint(
    "notifications",
    __name__
)


# 🔔 Get all notifications
# GET /user/notifications/
@notifications.route('/', methods=['GET'])
@token_required
def get_notifications():
    return get_notifications_service(
        request.user
    )


# 🔥 Bell badge unread count
# GET /user/notifications/unread-count
@notifications.route('/unread-count', methods=['GET'])
@token_required
def unread_count():
    return get_unread_count_service(
        request.user
    )


# ✅ Mark one notification as read
# PUT /user/notifications/read/<notification_id>
@notifications.route('/read/<int:notification_id>', methods=['PUT'])
@token_required
def mark_one_read(notification_id):
    return mark_one_notification_read_service(
        request.user,
        notification_id
    )


# ✅ Mark all notifications as read
# PUT /user/notifications/read-all
@notifications.route('/read-all', methods=['PUT'])
@token_required
def mark_all_read():
    return mark_all_notifications_read_service(
        request.user
    )