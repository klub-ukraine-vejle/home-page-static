import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { FrontpageView, NodeTeaser } from '../components/Node.jsx'
import { daPageMenu } from '../data/menus.js'

export default function DaPage() {
  return (
    <Layout route="da.html">
      <Header
        lang="da"
        menu={daPageMenu}
        switcher={{ path: '<front>', targets: { da: 'da.html', uk: 'uk.html' } }}
      />
      <MainFrame lang="da">
        <FrontpageView>
          <NodeTeaser
            id="6"
            about="/da/node/6"
            title="HJÆLP TIL UKRAINE"
            to="da/node/6.html"
            lang="da"
          >
            <p>
              Klub Ukraine er en lokal Vejle forening, bestående af herboende ukrainere, som ønsker at hjælpe
              deres befolkning i denne svære tid
              <br />
              Klub Ukraine har på nuværende tidspunkt sendt 2 fyldte lastbiler til Ukraine med nødhjælp.
              <br />
              Nødhjælpen bringes ind i Ukraine ved hjælp af gruppens netværk, og fordeles herefter af
              frivillige rundt i Ukraine.
            </p>
            {' '}
            <a href="https://www.facebook.com/groups/361860875606347">
              <img
                alt="Indsamling af nødhjælp til Ukraine i Vejle og omegn"
                data-entity-type="file"
                data-entity-uuid="b9149721-b6be-435a-b26c-d5e2cd3bb818"
                src="sites/default/files/inline-images/Screenshot%20from%202022-04-06%2021-08-28.png"
                className="align-center"
                width="653"
                height="354"
                loading="lazy"
              />
            </a>
            {' '}
            <p className="text-align-center">
              <a href="https://www.facebook.com/groups/361860875606347">
                Gruppe i Facebook
              </a>
            </p>
            <p>
              Vi har til huse på Vestre Engvej 54, også kendt som Filtenborg, hvorfra vi modtager ting.
            </p>
            <p>
              Vores åbningstider er :
              <br />
              Mandag – Fredag 17.00 – 19.00
              <br />
              Lørdag og Søndag 10.00 – 14.00
            </p>
          </NodeTeaser>
        </FrontpageView>
      </MainFrame>
    </Layout>
  )
}
