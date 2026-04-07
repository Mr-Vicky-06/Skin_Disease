import tensorflow as tf
import numpy as np
import cv2
import os
from backend.preprocessing import preprocess_image
from backend.gradcam import make_gradcam_heatmap, save_and_display_gradcam

# Correct Class Labels as per the actual dataset (alphabetical order)
CLASS_LABELS = [
    'Acne and Rosacea Photos',
    'Actinic Keratosis Basal Cell Carcinoma and other Malignant Lesions',
    'Atopic Dermatitis Photos',
    'Bullous Disease Photos',
    'Cellulitis Impetigo and other Bacterial Infections',
    'Eczema Photos',
    'Exanthems and Drug Eruptions',
    'Hair Loss Photos Alopecia and other Hair Diseases',
    'Herpes HPV and other STDs Photos',
    'Light Diseases and Disorders of Pigmentation',
    'Lupus and other Connective Tissue diseases',
    'Melanoma Skin Cancer Nevi and Moles',
    'Nail Fungus and other Nail Disease',
    'Poison Ivy Photos and other Contact Dermatitis',
    'Psoriasis pictures Lichen Planus and related diseases',
    'Scabies Lyme Disease and other Infestations and Bites',
    'Seborrheic Keratoses and other Benign Tumors',
    'Systemic Disease',
    'Tinea Ringworm Candidiasis and other Fungal Infections',
    'Urticaria Hives',
    'Vascular Tumors',
    'Vasculitis Photos',
    'Warts Molluscum and other Viral Infections'
]

def predict_skin_disease(image_path, model, output_dir="."):
    """
    Predicts the skin disease from an image path.
    Returns a dictionary with the diagnosis report.
    """
    # 1. Load and Preprocess Image
    try:
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError(f"Could not load image at {image_path}")
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    except Exception as e:
         return {"error": str(e)}

    # Preprocess
    preprocessed_img = preprocess_image(img)
    # Add batch dimension
    img_batch = np.expand_dims(preprocessed_img, axis=0)

    # 2. Predict
    predictions = model.predict(img_batch)
    
    confidence = np.max(predictions[0])
    predicted_class_index = np.argmax(predictions[0])
    
    # Safety check
    if predicted_class_index < len(CLASS_LABELS):
        predicted_class = CLASS_LABELS[predicted_class_index]
    else:
        predicted_class = f"Unknown (Index {predicted_class_index})"

    # 3. Interpret Confidence
    confidence_percent = confidence * 100
    if confidence_percent > 85:
        confidence_level = "High"
        action = "Result shown with heatmap."
    elif 60 <= confidence_percent <= 85:
        confidence_level = "Moderate"
        action = "Suggest dermatologist verification."
    else:
        confidence_level = "Low"
        action = "Recommend retaking the image or clinical check."

    # 4. Generate Grad-CAM
    heatmap = make_gradcam_heatmap(img_batch, model, last_conv_layer_name="out_relu")
    
    # Save Grad-CAM image
    filename = os.path.basename(image_path)
    cam_filename = f"gradcam_{filename}"
    cam_path = os.path.join(output_dir, cam_filename)
    
    save_and_display_gradcam(image_path, heatmap, cam_path=cam_path)

    report = {
        "predicted_disease": predicted_class,
        "confidence": f"{confidence_percent:.2f}%",
        "confidence_level": confidence_level,
        "action_recommendation": action,
        "gradcam_path": cam_path
    }
    
    return report
