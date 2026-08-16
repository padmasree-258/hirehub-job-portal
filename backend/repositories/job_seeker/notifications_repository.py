from models.notifications_model import Notification
from models.db import db


# 🔔 MAIN FETCH FUNCTION
def fetch_notifications_by_user(user_id):
    return Notification.query.filter_by(
        user_id=user_id
    ).order_by(
        Notification.id.desc()
    ).all()


# 🔥 Alias (optional compatibility)
def get_user_notifications(user_id):
    return fetch_notifications_by_user(user_id)


# 🔥 Bell unread badge count
def get_unread_notification_count(user_id):
    return Notification.query.filter_by(
        user_id=user_id,
        is_read=False
    ).count()


# ✅ Mark one read
def mark_notification_as_read(notification_id, user_id):

    notif = Notification.query.filter_by(
        id=notification_id,
        user_id=user_id
    ).first()

    if notif:
        notif.is_read = True
        db.session.commit()
        return True

    return False


# ✅ Mark all read
def mark_all_notifications_as_read(user_id):

    notifications = Notification.query.filter_by(
        user_id=user_id,
        is_read=False
    ).all()

    for notif in notifications:
        notif.is_read = True

    db.session.commit()