<div align="center">

![Skin Disease AI Banner](assets/hero_banner.png)

# 🩺 Skin Disease Classification AI
### Empowering Dermatology with Explainable AI (Grad-CAM)

[![Streamlit App](https://static.streamlit.io/badges/streamlit_badge__black.svg)](https://github.com/Mr-Vicky-06/Skin_Disease)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![React 19](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TensorFlow 2.10+](https://img.shields.io/badge/TensorFlow-2.10+-orange.svg)](https://www.tensorflow.org/)

---

**Skin Disease Classification AI** is a state-of-the-art deep learning project designed to assist in the early detection and classification of **23 different types of skin diseases**. By leveraging **Grad-CAM (Gradient-weighted Class Activation Mapping)**, the system not only provides a diagnosis but also generates visual "heatmaps" to show exactly which parts of the image the AI is focusing on—ensuring transparency and clinical trust.

[Explore Features](#-key-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Usage](#-usage)

</div>

---

## 🌟 Key Features

- **🎯 High-Precision Classification**: Detects 23 categories of skin conditions, including Melanoma, Eczema, Psoriasis, and more.
- **🔍 Explainable AI (Grad-CAM)**: Generates heatmaps over skin lesions to highlight the visual evidence used for the prediction.
- **⚡ Fast Inference**: Optimized TensorFlow model for near-instant classification.
- **📱 Modern Responsive UI**: A premium React dashboard built with Vite, Tailwind CSS, and Framer Motion for smooth animations.
- **🛡️ Clinical Recommendations**: Provides confidence-based action suggestions (e.g., "Suggest dermatologist verification").

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & AI
- **Core**: [Python 3.10+](https://www.python.org/)
- **Deep Learning**: [TensorFlow](https://www.tensorflow.org/) / Keras
- **Computer Vision**: [OpenCV](https://opencv.org/)
- **Visualization**: Grad-CAM (Gradient-weighted Class Activation Mapping)

---

## 📂 Project Structure

```bash
Skin_Disease/
├── 📁 assets/             # Project branding and images
├── 📁 backend/            # Python logic & AI scripts
│   ├── model.py           # Model architecture
│   ├── inference.py       # Prediction & Grad-CAM pipeline
│   ├── preprocessing.py   # Image transformation
│   └── gradcam.py         # Heatmap generation
├── 📁 frontend/           # Vite + React Dashboard
│   ├── 📁 src/            # React components & hooks
│   └── tailwind.config.js # Styling configuration
├── skin_disease_model.h5  # Pre-trained TensorFlow weights
├── .gitignore             # Git exclusion rules
└── LICENSE                # MIT License
```

---

## 🚀 Installation

### 1. Clone the repository
```bash
git clone https://github.com/Mr-Vicky-06/Skin_Disease.git
cd Skin_Disease
```

### 2. Backend Setup
```bash
# It is recommended to use a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies (requires requirements.txt)
pip install tensorflow opencv-python numpy matplotlib
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📖 Usage

1.  **Start the Backend**: Ensure your Python environment is active.
2.  **Run Inference**: Use the `test_pipeline.py` script to test the model on sample images.
    ```bash
    python test_pipeline.py
    ```
3.  **Heatmap Generation**: The system will automatically save a `gradcam_[filename].jpg` in the root directory, showing the AI's focus areas.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improving model accuracy or UI enhancements, feel free to fork the repo and submit a PR.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  Developed with ❤️ by <a href="https://github.com/Mr-Vicky-06">Mr-Vicky-06</a>
</div>