import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "find-a-concert-setlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="find-a-concert-setlist" lead="setlist.fmでアーティスト、年、都市を検索し、曲を見る前に日付と会場を確かめます。ここでは、2024年にシカゴのWrigley Fieldで行われたPearl Jamの公演を例に説明します。2日間で、セットリストは大きく違いました。">
    <h2>1. コンサートのページを見つける</h2>
    <p><Out href="https://www.setlist.fm/">setlist.fm</Out>は、コンサートで演奏された曲をファンが記録している無料のサイトです。検索欄にアーティスト、年、都市を入力します。</p>
    <p><code>Pearl Jam 2024 Chicago</code></p>
    <p>探すのはWrigley Fieldです。8月29日（木）と8月31日（土）の2つの日付があり、それぞれにページがあります。年がわからない場合や、検索でコンサートが見つからない場合は、先に<a href={asset(localHref("ja", "guides/find-an-old-concert/"))}>何年も前のコンサートの日付とセットリストを調べる方法</a>を見てください。</p>

    <h2>2. 自分が行った日か確かめる</h2>
    <p>Pearl Jamは毎晩セットを変えます。木曜日は26曲、土曜日は25曲を演奏しましたが、両日に共通するのはGiven to Fly、Wreckage、Even Flow、Dark Matter、Porch、Setting Sun、Aliveの7曲だけです。Even FlowとAliveを覚えていても、どちらの日かは絞れません。次の曲なら見分けられます。</p>
    <div className="table-wrap"><table>
      <thead><tr><th></th><th>8月29日（木）</th><th><Out href="https://www.setlist.fm/setlist/pearl-jam/2024/wrigley-field-chicago-il-53aa4335.html">8月31日（土）</Out></th></tr></thead>
      <tbody>
        <tr><th>最初の曲</th><td>Release</td><td>Garden</td></tr>
        <tr><th>最後の曲</th><td>Rockin’ in the Free World</td><td>Little Wing</td></tr>
        <tr><th>その日だけの曲</th><td>Black、Corduroy、Daughter</td><td>Jeremy、Rearviewmirror、Yellow Ledbetter</td></tr>
        <tr><th>ゲストの場面</th><td>ファンがEddie VedderとWon’t Tellを歌った</td><td>Glen HansardがFalling Slowlyを歌った</td></tr>
      </tbody>
    </table></div>
    <p>これらのページには、間違えやすいところが2つあります。</p>
    <ul>
      <li><strong>会場で流れた録音。</strong>土曜日のページはDark Entreeで始まり、Tom Waitsの曲で終わります。どちらもスピーカーから流れた録音です。バンドが最初に演奏した曲はGardenでした。</li>
      <li><strong>曲の一部だけの演奏。</strong>木曜日は、VedderがBetter Manを歌い始めてから、Corduroyに切り替えました。聴いた覚えのある曲が、1曲通して演奏された曲としては載っていないことがあります。</li>
    </ul>
    <p>ツアーのプレイリストや「average setlist」（平均的なセットリスト）は、ここでは役に立ちません。わかるのはツアーでよく演奏された曲で、自分が行った日の曲ではないからです。演出が決まっているバンドなら毎日ほぼ同じなので探しやすいですが、それでもアンコールは確かめてください。</p>

    <h2>3. 前座の曲を見つける</h2>
    <p>メインのアーティストのページには、そのアーティストの曲しかありません。土曜日のページには、もう1組の出演者Glen Hansardの名前と、午後7時の開始時刻が書かれています。Glen Hansardのセットは、同じ会場、同じ日付で、本人の名前のページに別に載っています。8曲を演奏し、最後はRevelateでした。</p>
    <p>ページに前座の名前がないときは、チケットのメールかポスターを見るか、アーティスト、会場、日付でライブレポートを検索します。名前がわかったら、前座のアーティスト名で検索します。</p>

    <h2>4. フェスのセットを見つける</h2>
    <p>セットリストは出演者ごとに分かれているので、フェスの名前ではなく出演者で検索します。シカゴのLollapaloozaに出たChappell Roanなら、<code>Chappell Roan 2024 Chicago</code>を検索して、2024年8月1日を探します。会場は、フェスが開かれるGrant Parkになっています。このセットの最後の曲はPink Pony Clubでした。</p>
    <p>フェスの1日分を調べるときは、まず、観た出演者を書き出してから、1組ずつ調べます。</p>

    <h2>5. セットリストが空のとき、途中までしかないとき</h2>
    <p>日付と会場だけで曲がないページや、最初の数曲で終わっているページもあります。コンサートが昨夜だったなら、1日か2日待ってからもう一度見ます。もっと前のコンサートなら、手がかりを集めてリストを作り直します。</p>
    <ol>
      <li><strong>自分のビデオ。</strong>撮影時刻の順に並べます。1本ごとに、曲とその順番がわかります。</li>
      <li><strong>ほかの人の動画。</strong>YouTubeでアーティスト、会場、日付を検索します。前日の動画もよく出てくるので、説明欄の日付を確かめます。</li>
      <li><strong>公式の録音。</strong>コンサートの録音を販売しているバンドもあり、曲目は誰でも見られます。Wrigley Fieldの2日間は、どちらも<Out href="https://www.nugs.net/live-download-of-pearl-jam-wrigley-field-chicago-il-08-29-2024-mp3-flac-or-online-music-streaming/37007.html">nugs.netに載っていて</Out>、全曲が順番どおりに並んでいます。</li>
      <li><strong>印刷されたセットリストの写真。</strong>ただし、これはバンドが演奏を予定していた曲です。Wrigley Fieldの土曜日は、紙に書かれていた曲のうち2曲が演奏されませんでした。</li>
    </ol>
    <p>わかった曲で、ほかの人も見るページを直せます。無料のアカウントでsetlist.fmにサインインし、コンサートを開いて「Edit setlist」（セットリストを編集）を選び、裏付けのある曲を追加します。編集するたびに、動画のリンクや、自分がその場にいたことなど、情報の出どころが必要です。演奏されたのは確かでも曲名がわからないときは、その行に<code>@Unknown</code>と入力します。コンサートのページ自体がない場合は、サイトの上部にある「Add Setlist」（セットリストを追加）を使います。</p>
    <p>小さなコンサートで動画もないときは、確かな曲だけを書き、全曲ではないとメモしておきます。</p>

    <h2>6. コンサートと一緒に残す</h2>
    <p>日付や写真を残している場所に、曲とページのリンクをコピーします。ページはあとで修正されることがありますが、リンクがあれば最新の内容を見られます。順番どおりに聴きたいときは、<a href={asset(localHref("ja", "guides/setlist-to-playlist/"))}>コンサートのセットリストをApple MusicやSpotifyのプレイリストにする方法</a>を見てください。</p>
    <p>Showsでは、コンサートを追加するとセットリストも入ります。アーティスト、年、都市を入力して、リストから自分が行った日を選びます。それ以外の場合は次のようになります。</p>
    <ul>
      <li><strong>まだセットリストがない。</strong>コンサートはセットリストなしで保存されます。曲がない間は、コンサートを開いたときに、多くて1日1回、Showsがもう一度探します。正確な日付が必要です。「曲を手動で追加」をタップして入力することもできます。</li>
      <li><strong>途中までのセットリスト。</strong>保存済みの曲を、Showsが勝手に置き換えることはありません。setlist.fmのページに曲が揃ったら、曲の下にある「別のセットリストを探す」をタップし、「このセットリストを読み込む」をタップして確定します。自分で曲を直すときは、鉛筆のアイコンをタップして「セットリストを編集」を選びます。</li>
      <li><strong>前座とフェス。</strong>Ticketmasterかsetlist.fmに載っていれば、コンサートのページに前座の名前が表示されます。曲は表示されません。前座のセットリストや、フェスで観た2組目のセットを残すには、その出演者を同じ日付の別のコンサートとして追加します。</li>
    </ul>
  </TranslatedGuide>;
}
