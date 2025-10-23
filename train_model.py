import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import joblib
import os
import matplotlib.pyplot as plt
import seaborn as sns

# Create models directory if it doesn't exist
if not os.path.exists('models'):
    os.makedirs('models')

# Load dataset
print("Loading dataset...")
# Use the expanded dataset
df = pd.read_csv('data/career_dataset_expanded.csv')

print(f"Dataset shape: {df.shape}")
print("\nFirst few rows:")
print(df.head())

print("\nDataset Info:")
print(df.info())

print("\nCareer Distribution:")
print(df['Recommended_Career'].value_counts())

# Prepare features and target
print("\n" + "="*50)
print("Preparing features and target...")

# Select feature columns (excluding personality as it's text)
feature_columns = ['Math', 'Science', 'Programming', 'Networking',
                   'Interest_AI', 'Interest_Web', 'Interest_Design',
                   'Interest_Cyber', 'Interest_Mobile', 'Interest_Cloud']

X = df[feature_columns].values
y = df['Recommended_Career'].values

print(f"Features shape: {X.shape}")
print(f"Target shape: {y.shape}")

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"\nTraining set size: {X_train.shape[0]}")
print(f"Test set size: {X_test.shape[0]}")

# Normalize features
print("\n" + "="*50)
print("Normalizing features...")
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train Random Forest Classifier
print("\n" + "="*50)
print("Training Random Forest Classifier...")

model = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train_scaled, y_train)
print("Model training completed!")

# Make predictions
print("\n" + "="*50)
print("Making predictions...")
y_pred = model.predict(X_test_scaled)

# Evaluate model
accuracy = accuracy_score(y_test, y_pred)
print(f"\nModel Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# Feature importance
print("\n" + "="*50)
print("Feature Importance:")
feature_importance = pd.DataFrame({
    'feature': feature_columns,
    'importance': model.feature_importances_
}).sort_values('importance', ascending=False)

print(feature_importance)

# Save model and preprocessor
print("\n" + "="*50)
print("Saving model and preprocessor...")
joblib.dump(model, 'models/career_model.pkl')
joblib.dump(scaler, 'models/preprocessor.pkl')
print("Model saved successfully!")

# Create visualizations
print("\n" + "="*50)
print("Creating visualizations...")

# 1. Feature Importance Plot
plt.figure(figsize=(10, 6))
plt.barh(feature_importance['feature'], feature_importance['importance'])
plt.xlabel('Importance')
plt.ylabel('Feature')
plt.title('Feature Importance in Career Prediction')
plt.tight_layout()
plt.savefig('models/feature_importance.png', dpi=300, bbox_inches='tight')
print("Feature importance plot saved!")

# 2. Confusion Matrix
plt.figure(figsize=(12, 10))
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', 
            xticklabels=model.classes_, 
            yticklabels=model.classes_)
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.title('Confusion Matrix')
plt.xticks(rotation=45, ha='right')
plt.yticks(rotation=0)
plt.tight_layout()
plt.savefig('models/confusion_matrix.png', dpi=300, bbox_inches='tight')
print("Confusion matrix plot saved!")

# 3. Career Distribution
plt.figure(figsize=(12, 6))
career_counts = df['Recommended_Career'].value_counts()
plt.bar(range(len(career_counts)), career_counts.values)
plt.xlabel('Career')
plt.ylabel('Count')
plt.title('Career Distribution in Dataset')
plt.xticks(range(len(career_counts)), career_counts.index, rotation=45, ha='right')
plt.tight_layout()
plt.savefig('models/career_distribution.png', dpi=300, bbox_inches='tight')
print("Career distribution plot saved!")

print("\n" + "="*50)
print("ML Model training completed successfully!")
print(f"Final Accuracy: {accuracy * 100:.2f}%")
print("\nModel and visualizations saved in 'models/' directory")

# Test the model with a sample input
print("\n" + "="*50)
print("Testing model with sample inputs...")

test_cases = [
    {
        'name': 'AI/ML Enthusiast',
        'data': np.array([[90, 85, 95, 50, 1, 0, 0, 0, 0, 0]])
    },
    {
        'name': 'Web Developer',
        'data': np.array([[70, 75, 80, 55, 0, 1, 1, 0, 0, 0]])
    },
    {
        'name': 'Cyber Security',
        'data': np.array([[65, 70, 60, 85, 0, 0, 0, 1, 0, 0]])
    },
    {
        'name': 'DevOps Engineer',
        'data': np.array([[80, 75, 85, 60, 0, 0, 0, 0, 0, 1]])
    },
    {
        'name': 'UI/UX Designer',
        'data': np.array([[70, 65, 75, 40, 0, 1, 1, 0, 0, 0]])
    }
]

for test_case in test_cases:
    scaled_data = scaler.transform(test_case['data'])
    prediction = model.predict(scaled_data)[0]
    probabilities = model.predict_proba(scaled_data)[0]
    confidence = probabilities.max() * 100
    
    print(f"\n{test_case['name']}:")
    print(f"  Predicted Career: {prediction}")
    print(f"  Confidence: {confidence:.2f}%")

print("\n" + "="*50)
print("All done! ✅")