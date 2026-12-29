import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "concert-wrapped");

export default function Page() {
  return <TranslatedGuide lang="ja" slug="concert-wrapped" lead="コンサートのまとめ画像は、1年間に行ったコンサートを何枚かの画像にしたものです。先に漏れのないリストを作り、そこからいくつかの数字を数えます。例は、9件のコンサートに行ったシカゴのファンです。このファンは架空の人物ですが、コンサートはすべて2026年に実際に行われたものです。">
    <h2>1. 1年分のコンサートを集める</h2>
    <p>メモを1つ作り、1行に1件、日付、アーティスト、会場、都市を書きます。次の場所を順番に見て、見つかったものを足していきます。</p>
    <ol>
      <li><strong>チケットのメール。</strong>Gmailで<code>from:ticketmaster after:2025/01/01 before:2027/01/01</code>を検索し、次に<code>from:axs</code>や、ほかに使っている販売サイトでも繰り返します。メールの日付はチケットを買った日なので、検索は1年前から始めます。Rushが2026年のツアーを発表したのは2025年10月なので、2026年だけを検索するとその注文が漏れることがあります。</li>
      <li><strong>チケット販売サイトのアカウント。</strong>Ticketmasterにサインインして「My Tickets」（マイチケット）を開き、AXSでも注文を見ます。古い注文は載っていないこともあるので、メールの代わりにするのではなく、メールで見つけたものの確認に使います。</li>
      <li><strong>写真。</strong>iPhoneの「写真」で<code>コンサート 2026年</code>を検索し、それから1か月ずつ1年分をスクロールします。友達がチケットを買ったコンサートは、メールが友達のほうにあるので、写真で見つけます。午前0時を過ぎて撮った写真は翌日の日付になります。</li>
      <li><strong>setlist.fm。</strong>コンサートのページで「I was there」（行きました）を押しているなら、<a href="https://www.setlist.fm/" rel="noopener">setlist.fm</a>にサインインして、行ったコンサートのリストを開きます。載っているのは、自分で印を付けたものだけです。</li>
    </ol>
    <p>注文からわかるのは、チケットを買ったことだけです。売ったもの、行けなかったもの、払い戻されたものは外します。例のリストは次のようになりました。</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>日付</th><th>アーティスト</th><th>会場</th><th>都市</th></tr></thead>
      <tbody>
        <tr><th>5月14日</th><td>Twin Peaks</td><td>Thalia Hall</td><td>シカゴ</td></tr>
        <tr><th>6月5日</th><td>Bleachers</td><td>Salt Shed</td><td>シカゴ</td></tr>
        <tr><th>6月26日</th><td>Djo</td><td>Chicago Theatre</td><td>シカゴ</td></tr>
        <tr><th>7月16日</th><td>Rush</td><td>United Center</td><td>シカゴ</td></tr>
        <tr><th>9月12日</th><td>Brandi Carlile</td><td>Red Rocks Amphitheatre</td><td>コロラド州モリソン</td></tr>
        <tr><th>10月31日</th><td>Geese</td><td>Salt Shed</td><td>シカゴ</td></tr>
        <tr><th>12月4日</th><td>Wilco</td><td>Chicago Theatre</td><td>シカゴ</td></tr>
        <tr><th>12月7日</th><td>Wilco</td><td>Thalia Hall</td><td>シカゴ</td></tr>
        <tr><th>12月9日</th><td>InterpolとModest Mouse</td><td>Aragon Ballroom</td><td>シカゴ</td></tr>
      </tbody>
    </table></div>
    <p>同じアーティストの公演が何日かあったときは、行った日を確かめます。RushのUnited Center公演は7月16日、18日、20日、22日に、Brandi CarlileのRed Rocks公演は9月11日、12日、13日にありました。チケットのメールの本文にあるコンサートの日付を見ればわかります。メールがなければ、<a href={asset(localHref("ja", "guides/find-an-old-concert/"))}>何年も前のコンサートの日付とセットリストを調べる方法</a>で調べます。</p>

    <h2>2. 数字を数える</h2>
    <p>このリストから出した数字と、それぞれの数え方です。</p>
    <div className="table-wrap"><table>
      <thead><tr><th style={{ minWidth: "6.5em" }}>項目</th><th>例</th><th>数え方</th></tr></thead>
      <tbody>
        <tr><th>コンサート</th><td>9件</td><td>一晩を1件と数えます。12月9日は2組が出ましたが、1件です。</td></tr>
        <tr><th>アーティスト</th><td>12組</td><td>メインのアーティストは9組です。Wilcoは1組と数え、12月9日の2組は両方入れています。これに、このファンが観た前座の3組、Ne-Hi、Stephen Wilson Jr.、Brigitte Calls Me Babyを足します。</td></tr>
        <tr><th>会場</th><td>6か所</td><td>Thalia Hall、Salt Shed、Chicago Theatreは2回ずつ出てきます。</td></tr>
        <tr><th>都市</th><td>2都市</td><td>Red Rocksがあるのは、デンバーではなくモリソンです。</td></tr>
        <tr><th>最も多く観た</th><td>Wilco、2回</td><td>どのアーティストも1回ずつなら省きます。</td></tr>
        <tr><th>最も多かった月</th><td>12月、3件</td><td>2つの月が同数なら省きます。</td></tr>
        <tr><th>最も遠い場所</th><td>約930マイル</td><td>シカゴからRed Rocksまでの、片道の直線距離です。</td></tr>
        <tr><th>最初と最後</th><td>Twin Peaks、InterpolとModest Mouse</td><td>5月14日と12月9日です。</td></tr>
      </tbody>
    </table></div>
    <p>数え方でいちばん変わるのは、アーティストの数です。この年は、前座を入れなければ9組、入れれば12組です。「12組（前座を含む）」のように書いておけば、どちらでもかまいません。</p>
    <p>マイルを調べるには、パソコンのGoogleマップで自宅を右クリックし、「距離を測定」（Measure distance）を選んで、会場をクリックします。これで直線距離がわかります。車で走る距離はこれより長くなるので、すべてのコンサートを同じ方法で測り、合計が片道か往復かを書いておきます。</p>
    <p>12月31日までにまだ行くコンサートがあるなら、それが終わるまで待ちます。1件増えると、いくつかの数字が変わります。</p>

    <h2>3. 自分で画像を作る</h2>
    <p>デザインツールは何でもかまいません。InstagramのストーリーズやTikTokに載せるなら、キャンバスを1080×1920ピクセルにします。</p>
    <ol>
      <li><strong>5枚の内容を決める。</strong>例では、「2026年のコンサート：9件」、「12組のアーティスト、6つの会場、2つの都市」、「最も多く観たアーティスト：Wilco、2回」、「最も遠い場所：Red Rocks、自宅から930マイル」、そして9件すべてのリストです。</li>
      <li><strong>1枚目を作って複製する。</strong>文字の後ろに自分の写真を置き、文字が楽に読めるまで暗くします。ページを複製すれば、5枚とも文字と余白が揃います。</li>
      <li><strong>写真を内容に合わせる。</strong>Wilcoの画像には、Wilcoのどちらかの日に撮った写真を使います。</li>
      <li><strong>上下の端に文字を置かない。</strong>Instagramでは、その部分に自分の名前と返信欄が重なります。上を約270ピクセル、下を約380ピクセル空けておけば、どちらにも重なりません。</li>
      <li><strong>リストの画像をスマートフォンで確かめる。</strong>9行なら収まります。30件あるときは、2枚に分けるか、アーティスト名だけにします。</li>
    </ol>
    <p>PNGで書き出し、投稿する前に、すべての日付をもう一度リストと見比べます。</p>

    <h2>4. Showsで作る</h2>
    <p>Showsは、保存してあるコンサートからページを作ります。2026年のコンサートが3件以上必要で、年間のふり返りが表示されるのは12月1日から1月31日までです。アプリを使うにはShows Proが必要です。</p>
    <ol>
      <li>リストを入れます。「設定」›「コンサートを読み込む」の順に開いて、ペーストします。書き方は、<a href={asset(localHref("ja", "guides/import-a-concert-list/"))}>メモやスプレッドシートに書いたコンサートのリストをアプリに移す方法</a>で説明しています。</li>
      <li>マイルを入れるには、「設定」で自宅の郵便番号を追加します。Showsは、そこから片道の直線距離を計算します。</li>
      <li>曲を入れるには、読み込んだコンサートを1件ずつ開いて、Showsがセットリストを探せるようにします。曲のページには、2件以上のコンサートのセットリストが必要です。</li>
      <li>「統計」を開き、いちばん上のカード「2026年のコンサート」をタップします。1年が1ページずつ再生されます。合計、月別、最も多く観たアーティスト、アーティスト、行った場所の地図、マイル、曲、最初と最新のコンサートの順です。内容が足りないページは省かれます。</li>
      <li>投稿したいページで共有ボタンをタップし、「ビデオ」か「画像」を選びます。どちらも1080×1920です。画像には「Showsで作成」という小さなバッジが入ります。</li>
    </ol>
    <p>アーティストの合計は、自分で数えた数より少なくなることがあります。入力やペーストで追加したコンサートでは、各コンサートの保存に使ったアーティスト名だけを数えるためです。例の場合は8組になり、Modest Mouseと前座の3組は入りません。前座を別のコンサートとして保存すればアーティストは増えますが、コンサートの合計も1件増えます。</p>
  </TranslatedGuide>;
}
