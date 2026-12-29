import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "find-your-past-concerts");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="find-your-past-concerts" lead="まずメールでチケットの注文を検索し、次に写真を見て、ほかの人がチケットを買ってくれたコンサートを探します。ここでは、2024年10月17日にMadison Square Gardenで行われたBillie Eilishのコンサートを例に、手がかりが残っていそうな場所を順番に見ていきます。このファンは架空の人物ですが、コンサートと日付は実際のものです。">
    <p>メモを1つ開き、見つけたものを1行ずつ書いていきます。書くのは、アーティスト、会場、日付、見つけた場所です。わからないところは、今は空けておきます。</p>

    <h2>1. メールを検索する</h2>
    <p>Gmailで、1つの販売サイトと1年分から始めます。</p>
    <p><code>from:ticketmaster after:2024/01/01 before:2025/01/01 <span style={{ whiteSpace: "nowrap" }}>-category:promotions</span></code></p>
    <p>最後の部分は、Gmailが「プロモーション」（Promotions）に分類したメールを除くためのものです。宣伝のメールはたいていそこに入ります。例では、2024年5月ごろの注文を探します。Madison Square Garden公演の一般発売は5月3日で、コンサートの5か月以上前でした。メールを開き、本文にあるコンサートの日付を書き写します。</p>
    <p>年を変えて繰り返します。それが終わったら、次の検索をします。</p>
    <ul>
      <li><code>from:axs</code>：AXSの注文です。AXSは、電子チケットの送信元のアドレスを<code>guestservices@boxoffice.axs.com</code>と案内しています。</li>
      <li><code>from:ticketmaster transfer</code>：友達が送ってくれたチケットです。注文のメールは友達に届いています。譲渡の知らせはSMSやWhatsAppで届くこともあるので、メッセージも確かめます。</li>
      <li><code>&quot;Madison Square Garden&quot;</code>：よく行く会場の名前です。忘れていた販売サイトや、友達と予定を決めたときのメールが見つかります。</li>
      <li><code>in:anywhere from:ticketmaster</code>：迷惑メールとゴミ箱も含めた、Ticketmasterからのすべてのメールです。普通の検索では、Gmailはこの2つを除きます。</li>
    </ul>
    <p>コンサートに行ったはずの年なのに何も出ないときは、注文のメールがプロモーションに分類されていることもあるので、<code>-category:promotions</code>を外してもう一度検索します。次に、SeatGeek、StubHub、会場のチケット窓口など、使ったことのあるほかの販売元を<code>from:</code>に続けて入れて検索します。</p>
    <p>iPhoneの「メール」では、検索フィールドをタップして<code>Ticketmaster order</code>と入力します。結果の上ですべてのメールボックスを選び、「次より前」（Before）と「次よりあと」（After）を使って1年ずつ見ていきます。上のGmail用の記号が「メール」でも使えるとはAppleの説明に書かれていないので、ここでは普通の言葉を入力します。</p>
    <p>チケットを買ったことのあるメールアドレスすべてで、同じことを繰り返します。昔の学校や職場のアドレスも、まだ開けるなら確かめます。</p>

    <h2>2. チケット販売サイトのアカウントを見る</h2>
    <p>メールを削除してしまった注文でも、アカウントには残っていることがあります。何年前の注文まで見られるかは、TicketmasterのヘルプにもAXSのヘルプにも書かれていません。</p>
    <ul>
      <li><strong>Ticketmaster。</strong>サインインして「My Tickets」（マイチケット）を選びます。イベントから90日を過ぎると領収書は見られなくなるので、アーティスト、会場、日付は注文の画面から書き写します。</li>
      <li><strong>AXS。</strong>AXS.comでサインインして「Your Tickets」（あなたのチケット）をクリックするか、アプリの下部にあるチケットのアイコンをタップします。過去の注文は、AXS.comでサインインして「Orders」（注文）をクリックすると、チケットの取引が一覧で表示されます。会場によっては専用のAXSアカウントのページがあり、そのリンクは確認メールにあります。</li>
      <li><strong>Live Nation。</strong>購入済みのチケットについては、<Out href="https://help.livenation.com/hc/en-us/articles/36339509492369">ヘルプページ</Out>で、チケットを販売した会社に問い合わせるよう案内しています。そちらで探してください。</li>
    </ul>
    <p>アカウントに表示されるのは、サインインに使ったメールアドレスで買った注文だけです。友達から譲渡されて受け取ったチケットも自分のアカウントに入り、Ticketmasterでは価格が$0と表示されることがあります。友達が2枚とも自分のスマートフォンに入れたままだった場合、自分のアカウントには何も残りません。StubHubとSeatGeek、ゲスト購入の注文、見つからない注文については、<a href={asset(localHref("ja", "guides/see-past-ticketmaster-orders/"))}>Ticketmaster、AXS、StubHub、SeatGeekで過去の注文を見る方法</a>を見てください。</p>

    <h2>3. 写真を見る</h2>
    <p>iPhoneの「写真」で「検索」ボタンをタップし、<code>コンサート</code>と入力します。「並べ替えとフィルタ」ボタンをタップして「撮影日時」をタップすると、結果が撮った順に並びます。スクロールして、ステージが変わるたびに止まって確かめます。特定の月を調べるときは、<code>New York 2024年10月</code>のように都市と一緒に入力します。何も出なければ、月だけで検索します。</p>
    <p>次に地図を使います。何度も行った会場なら、こちらのほうが早く見つかります。</p>
    <ol>
      <li>「ライブラリ」をタップし、「並べ替えとフィルタ」ボタンをタップしてから、「地図で表示」をタップします。</li>
      <li>ピンチして会場を拡大します。例では、マンハッタンのペンシルベニア駅の上にあるMadison Square Gardenです。</li>
      <li>建物の上のサムネールをタップすると、そこで撮ったものが年に関係なくすべて表示されます。</li>
      <li>それぞれの夜の写真を1枚ずつ開き、上にスワイプして日付を見ます。</li>
    </ol>
    <p>アリーナの場合は、バスケットボールやホッケーの写真も混ざります。位置情報なしで保存された写真は、地図には出てきません。その探し方は、<a href={asset(localHref("ja", "guides/find-concert-photos-on-iphone/"))}>iPhoneでコンサートの写真とビデオを見つける方法</a>で説明しています。</p>

    <h2>4. カレンダーと銀行の明細を見る</h2>
    <p>iPhoneの「カレンダー」で「検索」ボタンをタップし、会場の名前か<code>チケット</code>という言葉を入力します。タイトル、場所、メモ、招待した人が検索されます。</p>
    <p>Gmailを使っているなら、Googleカレンダーも検索します。Googleカレンダーは、チケットの確認メールが届くと、メールへのリンク付きで予定を追加できます。この機能は、イギリス、欧州経済領域、スイス、日本では最初はオフになっています。</p>
    <p>銀行の明細は最後にします。銀行のサイトで<code>Ticketmaster</code>か<code>AXS</code>を検索します。明細の書き方はまちまちで、請求からは支払った日はわかりますが、アーティストの名前はわかりません。その日付を手がかりに、もう一度メールを調べます。2024年5月3日の請求なら、Gmailでその前後のメールをすべて検索します。</p>
    <p><code>after:2024/05/01 before:2024/05/06 tickets</code></p>

    <h2>5. 日付入りのリストにまとめる</h2>
    <p>ここまでで、同じ夜について何行か集まっているはずです。例では次のようになります。</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>見つけた場所</th><th>書かれていること</th><th>わかること</th></tr></thead>
      <tbody>
        <tr><th>注文のメール</th><td>2024年5月3日に送信、10月17日の公演</td><td>アーティスト、会場、コンサートの日付</td></tr>
        <tr><th>写真</th><td>41枚、10月17日の午後8時15分から午後10時40分</td><td>その場にいたこと</td></tr>
        <tr><th>銀行の明細</th><td>5月の請求</td><td>メールが見つかったので、新しくわかることはない</td></tr>
      </tbody>
    </table></div>
    <p>これを1行にまとめます。日付を年から書くと、正しい順に並びます。</p>
    <p><code>Billie Eilish, 2024-10-17, Madison Square Garden, New York</code></p>
    <p>次に、つじつまの合わない行を片付けます。</p>
    <ul>
      <li><strong>チケットはあるが写真がない。</strong>売った、体調が悪くて行けなかった、払い戻された、などが考えられます。メールでアーティストの名前を検索し、注文のあとに何が届いたかを見ます。</li>
      <li><strong>写真はあるがチケットがない。</strong>ほかの人が買ったものです。その人に、注文のメールを検索してもらいます。</li>
      <li><strong>何日か続いた公演。</strong>Billie EilishのMadison Square Garden公演は、10月16日、17日、18日にありました。日付をチケットと照らし合わせます。午前0時を過ぎて撮った写真は翌日の日付になるので、違う日の公演だと思い込むことがあります。</li>
      <li><strong>アーティストはわかるが日付がない。</strong><a href={asset(localHref("ja", "guides/find-an-old-concert/"))}>何年も前のコンサートの日付とセットリストを調べる方法</a>を使います。</li>
    </ul>
    <p>紙のチケット、当日に現金で入ったコンサート、カメラ付きの携帯電話を持つ前のコンサートは、検索しても何も出ないことがあります。その場合は、会場を手がかりに思い出して書き出します。やり方は、<a href={asset(localHref("ja", "guides/keep-track-of-concerts/"))}>行ったコンサートを記録する方法</a>で説明しています。</p>

    <h2>Showsに入れる</h2>
    <p>できあがったリストをShowsにペーストします。「設定」›「コンサートを読み込む」›「メモ」の順に開きます。保存される前に、コンサートを1件ずつ確かめられます。書き方と、月や年しかわからない行の扱いは、<a href={asset(localHref("ja", "guides/import-a-concert-list/"))}>メモやスプレッドシートに書いたコンサートのリストをアプリに移す方法</a>にあります。</p>
    <p>写真やチケットのスクリーンショットで見つけたコンサートは、入力する代わりに、その画像から始めることもできます。アプリを使うにはShows Proが必要です。</p>
  </TranslatedGuide>;
}
