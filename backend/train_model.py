import os
import tensorflow as tf

# Configure GPU memory growth to avoid OOM or allocation errors
gpus = tf.config.list_physical_devices('GPU')
if gpus:
    try:
        for gpu in gpus:
            tf.config.experimental.set_memory_growth(gpu, True)
        print(f"GPUs detected: {len(gpus)}")
    except RuntimeError as e:
        print(e)
else:
    print("No GPU detected. Running on CPU.")

from backend.data_loader import get_data_generators
from backend.model import build_model
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau

def train(data_dir, epochs=10, batch_size=32):
    """
    Trains the MobileNetV2 model on the dataset.
    """
    print(f"Loading data from {data_dir}...")
    train_generator, validation_generator = get_data_generators(data_dir, batch_size=batch_size)
    
    print("Building model...")
    model = build_model(num_classes=train_generator.num_classes)
    
    # Callbacks
    checkpoint = ModelCheckpoint(
        'skin_disease_model.h5', 
        monitor='val_accuracy', 
        save_best_only=True, 
        mode='max', 
        verbose=1
    )
    
    early_stop = EarlyStopping(
        monitor='val_loss', 
        patience=5, 
        restore_best_weights=True,
        verbose=1
    )
    
    reduce_lr = ReduceLROnPlateau(
        monitor='val_loss', 
        factor=0.2, 
        patience=3, 
        min_lr=1e-6,
        verbose=1
    )
    
    print(f"Starting training for {epochs} epochs...")
    history = model.fit(
        train_generator,
        epochs=epochs,
        validation_data=validation_generator,
        callbacks=[checkpoint, early_stop, reduce_lr]
    )
    
    print("Training complete. Best model saved as 'skin_disease_model.h5'.")
    return history

if __name__ == "__main__":
    # Default assumptions
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    # The dataset structure is data/archive (3)/train/[classes]
    DATA_DIR = os.path.join(BASE_DIR, 'data', 'archive (3)', 'train')
    
    if not os.path.exists(DATA_DIR):
        # Fallback if structure is different
        DATA_DIR = os.path.join(BASE_DIR, 'data')
        print(f"Error: Data directory not found at {DATA_DIR}")
    else:
        train(DATA_DIR, epochs=10)
