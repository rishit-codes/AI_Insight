import pandas as pd
import joblib
from preprocess import load_and_preprocess_data, engineer_features
from pipeline import get_clustering_pipeline, get_classification_pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score


dataset_path = 'D:\AI_Insight\backend\ml_models\customer_insights\dataset\Mall_Customers.csv'
model_path = 'D:\AI_Insight\backend\ml_models\customer_insights\model.pkl'


def train():
    df = load_and_preprocess_data(dataset_path, for_training=True)
    df = engineer_features(df)

    features = ['Age', 'Annual Income (k$)', 'Spending Score (1-100)', 'Age_grp']

    clustering_pipeline = get_clustering_pipeline(n_clusters=5)
    clustering_pipeline.fit(features)

    labels = clustering_pipeline.named_steps['kmeans'].labels_


    X_train, X_test, y_train, y_test = train_test_split(features, labels, test_size=0.2, random_state=42)

    classification_pipeline = get_classification_pipeline()
    classification_pipeline.fit(features, labels)
    
    y_pred = classification_pipeline.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred, average='weighted')
    conf_matrix = confusion_matrix(y_test, y_pred)
    
    print(f"Performance Metrics:\n  Accuracy: {acc}\n  F1-Score: {f1}\n  Confusion Matrix:\n{conf_matrix}")
    

    joblib.dump(classification_pipeline, model_path)
    print(f"Classifier trained on clustered data and saved to {model_path}")


if __name__ == '__main__':
    train()