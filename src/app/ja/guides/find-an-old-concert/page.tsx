import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "find-an-old-concert");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="find-an-old-concert" lead="バンド、都市、だいたいの年を覚えていれば、たいてい正確な日付までわかります。ここでは、2010年にニューヨークで行われたArcade Fireのコンサートを例に説明します。">
    <h2>1. setlist.fmで3つの言葉を検索する</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out>は、コンサートで演奏された曲をファンが記録している無料のサイトです。検索欄には普通の言葉を入れられるので、アーティスト、年、都市を入力します。</p>
    <p><code>Arcade Fire 2010 New York</code></p>
    <p>4件の結果が出ます。</p>
    <ul>
      <li>2010年11月13日：Saturday Night Live</li>
      <li>2010年8月12日：The Daily Show</li>
      <li>2010年8月5日：Madison Square Garden</li>
      <li>2010年8月4日：Madison Square Garden</li>
    </ul>
    <p>テレビ出演もコンサートとして載っているので、最初の2件は無視します。残りの2件は、同じ会場での2日続きの公演です。ここまでで週はわかりましたが、どちらの日かはまだわかりません。</p>

    <h3>普通の検索で見つからないとき</h3>
    <ul>
      <li><strong>年がはっきりしない。</strong>アーティストのページを開き、「Show filter options」（絞り込みの項目を表示）を選んで、「Year」（年）のメニューを使います。年ごとのコンサートの数が表示され、2つ目のメニューで会場を絞り込めます。</li>
      <li><strong>会場は覚えているが年がわからない。</strong>会場のページを開き、「All Artists」（すべてのアーティスト）のメニューからアーティストを選びます。スクロールして探すのはやめておきます。Madison Square Gardenだけで約7,000件のセットリストがあります。</li>
      <li><strong>期間を指定したい。</strong><Out href="https://www.setlist.fm/search/advanced">Advanced search</Out>（詳細検索）には年の欄がありません。調べたい年の1月1日を「From」（開始）に、12月31日を「To」（終了）に入れます。州の欄もないので、都市で検索します。</li>
    </ul>

    <h2>2. どちらの日に行ったかを確かめる</h2>
    <p>両方のセットリストを並べて開きます。Madison Square Gardenの2日間は次のとおりです。</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-43d5bf87.html">8月4日（水）</Out></th><th><Out href="https://www.setlist.fm/setlist/arcade-fire/2010/madison-square-garden-new-york-ny-33d5b859.html">8月5日（木）</Out></th></tr></thead>
      <tbody>
        <tr><th>最初の曲</th><td>Ready to Start</td><td>Ready to Start</td></tr>
        <tr><th>最後の曲</th><td>Wake Up</td><td>Wake Up</td></tr>
        <tr><th>その日だけの曲</th><td>Half Light II (No Celebration)</td><td>Empty Room</td></tr>
        <tr><th>アンコールの1曲目</th><td>Keep the Car Running</td><td>Neighborhood #1 (Tunnels)</td></tr>
        <tr><th>ページの注記</th><td></td><td>YouTubeで生配信。Sprawl IIを途中からやり直した</td></tr>
      </tbody>
    </table></div>
    <p>どちらの日も最初と最後の曲が同じで、途中の曲もほとんど共通しています。違いのどれかをはっきり覚えていない限り、曲だけでは決められません。たいていは、日付が残っているものが必要です。見つかりやすい順に挙げます。</p>
    <ol>
      <li><strong>その夜の写真。</strong>iPhoneの「写真」で「検索」をタップし、都市、<code>2010年8月</code>のような年月、または<code>コンサート</code>と入力します。写真を開いて上にスワイプすると、日付、時刻、地図が表示されます。気を付けたいのは、午前0時を過ぎて撮った写真は翌日の日付になることです。検索で見つからない場合は、<a href={asset(localHref("ja", "guides/find-concert-photos-on-iphone/"))}>iPhoneでコンサートの写真とビデオを見つける方法</a>にあるほかの方法を試してください。</li>
      <li><strong>チケットのメール。</strong>Gmailで<code>from:ticketmaster (subject:tickets OR subject:order OR subject:confirmation) before:2011/01/01</code>を検索します。販売サイトと年は自分に合わせて変えます。メールが届いた日は、チケットを買った日です。コンサートの日付はメールの本文にあります。</li>
      <li><strong>曜日。</strong>検索結果には日付しか出ないので、曜日は自分で調べます。仕事からまっすぐ会場に向かい、翌朝は何も予定がなかったと覚えているなら、水曜日より木曜日のほうが合います。</li>
      <li><strong>一緒に行った人。</strong>同じように写真を検索してもらいます。自分より古い写真が残っているかもしれません。</li>
      <li><strong>チケット販売サイトのアカウント。</strong>Ticketmasterでは、サインインして「My Tickets」（マイチケット）を開きます。古い注文は載っていることもいないこともあるので、先にメールを探してください。</li>
      <li><strong>Appleウォレット。</strong>チケットをウォレットに入れていた場合は、「その他」ボタンをタップして「期限切れ」をタップします。見つけたチケットを残す方法は、<a href={asset(localHref("ja", "guides/keep-a-digital-concert-ticket/"))}>デジタルのコンサートチケットを記念に残す方法</a>にあります。</li>
    </ol>
    <p>この用途にはGoogleマップのタイムラインもよく勧められますが、役に立つことはあまりありません。自分でオンにしていなければオフのままで、自動削除を解除していない限り、3か月、18か月、または36か月より古い記録は消えます。</p>

    <h2>3. setlist.fmにコンサートがないとき</h2>
    <p>小さな会場、前座のステージ、古いコンサートは抜けていることがよくあります。次を試してください。</p>
    <ul>
      <li><strong>Songkick。</strong>アーティストのページで「Show all past events」（過去のイベントをすべて表示）を選びます。日付と会場が新しい順に並びますが、曲は載っていません。年のメニューがないので、目的の年までページをさかのぼります。</li>
      <li><strong>ライブレポート。</strong>アーティスト、会場、年をまとめて検索します。大きめのコンサートは地元の新聞や音楽サイトが取り上げていて、最初の行に日付があります。メインのアーティストのセットリストのページにはたいてい載っていない前座の名前も、ライブレポートにはよく書かれています。</li>
      <li><strong>前座のアーティストのページ。</strong>前座を覚えているなら、そちらを検索します。小さなバンドなら、調べるコンサートの数がずっと少なくて済みます。</li>
    </ul>
    <p>別の場所で日付がわかったら、無料のアカウントを作り、「Add setlist」（セットリストを追加）から自分でsetlist.fmにコンサートを追加できます。入力するのは、演奏したはずの曲ではなく、実際に演奏された曲です。</p>
    <p>何も見つからなくても、コンサートは保存しておきます。たぶんこの頃だという年月を入れ、日付は推測だとメモに書きます。あとで日付がわかったら直せます。</p>

    <h2>4. 見つけたことを残す</h2>
    <p>日付、会場、曲、そしてどちらの日かを判断した理由を残します。どこに残すかは、<a href={asset(localHref("ja", "guides/keep-track-of-concerts/"))}>行ったコンサートを記録する方法</a>で説明しています。</p>
    <p>Showsでは、手順1をアプリの中でできます。アーティスト、続けて年と都市を入力すると、合うコンサートが日付と会場付きで並びます。自分が行ったものを選ぶと、setlist.fmにある場合はセットリストも一緒に入ります。その夜に撮った写真から始めることもできます。Showsが撮影日時と場所を読み取って合うコンサートを探すので、2日間のどちらだったかも同時にわかります。</p>
  </TranslatedGuide>;
}
