from flask import jsonify
from repositories.job_seeker.notifications_repository import (
    fetch_notifications_by_user,
    get_unread_notification_count,
    mark_notification_as_read,
    mark_all_notifications_as_read
)


# 🔔 Get all notifications
def get_notifications_service(user):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    notifications = fetch_notifications_by_user(
        user["user_id"]
    )

    result = []

    for notif in notifications:
        result.append({
            "id": notif.id,
            "message": notif.message,
            "is_read": notif.is_read
        })

    return jsonify(result)


# 🔥 Bell badge count
def get_unread_count_service(user):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    count = get_unread_notification_count(
        user["user_id"]
    )

    return jsonify({
        "unread_count": count
    })


# ✅ Mark single notification as read
def mark_one_notification_read_service(user, notification_id):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    success = mark_notification_as_read(
        notification_id,
        user["user_id"]
    )

    if not success:
        return jsonify({
            "message": "Notification not found"
        }), 404

    return jsonify({
        "message": "Notification marked as read"
    })


# ✅ Mark all notifications as read
def mark_all_notifications_read_service(user):

    if user.get("role") != "user":
        return jsonify({"message": "Access denied"}), 403

    mark_all_notifications_as_read(
        user["user_id"]
    )

    return jsonify({
        "message": "All notifications marked as read"
    })