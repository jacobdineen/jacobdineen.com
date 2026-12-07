---
title: "Model Interpretation and Explainability towards Creating Transparency in Prediction Models"
slug: "/publications/model-xai-2020"
tldr: "Finds that feature importance from standard explainability tools disagrees between static analysis and what-if prediction scenarios on credit data."
authors: Daniel Dolk, Donald Kridel, Jacob Dineen, David Castillo
date: 2020-01-07
venue: "HICSS 2020"
googlescholar: https://scholar.google.com/citations?view_op=view_citation&hl=en&user=2sYaEtQAAAAJ&citation_for_view=2sYaEtQAAAAJ:YsMSGLbcyi4C
semanticscholar: https://pdfs.semanticscholar.org/5643/1886ac2ed20255ee1fa5983543b2817105d2.pdf?_gl=1*1ojfebs*_ga*MjAzNTY4OTM1NC4xNjkwNDIwMzQ5*_ga_H7P4ZT52H5*MTY5MjU2ODk4Mi4xMC4xLjE2OTI1Njg5ODQuNTguMC4w
paperurl: "https://scholarspace.manoa.hawaii.edu/handle/10125/63859"
pdf: "/publications/model-xai-2020.pdf"
arxiv: https://arxiv.org/abs/2405.20794
code: https://github.com/jacobdineen/explainability
collection: publications
tags: [interpretability, evaluation]
abstract: Explainable AI has a counterpart in analytical modeling which we refer to as model explainability. We tackle the issue of model explainability in the context of prediction models. We analyze a dataset of loans from a credit card company and apply three stages; Execute and compare four different prediction methods, apply the best known explainability techniques in the current literature to the model training sets to identify feature importance (FI)(static case), and finally to cross-check whether the FI set holds up under “what if” prediction scenarios for continuous and categorical variables (dynamic case). We found inconsistency in FI identification between the static and dynamic cases. We summarize the “state of the art” in model explainability and suggest further research to advance the field.
bibtex: |
  @inproceedings{dolk2020model,
      title={Model Interpretation and Explainability: Towards Creating Transparency in Prediction Models},
      author={Dolk, Daniel and Kridel, Donald and Dineen, Jacob and Castillo, David},
      booktitle={Proceedings of the 53rd Hawaii International Conference on System Sciences},
      year={2020},
      doi={10.24251/HICSS.2020.120},
      isbn={978-0-9981331-3-3},
      url={https://hdl.handle.net/10125/63859}
  }

# technologies:
#   - name: "Python"
#     url: "https://python.org"
#   - name: "TensorFlow"
#     url: "https://tensorflow.org"
#   - name: "Kubernetes"
#     url: "https://kubernetes.io"
---
