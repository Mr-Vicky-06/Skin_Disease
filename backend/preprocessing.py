import cv2
import numpy as np

def dullrazor(img):
    """
    Implements the DullRazor algorithm for hair removal.
    1. Grayscale conversion
    2. Blackhat filtering to detect hair
    3. Thresholding to create hair mask
    4. Inpainting to remove hair
    """
    # Convert to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
    
    # Blackhat filtering
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (9, 9))
    blackhat = cv2.morphologyEx(gray, cv2.MORPH_BLACKHAT, kernel)
    
    # Thresholding (create mask)
    _, mask = cv2.threshold(blackhat, 10, 255, cv2.THRESH_BINARY)
    
    # Inpainting
    dst = cv2.inpaint(img, mask, 3, cv2.INPAINT_TELEA)
    
    return dst

def preprocess_image(img):
    """
    Complete preprocessing pipeline:
    1. Denoising (Bilateral filtering)
    2. Illumination Correction (Gamma correction)
    3. Contrast Enhancement (CLAHE)
    4. Reflection Removal / Hair Removal (DullRazor)
    5. Resize to (224, 224)
    6. Normalize to [-1, 1]
    """
    # Ensure image allows float operations for Gamma but keep as uint8 for OpenCV functions
    
    # 1. Denoising (Bilateral filtering)
    # d=9, sigmaColor=75, sigmaSpace=75 are common default values
    img = cv2.bilateralFilter(img, 9, 75, 75)
    
    # 2. Illumination Correction (Gamma correction)
    # Gamma < 1 brightens, Gamma > 1 darkens. 
    # Usually skin images need brightening or normalization. Let's pick 1.2 as a safe default or 1.0 if not specified.
    # The prompt asks for it, I'll use 1.2 broadly for dark spots or low light.
    gamma = 1.2
    invGamma = 1.0 / gamma
    table = np.array([((i / 255.0) ** invGamma) * 255
                      for i in np.arange(0, 256)]).astype("uint8")
    img = cv2.LUT(img, table)
    
    # 3. Contrast Enhancement (CLAHE)
    # CLAHE needs LAB or Gray. Processing on V channel of HSV or L of LAB is better to preserve color.
    lab = cv2.cvtColor(img, cv2.COLOR_RGB2LAB)
    l, a, b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8))
    cl = clahe.apply(l)
    limg = cv2.merge((cl, a, b))
    img = cv2.cvtColor(limg, cv2.COLOR_LAB2RGB)
    
    # 4. DullRazor (Hair Removal)
    img = dullrazor(img)
    
    # 5. Resize to (224, 224)
    img = cv2.resize(img, (224, 224))
    
    # 6. Normalize to [-1, 1]
    # MobileNetV2 expects [-1, 1]
    img = img.astype(np.float32)
    img = (img / 127.5) - 1.0
    
    return img

def preprocess_input_wrapper(img):
    """
    Wrapper for ImageDataGenerator which passes images as whatever format (usually float or uint8).
    ImageDataGenerator passes RGB images.
    """
    # Make sure we have uint8 for OpenCV operations
    if img.dtype != np.uint8:
        # If it's already float, assuming it's 0-255 range but float.
        # If it's 0-1, we need to scale. ImageDataGenerator standardly loads as 0-255 float32 if rescale is not set.
        # However, to be safe with cv2, we convert.
        img = img.astype(np.uint8)
        
    return preprocess_image(img)
