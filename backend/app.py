from flask import Flask
from flask_cors import CORS

from config import *
from models.db import db
from routes.recruiter.dashboard import dashboard
from routes.recruiter.profile import recruiter_profile

# 🔥 IMPORT MODELS (IMPORTANT for SQLAlchemy table creation)
from models.SavedJob import SavedJob

# 🔗 IMPORT ROUTES
from routes.auth_routes import auth
from routes.job_seeker.jobs import job_seeker_jobs
from routes.job_seeker.applications import applications
from routes.job_seeker.notifications import notifications
from routes.job_seeker.profile import profile
from routes.job_seeker.SavedJob import saved_jobs

from routes.recruiter.jobs import recruiter_jobs
from routes.recruiter.applicants import applicants
from routes.job_seeker.resume_routes import resume_bp

print("🔥 App started")

app = Flask(__name__)
CORS(app)

# DB CONFIG
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:Padhu%4025@localhost/hirehub_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# ✅ Initialize DB
db.init_app(app)


# 🔥 AUTO CREATE TABLES FROM MODELS
with app.app_context():
    db.create_all()


# 🔗 REGISTER ROUTES
app.register_blueprint(auth, url_prefix='/auth')

# 👤 USER SIDE
app.register_blueprint(job_seeker_jobs, url_prefix='/user/jobs')
app.register_blueprint(applications, url_prefix='/user/applications')
app.register_blueprint(notifications, url_prefix='/user/notifications')
app.register_blueprint(profile, url_prefix='/user/profile')
app.register_blueprint(saved_jobs, url_prefix='/user/saved-jobs')
app.register_blueprint(resume_bp, url_prefix='/user/resume')

# 🧑‍💼 RECRUITER SIDE
app.register_blueprint(recruiter_jobs, url_prefix='/recruiter/jobs')
app.register_blueprint(applicants, url_prefix='/recruiter/applicants')

app.register_blueprint(
    dashboard,
    url_prefix='/recruiter/dashboard'
)

app.register_blueprint(
    recruiter_profile,
    url_prefix='/recruiter/profile'
)


@app.route("/")
def home():
    return "HireHub Backend Running 🚀"


if __name__ == "__main__":
    app.run(debug=True)