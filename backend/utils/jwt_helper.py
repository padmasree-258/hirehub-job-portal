import jwt
from functools import wraps
from flask import request, jsonify

# 🔐 Strong secret key (32+ chars recommended)
SECRET_KEY = "your_secret_key_change_this_to_32_chars"


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")

        # ❌ No token
        if not token:
            return jsonify({"message": "Token missing"}), 401

        try:
            # ✅ Decode token
            data = jwt.decode(
                token,
                SECRET_KEY,
                algorithms=["HS256"]
            )

            # ✅ Store logged-in user data
            request.user = data

        # ❌ Token expired
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Token expired"}), 401

        # ❌ Invalid token
        except jwt.InvalidTokenError:
            return jsonify({"message": "Invalid token"}), 401

        # ✅ Continue route
        return f(*args, **kwargs)

    return decorated