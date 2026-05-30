from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
import os
import uuid
from database import db
from models.history import AnalysisHistory
from routes.middleware import token_required
from services.ai_service import analyze_vegetable_type, analyze_freshness, analyze_disease_and_quality, get_nutrition

analyze_bp = Blueprint('analyze', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def _get_saved_file_path(filename):
    """Helper to locate already uploaded files across multiple step calls."""
    # Note: In a real app we'd pass a session ID or keep the file context, 
    # but we assume the client sends the same filename string for subsequent calls.
    filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
    if os.path.exists(filepath):
        return filepath
    return None

@analyze_bp.route('/analyze/vegetable', methods=['POST'])
@token_required
def identify_vegetable(current_user):
    if 'image' not in request.files:
        return jsonify({'message': 'No image part in the request'}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({'message': 'No image selected for uploading'}), 400
        
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        unique_filename = str(uuid.uuid4()) + "_" + filename
        filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(filepath)
        
        try:
            results = analyze_vegetable_type(filepath)
            results['filename'] = unique_filename
            return jsonify({'message': 'Vegetable detected', 'data': results}), 200
        except Exception as e:
            return jsonify({'message': f'Analysis failed: {str(e)}'}), 500
            
    return jsonify({'message': 'Allowed image types are png, jpg, jpeg, webp'}), 400

@analyze_bp.route('/analyze/freshness', methods=['POST'])
@token_required
def check_freshness(current_user):
    data = request.get_json()
    filename = data.get('filename')
    veg_type = data.get('type')
    
    if not filename or not veg_type:
        return jsonify({'message': 'Missing filename or vegetable type'}), 400
        
    filepath = _get_saved_file_path(filename)
    if not filepath:
        return jsonify({'message': 'Image not found. Upload first.'}), 404
        
    try:
        results = analyze_freshness(filepath, veg_type)
        return jsonify({'message': 'Freshness analyzed', 'data': results}), 200
    except Exception as e:
        return jsonify({'message': f'Analysis failed: {str(e)}'}), 500

@analyze_bp.route('/analyze/disease', methods=['POST'])
@token_required
def check_disease_and_finish(current_user):
    # This endpoint finalizes the chain and saves history
    data = request.get_json()
    filename = data.get('filename')
    veg_type = data.get('type')
    freshness_score = data.get('freshness_score')
    confidence = data.get('confidence')
    freshness_status = data.get('freshness_status')
    
    if not all([filename, veg_type, freshness_score is not None]):
        return jsonify({'message': 'Missing required analysis context'}), 400
        
    filepath = _get_saved_file_path(filename)
    if not filepath:
        return jsonify({'message': 'Image not found.'}), 404
        
    try:
        dq_results = analyze_disease_and_quality(filepath, veg_type, freshness_score)
        nutrition = get_nutrition(veg_type)
        
        # Save history
        new_history = AnalysisHistory(
            user_id=current_user.id,
            image_path=filename,
            vegetable_type=veg_type,
            confidence=confidence,
            freshness=freshness_status,
            quality_grade=dq_results['quality_grade'],
            disease=dq_results['disease']['name']
        )
        db.session.add(new_history)
        db.session.commit()
        
        return jsonify({
            'message': 'Analysis complete',
            'data': {
                'disease_and_quality': dq_results,
                'nutrition': nutrition,
                'history_id': new_history.id
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'Analysis failed: {str(e)}'}), 500
