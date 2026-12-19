import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { NodeFull } from '../components/Node.jsx'
import { daPageMenu } from '../data/menus.js'

export default function DaNode1() {
  return (
    <Layout route="da/node/1.html">
      <Header
        lang="da"
        menu={daPageMenu}
        switcher={{ path: 'node/1', targets: { da: 'da/node/1.html', uk: 'uk/node/1.html' } }}
      />
      <MainFrame lang="da" title="Про нас" breadcrumb>
        <NodeFull
          id="1"
          about="/uk/node/1"
          title="Про нас"
          sticky
          lang="uk"
        >
          <img
            alt="Klub Ukraine"
            data-entity-type="file"
            data-entity-uuid="be586bce-841b-4a89-b98f-be63b23a4036"
            src="../../sites/default/files/inline-images/Screenshot%20from%202022-03-17%2022-21-46.png"
            className="align-center"
            width="823"
            height="447"
            loading="lazy"
          />
          <p>
            Клуб Україна є некомерційною просвітницькою організацією, яка об’єднує осіб, що беруть активну
            участь в суспільному житті з метою спілкування, обміну інформацією, розширення знань про все, що
            хвилює учасників організації у дусі національних цінностей.
          </p>
          <p>
            Клуб Україна засновано у 2011р. м Вайле. Організація наразі нараховує більше сотні зареєстрованих
            членів.
          </p>
          <p>
            Метою організації є через зустрічі, спілкування і активну діяльність заохотити членів Клубу
            Україна зберегти українську мову, традиції та культуру та навчити наших дітей вільно володіти
            українською мовою. Метою діяльності організації є створення сприятливих умов для гармонійного
            розвитку національної самосвідомості.
          </p>
          <p>
            Проведення низки благодійних заходів задля збору коштів для хворих дітей, що потребують лікування
            за кордоном .
          </p>
          <p>
            Напрямки діяльності:
          </p>
          <ul>
            <li>
              <a href="../../uk/school.html">
                Українська&nbsp; школа
              </a>
              {" для дітей віком від 4 до 12"}
            </li>
            <li>
              Проведення освітніх та соціально- культурних заходів впродовж року
            </li>
            <li>
              "Творча майстерня" - креатив для дорослих
            </li>
            <li>
              Футбол для чоловіків
            </li>
          </ul>
          <p>
            Благодійність - офіційно зареєстрований збір коштів для допомоги потребуючим сім'ям, до яких
            прийшла біда - хвороба дитини та неспроможність оплатити лікування закордоном.
          </p>
          <p>
            За 2015 рік вдалося зібрати на благодійний рахунок клубу і відправити на рахунки клінік 209.321 kr
          </p>
        </NodeFull>
      </MainFrame>
    </Layout>
  )
}
