from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from database import db
from models.user import User
from models.history import AnalysisHistory
from routes.auth import auth_bp
from routes.analyze import analyze_bp
from routes.history import history_bp
from routes.dashboard import dashboard_bp
import os

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///vegetable.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'super-secret-key-change-in-prod'
app.config['UPLOAD_FOLDER'] = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')

os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db.init_app(app)

app.register_blueprint(auth_bp, url_prefix='/api/auth') # Note changed prefix as per requirements
app.register_blueprint(analyze_bp, url_prefix='/api')
app.register_blueprint(history_bp, url_prefix='/api')
app.register_blueprint(dashboard_bp, url_prefix='/api')

@app.route('/')
@app.route('/api')
def index():
    return jsonify({
        "message": "Vegi API is running",
        "status": "online",
        "version": "1.0.0"
    })

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True, port=5099)
