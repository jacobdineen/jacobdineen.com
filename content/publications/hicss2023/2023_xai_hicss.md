---
title: "Unified Explanations in Machine Learning Models: A Perturbation Approach"
slug: "/publications/unified-xai-2023"
tldr: "A perturbation-based analysis of SHAP that measures how well static explanations hold under dynamic inference across ML and deep models."
authors: Jacob Dineen, Don Kridel, Daniel Dolk, David Castillo
date: 2023-01-07
code: https://github.com/jacobdineen/explainability_2022
googlescholar: https://scholar.google.com/citations?view_op=view_citation&hl=en&user=2sYaEtQAAAAJ&citation_for_view=2sYaEtQAAAAJ:LkGwnXOMwfcC
semanticscholar: https://www.semanticscholar.org/paper/Unified-Explanations-in-Machine-Learning-Models%3A-A-Dineen-Kridel/24c79f9a4985d4503d7300eca987f874a7e8491e
arxiv: https://arxiv.org/abs/2405.20200
pdf: "/publications/unified-xai-2023.pdf"
venue: "HICSS 2023"
collection: publications
tags: [interpretability, evaluation, robustness]
abstract: A high-velocity paradigm shift towards Explainable Artificial Intelligence (XAI) has emerged in recent years. Highly complex Machine Learning (ML) models have flourished in many tasks of intelligence, and the questions have started to shift away from traditional metrics of validity towards something deeper; What is this model telling me about my data, and how is it arriving at these conclusions? Inconsistencies between XAI and modeling techniques can have the undesirable effect of casting doubt upon the efficacy of these explainability approaches. To address these problems, we propose a systematic, perturbation-based analysis against a popular, model-agnostic method in XAI, SHapley Additive exPlanations (Shap). We devise algorithms to generate relative feature importance in settings of dynamic inference amongst a suite of popular machine learning and deep learning methods, and metrics that allow us to quantify how well explanations generated under the static case hold. We propose a taxonomy for feature importance methodology, measure alignment, and observe quantifiable similarity amongst explanation models across several datasets.
bibtex: |
  @inproceedings{dineen2023unified,
      title={Unified Explanations in Machine Learning Models: A Perturbation Approach},
      author={Dineen, Jacob and Kridel, Don and Dolk, Daniel and Castillo, David},
      booktitle={Proceedings of the 56th Hawaii International Conference on System Sciences},
      year={2023},
      doi={10.24251/HICSS.2023.100},
      isbn={978-0-9981331-6-4},
      url={https://hdl.handle.net/10125/102729}
  }

# technologies:
#   - name: "Python"
#     url: "https://python.org"
#   - name: "TensorFlow"
#     url: "https://tensorflow.org"
#   - name: "Kubernetes"
#     url: "https://kubernetes.io"
---
