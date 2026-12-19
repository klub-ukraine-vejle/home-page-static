import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { NodeFull } from '../components/Node.jsx'
import { daPageMenu } from '../data/menus.js'

export default function DaNode7() {
  return (
    <Layout route="da/node/7.html">
      <Header
        lang="da"
        menu={daPageMenu}
        switcher={{ path: 'node/7', targets: { da: 'da/node/7.html', uk: 'uk/school.html' } }}
      />
      <MainFrame lang="da" title="Школа" breadcrumb>
        <NodeFull
          id="7"
          about="/uk/school"
          title="Школа"
          lang="uk"
        >
          <p>
            Навчання починається о 1️⃣0️⃣.0️⃣0️⃣  тому просимо бути вже в приміщенні не пізніше 0️⃣9️⃣.5️⃣0️⃣
          </p>
          <p>
            Мати олівчики 📝🖍✏️&nbsp;&nbsp; та ланч- бокс🥗🥨🥖🌶🥬🧃   для діток ✅✅
          </p>
          <p>
            Адреса : Foreningernes Hus Vejle, Vissingsgade 31 1.sal, 7100 Vejle 🏣
          </p>
          <p>
            {"Паркування : "}
            <a href="https://goo.gl/maps/gQ7TAYFdat7nEZob7" target="_blank">
              Trondur parkering
            </a>
            {" ( безкоштовно) 🚗🚕🚙"}
          </p>
          <p>
            Чекаємо з нетерпінням. До зустрічі 🤩🤗
          </p>
        </NodeFull>
      </MainFrame>
    </Layout>
  )
}
