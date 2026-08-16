from flask import Blueprint, request, jsonify
import os
from services.job_seeker.resume_service import analyze_resume

resume_bp = Blueprint("resume", __name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
@resume_bp.route("/analyze-resume", methods=["POST"])
def analyze():
    print("1. Request received")

    if "resume" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["resume"]
    print("2. File received")

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)
    print("3. File saved")

    result = analyze_resume(file_path)
    print("4. Analysis completed")

    return jsonify({
        "analysis": result
    })