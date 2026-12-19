import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { NodeFull } from '../components/Node.jsx'
import { ukSchoolMenu } from '../data/menus.js'

export default function UkSchoolPage() {
  return (
    <Layout route="uk/school.html">
      <Header
        lang="uk"
        menu={ukSchoolMenu}
        switcher={{ path: 'node/7', targets: { da: 'da/node/7.html', uk: 'uk/school.html' } }}
      />
      <MainFrame lang="uk" title="Школа" breadcrumb>
        <NodeFull
          id="7"
          about="/uk/school"
          title="Школа"
        >
          <p>
            При Клубі Україна діє перша українська недільна школа в Данії. Вона відкрита для дітей від 3 до 14
            років і стала справжнім домом для юних українців, які хочуть зберегти рідну мову та культуру,
            живучи за кордоном.
          </p>
          <p>
            Мета школи — навчити дітей читати, писати та вільно спілкуватися українською, щоб вони могли
            підтримувати зв'язок з рідними в Україні. Окрім мови, діти знайомляться з історією України,
            народними традиціями, казками, піснями та прислів'ями.
          </p>
          <p>
            Школа забезпечує духовну єдність поколінь і виховує в дітях любов до своєї Батьківщини. А
            мистецький гурток клубу відкриває юним творцям від 3 до 16 років чарівний світ образотворчого
            мистецтва — через форми, кольори, фантазію та затишну атмосферу.
          </p>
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
