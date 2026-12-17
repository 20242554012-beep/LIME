# LIME — Explainable AI Data Science Blog

A complete, responsive educational website and Python practical on **Local Interpretable Model-Agnostic Explanations (LIME)**. Designed for a TY B.Sc. Data Science assignment and a GitHub portfolio.

## Project contents

```text
lime-data-science-blog/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── python/
    └── lime_explanation.py
```

## Website features

- Responsive, professional white-and-navy design
- Sticky navigation and mobile menu
- Introduction, definition, objectives and importance
- Explanation of LIME's local-surrogate approach and objective function
- Workflow diagram and input-specific variants: tabular, text and image
- Interactive teaching demo with adjustable feature values
- Real-world applications, advantages and limitations
- Complete Python implementation with a line-by-line conceptual guide
- Sample input/output format, conclusion and references
- Copy-code button

## 1. View the website locally

No Node.js, build process or web server is required.

1. Download and extract the project ZIP.
2. Open the extracted `lime-data-science-blog` folder in VS Code.
3. Open `index.html` in a browser.

For a smoother development workflow, install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.

## 2. Run the Python practical

Use Python 3.9 or newer.

### Windows (PowerShell / VS Code terminal)

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install lime scikit-learn pandas numpy
python python/lime_explanation.py
```

If PowerShell blocks activation, you can run the environment's Python directly:

```powershell
.venv\Scripts\python.exe -m pip install lime scikit-learn pandas numpy
.venv\Scripts\python.exe python/lime_explanation.py
```

### macOS / Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install lime scikit-learn pandas numpy
python python/lime_explanation.py
```

The script:
1. Loads the Breast Cancer Wisconsin dataset supplied by scikit-learn.
2. Splits the data into training and testing sets.
3. Trains a Random Forest classifier.
4. Prints accuracy and a classification report.
5. Explains one test observation with `LimeTabularExplainer`.
6. Prints local feature conditions and weights.
7. Saves an HTML explanation as `lime_explanation.html` in the current working directory.

The exact metrics and explanation values may vary with library versions. The dataset is used for an educational machine-learning exercise; this project is not a medical diagnostic tool.

## 3. Host with GitHub Pages

1. Create a GitHub repository, for example `lime-data-science-blog`.
2. Upload the contents of this project folder. Ensure `index.html` is in the repository root.
3. Open the repository on GitHub.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site. GitHub will show the public website URL in the Pages section.

The Python script is a local practical; GitHub Pages hosts the static website and does not execute Python.

## 4. Host with Netlify

### Drag-and-drop

1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually** (wording may vary).
3. Drag the extracted `lime-data-science-blog` folder into the deployment area.
4. Netlify publishes the static website and provides a public URL.

### Git-connected deployment

1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the GitHub repository.
4. Leave the build command empty and set the publish directory to `.` (the repository root).
5. Deploy.

## Technical notes and interpretation

- LIME is **local**: it explains one selected instance in its local neighbourhood, not the entire model.
- LIME is **model-agnostic** in the sense that it can query a model through a prediction function; this example supplies `predict_proba`.
- The local explanation is an approximation. It is not a causal explanation and should not be treated as proof of fairness or correctness.
- Results can depend on random perturbations, kernel width, number of samples, feature representation and discretisation.
- Perturbed samples may be unrealistic, especially when features are correlated. Check explanation stability and domain plausibility before drawing conclusions.

## References

1. Ribeiro, M. T., Singh, S., & Guestrin, C. (2016). *“Why Should I Trust You?”: Explaining the Predictions of Any Classifier.* Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining. https://doi.org/10.1145/2939672.2939778
2. LIME official repository: https://github.com/marcotcr/lime
3. scikit-learn Breast Cancer Wisconsin dataset documentation: https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_breast_cancer.html
4. Molnar, C. *Interpretable Machine Learning*, local model-agnostic methods: https://christophm.github.io/interpretable-ml-book/

## Academic use

You can personalise the README with your name, college, subject, academic year and screenshots of your own local run before submitting or publishing. Review the code and be prepared to explain the workflow and limitations during a viva.
