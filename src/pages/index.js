import React from "react"
import PropTypes from "prop-types"
import styled from "styled-components"
import { Layout, Experience, News, Cv, Contact, Footer, Seo } from "@components"

const StyledHomeColumn = styled.div`
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding: 0;
  position: relative;

  @media (min-width: 768px) {
    gap: 64px;
  }

  @media (min-width: 1080px) {
    gap: 72px;
  }
`

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <StyledHomeColumn>
      <Experience />
      <News />
      <Cv />
      <Contact />
      <Footer />
    </StyledHomeColumn>
  </Layout>
)

IndexPage.propTypes = {
  location: PropTypes.object.isRequired,
}

export default IndexPage

export const Head = ({ location }) => <Seo pathname={location.pathname} />

Head.propTypes = {
  location: PropTypes.object.isRequired,
}
