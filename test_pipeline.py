import os
import glob
import sys
import tensorflow as tf
from backend.model import build_model
from backend.inference import predict_skin_disease

import random

def run_test():
    print("Starting Backend Pipeline Verification...")
    
    # 1. Setup paths
    base_dir = r"c:\Users\YUVA\Desktop\SkinDiseaseProject"
    data_dir = os.path.join(base_dir, "data")
    
    # 2. Find sample images
    # recursive search for jpg
    image_paths = glob.glob(os.path.join(data_dir, "**", "*.jpg"), recursive=True)
    
    if not image_paths:
        print(f"No .jpg images found in {data_dir}")
        return
        
    # Select up to 3 random images
    num_samples = min(3, len(image_paths))
    selected_images = random.sample(image_paths, num_samples)
    print(f"Found {len(image_paths)} images. Testing on {num_samples} random images.")
    
    # 3. Build/Load Model
    model_path = os.path.join(base_dir, 'skin_disease_model.h5')
    if os.path.exists(model_path):
        print(f"Loading trained model from {model_path}...")
        model = tf.keras.models.load_model(model_path)
    else:
        print("WARNING: 'skin_disease_model.h5' not found. Building untrained model (predictions will be random).")
        print("Please run 'python backend/train_model.py' to train the model first.")
        model = build_model()
    
    for i, sample_image_path in enumerate(selected_images):
        print(f"\n[{i+1}/{num_samples}] Testing on image: {sample_image_path}")
        
        # 4. Run Inference
        print("Running inference and Grad-CAM...")
        try:
            report = predict_skin_disease(sample_image_path, model, output_dir=base_dir)
        except Exception as e:
            print(f"Inference failed with error: {e}")
            import traceback
            traceback.print_exc()
            continue

        # 5. Output Report
        print("--- Diagnosis Report ---")
        for key, value in report.items():
            print(f"{key}: {value}")
        print("------------------------")
    
    print("\nVerification Complete. Grad-CAM images saved to project root.")

if __name__ == "__main__":
    run_test()
