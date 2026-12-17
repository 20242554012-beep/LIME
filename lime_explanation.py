"""
LIME practical: Explain one Random Forest prediction.
Dataset: Breast Cancer Wisconsin (built into scikit-learn).

Install:
    python -m pip install lime scikit-learn pandas numpy

Run from the project root:
    python python/lime_explanation.py

The script writes lime_explanation.html in the current working directory.
"""

import numpy as np
import pandas as pd

from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

from lime.lime_tabular import LimeTabularExplainer


def main():
    # 1. Load the built-in Breast Cancer Wisconsin dataset.
    dataset = load_breast_cancer()
    X = pd.DataFrame(dataset.data, columns=dataset.feature_names)
    y = dataset.target
    class_names = list(dataset.target_names)

    # 2. Split the data into training and testing sets.
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    # 3. Train a Random Forest classifier (the black-box model).
    model = RandomForestClassifier(
        n_estimators=200,
        random_state=42,
        class_weight="balanced"
    )
    model.fit(X_train, y_train)

    # 4. Evaluate the classifier on data not used for training.
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)

    print(f"Accuracy: {accuracy:.4f}")
    print("\nClassification report:")
    print(
        classification_report(
            y_test,
            predictions,
            target_names=class_names
        )
    )

    # 5. Create a LIME explainer using training data statistics.
    explainer = LimeTabularExplainer(
        training_data=X_train.to_numpy(),
        feature_names=list(X_train.columns),
        class_names=class_names,
        mode="classification",
        discretize_continuous=True,
        random_state=42
    )

    # 6. Choose one test observation for a local explanation.
    instance_index = 0
    instance = X_test.iloc[instance_index].to_numpy()

    # 7. Ask LIME to approximate the model near this observation.
    explanation = explainer.explain_instance(
        data_row=instance,
        predict_fn=model.predict_proba,
        num_features=10,
        num_samples=5000
    )

    # 8. Display the model's prediction and class probabilities.
    predicted_class_index = int(model.predict(instance.reshape(1, -1))[0])
    probabilities = model.predict_proba(instance.reshape(1, -1))[0]

    print(f"\nExplained test record: {instance_index}")
    print(f"Predicted class: {class_names[predicted_class_index]}")
    print("Prediction probabilities:")
    for class_name, probability in zip(class_names, probabilities):
        print(f"  {class_name}: {probability:.4f}")

    # 9. Print feature conditions and their local weights.
    print("\nLIME feature contributions:")
    for feature_condition, weight in explanation.as_list(
        label=predicted_class_index
    ):
        print(f"  {feature_condition}: {weight:+.4f}")

    # 10. Save an interactive HTML explanation for inspection.
    output_file = "lime_explanation.html"
    explanation.save_to_file(output_file)
    print(f"\nExplanation saved to: {output_file}")


if __name__ == "__main__":
    main()
