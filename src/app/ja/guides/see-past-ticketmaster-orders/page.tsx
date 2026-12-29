import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "see-past-ticketmaster-orders");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="see-past-ticketmaster-orders" lead="チケットを買ったときのメールアドレスでサインインします。Ticketmasterは「My Tickets」（マイチケット）、AXSは「Orders」（注文）、StubHubは「Orders」の中の「Past」（過去）タブ、SeatGeekは「History」（履歴）タブを開きます。ここでは、2024年3月19日（火）にシカゴのUnited Centerで行われたOlivia Rodrigoのコンサートを例に説明します。">
    <p>行ったことは確かでも、どこでチケットを買ったか思い出せないとします。このツアーのチケットは、最初に2023年9月に<Out href="https://www.nbcchicago.com/news/local/olivia-rodrigo-chicago-united-center-2024-guts-world-tour-dates/3227288/">Ticketmasterで</Out>発売されたので、そこから調べます。転売している人から買った場合、注文は支払いをしたサイトにあります。</p>
    <p>以下の手順は、各社のアメリカ向けヘルプページを2026年12月に確認したものです。</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>販売サイト</th><th>見る場所</th><th>さかのぼれる期間（各社のヘルプページによる）</th></tr></thead>
      <tbody>
        <tr><th>Ticketmaster</th><td>My Tickets</td><td>記載なし。領収書はイベントの90日後まで。</td></tr>
        <tr><th>AXS</th><td>AXS.comのOrders</td><td>期限の記載なし</td></tr>
        <tr><th>StubHub</th><td>Ordersの中のPast</td><td>12か月</td></tr>
        <tr><th>SeatGeek</th><td>History</td><td>記載なし</td></tr>
      </tbody>
    </table></div>

    <h2>1. Ticketmaster</h2>
    <ol>
      <li>ticketmaster.comかアプリでサインインします。</li>
      <li>「<Out href="https://help.ticketmaster.com/hc/en-us/articles/9787464969873-Where-can-I-view-my-ticket-purchases">My Tickets</Out>」を選びます。ヘルプページで説明されているのはその先の「Upcoming Events」（今後のイベント）で、過去のものがどこに表示されるかは書かれていません。</li>
      <li>2024年3月19日を探して、注文を開きます。Olivia Rodrigoは3月20日にもUnited Centerで公演をしたので、書き写す前に日付を確かめます。</li>
      <li>注文のスクリーンショットを撮ります。必要な情報はそこに揃っています。これだけ前のコンサートになると、<Out href="https://help.ticketmaster.com/hc/en-us/articles/9757577622417-How-do-I-find-my-receipt-or-order-confirmation-number">領収書</Out>はもう見られません。</li>
    </ol>
    <p>最近のコンサートなら、まだ領収書を見られます。サイトで注文を開き、「Your Order」（ご注文）の下の「View Order Receipt」（注文の領収書を見る）をクリックします。アプリには領収書は表示されません。</p>
    <p>注文の合計が$0なら、そのチケットは譲渡されたものです。Ticketmasterで買ったものではないので、価格が表示されません。転売サイトにお金を払ったのなら、そちらにもう1つ注文があります。この2つは1件のコンサートとして数えます。</p>

    <h2>2. AXS</h2>
    <p>例のコンサートはAXSでは販売されなかったので、AXSのアカウントに何もなくても、3月19日については何もわかりません。AXSで販売している会場の場合は、次の手順で見ます。</p>
    <ol>
      <li>AXS.comでサインインして、「<Out href="https://support.axs.com/hc/en-us/articles/10199625597596-Where-can-I-find-my-order-details">Orders</Out>」をクリックします。チケットの取引の詳細が表示されます。</li>
      <li>アプリでは、下部にあるチケットのアイコンをタップすると「My Events」（マイイベント）が開きます。AXSはここを今後のイベント用と説明しているので、古いものはサイトで見ます。</li>
      <li>何もなければ、AXSから届いた古い確認メールを開きます。会場やチームによっては<Out href="https://support.axs.com/hc/en-us/articles/200747645-What-is-an-AXS-account">専用のAXSアカウント</Out>があり、サインインするページのアドレスはそのメールにあります。</li>
    </ol>

    <h2>3. StubHub</h2>
    <ol>
      <li>サインインして「Orders」を開きます。</li>
      <li>「<Out href="https://support.stubhub.com/articles/61000276797-finding-past-stubhub-orders">Past</Out>」タブを選びます。アプリでは、2つ目のドロップダウンメニューをタップすると出てきます。</li>
    </ol>
    <p>StubHubによると、ここで見られるのは過去12か月分です。2024年3月の注文は古すぎるので、例の場合はメールで<code>StubHub Olivia Rodrigo</code>を検索します。</p>
    <p>StubHubの注文が見えない理由は、ほかに2つあります。</p>
    <ul>
      <li><strong>ゲストとして購入した。</strong>ゲスト購入の注文は、メールアドレスが同じでも、登録済みのアカウントには表示されません。StubHubのヘルプページ（英語）にも、過去の注文の画面は「ゲストの方はご利用いただけません」と書かれています。ゲスト購入の注文を調べるには、サインアウトしてから「Sign In」（サインイン。アプリでは「Profile」（プロフィール））を選び、「<Out href="https://support.stubhub.com/articles/61000276840-log-in-as-a-guest-with-your-access-code">Guest purchase? Find your order</Out>」（ゲスト購入の注文を探す）を選びます。メールアドレス、電話番号、確認メールにある6桁のアクセスコードが必要です。ゲスト購入の注文がいつまで残るかは、StubHubのヘルプに書かれていません。</li>
      <li><strong>「Appleでサインイン」を使った。</strong>以前は、同じ人でもサイトとアプリで別々のアカウントが作られていました。今は「Appleでサインイン」を使うと、アプリのほうのアカウントが開きます。サイトのほうを開くには、古い注文のメールを探し、送信先になっている、末尾が<code>@privaterelay.appleid.com</code>のアドレスをコピーして、<Out href="https://support.stubhub.com/articles/61000310244-can-t-find-your-tickets-using-sign-in-with-apple">そのアドレスでサインイン</Out>します。</li>
    </ul>

    <h2>4. SeatGeek</h2>
    <ol>
      <li>SeatGeekのアカウントにサインインします。</li>
      <li>「<Out href="https://support.seatgeek.com/hc/en-us/articles/360020367634-How-do-I-get-a-copy-of-my-receipt">History</Out>」タブを開きます。過去の取引が表示されます。</li>
      <li>注文がなければ、メールで<code>transactions@seatgeek.com</code>を検索します。SeatGeekでは、確認メールが領収書の代わりです。</li>
    </ol>
    <p>注文とチケットが別々の場所にあることもあります。出品者が<Out href="https://support.seatgeek.com/hc/en-us/articles/360018039394-What-is-mobile-transfer-ticket-delivery">モバイル譲渡</Out>（mobile transfer）で渡した場合、注文はSeatGeekに残り、チケットはTicketmasterやAXSなど、会場が使っている会社のほうに届きます。</p>

    <h2>5. 注文が見つからないとき</h2>
    <p>次の順番で調べます。</p>
    <ol>
      <li><strong>ほかのメールアドレスを試す。</strong>それぞれの受信箱でアーティストの名前を検索します。確認メールが見つかったら、送信先のアドレスを見て、そのアドレスでサインインします。Ticketmasterのメールには「View Your Tickets」（チケットを見る）ボタンがあり、<Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">正しいアカウントが開きます</Out>。先にサインアウトしておきます。</li>
      <li><strong>アドレスの打ち間違いを確かめる。</strong>SeatGeekでは、アカウントのメールアドレスを変更しても<Out href="https://support.seatgeek.com/hc/en-us/articles/4410337073555-How-do-I-update-my-SeatGeek-account-email">過去の注文は移りません</Out>。Ticketmasterでアドレスを打ち間違えた場合は、パソコン用サイトの「Profile Details」（プロフィールの詳細）で直すよう、<Out href="https://help.ticketmaster.com/hc/en-us/articles/9606198059409-What-should-I-do-if-I-can-t-find-my-order-in-my-account">ヘルプページ</Out>に書かれています。</li>
      <li><strong>譲渡されたものか確かめる。</strong>友達がチケットを送ってくれた場合、注文は友達のアカウントにあります。受け取りの操作をしていれば、チケットは自分のアカウントにあります。メールで<code>transfer</code>とアーティストの名前を検索します。</li>
      <li><strong>買った人に聞く。</strong>友達がチケットを全部自分のスマートフォンに入れたままだったなら、自分の注文はどこにもありません。友達にアカウントを開いてもらい、スクリーンショットを送ってもらいます。</li>
      <li><strong>銀行やカードの明細を見る。</strong>例の場合は、2023年9月から2024年3月までを見ます。請求から、販売元の名前と支払った日がわかります。保留中のまま消えた請求は、成立しなかった購入かもしれません。</li>
      <li><strong>コンサートがどこで行われたか考える。</strong>アメリカとカナダ以外のコンサートについては、Ticketmasterは<Out href="https://help.ticketmaster.com/hc/en-us/articles/9750859910673-How-do-I-find-help-with-international-events-and-orders">その国のサイト</Out>を見るよう案内しています。</li>
      <li><strong>販売元に問い合わせる。</strong>日付、会場、使ったと思うメールアドレス、明細にある請求を伝えます。</li>
    </ol>
    <p>どのアカウントにも何もなくても、写真やカレンダーに残っていることがあります。その探し方は、<a href={asset(localHref("ja", "guides/find-your-past-concerts/"))}>これまでに行ったコンサートを調べる方法</a>で説明しています。</p>

    <h2>6. 見つけたことを書き留める</h2>
    <p>アカウントを開いているうちに、コンサートの情報を書き写します。</p>
    <p><code>Olivia Rodrigo, 2024-03-19, United Center, Chicago</code></p>
    <p>必要なら、セクション、列、座席も書いておきます。注文からわかるのはチケットを買ったことだけなので、売ったものや行けなかったものは入れません。</p>
    <p>Showsでは、「設定」›「コンサートを読み込む」›「メモ」の順に開いて、こうした行のリストをペーストできます。チケットのスクリーンショットから1件ずつ始めることもできます。書き方は、<a href={asset(localHref("ja", "guides/import-a-concert-list/"))}>メモやスプレッドシートに書いたコンサートのリストをアプリに移す方法</a>にあります。</p>
  </TranslatedGuide>;
}
