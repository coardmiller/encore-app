import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "keep-a-digital-concert-ticket");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="keep-a-digital-concert-ticket" lead="コンサートに出かける前にチケットのスクリーンショットを撮り、確認メールをPDFで保存し、会場で紙の記念チケットを販売しているか確かめます。ここでは、2026年7月22日（水）にコロラド州モリソンのRed Rocks Amphitheatreで行われたThe Strokesのコンサートを例に説明します。チケットはAXSで販売されました。">
    <p>できれば、最初の手順はコンサートの前に済ませます。イベントが終わったあとチケットがいつまで画面に表示されるかは、Ticketmaster、AXS、SeatGeekのヘルプページには書かれていません。</p>

    <h2>1. チケットの画像を残す</h2>
    <p>当日にチケットを開き、アーティスト、日付、座席が見えるようにします。iPhoneでは、サイドボタンと音量を上げるボタンを同時に押してから放します。切り取るには、サムネールをタップしてハンドルをドラッグします。スクリーンショットが画面いっぱいに表示された場合は、上にスワイプするか、「選択済み」（Selected）ボタンをタップして項目を選び、「写真」に保存します。</p>
    <p>何を撮れるかは、チケットの販売元によって違います。</p>
    <ul>
      <li><strong>AXS。</strong>The StrokesのチケットはAXS Mobile IDで、AXSアプリに表示される、変わり続けるQRコードです。AXSによると、このチケットでは<Out href="https://support.axs.com/hc/en-us/articles/201086794-Do-I-need-the-AXS-App-to-use-my-AXS-Mobile-ID">スクリーンショットは使えません</Out>。友達のスマートフォンで画面を撮ってもらうか、AXS.comの「Orders」（注文）で注文の詳細のスクリーンショットを撮ります。</li>
      <li><strong>Ticketmaster。</strong>バーコードは、イベントの<Out href="https://help.ticketmaster.com/hc/en-us/articles/9612898725905-How-do-I-find-my-ticket-barcode">3日から7日前</Out>まで表示されないことがあります。線が動くバーコードは<Out href="https://help.ticketmaster.com/hc/en-us/articles/26584309038353-Why-do-my-tickets-have-a-moving-barcode">15秒ごとに更新される</Out>ので、スクリーンショットでは入場できません。それでもチケットの画像としては残せます。コードが特定の状態になる瞬間を狙う必要はありません。</li>
      <li><strong>SeatGeekとStubHub。</strong>チケットがモバイル譲渡で送られた場合は、TicketmasterやAXSなど、送り先のアプリで開きます。SeatGeekによると、会場がこうしたチケットを出すのは、イベントの24時間から48時間前になることがよくあります。</li>
      <li><strong>PDFのチケット。</strong>ファイルを取っておきます。StubHubでは、「Orders」（注文）を開いて「<Out href="https://support.stubhub.com/articles/61000276809-access-and-download-etickets">Get tickets</Out>」（チケットを入手）を選びます。Ticketmasterのサイトでは、自宅で印刷するチケットの注文に「Print」（印刷）ボタンが表示されます。</li>
    </ul>
    <p>画像はコンサートの前に投稿しないでください。PDFのチケットは、先にスキャンされた人が入場できてしまいます。人に見せるときは、バーコードと注文番号を切り取ります。</p>

    <h2>2. あとからAppleウォレットで探す</h2>
    <p>Red Rocksによると、チケットはRed RocksかAXSのアプリに届くので、The Strokesのチケットはウォレットに入ったことがないかもしれません。Ticketmasterのものなど、自分でウォレットに追加したチケットは、期限切れのパスのリストを見ます。イベントのチケットの中には、<Out href="https://support.apple.com/en-us/102544">期限が切れると</Out>ウォレットがそこに移し、メインの画面に出なくなるものがあります。</p>
    <ol>
      <li>「ウォレット」を開き、「その他」ボタンをタップして、「期限切れ」をタップします。</li>
      <li>チケットをタップして表示し、スクリーンショットを撮ります。</li>
      <li>メインの画面に戻すには、「非表示を解除」ボタンをタップします。</li>
    </ol>
    <p>同じ画面に「削除」ボタンもあります。押すとパスは完全に削除され、ほかのデバイスのウォレットからもなくなります。</p>
    <p>今後チケットが隠れないようにするには、「設定」を開き、「ウォレットとApple Pay」で「期限切れのパスを非表示」をオフにします。</p>
    <p>ここで困ることが2つあります。</p>
    <ul>
      <li><strong>チケットがウォレットにしかない。</strong>SeatGeekは、ウォレットに追加したチケットが<Out href="https://support.seatgeek.com/hc/en-us/articles/39583745885075-How-do-I-add-and-use-tickets-in-Google-Wallet-or-Apple-Wallet">アカウントに表示されなくなることがある</Out>と注意しています。パスを削除する前に、スクリーンショットを撮ってください。</li>
      <li><strong>チケットが灰色になっている、または無効と表示される。</strong>Ticketmasterのチケットでは、譲渡、売却、キャンセルのどれかがあったという意味です。友達に送ったのなら、有効なチケットは友達が持っています。</li>
    </ul>

    <h2>3. 確認メールをPDFで保存する</h2>
    <p>メールには、チケットの画面にない情報があります。AXSによると、確認メールには注文番号、座席、合計金額など、購入の詳細がすべて書かれています。受信箱で<code>AXS Strokes</code>を検索し、次のようにします。</p>
    <ol>
      <li>iPhoneの「メール」では、メッセージを開いて「返信」ボタンをタップし、<Out href="https://support.apple.com/guide/iphone/print-emails-iph847a4e5a2/ios">「プリント」をタップ</Out>します。Gmailアプリでは、メールの右上にある「その他」（More）をタップし、「印刷」（Print）をタップします。</li>
      <li>メールの小さなプレビューを長押しし、大きく表示されたプレビューをタップします。プリンタは必要ありません。</li>
      <li>「共有」をタップし、「ブック」をタップします。メールがPDFとして「ブック」に保存されます。</li>
    </ol>
    <p>Appleのページの説明は「プリント」までです。あとの2つの手順は「メール」についての<Out href="https://www.adobe.com/acrobat/hub/how-to-convert-email-to-pdf.html">Adobeの説明</Out>によるもので、iOSのバージョンによって画面が少し違うことがあります。</p>
    <p>Macでは、メールを開いて「ファイル」›「プリント」の順に選び、PDFのメニューから「<Out href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac">PDFとして保存</Out>」を選びます。この方法ならファイル名も付けられます。日付を先頭にします。</p>
    <p><code>2026-07-22 The Strokes, Red Rocks.pdf</code></p>
    <p>メールがもうないときは、販売サイトにサインインして、注文のスクリーンショットを撮ります。各サイトで古い注文が見られる場所は、<a href={asset(localHref("ja", "guides/see-past-ticketmaster-orders/"))}>Ticketmaster、AXS、StubHub、SeatGeekで過去の注文を見る方法</a>にあります。</p>

    <h2>4. 印刷された記念チケットがあれば買う</h2>
    <p>Red Rocksでは、一部の公演で公式の記念チケットを用意していて、チケットと一緒に注文します。<Out href="https://www.redrocksonline.com/collector-tickets/">Collector Ticket</Out>（コレクター用チケット）という名前で、チケット用の紙に、メインのアーティストの名前とイベントの日時が印刷されています。2026年の追加料金は、チケット1枚につき10ドルでした。</p>
    <ol>
      <li>Red Rocksのイベントカレンダーからチケットを買います。AXSのページに移動します。</li>
      <li>受け取り方法で「AXS Mobile ID + Collector Ticket」を選びます。</li>
      <li>入場にはAXS Mobile IDを使います。印刷されたチケットはイベントのあとに郵送され、届くまで最長5週間かかります。</li>
    </ol>
    <p>選べるのは支払いのときで、イベントごとに枚数の限りがあります。あとから追加する方法は、ページには書かれていません。Red Rocksのサイトにある、The Strokesの公演のページにはCollector Ticketの記載がないので、この公演では手に入らないものと考えてください。</p>
    <p>ほかの会場では、イベントによって違います。</p>
    <ul>
      <li><strong>Ticketmaster UK（イギリス）</strong>は、一部のイベントで<Out href="https://help.ticketmaster.co.uk/hc/en-us/articles/360006346373-What-is-a-Collector-Ticket">Collector Ticket</Out>を販売しています。独自のデザインのカードにストラップが付いたもので、入場用のチケットも兼ねています。同じ注文の全員がこのチケットにする必要があり、なくしても再発行されません。</li>
      <li><strong>アメリカのTicketmaster、StubHub、SeatGeek。</strong>2026年12月の時点で、ヘルプページにはコンサート全般の記念チケットは見つかりませんでした。支払いのときの受け取り方法と、会場のサイトを確かめてください。</li>
    </ul>

    <h2>5. その夜のほかのものと一緒に残す</h2>
    <p>The Strokesの例では、チケットの写真とメールのPDFが手元に残ります。1つのフォルダにまとめるか、画像を印刷します。別の公演の記念チケットがあれば、その公演の画像と一緒にしておきます。どれを見ても誰と行ったかはわからないので、それも書き添えます。</p>
    <p>Showsでは、チケットのスクリーンショットからコンサートの記録を始められます。日付、会場、写真、メモがまとめて残ります。その夜に撮った写真の探し方は、<a href={asset(localHref("ja", "guides/find-concert-photos-on-iphone/"))}>iPhoneでコンサートの写真とビデオを見つける方法</a>を見てください。</p>
  </TranslatedGuide>;
}
