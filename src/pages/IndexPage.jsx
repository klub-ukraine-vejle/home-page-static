import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { FrontpageView, NodeTeaser } from '../components/Node.jsx'
import { indexPageMenu } from '../data/menus.js'

export default function IndexPage() {
  return (
    <Layout route="index.html">
      <Header
        lang="uk"
        menu={indexPageMenu}
        switcher={{ path: '<front>', targets: { da: 'da.html', uk: 'uk.html' } }}
      />
      <MainFrame lang="uk">
        <FrontpageView>
          <NodeTeaser
            id="1"
            about="/uk/node/1"
            title="Про нас"
            to="uk/node/1.html"
            lang="uk"
            sticky
          >
            <img
              alt="Klub Ukraine"
              data-entity-type="file"
              data-entity-uuid="be586bce-841b-4a89-b98f-be63b23a4036"
              src="sites/default/files/inline-images/Screenshot%20from%202022-03-17%2022-21-46.png"
              className="align-center"
              width="823"
              height="447"
              loading="lazy"
            />
            {' '}
            <p>
              Клуб Україна є некомерційною просвітницькою організацією, яка об’єднує осіб, що беруть активну
              участь в суспільному житті з метою спілкування, обміну інформацією, розширення знань про все, що
              хвилює учасників організації у дусі національних цінностей.
            </p>
          </NodeTeaser>
          <NodeTeaser
            id="9"
            about="/uk/node/9"
            title="Річні збори клубу 2022"
            to="uk/node/9.html"
            lang="uk"
          >
            <p>
              <span>
                Друзі, 30.04 о 10.00 відбудуться Річні загальні збори Клубу Україна за адресою:
                <br />
                Vissingsgade 31 1.sal
                <br />
                7100 Vejle
                <br />
                Foreningernes Hus Vejle
              </span>
            </p>
            <p>
              <span>
                Заохочуємо усіх, хто має бажання та можливість взяти участь у зустрічі, адже саме так ви
                можете активно впливати на розвиток організації, підтримати існуючу ініціативу та внести ідеї/
                корективи до теперішніх напрямків діяльності.
              </span>
            </p>
          </NodeTeaser>
          <NodeTeaser
            id="8"
            about="/uk/regular-meetings"
            title="Зустрічі українців"
            to="uk/regular-meetings.html"
            lang="uk"
          >
            <p>
              <span lang="uk-UA" xmlLang="uk-UA">
                {"\"Українське кафе\" у Вайле для всіх новоприбулих українців - "}
                <strong>
                  субота 10-12
                </strong>
                <br />
                {"Клуб Україна та Sprogcenter Vejle запрошують новоприбулих українців у Вайле в наше українське кафе за адресою "}
                <a href="https://goo.gl/maps/nVSqzM4ontTfdGUKA">
                  Damhaven 13A
                </a>
                .
                <br />
                {"Українці, які вже довго проживають в Данії, звісно, \u200b\u200bтакож запрошуються :)"}
              </span>
            </p>
            {' '}
            <img
              alt="Українське кафе у Вайле для всіх новоприбулих"
              data-entity-type="file"
              data-entity-uuid="b3cbc5f7-519a-4808-a211-fbb37766d75b"
              src="sites/default/files/inline-images/Screenshot%20from%202022-04-06%2021-25-29.png"
              className="align-center"
              width="1487"
              height="589"
              loading="lazy"
            />
            {' '}
            <p>
              &nbsp;
            </p>
          </NodeTeaser>
          <NodeTeaser
            id="7"
            about="/uk/school"
            title="Школа"
            to="uk/school.html"
            lang="uk"
          >
            <p>
              План занятть :
            </p>
            <table border="0" cellPadding="0" style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th className="text-align-left" scope="col">
                    Квітень
                  </th>
                  {' '}
                  <th className="text-align-left" scope="col">
                    Травень
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    - 3.04
                    <br />
                    - 24.04
                  </td>
                  {' '}
                  <td>
                    - 8.05
                    <br />
                    - 22.05
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Адреса : Foreningernes Hus Vejle, Vissingsgade 31 1.sal, 7100 Vejle
              <br />
              Навчання починається о 10:00
              <br />
              {"Паркування : "}
              <a href="https://goo.gl/maps/gQ7TAYFdat7nEZob7">
                Trondur parkering
              </a>
              {" ( безкоштовно)"}
            </p>
          </NodeTeaser>
        </FrontpageView>
      </MainFrame>
    </Layout>
  )
}
