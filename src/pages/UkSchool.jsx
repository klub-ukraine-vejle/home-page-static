import Layout from '../components/Layout.jsx'
import Header from '../components/Header.jsx'
import MainFrame from '../components/MainFrame.jsx'
import { NodeFull } from '../components/Node.jsx'
import { ukSchoolMenu } from '../data/menus.js'

export default function UkSchool() {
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
            {"Навчання починається о "}
            <img
              alt="1️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t7a/1/16/31_20e3.png"
            />
            <img
              alt="0️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t5b/1/16/30_20e3.png"
            />
            .
            <img
              alt="0️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t5b/1/16/30_20e3.png"
            />
            <img
              alt="0️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t5b/1/16/30_20e3.png"
            />
            {"  тому просимо бути вже в приміщенні не пізніше "}
            <img
              alt="0️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t5b/1/16/30_20e3.png"
            />
            <img
              alt="9️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t72/1/16/39_20e3.png"
            />
            .
            <img
              alt="5️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tf6/1/16/35_20e3.png"
            />
            <img
              alt="0️⃣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t5b/1/16/30_20e3.png"
            />
          </p>
          <p>
            {"Мати олівчики "}
            <img
              alt="📝"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tcc/1/16/1f4dd.png"
            />
            <img
              alt="🖍"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tb9/1/16/1f58d.png"
            />
            <img
              alt="✏️"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/te4/1/16/270f.png"
            />
            &nbsp;&nbsp; та ланч- бокс
            <img
              alt="🥗"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t33/1/16/1f957.png"
            />
            <img
              alt="🥨"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t53/1/16/1f968.png"
            />
            <img
              alt="🥖"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tb2/1/16/1f956.png"
            />
            <img
              alt="🌶"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tee/1/16/1f336.png"
            />
            <img
              alt="🥬"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tfe/1/16/1f96c.png"
            />
            <img
              alt="🧃"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tc1/1/16/1f9c3.png"
            />
            {"   для діток "}
            <img
              alt="✅"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t33/1/16/2705.png"
            />
            <img
              alt="✅"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t33/1/16/2705.png"
            />
          </p>
          <p>
            {"Адреса : Foreningernes Hus Vejle, Vissingsgade 31 1.sal, 7100 Vejle "}
            <img
              alt="🏣"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t79/1/16/1f3e3.png"
            />
          </p>
          <p>
            {"Паркування : "}
            <a href="https://goo.gl/maps/gQ7TAYFdat7nEZob7" target="_blank">
              Trondur parkering
            </a>
            {" ( безкоштовно) "}
            <img
              alt="🚗"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tec/1/16/1f697.png"
            />
            <img
              alt="🚕"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tea/1/16/1f695.png"
            />
            <img
              alt="🚙"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tee/1/16/1f699.png"
            />
          </p>
          <p>
            {"Чекаємо з нетерпінням. До зустрічі "}
            <img
              alt="🤩"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/t58/1/16/1f929.png"
            />
            <img
              alt="🤗"
              referrerPolicy="origin-when-cross-origin"
              src="https://static.xx.fbcdn.net/images/emoji.php/v9/tb7/1/16/1f917.png"
            />
          </p>
        </NodeFull>
      </MainFrame>
    </Layout>
  )
}
