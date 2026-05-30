from flask import Blueprint, jsonify
from database import db
from models.history import AnalysisHistory
from routes.middleware import token_required

history_bp = Blueprint('history', __name__)

@history_bp.route('/history', methods=['GET'])
@token_required
def get_history(current_user):
    histories = AnalysisHistory.query.filter_by(user_id=current_user.id).order_by(AnalysisHistory.created_at.desc()).all()
    
    output = []
    for hist in histories:
        hist_data = {
            'id': hist.id,
            'image_path': hist.image_path,
            'vegetable_type': hist.vegetable_type,
            'confidence': hist.confidence,
            'freshness': hist.freshness,
            'quality_grade': hist.quality_grade,
            'disease': hist.disease,
            'created_at': hist.created_at.isoformat()
        }
        output.append(hist_data)
        
    return jsonify({'history': output})

@history_bp.route('/report/<int:id>', methods=['GET'])
@token_required
def get_report(current_user, id):
    hist = AnalysisHistory.query.filter_by(id=id, user_id=current_user.id).first()
    
    if not hist:
        return jsonify({'message': 'Report not found'}), 404
        
    # In a real app, generate a PDF here. Returning JSON for now.
    return jsonify({
        'id': hist.id,
        'image_path': hist.image_path,
        'vegetable_type': hist.vegetable_type,
        'confidence': hist.confidence,
        'freshness': hist.freshness,
        'quality_grade': hist.quality_grade,
        'disease': hist.disease,
        'created_at': hist.created_at.isoformat()
    })
