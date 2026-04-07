import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from backend.preprocessing import preprocess_input_wrapper
import os

def get_data_generators(data_dir, batch_size=32, validation_split=0.2):
    """
    Creates training and validation data generators.
    """
    
    # ImageDataGenerator with validation split and custom preprocessing function
    # Note: We do NOT use rescale=1./255 here because our preprocess_image handles normalization to [-1, 1]
    train_datagen = ImageDataGenerator(
        preprocessing_function=preprocess_input_wrapper,
        validation_split=validation_split,
        horizontal_flip=True,
        vertical_flip=True,
        rotation_range=20,
        zoom_range=0.2,
        shear_range=0.2,
        fill_mode='nearest'
    )

    # For validation, we usually don't want augmentation, but we DO need the preprocessing
    val_datagen = ImageDataGenerator(
        preprocessing_function=preprocess_input_wrapper,
        validation_split=validation_split
    )

    train_generator = train_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=batch_size,
        class_mode='categorical',
        subset='training',
        shuffle=True
    )

    validation_generator = val_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=batch_size,
        class_mode='categorical',
        subset='validation',
        shuffle=False
    )

    return train_generator, validation_generator
