import React from "react"
import styled from "styled-components"

const StyledServiceSection = styled.section`
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  scroll-margin-top: 72px;

  ul.service-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  li.service-item {
    display: grid;
    grid-template-columns: 88px 1fr;
    align-items: baseline;
    gap: 14px;
    padding: 10px 0;
    border-bottom: 1px solid
      ${({ theme }) => theme.colors[theme.mode].borderSubtle};

    &:first-child {
      padding-top: 2px;
    }

    &:last-child {
      border-bottom: none;
    }
  }

  .service-label {
    font-family: var(--font-sans);
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    font-size: 0.82rem;
    font-weight: 500;
    white-space: nowrap;
  }

  .service-value {
    font-family: var(--font-sans);
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.9rem;
    line-height: 1.55;
  }

  @media (max-width: 600px) {
    li.service-item {
      grid-template-columns: 78px 1fr;
      gap: 10px;
      padding: 9px 0;
    }

    .service-label {
      font-size: 0.74rem;
    }

    .service-value {
      font-size: 0.86rem;
    }
  }

  @media (max-width: 400px) {
    li.service-item {
      grid-template-columns: 1fr;
      gap: 2px;
    }
  }
`

const Service = () => (
  <StyledServiceSection id="service">
    <h2 className="section-heading">Service</h2>
    <ul className="service-list">
      <li className="service-item">
        <span className="service-label">Reviewing</span>
        <span className="service-value">
          ICLR, ICML, CVPR, COLM, EMNLP, NAACL, EACL, SBP-BRiMS, HICSS
        </span>
      </li>
      <li className="service-item">
        <span className="service-label">Teaching</span>
        <span className="service-value">
          Teaching Assistant, ASU CSE 365 / pwn.college (Security); Calculus
          &amp; Linear Algebra Tutor, CGCC
        </span>
      </li>
    </ul>
  </StyledServiceSection>
)

export default Service
