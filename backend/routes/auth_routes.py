from flask import Blueprint, request, jsonify
from models.user_model import User
from models.db import db
import bcrypt
import jwt
from datetime import datetime, timedelta
from utils.auth import SECRET_KEY

auth = Blueprint('auth', __name__)


# =========================
# 🔐 REGISTER USER
# =========================
@auth.route('/register-user', methods=['POST'])
def register_user():
    data = request.json

    if not data or not data.get('email') or not data.get('password') or not data.get('name'):
        return jsonify({"message": "Missing fields"}), 400

    email = data['email'].lower()

    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({"message": "User already exists"}), 400

    hashed_password = bcrypt.hashpw(
        data['password'].encode('utf-8'),
        bcrypt.gensalt()
    )

    new_user = User(
        name=data['name'],
        email=email,
        password=hashed_password.decode('utf-8'),
        role="user"
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"}), 201


# =========================
# 🔐 REGISTER RECRUITER
# =========================
@auth.route('/register-recruiter', methods=['POST'])
def register_recruiter():
    data = request.json

    if not data or not data.get('email') or not data.get('password') or not data.get('name'):
        return jsonify({"message": "Missing fields"}), 400

    email = data['email'].lower()

    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({"message": "User already exists"}), 400

    hashed_password = bcrypt.hashpw(
        data['password'].encode('utf-8'),
        bcrypt.gensalt()
    )

    new_user = User(
        name=data['name'],
        email=email,
        password=hashed_password.decode('utf-8'),
        role="recruiter"
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "Recruiter registered successfully"}), 201


# =========================
# 🔐 LOGIN
# =========================
@auth.route('/login', methods=['POST'])
def login():
    data = request.json

    if not data or not data.get('email') or not data.get('password'):
        return jsonify({"message": "Missing fields"}), 400

    email = data['email'].lower()

    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    if bcrypt.checkpw(
        data['password'].encode('utf-8'),
        user.password.encode('utf-8')
    ):
        token = jwt.encode({
            "user_id": user.id,
            "role": user.role,
            "exp": datetime.utcnow() + timedelta(hours=2)
        }, SECRET_KEY, algorithm="HS256")

        return jsonify({
            "message": "Login successful",
            "token": token,
            "role": user.role,
            "name": user.name
        }), 200

    return jsonify({"message": "Invalid credentials"}), 401