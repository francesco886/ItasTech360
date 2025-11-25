from ultralytics import YOLO
import cv2
import numpy as np
from typing import List, Dict, Tuple
import tensorflow as tf
from PIL import Image
import io
import logging

logger = logging.getLogger(__name__)

class AIVisionService:
    """AI Vision service for vehicle damage assessment"""
    
    def __init__(self):
        self.yolo_model = None
        self.damage_classifier = None
        self.cost_estimator = None
        
    async def load_models(self):
        """Load all AI models"""
        try:
            # Load YOLO model for object detection
            logger.info("Loading YOLO model...")
            self.yolo_model = YOLO('yolov8n.pt')
            
            # Load custom damage classifier
            # logger.info("Loading damage classifier...")
            # self.damage_classifier = tf.keras.models.load_model('/app/models/damage_classifier.h5')
            
            logger.info("All models loaded successfully")
        except Exception as e:
            logger.error(f"Error loading models: {e}")
            raise
    
    async def analyze_damage(
        self, 
        image_bytes: bytes
    ) -> Dict:
        """
        Analyze vehicle damage from image
        
        Returns:
            dict: {
                'detected_parts': List of damaged parts,
                'severity': 'minor'|'moderate'|'severe',
                'estimated_cost': float,
                'confidence': float,
                'bounding_boxes': List of detected regions
            }
        """
        try:
            # Convert bytes to image
            nparr = np.frombuffer(image_bytes, np.uint8)
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
            if img is None:
                raise ValueError("Invalid image data")
            
            # Run YOLO detection
            results = self.yolo_model(img)
            
            # Parse results
            detected_parts = []
            bounding_boxes = []
            
            for result in results:
                boxes = result.boxes
                for box in boxes:
                    cls = int(box.cls[0])
                    conf = float(box.conf[0])
                    xyxy = box.xyxy[0].tolist()
                    
                    # Map class to car part (simplified)
                    part_name = self._map_class_to_part(cls)
                    
                    detected_parts.append({
                        'part': part_name,
                        'confidence': conf
                    })
                    
                    bounding_boxes.append({
                        'x1': xyxy[0],
                        'y1': xyxy[1],
                        'x2': xyxy[2],
                        'y2': xyxy[3],
                        'class': part_name
                    })
            
            # Assess damage severity
            severity = self._assess_severity(detected_parts)
            
            # Estimate cost
            estimated_cost = self._estimate_cost(detected_parts, severity)
            
            # Calculate overall confidence
            avg_confidence = np.mean([p['confidence'] for p in detected_parts]) if detected_parts else 0.0
            
            return {
                'detected_parts': detected_parts,
                'severity': severity,
                'estimated_cost': estimated_cost,
                'confidence': float(avg_confidence),
                'bounding_boxes': bounding_boxes,
                'auto_approve': estimated_cost < 3000.0 and avg_confidence > 0.85
            }
            
        except Exception as e:
            logger.error(f"Error analyzing damage: {e}")
            raise
    
    def _map_class_to_part(self, cls: int) -> str:
        """Map YOLO class to car part"""
        # This is simplified - in production, use custom trained model
        part_mapping = {
            2: 'bumper',
            3: 'hood',
            5: 'door',
            7: 'mirror',
            # ... more mappings
        }
        return part_mapping.get(cls, 'unknown')
    
    def _assess_severity(self, detected_parts: List[Dict]) -> str:
        """Assess damage severity based on detected parts"""
        num_parts = len(detected_parts)
        
        if num_parts == 0:
            return 'none'
        elif num_parts <= 2:
            return 'minor'
        elif num_parts <= 4:
            return 'moderate'
        else:
            return 'severe'
    
    def _estimate_cost(self, detected_parts: List[Dict], severity: str) -> float:
        """Estimate repair cost"""
        # Simplified cost estimation - in production use ML model
        base_costs = {
            'bumper': 500,
            'hood': 800,
            'door': 600,
            'mirror': 200,
            'fender': 700,
            'window': 300,
            'unknown': 400
        }
        
        severity_multipliers = {
            'none': 0,
            'minor': 1.0,
            'moderate': 1.5,
            'severe': 2.5
        }
        
        total_cost = sum(base_costs.get(part['part'], 400) for part in detected_parts)
        total_cost *= severity_multipliers.get(severity, 1.0)
        
        return round(total_cost, 2)
    
    async def process_video(self, video_bytes: bytes) -> Dict:
        """Process video of vehicle damage"""
        # Extract frames and analyze
        # For MVP, we'll just analyze the first frame
        # In production, analyze multiple frames and aggregate results
        
        # Convert video to frames (simplified)
        # In production, use opencv video processing
        
        return await self.analyze_damage(video_bytes)
